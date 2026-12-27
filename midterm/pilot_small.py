from asset_order import ordered
from pathlib import Path
import base64,json
from packs import ID,P,lite_page,load as pack_load
from pilot_build import bundles,course_source,lesson_css,pilot_sources,r
root=r.parent
n=root/'nile'
def snippet(s,start,end):
 return s[s.index(start):s.index(end,s.index(start)+len(start))]
def load(s):return (n/s).read_text()
a=load('app.js')
# Same pack-aware grade and title as the full entry, without changing the legacy source file.
for old,new in [('<span class="tag">Grade 5</span>','<span class="tag">Grade ${openPack.grade}</span>'),("document.title=(game<0?'Nile City':g.title)+' · Grade 5'","document.title=(game<0?'Nile City':g.title)+' · '+openPack.name")]:
 assert a.count(old)==1,old
 a=a.replace(old,new)
rev=(r/'revision.js').read_text()
club=(root/'comparison/club.js').read_text()
assets=(n/'shell.html').read_text()
head=assets[:assets.index("const ink=")].replace('Nile City · Grade 5','Nile City · '+pack_load()['name']).replace('</style>',(r/'revision.css').read_text()+(r/'pilot.css').read_text()+(r/'pair.css').read_text()+(r/'account.css').read_text()+lesson_css()+'</style>')
foot=assets[assets.rindex('</script>'):]
audio={'mid-'+p.stem:{'audio':base64.b64encode(p.read_bytes()).decode()} for p in ordered((P/'audio').glob('*-pilot-*.mp3'), 'pilot')}
js='\n'.join([load('art.js'),
snippet(a,'const $=','const blank='),
"let lost=false,player=0,game=-1,rView='',rs='ar';const tutor=document.createElement('div');",
snippet(a,'function speaker()', 'function home()'),
snippet(club,'const getClubData=', 'const pack=').replace('nileClub.extra.','nilePilot.'),
"function notebook(){pilotNotes()} function resetScene(i){game=-1;nav();document.body.dataset.game=i}",
course_source(),"const revBank={},revSubjects=Object.keys(openPack.subjects),revRadio=[];",
snippet(rev,'function revMain(','function examHome()'),
'const tracks='+json.dumps(audio,separators=(',',':'))+';',
load('listen.js').split('function hear(')[0].replace("const scope=btn.closest('dialog') || tutor","const scope=btn.closest('dialog') || btn.closest('.revision') || tutor"),
(r/'saveCode.js').read_text(),
'const bundles='+json.dumps(bundles(),ensure_ascii=False).replace('<','\\u003c')+';',
pilot_sources(audio,True),(r/'account.js').read_text(),'home()'])
out=lite_page(ID)
out.write_text(head+js+'\n'+foot)
print(len(audio),out.stat().st_size)
