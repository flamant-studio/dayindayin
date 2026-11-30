# DD1b QA (local prod build :3055 vs live baseline)
Local: all 4 routes 200; h1 Monument / I drømmevæverens værksted (copy has "Min far, kejseren") / No title / Vase on Stool.
Redirects (curl -sI): collage-bw->308 /works/monument; cut-out-face and tufting-on-embroidered-background->308 /works/no-title-tufted-face; vase-on-stool 200.
/fine-art?view=grid local: no Cut-Out Face, no Collage, Vase on Stool listed.
Live baseline (pre-deploy): monument 404, no-title 404, mariann titled "Mariann", vase-on-stool shows Fine Art page, grid still has Cut-Out Face + Collage, no Vase.
Console: local no console/page errors; only aborted Next _rsc prefetch requests (navigation aborts, benign). Live: expected 404 resource errors.
Files: qa/{local,live}-{monument,mariann,notitle,vase}-{390,1280}.png, curl.txt, local.json, live.json
