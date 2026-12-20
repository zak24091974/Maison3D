import { test } from "node:test";
import assert from "node:assert/strict";
import { liveStarter, streamingNow } from "./components/m3d-live.ts";

const hass = (extra: Record<string, unknown>) =>
  ({ states: {}, ...extra }) as never;

test("an Eufy camera is woken by its Start P2P Stream button, else its service; others are left alone", () => {
  const ent = (platform: string, device: string) => ({ platform, device_id: device });
  const h = hass({
    services: { eufy_security: { start_p2p_livestream: {}, stop_p2p_livestream: {} } },
    entities: {
      "camera.jardin": { ...ent("eufy_security", "d1"), entity_id: "camera.jardin" },
      "button.jardin_start_p2p_stream": { ...ent("eufy_security", "d1"), entity_id: "button.jardin_start_p2p_stream" },
      "button.jardin_stop_p2p_stream": { ...ent("eufy_security", "d1"), entity_id: "button.jardin_stop_p2p_stream" },
      "camera.garage": { ...ent("eufy_security", "d2"), entity_id: "camera.garage" },
      "camera.reolink": { ...ent("reolink", "d3"), entity_id: "camera.reolink" },
    },
  });
  assert.deepEqual(liveStarter(h, "camera.jardin"), {
    start: { domain: "button", service: "press", data: { entity_id: "button.jardin_start_p2p_stream" } },
    stop: { domain: "button", service: "press", data: { entity_id: "button.jardin_stop_p2p_stream" } },
  });
  assert.equal(liveStarter(h, "camera.garage")!.start.service, "start_p2p_livestream");
  assert.equal(liveStarter(h, "camera.reolink"), null);
});

test("streaming is read from the camera's status sensor", () => {
  const st = (state: string) => ({ state, attributes: {} });
  assert.equal(
    streamingNow(
      hass({
        states: { "sensor.jardin_stream_status": st("StreamStatus.STREAMING") },
      }),
      "camera.jardin",
    ),
    true,
  );
  assert.equal(
    streamingNow(
      hass({
        states: { "sensor.jardin_stream_status": st("StreamStatus.IDLE") },
      }),
      "camera.jardin",
    ),
    false,
  );
  assert.equal(streamingNow(hass({}), "camera.jardin"), null);
});

test("live only when Home Assistant streams it", async () => {
  const { liveNow } = await import("./components/m3d-live.ts");
  const h = (state: string, f: number) => ({ states: { "camera.c": { state, attributes: { supported_features: f } } } }) as never;
  assert.equal(liveNow(h("idle", 0), "camera.c"), false);
  assert.equal(liveNow(h("idle", 2), "camera.c"), true);
  assert.equal(liveNow(h("streaming", 2), "camera.c"), true);
  assert.equal(liveNow(h("streaming", 0), "camera.c"), false);
});
