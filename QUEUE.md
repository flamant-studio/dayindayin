# DayinDayin — runner queue
Priority (Sebastian 2026-10-03): DayinDayin now sits alongside Blaze of Destruction — "Blaze is the project that happened to grow. DayinDayin is the project I always wanted to do." Goal: go live soon.
Read CLAUDE.md (autonomy, WHERE THINGS LIVE, push to main = deploy, proof on https://dayindayin-site.vercel.app).

## DD1 — Fine Art pass 2: copy, titles, categories, removals from Stine's 2026-10-03 recording          `TODO`
Status: DONE (PASS, awaiting post-run merge)
Size: M
Source: _memo/STINE_FINE_ART_BRIEF_2026-10-03.txt (the brief — follow it exactly; sections EMBROIDERY, PAINTING, PHOTOGRAPHY, MIXED MEDIA, HANDHOOKING, NEW CATEGORY, GLOBAL RULES) and _memo/STINE_FINE_ART_TRANSCRIPT_2026-10-03.txt (timestamps cited per line). Method = the Tufting pass, commit 9691a61 (renames with permanent redirects in next.config.ts, availabilityNote, series tags, hidden list).
Fix: lib/data.ts + next.config.ts redirects + fine-art page/category plumbing for the new 'digital' WorkCategory; merge the duplicate Polaroids works; remove apple-scraps, colour-study, green-background (+ vase-on-stool, default) with redirects to their category; hide theres-nothing-here. Rewrite copy to Stine's facts only — strip every invented line. Leave the five CONFIRM items on their stated defaults and list them in the report.
DoD: tsc clean, next build green, pushed to main, live pages checked on https://dayindayin-site.vercel.app (every renamed slug redirects; each category page screenshot 1280×800 + 390×844 in _review/DD1/); a before→after table of every work touched in _review/DD1/changes.txt.
Gate: npx tsc --noEmit; next build; reviewer verdict.

## DD1b — Stine's answers to the five CONFIRM items          `TODO`
Status: PASS, not merged swept 2026-10-04 08:25: branch helm/DD1b kept, worktree removed
Size: S
Source: Sebastian 2026-10-03 21:09, answering _memo/STINE_FINE_ART_BRIEF_2026-10-03.txt section CONFIRM.
Fix: (1) collage-bw -> title "Monument" (slug monument, permanent redirect). (2) mariann -> title "I drømmevæverens værksted" (keep the Mariann pair note); add the companion work "Min far, kejseren" (for Torben) as its pair ONLY when a finished photo exists (DD3 / _memo/dropbox_finds/) — until then mention it in Mariann's copy, no empty work page. (3) The tufted face behind glass (was tufting-on-embroidered-background) -> title "No title", slug no-title-tufted-face, redirect. (4) vase-on-stool STAYS — restore it if DD1 removed it (and drop its redirect). (5) Tufted art prints all stay (see DD2).
DoD: live pages checked on https://dayindayin-site.vercel.app, redirects work; LOG.md line.
Gate: npx tsc --noEmit; next build; reviewer verdict.

## DD2 — Shop tweaks from the same recording (S1–S7)          `TODO`
Status: PASS — Gelato import done 2026-10-26 18:21 (orchestrator in Sebastian's Chrome, bulk op 936a09f7, 4/4 completed, hidden from store); SHERO/caps archive done in DD6; publish + 7-point check continue in DD7
Size: M
Source: brief section SHOP (S1–S7), transcript [52:59–62:11]; CLAUDE.md asset-flow + process contract (Sebastian owns Gelato templates — if a fix needs a template change, write it up for him instead of improvising).
Fix: product type visible on every product card (art print vs postcard vs cap…); remove the SHERO art prints only (Sebastian 2026-10-03 21:09: "Shiro" in the brief = SHERO; remove only the art-print versions — SHERO — III, SHERO — Indigo, SHERO — Purple; SHERO mugs, totes, cards stay); KEEP all tufted art prints (Purple Sun, Round Earth, Floral Thing, Candy I — Sebastian: "Just leave the tufted ones in"); add art-print products for the fine-art photographs/paintings Stine confirmed (dead flowers, taped objects, red & green moss, polaroids, blue flower on green wood, Sri Lanka masks if file quality allows) via the existing manifest/Gelato pipeline; investigate the red/American Dad cap renders and drop the broken colourways if they can't be fixed by data.
DoD: live shop pages screenshot before/after; every new product passes Sebastian's 7-point "verified" definition in CLAUDE.md; reviewer verdict.
Gate: npx tsc --noEmit; next build; reviewer verdict.

## DD3 — wire the photos found in Dropbox          `TODO`
Status: PASS
Size: M
Source: _memo/DROPBOX_FINDS.txt + _memo/dropbox_finds/ (images staged by the cloud search); brief section PHOTO-NEEDED.
Decision (Sebastian 2026-10-03): digital works in other-works/ (Neko paw, Untitled_Artwork, Maske Mod, Geometric garden) are already on-site as Gelato products - do NOT add them as works. Flickr finds come later, out of scope.
Fix: for each find marked USE: upload to Vercel Blob in the existing works/<category>/<slug> layout, set hero/gallery, add new works for missing pieces only where the find is a finished full shot (title/medium from the brief, otherwise from Stine's own Dropbox folder names). Never use a process shot as hero.
DoD: live pages updated; before/after screenshots; reviewer verdict.
Gate: npx tsc --noEmit; next build; reviewer verdict.

## DD4 — fix the sitewide accessibility violations that block every verdict          `TODO`
Status: PASS — sitewide a11y fixed at tokens/shared components; check 0 violations on 15 pages x 390+1280; reviewer PASS. Branch helm/DD4.
Size: M
Source: _review/DD1b/a11y.md and _review/DD3 — "A11Y: FAIL — 35 violations", sitewide (not caused by DD1b/DD3); reviewer rule turns any a11y FAIL into an item FAIL. Sebastian's standing rule: readable pages, 4.5:1 contrast, no tiny grey text.
Fix: fix every violation at its source (design tokens / shared components first, DESIGN_SYSTEM.md), not per page. Then re-run the same a11y check on the pages DD1b and DD3 touched and set DD1b and DD3 to PASS if that was their only failure (their content work is done and live).
DoD: a11y check 0 violations on home, /fine-art (all categories), 3 work pages, /shop, 1 product page, mobile + desktop; gate green; reviewer verdict.
Gate: npx tsc --noEmit; next build; a11y check; reviewer verdict.

## DD5 — finish DD2 up to his single Gelato import action          `TODO`
Status: PASS, not merged swept 2026-10-26 09:02: branch helm/DD5 kept, worktree removed
Size: M
Source: Sebastian 2026-10-26 (RoboSeb launch gate): manual launch steps at higher stakes stall ("This is why ie dayindayin or mikofu or Echo aren't properly launched"). DD2 is BLOCKED D-DD2 on "push upscales + Gelato CSV import". D3 was ANSWERED 2026-10-04 by Sebastian ("OK, all 4"), yet the D3 question is still listed in HELM/NEEDS-YOU.md.
Fix: (1) confirm the full-size EDSR upscales of the 4 approved works exist and are print-ready at the sizes in the CSV (state dpi per size); if not, make them. (2) Validate `DayInDayIn Images/gelato_dd2_new_art_prints_export.csv` against Gelato's current import format (columns, image URLs reachable, sizes, prices) and fix what fails. (3) Write `_review/DD5/IMPORT.md`: his part as the fewest single actions (ideally one upload), each with "you should see: …". (4) The live SHERO/caps Shopify archive needs Shopify write approval: put it as ONE yes/no question with the exact list of products it touches. (5) Mark D3 resolved where it is still listed as open.
DoD: IMPORT.md ≤ 1 phone screen; CSV validation proof and upscale dpi table in `_review/DD5/`; D3 no longer shown as open.
Gate: npx tsc --noEmit; next build; reviewer verdict; RoboSeb launch gate passes.
Do NOT: import into Gelato, change Shopify products, or touch Gelato templates (Sebastian owns them).

## DD6 - archive the 6 products Sebastian approved (D4)          `TODO`
Status: DONE
Size: S
Source: Sebastian 2026-10-26 18:14, DECISIONS_NEEDED.md D4: "yes, these all go." = SHERO — III / Indigo / Purple — Fine Art Print (shero-iii-fine-art-print, shero-indigo-fine-art-print, shero-purple-fine-art-print) and Neko Paw Cap — Blue / Lilac / Yellow (neko-paw-cap-blue|lilac|yellow). Script landed on main with DD5 (orchestrator 18:2x): scripts/dd2-apply.ts.
Fix: run `npx tsx scripts/dd2-apply.ts` (dry-run first if it has one; read the script before running), which sets exactly those 6 to ARCHIVED. Nothing else: SHERO mugs/totes/cards and Neko Paw Cap — Pink stay ACTIVE; nothing deleted.
DoD: Shopify Admin API read-back after: those 6 status ARCHIVED, every other product's status unchanged (diff of a before/after status list of all products in _review/DD6/); live shop screenshots (1280 + 390) of the shop page before/after showing they are gone; LOG.md line.
Gate: the read-back diff shows exactly 6 changes.

## DD7 - publish the 4 new art prints to the shop and verify them
Status: PASS
Size: S (about 15-30 min runner time)
Source: DD5 IMPORT.md "After: I run the publish-to-Online-Store script and the 7-point check; you do nothing." Sebastian's Gelato import ran 2026-10-26 18:21 (orchestrator in his Chrome): Gelato bulk operation 936a09f7-1f60-4d8d-bdf9-00cd355d3342, 4/4 tasks completed; created HIDDEN from store visitors: Blue Flower on Green Wood, Dead Flowers, Red and Green Moss, Taped Objects (each "— Fine Art Print"). At 18:2x two still showed "Waiting to be published..." in Gelato.
Fix: (1) Shopify Admin read: the 4 products exist, synced from Gelato, 3 sizes each (6x8 in, A4, A3), prices match the other horizontal fine art prints. (2) Publish them to the Online Store with the existing script (scripts/publish-to-online-store.ts — read it first, limit it to these 4 handles). (3) Run the 7-point "verified" definition from CLAUDE.md / _review/DD2/brief.md on each. (4) If any check fails, fix what is data, and list what needs Stine/Sebastian in ONE line.
DoD: _review/DD7/: before/after status list of all products (exactly 4 changes), 7-point table per product, live shop screenshots (1280 + 390) showing the 4 prints with sharp images; LOG.md line.
Gate: the read-back diff shows exactly 4 changes; reviewer verdict.
Endings: PASS / FAIL. Do not message Sebastian.

## LAND-DD1b — land helm/DD1b on main (merge conflict in: lib/data.ts)
Status: PASS, not merged merge of helm/LAND-DD1b into main failed: error: The following untracked working tree files would be overwritten by merge: — branch helm/LAND-DD1b + worktree left at .helm-wt/LAND-DD1b
Size: S (about 30 min)
Source: HELM lander 2026-11-30 22:57: helm/DD1b passed review but cannot be merged into main automatically (conflict in lib/data.ts). Filed automatically by dispatcher/land.sh (HELM-071); the original item stays "PASS, not merged" until its branch is an ancestor of main.
Brief: Merge helm/DD1b into main. Resolve the conflicts keeping BOTH sides' intent: read the verdict of DD1b (_review/DD1b/) and of the item that changed the same files on main (git log main -- <file>). Re-record any baselines that the merge changes (only after the merged build shows both fixes), no new behaviour. Then run the project gate and have the reviewer check that every fix in DD1b's verdict is visible on main.
DoD: helm/DD1b is an ancestor of main (git merge-base --is-ancestor); project gate green; _review/LAND-DD1b/ holds the conflict resolutions and proof from main; reviewer verdict.
Gate: the project's gate command (CLAUDE.md)
