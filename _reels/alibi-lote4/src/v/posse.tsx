import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SANS } from "../kit";

// ÁLIBI · ESTUDANTE MORTO EM POSSE (GO), 12–16/12/2026 — formato notícia (cabeçalho + fotos + faixas + música).
// Fontes: Metrópoles, Folha de Jaraguá, Goiás em Dia, Blog Antônio Carlos. Janaína é sempre "suspeita"; nada do vídeo do crime.
// Toda foto aparece INTEIRA (contain) numa moldura; o movimento é da moldura, nunca um zoom que corte a imagem.
const FPS = 30;
export const TOTAL_GO = 54 * FPS;
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const s = (x: number) => Math.round(x * FPS);

const M1 = "🕯️ Wemisley, 26 anos, estudante de Agronomia, foi morto com 15 facadas em Goiás. A principal suspeita é a ex-namorada";
const M2 = "🚨 Ex-namorada suspeita de matar estudante com 15 facadas se entrega à polícia e tem prisão preventiva decretada";

const Cab: React.FC<{ txt: string }> = ({ txt }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 250, height: 340, background: "#fff", padding: "22px 110px 0", boxSizing: "border-box" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <div style={{ width: 78, height: 78, borderRadius: "50%", overflow: "hidden", flex: "none" }}><Img src={staticFile("img/perfil.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
      <div style={{ lineHeight: 1.1 }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 36, color: "#000" }}>Álibi · Casos Reais</div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 28, color: "#666" }}>@alibi.criminal</div>
      </div>
    </div>
    <div style={{ height: 214, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: txt.length > 115 ? 33 : 36, lineHeight: 1.15, color: "#000", textAlign: "center", textTransform: "uppercase" }}>{txt}</div>
    </div>
  </div>
);

const AR: Record<string, number> = { "go-wem": 1270 / 1706, "go-jan": 1270 / 1090, "go-mapa": 1280 / 1255 };
const AREA: React.CSSProperties = { position: "absolute", left: 0, top: 600, width: 1080, height: 900, overflow: "hidden", background: "#111" };
const BOXT = 640, BOXH = 480, BOXW = 900;

const Foto: React.FC<{ src: string; d: number }> = ({ src, d }) => {
  const f = useCurrentFrame();
  const k = Math.min(1, f / (d * FPS));
  const o = interpolate(f, [0, 10], [0, 1], cl);
  let w = BOXW, h = w / AR[src];
  if (h > BOXH) { h = BOXH; w = h * AR[src]; }
  const file = staticFile(`img/${src}.jpg`);
  return <div style={{ ...AREA, opacity: o }}>
    <Img src={file} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(30px) brightness(0.45)", transform: "scale(1.25)" }} />
    <div style={{ position: "absolute", left: (1080 - w) / 2, top: BOXT - 600 + (BOXH - h) / 2, width: w, height: h, outline: "3px solid #fff", boxShadow: "0 24px 60px rgba(0,0,0,0.8)", transform: `scale(${0.97 + 0.05 * k})` }}>
      <Img src={file} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
    </div>
  </div>;
};

const Info: React.FC<{ a: string; b?: string; bEm?: number }> = ({ a, b, bEm = 1.0 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [4, 16], [0, 1], cl);
  const kb = interpolate(f, [bEm * FPS, bEm * FPS + 12], [0, 1], cl);
  return <div style={{ position: "absolute", left: 110, right: 110, top: 1160, opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>
    <div style={{ background: "#fff", borderLeft: "10px solid #d71920", padding: "16px 22px", fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.15, color: "#000", textTransform: "uppercase" }}>{a}</div>
    {b && <div style={{ marginTop: 10, background: "rgba(0,0,0,0.82)", padding: "12px 22px", fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.2, color: "#fff", opacity: kb }}>{b}</div>}
  </div>;
};
const Credito: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 110, top: 1470, fontFamily: SANS, fontWeight: 600, fontSize: 20, color: "rgba(255,255,255,0.6)" }}>{t}</div>;

const WM = "Foto: reprodução · Metrópoles", MP = "Mapa: Wikimedia Commons (adaptado)";
const C: [number, number, string, string, string, string][] = [
  [0, 6, "go-wem", "Wemisley Pablo Soares Marcolino, 26 anos", "Estudante de Agronomia em Posse, no nordeste de Goiás", WM],
  [6, 12, "go-mapa", "Sábado, 12 de dezembro", "Setor Morada do Sol, em Posse (GO)", MP],
  [12, 18, "go-wem", "Ele tentava terminar o namoro", "Segundo a família, ela insistia em continuar", WM],
  [18, 24, "go-wem", "O irmão chamou ele para sair", "Ele recusou: tinha receio de deixar a ex sozinha na casa", WM],
  [24, 30, "go-jan", "Segundo a polícia, os dois discutiram", "e ela teria se recusado a deixar a casa", WM],
  [30, 36, "go-wem", "Ele foi morto com 15 facadas", "Para a polícia, ela é a pessoa que aparece no vídeo do crime", WM],
  [36, 42, "go-wem", "Relatos apontam agressões anteriores", "Segundo a família, ele havia registrado ocorrência contra ela", WM],
  [42, 48, "go-jan", "Janaína Vieira Alves, 32 anos, se entregou na quarta (16)", "Ficou em silêncio no interrogatório", WM],
  [48, 54, "go-jan", "Prisão preventiva decretada", "Ela foi levada ao presídio feminino de Formosa. A defesa não se manifestou", WM],
];

export const Posse: React.FC = () => {
  const f = useCurrentFrame();
  const mus = interpolate(f, [0, s(1), s(51), s(54)], [0.2, 0.32, 0.32, 0], cl);
  return <AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("audio/kt-trilha-mix.mp3")} volume={() => mus} />
    {C.map(([a, b, src, t1, t2, cr]) => (
      <Sequence key={a} from={s(a)} durationInFrames={s(b) - s(a)}>
        <Foto src={src} d={b - a} /><Info a={t1} b={t2} /><Credito t={cr} />
      </Sequence>
    ))}
    <Sequence from={0} durationInFrames={s(24)}><Cab txt={M1} /></Sequence>
    <Sequence from={s(24)} durationInFrames={s(30)}><Cab txt={M2} /></Sequence>
  </AbsoluteFill>;
};
