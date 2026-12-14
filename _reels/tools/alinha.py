#!/usr/bin/env python3
"""Tempo de cada palavra do ROTEIRO (texto exato) a partir da narração.
uso: alinha.py audio.mp3 roteiro.txt saida.json [troca1=>por1 ...]
Whisper dá os tempos; difflib casa as palavras do roteiro com as do Whisper; o que não casar é interpolado."""
import sys, json, re, difflib, unicodedata
from faster_whisper import WhisperModel
audio, rot, out = sys.argv[1:4]
trocas = [a.split("=>") for a in sys.argv[4:]]
txt = open(rot).read()
for a, b in trocas: txt = txt.replace(a, b)
toks = txt.split()
def norm(s):
    s = unicodedata.normalize("NFD", s.lower()); s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]", "", s)
m = WhisperModel("small", device="cpu", compute_type="int8")
segs, _ = m.transcribe(audio, language="pt", word_timestamps=True, vad_filter=False)
ws = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
A = [norm(t) for t in toks]; B = [norm(w[0]) for w in ws]
st = [None] * len(toks); en = [None] * len(toks)
for blk in difflib.SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks():
    for k in range(blk.size):
        st[blk.a + k] = ws[blk.b + k][1]; en[blk.a + k] = ws[blk.b + k][2]
# interpola lacunas
n = len(toks); i = 0
while i < n:
    if st[i] is None:
        j = i
        while j < n and st[j] is None: j += 1
        t0 = en[i - 1] if i > 0 else 0.0
        t1 = st[j] if j < n else (ws[-1][2] if ws else t0 + 0.4 * (j - i))
        d = (t1 - t0) / (j - i + 1e-9)
        for k in range(i, j): st[k] = t0 + d * (k - i) + 0.02; en[k] = t0 + d * (k - i + 1) - 0.02
        i = j
    else: i += 1
casou = sum(1 for blk in difflib.SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks() for _ in range(blk.size))
json.dump({"words": [{"text": t, "start": round(a, 2), "end": round(b, 2)} for t, a, b in zip(toks, st, en)]}, open(out, "w"), ensure_ascii=False)
print(f"{out}: {n} palavras do roteiro, {len(ws)} do whisper, {casou} casadas ({100*casou//max(n,1)}%)")
