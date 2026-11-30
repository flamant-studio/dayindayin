import { chromium } from 'playwright';
const pages = ['monument','mariann','no-title-tufted-face','vase-on-stool','38-homes','laundry-bags'];
const b = await chromium.launch({ channel: 'chrome', headless: true });
const errs = [];
for (const [w,h] of [[390,844],[1280,800]]) {
  const c = await b.newContext({ viewport: { width: w, height: h } });
  await c.addInitScript(() => { try { localStorage.setItem('cookie-consent','accepted'); } catch {} });
  const p = await c.newPage();
  p.on('console', m => { if (m.type()==='error') errs.push(`${w} ${p.url()} ${m.text()}`); });
  for (const s of pages) {
    await p.goto(`http://localhost:3917/works/${s}`, { waitUntil: 'networkidle' });
    await p.screenshot({ path: `_review/LAND-DD1b/merged-${s}-${w}.png` });
  }
  await c.close();
}
await b.close();
console.log('console errors:', errs.length); errs.slice(0,10).forEach(e=>console.log(e));
