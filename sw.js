self.addEventListener('install', event => {
  console.log('[SW] Installé');
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  console.log('[SW] Activé');
  self.clients.claim();
});

// Notification push simulée (local)
self.addEventListener('message', event => {
  if(event.data && event.data.type === 'show-notification') {
    self.registration.showNotification(event.data.title, {
      body: event.data.body,
      icon: 'icons/icon-192.png',
      tag: event.data.tag || 'routinery'
    });
  }
});