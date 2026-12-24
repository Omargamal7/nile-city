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
V = '[\u064b-\u0650]'
def spoken(t):
    """The same Arabic, typed the way this voice reads it right. Only for the voice: the text files and the screen stay as they are."""
    # 1. A shadda goes before its vowel. Typed after it, the vowel is lost: الصَّيْفَ came out as "assyfa", اللَّيْلِ as "alli".
    t = re.sub(f'({V})\u0651', '\u0651\\1', t)
    # 2. A joining alif inside a word is silent. The voice made it a long a: وَاسْتَمِعْ, الِاخْتِلَاف.
    t = re.sub(f'(?<=[ء-ي])({V})ا(?=[^ل \u0627]\u0652)', '\\1', t)
    t = re.sub('\u0650ا(?=[ء-ي]\u0651)', '\u0650', t)
    # 3. At the start of a line it is i, or u when the third letter has u. The voice said a: اشْرَحِ, اكْتُبْ.
    def start(m):
        return m.group(1) + ('أُ' if re.match('[ء-ي]\u0652[ء-ي]\u0651?\u064f', m.group(2)) else 'إِ') + m.group(2)
    return re.sub('(^|[.؟!،:] )ا((?!ل)[ء-ي][\u0652\u0651]\\S*)', start, t)
# Three short lines that still came out wrong are given to the voice as sounds.
as_sounds = {'التَّعْدِينُ.': '[[ʔat taʕdˈiːnˌu.]]', 'صَحٌّ.': '[[s̪ˈaħħun.]]', 'فَكِّرْ. جَرِّبِ الْحَلَّ.': '[[fˈakːir.]] ' + spoken('جَرِّبِ الْحَلَّ.')}
silence = lambda s: bytes(2 * int(22050 * s))
(HERE / 'out').mkdir(exist_ok=True)
for line in sys.stdin.read().splitlines():
    name, text = line.split('|')
    sound = silence(.09) + b''.join(part.audio_int16_bytes + silence(.36 if english else .22) for part in voice.synthesize(text if english else as_sounds.get(text) or spoken(text), syn_config=settings))
    file = HERE / 'out' / f'{sys.argv[1]}-{name}.mp3'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', '22050', '-ac', '1', '-i', '-', '-af',
                    'highpass=f=65,acompressor=threshold=0.15:ratio=2:attack=10:release=90:makeup=1.42,alimiter=limit=0.93:level=false',
                    '-b:a', '40k', str(file)], input=sound, check=True)
    print(f'{len(sound) / 2 / 22050:5.2f} s  {file.name}  {text}')
