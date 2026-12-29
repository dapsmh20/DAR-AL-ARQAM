DAR AL ARQAM SCHOOL ERP — PWA DESKTOP & MOBILE INSTALL KIT
==============================================================

Includes:
- manifest.webmanifest   (Valid W3C Web App Manifest: standalone, navy & emerald)
- sw.js                  (Shell-only Service Worker — ZERO caching of student/fee/salary/auth data)
- index.html             (Standalone launcher + Navy/Emerald Splash Screen + Chrome/Edge Install button)
- icons/favicon-32.png
- icons/apple-touch-icon-180.png
- icons/icon-192.png
- icons/icon-512.png
- icons/icon-512-maskable.png

QUICK SETUP (1 minute, no database or business logic changes):
1. Your live Google Apps Script /exec URL is ALREADY pre-configured inside index.html — no edits needed!
2. Upload this folder to any free static HTTPS host (GitHub Pages, Netlify, or Firebase Hosting).
3. Open that URL in Google Chrome or Microsoft Edge on Windows.
4. Click the "Install DAR ARQAM ERP" button (or browser address-bar Install icon).
5. The app will install with the official DAR AL ARQAM logo and open in its own standalone desktop window.

SECURITY NOTE:
- Student records, fees, salaries, attendance, and login tokens are NEVER cached by sw.js.
- Live school records require an active internet connection.
