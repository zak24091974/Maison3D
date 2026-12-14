"""Maison 3D: uploading own 3D models (GLB) and serving them."""

from __future__ import annotations

from homeassistant.core import HomeAssistant

from custom_components.maison3d.models import safe_name

from .test_init import _setup


def _glb(size: int) -> bytes:
    return b"glTF" + (2).to_bytes(4, "little") + size.to_bytes(4, "little") + b"\x00" * (size - 12)


GLB = _glb(76)


def test_safe_name() -> None:
    assert safe_name("Canapé KIVIK.glb") == "Canap_KIVIK.glb"
    assert safe_name("../../secrets.yaml") == "secrets.yaml.glb"
    assert safe_name("besta") == "besta.glb"
    assert safe_name("...") is None


async def test_upload_list_and_serve(hass: HomeAssistant, hass_client, tmp_path) -> None:
    await _setup(hass)
    hass.config.config_dir = str(tmp_path)
    client = await hass_client()
    res = await client.post("/api/maison3d/models?name=kivik.glb", data=GLB)
    assert res.status == 200
    out = await res.json()
    assert out["url"].startswith("/maison3d_models/kivik.glb?v=")
    assert (tmp_path / "www" / "maison3d" / "kivik.glb").read_bytes() == GLB
    listed = await (await client.get("/api/maison3d/models")).json()
    assert [m["name"] for m in listed] == ["kivik.glb"]
    served = await client.get("/maison3d_models/kivik.glb")
    assert served.status == 200
    assert await served.read() == GLB
    assert (await client.get("/maison3d_models/nothing.glb")).status == 404
    # not a GLB, a bad name
    assert (await client.post("/api/maison3d/models?name=x.glb", data=b"hello")).status == 400
    assert (await client.post("/api/maison3d/models?name=...", data=GLB)).status == 400


async def test_big_upload_arrives_whole(hass: HomeAssistant, hass_client, tmp_path) -> None:
    """A model of some megabytes comes in many chunks: all of them are kept, a cut file is refused."""
    await _setup(hass)
    hass.config.config_dir = str(tmp_path)
    client = await hass_client()
    big = _glb(3 * 1024 * 1024 + 5)
    res = await client.post("/api/maison3d/models?name=besta.glb", data=big)
    assert res.status == 200
    assert (tmp_path / "www" / "maison3d" / "besta.glb").read_bytes() == big
    assert (await client.post("/api/maison3d/models?name=cut.glb", data=big[:100_000])).status == 400


async def test_floor_texture_upload(hass: HomeAssistant, hass_client, tmp_path) -> None:
    """Maison 3D: floor textures (images) go the same way; a file that is not the image it claims is refused."""
    await _setup(hass)
    hass.config.config_dir = str(tmp_path)
    client = await hass_client()
    png = b"\x89PNG\r\n\x1a\n" + b"\0" * 64
    res = await client.post("/api/maison3d/models?name=Carrelage 60.png", data=png)
    assert res.status == 200
    assert (await res.json())["url"].startswith("/maison3d_models/Carrelage_60.png?v=")
    served = await client.get("/maison3d_models/Carrelage_60.png")
    assert served.status == 200
    assert served.headers["Content-Type"].startswith("image/png")
    assert (await client.post("/api/maison3d/models?name=x.jpg", data=png)).status == 400
    assert safe_name("parquet.JPG") == "parquet.jpg"
