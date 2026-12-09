# VetAIMS — Specialist Clinical Edition

Veterinary Anaesthesia Information Management System · v0.3.23 · Clinical Pilot

By Joseph AU, RVN AVN CertVNECC cVBL HABc FFCP HUB-CMI · Certified RECOVER BLS/ALS Instructor

## Release notes

V0.3.23 updates interface and report wording for the clinical pilot phase and removes the two built-in sample-case launchers. Existing case data, import schema, local storage key, medication references and clinical calculations are unchanged. Existing sample records are not renamed or deleted. The public package excludes the private Plumb’s-derived library.

## Deployment and migration

Serve all files together on a stable approved HTTPS origin. GitHub Pages can serve the public application, but do not commit patient records, backups, private references or clinic formularies. Use a dedicated approved origin for clinical deployment: GitHub project sites share an origin, and path namespacing is not a security boundary. Keep the URL stable; export and verify patient archives and clinic formularies separately before upgrades or storage-context changes. Use the Update Manager after finishing active work. Older cached installations can open update.html in the same storage context. Never clear site data or uninstall before verifying backups. Browser and installed PWA storage may be separate.

## Archive and clinical governance

Schema 1 individual cases, legacy JA-archive/AMAH-archive backups and encrypted V0.3.22 archives remain supported. Universal Import previews duplicates and conflicts; reviewed/current cases cannot be replaced by batch import. Master archive profiles are descriptive, not authenticated roles. Optional encrypted backup uses AES-256-GCM and PBKDF2-SHA256 (600,000 iterations); it does not encrypt browser storage. Keep passwords securely and separately. Transfer files only through approved channels. PMS remains the authoritative permanent record. Local storage may be lost or evicted and is not a validated clinical database. Verify reviewed records in the PMS and maintain secure backups.

## Clinical pilot readiness

Clinical, pharmacological, security and physical-device acceptance testing remain pending. Obtain organisational governance approval and verify the intended workflow before clinical use; use non-patient acceptance-test records until approval. No authenticated signatures, tamper-proof audit trail, device alarms, central sync or native PDF generation. Reference arithmetic is not a prescription; verify species, current weight, source, indication, clinician-selected dose and actual prepared concentration. OCR recognises selected isolated digits, not full monitor screens, and requires human verification; validate on actual monitor/device combinations before clinical use. Foreground reminders are not clinical alarms. Browser printing may fail on iPad; HTML export is not PDF. Verify all report pages and PMS filing. The software is not endorsed by AVA.

## iPad installation

Open the approved HTTPS address in Safari, use Share > Add to Home Screen, and launch while online. Verify offline launch, record persistence after restart, backup and restore, print/share, and controlled update using acceptance-test records. Close every other app window before installing updates. The ZIP is a deployment package, not an iPad application.

For every subsequent release, bump the release meta marker, pwa.js, sw.js and version.json together and publish all assets atomically. The service worker rejects mixed versions and does not intentionally force activation during active work.
