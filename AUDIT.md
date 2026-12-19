# Health for Her: project audit

Date: 2026-12-19. Scope: the live service (Cloudflare Worker + Supabase free tier), the repository and the content. Status is one of **Fixed**, **Owner action** (needs a decision, a key or a person) or **Open** (known limit, no fix possible now).

## High
| # | Finding | Status |
|---|---|---|
| H1 | The Terms page named another organisation ("Physio Nexus Academy"), split across two lines, so the branding check missed it. Privacy and Terms also described workshops, quizzes, student accounts and refunds that this service does not have. | **Fixed**: all legal pages rewritten for this service, the refund page removed, the branding check now catches names split by spaces or line breaks. |
| H2 | The start form was a general orthopaedic form (neck, elbow, knee) with body-part pictures. No hysterectomy, pelvic floor or other women's questions. | **Fixed**: women's assessment is now the default start (stage, operation, ovaries, surgeon's clearance, women's concerns, goals, safety). |
| H3 | No women-specific safety flags (heavy bleeding, wound or fever, burning urine, bulge, pregnancy warning signs). | **Fixed**: added to the database and to the intake and daily feedback; any "yes" stops the programme and routes to a clinician. |
| H4 | The free Supabase project pauses after about a week without activity; the hourly job did nothing without an email key, so nothing kept the database awake. | **Fixed**: the hourly job now makes one small read first. |
| H5 | The camera form check files were not part of the GitHub deploy, and the camera was blocked by the page header on some routes. | **Fixed** (earlier today). |
| H6 | The exercise library was arranged by body region, hiding the women's exercises. | **Fixed**: opens on women's collections (after hysterectomy, pelvic floor, core and back, hips and legs, breathing, pregnancy and after delivery). |
| H7 | **Content is not clinician-reviewed.** Questions, collections, programme templates and the Roman Urdu text were written without a reviewing clinician. | **Owner action**: the notice stays on every page until your reviewer signs off. |
| H8 | **No automatic backups** on the free Supabase plan. Losing the project loses every patient record. | **Owner action / Open**: schedule a regular manual export, or move to a paid plan. |

## Medium
| # | Finding | Status |
|---|---|---|
| M1 | Research screens (research room, research record, research switch, consent chips) were in the clinic's menu. | **Fixed**: hidden from the menu and pages; direct links redirect to the dashboard. No study is registered. |
| M2 | Canonical links, social previews and the PDF footer pointed to a placeholder domain. | **Fixed**: now the live address. Change again when a real domain is bought (`node scripts/set-domain.mjs`). |
| M3 | WhatsApp and phone buttons on the "waiting for approval" screen were dead (no number set). | **Fixed**: they appear only when a number is set in `src/lib/site-config.ts`. |
| M4 | Passwords: minimum 8 characters, and the free plan has no leaked-password check. | **Fixed (partly)**: minimum 10 characters with a capital, a small letter and a number, in the app and in Supabase. The leaked-password check needs Supabase Pro (**Open**). |
| M5 | No automated check that collections, programme templates and the camera list point to real exercises. | **Fixed**: `npm run check:content` runs in the deploy. |
| M6 | Sign-in and sign-up showed an error page when the connection dropped. | **Fixed** (earlier today). |
| M7 | No email provider: the clinic is not emailed about new accounts or assessments, approval emails do not go out, and "forgot password" depends on Supabase's limited built-in mail. The clinic must watch the dashboard. | **Owner action**: set up Resend (needs a domain) or approve accounts by phone and check the dashboard daily. |
| M8 | Clinic contact details (phone, WhatsApp, address, email) are empty placeholders. | **Owner action**: send the details, they go in `src/lib/site-config.ts` and `product.config.json`. |
| M9 | The AI assistant uses the free Cloudflare AI. Roman Urdu answers are weaker than a paid model, and the free daily allowance is limited. | **Open**: review chats in Admin > AI review; switch to a paid model later if needed. |
| M10 | Camera accuracy has not been measured against real recordings; placement and cues exist but thresholds are the original ones. | **Owner action**: send examples of wrong counts or cues per exercise. |
| M11 | The pelvic floor squeeze cannot be seen by the camera or the 3D model, only breathing and posture. | **Open** (limit of the technology; the physiotherapist coaches this). |

## Low
| # | Finding | Status |
|---|---|---|
| L1 | No Content-Security-Policy header (other security headers are set). | **Open**: needs careful testing so it does not break the 3D and camera features. |
| L2 | The site is hidden from search engines. | By design until you launch; tell us when to open it. |
| L3 | Sign-in uses an internal email form for phone-only accounts (`@phone.womenrehab.example`). | **Open**: harmless, must not be changed or those accounts break. |
| L4 | The logo and icons are the starter ones. | **Owner action**: send the final logo. |
| L5 | A few internal screens (admin, study code) still contain research wording that patients never see. | **Open** (cosmetic). |
| L6 | New 3D exercises specific to women's issues need animation work; the existing female exercises (Kegel family, the Knack, pelvic floor bridge, pelvic tilt) are used. | **Open**: list the exercises you want added. |

## Checked and clean
- No keys, tokens or personal data in the repository or its history (the repository is public).
- Camera and microphone: the camera is allowed for this site only, microphone off, and video never leaves the device.
- Patient data is protected by database rules; every patient function refuses an account that the clinic has not approved.
