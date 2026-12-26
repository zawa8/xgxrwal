"""sounds of the wowels chart: one short mp3 per circle, made with espeak-ng (hindi voice).
 - consonant alone (center circle, e.g. k.mp3): the consonant with a very short schwa ("kuh"), not the letter name ("kay" / "pee")
 - consonant + vowel (orbit circles, e.g. ke.mp3): the syllable
run from the repo root:  python3 tools/audio/make_wowels_audio.py
needs: pip install numpy imageio-ffmpeg ; apt-get install espeak-ng
"""
import os, subprocess, wave, sys
import numpy as np
import imageio_ffmpeg

OUT = "public/audio/wowels"
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
# xnglo consonant -> devanagari letter (owner's 3 types: hard / soft / normxl)
CONS = {
    "k": "क", "g": "ग", "c": "च", "z": "ज", "t": "ट", "d": "ड", "p": "प", "b": "ब", "s": "स", "j": "त", "q": "द",
    "kh": "ख", "gh": "घ", "ch": "छ", "zh": "झ", "th": "ठ", "dh": "ढ", "ph": "फ", "bh": "भ", "sh": "श", "jh": "थ", "qh": "ध",
    "n": "न", "m": "म", "l": "ल", "y": "य", "r": "र", "w": "व", "h": "ह", "v": "ह",
}
# wowel -> devanagari sign (x = अ comes before the consonant, the rest after it). yi = ई is a guess.
VOW = {"a": "ा", "e": "े", "i": "ि", "u": "ु", "o": "ो", "ye": "ै", "yi": "ी", "xu": "ौ"}
HALANT = "्"

def speak(text, speed, name):
    subprocess.run(["espeak-ng", "-v", "hi", "-s", str(speed), "-p", "50", "-g", "4", "-w", name, text], check=True)
    with wave.open(name) as w:
        sr = w.getframerate()
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    return a, sr

def trim(a, thr=0.02):
    idx = np.where(np.abs(a) > thr * np.abs(a).max())[0]
    return a[max(0, idx[0] - 200): idx[-1] + 600]

def save(a, sr, label):
    a = a / max(1e-6, np.abs(a).max()) * 0.85
    n = int(sr * 0.05)
    a[-n:] *= np.linspace(1, 0, n)  # short fade out
    wav = f"/tmp/_{label}.wav"
    with wave.open(wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((a * 32767).astype(np.int16).tobytes())
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", wav, "-ac", "1", "-b:a", "40k", f"{OUT}/{label}.mp3"], check=True)
    os.remove(wav)
    return len(a) / sr

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    info = {}
    for c, d in CONS.items():
        # alone: fast schwa syllable, cut right after the consonant -> "kuh"
        a, sr = speak(d, 190, "/tmp/_w.wav")
        a = trim(a)[: int(sr * 0.30)]
        info[c] = save(a, sr, c)
        # x (before the consonant): a + consonant + halant ("xk" = अक्)
        a, sr = speak("अ" + d + HALANT, 100, "/tmp/_w.wav")
        info["x" + c] = save(trim(a), sr, "x" + c)
        for v, sign in VOW.items():
            a, sr = speak(d + sign, 100, "/tmp/_w.wav")
            info[c + v] = save(trim(a), sr, c + v)
    ds = np.array(list(info.values()))
    print(f"{len(info)} clips, duration min {ds.min():.2f}s median {np.median(ds):.2f}s max {ds.max():.2f}s")
