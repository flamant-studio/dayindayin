import { chromium } from 'playwright';
const [,, base, tag] = process.argv;
const paths = {monument:'/works/monument',mariann:'/works/mariann',notitle:'/works/no-title-tufted-face',vase:'/works/vase-on-stool'};
const b = await chromium.launch({channel:'chrome'}); const out=[];
for (const [w,h] of [[390,844],[1280,800]]) {
  const ctx = await b.newContext({viewport:{width:w,height:h}});
  for (const [k,p] of Object.entries(paths)) {
    const pg = await ctx.newPage(); const errs=[];
    pg.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text().slice(0,150))});
    pg.on('pageerror',e=>errs.push('pageerror: '+e.message.slice(0,150)));
    pg.on('requestfailed',r=>errs.push('reqfail: '+r.url().slice(0,100)));
    const r = await pg.goto(base+p,{waitUntil:'networkidle'}).catch(e=>null);
    const h1 = await pg.locator('h1').first().innerText().catch(()=>'-');
    const body = await pg.locator('body').innerText();
    await pg.screenshot({path:`_review/DD1b/qa/${tag}-${k}-${w}.png`,fullPage:true});
    out.push({tag,w,k,status:r&&r.status(),h1,fatherCopy:/Min far, kejseren/.test(body),errs:errs.slice(0,3)});
    await pg.close();
  }
}
const pg = await b.newPage(); await pg.goto(base+'/fine-art?view=grid',{waitUntil:'networkidle'});
const t = await pg.locator('body').innerText();
out.push({tag,grid:{cutOut:/Cut-Out Face/i.test(t),collage:/Collage/i.test(t),vase:/Vase on Stool/i.test(t)}});
console.log(JSON.stringify(out));
await b.close();
