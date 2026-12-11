import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, SANS, SERIF } from "../kit";

// Criativo V1 (anúncio TikTok, 02/12/2026): UGC (moça, IA, voz Sofia) abre e fecha; o miolo é material real do jogo.
// Cada corte cai no fim da frase ou na palavra-chave. Sem preço. Alternativas da tela de objetivo desfocadas (spoiler).
export const CV1_FPS = 30;
export const CV1_TOTAL = Math.round(30.6 * CV1_FPS);
const s = (x: number) => Math.round(x * CV1_FPS);
const COR = "contrast(1.06) saturate(1.06) sepia(0.06)";

type Cena = { de: number; ate: number; el: React.ReactNode };
// vídeo 16:9 da cena 1, recortado no rosto
const Rosto: React.FC<{ from: number }> = ({ from }) => (
  <OffthreadVideo src={staticFile("ads/ugc1.mp4")} startFrom={s(from)} muted style={{ position: "absolute", height: 1920, width: 3413, left: -1065, top: 0, maxWidth: "none", filter: COR }} />
);
const Mesa: React.FC<{ src: string; from: number; esc: number; ox: number; oy: number; push?: number; dur: number }> = ({ src, from, esc, ox, oy, push = 0.06, dur }) => {
  const f = useCurrentFrame();
  const k = esc * (1 + push * Math.min(1, f / s(dur)));
  return <OffthreadVideo src={staticFile(src)} startFrom={s(from)} muted style={{ position: "absolute", inset: 0, width: 1080, height: 1920, transform: `scale(${k})`, transformOrigin: `${ox}px ${oy}px`, filter: COR }} />;
};
const Foto: React.FC<{ src: string; ox: string; oy: string; e0: number; e1: number; dur: number }> = ({ src, ox, oy, e0, e1, dur }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, s(dur)], [e0, e1], { extrapolateRight: "clamp" });
  return <Img src={staticFile(src)} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover", transform: `scale(${k})`, transformOrigin: `${ox} ${oy}`, filter: COR }} />;
};
const Desfoque: React.FC<{ y0: number; y1: number }> = ({ y0, y1 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y0, height: y1 - y0, backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", background: "rgba(20,18,16,0.25)" }} />
);

const CENAS: Cena[] = [
  { de: 0, ate: 2.6, el: <Rosto from={0} /> },
  { de: 2.6, ate: 4.45, el: <Mesa src="ads/mesa.mp4" from={1.0} esc={1.3} ox={430} oy={720} dur={1.85} /> },
  { de: 4.45, ate: 6.2, el: <Mesa src="ads/mesa.mp4" from={6.6} esc={1.45} ox={700} oy={260} dur={1.75} /> },
  { de: 6.2, ate: 7.55, el: <Mesa src="ads/mesa.mp4" from={7.6} esc={2.0} ox={690} oy={250} push={0.08} dur={1.35} /> },
  { de: 7.55, ate: 9.5, el: <Rosto from={5.7} /> },
  { de: 9.5, ate: 11.05, el: <Foto src="ads/f5728.jpg" ox="45%" oy="40%" e0={1.05} e1={1.15} dur={1.55} /> },
  { de: 11.05, ate: 13.2, el: <Mesa src="ads/mesa.mp4" from={3.0} esc={1.2} ox={540} oy={1100} dur={2.15} /> },
  { de: 13.2, ate: 15.45, el: <Foto src="ads/f5730.jpg" ox="65%" oy="22%" e0={1.25} e1={1.4} dur={2.25} /> },
  { de: 15.45, ate: 17.5, el: <Foto src="ads/f5730.jpg" ox="33%" oy="20%" e0={2.5} e1={2.8} dur={2.05} /> },
  { de: 17.5, ate: 18.95, el: <Foto src="ads/f5725.jpg" ox="50%" oy="55%" e0={1.04} e1={1.12} dur={1.45} /> },
  { de: 18.95, ate: 20.4, el: <Mesa src="ads/tela.mp4" from={0.3} esc={1.3} ox={540} oy={640} dur={1.45} /> },
  { de: 20.4, ate: 22.9, el: <><Mesa src="ads/tela.mp4" from={3.8} esc={1.3} ox={540} oy={640} dur={2.5} /><Desfoque y0={430} y1={1060} /></> },
  { de: 22.9, ate: 26.395, el: <OffthreadVideo src={staticFile("ads/cta.mp4")} startFrom={0} muted style={{ position: "absolute", inset: 0, width: 1080, height: 1920, filter: COR }} /> },
  { de: 26.395, ate: 30.6, el: <OffthreadVideo src={staticFile("ads/cta.mp4")} startFrom={s(3.75)} muted style={{ position: "absolute", inset: 0, width: 1080, height: 1920, filter: COR }} /> },
];

// legenda falada (minúsculas, estilo nativo), palavra-chave em amarelo
const LEG: [number, string][] = [
  [0.0, "gente, a gente levou"], [0.98, "uma hora e *quarenta*…"], [2.68, "pra descobrir quem *matou*"], [4.0, "um passageiro"],
  [4.54, "dentro de um ônibus lotado…"], [6.28, "e *ninguém* viu nada."], [7.95, "e olha que eu sou boa nisso 😅"],
  [9.62, "é um *jogo de investigação*"], [11.1, "depoimento,"], [12.0, "laudo,"], [12.55, "foto da cena…"],
  [13.7, "e cada suspeito tem um *álibi*."], [15.55, "só que um deles"], [16.45, "tá *mentindo*."],
  [17.6, "dá pra imprimir e jogar na mesa"], [19.0, "ou direto no *celular*."], [20.42, "*acertou?*"], [21.2, "libera a próxima parte do caso."],
  [23.0, "se você curte true crime,"], [24.8, "toca no *link* aqui embaixo."], [26.3, "ou comenta"], [27.7, "*\"eu quero\"*"], [28.45, "que eu te mando o link."],
];
const FIM_LEG = 30.1;
const Legenda: React.FC = () => {
  const t = useCurrentFrame() / CV1_FPS;
  const i = LEG.findIndex(([a], k) => t >= a && t < (LEG[k + 1]?.[0] ?? FIM_LEG));
  if (i < 0) return null;
  const partes = LEG[i][1].split("*");
  const pop = interpolate(t - LEG[i][0], [0, 0.08], [0.9, 1], { extrapolateRight: "clamp" });
  return <div style={{ position: "absolute", left: 60, width: 820, top: 1150, textAlign: "center", transform: `scale(${pop})` }}>
    <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: 1.18, color: "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 4px 14px rgba(0,0,0,0.6)" }}>
      {partes.map((p, k) => <span key={k} style={{ color: k % 2 ? "#FFD43B" : "#fff" }}>{p}</span>)}
    </span>
  </div>;
};

// caixa de texto no estilo nativo do TikTok (fundo branco, texto preto)
const CAIXAS: [number, number, string[]][] = [
  [0, 4.45, ["jogo de investigação:", "levamos 1h40 pra", "resolver esse caso 😮‍💨"]],
  [18.95, 20.4, ["joga no celular ou imprime 📱"]],
  [20.4, 22.9, ["acertou? libera prova nova ✅"]],
  [22.9, 26.395, ["toca no link 👇"]],
  [26.395, 30.6, ["comenta EU QUERO 💬"]],
];
const Caixa: React.FC = () => {
  const t = useCurrentFrame() / CV1_FPS;
  const c = CAIXAS.find(([a, b]) => t >= a && t < b);
  if (!c) return null;
  return <div style={{ position: "absolute", left: 60, width: 820, top: 1400, display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
    {c[2].map((l, k) => <div key={k} style={{ background: "#fff", color: "#111", fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.15, padding: "8px 20px", borderRadius: 14, marginTop: k ? -6 : 0 }}>{l}</div>)}
  </div>;
};

const Selo: React.FC = () => {
  const t = useCurrentFrame() / CV1_FPS;
  return <div style={{ position: "absolute", left: 48, top: 150, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10 }}>
    <span style={{ position: "relative", display: "inline-block", fontFamily: SERIF, fontWeight: 900, fontSize: 40, letterSpacing: "0.14em", color: C.osso, padding: "0 8px", lineHeight: 1, textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}>
      <span style={{ position: "absolute", left: -3, right: -3, top: "42%", bottom: "4%", background: C.lacre, transform: "skewX(-12deg) rotate(-1.5deg)", borderRadius: 3 }} />
      <span style={{ position: "relative" }}>ÁLIBI</span>
    </span>
    {t >= 22.9 && <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 26, color: "#fff", background: "rgba(0,0,0,0.55)", padding: "3px 10px", borderRadius: 8 }}>caso fictício</span>}
  </div>;
};

export const CriativoV1: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {CENAS.map((c, i) => <Sequence key={i} from={s(c.de)} durationInFrames={s(c.ate) - s(c.de)}><AbsoluteFill style={{ overflow: "hidden" }}>{c.el}</AbsoluteFill></Sequence>)}
    <Selo />
    <Caixa />
    <Legenda />
    <Audio src={staticFile("ads/voz.wav")} />
    <Audio src={staticFile("ads/amb.wav")} volume={0.18} />
  </AbsoluteFill>
);
