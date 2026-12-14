const cacheName = 'reel-offline-v1'
const base = new URL(self.registration.scope)

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

function localUrl(value) {
  const url = new URL(value, base)
  url.hash = ''
  return url.origin === base.origin && url.pathname.startsWith(base.pathname) ? url.href : null
}

self.addEventListener('message', event => {
  if (event.data?.type !== 'reel-cache-app' || !Array.isArray(event.data.urls)) return
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    const urls = [...new Set(event.data.urls.map(localUrl).filter(Boolean))]
    await Promise.allSettled(urls.map(url => cache.add(url)))
  })())
})

async function rangeResponse(response, value) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(value)
  if (!match || (!match[1] && !match[2])) return response
  const data = await response.arrayBuffer()
  const start = match[1] ? Number(match[1]) : Math.max(0, data.byteLength - Number(match[2]))
  const end = match[1] && match[2] ? Math.min(Number(match[2]), data.byteLength - 1) : data.byteLength - 1
  if (start > end || start >= data.byteLength) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${data.byteLength}` } })
  return new Response(data.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': response.headers.get('Content-Type') || 'video/mp4',
    'Content-Range': `bytes ${start}-${end}/${data.byteLength}`,
    'Content-Length': String(end - start + 1),
    'Accept-Ranges': 'bytes',
  } })
}

self.addEventListener('fetch', event => {
  const request = event.request
  const url = localUrl(request.url)
  if (request.method !== 'GET' || !url || url.endsWith('/reel-offline.js')) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    const range = request.headers.get('Range')
    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request)
        if (response.ok) await cache.put(url, response.clone()).catch(() => {})
        return response
      } catch {
        return await cache.match(url) || await cache.match(base.href) || Response.error()
      }
    }
    const cached = await cache.match(url)
    if (cached) return range ? rangeResponse(cached, range) : cached
    const response = await fetch(request)
    if (response.ok && response.status === 200 && ['script', 'style', 'image', 'font', 'video'].includes(request.destination)) {
      await cache.put(url, response.clone()).catch(() => {})
    }
    return response
  })())
})
