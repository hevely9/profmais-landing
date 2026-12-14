import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, SANS, SERIF } from "../kit";

// Criativo V1 v2 (anúncio TikTok, 02/12/2026): só material real (mesa do Caso 002 + página de vendas), sem apresentadora.
// Voz: Sofia (IA, eleven_v4), tom suave de influenciadora. Cortes na palavra-chave; fotos com balanço de mão (sem zoom lento).
export const CV2_FPS = 30;
export const CV2_TOTAL = Math.round(30.1 * CV2_FPS);
const s = (x: number) => Math.round(x * CV2_FPS);
const COR = "contrast(1.06) saturate(1.05) sepia(0.05)";

const Mesa: React.FC<{ src?: string; from: number; esc: number; ox: number; oy: number; vel?: number }> = ({ src = "ads/mesa.mp4", from, esc, ox, oy, vel = 1 }) => (
  <OffthreadVideo src={staticFile(src)} startFrom={s(from)} playbackRate={vel} muted style={{ position: "absolute", inset: 0, width: 1080, height: 1920, transform: `scale(${esc})`, transformOrigin: `${ox}px ${oy}px`, filter: COR }} />
);
// foto parada com balanço leve de câmera na mão (não é zoom): deslocamento e giro pequenos, irregulares
const Foto: React.FC<{ src: string; esc: number; ox: string; oy: string; seed?: number }> = ({ src, esc, ox, oy, seed = 0 }) => {
  const f = useCurrentFrame() + seed * 37;
  const dx = 5 * Math.sin(f / 9) + 3 * Math.sin(f / 4.3 + 1), dy = 4 * Math.sin(f / 11 + 2) + 2.5 * Math.sin(f / 5.1), r = 0.25 * Math.sin(f / 13);
  return <Img src={staticFile(src)} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover", transform: `translate(${dx}px, ${dy}px) rotate(${r}deg) scale(${esc})`, transformOrigin: `${ox} ${oy}`, filter: COR }} />;
};

const CENAS: [number, number, React.ReactNode][] = [
  [0.0, 1.5, <Mesa from={6.6} esc={1.35} ox={700} oy={260} />],
  [1.5, 3.4, <Mesa from={7.6} esc={2.0} ox={690} oy={250} />],
  [3.4, 5.1, <Mesa from={8.2} esc={2.6} ox={690} oy={230} />],
  [5.1, 6.65, <Mesa from={0.3} esc={1.3} ox={430} oy={720} />],
  [6.65, 8.25, <Foto src="ads/f5728.jpg" esc={1.1} ox="45%" oy="40%" seed={1} />],
  [8.25, 9.4, <Foto src="ads/f5725.jpg" esc={1.05} ox="50%" oy="50%" seed={2} />],
  [9.4, 10.45, <Mesa from={3.0} esc={1.25} ox={540} oy={1100} />],
  [10.45, 11.3, <Mesa from={4.6} esc={1.5} ox={540} oy={1300} />],
  [11.3, 12.6, <Foto src="ads/f5725.jpg" esc={2.4} ox="60%" oy="17%" seed={3} />],
  [12.6, 14.75, <Foto src="ads/f5730.jpg" esc={1.3} ox="65%" oy="22%" seed={4} />],
  [14.75, 17.3, <Foto src="ads/f5730.jpg" esc={2.5} ox="33%" oy="20%" seed={5} />],
  [17.3, 18.85, <Mesa from={1.0} esc={1.6} ox={760} oy={400} />],
  [18.85, 20.6, <Foto src="ads/f5728.jpg" esc={1.8} ox="72%" oy="60%" seed={6} />],
  [20.6, 22.2, <Mesa from={2.0} esc={1.15} ox={540} oy={900} />],
  [22.2, 23.76, <Foto src="ads/f5725.jpg" esc={1.0} ox="50%" oy="50%" seed={7} />],
  [23.76, 25.6, <Mesa from={0.0} esc={1.0} ox={540} oy={960} />],
  [25.6, 27.9, <Mesa src="ads/vitrine.mp4" from={4.5} esc={1.6} ox={540} oy={600} vel={0.4} />],
  [27.9, 30.1, <Mesa from={0.2} esc={1.12} ox={430} oy={700} />],
];

// legenda em minúsculas; no gancho, palavra a palavra. Palavra-chave em amarelo.
const LEG: [number, string][] = [
  [0.0, "quarenta"], [0.45, "e dois"], [0.8, "passageiros"], [1.52, "entraram"], [2.16, "nesse"], [2.48, "ônibus…"],
  [3.52, "um"], [3.92, "não"], [4.16, "*acordou.*"],
  [5.2, "e a gente demorou"], [6.08, "um *tempão*"], [6.72, "pra descobrir quem foi."],
  [8.32, "olha isso aqui:"], [9.44, "*depoimento*,"], [10.48, "*laudo*,"], [11.32, "*foto da cena*…"],
  [12.6, "e cada suspeito"], [13.68, "com um *álibi*."], [14.76, "só que um deles"], [15.76, "*não fecha*."],
  [17.32, "você vai cruzando os horários,"], [18.88, "desconfiando de todo mundo…"], [20.64, "e quando *acerta*,"], [21.84, "abre a próxima parte do caso."],
  [23.76, ""], [25.6, "e não é um caso só,"], [26.84, "são *três*."], [27.92, "o *link* tá aqui embaixo."],
];
const FIM_LEG = 29.3;
const Legenda: React.FC = () => {
  const t = useCurrentFrame() / CV2_FPS;
  const i = LEG.findIndex(([a], k) => t >= a && t < (LEG[k + 1]?.[0] ?? FIM_LEG));
  if (i < 0 || !LEG[i][1]) return null;
  const partes = LEG[i][1].split("*");
  return <div style={{ position: "absolute", left: 60, width: 820, top: 1180, textAlign: "center" }}>
    <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 60, lineHeight: 1.18, color: "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 4px 14px rgba(0,0,0,0.6)" }}>
      {partes.map((p, k) => <span key={k} style={{ color: k % 2 ? "#FFD43B" : "#fff" }}>{p}</span>)}
    </span>
  </div>;
};

const Oferta: React.FC = () => {
  const t = useCurrentFrame() / CV2_FPS;
  if (t < 23.76 || t >= 25.6) return null;
  const k = interpolate(t, [23.76, 23.96], [0, 1], { extrapolateRight: "clamp" });
  return <div style={{ position: "absolute", left: 60, width: 820, top: 860, display: "flex", justifyContent: "center", opacity: k }}>
    <div style={{ background: "#fff", color: "#111", fontFamily: SANS, fontWeight: 800, fontSize: 64, padding: "14px 30px", borderRadius: 16 }}>3 casos · R$ 24,99</div>
  </div>;
};

const Selos: React.FC = () => (
  <div style={{ position: "absolute", left: 48, top: 150, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10 }}>
    <span style={{ position: "relative", display: "inline-block", fontFamily: SERIF, fontWeight: 900, fontSize: 38, letterSpacing: "0.14em", color: C.osso, padding: "0 8px", lineHeight: 1, textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}>
      <span style={{ position: "absolute", left: -3, right: -3, top: "42%", bottom: "4%", background: C.lacre, transform: "skewX(-12deg) rotate(-1.5deg)", borderRadius: 3 }} />
      <span style={{ position: "relative" }}>ÁLIBI</span>
    </span>
    <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 24, color: "#fff", background: "rgba(0,0,0,0.55)", padding: "3px 10px", borderRadius: 8 }}>caso fictício</span>
  </div>
);

export const CriativoV2: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {CENAS.map(([de, ate, el], i) => <Sequence key={i} from={s(de)} durationInFrames={s(ate) - s(de)}><AbsoluteFill style={{ overflow: "hidden" }}>{el}</AbsoluteFill></Sequence>)}
    <Selos />
    <Oferta />
    <Legenda />
    <Audio src={staticFile("ads/voz2.wav")} />
    <Audio src={staticFile("ads/amb2.wav")} volume={0.35} />
  </AbsoluteFill>
);
