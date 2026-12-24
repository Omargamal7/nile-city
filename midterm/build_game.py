from asset_order import ordered
from pathlib import Path
from collections import Counter
import json,csv,base64,html,os,sys,re,hashlib
r=Path(__file__).resolve().parent;root=r.parent
def dump(x):return json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
def files(n):return '\n'.join((r/f).read_text() for f in n.split() if (r/f).exists())
def enc(p):return base64.b64encode(p.read_bytes()).decode('ascii')
base=(root/'Nile-City-Club-Grade-5.html').read_text()
def sub(old,new):
 global base
 assert base.count(old)==1,(old[:65],base.count(old))
 base=base.replace(old,new)
bank={}
for name in [f'ar{i}' for i in range(2,34)]+[f'ss{i}' for i in range(1,8)]:
 g=bank[name]=json.loads((r/'bank'/(name+'.json')).read_text())
 for x in g['items']:
  assert 3<=len(x)<=4 and all(isinstance(t,str) and t.strip() for t in x[:3])
  if len(x)==4:assert len(set(x[3]+[x[1]]))==len(x[3])+1>1,(name,x)
from help import add_help
cards=add_help(bank,r)
stories=[json.loads((r/f'listen{i}.json').read_text()) for i in range(1,4)]
lessons=[item for v in bank.values() for item in v['items']]
print('Pages',len(bank),'Activities',len(lessons),'Interactive',sum(len(x)==4 for x in lessons))
papers={f.stem:'data:image/'+f.suffix[1:]+';base64,'+enc(f) for f in ordered((r/'paper').iterdir(), 'paper') if f.suffix in ['.webp','.png']}
assert len(papers)==52,len(papers)
audio={}
for p in sorted((r/'audio').glob('*.mp3')):
 if p.stat().st_size<1000:continue
 audio['mid-'+p.stem]={'audio':enc(p)}
print('new recordings',len(audio),Counter(k.split('-')[1]+('-question' if '-q' in k else '-other') for k in audio))
for key in cards:
 for lang in ("ar","en"):assert "mid-"+lang+"-coach-"+key in audio,key
for name,lesson in bank.items():
 for j,t in enumerate(lesson["help"]):
  if t=="dict":assert f"mid-ar-dict-{name}-{j}" in audio,name
for k,g in bank.items():
 for t in ['en-'+k,'ar-'+k]+['ar-'+k+'-w'+str(i) for i in range(len(g['words']))]:assert 'mid-'+t in audio,t
for u,passage in enumerate(stories,1):
 for j in range(len(passage)):
  for lang in ('en','ar'):assert f'mid-{lang}-pass{u}-{j}' in audio
# Retain the 15 original games and their local player profiles. Add the new course as the main screen.
# The older lesson about latitude: climate is what the air is usually like over a long time, as on page 22 of the Ministry book.
sub('Latitude helps us understand climate, the usual weather over many years.','Latitude helps us understand climate, what the air is usually like over a long time.')
old=re.search(r'"en-2-4-2":\{"text":"[^"]*","audio":"[^"]*"\}',base).group()
sub(old,'"en-2-4-2":'+dump({'text':"The Equator is the widest circle of latitude. It's at zero degrees. Think about the torch shining straight down. The light is concentrated in a smaller patch. Near the Equator, sunlight is generally more direct too. Latitude helps us understand climate, what the air is usually like over a long time.",'audio':enc(r/'fixed'/'en-2-4-2.mp3')}))
sub('function home(){','function originalCity(){')
sub('onclick="openStory(\'penalty-shootout\')">${icon(\'next\',20)} Try a penalty kick','onclick="home()">${icon(\'back\',20)} Nile City')
sub('''<button class="pill" onclick="myShelf()">${icon('book',19)} My games</button></div></div>`''','''<button class="pill" onclick="myShelf()">${icon('book',19)} My games</button></div>${pilotHouse()}</div>`''')
sub('const tracks={','const tracks='+dump(audio)[:-1]+',')
sub('Nile City Club · Grade 5</title>','Nile City Midterm · Grade 5</title>')
from pilot_build import bundles,lesson_css,pilot_sources
sub('</style></head>',files('revision.css labAR.css labSS.css pilot.css pair.css coreGames.css')+lesson_css()+'</style></head>')
sub("const scope=btn.closest('dialog') || tutor","const scope=btn.closest('dialog') || btn.closest('.revision') || tutor")
sub('function notebook(){','function notebook(){if(document.querySelector(".revision")){if(["learn","pilot"].includes(rView))pilotNotes();else midReport();return}')
sub('onclick="home()">${icon(\'back\')} Nile City','onclick="originalCity()">${icon(\'back\')} Nile City')
# The framed games come from midterm/games now, not from the frozen file.
mark='},bundles={';at=base.index(mark)+len(mark)-1;assert base.count(mark)==1
old,end=json.JSONDecoder().raw_decode(base[at:]);new=bundles();assert old.keys()==new.keys()
base=base[:at]+dump(new)+base[at+end:]
def swap(name,source):
 # Puts a new function in the place of an old one.
 global base
 head='\nfunction '+name+'(';assert base.count(head)==1,name
 a=base.index(head);b=re.compile(r'\n(?=function |const |let |window\.|//|\n)').search(base,a+len(head));base=base[:a]+'\n'+source+base[b.start():]
swap('playClub','''function playClub(){
 stopVoice()
 tutor.hidden=true;main.hidden=true;room.hidden=false;document.querySelector('nav').hidden=true
 window.scrollTo(0,0)
 if(roundFrame)return
 const k=clubId,name=pack(k),strip=typeof houseStrip==='function'?houseStrip(k):''
 room.innerHTML=`<div class="matchbar spread"><button class="link" onclick="showClub(district)">${icon('back',18)} ${districts[district].name}</button>
 <b>${titles[k]}</b>${strip}<button class="pill tiny" onclick="openStory(clubId,true)">${icon('book',18)} Lesson</button></div><iframe title="${titles[k]}" sandbox="allow-scripts"></iframe>`
 // Only this player's game record passes to the frame. The frame cannot access local storage.
 const frame=roundFrame=room.querySelector('iframe'),kept=shelf()[name]
 clubOpen(frame,name,{start:k,saved:kept?JSON.stringify(kept):null,on:{return:()=>showClub(district),progress:(_,o)=>{shelf()[name]=o;saveClub()},done:freshStrip}})
}
// After a round the bar shows the next mission.
function freshStrip(){const old=room.querySelector('.houseStrip');if(old&&typeof houseStrip==='function')old.outerHTML=houseStrip(clubId)}
// From the clubhouse straight into a game.
function houseGo(k){
 const i=districts.findIndex(d=>d.list.includes(k));if(i<0)return
 rView='game';resetScene(i);if(coreIds.includes(k)){start(coreIds.indexOf(k));return}
 clubId=k;clubStep=0;playClub()
}''')
a=base.index("window.addEventListener('message',event=>{\n if(!roundFrame");b=base.index('\n})\n',a)+4;base=base[:a]+base[b:]
# Film Studio and Rescue Egypt show why a pick was wrong; both lines on the map have their own colour.
sub("record(2,v===1?3:v===2?s[6]:1)","record(2,v===1?3:v===2?s[6]:1);filmMiss(s,v)")
sub('''`<path d="M46 ${y}H617M${x} 10V510" stroke="#b93a48" stroke-width="3.5" fill="none"/>${circ(x,y,14''','''`<path d="M46 ${y}H617" stroke="#b93a48" stroke-width="3.5" fill="none"/><path d="M${x} 10V510" stroke="#1f5fa8" stroke-width="3.5" fill="none"/>${circ(x,y,14''')
sub("const ns=dn>0?'north'","pilotArrow(dn,de);const ns=dn>0?'north'")
sub("$('#fly').hidden=true;$('#advice')","pilotDrop();$('#fly').hidden=true;$('#advice')")
# At the end of the three games in the page he goes back to the 15 games, not to Learn Mode.
sub('interest(2);home()">Switch game','interest(2);originalCity()">Switch game');sub('interest(3);home()">Stop for now','interest(3);originalCity()">Stop for now')
# One backup for everything (saveCode.js).
sub("Copy 3 core games</button>","Back up everything</button>");sub("Restore core games</button>","Restore a backup</button>")
sub("Copy and restore below apply only to the three original games. All other results stay in this browser.","The backup below has all of it.")
data='const revCards='+dump(cards)+',revBank='+dump(bank)+',revSheets='+dump(papers)+',revRadio='+dump(stories)+';\n'
sub('\nhome()\n</script>','\n'+data+files('labAR.js labSS.js revision.js saveCode.js')+'\n'+pilot_sources(audio)+files('coreGames.js')+'\nhome()\n</script>')
out=r/'build'/'index.html'
out.write_text(base)
print('built',out,out.stat().st_size)
sources=json.loads((r/'sources.json').read_text())
with (r/'build'/'Coverage.csv').open('w',encoding='utf-8-sig') as f:
 w=csv.writer(f);w.writerow(['Subject','PDF page','Printed page','Lesson','Arabic','Tasks','Marked choices','Unscored practice','Source','Answer reference','Verification'])
 for k,v in bank.items():
  ar=k[:2]=='ar';n=int(k[2:]);questions=len(v['items']);scored=sum(len(x)==4 for x in v['items'])
  w.writerow(['Arabic' if ar else 'Social Studies',n,n if ar else 'Unnumbered',v['title'],v['topic'],questions,scored,questions-scored,sources[0 if ar else 1],'Suggested answers' if ar else sources[2]+' • PDF '+str(n),'Image'])
 for i,sec in enumerate(stories):
  w.writerow(['Arabic listening',147+i,146+i,sec[0][1],sec[0][0],0,0,0,'grade-5/arabic/B01-ministry-arabic-language-grade-5-t1.pdf','Bilingual reading','Image'])
