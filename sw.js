// De oude Karel & Sofie-agenda is verhuisd naar okiduo.com. Deze worker ruimt zichzelf op.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    try { const keys = await caches.keys(); await Promise.all(keys.map((k) => caches.delete(k))); } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try { const cs = await self.clients.matchAll({ type: "window" }); cs.forEach((c) => { try { c.navigate("https://okiduo.com/"); } catch (err) {} }); } catch (err) {}
  })());
});
