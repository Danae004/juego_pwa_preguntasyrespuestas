const CACHE_NAME = 'quizrush-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/categorias.html',
  '/juego.html',
  '/css/style.css',
  '/js/main.js',
  '/js/game.js',
  '/js/data.js',
  '/js/pwa.js',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

// Instalar Service Worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache abierto');
        return cache.addAll(urlsToCache);
      })
  );
});

// Activar Service Worker
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('Eliminando cache viejo:', cache);
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

// Fetch events
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Devuelve la respuesta en cache o hace la petición
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});