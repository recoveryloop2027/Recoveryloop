# Decisions

Short notes on important choices. Newest first.

## 2026-11-18: Aligned to the product features document, new history, assessment

- **Name is now "Recovery Loop"** (founder's choice), set in `config/brand.ts`. The company and the features document still say "Recover Loop Ltd".
- **Demo aligned to the features document of 17 Nov 2026** (founder's choice: keep everything, fill MVP gaps, mark 2027+ items "Coming"). Still sample data only. Pricing in the demo is Founding Member £180 for 12 months and Pro £24 a month. Pricing is not on the public home page (founder's choice); the six-stage loop and an employer section are.
- **History is three connected views** (founder asked for all three): the recovery story (`/client/history`), the body-first view (`/client/body`), and a journey for every session. A journey has four steps: the client's words before, the therapist's approved record (areas, what was done, what to expect, home care, chosen follow-up days), the client's words straight after, and the follow-up answers. Components are in `components/history.tsx`.
- **The therapist chooses follow-up days** on the review screen (up to 4, default day 3 and day 10) and writes "what to expect". The features document has cadence settings in v1 (PE2); it is shown in the demo now because the founder asked for it.
- **Assessment** (`/client/assessment`) is five short steps of taps. Its health questions follow the usual shape of a UK massage consultation form (reasons to adapt or delay massage, informed consent). They are a DRAFT in `copy/wording.ts` and must be signed off by the clinical advisor and insurer before real clients use them. Urgent answers show fixed signposting text, never AI.
- **Body areas stay at 18.** The features document says 12 for the MVP; the founder approved 18 earlier and asked to keep what we had.

## 2026-11-12: Public site with a labelled demo

- **Live at recoveryloop.co.uk as a public site plus demo** (founder's choice). There are still no real accounts or saved data. Demo screens carry a "Demo, sample data" strip. Sign-in and data downloads say "Coming soon".
- **Join the pilot is an email link** (founder's choice). The address is `contactEmail` in `config/brand.ts`. It is a placeholder until the founder supplies the real one.
- **Admin and the "all screens" list are not linked anywhere public** and are excluded from search engines (`app/robots.ts`). They still open by direct address, because there is no sign-in to protect them yet.
- **Muscle-anatomy body map** (founder's choice) replaces the mannequin. The model is `public/models/anatomy-muscles.glb`, from the Fit Mit With anatomy atlas (derived from Z-Anatomy and BodyParts3D), licence CC BY-SA 4.0. The licence requires credit, so keep the "3D model credits" link on the body map and the `/credits` page. The file is used unchanged; areas are coloured at display time. Muscles are shown in neutral tones so the tension colours stay readable.
- **Body areas map onto real muscles** in `components/body-map/body-model.tsx`. Knee and foot/ankle are defined by height on the leg, because they are not single muscles.
- **On phones, swiping up or down over the body scrolls the page**; swiping sideways turns the body. Pinch and wheel zoom are off so the page never gets stuck.

## 2026-11-11: Design prototype

- **Prototype first.** The founder asked to agree the design and screens before any backend work. All screens use fake data from `lib/mock-data.ts`.
- **Look and feel ("kinesiology tape").** Cool chalk background (#f6f7f5), deep slate text (#1f2a2e), one cobalt accent (#2d4fc4) inspired by sports tape. Tension on the body map runs from amber to coral. This avoids the cream-and-sage look that most wellness apps use. Fonts: Bricolage Grotesque (headings) and Figtree (body). All of these are placeholders until brand colours and a logo exist.
- **3D body map.** A stylised mannequin built from simple 3D shapes (three.js via react-three-fiber), with no bought 3D model and no licence. It turns 360°, has Front/Back/Left/Right buttons, and each body area is its own tappable piece. A plain list of areas sits beside it for accessibility. It could be swapped for a realistic model later without changing the screens.
- **Body areas expanded from 12 to 18** (approved by the founder): added side of torso, outer hip / IT band, front of hip, inner thigh and shin, and split glute from hip. Paired areas have separate left and right pieces.
- **Wellness wording.** Comfort, tension and recovery only. All legal and health text is in `copy/wording.ts` for advisor review. Safety (red-flag) questions are placeholders.
- **Signature element: the loop** (Day 0 session, Day 3 and Day 10 check-ins, then book again), shown as a strip with a tape-blue line.
