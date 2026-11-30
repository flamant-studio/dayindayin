import { spawn, execSync } from 'child_process'
import fs from 'fs'
import { chromium } from 'playwright'
const srv = spawn('npx', ['next','start','-p','3057'], { stdio: 'ignore' })
const base = 'http://localhost:3057'
for (let i=0;i<60;i++){ try{ const r=await fetch(base+'/'); if(r.ok) break }catch{} await new Promise(r=>setTimeout(r,1000)) }
try {
  const pages = { monument:'/works/monument', mariann:'/works/mariann', notitle:'/works/no-title-tufted-face', vase:'/works/vase-on-stool' }
  fs.mkdirSync('_review/DD1b/qa',{recursive:true})
  const b = await chromium.launch()
  for (const [w,h] of [[390,844],[1280,800]]) {
    const ctx = await b.newContext({viewport:{width:w,height:h}}); const pg = await ctx.newPage()
    const errs=[]; pg.on('console',m=>m.type()==='error'&&errs.push(m.text())); pg.on('requestfailed',r=>errs.push('FAILED '+r.url()))
    for (const [n,p] of Object.entries(pages)) {
      const r = await pg.goto(base+p,{waitUntil:'load'}); 
      const btn = pg.locator('[aria-label="Cookie consent"] button').first(); if (await btn.count()) await btn.click().catch(()=>{})
      await pg.evaluate(async()=>{ for(let y=0;y<document.body.scrollHeight;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,150))} scrollTo(0,0)})
      await pg.waitForTimeout(800)
      await pg.screenshot({path:`_review/DD1b/qa/local-${n}-${w}.png`,fullPage:true})
      console.log(n,w,r.status())
    }
    fs.appendFileSync('_review/DD1b/console.txt',`${w}: ${errs.join('\n')||'none'}\n`)
    await ctx.close()
  }
  await b.close()
  let out=''
  for (const s of ['collage-bw','cut-out-face','tufting-on-embroidered-background']) out+=`/works/${s}\n`+execSync(`curl -sI ${base}/works/${s} | grep -iE "^HTTP|^location"`).toString()+'\n'
  fs.writeFileSync('_review/DD1b/curl.txt',out)
  execSync(`node _review/DD1b/a11y-check.mjs ${base} > _review/DD1b/a11y-summary.txt 2>&1`,{timeout:500000})
} finally { srv.kill() }
