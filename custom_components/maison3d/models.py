"""Maison 3D: own 3D models (GLB files) - uploaded from the editor, kept in config/www/maison3d/, served at
/maison3d_models/<name>. Files copied there by hand show up too (also under /local/maison3d/ once www exists)."""

from __future__ import annotations

from http import HTTPStatus
from pathlib import Path
import re
import time

from aiohttp import web
from homeassistant.components.http import KEY_HASS, KEY_HASS_USER, HomeAssistantView
from homeassistant.core import HomeAssistant

MODELS_URL = "/maison3d_models"
MAX_BYTES = 15 * 1024 * 1024
_NAME = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]{0,80}\.glb$")


def models_dir(hass: HomeAssistant) -> Path:
    return Path(hass.config.path("www", "maison3d"))


def safe_name(raw: str) -> str | None:
    """A plain file name for an uploaded model (letters, digits, . _ -, ending in .glb), None when it cannot be one."""
    name = Path(raw or "").name.strip().replace(" ", "_")
    name = re.sub(r"[^A-Za-z0-9._-]", "", name)
    if not name.lower().endswith(".glb"):
        name += ".glb"
    name = name[:-4] + ".glb"
    return name if _NAME.match(name) else None


def _list(folder: Path) -> list[dict]:
    if not folder.is_dir():
        return []
    return [
        {"name": f.name, "url": f"{MODELS_URL}/{f.name}", "size": f.stat().st_size}
        for f in sorted(folder.iterdir())
        if f.is_file() and f.suffix.lower() == ".glb"
    ]


def _write(folder: Path, name: str, data: bytes) -> None:
    folder.mkdir(parents=True, exist_ok=True)
    tmp = folder / f".{name}.part"
    tmp.write_bytes(data)
    tmp.replace(folder / name)


class ModelsApiView(HomeAssistantView):
    """GET: the models there are. POST ?name=…: upload one (admins), the body is the GLB file."""

    url = "/api/maison3d/models"
    name = "api:maison3d:models"
    requires_auth = True

    async def get(self, request: web.Request) -> web.Response:
        hass: HomeAssistant = request.app[KEY_HASS]
        return self.json(await hass.async_add_executor_job(_list, models_dir(hass)))

    async def post(self, request: web.Request) -> web.Response:
        hass: HomeAssistant = request.app[KEY_HASS]
        user = request.get(KEY_HASS_USER)
        if user is None or not user.is_admin:
            return self.json_message("admin only", HTTPStatus.UNAUTHORIZED)
        name = safe_name(request.query.get("name", ""))
        if name is None:
            return self.json_message("bad file name", HTTPStatus.BAD_REQUEST)
        # read the whole body: StreamReader.read(n) stops at the first chunk, which cut big models short
        chunks: list[bytes] = []
        total = 0
        async for chunk in request.content.iter_chunked(1 << 16):
            total += len(chunk)
            if total > MAX_BYTES:
                return self.json_message("file too large (15 MB at most)", HTTPStatus.REQUEST_ENTITY_TOO_LARGE)
            chunks.append(chunk)
        data = b"".join(chunks)
        if data[:4] != b"glTF":
            return self.json_message("not a GLB file", HTTPStatus.BAD_REQUEST)
        if len(data) >= 12 and int.from_bytes(data[8:12], "little") != len(data):
            return self.json_message("incomplete GLB file", HTTPStatus.BAD_REQUEST)
        await hass.async_add_executor_job(_write, models_dir(hass), name, data)
        # a new address per upload, so a browser that knew the old file loads the new one
        stamp = int(time.time())
        return self.json({"name": name, "url": f"{MODELS_URL}/{name}?v={stamp}", "size": len(data)})


class ModelFileView(HomeAssistantView):
    """A model file, without login (like /local) so the 3D view can load it."""

    url = MODELS_URL + "/{name}"
    name = "maison3d:model"
    requires_auth = False

    async def get(self, request: web.Request, name: str) -> web.StreamResponse:
        hass: HomeAssistant = request.app[KEY_HASS]
        if not _NAME.match(name):
            raise web.HTTPNotFound
        file = models_dir(hass) / name
        if not await hass.async_add_executor_job(file.is_file):
            raise web.HTTPNotFound
        return web.FileResponse(file, headers={"Cache-Control": "no-cache", "Content-Type": "model/gltf-binary"})
