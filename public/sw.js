// 轻量 Service Worker：满足安卓 Chrome (vivo/红米等) PWA 安装条件
// 采用网络优先策略，不缓存老旧代码，更新立刻生效
const CACHE_NAME = 'haiyan-pwa-v1';
self.addEventListener('install', (e) => {
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', (e) => {
  // 直接走网络，保证每次部署更新都能第一时间拿到最新版
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
