const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = process.env.LEARN_VERIFY_URL || 'http://100.99.49.120:4206';
const variants = ['text-editorial','text-chapters','images-inline','images-split'];
const root = __dirname;
(async()=>{
  const browser = await chromium.launch({executablePath:'/home/deepak/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome',args:['--no-sandbox']});
  const results=[];
  for(const [device,width,height] of [['desktop',1440,900],['mobile',390,844]]){
    const page=await browser.newPage({viewport:{width,height}});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    const capture=async(name)=>{
      await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=650){scrollTo(0,y);await new Promise(r=>setTimeout(r,35));}await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>{});}));scrollTo(0,0);});
      await page.waitForTimeout(900);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflow');
      assert.equal(await page.locator('img').evaluateAll(es=>es.filter(e=>!e.complete||!e.naturalWidth).length),0,name+' images');
      assert.equal(await page.locator('.header').count(),1);assert.equal(await page.locator('.footer').count(),1);
      assert.equal(await page.locator('.review-bar,.detail-switcher').count(),0);
      assert.equal(await page.locator('h1').count(),1);
      await page.screenshot({path:`${root}/${name}-${device}.png`,fullPage:true,animations:'disabled'});
      await page.screenshot({path:`${root}/${name}-${device}-viewport.png`,animations:'disabled'});
      results.push({name,device,width,title:await page.title(),overflow:false});
      console.log('PASS:',name,device);
    };
    await page.goto(base+'/learn/blog',{waitUntil:'networkidle'});await capture('blog');
    assert.equal(await page.locator('.article-card').count(),11);
    await page.locator('#search').fill('zzzzzz');assert.equal(await page.locator('.article-card').count(),0);
    await page.locator('#empty-reset').click();await page.locator('.filter-toggle').click();
    await page.locator('#topic').selectOption('Governance');assert(await page.locator('.article-card').count()>0);
    await page.locator('#reset').click();await page.locator('#more').click();assert.equal(await page.locator('.article-card').count(),12);
    const before=await page.locator('#feature-card').getAttribute('href');await page.locator('#next').click();assert.notEqual(await page.locator('#feature-card').getAttribute('href'),before);
    if(device==='desktop'){
      await page.evaluate(()=>scrollTo(0,850));await page.waitForTimeout(150);const a=await page.locator('.blog-sidebar').boundingBox();
      await page.evaluate(()=>scrollTo(0,1500));await page.waitForTimeout(150);const b=await page.locator('.blog-sidebar').boundingBox();assert(Math.abs(a.y-b.y)<2);
    }else{
      await page.locator('.burger').click();assert.equal(await page.locator('.burger').getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');assert.equal(await page.locator('.burger').getAttribute('aria-expanded'),'false');
    }
    await page.locator('.subnav a[href="/learn/case-studies"]').click();
    assert.equal(await page.locator('.page-transition').getAttribute('data-phase'),'leaving');
    await page.waitForURL('**/learn/case-studies');await capture('cases');assert.equal(await page.locator('.case-card').count(),9);
    for(const [type,path] of [['article','/learn/blog/start-with-the-decision'],['case','/learn/case-studies/document-review']]){
      let narrative;
      for(const layout of variants){
        await page.goto(base+path+'?layout='+layout,{waitUntil:'networkidle'});
        const text=await page.locator(type==='article'?'.article-body .section-copy':'.case-section .section-copy,.case-section>h2,.case-section>div:not(.section-copy)').allTextContents();narrative ||= text;assert.deepEqual(text,narrative);
        assert.equal(await page.locator('.learn-page').getAttribute('data-detail-variant'),layout);
        if(layout.startsWith('text-'))assert.equal(await page.locator('main img').count(),0);
        else assert(await page.locator(type==='article'?'.article-detail figure img':'.case-figure img').count()>=2);
        if(layout==='text-chapters'){
          assert.equal(await page.locator('.chapter-rail').evaluate(e=>getComputedStyle(e).position),device==='desktop'?'sticky':'static');
          await page.locator('.chapter-rail a').last().click();await page.waitForTimeout(900);
          const y=await page.locator(new URL(page.url()).hash).evaluate(e=>e.getBoundingClientRect().top);const header=await page.locator('.header').boundingBox();assert(y>=header.height+54);
        }
        await capture(type+'-'+layout);
      }
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  const p=await browser.newPage();
  for(const path of ['/learn','/learn/blog/build-an-assessment-that-can-be-challenged','/learn/blog/put-governance-in-the-workflow','/learn/case-studies/finance-exceptions','/learn/case-studies/knowledge-retrieval']){
    await p.goto(base+path,{waitUntil:'networkidle'});assert.equal(await p.locator('h1').count(),1);assert.equal(await p.locator('.footer').count(),1);assert.equal(await p.locator('.learn-not-found').count(),0);
  }
  await p.goto(base+'/learn/blog/not-a-real-post',{waitUntil:'networkidle'});assert.equal(await p.locator('.learn-not-found').count(),1);
  await p.goto(base+'/learn/blog/start-with-the-decision?layout=invalid',{waitUntil:'networkidle'});assert.equal(await p.locator('.learn-page').getAttribute('data-detail-variant'),'images-inline');
  await p.locator('#copy-link').click();assert(await p.locator('#copy-status').innerText());
  await p.emulateMedia({reducedMotion:'reduce'});await p.goto(base+'/learn/blog',{waitUntil:'networkidle'});await p.locator('.article-card').first().click();await p.waitForURL('**/learn/blog/start-with-the-decision');assert.equal(await p.locator('.page-transition').evaluate(e=>getComputedStyle(e).display),'none');
  await p.emulateMedia({reducedMotion:'no-preference'});await p.goBack({waitUntil:'networkidle'});await p.waitForTimeout(450);assert.equal(await p.locator('.page-transition').getAttribute('data-phase'),'idle');
  await p.goto(base,{waitUntil:'networkidle'});assert.equal(await p.locator('.header').count(),1);assert.equal(await p.locator('.footer').count(),1);assert(await p.locator('.headline').count());
  await browser.close();
  fs.writeFileSync(root+'/verification.json',JSON.stringify({base,results,interactions:true,legacyRoutes:true,reducedMotion:true,homeShell:true},null,2));
  console.log('PASS: actual listings, 8 detail layouts, native shell, legacy routes, controls, sticky chapters, transitions, back, copy and reduced motion');
})().catch(e=>{console.error(e);process.exit(1);});
