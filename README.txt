VETAIMS v0.3.8 — PWA EVALUATION PACKAGE
By Joseph AU, RVN AVN CertVNECC cVBL HABc FFCP HUB-CMI · Certified RECOVER BLS/ALS Instructor

DEPLOYMENT (IT / administrator)
1. Extract the ZIP. Serve all six application assets together from a dedicated, stable HTTPS origin (prefer a dedicated hostname, not a shared site). The default page is index.html. Keep all files in the same folder. No server-side database or API is required.
2. Serve manifest.webmanifest as application/manifest+json (application/json also works) and JS as text/javascript or application/javascript. Ensure the service worker and index.html are not held in stale HTTP caches (Cache-Control: no-cache recommended). Do not add third-party analytics, advertising, remote scripts, or patient information to the host. Deploy on an approved host only.
3. Keep the hostname and protocol stable for upgrades. Export JSON backups before updates. The service worker does not intentionally force reloads during active cases.

IPAD INSTALLATION
1. Open the deployed HTTPS URL in Safari while online (not Files or ZIP preview).
2. Share > Add to Home Screen (may be under More) > enable Open as Web App if offered > Add.
3. Open the new VetAIMS icon while connected. Wait for the offline cache confirmation. If not confirmed, close and reopen online and verify.
4. Use a fictional case. Save it, close the app, turn on airplane mode and turn off Wi-Fi, reopen from the Home Screen, verify the case and add an observation. Close and reopen again. Print / Save PDF and export JSON, then verify the outputs. Repeat after device restart. Do not use clinical data until acceptance testing.

DATA AND MIGRATION
This version retains the V0.3.6 localStorage archive format, snapshots, and backup/import functions. The local storage key is unchanged from V0.3.7 at the same VetAIMS HTTPS origin and path. Import backups when moving from another origin, filename or browser storage context. IndexedDB migration is NOT included. Only static software assets are cached by the service worker. There is no central patient database or automatic upload; the previous application's official reference links still open external sites if selected. Browser and home-screen app storage may be separate; data from local HTML and other origins is not automatically transferred. Export backups from the old app and import into the installed app. Local data is not guaranteed against eviction, deletion, or device loss. Use encrypted hospital-managed devices and approved PMS / backup storage; verify completed PDFs in the PMS. Do not store real patient data during evaluation.

TESTING AND LIMITATIONS
No iPad hardware certification. Print/share and storage recovery on actual iPad must be verified. All underlying clinical calculations and features remain unvalidated; not approved for clinical use. Optional wake lock is supported only on compatible secure-context browsers and may be released by the OS. The five-minute reminder is foreground-only and not a clinical alarm; do not rely on it during screen lock, sleep or backgrounding. No IndexedDB migration, central data sync or native PDF generator in this package. The ZIP itself cannot be launched as an iPad app; HTTPS hosting must be arranged first.

GITHUB PAGES EVALUATION SETUP
Create a public repository named VetAIMS (if using GitHub Free), initialise with README, upload the extracted files to the root of main, and configure Settings > Pages > Deploy from a branch > main > / (root). Expected URL: https://josephau21-crypto.github.io/VetAIMS/ . Public hosting exposes source code; never upload any case files or real patient information. GitHub project sites on the same account share a browser origin; path namespacing avoids accidental key collisions but is not a security boundary. Use a dedicated approved origin before considering clinical deployment. No trademark clearance performed.

TABLET EDITION AND UPGRADES
Tablet mode, monitoring focus, night mode, optional wake lock, and foreground reminders are available in the display toolbar. The clinical chart remains high contrast. Before updating, complete active cases and export a full JSON backup. Upload index.html, pwa.js, sw.js, manifest.webmanifest and both icons together in a single commit to the existing publishing branch. Retain the existing URL and do not clear browser site data. After deployment, open online; if an update is waiting, close all app windows after finishing the case and reopen. Verify the version, saved cases, and offline behaviour using fictional records. Never upload JSON or PDF patient files to GitHub.
