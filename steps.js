import { StepDetector, recordIntervals, timingMetrics, estimatedSpeed } from "./step-motion.js";

const el = id => document.getElementById(`step-${id}`);
const supportLabels = { unassisted: "Unassisted", "rolling-walker": "Rolling walker", "quad-cane": "Quad cane", "walking-stick": "Walking stick", caregiver: "Caregiver support" };
const sessions = new Map(); // Live view only; the server owns saved records.
const pending = new Map(); // Unsent snapshots live only while this page is open.
let preferences = { target: 500, support: "unassisted", stepLength: 50, boutMinutes: 2 };
let pendingPreferences = null;
let current = null;
let ready = false;
let running = false;
let starting = false;
let syncing = null;
let registration = null;
let wakeLock = null;
let previousStep = null;
let lastMotion = null;
let boutStarted = 0;
let visibleSince = performance.now();
let day = localDate();
const detector = new StepDetector();
const format = value => Math.round(value).toLocaleString();
const timeLabel = seconds => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

function localDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function status(message) { el("status").textContent = message; }
function syncStatus(message, error = false) { el("sync").textContent = message; el("sync").dataset.error = String(error); }
function markSession() {
  if (!current) return;
  current.revision++;
  const snapshot = { ...current };
  sessions.set(current.id, snapshot);
  pending.set(current.id, snapshot);
  syncStatus("Saving progress…");
}
function handoff() {
  const worker = navigator.serviceWorker?.controller || registration?.active;
  if (!ready || !worker || !pending.size) return;
  // Transfer the latest snapshots before the page can be suspended. The worker's
  // waitUntil keeps the network writes alive; the server remains the store.
  worker.postMessage({ type: "SARVAM_SAVE_STEPS", sessions: [...pending.values()] });
}
async function request(method, body) {
  const response = await fetch(`/api/steps${method === "GET" ? `?date=${localDate()}` : ""}`, {
    method, credentials: "same-origin", cache: "no-store", keepalive: method !== "GET",
    headers: body ? { "Content-Type": "application/json" } : {},
    ...(body ? { body: JSON.stringify(body) } : {}),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error("Saving unavailable");
  return response.json();
}
function flush() {
  if (syncing) return syncing;
  if (!ready || (!pending.size && !pendingPreferences)) return Promise.resolve();
  syncing = (async () => {
    try {
      if (pendingPreferences) {
        const snapshot = pendingPreferences;
        await request("PUT", snapshot);
        if (pendingPreferences === snapshot) pendingPreferences = null;
      }
      for (const [id, snapshot] of [...pending]) {
        await request("POST", snapshot);
        if (pending.get(id) === snapshot) pending.delete(id);
      }
      syncStatus(pending.size || pendingPreferences ? "Saving progress…" : "All progress saved");
    } catch {
      syncStatus("Not saved yet · keep this page open", true);
      try { await registration?.sync?.register("sarvam-step-sync"); } catch { /* Foreground retry remains available. */ }
    } finally { syncing = null; }
  })();
  return syncing;
}
function controls() {
  el("start").disabled = !ready || starting;
  el("start").textContent = starting ? "Enabling motion…" : running ? "Pause & rest" : current ? "Resume walking" : "Start walking";
  el("start").setAttribute("aria-pressed", String(running));
  el("finish").disabled = !current;
  el("log-scuff").disabled = !current;
  el("effort").disabled = !current;
  el("active-walk").hidden = !current;
  el("active-label").textContent = running ? `Walking · ${format(current.steps)} steps this walk` : "Walk paused · take your time";
  el("quick-pause").disabled = starting;
  el("quick-pause").textContent = running ? "Pause & rest" : "Resume";
  el("manual-add").disabled = !ready || !!current;
  document.querySelectorAll("[data-step-goal], #step-target-form button, #step-settings-save").forEach(button => { button.disabled = !ready; });
}
function render() {
  const today = [...sessions.values()].filter(s => s.date === day);
  const total = today.reduce((sum, s) => sum + s.steps, 0);
  const seconds = today.reduce((sum, s) => sum + s.seconds, 0);
  const meters = today.reduce((sum, s) => sum + s.steps * s.stepLength / 100, 0);
  const metrics = timingMetrics(today);
  const support = el("metric-support").value;
  const selected = today.filter(s => support === "all" || s.support === support);
  const selectedMetrics = timingMetrics(selected);
  const speed = estimatedSpeed(selected);
  const intervals = selected.reduce((sum, s) => sum + s.intervalCount, 0);
  el("total").textContent = format(total);
  el("goal-label").textContent = format(preferences.target);
  el("ring").style.setProperty("--progress", `${Math.min(total / preferences.target, 1) * 100}%`);
  el("ring").setAttribute("aria-valuemax", String(preferences.target));
  el("ring").setAttribute("aria-valuenow", String(Math.min(total, preferences.target)));
  el("ring").setAttribute("aria-valuetext", `${total} of ${preferences.target} steps`);
  el("encouragement").textContent = total >= preferences.target ? "Your goal is reached. Take time to rest." : total ? `${format(preferences.target - total)} steps to your goal. Go gently.` : "A little movement. A moment to rest.";
  document.querySelectorAll("[data-step-goal]").forEach(button => button.setAttribute("aria-pressed", String(Number(button.dataset.stepGoal) === preferences.target)));
  el("time").textContent = timeLabel(seconds);
  el("distance").textContent = meters >= 1000 ? `${(meters / 1000).toFixed(2)} km` : `${format(meters)} m`;
  el("cadence").textContent = metrics ? `${Math.round(metrics.cadence)} /min` : "—";
  el("metric-cadence").textContent = selectedMetrics ? `${Math.round(selectedMetrics.cadence)} /min` : "—";
  el("speed").textContent = speed === null ? "—" : `${speed.toFixed(2)} m/s`;
  el("variability").textContent = selectedMetrics ? `${selectedMetrics.variability.toFixed(1)}%` : "—";
  el("ratio").textContent = selectedMetrics?.ratio ? `${selectedMetrics.ratio.toFixed(2)} : 1` : "—";
  el("scuffs").textContent = format(selected.reduce((sum, s) => sum + s.scuffs, 0));
  el("metric-sample").textContent = selectedMetrics ? `Based on ${format(intervals)} detected intervals today${support === "all" ? "." : ` with ${supportLabels[support].toLowerCase()}.`}` : `${format(intervals)} of 10 detected intervals needed. Manual walks do not supply gait timing.`;
  el("support-label").textContent = supportLabels[current?.support || preferences.support];
  el("export").disabled = !sessions.size;
  controls();
  if (!el("panel-history").hidden) renderHistory();
}
function applyPreferences() {
  el("support").value = preferences.support;
  el("length").value = preferences.stepLength;
  el("bout").value = preferences.boutMinutes;
  el("custom-goal").value = preferences.target;
  el("bout-status").textContent = `Short walks with a rest reminder every ${preferences.boutMinutes} minute${preferences.boutMinutes > 1 ? "s" : ""}.`;
}
async function load() {
  syncStatus("Loading saved progress…");
  try {
    const data = await request("GET");
    for (const session of data.sessions) if (!pending.has(session.id) && session.id !== current?.id) sessions.set(session.id, session);
    if (!pendingPreferences && data.preferences) preferences = data.preferences;
    applyPreferences();
    ready = true;
    syncStatus(pending.size || pendingPreferences ? "Saving progress…" : "Saved progress is up to date");
    if (!current) status("Ready when you are. Carry your phone securely at your waist or in a pocket.");
    render();
  } catch {
    syncStatus("Cannot load saved progress · tap Retry sync in Settings", true);
    if (!ready) status("Check your connection, then choose Retry sync in Settings.");
  }
}
function newSession(source, steps = 0, seconds = 0) {
  return { id: crypto.randomUUID(), revision: 0, date: day, steps, seconds, source, support: preferences.support,
    stepLength: preferences.stepLength, intervalCount: 0, intervalSum: 0, intervalSquares: 0,
    oddSum: 0, evenSum: 0, scuffs: 0, effort: null };
}
async function releaseWake() {
  const lock = wakeLock;
  wakeLock = null;
  try { await lock?.release(); } catch { /* Already released by the browser. */ }
}
async function keepAwake() {
  if (!el("awake").checked || !running || document.hidden || wakeLock) return;
  if (!("wakeLock" in navigator)) {
    el("awake-status").textContent = "Screen wake lock is unavailable in this browser.";
    return;
  }
  try {
    const lock = await navigator.wakeLock.request("screen");
    if (!running || !el("awake").checked || document.hidden) { await lock.release(); return; }
    wakeLock = lock;
    el("awake-status").textContent = "Screen stays awake during this walk.";
    lock.addEventListener("release", () => {
      if (wakeLock === lock) wakeLock = null;
      el("awake-status").textContent = "Screen wake lock is off.";
    });
  } catch { el("awake-status").textContent = "Screen wake lock is unavailable. Keep your screen on to count."; }
}
function pause(message = "Paused. Rest as long as you need.") {
  running = false;
  window.removeEventListener("devicemotion", onMotion);
  detector.reset(); previousStep = null;
  void releaseWake();
  if (current) markSession();
  el("bout-status").textContent = `Rest break · Resume starts a fresh ${preferences.boutMinutes}-minute walk.`;
  status(message); render(); void flush();
}
function onMotion(event) {
  if (!running || !current) return;
  checkDay();
  if (!running) return;
  const acceleration = event.accelerationIncludingGravity;
  if (!acceleration || ![acceleration.x, acceleration.y, acceleration.z].every(Number.isFinite)) return;
  const now = performance.now();
  lastMotion = now;
  if (now - boutStarted >= preferences.boutMinutes * 60000) {
    pause("Time for a rest. Tracking is paused; resume when you feel ready."); return;
  }
  const times = detector.push(acceleration, now);
  if (!times.length) return;
  previousStep = recordIntervals(current, times, previousStep);
  current.seconds = Math.ceil(current.intervalSum);
  markSession(); render();
  status("Counting estimated steps. Pause whenever you need a rest.");
  if (current.steps >= 99990) pause("This walk has reached its recording limit. Finish to start another.");
}
async function startWalk() {
  if (!ready || starting) return;
  if (running) { pause(); return; }
  if (!window.isSecureContext || !("DeviceMotionEvent" in window)) {
    status("Motion tracking is unavailable here. Add your walk manually below."); return;
  }
  starting = true; controls();
  try {
    if (typeof DeviceMotionEvent.requestPermission === "function") {
      const permission = await DeviceMotionEvent.requestPermission();
      if (permission !== "granted") { status("Motion permission is off. Enable it in browser settings or add steps manually."); return; }
    }
    checkDay();
    if (!current) current = newSession("sensor");
    running = true; previousStep = null; detector.reset();
    boutStarted = performance.now(); lastMotion = null; visibleSince = boutStarted;
    window.addEventListener("devicemotion", onMotion);
    status("Waiting for walking motion. The first few steps calibrate the counter.");
    void keepAwake();
  } catch { status("Motion access is unavailable. Check permissions or add your walk manually."); }
  finally { starting = false; render(); }
}
function finishWalk() {
  if (!current) return;
  pause("Walk finished. Take a comfortable rest.");
  current = null; el("effort").value = ""; applyPreferences(); render();
}
function checkDay() {
  const nextDay = localDate();
  if (nextDay === day) return;
  if (current) finishWalk();
  day = nextDay;
  status("A new day has started. Choose Start walking when you are ready.");
  render();
}
function setTarget(target) {
  if (!ready || !Number.isInteger(target) || target < 1 || target > 5000) return;
  preferences = { ...preferences, target };
  pendingPreferences = { ...preferences };
  el("custom-goal").value = target;
  render(); void flush();
}
function renderHistory() {
  const container = el("history");
  container.replaceChildren();
  const rows = [...sessions.values()].filter(s => s.steps || s.scuffs).sort((a, b) => b.date.localeCompare(a.date));
  if (!rows.length) {
    const empty = document.createElement("p"); empty.className = "step-empty";
    empty.textContent = ready ? "Your walks appear here as you take your first steps." : "Connect and retry sync in Settings to load your walks.";
    container.append(empty); return;
  }
  for (const session of rows.slice(0, 60)) {
    const row = document.createElement("div"); row.className = "step-history-row";
    const date = new Date(`${session.date}T12:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" });
    const labels = [date, `${format(session.steps)} steps`, `${supportLabels[session.support]} · ${session.source === "manual" ? "Manual" : "Phone estimate"}`, `${timeLabel(session.seconds)} · ${pending.has(session.id) ? "Not yet saved" : "Saved"}`];
    labels.forEach((label, index) => { const item = document.createElement(index < 2 ? "strong" : "span"); item.textContent = label; row.append(item); });
    if (session.effort !== null || session.scuffs) {
      const observation = document.createElement("span");
      observation.className = "step-history-observation";
      observation.textContent = [session.effort === null ? null : `Effort ${session.effort}/10`, session.scuffs ? `${session.scuffs} foot-drag observation${session.scuffs === 1 ? "" : "s"}` : null].filter(Boolean).join(" · ");
      row.append(observation);
    }
    container.append(row);
  }
  if (rows.length > 60) { const note = document.createElement("p"); note.className = "step-hint"; note.textContent = "Showing the most recent 60 walks. Export CSV for all loaded records."; container.append(note); }
}
function activateTab(tab) {
  document.querySelectorAll(".step-tabs [role=tab]").forEach(button => {
    const selected = button === tab;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
    document.getElementById(button.getAttribute("aria-controls")).hidden = !selected;
  });
  if (tab.id === "step-tab-history") renderHistory();
}
const tabs = [...document.querySelectorAll(".step-tabs [role=tab]")];
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", event => {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); activateTab(tabs[next]); tabs[next].focus(); }
  });
});
document.querySelectorAll("[data-step-goal]").forEach(button => button.addEventListener("click", () => setTarget(Number(button.dataset.stepGoal))));
el("target-form").addEventListener("submit", event => { event.preventDefault(); setTarget(Number(el("custom-goal").value)); });
el("start").addEventListener("click", startWalk);
el("quick-pause").addEventListener("click", startWalk);
el("metric-support").addEventListener("change", render);
el("finish").addEventListener("click", finishWalk);
el("settings-form").addEventListener("submit", event => {
  event.preventDefault(); if (!ready) return;
  preferences = { ...preferences, support: el("support").value, stepLength: Number(el("length").value), boutMinutes: Number(el("bout").value) };
  pendingPreferences = { ...preferences }; applyPreferences(); render(); void flush();
});
el("manual-form").addEventListener("submit", event => {
  event.preventDefault(); if (!ready || current) return;
  checkDay();
  const steps = Number(el("manual-steps").value);
  const seconds = Math.round(Number(el("manual-minutes").value) * 60);
  if (!Number.isInteger(steps) || steps < 1 || steps > 100000 || seconds < 6 || seconds > 86400) return;
  const session = newSession("manual", steps, seconds);
  sessions.set(session.id, session); pending.set(session.id, session);
  el("manual-form").reset();
  status(`${format(steps)} manual steps added to today’s record.`);
  render(); void flush();
});
el("log-scuff").addEventListener("click", () => {
  if (!current) return;
  if (current.scuffs >= 1000) return;
  current.scuffs++; markSession(); render(); void flush();
});
el("effort").addEventListener("change", () => {
  if (!current) return;
  current.effort = el("effort").value === "" ? null : Number(el("effort").value);
  markSession();
  if (current.effort >= 7 && running) pause("High effort recorded. Tracking is paused for a rest.");
  void flush();
});
el("awake").addEventListener("change", () => {
  if (el("awake").checked) {
    el("awake-status").textContent = running ? "Requesting screen wake lock…" : "Screen wake lock is requested when you start walking.";
    void keepAwake();
  } else { void releaseWake(); el("awake-status").textContent = "Screen wake lock is off."; }
});
el("retry").addEventListener("click", async () => {
  el("retry").disabled = true;
  if (ready) await flush();
  if (!pending.size && !pendingPreferences) await load();
  el("retry").disabled = false;
});
el("export").addEventListener("click", () => {
  const rows = [["Date", "Steps", "Walking seconds", "Estimated meters", "Source", "Walking aid", "Observed scuffs", "Effort (0-10)", "Timing variability (%)", "Alternating interval ratio", "Save status"]];
  for (const s of [...sessions.values()].sort((a, b) => b.date.localeCompare(a.date))) {
    const m = timingMetrics([s]);
    rows.push([s.date, s.steps, s.seconds, (s.steps * s.stepLength / 100).toFixed(1), s.source, supportLabels[s.support], s.scuffs, s.effort ?? "", m?.variability.toFixed(1) ?? "", m?.ratio?.toFixed(2) ?? "", pending.has(s.id) ? "Pending" : "Saved"]);
  }
  const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a"); link.href = url; link.download = `sarvam-walks-${day}.csv`; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
window.addEventListener("online", async () => { if (ready) await flush(); else await load(); });
window.addEventListener("pagehide", () => { handoff(); void flush(); });
window.addEventListener("beforeunload", event => {
  if (pending.size || pendingPreferences) { event.preventDefault(); event.returnValue = ""; }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { handoff(); void flush(); return; }
  checkDay(); visibleSince = performance.now();
  if (running && (lastMotion === null || performance.now() - lastMotion > 3000)) {
    detector.reset(); previousStep = null;
    status("Counting resumes here. Steps while your browser was suspended are not recorded.");
  }
  void keepAwake(); void flush();
});
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/steps-sw.js", { scope: "/" }).then(value => {
    registration = value;
    el("background-status").textContent = "sync" in value ? "Background saving and browser-scheduled retries are supported." : "Background saving is supported. Unsent steps retry while this page is open.";
  }).catch(() => { el("background-status").textContent = "Background saving is unavailable. Keep this page open until progress is saved."; });
  navigator.serviceWorker.addEventListener("message", event => {
    if (event.data?.type === "SARVAM_STEPS_SAVED") {
      for (const saved of event.data.sessions) {
        if (pending.get(saved.id)?.revision === saved.revision) pending.delete(saved.id);
      }
      if (!pending.size && !pendingPreferences) syncStatus("All progress saved");
      render();
    }
    if (event.data?.type === "SARVAM_SYNC_STEPS") {
      void flush().finally(() => event.ports[0]?.postMessage({ done: true, pending: !!(pending.size || pendingPreferences) }));
    }
  });
} else el("background-status").textContent = "Background saving is unavailable. Keep this page open until progress is saved.";
setInterval(() => {
  checkDay();
  if (running && !document.hidden) {
    const now = performance.now();
    if (now - boutStarted >= preferences.boutMinutes * 60000) pause("Time for a rest. Tracking is paused; resume when you feel ready.");
    else if (now - Math.max(lastMotion ?? boutStarted, visibleSince) > 10000) {
      pause("No motion sensor signal. Check permissions or add your steps manually.");
      if (current && !current.steps && !current.scuffs) { current = null; render(); }
    } else {
      const remaining = Math.max(0, Math.ceil((preferences.boutMinutes * 60000 - (now - boutStarted)) / 1000));
      el("bout-status").textContent = `Next rest in ${timeLabel(remaining)} · ${supportLabels[current.support]}`;
    }
  }
}, 1000);
setInterval(() => { void flush(); }, 5000);
controls();
void load();
