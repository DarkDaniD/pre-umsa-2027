'use strict';
// Bump both cache name and app.js readiness check on a new release.
const CACHE='pre-umsa-v1';
const ROOT=new URL('./',self.location).href;
const FILES=['./','index.html','style.css','app.js','data.json','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','bio.pdf','qui.pdf','mat.pdf','fis.pdf'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES.map(f=>new URL(f,ROOT).href));await cache.put(new URL('offline-ready',ROOT).href,new Response('ready'));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('pre-umsa-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith((async()=>{const cache=await caches.open(CACHE),hit=await cache.match(e.request);if(hit)return hit;try{return await fetch(e.request)}catch(err){if(e.request.mode==='navigate')return cache.match(new URL('index.html',ROOT).href);return Response.error()}})())});
