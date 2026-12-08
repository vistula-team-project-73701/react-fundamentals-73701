"""Synthesize narration for each slide from the speaker notes (Kokoro TTS, offline).
Usage: python3 tts.py notes.json out_dir
Student A -> am_michael, Student B -> af_heart. Skips slides already rendered."""
import json, os, re, sys
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

VOICES = {"A": "am_michael", "B": "af_heart"}
HERE = os.path.dirname(os.path.abspath(__file__))
MODEL = os.path.join(HERE, "..", "voices")

# Pronunciation fixes, applied only to the spoken text (notes stay unchanged).
FIX = [
    (r"\bURIs\b", "U R Eyes"), (r"\bURI\b", "U R I"),
    (r"\bidempotency\b", "eye-dem-potency"), (r"\bidempotent\b", "eye-dem-potent"),
    (r"\bnon idempotent\b", "non eye-dem-potent"),
    (r"\bDTOs\b", "D T Os"), (r"\bcrud\b", "crud"),
    (r"\bjq\b", "J Q"), (r"\bres dot\b", "rez dot"),
    (r"\bOK\b", "okay"), (r"\bQUIC\b", "quick"),
    (r"\bCERN\b", "Cern"), (r"\bYAML\b", "yammel"),
    (r"\bVitest\b", "Vee-test"), (r"\bVite\b", "Veet"), (r"\bVITE\b", "Veet"),
    (r"\bESLint\b", "E S Lint"), (r"\bnpm\b", "N P M"), (r"\bsrc\b", "S R C"),
    (r"\bSupabase\b", "Soopa-base"), (r"\bTanStack\b", "Tan Stack"), (r"\bjsx\b", "J S X"),
]

def speakable(t):
    for a, b in FIX:
        t = re.sub(a, b, t)
    t = re.sub(r"\b([A-Za-z]*[a-z])([A-Z][A-Za-z]*)\b", lambda m: re.sub(r"([a-z])([A-Z])", r"\1 \2", m.group(0)), t)
    return t

def chunks(text):
    # split into paragraphs, then sentences, to keep inputs short and add natural pauses
    for para in [p.strip() for p in text.split("\n") if p.strip()]:
        sents = re.split(r"(?<=[.!?])\s+", para)
        buf = ""
        for s in sents:
            if len(buf) + len(s) < 380:
                buf = (buf + " " + s).strip()
            else:
                if buf: yield buf, False
                buf = s
        if buf: yield buf, True

def main():
    notes = json.load(open(sys.argv[1]))
    out = sys.argv[2]; os.makedirs(out, exist_ok=True)
    k = Kokoro(os.path.join(MODEL, "kokoro-v1.0.onnx"), os.path.join(MODEL, "voices-v1.0.bin"))
    for i, s in enumerate(notes, 1):
        path = os.path.join(out, f"slide{i:02d}.wav")
        if os.path.exists(path):
            continue
        parts, sr = [], 24000
        for text, end_para in chunks(speakable(s["notes"])):
            a, sr = k.create(text, voice=VOICES[s["speaker"]], speed=1.0, lang="en-us")
            parts.append(a)
            parts.append(np.zeros(int(sr * (0.55 if end_para else 0.25)), dtype=a.dtype))
        audio = np.concatenate([np.zeros(int(sr * 0.6), dtype=parts[0].dtype)] + parts + [np.zeros(int(sr * 0.8), dtype=parts[0].dtype)])
        sf.write(path + ".tmp.wav", audio, sr)
        os.replace(path + ".tmp.wav", path)
        print(f"slide {i}: {len(audio)/sr:.1f}s", flush=True)

if __name__ == "__main__":
    main()
