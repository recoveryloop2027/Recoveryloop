# Recover Loop: design prototype

A clickable prototype of the Recover Loop web app. **It uses made-up data only.** There's no database, no logins, no AI and no payments yet. It's here so we can agree the look, feel and screens before building the real thing.

## Run it on your computer

1. Open a terminal in this folder (`recover-loop-app`).
2. The first time only, install packages: `npm install`
3. Start it: `npm run dev`
4. Open http://localhost:3000 and go to **See all screens** (or http://localhost:3000/screens).

To see the phone layout, make your browser window narrow, or open the same address on your phone while it's on the same Wi-Fi (use your computer's IP address instead of `localhost`).

## Where things live

| What | Where |
|---|---|
| Brand name | `config/brand.ts` |
| Colours and fonts | `app/globals.css` (the `@theme` block) and `app/layout.tsx` |
| All legal and health wording (consents, safety questions, disclaimers) | `copy/wording.ts` |
| Body areas and techniques | `lib/regions.ts` |
| The 3D body | `components/body-map/` |
| Made-up demo data | `lib/mock-data.ts` |
| Screens | `app/` (one folder per page) |

## Design notes

See `docs/decisions.md`.
