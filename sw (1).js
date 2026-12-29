// حتى يشتغل زر «ثبّت كتطبيق». ارفعه بنفس مكان index.html
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<meta charset="utf-8"><body dir="rtl" style="font-family:sans-serif;text-align:center;padding:40px"><h2>ماكو إنترنت</h2><p>شغّل النت وحدّث الصفحة.</p>',
    { headers: { "Content-Type": "text/html; charset=utf-8" } })));
});
