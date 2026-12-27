/* Run with Playwright + Chromium installed: node tests/job-match.browser.cjs */
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg'};
const server = http.createServer((req,res) => {
  let p = path.resolve(root, '.' + new URL(req.url,'http://localhost').pathname);
  if (!p.startsWith(root + path.sep) && p !== root) { res.writeHead(403).end(); return; }
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p=path.join(p,'index.html');
  if (!fs.existsSync(p)) { res.writeHead(404).end(); return; }
  res.writeHead(200, {'Content-Type': mime[path.extname(p)] || 'application/octet-stream'});
  fs.createReadStream(p).pipe(res);
});
(async()=>{
  const rootUrl=await new Promise(resolve=>server.listen(0,'127.0.0.1',()=>resolve('http://127.0.0.1:'+server.address().port)));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || chromium.executablePath(),headless:true,args:['--no-sandbox']});
  try {
    let ranks;
    for(const [kind,viewport] of [['projects',{width:1440,height:1000}],['experience',{width:390,height:844}]]){
      const page=await browser.newPage({viewport,reducedMotion:'reduce'});
      const requests=[];const errors=[];
      page.on('request',r=>requests.push([r.method(),r.url()]));
      page.on('pageerror',err=>errors.push(err.message));
      await page.route('**/*',r=>r.request().url().startsWith(rootUrl)?r.continue():r.abort());
      await page.goto(rootUrl+'/'+kind+'/',{waitUntil:'domcontentloaded'});
      await page.locator('[data-job-match-open]').waitFor({state:'visible'});
      const normalFilter=page.locator('[data-skill-filter]');
      assert.ok(await normalFilter.isVisible());
      const originalFilterStatus=await page.locator('#skill-count').innerText();
      await page.locator('[data-job-match-open]').click();
      const description=page.getByLabel('Job description',{exact:true});
      assert.ok(await page.locator('[data-job-match][open]').isVisible());
      assert.ok(await description.evaluate(el=>document.activeElement===el));
      for(let i=0;i<10;i++){await page.keyboard.press('Tab');assert.ok(await page.evaluate(()=>!!document.activeElement.closest('[data-job-match]')||document.activeElement===document.body));}
      await description.fill('C++17 or Python. Object-oriented software development, simulation, dynamic simulations and linear algebra. MS Word, PowerPoint and Excel. javascriptish and SFMLX. DRAPER-PRIVACY-TEST.');
      await page.getByRole('button',{name:'Detect skills'}).click();
      const tags=await page.locator('#job-detected-skills button').allTextContents();
      for(const name of ['C++17','Python','Object-oriented programming','Software development','Simulation','Dynamic simulation','Linear algebra','Microsoft Excel','Microsoft PowerPoint','Microsoft Word']) assert.ok(tags.some(t=>t===name+'×'),name);
      assert.ok(!tags.some(t=>['C×','C++×','Java×','SFML×'].includes(t)));
      await page.getByRole('button',{name:'Remove matched skill Simulation'}).click();
      assert.ok(!(await page.locator('#job-detected-skills').innerText()).includes('Simulation'));
      await page.getByLabel('Add a portfolio skill').selectOption('Simulation');
      await page.getByRole('button',{name:'Add',exact:true}).click();
      await page.getByRole('button',{name:'Rank matching work'}).click();
      await page.locator('#job-matches').waitFor({state:'visible'});
      const actual=await page.locator('#job-match-list > li').allTextContents();
      assert.ok(actual.length>0);
      assert.ok(actual.some(t=>t.startsWith('Project')));
      assert.ok(actual.some(t=>t.startsWith('Experience')));
      if(ranks) assert.deepEqual(actual,ranks); else ranks=actual;
      assert.equal(await page.locator('#skill-count').innerText(),originalFilterStatus);
      assert.equal(new URL(page.url()).search,'');
      assert.ok(!requests.some(([method,url])=>method!=='GET'||url.includes('DRAPER-PRIVACY-TEST')));
      assert.ok(requests.some(([method,url])=>url===rootUrl+'/'+(kind==='projects'?'experience':'projects')+'/'));
      assert.equal(errors.length,0,errors.join('\n'));
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth);
      assert.equal(overflow,false,'horizontal overflow at '+viewport.width);
      if(process.env.SCREENSHOT_DIR){
        await page.locator('[data-job-match]').evaluate(el=>el.scrollTo({top:0,behavior:'instant'}));
        await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,kind+'-jobmatch.png')});
        if(kind==='experience'){
          await page.locator('#job-match-heading').evaluate(el=>el.scrollIntoView({block:'start'}));
          await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,kind+'-jobmatch-ranked.png')});
        }
      }
      await page.getByRole('button',{name:'Clear',exact:true}).last().click();
      assert.equal(await description.inputValue(),'');
      assert.ok(!(await page.locator('#job-editor').isVisible()));
      await description.fill('ghastly whimsical nonexistent term');
      await page.getByRole('button',{name:'Detect skills'}).click();
      assert.match(await page.locator('#job-match-status').innerText(),/No matching skills/);
      assert.ok(await page.getByRole('button',{name:'Rank matching work'}).isDisabled());
      // Existing normal skill filter retains its URL and AND semantics.
      await page.keyboard.press('Escape');
      assert.ok(!(await page.locator('[data-job-match]').isVisible()));
      assert.ok(await page.locator('[data-job-match-open]').evaluate(el=>document.activeElement===el));
      await page.locator('#skill-search').fill('Python');
      await page.getByRole('option',{name:'Python',exact:true}).click();
      await page.locator('#skill-search').fill('C++');
      await page.getByRole('option',{name:'C++',exact:true}).click();
      const picked=new URL(page.url()).searchParams.getAll('skill');
      assert.deepEqual(picked,['Python','C++']);
      const activeRows=await page.locator(kind==='projects'?'#project-list .project-row:not([hidden])':'.experience-row:not([hidden])').evaluateAll(rows=>rows.map(r=>[...r.querySelectorAll('[data-skill]')].map(a=>a.dataset.skill)));
      assert.ok(activeRows.every(s=>s.includes('Python')&&s.includes('C++')));
      console.log(kind,viewport.width,'px:',actual.length,'joint rankings; normal filter AND and privacy checks passed');
      await page.close();
    }
  } finally {await browser.close();server.close();}
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
