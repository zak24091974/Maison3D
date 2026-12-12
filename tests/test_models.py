"""Maison 3D: uploading own 3D models (GLB) and serving them."""

from __future__ import annotations

from homeassistant.core import HomeAssistant

from custom_components.maison3d.models import safe_name

from .test_init import _setup

GLB = b"glTF" + b"\x02\x00\x00\x00" + b"\x00" * 64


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
    assert out["url"] == "/maison3d_models/kivik.glb"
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
