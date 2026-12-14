# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

The cover is one vivid solid field with a large bilingual sports line and the text link 「进入」 only. Use the cobalt reference as the working default. Scrolling leads to the quote library, one quote per screen; tools live on separate views. The cover quote changes by calendar day at midnight in Asia/Shanghai; it does not randomize on refresh. Do not change the original sibling puzzle website. Publish this prototype to GitHub Pages under WeiW-Cube. The user has approved publishing the two athletes' official competition results. Publish only curated, approved competition results; keep photos, awards, personal entries, and unverified participation leads out of the deployment.

Public WCA competition live scores for these same two athletes are approved if clearly labeled provisional and replaced by official results. Flag score changes through seven days after the competition. Preserve the cover's strong colors and the timer's oversized touch target when addressing Hallmark findings.

Progression charts (View A single-event curve, View B multi-event timeline sparklines, and the Year-in-Review report canvas chart) invert the Y-axis so faster times sit higher and improvement curves climb upward through higher tier bands.
