# Alien Chromatic

An offline-first colour design studio prototype for Android and Windows browsers.

## Run it
1. Extract the ZIP.
2. Open `index.html` in a modern browser to use the core studio.
3. For installable PWA/offline caching, serve the folder from a local static web server (or install through a hosting origin once deployed). Browsers generally do not allow service workers from `file://` URLs.
4. On Android Chrome, open the hosted app and use the browser menu's **Install app** or **Add to Home screen** option when available.
5. On Windows Edge/Chrome, use the install icon in the address bar when available.

## Current implemented tools
- Palette generation with harmony and mood controls, locking, shuffle, reorder, direct HEX edits, add/remove not currently offered, undo/redo, and copy.
- HEX, RGB, HSL and OKLCH readouts; native colour picker and numeric editing.
- Linear, radial and conic gradients with CSS copy.
- WCAG contrast ratio checks and approximate colour-vision simulation.
- Semantic design tokens, light/dark mock website preview and tonal scale.
- Local saved palette library and local image colour extraction.
- CSS, JSON, SVG and PNG exports; print-to-PDF; full JSON backup and restore.
- Responsive phone and desktop layouts.

## Offline and storage notes
- The core application logic has no external libraries, fonts, APIs or network calls.
- Palette and token data are stored in this browser's localStorage. Clearing browser data can erase it; export backups regularly.
- The delivery includes a PWA manifest, service worker and SVG app icon. The service worker can only be installed from HTTPS or localhost; opening index.html directly with file:// still runs the core app but cannot activate service-worker offline caching. For a true installable PWA, serve this folder from localhost during testing or an HTTPS static host. The manifest is JSON, and JSON does not permit comments; its field meanings are described here rather than inserting invalid comments into the file.

## Learning note
The HTML, CSS and JavaScript source has explanatory comments throughout. The comments explain the purpose of the page structure, visual rules, data, calculations and interactions. Some compact statements contain multiple JavaScript operations on one physical line; the adjacent comment explains the whole statement.
