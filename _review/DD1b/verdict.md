FAIL: a11y.md missing (web-visible item must have _review/DD1b/a11y.md with first line "A11Y: PASS")
phase: live
traffic: low (checkout paused per brief; no HELM blast radius line read, taken from brief)
revert: yes (git revert + Vercel redeploy)
externals: no
Verified: diff 0c3f0a4..HEAD matches the brief on all five points. Monument slug and title are in place, mariann is retitled with the "Min far, kejseren" mention, the tufted face is now No title / no-title-tufted-face, vase-on-stool is restored verbatim and its redirect dropped, and the 301s are added in next.config.ts. Tufted art prints untouched. Scope not expanded.
Verified: gate.txt has a green next build (no error/fail matches). Commit 890f303 "[DD1b] proof" exists. brief.md has Existing material, Deliver-in, Risk and Mandate. curl.txt shows 308s for collage-bw, cut-out-face and tufting-on-embroidered-background, and 200 for vase-on-stool, locally.
Live (pre-deploy, as stated): /works/monument is 404 now and the vase-on-stool redirect is still live, so the live DoD check cannot be done until the post-run ff-merge deploys.
Blocking: the 390 and 1280 screenshots exist, but a11y.md is absent from _review/DD1b/, which is a hard FAIL under the readability rule. In the 390 Mariann shot the cookie banner overlays the body copy. That is a pre-existing site banner and not a DD1b defect, but a11y QA must cover it. The "MORE EMBROIDERY" cards also render blank in the full-page capture, probably lazy images, and need a look.
Fix: run helm-visual-qa step 5 to produce a11y.md, then re-review. No content changes are needed.
Quality 8/10: the data and redirect work is correct and minimal. It is held back only by the missing readability proof and the unverifiable live check.
