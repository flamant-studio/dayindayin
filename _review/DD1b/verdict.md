PASS
phase: live
traffic: low (project CLAUDE.md has no "HELM blast radius" line; taken from brief.md "low-traffic, checkout-paused site")
revert: yes (git revert + Vercel auto-deploy)
externals: no
Verified: brief.md has Existing material + Deliver-in/Risk/Mandate; gate.txt TSC_OK + next build compiled; a11y.md first line "A11Y: PASS - 0 violations" (4 routes x 2 viewports x banner states); curl.txt shows 308 redirects collage-bw to monument and cut-out-face / tufting-on-embroidered-background to no-title-tufted-face; vase-on-stool 200; qa.md matches the DoD (titles Monument, I drømmevæverens værksted, No title, Vase on Stool; grid has no Cut-Out Face/Collage). No fidelity.md needed (no design reference). No LOCKED_ELEMENTS.md.
Looked at local-mariann-390.png: new title renders, pair note mentions "Min far, kejseren" as copy only, text is readable, no wrapped-button or contrast problem seen. lib/data.ts line 127 confirms the copy. Live root returns 200. The new routes are not on the live URL yet (pre-deploy, as stated); local production build is the proof.
Notes: TODOs in lib/data.ts (lines 111-115) predate this item and are not new. The permanent redirects are Next 308, not 301. That is equivalent for SEO and the DoD intent. console.txt shows only aborted _rsc prefetches.
Method matches the DoD. Scope was not expanded.
Quality 8/10: the data and redirect edits are small, correct and evidenced. The deducted points are for no live-URL proof until post-run deploys, and for the 390 shot being the only image I opened in full.
