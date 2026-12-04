CART3R SNIPER — PWA V1.0

WHAT THIS VERSION DOES
- Generates short Discord username ideas locally.
- Copies generated names.
- Saves/removes favorites in a local watchlist.
- Lets you manually label saved names as Unverified, Available (manual), or Taken (manual).
- Installs as a PWA and caches its app shell for offline use.

IMPORTANT LIMITATIONS
- The app does NOT query Discord's private/internal endpoints.
- It does NOT automatically verify username availability.
- It does NOT reserve, claim, or change usernames.
- Use Discord's official app/site to check and change your username.
- Watchlist data is stored in this browser's localStorage. Clearing browser/site data can erase it.

RUN LOCALLY
1. Extract this ZIP.
2. Serve the folder over localhost or HTTPS (service workers do not work from file://).
3. Example with Python installed: python -m http.server 8000
4. Open http://localhost:8000 in your browser.
5. On Android Chrome, use the browser menu > Install app / Add to Home screen.

HOSTING
Upload the extracted files to any static HTTPS host. Then open the HTTPS URL on Android and install it.

This is a starter project, not an official Discord product.