const VERSION = 'v1';
const PAGES = `pages-${VERSION}`;
const ASSETS = `assets-${VERSION}`;
const OFFLINE = '/offline/';
const PRECACHE = [OFFLINE, '/', '/es/', '/favicon.svg', '/icons/icon-192.png'];
const MAX_PAGES = 60;

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches
            .open(PAGES)
            .then((cache) => cache.addAll(PRECACHE))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) => Promise.all(keys.filter((key) => ![PAGES, ASSETS].includes(key)).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

const trim = async (name, max) => {
    const cache = await caches.open(name);
    const keys = await cache.keys();
    for (let i = 0; i < keys.length - max; i++) {
        await cache.delete(keys[i]);
    }
};

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    const isPage = request.mode === 'navigate' || (request.headers.get('accept') || '').includes('text/html');
    if (isPage) {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    if (response.ok) {
                        const copy = response.clone();
                        event.waitUntil(
                            caches
                                .open(PAGES)
                                .then((cache) => cache.put(request, copy))
                                .then(() => trim(PAGES, MAX_PAGES))
                        );
                    }
                    return response;
                })
                .catch(async () => (await caches.match(request)) || (request.mode === 'navigate' ? await caches.match(OFFLINE) : Response.error()))
        );
        return;
    }

    if (url.pathname.startsWith('/_astro/') || url.pathname.startsWith('/icons/') || url.pathname.startsWith('/fonts/')) {
        event.respondWith(
            caches.match(request).then(
                (cached) =>
                    cached ||
                    fetch(request).then((response) => {
                        if (response.ok) {
                            const copy = response.clone();
                            event.waitUntil(caches.open(ASSETS).then((cache) => cache.put(request, copy)));
                        }
                        return response;
                    })
            )
        );
        return;
    }

    event.respondWith(
        caches.match(request).then((cached) => {
            const network = fetch(request)
                .then((response) => {
                    if (response.ok) {
                        const copy = response.clone();
                        event.waitUntil(caches.open(ASSETS).then((cache) => cache.put(request, copy)));
                    }
                    return response;
                })
                .catch(() => cached);
            return cached || network;
        })
    );
});
