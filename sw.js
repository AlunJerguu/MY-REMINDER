self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json();}catch{}e.waitUntil(self.registration.showNotification(d.title||'MY-REMINDER',{body:d.body||'ถึงเวลาตรวจสอบกิจกรรม',icon:'./icon-192.png',tag:d.tag||'my-reminder',data:{url:self.registration.scope}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{let list=await self.clients.matchAll({type:'window',includeUncontrolled:true});let c=list.find(x=>x.url.startsWith(self.registration.scope));if(c)return c.focus();return self.clients.openWindow(self.registration.scope);})());});
