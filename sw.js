// Guarda la app para abrirla sin conexión (los datos se guardan aparte, en localStorage)
// y muestra las notificaciones que llegan por Firebase Cloud Messaging.
var VERSION = 'v66';
var FIREBASE_SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
importScripts('config.js');
if (self.APP_CONFIG && self.APP_CONFIG.firebase) {
  try {
    importScripts(FIREBASE_SDK + 'firebase-app-compat.js', FIREBASE_SDK + 'firebase-messaging-compat.js');
    firebase.initializeApp(self.APP_CONFIG.firebase);
    firebase.messaging().onBackgroundMessage(function (m) {
      var d = m.data || {};
      return self.registration.showNotification(d.titulo || 'Programas', {
        body: d.cuerpo || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png',
        tag: d.tag || undefined, renotify: !!d.tag, data: { url: d.url || './' }
      });
    });
  } catch (e) { /* sin notificaciones */ }
}

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var destino = new URL((e.notification.data && e.notification.data.url) || './', self.location.href).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (lista) {
    for (var i = 0; i < lista.length; i++) {
      if ('focus' in lista[i]) { lista[i].navigate(destino); return lista[i].focus(); }
    }
    return self.clients.openWindow(destino);
  }));
});
var ARCHIVOS = ['./', 'index.html', 'styles.css', 'app.js', 'config.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png'];

self.addEventListener('install', function (e) {
  // cache: 'reload' = pedir la versión nueva al servidor, no la que tenga guardada el navegador
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return c.addAll(ARCHIVOS.map(function (u) { return new Request(u, { cache: 'reload' }); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function guardarCopia(req, r) {
  if (r && (r.ok || r.type === 'opaque')) {
    var copia = r.clone();
    caches.open(VERSION).then(function (c) { c.put(req, copia); });
  }
  return r;
}

self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  var propio = url.origin === location.origin;
  var fuente = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || (url.hostname === 'cdnjs.cloudflare.com' && url.pathname.indexOf('/pdf.js/') >= 0);
  if (!propio && !fuente) return; // la API siempre va a la red
  var base = self.registration.scope;
  var archivo = propio && url.href.indexOf(base) === 0 ? url.pathname.slice(new URL(base).pathname.length) : null;
  var esApp = e.request.mode === 'navigate' || (archivo != null && ARCHIVOS.indexOf(archivo) >= 0) || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (esApp) {
    // La app se abre al instante con lo guardado y se refresca por detrás.
    // Una versión nueva (sw.js con otra VERSION) se instala sola y la app ofrece "Actualizar".
    var clave = e.request.mode === 'navigate' ? 'index.html' : e.request;
    var red = fetch(e.request).then(function (r) { return e.request.mode === 'navigate' ? r : guardarCopia(e.request, r); });
    e.respondWith(caches.match(clave).then(function (guardado) {
      if (guardado) { e.waitUntil(red.catch(function () { /* sin conexión */ })); return guardado; }
      return red.catch(function () { return caches.match('index.html'); });
    }));
    return;
  }
  // Lo demás (guías, mapa, íconos): red primero, caché si no hay conexión.
  e.respondWith(fetch(e.request).then(function (r) { return guardarCopia(e.request, r); }).catch(function () {
    return caches.match(e.request).then(function (r) { return r || caches.match('index.html'); });
  }));
});
