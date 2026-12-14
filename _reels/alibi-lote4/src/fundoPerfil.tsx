import React from "react";
import { AbsoluteFill } from "remotion";
import { C, COURIER, ELITE, MONT, SERIF } from "./kit";

// ÁLIBI · PANO DE FUNDO DO PERFIL DO TIKTOK (29/11/2026).
// O TikTok mostra a imagem atrás da foto e do nome (topo do perfil). Por isso o miolo (x 300–780, y 260–820) fica
// limpo e escuro, e os elementos (mural de investigação) ficam nas laterais. 1080×1920; o app recorta o que precisar.
const Papel: React.FC<{ x: number; y: number; w: number; h: number; rot: number; linhas?: number; titulo?: string; cor?: string }> = ({ x, y, w, h, rot, linhas = 7, titulo, cor = "#E8E1CF" }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: cor, transform: `rotate(${rot}deg)`, boxShadow: "0 18px 40px rgba(0,0,0,0.7)", padding: "22px 20px", boxSizing: "border-box" }}>
    {titulo && <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 22, letterSpacing: "0.12em", color: C.tinta, marginBottom: 14 }}>{titulo}</div>}
    {Array.from({ length: linhas }, (_, i) => <div key={i} style={{ height: 6, margin: "12px 0", width: `${55 + ((i * 37) % 40)}%`, background: "rgba(26,23,20,0.35)", borderRadius: 3 }} />)}
  </div>
);
const Polaroid: React.FC<{ x: number; y: number; rot: number; leg: string; s?: number }> = ({ x, y, rot, leg, s = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 220 * s, padding: `${14 * s}px ${14 * s}px ${48 * s}px`, background: "#F4F1EA", transform: `rotate(${rot}deg)`, boxShadow: "0 18px 40px rgba(0,0,0,0.75)" }}>
    <div style={{ width: "100%", height: 200 * s, background: "linear-gradient(180deg, #3A3530, #1A1714)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: "50%", top: "22%", width: 70 * s, height: 70 * s, marginLeft: -35 * s, borderRadius: "50%", background: "#0D0C0B" }} />
      <div style={{ position: "absolute", left: "50%", bottom: -30 * s, width: 150 * s, height: 110 * s, marginLeft: -75 * s, borderRadius: "50% 50% 0 0", background: "#0D0C0B" }} />
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontFamily: SERIF, fontWeight: 900, fontSize: 90 * s, color: "rgba(224,53,63,0.85)" }}>?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 12 * s, textAlign: "center", fontFamily: ELITE, fontSize: 24 * s, color: C.tinta }}>{leg}</div>
  </div>
);
const Pino: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <div style={{ position: "absolute", left: x - 11, top: y - 11, width: 22, height: 22, borderRadius: "50%", background: `radial-gradient(circle at 35% 35%, #FF6B73, ${C.lacre} 60%, #5A0A0F)`, boxShadow: "0 4px 8px rgba(0,0,0,0.6)" }} />
);
const PINOS: [number, number][] = [[140, 268], [118, 716], [150, 1095], [935, 236], [960, 652], [895, 1088], [540, 1392]];
const Fios: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    {[[0, 1], [1, 2], [3, 4], [4, 5], [2, 6], [5, 6]].map(([a, b], i) => {
      const [x1, y1] = PINOS[a], [x2, y2] = PINOS[b];
      return <path key={i} d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + 40} ${x2} ${y2}`} stroke="#B3121C" strokeWidth={4} fill="none" opacity={0.85} />;
    })}
  </svg>
);
const Carimbo: React.FC<{ x: number; y: number; rot: number; txt: string; size?: number }> = ({ x, y, rot, txt, size = 44 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, border: `5px solid ${C.verm}`, color: C.verm, fontFamily: ELITE, fontSize: size, padding: "2px 16px", opacity: 0.85, letterSpacing: "0.06em", whiteSpace: "nowrap" }}>{txt}</div>
);

export const FundoPerfil: React.FC<{ texto?: boolean }> = ({ texto = true }) => (
  <AbsoluteFill style={{ background: "#120F0C", overflow: "hidden" }}>
    {/* cortiça escura */}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #2B241D 0%, #15110D 55%, #080706 100%)" }} />
    <AbsoluteFill style={{ opacity: 0.18, backgroundImage: "radial-gradient(#5A4A3A 1px, transparent 1.4px)", backgroundSize: "7px 7px" }} />
    {/* esquerda */}
    <Papel x={-40} y={250} w={330} h={420} rot={-7} titulo="DEPOIMENTO Nº 07" />
    <Polaroid x={20} y={700} rot={6} leg="suspeito 1" />
    <Papel x={-20} y={1080} w={320} h={360} rot={4} titulo="LAUDO PERICIAL" linhas={6} cor="#DDD4BE" />
    {/* direita */}
    <Polaroid x={820} y={220} rot={-8} leg="vítima" />
    <Papel x={790} y={640} w={330} h={400} rot={5} titulo="REGISTRO 22:47" />
    <Polaroid x={790} y={1080} rot={-5} leg="suspeito 2" />
    {/* baixo */}
    <Papel x={330} y={1380} w={420} h={300} rot={-2} titulo="LINHA DO TEMPO" linhas={5} />
    <Fios />
    {PINOS.map(([x, y], i) => <Pino key={i} x={x} y={y} />)}
    <Carimbo x={20} y={570} rot={-14} txt="CONFIDENCIAL" size={32} />
    <Carimbo x={770} y={990} rot={10} txt="CASO ABERTO" size={32} />
    {/* fita dourada */}
    <div style={{ position: "absolute", left: 230, top: 236, width: 150, height: 44, background: "rgba(201,162,39,0.8)", transform: "rotate(-30deg)" }} />
    <div style={{ position: "absolute", left: 760, top: 205, width: 150, height: 44, background: "rgba(201,162,39,0.8)", transform: "rotate(24deg)" }} />
    {/* miolo escuro para a foto e o nome do perfil ficarem legíveis */}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 330px 360px at 50% 30%, rgba(8,7,6,0.92) 0%, rgba(8,7,6,0.75) 55%, rgba(8,7,6,0) 100%)" }} />
    {texto && <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center" }}>
        <span style={{ position: "relative", display: "inline-block", fontFamily: SERIF, fontWeight: 900, fontSize: 64, letterSpacing: "0.16em", color: C.osso, padding: "0 12px" }}>
          <span style={{ position: "absolute", left: -6, right: -6, top: "44%", bottom: "6%", background: C.lacre, transform: "skewX(-12deg) rotate(-1.5deg)", borderRadius: 4 }} />
          <span style={{ position: "relative" }}>ÁLIBI</span>
        </span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1000, textAlign: "center", fontFamily: MONT, fontWeight: 800, fontSize: 28, letterSpacing: "0.4em", color: C.fita, textShadow: "0 3px 12px #000", whiteSpace: "nowrap" }}>CASOS REAIS</div>
    </>}
    {/* vinheta */}
    <AbsoluteFill style={{ boxShadow: "inset 0 0 260px rgba(0,0,0,0.9)" }} />
  </AbsoluteFill>
);
