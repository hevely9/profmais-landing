import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SANS, q } from "../kit";

// ÁLIBI · vídeos "cabeçalho" estilo Lomotif (formato da Kátia/Thamires): manchete branca no topo,
// duas fotos reais lado a lado trocando a cada PASSO s, imagem larga embaixo. Sem áudio: a música entra no app.
export type Lomo = { id: string; manchete: string; fotos: string[]; largas: string[]; credito: string; T?: number; passo?: number; pos?: Record<string, string> };

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Foto: React.FC<{ src: string; x: number; t0: number; pos: string }> = ({ src, x, t0, pos }) => {
  const t = useCurrentFrame() / 30;
  const k = Math.min(1, Math.max(0, (t - t0) / 4));
  const o = t0 === 0 ? 1 : interpolate(t - t0, [0, 0.5], [0, 1], cl);
  return <div style={{ position: "absolute", left: x, top: 480, width: 535, height: 540, overflow: "hidden", background: "#111", opacity: o }}>
    <Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${1 + 0.07 * k})` }} />
  </div>;
};

// imagem larga: fundo desfocado + imagem inteira (contain), com zoom lento
const Larga: React.FC<{ src: string; t0: number; d: number; i: number }> = ({ src, t0, d, i }) => {
  const t = useCurrentFrame() / 30;
  const k = Math.min(1, Math.max(0, (t - t0) / d));
  const o = t0 === 0 ? 1 : interpolate(t - t0, [0, 0.6], [0, 1], cl);
  const dx = (i % 2 ? -1 : 1) * 18 * k;
  return <div style={{ position: "absolute", left: 0, top: 1030, width: 1080, height: 540, overflow: "hidden", background: "#111", opacity: o }}>
    <Img src={staticFile(`img/${src}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(24px) brightness(0.5)", transform: "scale(1.2)" }} />
    <Img src={staticFile(`img/${src}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "contain", transform: `scale(${1.02 + 0.08 * k}) translateX(${dx}px)` }} />
  </div>;
};

export const lomoFrames = (c: Lomo) => q(c.T ?? 30);

export const Lomotif: React.FC<{ c: Lomo }> = ({ c }) => {
  const t = useCurrentFrame() / 30;
  const T = c.T ?? 30, P = c.passo ?? 3;
  const nP = Math.ceil(T / P);
  // pares: alterna as fotos de modo que as duas nunca sejam iguais
  const pares = Array.from({ length: nP }, (_, i) => [i * P, c.fotos[(2 * i) % c.fotos.length], c.fotos[(2 * i + 1) % c.fotos.length]] as [number, string, string]);
  const vis = pares.filter((p) => t >= p[0]).slice(-2);
  const DL = T / c.largas.length;
  const larg = c.largas.map((s, i) => [i * DL, s] as [number, string]).filter((p) => t >= p[0]).slice(-2);
  const pos = (s: string) => c.pos?.[s] ?? "50% 25%";
  return <AbsoluteFill style={{ background: "#000" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 200, height: 270, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 36px", boxSizing: "border-box" }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: c.manchete.length > 115 ? 40 : 45, lineHeight: 1.16, color: "#000", textAlign: "center", textTransform: "uppercase" }}>{c.manchete}</div>
    </div>
    {vis.map((p) => <React.Fragment key={p[0]}>
      <Foto src={p[1]} x={0} t0={p[0]} pos={pos(p[1])} />
      <Foto src={p[2]} x={545} t0={p[0]} pos={pos(p[2])} />
    </React.Fragment>)}
    {larg.map((p) => <Larga key={p[0]} src={p[1]} t0={p[0]} d={DL} i={Math.round(p[0] / DL)} />)}
    <div style={{ position: "absolute", left: 30, top: 1584, fontFamily: SANS, fontWeight: 600, fontSize: 22, color: "rgba(255,255,255,0.55)" }}>{c.credito}</div>
  </AbsoluteFill>;
};

export const LOMOS: Lomo[] = [
  {
    id: "Lomo-Padre",
    manchete: "🚨 Padre Paulo Régis, de 65 anos, é encontrado mort0 no Espírito Santo; homem que estava no carro com ele confessou, diz a polícia",
    fotos: ["pd-x-padre-sorri", "pd-x-camera", "pd-padre-es", "pd-x-romulo", "pd-x-padre-camisa", "pd-x-elevador", "pd-padre-regis", "pd-x-pb"],
    largas: ["pd-x-camera", "pd-x-camera2", "pd-x-carro2", "pd-c-rodsol2", "pd-x-delegacia", "pd-x-carro"],
    credito: "Imagens: reprodução · Metrópoles, câmeras de segurança e redes sociais",
    pos: { "pd-x-camera": "62% 40%", "pd-x-padre-sorri": "50% 20%", "pd-padre-es": "50% 25%" },
  },
  {
    id: "Lomo-Mercia",
    manchete: "🚨 2010: a advogada Mércia Nakashima desaparece em SP; o carro dela é achado dentro de uma represa e o ex-namorado é condenado",
    fotos: ["lm-me-q3", "lm-me-q6", "lm-me-q2", "lm-me-q7", "lm-me-q5", "lm-me-q1", "lm-me-q4", "lm-me-q6"],
    largas: ["lm-me-w1", "lm-me-w2", "lm-me-w1"],
    credito: "Imagens: reprodução · TV e imprensa de SP",
    pos: { "lm-me-q6": "30% 40%", "lm-me-q1": "45% 60%" },
  },
  {
    id: "Lomo-Eliza",
    manchete: "🚨 2010: Eliza Samudio desaparece depois de pedir na Justiça o reconhecimento do filho; o corp0 dela nunca foi encontrado",
    fotos: ["lm-el-q1", "lm-el-q5", "lm-el-q3", "lm-el-q7", "lm-el-q2", "lm-el-q4"],
    largas: ["lm-el-w1", "lm-el-w2", "lm-el-w1"],
    credito: "Imagens: reprodução · TV e imprensa",
    pos: { "lm-el-q5": "62% 30%" },
  },
  {
    id: "Lomo-DomBruno",
    manchete: "🚨 2022: o jornalista Dom Phillips e o indigenista Bruno Pereira desaparecem na Amazônia; 10 dias depois, um pescador confessa o cr1me",
    fotos: ["lm-db-q1", "lm-db-q2", "lm-db-q5", "lm-db-q4", "lm-db-q3", "lm-db-q6", "lm-db-q7", "lm-db-q1"],
    largas: ["lm-db-w4", "lm-db-w1", "lm-db-w4"],
    credito: "Imagens: reprodução · TV e imprensa",
  },
  {
    id: "Lomo-Acioli",
    manchete: "🚨 2011: a juíza Patrícia Acioli, que mandava prender policiais, é executada na porta de casa; quem atirou eram policiais militares",
    fotos: ["lm-pa-q4", "lm-pa-q1", "lm-pa-q2", "lm-pa-q3"],
    largas: ["lm-pa-w1", "lm-pa-w3", "lm-pa-w2"],
    credito: "Imagens: reprodução · TV e imprensa do RJ",
    pos: { "lm-pa-q1": "15% 50%" },
  },
];
