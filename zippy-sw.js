// Always revalidate the app shell. Never cache sessions, chat data or media.
const zippyOfflinePage='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{background:#08090b;color:#f6f7fa;font:18px system-ui;padding:30px}button{padding:10px 16px;border:0;border-radius:12px;background:#aa83ff;color:#111b30}</style><h1>Zippy</h1><p>Нет подключения к интернету.</p><button onclick="location.reload()">Повторить</button>';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.mode!=='navigate'||url.origin!==self.location.origin||!url.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 event.respondWith(fetch(req,{cache:'no-store'}).catch(()=>new Response(zippyOfflinePage,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})));
});
