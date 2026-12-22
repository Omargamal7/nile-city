# Checks the fifth agent's files. Reads only, except for the seconds it measures in the scratch voice folder.
import json,re,subprocess,pathlib,sys,collections
S=pathlib.Path('/tmp/claude-0/s/708339097026/scratchpad'); W=S/'wf1'; T=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else W/'tmp-editor'; R=pathlib.Path('/home/user/repo')
D=re.compile('[\u064b-\u0652\u0670\u0640]'); plain=lambda t:re.sub(r'\s+',' ',D.sub('',t)).strip(' .،:؛!؟«»()')
L=lambda p:float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(p)]))
# 1. every criticism has a decision
ids=json.loads((W/'criticism-ids.json').read_text()); c=(T/'criticisms.md').read_text(encoding='utf-8')
def named(i):
    pre,n=i.rsplit('-',1); n=int(n)
    if re.search(re.escape(i)+r'(?!\d)',c): return True
    for m in re.finditer(re.escape(pre)+r'-(\d+)\s*(?:to|–|-|…)\s*(?:'+re.escape(pre)+r'-)?(\d+)',c):
        if int(m[1])<=n<=int(m[2]): return True
    for m in re.finditer(re.escape(pre)+r'-(\d+(?:\s*(?:,|and|&)\s*\d+)+)',c):
        if str(n) in re.findall(r'\d+',m[1]): return True
    return False
miss=[i for i in ids if not named(i)]; print(f'1. criticisms: {len(ids)-len(miss)} of {len(ids)} have a decision; missing: {miss}')
print('   decisions:',dict(collections.Counter(x.lower() for x in re.findall(r'(?i)\|\s*\**(accepted|partly accepted|rejected|accept|partly accept|reject)\**',c))))
# 2. recordings
known={}
for lang,f in (('en','lines.txt'),('ar','arabic.txt')):
    for ln in open(R/'midterm/pilot'/f,encoding='utf-8'):
        if '|' in ln: k,t=ln.rstrip('\n').split('|',1); known[f'{lang}-pilot-{k}']=(t,R/f'midterm/audio/{lang}-pilot-{k}.mp3')
known['ar-match-weather-report-0']=('الطَّقْسُ مُشْمِسٌ الْيَوْمَ.',S/'voice/out/ar-match-weather-report-0.mp3'); known['ar-match-weather-report-1']=('الْمُنَاخُ دَافِئٌ مُمْطِرٌ شِتَاءً عَلَى السَّاحِلِ الشَّمَالِيِّ.',S/'voice/out/ar-match-weather-report-1.mp3')
v=json.loads((T/'voice-lines.json').read_text(encoding='utf-8')); new=[]; rows=[]
for x in v:
    r=x['recording'].strip(); k=re.search(r'(?:en|ar)-(?:pilot|match-weather-report)-[\w]+',r)
    if k and k[0] in known:
        t,p=known[k[0]]; same=re.sub(r'[\s.]+',' ',t).strip()==re.sub(r'[\s.]+',' ',x['text']).strip()
        if not same: print('   ! text differs from the recording',k[0],'|',x['text'],'|',t)
        x['s']=L(p)
    elif 'new' in r.lower(): new.append(x)
    else: print('   ! unknown recording:',r,'|',x['text'][:60]); new.append(x)
print(f'2. voice lines: {len(v)}; new: {len(new)} ({sum(n["language"]=="ar" for n in new)} Arabic)')
# 3. measure the new lines with the same voices
for lang in('en','ar'):
    seen={}; 
    for x in new:
        if x['language']==lang: seen.setdefault(x['text'],f'fin{len(seen)}')
    if seen:
        inp='\n'.join(f'{k}|{t}' for t,k in seen.items())+'\n'; (S/f'voice/final-{lang}.txt').write_text(inp,encoding='utf-8')
        subprocess.run([str(S/'voice/v/bin/python'),'say.py',lang],input=inp,text=True,cwd=S/'voice',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=300)
        for x in new:
            if x['language']==lang: x['s']=L(S/f'voice/out/{lang}-{seen[x["text"]]}.mp3')
tot=collections.defaultdict(float)
for x in v: tot[(x['lesson'],x['path'],x['screen'])]+=x.get('s',0)
print('3. seconds'); 
for k,s in tot.items(): print(f'   {k[0]} | {k[1]} | {k[2]} | {s:.1f}')
for les in('Arabic','Weather'):
    a=sum(s for k,s in tot.items() if k[0]==les and k[1]=='always'); w=sum(s for k,s in tot.items() if k[0]==les and k[1].startswith('only')); print(f'   {les}: always {a:.1f}, plus wrong answers {w:.1f} = {a+w:.1f}')
(T/'voice-lines-measured.json').write_text(json.dumps(v,ensure_ascii=False,indent=1),encoding='utf-8')
# 4. time words
f=(T/'final-storyboards.md').read_text(encoding='utf-8'); print('4. lines with a time span to check against page 22')
for i,l in enumerate(f.split('\n'),1):
    if re.search(r'(?i)many years|thirty years|30 years|average|for years|many winters|month|season|\byear',l): print('  ',i,l.strip()[:230])
# 5. every Arabic phrase of the final text is known
al=json.loads((T/'arabic-list.json').read_text(encoding='utf-8')); lst={plain(x['text']) for x in al}
AR=r'[\u0600-\u06FF\u25a2][\u0600-\u06FF\u25a2\u0640 .،:؛()▒▢]*[\u0600-\u06FF\u25a2.▢]'
un=sorted({m.strip(' .،:؛()') for m in re.findall(AR,f) if len(re.sub('[^\u0621-\u064a]','',m))>2 and not any(plain(m) in y or y in plain(m) for y in lst if len(y)>2)})
print(f'5. Arabic: {len(al)} in the list, {sum(x["needs_a_person"] for x in al)} need a person; in the text but not in the list: {un}')
words=sys.argv[2:] # names are never written in a file: give them on the command line, after the folder
print('6. words that must not appear:',[w for w in words if w.lower() in f.lower()+c.lower()] if words else 'no words given')
