// Names this cache so a future release can replace it without touching unrelated browser caches.
const CACHE_NAME = "alien-chromatic-v1"; // Stores the current application cache version.
// Lists the local files that make up the application shell.
const APP_FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"]; // Identifies files to keep available offline.
// Runs when the browser installs this service worker.
self.addEventListener("install", (event) => { // Handles first-time installation of the offline worker.
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES))); // Downloads and stores the application shell before installation completes.
  self.skipWaiting(); // Allows the newly installed worker to take control without waiting for old tabs to close.
}); // Ends the install event handler.
// Runs when the browser activates this service worker.
self.addEventListener("activate", (event) => { // Handles activation and removal of obsolete app caches.
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))); // Deletes older caches belonging to previous app versions.
  self.clients.claim(); // Makes the active worker control open application pages.
}); // Ends the activate event handler.
// Handles requests made by pages controlled by this worker.
self.addEventListener("fetch", (event) => { // Intercepts local app requests so cached files can load offline.
  if (event.request.method !== "GET") return; // Leaves non-GET requests untouched because this app does not cache form submissions.
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => { // Uses a cached file first and otherwise tries the network.
    if (new URL(event.request.url).origin === self.location.origin && response.ok) { // Only caches successful responses from this app's own origin.
      const copy = response.clone(); // Copies the response because a response body can only be consumed once.
      caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)); // Saves the successful same-origin response for later offline use.
    } // Ends the same-origin caching condition.
    return response; // Returns the requested network response to the browser.
  }).catch(() => caches.match("./index.html")))); // Falls back to the app shell if a network request fails.
}); // Ends the fetch event handler.
