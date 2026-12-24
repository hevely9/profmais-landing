# Trilha original + efeitos sintetizados — Chacina de Campinas (estilo série) (sem licença de terceiros).
import numpy as np, soundfile as sf
from scipy import signal

SR = 48000
DUR = 153.0
N = int(SR * DUR)
rng = np.random.default_rng(11)
t = np.arange(N) / SR

def env(points):
    """Envelope piecewise-linear [(tempo, ganho)]."""
    xs, ys = zip(*points)
    return np.interp(t, xs, ys)

def lp(x, f, o=2):
    b, a = signal.butter(o, f / (SR / 2), "low"); return signal.lfilter(b, a, x)
def hp(x, f, o=2):
    b, a = signal.butter(o, f / (SR / 2), "high"); return signal.lfilter(b, a, x)
def bp(x, f1, f2, o=2):
    b, a = signal.butter(o, [f1 / (SR / 2), f2 / (SR / 2)], "band"); return signal.lfilter(b, a, x)

def nota(f):  # nome MIDI -> Hz
    return 440 * 2 ** ((f - 69) / 12)

L = np.zeros(N); R = np.zeros(N)
def add(x, at=0.0, g=1.0, pan=0.0):
    i = int(at * SR); x = x[: max(0, N - i)]
    if i < 0: x = x[-i:]; i = 0
    L[i:i + len(x)] += x * g * (1 - pan) ** 0.5 if pan > 0 else x * g
    R[i:i + len(x)] += x * g * (1 + pan) ** 0.5 if pan < 0 else x * g


# ── 1. DRONE grave (Dó), vídeo inteiro ──
drone = np.zeros(N)
for f, a in [(nota(36), 1.0), (nota(36) * 1.003, 0.8), (nota(43), 0.45), (nota(48), 0.25)]:
    ph = 2 * np.pi * f * t + 0.6 * np.sin(2 * np.pi * 0.07 * t)
    drone += a * (np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph))
drone = lp(drone, 420) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.05 * t))
ar = hp(lp(rng.standard_normal(N), 900), 200) * 0.25
g_drone = env([(0, .7), (9.6, .8), (10.0, .2), (13.0, .9), (15.5, .5), (24, .5), (57.7, .65), (83, .8), (96, 1.0), (101, .35), (106, .55), (121.8, .45), (140, .6), (148.6, .5), (153, 0)])
add((drone * 0.08 + ar * 0.035) * g_drone)

# ── 2. PAD (Cm – Ab – Fm – G) ──
prog = [[48, 51, 55], [44, 48, 51], [41, 44, 48], [43, 47, 50]]
CH = 6.0
pad = np.zeros(N); padR = np.zeros(N)
for k in range(int(DUR / CH) + 1):
    t0 = k * CH; seg = np.arange(int((CH + 2.5) * SR)) / SR
    e = np.minimum(1, seg / 1.8) * np.clip((CH + 2.5 - seg) / 2.5, 0, 1)
    for m in prog[k % 4]:
        for d, side in [(0.997, 0), (1.004, 1)]:
            f = nota(m + 12) * d
            x = (np.sin(2 * np.pi * f * seg) + 0.3 * np.sin(4 * np.pi * f * seg)) * e
            i = int(t0 * SR); j = min(N, i + len(x))
            (pad if side == 0 else padR)[i:j] += x[: j - i]
pad = lp(pad, 1400); padR = lp(padR, 1400)
g_pad = env([(0, 0), (10, 0), (13, .8), (15.5, .4), (24, .8), (57, .7), (83, .45), (96, .2), (101, 0), (106, .3), (121.8, .9), (146, .9), (150, .4), (153, 0)])
L += pad * g_pad * 0.022; R += padR * g_pad * 0.022

# ── 3. PIANO (motivo de Isamara) ──
def piano(f, d=3.5):
    s = np.arange(int(d * SR)) / SR
    x = sum(a * np.sin(2 * np.pi * f * h * s) * np.exp(-s * (1.6 + h * 0.9)) for h, a in [(1, 1), (2, .45), (3, .2), (4, .1)])
    return x * np.minimum(1, s / 0.004)
motivo = [60, 63, 67, 65, 63, 62, 60, 55]
def toca(a, b, passo=0.857, g=0.05):
    k = 0; x = a
    while x < b:
        m = motivo[k % len(motivo)]
        add(piano(nota(m)), x, g, pan=(-0.3 if k % 2 else 0.3))
        if k % 4 == 0: add(piano(nota(m - 24), 4.5), x, g * 0.6)
        x += passo * (2 if k % 4 == 3 else 1); k += 1
toca(0.3, 9.4, g=0.035); toca(24.2, 56.5); toca(121.8, 148.0, g=0.055)

# ── 4. PULSO (tensão crescente: o plano e a noite) ──
def batida(f0=58, d=0.35):
    s = np.arange(int(d * SR)) / SR
    f = f0 * (1 + 1.5 * np.exp(-s * 30))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-s * 11)
def pulso(a, b, bpm0, bpm1, g0, g1):
    x = a
    while x < b:
        p = (x - a) / (b - a); bpm = bpm0 + (bpm1 - bpm0) * p; g = g0 + (g1 - g0) * p
        add(batida(), x, g); add(batida(52), x + 0.24, g * 0.65)
        x += 60 / bpm
pulso(0.0, 9.6, 60, 66, .14, .2)
pulso(57.7, 83.0, 62, 80, .1, .26)
pulso(83.3, 96.0, 70, 104, .18, .34)

# ── 5. OSTINATO (baixo) no capítulo do plano ──
def baixo(f, d=0.3):
    s = np.arange(int(d * SR)) / SR
    return lp(np.sign(np.sin(2 * np.pi * f * s)) * np.exp(-s * 9), 380)
x = 63.0; k = 0
while x < 96.0:
    g = 0.04 + 0.06 * (x - 63.0) / 33
    add(baixo(nota([36, 36, 39, 36, 34, 36, 39, 41][k % 8])), x, g)
    x += 60 / 88 / 2; k += 1

# ── 6. RISERS e IMPACTOS ──
def riser(d):
    s = np.arange(int(d * SR)) / SR
    n = rng.standard_normal(len(s)); out = bp(n, 400, 7000, 2) * (0.3 + 0.7 * (s / d))
    tone = np.sin(2 * np.pi * np.cumsum(110 + 330 * (s / d) ** 2) / SR) * 0.4
    return (out + tone) * (s / d) ** 2
def queda(d=2.5):
    s = np.arange(int(d * SR)) / SR
    f = 90 * np.exp(-s * 1.4) + 30
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-s * 1.6)
def boom(d=4.0):
    s = np.arange(int(d * SR)) / SR
    return (lp(rng.standard_normal(len(s)), 140, 4) * 3 + np.sin(2 * np.pi * np.cumsum(55 * np.exp(-s * 0.8) + 28) / SR)) * np.exp(-s * 1.2) * np.minimum(1, s / 0.005)
for hit, d in [(11.0, 1.3), (13.0, 2.0), (57.7, 2.5), (83.3, 2.5), (96.0, 3.0), (121.8, 2.0)]:
    add(riser(d), hit - d, 0.10)
for at, g in [(11.0, .4), (24.2, .3), (57.7, .45), (83.3, .5), (121.8, .35)]:
    add(queda(), at, g)
add(boom(), 13.0, 0.55); add(boom(), 96.0, 0.5); add(boom(5.0), 107.3, 0.35)

# ── 7. EFEITOS ──
def tique(d=0.05):
    s = np.arange(int(d * SR)) / SR
    return bp(rng.standard_normal(len(s)), 2000, 6000) * np.exp(-s * 120)
for k in range(8):  # relógio: faltavam poucos minutos
    add(tique(), 21.2 + k * 0.5, 0.18 if k % 2 == 0 else 0.12)
for k in range(14):  # relógio volta na noite
    add(tique(), 89.0 + k * 0.5, 0.15 if k % 2 == 0 else 0.1)
def estalo(d=1.2):  # fogos ao longe, abafados
    s = np.arange(int(d * SR)) / SR
    return lp(rng.standard_normal(len(s)), 1200) * np.exp(-s * 5) * np.minimum(1, s / 0.002)
for at in [97.6, 98.1, 98.35, 99.0, 99.4, 100.1]:
    add(estalo(), at, 0.18)
def papel(d=0.4):
    s = np.arange(int(d * SR)) / SR
    return bp(rng.standard_normal(len(s)), 1500, 8000) * np.sin(np.pi * s / d) ** 2
for at in [45.6, 46.3, 47.0, 47.7, 48.4, 60.8, 136.9, 138.8]:
    add(papel(), at, 0.09)

mix = np.stack([L, R], 1)
mix /= np.max(np.abs(mix)) * 1.12
sf.write("/tmp/claude-0/s/174315081903/scratchpad/netflix/trilha.wav", mix.astype(np.float32), SR)
print("ok", mix.shape)
