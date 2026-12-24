from pathlib import Path
import json, sys, subprocess, time, re, os, hashlib
os.environ['OPENBLAS_NUM_THREADS']='1'
base=Path(__file__).resolve().parent
sys.path.insert(0,str(base/'lib'))
import numpy as np
import onnxruntime as ort
from piper_tts import PiperVoice, PiperConfig, SynthesisConfig
lang=sys.argv[1]
m=next(base.glob(lang+'*.onnx'))
o=ort.SessionOptions()
o.inter_op_num_threads=1
o.intra_op_num_threads=int(os.getenv('THREADS','1'))
o.add_session_config_entry('session.intra_op.allow_spinning','0')
v=PiperVoice(session=ort.InferenceSession(str(m),sess_options=o,providers=['CPUExecutionProvider']),config=PiperConfig.from_dict(json.loads(m.with_suffix('.onnx.json').read_text())))
v.use_tashkeel=False
folder=base.parent/'nile'/'audio'
folder.mkdir(exist_ok=True)
sample= len(sys.argv)>2
scripts={'sample':"You're the director. The camera shows Omar running. Can the audience tell whether he's excited or scared?" if lang=='en' else 'رَكَضَ عُمَرُ رَغْبَةً فِي الْفَوْزِ. لِمَاذَا رَكَضَ عُمَرُ؟'} if sample else json.loads((base.parent/f'nile/{lang}_lines.json').read_text())
if lang=='ar':
 for k,w in list(scripts.items()):
  if k.endswith('words'):
   for j,word in enumerate(filter(bool,re.split(r'[،.؛]+',w))):
    scripts[k+'-'+str(j)]=word.strip()+'.'
for k,words in scripts.items():
 t0=time.time()
 target=folder/f'{lang}-{k}.mp3'
 digest=base/(target.stem+'.hash')
 sig=hashlib.sha256((('slower' if lang=='en' else '')+str(words)).encode()).hexdigest()
 if target.exists() and digest.exists() and digest.read_text()==sig:continue
 conf=SynthesisConfig(length_scale=1.2 if lang=='en' else 1.12,noise_scale=0.49,noise_w_scale=.34,volume=.87)
 silence=lambda secs:bytes(2*int(v.config.sample_rate*secs))
 speech=[silence(.09)]
 # Pause between vocabulary entries for learners to hear separate words.
 pieces=re.split(r'[،.؛\n]+',words) if k.endswith('words') else [words]
 for piece in pieces:
  if not piece.strip():continue
  if k.endswith('words'): piece=piece.strip().rstrip('؟')+'.'
  piece=re.sub('([\u064b-\u0650])\u0651','\u0651\\1',piece) # shadda before its vowel, or the voice drops the vowel (see handoff/tools/voice/say.py)
  for ch in v.synthesize(piece,syn_config=conf):
   if sample:print(''.join(ch.phonemes))
   speech.extend((ch.audio_int16_bytes,silence(.46 if k.endswith('words') else (.36 if lang=='en' else .22))))
 wav=b''.join(speech)
 length=len(wav)/2/v.config.sample_rate
 assert length>.5 and np.max(np.abs(np.frombuffer(wav,dtype='int16')))>1000,(lang,k)
 mp3=subprocess.check_output(['ffmpeg','-loglevel','error','-f','s16le','-ar','22050','-ac','1','-i','-','-af','highpass=f=65,acompressor=threshold=0.15:ratio=2:attack=10:release=90:makeup=1.42,alimiter=limit=0.93:level=false','-b:a','48k','-f','mp3','-'],input=wav)
 target.write_bytes(mp3)
 digest.write_text(sig)
 print(k,len(words.split()),'words', round(length,2),'s',round(len(words.split())*60/length),'wpm',round(time.time()-t0,2),'wall',flush=True)
