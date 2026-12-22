// Opens one of the 15 games in the real Checkpoint 17 page, offline, at phone size.
// const {open,look}=require('/tmp/claude-0/s/708339097026/scratchpad/wf2/play');
// const g=await open('kit',{w:390,h:664,reduced:false});   g.page = the whole page, g.game = the place where the game runs
// console.log(await look(g));                               visible text and buttons with their positions
// await g.page.screenshot({path:'...'}); await g.close();
const {chromium}=require('playwright');
const CORE=['film','cafe','pilot'];
async function open(id,o={}){
  const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
  const ctx=await b.newContext({viewport:{width:o.w||390,height:o.h||664},hasTouch:true,isMobile:true,reducedMotion:o.reduced?'reduce':'no-preference',deviceScaleFactor:1});
  const p=await ctx.newPage();p.setDefaultTimeout(6000);p.errs=[];p.on('pageerror',e=>p.errs.push(String(e).slice(0,200)));
  await p.goto('http://127.0.0.1:3000/index.html',{timeout:90000});await ctx.setOffline(true);await p.evaluate('document.fonts.ready.then(()=>1)');
  await p.evaluate(id=>{originalCity();openStory(id)},id);await p.waitForTimeout(500);
  let game=p.mainFrame();
  if(!CORE.includes(id)&&!o.lesson){await p.evaluate(()=>playClub());for(let i=0;i<30&&p.frames().length<2;i++)await p.waitForTimeout(100);await p.waitForTimeout(700);game=p.frames().find(f=>f!==p.mainFrame())||game}
  return{page:p,game,errs:p.errs,close:()=>b.close()}
}
async function look(g){return g.game.evaluate(()=>{const seen=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.opacity!=='0'};
  const root=[...document.querySelectorAll('#tutor,main,#root,body')].find(e=>!e.hidden&&seen(e)&&e.innerText.trim())||document.body;
  return{text:root.innerText.replace(/\n{2,}/g,'\n').slice(0,2500),buttons:[...document.querySelectorAll('button,[role=button],input')].filter(seen).map(e=>{const r=e.getBoundingClientRect();return `${(e.innerText||e.getAttribute('aria-label')||e.type||'').replace(/\s+/g,' ').slice(0,60)} @ ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}×${Math.round(r.height)}`}),pageHeight:document.documentElement.scrollHeight,moving:document.getAnimations().filter(a=>a.playState==='running').length}})}
module.exports={open,look};
