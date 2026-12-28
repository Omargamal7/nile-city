"""Conservative, rendered-DOM typography checks; never a substitute for visual review.
Check observable text stroke, actual transformed SVG font size and high-confidence
solid backgrounds. Complex raster/gradient/mixed-layer contrast requires human review.
"""
import json, os
from pathlib import Path
from collections import Counter

AUDIT=r'''(exceptions=[])=>{
 const root=document.querySelector('.pair')||document.querySelector('#clubGame')||document.body;
 const bad=[],seen={svg:0,html:0,contrast:0,unresolvedContrast:0,reviewedDecorative:0,equivalentLabels:0};
 const norm=s=>s.replace(/\s+/g,' ').trim().toLowerCase();
 const visible=e=>{for(let t=e;t&&t.nodeType===1;t=t.parentElement){let s=getComputedStyle(t);if(s.display==='none'||s.visibility==='hidden'||+s.opacity<.05)return false}let r=e.getBoundingClientRect();return r.width>0&&r.height>0};
 const rgba=s=>{let a=s?.match(/^rgba?\(([^)]+)\)$/);if(!a)return null;let v=a[1].split(',').map(Number);return v.length===3?[...v,1]:v.length===4?v:null};
 const blend=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1);
 const lum=a=>a.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
 const contrast=(fg,bg)=>{if(!fg||!bg||fg[3]===0||bg[3]!==1)return null;let a=lum(blend(fg,bg)),b=lum(bg);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
 const htmlBg=e=>{let layers=[];for(let t=e;t;t=t.parentElement){let s=getComputedStyle(t);if(s.backgroundImage!=='none')return null;let c=rgba(s.backgroundColor);if(c&&c[3]){layers.push(c);if(c[3]===1)return layers.reduceRight((bg,fg)=>blend(fg,bg))}}return null};
 const label=(e)=>norm(e.textContent||'').slice(0,160);
 const record=(type,e,data)=>bad.push({type,text:label(e),...data});
 const checkContrast=(e,fg,bg)=>{const ratio=contrast(fg,bg);if(ratio===null){seen.unresolvedContrast++;return}seen.contrast++;if(ratio<4.5)record('contrast',e,{ratio:+ratio.toFixed(2)})};
 const body=[...root.querySelectorAll('.pkSay,.lsPicks button,.pkGo,.pkMore,.pkLines p,.pkLines h2,.pkLines li,.pkSceneHit span,.g6SceneBusy,.choice,.clue-chip,.question,.context,.prompt,.clueText,.feedback,.explanation,#context,#manuscript,#prompt,#why,#result')].filter(e=>!(e instanceof SVGElement)&&visible(e)&&label(e));
 const equivalent=body.filter(e=>parseFloat(getComputedStyle(e).fontSize)>=16).map(e=>norm(e.textContent||''));
 // Exact authored equivalents must be present in current visible diagram art,
 // not an unseen upcoming answer or a stale label from a prior state.
 if(root.matches('.g6Scene')){
  const current=[...root.querySelectorAll('.pkStage svg text,.pkStage svg tspan')].filter(visible).map(e=>norm(e.textContent||''));
  for(const e of root.querySelectorAll('.pkDiagramLabels:not([hidden]) p'))if(visible(e)&&label(e)){
   seen.equivalentLabels++;if(!current.includes(norm(e.textContent||'')))record('unmatched-equivalent',e,{})
  }
 }

 for(const e of body){let s=getComputedStyle(e),size=parseFloat(s.fontSize);seen.html++;if(size<(e.matches('.pkSceneHit span')?14:16))record('body-size',e,{size});checkContrast(e,rgba(s.color),htmlBg(e));if(e.scrollWidth>e.clientWidth+2&&s.overflowX==='hidden')record('clipped-body',e,{width:e.clientWidth,scroll:e.scrollWidth})}
 for(const e of root.querySelectorAll('svg text:not(:has(tspan)),svg tspan')){
  if(!visible(e)||!label(e))continue;const s=getComputedStyle(e),m=e.getScreenCTM();if(!m)continue;seen.svg++;
  const size=parseFloat(s.fontSize)*Math.hypot(m.c,m.d),stroke=rgba(s.stroke),sw=parseFloat(s.strokeWidth);
  if(s.stroke!=='none'&&(!stroke||stroke[3]>0)&&parseFloat(s.strokeOpacity)>0&&sw>0)record('svg-text-stroke',e,{stroke:s.stroke,width:sw});
  // Exact text repeated at readable size in visible lesson text is an explicit equivalent.
  const v=label(e);const equivalentVisible=equivalent.some(s=>s===v||s.includes(v)&&v.length>=3);
  const decorative=e.getAttribute('data-label-kind')==='decorative',scene=[...(e.closest('.scScene')?.classList||[])].find(x=>x.startsWith('S-'))?.slice(2);
  const approved=decorative&&exceptions.some(x=>x.scene===scene&&norm(x.text)===v);
  if(decorative&&!approved)record('unreviewed-decorative',e,{scene});if(approved)seen.reviewedDecorative++;
  if(size<13&&!equivalentVisible&&!approved)record('diagram-size',e,{size:+size.toFixed(2)});
  const b=e.getBoundingClientRect(),r=e.previousElementSibling,stage=e.closest('.pkStage');
  if(stage){const sb=stage.getBoundingClientRect();if(b.left<sb.left-2||b.right>sb.right+2||b.top<sb.top-2||b.bottom>sb.bottom+2)record('diagram-clipping',e,{bounds:[b.left,b.top,b.right,b.bottom].map(Math.round),stage:[sb.left,sb.top,sb.right,sb.bottom].map(Math.round)})}
  if(r?.tagName.toLowerCase()==='rect'&&visible(r)){
   const rb=r.getBoundingClientRect(),rs=getComputedStyle(r);
   if(rb.left<=b.left+1&&rb.right>=b.right-1&&rb.top<=b.top+1&&rb.bottom>=b.bottom-1&&+rs.fillOpacity===1&&+rs.opacity===1)checkContrast(e,rgba(s.fill),rgba(rs.fill));
   else seen.unresolvedContrast++;
  }else seen.unresolvedContrast++;
 }
 return {bad,seen};
}'''

class VisualAudit:
 def __init__(self):
  self.failures={};self.observed=Counter();self.screens=0
  self.exceptions=json.loads(Path(__file__).with_name('visual-label-exceptions.json').read_text())
  assert isinstance(self.exceptions,list) and all(set(r)=={'scene','text','review'} and all(isinstance(v,str) and v.strip() for v in r.values()) for r in self.exceptions)
  assert len({(r['scene'],r['text']) for r in self.exceptions})==len(self.exceptions)
 def check(self,page,where):
  out=page.evaluate(AUDIT,self.exceptions);self.screens+=1;self.observed.update(out['seen'])
  for row in out['bad']:
   key=(str(where),row['type'],row['text'],json.dumps(row,sort_keys=True))
   self.failures[key]=row
 def finish(self):
  print(f'Visual typography: {self.screens} rendered states; {dict(self.observed)}. Complex backgrounds and subjective visual quality require screenshot review.',flush=True)
  report=os.getenv('NILE_VISUAL_REPORT')
  rows=[{'where':where,**row} for (where,*_),row in self.failures.items()]
  if report:
   path=Path(report);path.parent.mkdir(parents=True,exist_ok=True)
   path.write_text(json.dumps({'screens':self.screens,'observed':dict(self.observed),'violations':rows},ensure_ascii=False,indent=2)+'\n')
   print('Visual report:',path,flush=True)
  if rows:
   print('Failure types:',dict(Counter(r['type'] for r in rows)),flush=True)
   for row in (rows[:100] if report else rows):print('VISUAL FAIL',row['where'],json.dumps(row,ensure_ascii=False),flush=True)
   raise AssertionError(f'{len(rows)} unique rendered typography violations; fix before publication')

if __name__=='__main__':
 # The audit itself must reject known bad typography and accept a visible
 # accessible equivalent. Deliberately bad fixture; no production data.
 from playwright.sync_api import sync_playwright
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox']);p=b.new_page(viewport={'width':360,'height':640})
  p.set_content('''<div class="pair g6Scene" style="background:#fff"><p class="pkSay" style="font-size:12px;color:#aaa">tiny pale caption</p><p class="pkSay" style="font-size:17px;color:#111">Equivalent label</p><div class="pkStage"><svg width="280" height="150" viewBox="0 0 560 300"><g stroke="black" stroke-width="3"><text x="5" y="30" font-size="20" fill="white">Stroked label</text></g><rect x="20" y="50" width="200" height="35" fill="#333"/><text x="25" y="75" font-size="26" fill="#444">Dark label</text><text x="5" y="100" font-size="15">Equivalent label</text></svg></div><div class="pkDiagramLabels"><p>Unseen future label</p></div></div>''')
  rows=p.evaluate(AUDIT)['bad'];found={(r['type'],r['text']) for r in rows}
  assert {('svg-text-stroke','stroked label'),('diagram-size','stroked label'),('body-size','tiny pale caption'),('contrast','tiny pale caption'),('contrast','dark label'),('unmatched-equivalent','unseen future label')}<=found,rows
  assert ('diagram-size','equivalent label') not in found,rows
  b.close()
 print('PASS independent visual gate negative/positive fixtures')
