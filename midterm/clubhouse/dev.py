# A small page to build and try the clubhouse without the lessons and the recordings: python3 midterm/clubhouse/dev.py  ->  midterm/build/clubhouse.html
# It has the look of the real page, the real bank, and four buttons that act like answers in a game.
from pathlib import Path
import json,sys
h=Path(__file__).resolve().parent;r=h.parent;n=r.parent/'nile';sys.path.insert(0,str(r))
from packs import load,missions
from pilot_build import course_source
shell=(n/'shell.html').read_text();app=(n/'app.js').read_text()
get=lambda f:(h/f).read_text() if (h/f).exists() else ''
css=''.join((r/f).read_text() for f in ('revision.css','pilot.css'))+get('house.css')
head=shell[:shell.index('const ink=')].replace('</style>',css+'</style>')
foot=shell[shell.rindex('</script>'):]
art=(n/'art.js').read_text();dollar=app[app.index('const $='):app.index('const blank=')]
stub="""
let player=0,rView='';const store=JSON.parse(localStorage.getItem('dev.house')||'{}'),shelf=()=>store,saveClub=()=>localStorage.setItem('dev.house',JSON.stringify(store))
const stopVoice=()=>{},home=()=>houseOpen('home')
function revMain(view,markup){rView=view;main.innerHTML='<div class="revision">'+markup+'</div>';window.scrollTo(0,0)}
function revBtn(label,code,style='pill tiny'){return `<button class="${style}" onclick="${code}">${label}</button>`}
document.body.insertAdjacentHTML('beforeend','<p style="position:fixed;bottom:0;left:0;margin:4px;z-index:99"><button onclick="n=Date.now()%1e6;clubBank.answer({game:\\'penalty-shootout\\',id:\\'t\\'+n,right:true,ms:5000})">right</button> <button onclick="clubBank.answer({game:\\'penalty-shootout\\',id:\\'x\\',right:false,ms:5000})">wrong</button> <button onclick="clubBank.done({game:\\'penalty-shootout\\'})">round over</button> <button onclick="localStorage.removeItem(\\'dev.house\\');location.reload()">start again</button></p>');var n
"""
out=r/'build'/'clubhouse.html';out.parent.mkdir(exist_ok=True)
js='\n'.join([art,dollar,course_source(),stub,'const clubThings='+get('things.json').strip()+',clubMissions='+json.dumps(missions(load()),ensure_ascii=False)+';',get('bank.js'),get('houseArt.js'),get('garden.js'),get('house.js') or "function houseOpen(){revMain('house','<h1>'+clubBank.coins+' coins</h1>')}",'home()'])
out.write_text(head+js+'\n'+foot);print(out,out.stat().st_size)
