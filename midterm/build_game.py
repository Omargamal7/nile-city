from asset_order import ordered
from pathlib import Path
from collections import Counter
import json,csv,base64,html,os,sys,re,hashlib
from packs import ID,P,load,out_dir
r=Path(__file__).resolve().parent;root=r.parent;course=load()
# A finished pack must have every recording. One that is still being written may lack some, and the build says how many.
missing=[]
def voiced(key):
 assert key in audio or not course['ready'],key
 if key not in audio:missing.append(key)
def dump(x):return json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
def files(n):return '\n'.join((r/f).read_text() for f in n.split() if (r/f).exists())
def enc(p):return base64.b64encode(p.read_bytes()).decode('ascii')
base=(root/'Nile-City-Club-Grade-5.html').read_text()
def sub(old,new):
 global base
 assert base.count(old)==1,(old[:65],base.count(old))
 base=base.replace(old,new)
bank={}
pages=[f.stem for f in (P/'bank').glob('*.json')] if (P/'bank').exists() else []
for name in sorted(pages,key=lambda k:(list(course['subjects']).index(k[:2]),int(k[2:]))):
 g=bank[name]=json.loads((P/'bank'/(name+'.json')).read_text())
 for x in g['items']:
  assert 3<=len(x)<=4 and all(isinstance(t,str) and t.strip() for t in x[:3])
  if len(x)==4:assert len(set(x[3]+[x[1]]))==len(x[3])+1>1,(name,x)
from help import add_help
cards=add_help(bank,P)
stories=[json.loads((P/f'listen{i}.json').read_text()) for i in range(1,10) if (P/f'listen{i}.json').exists()]
lessons=[item for v in bank.values() for item in v['items']]
print('Pages',len(bank),'Activities',len(lessons),'Interactive',sum(len(x)==4 for x in lessons))
papers={f.stem:'data:image/'+f.suffix[1:]+';base64,'+enc(f) for f in ordered((P/'paper').iterdir() if (P/'paper').exists() else [], 'paper') if f.suffix in ['.webp','.png']}
for s,o in course['subjects'].items():
 for i in range(1,o.get('sheets',0)+1):
  for k in [s]+(['key'] if o.get('key') else []):assert k+str(i) in papers,('packs/'+ID+'/paper has no picture of page',k+str(i))
audio={}
for p in sorted((P/'audio').glob('*.mp3')) if (P/'audio').exists() else []:
 if p.stat().st_size<1000:continue
 audio['mid-'+p.stem]={'audio':enc(p)}
print('new recordings',len(audio),Counter(k.split('-')[1]+('-question' if '-q' in k else '-other') for k in audio))
for key in cards:
 for lang in ("ar","en"):voiced("mid-"+lang+"-coach-"+key)
for name,lesson in bank.items():
 for j,t in enumerate(lesson.get("help",[])):
  if t=="dict":voiced(f"mid-ar-dict-{name}-{j}")
for k,g in bank.items():
 for t in ['en-'+k,'ar-'+k]+['ar-'+k+'-w'+str(i) for i in range(len(g['words']))]:voiced('mid-'+t)
for u,passage in enumerate(stories,1):
 for j in range(len(passage)):
  for lang in ('en','ar'):voiced(f'mid-{lang}-pass{u}-{j}')
# Retain the 15 original games and their local player profiles. Add the new course as the main screen.
# The older lesson about latitude: climate is what the air is usually like over a long time, as on page 22 of the Ministry book.
sub('Latitude helps us understand climate, the usual weather over many years.','Latitude helps us understand climate, what the air is usually like over a long time.')
old=re.search(r'"en-2-4-2":\{"text":"[^"]*","audio":"[^"]*"\}',base).group()
sub(old,'"en-2-4-2":'+dump({'text':"The Equator is the widest circle of latitude. It's at zero degrees. Think about the torch shining straight down. The light is concentrated in a smaller patch. Near the Equator, sunlight is generally more direct too. Latitude helps us understand climate, what the air is usually like over a long time.",'audio':enc(r/'fixed'/'en-2-4-2.mp3')}))
sub('function home(){','function originalCity(){')
sub('onclick="openStory(\'penalty-shootout\')">${icon(\'next\',20)} Try a penalty kick','onclick="home()">${icon(\'back\',20)} Nile City')
sub('''<button class="pill" onclick="myShelf()">${icon('book',19)} My games</button></div></div>`''','''<button class="pill" onclick="myShelf()">${icon('book',19)} My games</button></div>${pilotHouse()}</div>`''')
# Do not ship or cache the old Grade 5 recorded activities in a non-first pack.
if course['first']:
 sub('const tracks={','const tracks='+dump(audio)[:-1]+(',' if audio else ''))
else:
 mark='const tracks=';at=base.index(mark)+len(mark);_,end=json.JSONDecoder().raw_decode(base[at:]);base=base[:at]+dump(audio)+base[at+end:]
sub('Nile City Club · Grade 5</title>','Nile City · '+course['name']+'</title>')
# The legacy shell's visible grade and navigation title must follow the open pack, not Grade 5.
sub('<span class="tag">Grade 5</span>','<span class="tag">Grade ${openPack.grade}</span>')
sub("document.title=(game<0?'Nile City':g.title)+' · Grade 5'","document.title=(game<0?'Nile City':g.title)+' · '+openPack.name")
from pilot_build import bundles,course_source,lesson_css,pilot_sources
sub('</style></head>',files('revision.css')+'\n'+''.join((P/s).with_suffix('.css').read_text()+'\n' for s in course['scripts'] if (P/s).with_suffix('.css').exists())+files('pilot.css pair.css coreGames.css account.css')+lesson_css()+'</style></head>')
sub("const scope=btn.closest('dialog') || tutor","const scope=btn.closest('dialog') || btn.closest('.revision') || tutor")
sub('function notebook(){','function notebook(){if(document.querySelector(".revision")){if(["learn","pilot"].includes(rView))pilotNotes();else midReport();return}')
sub('onclick="home()">${icon(\'back\')} Nile City','onclick="originalCity()">${icon(\'back\')} Nile City')
# The framed games come from midterm/games now, not from the frozen file.
mark='},bundles={';at=base.index(mark)+len(mark)-1;assert base.count(mark)==1
old,end=json.JSONDecoder().raw_decode(base[at:]);new=bundles();assert not course['first'] or new.keys()<=old.keys()|{k for k,v in course['about'].items() if v['subject']=='en'}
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
 <b>${titles[k]}</b>${strip}${openPack.stories&&!openPack.about[k]?`<button class="pill tiny" onclick="openStory(clubId,true)">${icon('book',18)} Lesson</button>`:'<span></span>'}</div><iframe title="${titles[k]}" sandbox="allow-scripts"></iframe>`
 // Only this player's game record passes to the frame. The frame cannot access local storage.
 const frame=roundFrame=room.querySelector('iframe'),kept=courseShelf()[name]
 clubOpen(frame,name,{start:k,saved:kept?JSON.stringify(kept):null,on:{return:()=>showClub(district),progress:(_,o)=>{courseShelf()[name]=o;saveClub()},done:freshStrip}})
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
sub("const record=shelf()[pack(k)]||{}","const record=courseShelf()[pack(k)]||{}")
sub('''const AR=(s,c='')=>`<div lang="ar" dir="rtl" class=''','''const AR=(s,c='')=>`<div ${tongue(s)} class=''')
# Film Studio and Rescue Egypt show why a pick was wrong; both lines on the map have their own colour.
sub("record(2,v===1?3:v===2?s[6]:1)","record(2,v===1?3:v===2?s[6]:1);filmMiss(s,v)")
sub('''`<path d="M46 ${y}H617M${x} 10V510" stroke="#b93a48" stroke-width="3.5" fill="none"/>${circ(x,y,14''','''`<path d="M46 ${y}H617" stroke="#b93a48" stroke-width="3.5" fill="none"/><path d="M${x} 10V510" stroke="#1f5fa8" stroke-width="3.5" fill="none"/>${circ(x,y,14''')
sub("const ns=dn>0?'north'","pilotArrow(dn,de);const ns=dn>0?'north'")
sub("$('#fly').hidden=true;$('#advice')","pilotDrop();$('#fly').hidden=true;$('#advice')")
sub('<p>Pick a story to explore before you play.</p>',"<p>${openPack.stories&&i!==4?'Pick a story to explore before you play.':'Pick a game.'}</p>")
# English has its own reading/writing studio; no district borrows another's icon.
sub('function clubBuilding(i){',"""function clubBuilding(i){
 if(i===4)return svg(400,320,`<ellipse cx="200" cy="300" rx="191" ry="17" fill="#1675a5" opacity=".45"/>${rect(16,263,368,38,'#bd8062',20)+rect(12,246,376,42,'#ffe3a5',24)+palm(50,257,.86,-1)+palm(338,257,.94,1)+rect(77,122,246,141,'#6ca8c4',12)+rect(84,142,232,113,'#f5e7c9',8)+rect(65,105,270,40,'#345b85',8)+rect(159,180,82,84,'#346888',7)+rect(169,191,62,72,'#84d3eb',4)+rect(99,166,40,45,'#84d3eb',5)+rect(261,166,40,45,'#84d3eb',5)}<path d="M120 76Q160 46 200 76Q240 46 280 76V125Q240 104 200 125Q160 104 120 125Z" fill="#fff6d8" stroke="#345b85" stroke-width="4"/><path d="M200 76V125M137 84Q163 69 184 84M137 98Q163 83 184 98M216 84Q238 69 263 84M216 98Q238 83 263 98" fill="none" stroke="#345b85" stroke-width="3" stroke-linecap="round"/><text x="200" y="166" font-size="18" fill="#345b85" font-weight="700" text-anchor="middle">READ &amp; WRITE</text>`,'building');
 """)
# New packs have their own games, including a Maths game district rather than the legacy cafe route.
sub("i===1?'teach(1)':'showClub('+i+')'", "openPack.stories&&i===1?'teach(1)':'showClub('+i+')'")
sub('function sceneArt(k,n){',"""function sceneArt(k,n){
 if(openPack.about[k]){
  const lesson=Object.values(lessons).find(o=>o.games?.some(g=>g.game===k));
  if(lesson)return '<div class="flatpic">'+lesson.cover()+'</div>';
 }""")
# At the end of the three games in the page he goes back to the 15 games, not to Learn Mode.
sub('interest(2);home()">Switch game','interest(2);originalCity()">Switch game');sub('interest(3);home()">Stop for now','interest(3);originalCity()">Stop for now')
# One backup for everything (saveCode.js).
sub("Copy 3 core games</button>","Back up everything</button>");sub("Restore core games</button>","Restore a backup</button>")
sub("Copy and restore below apply only to the three original games. All other results stay in this browser.","The backup below has all of it.")
data='const revCards='+dump(cards)+',revBank='+dump(bank)+',revSheets='+dump(papers)+',revRadio='+dump(stories)+';\n'
sub('\nhome()\n</script>','\n'+data+course_source()+files('revision.js')+'\n'+'\n'.join((P/s).read_text() for s in course['scripts'])+'\n'+files('saveCode.js packGames.js')+'\n'+pilot_sources(audio)+files('coreGames.js account.js')+'\nhome()\n</script>')
if missing:print(len(missing),'recordings are missing:',', '.join(missing[:6]),'…')
out=out_dir(ID)/'index.html'
out.write_text(base)
print('built',out,out.stat().st_size)
with (out_dir(ID)/'Coverage.csv').open('w',encoding='utf-8-sig') as f:
 w=csv.writer(f);w.writerow(['Subject','PDF page','Printed page','Lesson','Arabic','Tasks','Marked choices','Unscored practice','Source','Answer reference','Verification'])
 for k,v in bank.items():
  s=course['subjects'][k[:2]];n=int(k[2:]);questions=len(v['items']);scored=sum(len(x)==4 for x in v['items'])
  w.writerow([s['name'],n,n if not s.get('key') else 'Unnumbered',v['title'],v['topic'],questions,scored,questions-scored,s.get('source',''),s.get('answers','Suggested answers')+(' • PDF '+str(n) if s.get('key') else ''),'Image'])
 for i,sec in enumerate(stories):
  w.writerow(['Arabic listening',147+i,146+i,sec[0][1],sec[0][0],0,0,0,'grade-5/arabic/B01-ministry-arabic-language-grade-5-t1.pdf','Bilingual reading','Image'])
