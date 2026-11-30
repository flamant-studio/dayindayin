# LAND-DD1b brief
DoD: helm/DD1b is an ancestor of the landing branch (→ main on post-run ff); lib/data.ts conflict resolved keeping BOTH DD1b's renames/restore and main's DD3 photo wiring; gate (tsc --noEmit + next build) green on the merged tree; proof from the merged build in _review/LAND-DD1b/; reviewer verdict.
Assuming the gate is `npx tsc --noEmit && npx next build` because project CLAUDE.md has no explicit gate line and that is the gate DD1b and DD3 ran (_review/DD1b/gate.txt starts with TSC_OK + next build).
Assuming "proof from main" = the merged commit served by `next start` locally, because a runner may not push; post-run fast-forwards this branch into main, which auto-deploys to Vercel. Live re-curl is a post-deploy step.
Deliver-in: Vercel (push to main auto-deploys; post-run ff-merges helm/LAND-DD1b).
Risk: low — wrong resolution would drop either Stine's confirmed titles/slugs (DD1b) or the newly wired Dropbox photos (DD3); both checked by string counts in proof.txt. Revert = git revert.
Mandate: proceed alone.

## Conflict resolution (lib/data.ts, 3 hunks)
| Hunk | Kept from DD1b | Kept from main (DD3, 11a3309) |
|---|---|---|
| 1 embroidery | mariann → "I drømmevæverens værksted" + "Min far, kejseren" copy; collage-bw → slug `monument` / "Monument" | 38-homes: 15 parts gallery, "All 15 parts are shown here" |
| 2 photography | vase-on-stool entry restored | red-and-green-moss gallery + more-1/more-2 |
| 3 mixed | cut-out-face → slug `no-title-tufted-face` / "No title" | laundry-bags finished-1..4 photos, "No finished photograph yet" dropped |
next.config.ts merged cleanly (DD1b's redirects). Net diff vs main = exactly DD1b's 4 lib/data.ts changes + next.config.ts redirects (resolution-vs-main.diff). No other code references the old slugs (grep app/ components/ lib/).

## Existing material
- _review/DD1b/ (brief, verdict PASS, gate.txt) in main tree; _review/DD3/verdict.md PASS (item that changed lib/data.ts on main, commit 11a3309).
- Pre-resolution conflicted file: /private/tmp/helm-LAND-DD1b/conflict.ts.
- Live: https://dayindayin-site.vercel.app (pre-deploy for this merge; not used as proof).

## Proof
- gate.txt — TSC_OK, next build 126/126 pages, BUILD_EXIT=0.
- proof.txt — redirects 308 (collage-bw→monument, cut-out-face & tufting-on-embroidered-background→no-title-tufted-face), vase-on-stool 200; DD1b strings and DD3 photo paths present on merged pages.
- merged-<slug>-390.png / -1280.png — 6 pages × 2 viewports, 0 console errors (capture.log).
- Baselines: none in this project for these pages; nothing re-recorded.
