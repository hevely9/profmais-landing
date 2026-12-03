# Foto real -> vídeo 3D com profundidade (parallax), estilo documentário. Uso: python3 parallax.py foto.jpg saida.mp4 [segundos] [intensidade]
import sys, numpy as np, torch, subprocess
from PIL import Image
from transformers import pipeline
src, out = sys.argv[1], sys.argv[2]
dur = float(sys.argv[3]) if len(sys.argv) > 3 else 4.0
forca = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
W, H, FPS = 1080, 1920, 30
im = Image.open(src).convert("RGB")
# enquadra em 9:16 com folga de 12% para o movimento
alvo = (int(W * 1.12), int(H * 1.12))
r = max(alvo[0] / im.width, alvo[1] / im.height)
im = im.resize((int(im.width * r), int(im.height * r)), Image.LANCZOS)
x0, y0 = (im.width - alvo[0]) // 2, (im.height - alvo[1]) // 2
im = im.crop((x0, y0, x0 + alvo[0], y0 + alvo[1]))
est = pipeline("depth-estimation", model="depth-anything/Depth-Anything-V2-Small-hf", device=-1)
d = np.array(est(im)["depth"].resize(im.size), dtype=np.float32)
d = (d - d.min()) / (d.max() - d.min() + 1e-6)  # 1 = perto
img = np.array(im, dtype=np.float32)
h, w = d.shape
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
t_img = torch.from_numpy(img).permute(2, 0, 1)[None]
n = int(dur * FPS)
p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                      "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
for i in range(n):
    k = i / max(1, n - 1); e = 0.5 - 0.5 * np.cos(np.pi * k)       # suave
    dx = (e - 0.5) * 70 * forca                                     # câmera anda para o lado
    zoom = 1 + 0.06 * e * forca                                     # e se aproxima
    sx = xx + dx * (d - 0.5) * 2                                    # perto mexe mais que longe
    cx, cy = w / 2, h / 2
    sx = cx + (sx - cx) / (1 + (zoom - 1) * (0.4 + d))
    sy = cy + (yy - cy) / (1 + (zoom - 1) * (0.4 + d))
    grid = torch.from_numpy(np.stack([sx / (w - 1) * 2 - 1, sy / (h - 1) * 2 - 1], -1).astype(np.float32))[None]
    fr = torch.nn.functional.grid_sample(t_img, grid, mode="bilinear", padding_mode="border", align_corners=True)[0].permute(1, 2, 0).numpy()
    ox, oy = (w - W) // 2, (h - H) // 2
    p.stdin.write(np.clip(fr[oy:oy + H, ox:ox + W], 0, 255).astype(np.uint8).tobytes())
p.stdin.close(); p.wait(); print("ok", out)
