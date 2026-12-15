// Service worker mínimo: no guarda nada en caché ni intercepta la red.
// Solo existe para que el iPhone trate la web como una app instalada
// (lo necesita para poder poner el número rojo en el icono).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
