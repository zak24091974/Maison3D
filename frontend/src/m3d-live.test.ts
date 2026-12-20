import { test } from "node:test";
import assert from "node:assert/strict";
import { liveStarter, streamingNow } from "./components/m3d-live.ts";

const hass = (extra: Record<string, unknown>) =>
  ({ states: {}, ...extra }) as never;

test("an Eufy camera is woken with its P2P stream, others are left alone", () => {
  const h = hass({
    services: {
      eufy_security: { start_p2p_livestream: {}, stop_p2p_livestream: {} },
    },
    entities: {
      "camera.jardin": { platform: "eufy_security" },
      "camera.reolink": { platform: "reolink" },
    },
  });
  assert.deepEqual(liveStarter(h, "camera.jardin"), {
    domain: "eufy_security",
    start: "start_p2p_livestream",
    stop: "stop_p2p_livestream",
  });
  assert.equal(liveStarter(h, "camera.reolink"), null);
  assert.equal(liveStarter(hass({}), "camera.jardin"), null);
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
