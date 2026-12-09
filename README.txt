VETAIMS v0.3.18 — PWA EVALUATION PACKAGE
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

V0.3.9: protocol stages share the actual administration log with Tab 5. Plans are separate; optional calculated delivered dose is based on entered actual concentration, volume and recorded weight. Regional technique and site are documented per administration. No prescribing or local anaesthetic cumulative safety limits are provided. Evaluation only.

V0.3.10: Tabs 2 and 3 use independently collapsible sections, closed on a fresh launch or different case, with expand/collapse all and live AVA status counts. Protocol headings show actual administration counts. Unsaved medication drafts remain visible; report content is independent of screen collapse state. No change to patient data format or clinical calculations.

V0.3.17: Structured shared medication entry: grouped generic name picker with editable drug name, actual strength and unit, actual dose and unit, route, administration time and staff. Optional arithmetic check from actual concentration and volume; % w/v conversion only for verified weight/volume preparations. No recommended doses or default concentrations. Legacy fields retained. Evaluation only.

V0.3.17: Tab 10 remains visible but the dosing library is excluded from this public evaluation edition pending publication-permission and clinical review.



V0.3.17 — Save feedback fix: Manual Save buttons now report local storage write/read-back confirmation or failure beside the case header and archive. Reviewed cases can be saved without unlocking them. Backup and restore procedures remain unchanged.


V0.3.17 — Required fields: red asterisks mark patient name, MRN, documented by, reviewed by and review date/time; Tab 4 marks the saved monitoring observation requirement. Tab 8 shows live readiness, links to missing fields, and outstanding drafts. Whitespace-only identity/sign-off entries are not accepted. Existing clinical finalisation requirements, infusion confirmation, data format and clinical calculations otherwise unchanged.


V0.3.17 experimental offline monitor capture: Tab 4 > Scan patient monitor. Choose or capture a JPEG/PNG, select a parameter, then draw tightly around its isolated number (or tap two corners). The bundled numerical template matcher works locally without Tesseract.js, network, API key or image upload. It does not perform whole-screen OCR or infer labels. Read marked areas and optionally reuse them on the same case only with identical framing/layout. No photos or region definitions are permanently stored. Uncertain values remain blank; manual edits are supported. Explicitly verify every entered reading, units, BP source and observation time, then transfer to the unsaved grid entry and save normally. Do not use for clinical documentation until validated on actual monitors, devices, and workflows. No validated accuracy or time savings. Public evaluation with fictional cases only; reference dosing library excluded.


V0.3.17 report preview: Report / PDF opens a complete local preview. Print / Save PDF invokes the browser print sheet; Download report (HTML) and Share report file (HTML, where supported) export a self-contained, script-free report. HTML is not PDF. iPad Home Screen printing can fail; export a backup before moving between browser storage contexts. Verify all output pages and do not share patient files to unapproved destinations. Physical iPad testing pending.

V0.3.18 — Update manager: network-only version.json check, explicit backup confirmation and guarded install/restart. Finish clinical work, review the current case, resolve unfinished entries and close every other VetAIMS window before installing. For old cached editions, open update.html at the existing HTTPS application URL in the same browser/storage context; an installed PWA may have separate storage. Never clear website data or uninstall before verifying backups. No automatic forced activation or patient-data transfer. The browser may activate a waiting worker normally after all windows close. Mixed-release cache downloads are rejected. For every future release, bump VERSION in sw.js and pwa.js, the index.html release meta marker and version.json together. Physical iPad and end-to-end service worker testing remain pending; evaluation only.

V0.3.20: independently sourced evaluation starter library (27 entries); separate local clinic formulary import, editing, review attestation and export. No licensed textbook content included in public package. Formulary stored separately from cases; export separately before changing storage context. Typed reviewer is not authentication. Clinical validation and real-device PWA tests pending.

V0.3.20: public library expanded to 39 entries from 27. Added feline sedation/co-induction and analgesia from AAFP 2018, ISFM 2022, and ketamine adjunctive perioperative guidance from WSAVA Table 16. Guideline and product label source types explicitly labelled. New entries have automatic arithmetic disabled pending review. No private textbook data in this package.

V0.3.22: eligible reference arithmetic, selected-dose volume and final-concentration infusion rate calculators. No defaults or order transfer. Maximum total doses and unreviewed local formulary arithmetic remain blocked. Source ranges unchanged; independent clinical validation pending.

V0.3.22 — Master archive: universal multi-file JSON import (schema 1 individual cases, JA-archive/AMAH-archive and encrypted V0.3.22 archives). Preview new/identical/differing/invalid; matching IDs are compared ignoring update timestamp and source metadata. Existing reviewed/current cases cannot be replaced; preserve both creates a separate ID for reconciliation. Existing drafts may be replaced only by explicit choice; backup first. Source profiles and import history are local, descriptive, not authenticated. Date-range export filters procedure date. Optional encrypted JSON uses Web Crypto AES-256-GCM, PBKDF2-SHA256 600,000 iterations, random salt and IV; password loss is unrecoverable. Export encryption does not protect browser data. File transfer is manual, not sync; local storage capacity and actual device testing remain limitations. Use fictional data; clinical/security validation pending.
