import test from "node:test";
import assert from "node:assert/strict";
import { validDate, validPreferences, validSession } from "../step-validation.js";
import { StepDetector, recordIntervals, timingMetrics, estimatedSpeed } from "../step-motion.js";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";

const session = () => ({ id: "11111111-1111-4111-8111-111111111111", date: "2026-09-11", steps: 0, seconds: 0,
  source: "sensor", support: "quad-cane", stepLength: 50, intervalCount: 0, intervalSum: 0,
  intervalSquares: 0, oddSum: 0, evenSum: 0, scuffs: 0, effort: null });
test("goals support all requested tiers and custom targets; reject unsafe values", () => {
  for (const target of [1, 500, 750, 1000, 2000, 5000]) assert.ok(validPreferences({ target, support: "rolling-walker", stepLength: 50, boutMinutes: 2 }));
  for (const target of [0, -1, 5001, 1.5, "500", NaN]) assert.equal(validPreferences({ target, support: "unassisted", stepLength: 50, boutMinutes: 2 }), false);
});
test("validates dates, manual input, observations and timing statistics", () => {
  assert.ok(validDate("2024-02-29")); assert.equal(validDate("2025-02-29"), false);
  assert.ok(validSession(session()));
  assert.ok(validSession({ ...session(), source: "manual", steps: 500, seconds: 600 }));
  for (const patch of [{ steps: -1 }, { seconds: 90000 }, { effort: 11 }, { scuffs: -1 }, { intervalSum: Infinity }, { support: "unknown" }, { id: "bad" }, { revision: -1 }, { revision: 1.5 }]) assert.equal(validSession({ ...session(), ...patch }), false);
  assert.equal(validSession({ ...session(), steps: 10, intervalCount: 9, intervalSum: 6, intervalSquares: 0, oddSum: 3, evenSum: 3 }), false);
});

test("speed uses each walk's step length, excludes manual entries and withholds small samples", () => {
  const first = session();
  assert.equal(estimatedSpeed([first]), null);
  recordIntervals(first, Array.from({ length: 11 }, (_, i) => i * 1000));
  const second = { ...session(), stepLength: 30 };
  recordIntervals(second, Array.from({ length: 11 }, (_, i) => i * 1000));
  assert.equal(estimatedSpeed([first]), .5);
  assert.equal(estimatedSpeed([first, second, { ...session(), source: "manual", steps: 500 }]), .4);
});

test("background handoff saves without a live page and acknowledges only successful snapshots", async () => {
  const handlers = new Map();
  const sent = [];
  const posted = [];
  const retries = [];
  const worker = await readFile(new URL("../steps-sw.js", import.meta.url), "utf8");
  runInNewContext(worker, {
    self: {
      location: { origin: "https://example.test" },
      addEventListener: (type, handler) => handlers.set(type, handler),
      registration: { sync: { register: async tag => retries.push(tag) } },
    },
    URL, AbortSignal,
    fetch: async (url, options) => {
      sent.push({ url, options });
      return { ok: JSON.parse(options.body).revision !== 2 };
    },
  });
  let lifetime;
  const event = {
    data: { type: "SARVAM_SAVE_STEPS", sessions: [{ ...session(), revision: 1 }, { ...session(), revision: 2 }] },
    source: { url: "https://example.test/", postMessage: data => posted.push(data) },
    waitUntil: promise => { lifetime = promise; },
  };
  handlers.get("message")(event);
  assert.equal(typeof lifetime?.then, "function");
  await lifetime;
  assert.equal(sent.length, 2);
  assert.equal(sent[0].url, "/api/steps");
  assert.equal(sent[0].options.credentials, "same-origin");
  assert.deepEqual(JSON.parse(JSON.stringify(posted)), [{ type: "SARVAM_STEPS_SAVED", sessions: [{ id: session().id, revision: 1 }] }]);
  assert.deepEqual(retries, ["sarvam-step-sync"]);
  handlers.get("message")({ ...event, source: { url: "https://another.test/" }, waitUntil: () => assert.fail("Foreign origin accepted") });
  assert.equal(sent.length, 2);
});
test("stationary noise and an isolated jolt do not register as walking", () => {
  const detector = new StepDetector(); let steps = 0;
  for (let t = 0; t < 10000; t += 20) {
    steps += detector.push({ x: 0, y: 0, z: 9.81 + (t === 3000 ? 10 : Math.sin(t) * .05) }, t).length;
  }
  assert.equal(steps, 0);
});
test("regular and slower gait produce plausible counts without double counting peaks", () => {
  for (const period of [600, 1200, 1800]) {
    const detector = new StepDetector(); let steps = 0;
    for (let t = 0; t < 20000; t += 20) steps += detector.push({ x: 0, y: 0, z: 9.81 + 2 * Math.sin(t * 2 * Math.PI / period) }, t).length;
    const expected = 19000 / period;
    assert.ok(Math.abs(steps - expected) <= 2, `period=${period} count=${steps} expected=${expected}`);
  }
});
test("ignores unavailable sensors and resets after sensor suspension", () => {
  const detector = new StepDetector();
  assert.deepEqual(detector.push({ x: null, y: 0, z: 0 }, 10), []);
  for (let t = 0; t < 5000; t += 20) detector.push({ x: 0, y: 0, z: 9.81 + 2 * Math.sin(t / 100) }, t);
  assert.deepEqual(detector.push({ x: 0, y: 0, z: 15 }, 20000), []);
});
test("timing excludes pauses and manual walks, withholds low sample estimates", () => {
  const walk = session();
  let last = recordIntervals(walk, [0, 600, 1200]);
  assert.equal(timingMetrics([walk]), null);
  last = recordIntervals(walk, Array.from({ length: 10 }, (_, i) => 1800 + i * 600), last);
  assert.ok(validSession(walk));
  const metrics = timingMetrics([walk, { ...session(), source: "manual", steps: 500, seconds: 300 }]);
  assert.ok(Math.abs(metrics.cadence - 100) < .001);
  assert.ok(metrics.variability < .001);
  assert.ok(Math.abs(metrics.ratio - 1) < .001);
  const before = walk.intervalCount;
  recordIntervals(walk, [20000], last);
  assert.equal(walk.intervalCount, before);
});
