# VetAIMS — Specialist Clinical Edition

Veterinary Anaesthesia Information Management System · v0.3.34 · Clinical Pilot

By Joseph AU, RVN AVN CertVNECC cVBL HABc FFCP HUB-CMI · Certified RECOVER BLS/ALS Instructor

## Release notes

V0.3.27 retains two selectable safety workflows: Standard (14 checks) and Comprehensive AVA (48 checks). AVA sections display in chronological order without changing original group or item identifiers. Hospital-specific workflow is retired for new selections; historical attestations and concerns remain readable in existing records and reports and legacy imports remain valid. Drafts using the retired workflow must select Standard or AVA before a new review. Existing reviewed records are not changed. No change to archive schema, storage key, reference doses or clinical calculations. Clinical and device acceptance testing remains pending. The public package excludes the private Plumb’s-derived library.

## Deployment and migration

Serve all files together on a stable approved HTTPS origin. GitHub Pages can serve the public application, but do not commit patient records, backups, private references or clinic formularies. Use a dedicated approved origin for clinical deployment: GitHub project sites share an origin, and path namespacing is not a security boundary. Keep the URL stable; export and verify patient archives and clinic formularies separately before upgrades or storage-context changes. Use the Update Manager after finishing active work. Older cached installations can open update.html in the same storage context. Never clear site data or uninstall before verifying backups. Browser and installed PWA storage may be separate.

## Archive and clinical governance

Schema 1 individual cases, legacy JA-archive/AMAH-archive backups and encrypted V0.3.22 archives remain supported. Universal Import previews duplicates and conflicts; reviewed/current cases cannot be replaced by batch import. Master archive profiles are descriptive, not authenticated roles. Optional encrypted backup uses AES-256-GCM and PBKDF2-SHA256 (600,000 iterations); it does not encrypt browser storage. Keep passwords securely and separately. Transfer files only through approved channels. PMS remains the authoritative permanent record. Local storage may be lost or evicted and is not a validated clinical database. Verify reviewed records in the PMS and maintain secure backups.

## Clinical pilot readiness

Clinical, pharmacological, security and physical-device acceptance testing remain pending. Obtain organisational governance approval and verify the intended workflow before clinical use; use non-patient acceptance-test records until approval. No authenticated signatures, tamper-proof audit trail, device alarms, central sync or native PDF generation. Reference arithmetic is not a prescription; verify species, current weight, source, indication, clinician-selected dose and actual prepared concentration. OCR recognises selected isolated digits, not full monitor screens, and requires human verification; validate on actual monitor/device combinations before clinical use. Foreground reminders are not clinical alarms. Browser printing may fail on iPad; HTML export is not PDF. Verify all report pages and PMS filing. The software is not endorsed by AVA.

## iPad installation

Open the approved HTTPS address in Safari, use Share > Add to Home Screen, and launch while online. Verify offline launch, record persistence after restart, backup and restore, print/share, and controlled update using acceptance-test records. Close every other app window before installing updates. The ZIP is a deployment package, not an iPad application.

For every subsequent release, bump the release meta marker, pwa.js, sw.js and version.json together and publish all assets atomically. The service worker rejects mixed versions and does not intentionally force activation during active work.

V0.3.27: Compact calculator controls, fixed desktop reference columns and responsive stacked cards at widths ≤900px. Reference volume/rate remains available independently of optional selected dose. Only below-reference IV propofol/alfaxalone induction arithmetic can be explicitly authorised with rationale; all upper-range, special-regimen and unreviewed clinic restrictions remain. No medication order or pump setting is generated.

V0.3.27 — Rapid Clinical Entry: single-tap safety statuses and short clinical choice lists, keyboard-accessible segmented controls, numeric keypad hints, original select values and save/draft events preserved. Long lists remain native selects. No bulk confirmation or new clinical defaults. Includes V0.3.26 calculator safeguards and responsive layout. Real-device and clinical acceptance remain pending.

V0.3.28 — Infusion Workflow Optimisation: removes nine legacy manual infusion inputs from new grid observations; preserves original fields on historical records and drafts. Read-only summary shows structured settings effective at the observation timestamp, not live pump readings; a shortcut opens the existing infusion manager and restores the observation draft. Historical manual values remain in reports separately from managed totals. No changes to medication references, infusion history schema, dose calculations, or archive storage key. Clinical and physical device acceptance remain pending.

V0.3.34 — Compact Clinical Entry: restricts single-tap segmented selection buttons to Tab 2 safety workflow and checklist statuses. Restores original native dropdowns for grid observations and other clinical choice lists; numeric keypad hints retained. V0.3.28 infusion summary, draft preservation and historical infusion reporting retained. No changes to case schema, storage keys, clinical choices or dosing libraries. Physical-device and clinical acceptance remain pending.

V0.3.34 — Clinical Streamlining: retires redundant new-entry fields in assessment, monitoring and recovery; historical values remain read-only where recorded. Removes managed CRI actions from general medication entry, retaining actual bolus, fluid/blood and other administrations. Structured infusion history is authoritative for managed channels. Protocol reports contain administration counts and one detailed medication log; recovery observations print once. Optional empty administrative fields omitted, essential missing fields and safety findings retained. No automatic archive deletion; schema and storage keys unchanged. Clinical and physical-device acceptance remain pending.

V0.3.34 — Monitoring Layout Reorder: advanced monitoring and anaesthetic support, followed by managed fluids/CRIs, appear above the vital trend graph and its exact numeric observations. Screen and report use the same timestamp columns and order; event markers and editing actions remain aligned. Quick section navigation on screen. The proportional full-case trend overview follows the detailed grid. No changes to observation values, infusion calculations, archive schema or dosing libraries. Physical-device and clinical acceptance remain pending.

V0.3.34 — Resuscitation Status & Clinical Identity: optional schema-1 resuscitation decision and verification history; explicit CPR scope, no default consent; visible status across clinical tabs, monitoring/infusion dialogs, archive and reports. Safety checkpoint reports missing or late verification; existing review exception process retained. Older cases import unchanged and display Not documented. No treatment blocked by code status. Private reference data excluded from public package. Clinical and device acceptance pending.

V0.3.34 — Built-in Atlas training workspace: toolbar opens the embedded 6 h 45 min synthetic case in an independent local storage namespace. Fresh practice copies preserve earlier training records. Training records, backups, and report headers are explicitly marked; marked training files are imported only in training mode. No real patient data should be entered in training. The fixture is available offline with the cached application. Clinical archive schema and key remain unchanged. Physical device and clinical acceptance remain pending.

V0.3.34 — Adaptive Clinical Workspace: compact sticky clinical identity, case/display menus, responsive tab selector, viewport-based Auto/Compact/Standard/Extended layouts, recent monitoring windows, full-screen compact entry dialogues and collapsible training guide/infusion channels. Local storage and clinical data schema unchanged. Simulated browser tests only; clinical and physical-device validation pending.
