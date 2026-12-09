# VetAIMS — Specialist Clinical Edition

Veterinary Anaesthesia Information Management System · v0.3.17

By Joseph AU, RVN AVN CertVNECC cVBL HABc FFCP HUB-CMI · Certified RECOVER BLS/ALS Instructor

**Evaluation prototype — fictional cases only. Not approved for clinical use.**

Static PWA, no patient database on the host. See [deployment and validation instructions](README.txt). Never commit patient records or case backups.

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
