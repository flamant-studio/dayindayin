PASS (outcome achieved by a different route than the DoD specified)
Route: DoD said "live pages on dayindayin-site.vercel.app checked"; proof is a local production build (live is pre-deploy for this branch, live baseline shows the old state). Post-run fast-forward deploys main; re-curl live after that.
phase: live
traffic: low
revert: yes (git revert + Vercel redeploy)
externals: no (permanent redirects on a checkout-paused site, no money, messages or deletes)
Verified: a11y.md first line "A11Y: PASS - 0 violations" (4 pages x 2 viewports x banner states). gate.txt shows a green next build. curl.txt: collage-bw, cut-out-face and tufting-on-embroidered-background return 308 to the new slugs. The vase-on-stool redirect is dropped, and the page was 200 in the builder's local check. next.config.ts and lib/data.ts carry the new slugs and titles. Mariann is retitled "I drømmevæverens værksted" and its copy mentions "Min far, kejseren". I looked at local-mariann-390.png: readable, no wrapped or low-contrast copy, layout intact. All 390 and 1280 screenshots are present. No LOCKED_ELEMENTS.md in this project. The only TODOs in the touched files predate this item (lib/data.ts lines 111-115).
Not independently re-run: the gate and the live-URL curls. The live curls are not meaningful before deploy.
Quality 8/10. The item is a copy and slug change that matches the brief, and the scope was not expanded. The documented assumption that no "Min far, kejseren" work page is created is reasonable.
