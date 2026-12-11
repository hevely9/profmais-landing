# Trilha original + efeitos sintetizados para o vídeo do padre (sem licença de terceiros).
import numpy as np, soundfile as sf
from scipy import signal

SR = 48000
DUR = 255.3
N = int(SR * DUR)
rng = np.random.default_rng(7)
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

# ── 1. DRONE (Ré grave), o vídeo inteiro, intensidade por seção ──
drone = np.zeros(N)
for f, a in [(nota(38), 1.0), (nota(38) * 1.003, 0.8), (nota(45), 0.45), (nota(50), 0.25)]:
    ph = 2 * np.pi * f * t + 0.6 * np.sin(2 * np.pi * 0.07 * t)
    drone += a * (np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph))
drone = lp(drone, 420) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.05 * t))
ar = lp(rng.standard_normal(N), 900) ; ar = hp(ar, 200) * 0.25
g_drone = env([(0, .55), (21, .7), (23, .35), (60, .4), (64, .6), (99, .85), (101, .6), (128, .55), (150, .75), (184, .85), (186, .45),
               (229, .7), (240, .3), (250, .25), (252.2, .15), (255.3, 0)])
add((drone * 0.08 + ar * 0.035) * g_drone)

# ── 2. PAD de acordes (Dm – Bb – Gm – A), entra nas partes humanas ──
prog = [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]]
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
g_pad = env([(0, 0), (1.5, .55), (22, .55), (24, .85), (58, .85), (64, .6), (99, .5), (128, .55), (185, .55), (188, .7), (240, .7), (242, .9), (251, .9), (254.5, .4), (255.3, 0)])
L += pad * g_pad * 0.022; R += padR * g_pad * 0.022


# ── 2b. ARPEJO contínuo e leve (o "fundo musical" do vídeo inteiro) ──
def ep(f, d=1.6):
    s_ = np.arange(int(d * SR)) / SR
    x = (np.sin(2 * np.pi * f * s_) + 0.25 * np.sin(2 * np.pi * 2 * f * s_) * np.exp(-s_ * 6)) * np.exp(-s_ * 2.2)
    return x * np.minimum(1, s_ / 0.006)
passo = CH / 8
for k in range(int(DUR / passo)):
    x0 = k * passo
    if x0 < 1.0 or x0 > 252.0: continue
    ac = prog[int(x0 // CH) % 4]
    m = (ac + [ac[0] + 12])[[0, 1, 2, 3, 2, 1, 2, 1][k % 8]] + 12
    add(lp(ep(nota(m)), 2500), x0, 0.032 * (0.85 if k % 2 else 1.0), pan=(0.25 if k % 2 else -0.25))

# ── 3. PIANO (motivo em Ré menor), parte do padre e homenagem final ──
def piano(f, d=3.5):
    s = np.arange(int(d * SR)) / SR
    x = sum(a * np.sin(2 * np.pi * f * h * s) * np.exp(-s * (1.6 + h * 0.9)) for h, a in [(1, 1), (2, .45), (3, .2), (4, .1)])
    return x * np.minimum(1, s / 0.004)
motivo = [62, 65, 69, 67, 65, 64, 62, 57]
def toca(a, b, passo=0.857, g=0.05):
    k = 0; x = a
    while x < b:
        m = motivo[k % len(motivo)]
        add(piano(nota(m)), x, g, pan=(-0.3 if k % 2 else 0.3))
        if k % 4 == 0: add(piano(nota(m - 24), 4.5), x, g * 0.6)
        x += passo * (2 if k % 4 == 3 else 1); k += 1
toca(24.0, 58.0); toca(242.0, 251.2, g=0.06)

# ── 4. BATIMENTO (tensão): dia do sumiço, noite, explosão; caçada ──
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
pulso(0.0, 21.0, 62, 70, .16, .24)
pulso(64.0, 99.0, 60, 84, .12, .30)
pulso(150.0, 184.0, 74, 96, .14, .30)
pulso(229.5, 239.5, 66, 66, .14, .14)

# ── 5. OSTINATO da caçada (baixo em colcheias) ──
def baixo(f, d=0.3):
    s = np.arange(int(d * SR)) / SR
    return lp(np.sign(np.sin(2 * np.pi * f * s)) * np.exp(-s * 9), 380)
x = 128.8; k = 0
while x < 184.0:
    g = 0.05 + 0.06 * (x - 128.8) / 55
    add(baixo(nota([38, 38, 41, 38, 36, 38, 41, 43][k % 8])), x, g)
    x += 60 / 92 / 2; k += 1

# ── 6. RISERS e QUEDAS nos pontos de virada ──
def riser(d):
    s = np.arange(int(d * SR)) / SR
    n = rng.standard_normal(len(s)); out = bp(n, 400, 7000, 2) * (0.3 + 0.7 * (s / d))
    tone = np.sin(2 * np.pi * np.cumsum(110 + 330 * (s / d) ** 2) / SR) * 0.4
    return (out + tone) * (s / d) ** 2
def queda(d=2.5):
    s = np.arange(int(d * SR)) / SR
    f = 90 * np.exp(-s * 1.4) + 30
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-s * 1.6)
for hit, d in [(21.3, 3.0), (99.36, 4.0), (184.43, 3.5), (229.5, 2.5)]:
    add(riser(d), hit - d, 0.10)
for at, g in [(21.3, .45), (60.0, .3), (99.36, .6), (128.8, .4), (184.43, .55), (229.5, .4)]:
    add(queda(), at, g)

# ── 7. EFEITOS ──
def clique(d=0.06):  # obturador / REC
    s = np.arange(int(d * SR)) / SR
    return hp(rng.standard_normal(len(s)), 1500) * np.exp(-s * 90)
def obturador():
    return np.concatenate([clique(), np.zeros(int(0.07 * SR)), clique() * 0.7])
for at in [0.05, 5.0, 67.2, 114.7]:
    add(obturador(), at, 0.22)
def bip(f, d=0.18):
    s = np.arange(int(d * SR)) / SR
    return np.sin(2 * np.pi * f * s) * np.exp(-s * 18) * np.minimum(1, s / 0.003)
for at in [90.9, 91.7, 92.5, 93.1]:  # mensagens da família, sem resposta
    add(bip(1568), at, 0.07); add(bip(2093), at + 0.11, 0.06)
def estrondo(d=5.0):  # explosão distante
    s = np.arange(int(d * SR)) / SR
    return lp(rng.standard_normal(len(s)), 160, 4) * np.exp(-s * 1.1) * np.minimum(1, s / 0.01) * 3
add(estrondo(), 99.36, 0.5)
def fogo(d):  # crepitar leve do carro queimado
    s = np.arange(int(d * SR)) / SR
    c = (rng.random(len(s)) > 0.9993).astype(float)
    return hp(signal.lfilter([1], [1, -0.9], c), 800) * 0.6 * np.minimum(1, s / 1) * np.minimum(1, (d - s) / 1.5)
add(fogo(9.0), 100.2, 0.25)
def helice(d):  # helicóptero ao longe
    s = np.arange(int(d * SR)) / SR
    return lp(rng.standard_normal(len(s)), 300) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 13 * s))) * np.sin(np.pi * s / d)
add(helice(5.0), 155.6, 0.35)

mix = np.stack([L, R], 1)
mix /= np.max(np.abs(mix)) * 1.12
sf.write("/tmp/claude-0/s/174315081903/scratchpad/padre/trilha.wav", mix.astype(np.float32), SR)
print("ok", mix.shape)
