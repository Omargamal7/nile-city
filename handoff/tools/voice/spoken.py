"""Types an Arabic line the way the computer voice reads it right. Used by say.py (lessons) and speech/render.py (exam pages, coach, word list)."""
import re
V = '[\u064b-\u0650]'
def spoken(t):
    """The same Arabic, typed the way this voice reads it right. Only for the voice: the text files and the screen stay as they are."""
    # 1. A shadda goes before its vowel. Typed after it, the vowel is lost: الصَّيْفَ came out as "assyfa", اللَّيْلِ as "alli".
    t = re.sub(f'({V})\u0651', '\u0651\\1', t)
    # 2. A joining alif inside a word is silent. The voice made it a long a: وَاسْتَمِعْ, الِاخْتِلَاف. (Not in سَلَامْ: that alif is said.)
    t = re.sub(f'(?<=[ء-ي])({V})ا(?=[^ل \u0627]\u0652[ء-ي])', '\\1', t)
    t = re.sub('\u0650ا(?=[ء-ي]\u0651)', '\u0650', t)
    # ... and between two words, after a vowel: يُسَاعِدُ اخْتِلَافُ is said yusaa'idu-khtilaaf, يَا ابْنَ is yabna. The voice added an a.
    t = re.sub('([\u064e-\u0650])[اىي]? ا(?=[^ل \u0627]\u0652)', '\\1', t)
    # The same for the alif of al- after bi-: بِالْقَوْلِ is bilqawli, بِالنِّسْبَةِ is binnisbati. The voice said bi-aal.
    t = re.sub('((?:^|[^ء-ي\u064b-\u0652])(?:[وف]\u064e)?ب\u0650)ا(?:ل(?=[ء-ي]\u0651)|(?=ل))', '\\1', t)
    # الله is written without its long a, and رَأْيِكَ came out as ra'yiika.
    t = re.sub('(?<![ء-ي\u064b-\u0652])الل(?:\u0651\u064e)?ه(?=[\u064e-\u0650])', 'أَلْلَاه', t)
    t = re.sub('رَأْيِكَ([،.]?)', lambda m: '[[raʔjˈikˌa' + m.group(1).replace('،', ',') + ']]', t)
    # 3. At the start of a line it is i, or u when the third letter has u. The voice said a: اشْرَحِ, اكْتُبْ.
    def start(m):
        return m.group(1) + ('أُ' if re.match('[ء-ي]\u0652[ء-ي]\u0651?\u064f', m.group(2)) else 'إِ') + m.group(2)
    return re.sub('(^|[.؟!،:] )ا((?!ل)[ء-ي][\u0652\u0651]\\S*)', start, t)
