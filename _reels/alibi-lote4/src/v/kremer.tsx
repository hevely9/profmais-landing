import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SANS } from "../kit";

// ÁLIBI · PRF ANDERSON KREMER (Paranaguá/PR, 12–15/12/2026) — formato notícia (cabeçalho + fotos + faixas + música).
// Fontes: Metrópoles, CNN Brasil, Band Paraná. Nome do motociclista fica de fora (Metrópoles não divulga); sempre "suspeito".
// Toda foto aparece INTEIRA (contain) numa moldura; o movimento é da moldura, nunca um zoom que corte a imagem.
const FPS = 30;
export const TOTAL_KR = 44 * FPS;
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const s = (x: number) => Math.round(x * FPS);

const M1 = "🕯️ Anderson Kremer, 48 anos, policial rodoviário federal, foi atropelado durante uma blitz da Lei Seca no Paraná e não resistiu";
const M2 = "🚨 Justiça Federal manda prender de novo o motociclista suspeito de atropelar e matar o PRF em Paranaguá";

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

const AR: Record<string, number> = { "pr-kremer": 736 / 800, "pr-prf": 1028 / 474, "pr-pf": 823 / 500 };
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

const C: [number, number, string, string, string, string][] = [
  [0, 7, "pr-kremer", "Anderson Kremer, 48 anos", "Policial rodoviário federal desde 2021", "Foto: reprodução · redes sociais"],
  [7, 13, "pr-prf", "Sábado, 12 de dezembro", "Operação Lei Seca na BR-277, em Paranaguá (PR)", "Imagem ilustrativa · reprodução CNN Brasil"],
  [13, 19, "pr-prf", "Segundo a PRF, o motociclista desrespeitou a ordem de parada", "e se recusou a fazer o teste do bafômetro", "Imagem ilustrativa · reprodução CNN Brasil"],
  [19, 25, "pr-kremer", "Ele morreu na segunda-feira (14)", "no Hospital Regional de Paranaguá", "Foto: reprodução · redes sociais"],
  [25, 31, "pr-kremer", "Deixa a esposa e três filhos", "O caçula faz 7 anos nesta quinta-feira", "Foto: reprodução · redes sociais"],
  [31, 37.5, "pr-pf", "Solto na audiência de custódia", "o suspeito, de 29 anos, voltou a ser preso pela PF na terça (15)", "Reprodução · Band Paraná"],
  [37.5, 44, "pr-pf", "Prisão preventiva decretada pela Justiça Federal", "A defesa nega que ele estivesse embriagado", "Reprodução · Band Paraná"],
];

export const Kremer: React.FC = () => {
  const f = useCurrentFrame();
  const mus = interpolate(f, [0, s(1), s(41), s(44)], [0.2, 0.32, 0.32, 0], cl);
  return <AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("audio/kt-trilha-mix.mp3")} volume={() => mus} />
    {C.map(([a, b, src, t1, t2, cr]) => (
      <Sequence key={a} from={s(a)} durationInFrames={s(b) - s(a)}>
        <Foto src={src} d={b - a} /><Info a={t1} b={t2} /><Credito t={cr} />
      </Sequence>
    ))}
    <Sequence from={0} durationInFrames={s(19)}><Cab txt={M1} /></Sequence>
    <Sequence from={s(19)} durationInFrames={s(25)}><Cab txt={M2} /></Sequence>
  </AbsoluteFill>;
};
