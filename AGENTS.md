# Prototype Instructions

## Portfolio direction

The user wants a French personal portfolio as close as possible to https://www.greaterstudio.com/, using public information from https://github.com/mohcinekh1. Preserve the captured dark green/cream palette, editorial serif headings, blue buttons, pink project chips, two-column photographic features, side menu and oversized cursive footer. Keep data in `src/content.js`. Treat repository READMEs as more authoritative than the older GitHub profile summary. Do not invent experience, client testimonials or commercial results.

The footer mascot must be a yellow lutino cockatiel (calopsitte), replacing the reference site's pigeon while retaining the same rounded 3D cartoon style. The user specifically wants yellow plumage, without black or grey feathers. Use the generated transparent artwork in `public/images/calopsitte-jaune.png`, with a yellow crest, orange cheeks, pale yellow/ivory body and wings, ivory beak and peach feet. Keep its subtle idle motion and click-to-hop interaction, respecting reduced-motion preferences.

Also show a small version of the same yellow cockatiel immediately beside Mohcine's name in the top navigation, on desktop and mobile. The header uses the optimized transparent `public/images/calopsitte-jaune-nav.png` thumbnail; keep the full-size footer mascot separate.

The Projects menu must navigate to the complete curated gallery (`#projets`), rather than the pair of homepage highlights (`#a-la-une`). The gallery now includes important GitHub applications spanning frontend, backend and mobile; the previous four-project limit has been superseded by the user's request for a broader curated selection. Keep SpeedXCar, Hospital Sync, Flancer and Shoes Mobile first, followed by Gestion des factures, ElegantVogue, Répertoire Contact and Smart Scanner. Use multi-category filters Tous / Frontend / Backend / Mobile; full-stack projects can appear in several categories. Keep the two-column card style shown by the user, with one column on mobile. Keep descriptions grounded in repository READMEs; SpeedXCar's booking module is planned, Hospital Sync is a backend synchronization prototype, and Smart Scanner requires its TensorFlow Lite model.

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

The user has requested publication of this portfolio in `mohcinekh1/mohcinekh1.github.io`, with the public URL `https://mohcinekh1.github.io/`. Use the GitHub Pages workflow in `.github/workflows/deploy-pages.yml` to build and deploy `dist/client`. Keep the existing remote Git history, and keep local publishing checkouts under the ignored `.publish/` directory. Deployment is authorized for this repository and site.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.
