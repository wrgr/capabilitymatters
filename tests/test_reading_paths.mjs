/** Verify the journey from the homepage through the Learning Map and into each case. */
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,readdir} from 'node:fs/promises';
import {load} from 'cheerio';
import {extname,resolve} from 'node:path';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const root=resolve('dist');
const mime={'.png':'image/png','.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.webp':'image/webp','.json':'application/json','.pdf':'application/pdf'};
const server=createServer(async(req,res)=>{
  let path=new URL(req.url,'http://localhost').pathname;
  if(!extname(path))path=path.replace(/\/$/,'')+'/index.html';
  try{const data=await readFile(resolve(root,'.'+path));res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'});res.end(data);}
  catch(error){res.writeHead(404);res.end('Not found');}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin=`http://127.0.0.1:${server.address().port}`;
const browser=await chromium.launch({executablePath:process.env.CHROME_BINARY||undefined});
const handoff='/case-studies/i-pass-handoff-bundle/';
const errors=[];
/** The same primary destinations must be reachable on all readers and lab hosts. */
async function sharedNavigation(){
  const pages=await readdir(root,{recursive:true});
  for(const file of pages.filter(path=>path.endsWith('.html'))){
    const $=load(await readFile(resolve(root,file),'utf8'));
    if(file.endsWith('candidate.html')||file.startsWith('agentic-le/replay/artifacts/'))continue;
    if(!$('.reader, .resource-about, #root').length)continue;
    const links=['/approach/','/learning-map/?type=case','/learning-map/?type=activity','/learning-map/?type=teach','/learning-map/?reset=1'];
    assert.equal($('.mast').length,1,file);
    for(const menu of ['.desktop-nav','.mobile-nav']){
      const hrefs=$(menu+' a[data-route]').toArray().map(a=>a.attribs.href);
      assert.deepEqual(hrefs,links,file+' '+menu);
    }
  }
}
/** Check reflow and visible WCAG A/AA issues in each state. */
async function audit(page,stage) {
  await page.evaluate(()=>document.fonts.ready);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),stage+' should reflow');
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  for(const v of result.violations)errors.push([stage,v.id,v.nodes.map(n=>n.target)]);
}
/** Search by book identifier, common names and chapter, and check filter persistence. */
async function library(page) {
  const input=page.locator('#guide-search');
  assert.equal(await page.locator('li[data-case]').count(),53);
  assert.equal(await page.locator('li[data-kind=brief]').count(),19);
  assert.equal(await page.locator('li[data-kind=activity]').count(),29);
  await page.locator('[data-type=case]').click();
  await page.selectOption('#guide-path','ch-2');
  assert.deepEqual(await page.locator('li[data-case]:visible').evaluateAll(els=>els.map(el=>el.dataset.case)),['15','43','155']);
  await page.locator('[data-type=activity]').click();
  assert.equal(await page.locator('#guide-path').inputValue(),'all');
  await page.locator('button[type=reset]').press('Enter');
  await page.locator('#next').press('Enter');
  assert.match(await page.locator('#position').innerText(),/Page 2 /);
  await page.locator('#prev').press('Enter');
  await input.fill('casebook');
  assert(await page.locator('[data-book=true]').isVisible());
  for(const [q,id] of [['CIRCUIT','68'],['Chapter 2','15'],['15','15'],['I-PASS','15'],['ipass','15'],['handoff','15'],['Case 15','15']]){
    await input.fill(q);
    assert.equal(await page.locator('li[data-case]:visible').first().getAttribute('data-case'),id,q);
  }
  assert.equal(await page.locator('li[data-case]:visible').count(),1);
  assert.match(await page.locator('[data-case="15"] .dest a').last().getAttribute('href'),/pdf#page=40$/);
  await page.locator('[data-case="15"] h3 a').press('Enter');
  await page.waitForURL(origin+handoff);
}
/** Reach the evidence with a keyboard and ensure optional notes never reach the external discussion link. */
async function caseStudy(page,width) {
  assert.equal(await page.locator('#findings figure').isVisible(),false);
  assert.equal(await page.locator('.resource-about').evaluate(el=>el.open),false);
  await page.locator('.note summary').press('Space');
  await page.locator('textarea').fill('private-response-123');
  await page.locator('#findings summary').press('Enter');
  assert.deepEqual(await page.locator('.bar b').allTextContents(),['24.5','18.8','4.7','3.3']);
  assert(await page.locator('.scope').isVisible());
  for(const summary of await page.locator('.resources details > summary').all())await summary.press('Enter');
  assert(!decodeURIComponent(await page.locator('.ask-ai').getAttribute('href')).includes('private-response-123'));
  await audit(page,'evidence '+width);
  await page.locator('.back').press('Enter');
  await page.waitForSelector('#guide-search');
  assert.equal(await page.locator('#guide-search').inputValue(),'Case 15');
  await page.locator('button[type=reset]').press('Enter');
  for(const type of ['activity','brief','teach','case']){
    await page.locator('[data-type='+type+']').click();
    assert.equal(await page.locator('li[data-kind='+type+']:visible').count(),6);
  }
}
/** Verify menus, pathways, reflow, and reading without scripts. */
async function journey(width) {
  const ctx=await browser.newContext({viewport:{width,height:844}});
  const page=await ctx.newPage();
  page.setDefaultTimeout(5000);
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(origin);
  assert.equal(await page.locator('h1').textContent(),'What can we do now that we couldn’t do before?');
  const purpose=await page.locator('.intro .question').textContent();
  assert.match(purpose,/learning expertise and systems thinking.*build better systems.*impact/i);
  assert.match(purpose,/partner effectively with rapidly evolving technology.*human flourishing/i);
  assert.match(await page.locator('#rehearsal').textContent(),/AI as a creative partner[\s\S]*Monday’s work on Friday[\s\S]*faster than training/);
  assert.equal(await page.locator('.intro .action').getAttribute('href'),'#rehearsal');
  assert.equal(await page.locator('#rehearsal a').getAttribute('href'),handoff);
  await audit(page,'home '+width);
  await page.locator('.tools .accessibility-preferences summary').press('Enter');
  await page.locator('[data-preference=text]').check();
  await page.keyboard.press('Escape');
  assert(await page.locator('html[data-a11y-text]').count());
  if(width<700){
    const menu=page.locator('.mobile summary');
    await menu.press('Enter');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.mobile').evaluate(e=>e.open),false);
    await menu.press('Enter');
  }
  await page.locator('header a[data-route=map]:visible').press('Enter');
  await page.waitForSelector('#guide-search');
  await audit(page,'map '+width);
  await library(page);
  await caseStudy(page,width);
  await ctx.close();
}
/** Each case starts with a question, keeps the scope limit and opens its sources without scripts. */
async function allCases(){
  const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
  await page.goto(origin+'/learning-map/');
  const routes=await page.locator('li[data-case] h3 a[href^="/case-studies/"]').evaluateAll(links=>links.map(a=>a.pathname));
  assert.equal(new Set(routes).size,19);
  for(const route of routes){
    await page.goto(origin+route);
    assert.equal(await page.locator('.decision').count(),1,route);
    assert.equal(await page.locator('.scope').isVisible(),false);
    await page.locator('#account > summary, #findings > summary').press('Enter');
    assert(await page.locator('.scope').isVisible(),route);
    await page.locator('#sources > summary').press('Enter');
    assert(await page.locator('.sources a').first().isVisible(),route);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route);
  }
  await page.close();
}
try{
  await sharedNavigation();
  for(const width of [1440,390])await journey(width);
  await allCases();
  const small=await browser.newPage({viewport:{width:320,height:840}});
  for(const url of ['/','/learning-map/',handoff]){
    await small.goto(origin+url);
    await small.addStyleTag({content:'html{font-size:200%!important}*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}'});
    if(url===handoff)await small.locator('#findings summary').click();
    assert(await small.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),url);
  }
  const plain=await browser.newPage({javaScriptEnabled:false});
  await plain.goto(origin);
  await plain.locator('.intro .action').click();
  assert.equal(new URL(plain.url()).hash,'#rehearsal');
  await plain.locator('.variants summary').first().click();
  assert(await plain.locator('.variants details[open] p').isVisible());
  await plain.locator('#rehearsal a').click();
  await plain.waitForURL(origin+handoff);
  await plain.goto(origin+'/learning-map/');
  assert.equal(await plain.locator('.guide-list li:visible').count(),109);
  await plain.locator('#first-visit .action').click();
  await plain.locator('#findings summary').click();
  assert(await plain.locator('#findings figure').isVisible());
  assert.deepEqual(errors,[]);
  console.log('Reading paths passed at desktop, phone and 320px enlarged text, with and without JavaScript.');
}finally{await browser.close();server.close();}
