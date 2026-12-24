"""Records new lines with the game's own two computer voices, with the same settings as the pilots. Prints the length of each one.
    printf 'hello|Pack the kit.\\n' | voice/venv/bin/python voice/say.py en        writes voice/out/en-hello.mp3
    printf 'pair|...\\n' | voice/venv/bin/python voice/say.py ar                   Arabic, with all its vowel marks
One line per recording: a short name, a bar, the words. First set it up once, see README.md.
The voice is a little different every time, so a length can change by a tenth of a second or so.
"""
import json, os, re, subprocess, sys
from pathlib import Path
import onnxruntime as ort
from piper_tts import PiperConfig, PiperVoice, SynthesisConfig

HERE = Path(__file__).resolve().parent
MODELS = Path(os.environ.get('VOICE_MODELS', HERE / 'models'))
english = sys.argv[1] == 'en'
model = next((MODELS / ('vits-piper-en_US-lessac-medium' if english else 'vits-piper-ar_JO-kareem-medium')).glob('*.onnx'))
voice = PiperVoice(session=ort.InferenceSession(str(model), providers=['CPUExecutionProvider']),
                   config=PiperConfig.from_dict(json.loads(model.with_suffix('.onnx.json').read_text())))
voice.use_tashkeel = False                      # read the vowel marks as written, never guess them
settings = SynthesisConfig(length_scale=1.27 if english else 1.12, noise_scale=.49, noise_w_scale=.34, volume=.87)
# The voice only reads a shadda right when it is typed before its vowel. Typed after it, the vowel is lost: الصَّيْفَ came out as "assyfa".
# The two orders look the same on the screen, so put the shadda first here, whatever the text file has.
shadda_first = lambda t: re.sub('([\u064b-\u0650])\u0651', '\u0651\\1', t)
silence = lambda s: bytes(2 * int(22050 * s))
(HERE / 'out').mkdir(exist_ok=True)
for line in sys.stdin.read().splitlines():
    name, text = line.split('|')
    sound = silence(.09) + b''.join(part.audio_int16_bytes + silence(.36 if english else .22) for part in voice.synthesize(shadda_first(text), syn_config=settings))
    file = HERE / 'out' / f'{sys.argv[1]}-{name}.mp3'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', '22050', '-ac', '1', '-i', '-', '-af',
                    'highpass=f=65,acompressor=threshold=0.15:ratio=2:attack=10:release=90:makeup=1.42,alimiter=limit=0.93:level=false',
                    '-b:a', '40k', str(file)], input=sound, check=True)
    print(f'{len(sound) / 2 / 22050:5.2f} s  {file.name}  {text}')
