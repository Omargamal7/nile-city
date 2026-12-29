// Lessons and animations apart. A lesson is only words, numbers and questions (lesson.json in its folder). A scene is only pictures and movement
// (midterm/scenes/<name>.js) and knows no lesson. The same scene serves many lessons, terms and grades. How to write both: midterm/scenes/README.md.
const scenes={}
function scene(name,o){
 if(scenes[name])throw Error('Two scenes are called '+name)
 scenes[name]={set:{},things:[],states:{},moves:{},...o}
}
// The build turns every spoken text of lesson.json into the key of its recording, so here say, ask and wrong are keys.
function sceneLesson(o){
 const names=o.steps.map(s=>s.name),kindOf=s=>s.scene||o.scene
 // Only Grade 6 Science and Maths use the new explicit demonstration controls.
 const touchDemo=openPack.grade===6&&['sc','ma'].includes(o.subject)
 // A step is checked when the game opens, so a missing state or movement is found by the first test.
 for(const s of o.steps){
  const c=scenes[kindOf(s)],where=`Lesson ${o.id}, step ${s.name}: scene ${kindOf(s)} `
  if(!c)throw Error(where+'is missing')
  const need=(ok,what)=>{if(!ok)throw Error(where+what)}
  for(const m of [s.do,s.then?.do,...Object.values(s.oops||{})])need(!m||c.moves[m],'has no movement '+m)
  need(!s.at||c.states[s.at],'has no state '+s.at);need(!s.tap||c.things.includes(s.tap.thing),'has no thing '+s.tap?.thing)
  for(const k of Object.keys({...o.set?.[kindOf(s)],...s.set}))need(k in c.set,'does not know the setting '+k)
  if(s.choices&&!s.free)need(s.choices[s.right],'needs the right choice')
 }
 const picture=s=>{const c=scenes[kindOf(s)];return {c,set:{...c.set,...o.set?.[kindOf(s)],...s.set}}}
 const go=text=>(text||'Next')+' '+icon('next',19)
 const screens=Object.fromEntries(o.steps.map((s,i)=>[s.name,async L=>{
  const {c,set}=picture(s)
  // Opt-in authored diagram labels, not inferred SVG text. Each state is
  // the only source of its legend, so future answers never appear early.
  const hasLabels=touchDemo&&typeof c.labels==='function'
  let diagramNode,lastState,manualLabels=false,observer
  const renderLabels=raw=>{
   if(!hasLabels||!diagramNode?.isConnected)return
   const work=L.one('.pkLines');if(!work)return
   let legend=work.querySelector('.pkDiagramLabels')
   if(!legend){legend=document.createElement('div');legend.className='pkDiagramLabels';legend.setAttribute('role','group');legend.setAttribute('aria-label','Diagram labels');work.append(legend)}
   raw=Array.isArray(raw)?raw:[]
   const groups=(Array.isArray(raw[0])?raw:[raw]).map(row=>row.filter(x=>typeof x==='string'&&x.trim())).filter(row=>row.length)
   legend.replaceChildren(...groups.map(row=>{const group=document.createElement('div');group.className='pkDiagramRow';for(const text of new Set(row)){const item=document.createElement('p');item.textContent=text;group.append(item)}return group}))
   legend.hidden=!groups.length
  }
  const state=k=>{
   c.states[k]?.(L,set)
   lastState=k;manualLabels=false
   if(hasLabels)renderLabels(c.labels(L,set,k))
  }
  const n=o.steps.slice(0,i+1).filter(x=>x.name!=='fresh').length
  // Where he goes next: the fresh case only after a wrong tap.
  const next=()=>{const f=o.steps.slice(i+1).find(x=>x.name!=='fresh'||L.data.run.wrong||(typeof pilotExamNeedsFresh==='function'&&pilotExamNeedsFresh(o.id)));f?L.to(f.name):L.finish()}
  // One movement with its words. With motion switched off: the picture before, then the picture after.
  const play=(name,key)=>{
   const m=c.moves[name]
   if(!m)return L.play(key)
   return L.play(key,{least:m.ms,before:()=>{state(m.from);m.before?.(L,set)},move:()=>L.still()?[]:m.play(L,set),cues:[...(L.still()?[]:m.cues?.(L,set)||[]),[m.ms,()=>state(m.to)]]})
  }
  const act=(name,key,interactive=false)=>L.run(async()=>{
   if(interactive)L.stageStatic('playing')
   L.next()
   if(interactive){
    const status=document.createElement('span');status.className='g6SceneBusy';status.setAttribute('role','status');status.textContent='Showing animation…';L.one('.pkDo').append(status)
   }
   await play(name,key)
   if(interactive){
    const replay=()=>act(name,key,true)
    L.next(go(s.next),next,'↻ Replay animation',replay)
    L.sceneReplay(replay)
   }else L.next(go(s.next),next)
  })
  L.screen(n,`<div class="scScene S-${kindOf(s)}">${c.draw(L,set)}</div>`,'',touchDemo?'g6Scene '+(s.choices?'g6SceneChoice':'g6SceneDemo'):'')
  diagramNode=L.one('.scScene')
  L.diagramLabels=raw=>{manualLabels=true;renderLabels(raw)}
  if(hasLabels&&typeof ResizeObserver==='function'){
   observer=new ResizeObserver(()=>{if(!diagramNode?.isConnected||L.data.at!==s.name){observer.disconnect();return}if(!manualLabels&&lastState)renderLabels(c.labels(L,set,lastState))})
   observer.observe(diagramNode)
  }
  state(s.at||c.moves[s.do]?.from||c.moves[s.then?.do]?.from||Object.keys(c.states)[0])
  if(touchDemo)L.stageStatic()
  if(s.choices){
   await L.choose(s.name,L.buttons(s.choices,s.look||(Object.values(s.choices).some(t=>t.length>12)?'one':'')),s.right||Object.keys(s.choices)[0],{ask:s.ask,wrong:s.wrong,free:s.free,oops:k=>{const m=s.oops?.[k];if(m)state(c.moves[m].to)}})
   return s.then?act(s.then.do,s.then.say):L.next(go(s.next),next)
  }
  // Every Grade 6 ungraded movement has its own deliberate picture action,
  // plus a large ordinary button. No progress or score is recorded for starting.
  if(touchDemo&&s.do){await L.sceneAction(s.tap||{});return act(s.do,s.say,true)}
  // Preserve the established Grade 5 behaviour and any non-movement screens.
  if(s.tap)await L.touch(s.tap.thing,s.tap.ask)
  return act(s.do,s.say)
 }]))
 const cover=picture({scene:o.cover?.scene,set:o.cover?.set})
 lesson({...o,screens,steps:names.filter(x=>x!=='fresh').length,cover:()=>cover.c.cover(cover.set),
  later:o.later&&{lines:[o.later.ask],mean:o.later.say,strips:o.later.answer.map(a=>[a.text,a.part,a.key]),names:o.later.answer.map(a=>a.part),source:o.later.source||'',choices:o.later.choices,right:o.later.right}})
}
