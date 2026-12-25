// In-flight saves can outlive the page. The server is the durable store;
// this worker cannot collect motion or retain an offline queue after termination.
self.addEventListener("install", event => { event.waitUntil(self.skipWaiting()); });
self.addEventListener("activate", event => { event.waitUntil(self.clients.claim()); });
self.addEventListener("message", event => {
  if (event.data?.type !== "SARVAM_SAVE_STEPS" || !Array.isArray(event.data.sessions)
    || !event.source?.url || new URL(event.source.url).origin !== self.location.origin) return;
  event.waitUntil((async () => {
    const saved = [];
    const results = await Promise.allSettled(event.data.sessions.slice(0, 100).map(async snapshot => {
      const body = JSON.stringify(snapshot);
      if (body.length > 4096) throw new Error("Snapshot too large");
      const response = await fetch("/api/steps", {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "Content-Type": "application/json" }, body,
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error("Save pending");
      saved.push({ id: snapshot.id, revision: snapshot.revision });
    }));
    try { event.source.postMessage({ type: "SARVAM_STEPS_SAVED", sessions: saved }); } catch { /* The page may have closed after handing off its saves. */ }
    if (results.some(result => result.status === "rejected")) {
      try { await self.registration.sync?.register("sarvam-step-sync"); } catch { /* Retry when the page returns. */ }
    }
  })());
});
self.addEventListener("sync", event => {
  if (event.tag !== "sarvam-step-sync") return;
  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const results = await Promise.all(clients.map(client => new Promise(resolve => {
      const channel = new MessageChannel();
      const timeout = setTimeout(() => { channel.port1.close(); resolve(false); }, 20000);
      channel.port1.onmessage = message => {
        clearTimeout(timeout); channel.port1.close(); resolve(!message.data?.pending);
      };
      client.postMessage({ type: "SARVAM_SYNC_STEPS" }, [channel.port2]);
    })));
    if (results.some(result => !result)) throw new Error("Retry when open pages can sync.");
  })());
});
