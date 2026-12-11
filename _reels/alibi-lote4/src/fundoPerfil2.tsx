import React from "react";
import { AbsoluteFill } from "remotion";
import { C, ELITE, MONT, SERIF } from "./kit";

// ÁLIBI · PANO DE FUNDO v2 (29/11/2026). Pelo print do usuário, o TikTok mostra o fundo como uma faixa LARGA no topo
// (repetiu a imagem vertical 2× lado a lado) e esmaece para branco embaixo. Então: imagem horizontal 1920×1080,
// com o que importa nos 45% de cima. O nome "ÁLIBI" (texto preto do app) cai à esquerda; a foto do perfil, à direita.
const W = 1920, H = 1080;

const Fita: React.FC<{ y: number; rot: number; cor?: string; txt: string; esc?: boolean }> = ({ y, rot, cor = "#F2C230", txt, esc }) => (
  <div style={{ position: "absolute", left: -300, right: -300, top: y, height: 78, background: cor, transform: `rotate(${rot}deg)`, boxShadow: "0 14px 30px rgba(0,0,0,0.65)", overflow: "hidden", display: "flex", alignItems: "center" }}>
    <div style={{ whiteSpace: "nowrap", fontFamily: MONT, fontWeight: 800, fontSize: 40, letterSpacing: "0.14em", color: esc ? C.osso : "#111" }}>{Array.from({ length: 10 }, () => txt).join("   ●   ")}</div>
  </div>
);
const Marcador: React.FC<{ x: number; y: number; n: number; s?: number }> = ({ x, y, n, s = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, borderLeft: `${42 * s}px solid transparent`, borderRight: `${42 * s}px solid transparent`, borderBottom: `${74 * s}px solid #F2C230`, filter: "drop-shadow(0 10px 10px rgba(0,0,0,0.7))" }}>
    <div style={{ position: "absolute", left: -14 * s, top: 26 * s, width: 28 * s, textAlign: "center", fontFamily: MONT, fontWeight: 800, fontSize: 36 * s, color: "#111" }}>{n}</div>
  </div>
);
const Chuva: React.FC = () => (
  <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: 0.22 }}>
    {Array.from({ length: 160 }, (_, i) => { const x = (i * 97) % W, y = (i * 53) % H, l = 30 + (i % 5) * 12;
      return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + l} stroke="#CFE3FF" strokeWidth={1.6} />; })}
  </svg>
);

// A · CENA DO CRIME: asfalto molhado, poste, fitas, marcadores numerados e pegadas
export const FundoCena: React.FC = () => (
  <AbsoluteFill style={{ background: "#07080A", overflow: "hidden" }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 900px 520px at 78% 18%, rgba(255,214,140,0.32) 0%, rgba(255,214,140,0.08) 45%, rgba(0,0,0,0) 70%), linear-gradient(180deg, #141820 0%, #0B0D11 55%, #050607 100%)" }} />
    {/* reflexos no chão molhado */}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 260px 600px at 79% 70%, rgba(255,210,130,0.16), rgba(0,0,0,0) 70%), radial-gradient(ellipse 200px 500px at 30% 75%, rgba(179,18,28,0.18), rgba(0,0,0,0) 70%)" }} />
    {/* poste */}
    <div style={{ position: "absolute", left: 1500, top: -40, width: 18, height: 760, background: "linear-gradient(90deg, #111, #2A2A2A, #111)" }} />
    <div style={{ position: "absolute", left: 1440, top: 120, width: 140, height: 40, borderRadius: "70px 70px 10px 10px", background: "#1A1A1A" }} />
    <div style={{ position: "absolute", left: 1462, top: 156, width: 96, height: 16, borderRadius: 8, background: "#FFE3A8", boxShadow: "0 0 60px 30px rgba(255,214,140,0.55)" }} />
    {/* silhueta do detetive (eco da foto do perfil) */}
    <div style={{ position: "absolute", left: 1330, top: 420, width: 110, height: 330 }}>
      <div style={{ position: "absolute", left: 22, top: 0, width: 66, height: 24, borderRadius: "40px 40px 4px 4px", background: "#000" }} />
      <div style={{ position: "absolute", left: 0, top: 20, width: 110, height: 10, borderRadius: 6, background: "#000" }} />
      <div style={{ position: "absolute", left: 34, top: 28, width: 42, height: 44, borderRadius: "40%", background: "#000" }} />
      <div style={{ position: "absolute", left: 10, top: 68, width: 90, height: 262, background: "#000", clipPath: "polygon(25% 0, 75% 0, 100% 100%, 0 100%)" }} />
    </div>
    <Chuva />
    {/* fitas */}
    <Fita y={40} rot={-6} txt="NÃO ULTRAPASSE · ÁLIBI" />
    <Fita y={250} rot={4} txt="CENA DO CRIME · INVESTIGAÇÃO" cor={C.lacre} esc />
    {/* marcadores de prova e pegadas */}
    <Marcador x={260} y={520} n={1} />
    <Marcador x={620} y={600} n={2} s={0.85} />
    <Marcador x={980} y={500} n={3} s={0.75} />
    {[[380, 640], [450, 600], [520, 650], [590, 610], [660, 660], [730, 620]].map(([x, y], i) => (
      <div key={i} style={{ position: "absolute", left: x, top: y, width: 26, height: 52, borderRadius: "50% 50% 45% 45%", background: "rgba(236,231,220,0.12)", transform: `rotate(${i % 2 ? 12 : -8}deg)` }} />
    ))}
    {/* etiqueta de arquivo, à direita do miolo */}
    <div style={{ position: "absolute", left: 980, top: 360, transform: "rotate(-3deg)", background: "#EDE6D3", padding: "10px 22px 8px", boxShadow: "0 12px 26px rgba(0,0,0,0.7)", fontFamily: ELITE, fontSize: 34, color: "#1A1714" }}>CASO Nº ??? — EM ABERTO</div>
    <AbsoluteFill style={{ boxShadow: "inset 0 0 220px rgba(0,0,0,0.85)" }} />
  </AbsoluteFill>
);

// B · LANTERNA NO MURAL: escuro total, um facho de lanterna revelando o suspeito e os fios
export const FundoLanterna: React.FC = () => (
  <AbsoluteFill style={{ background: "#0A0806", overflow: "hidden" }}>
    <AbsoluteFill style={{ background: "#1C1610" }} />
    <AbsoluteFill style={{ opacity: 0.2, backgroundImage: "radial-gradient(#5A4A3A 1px, transparent 1.4px)", backgroundSize: "7px 7px" }} />
    {/* papéis e fotos */}
    {[[120, 60, -6, 300, 380], [520, 140, 4, 280, 340], [1180, 40, -3, 300, 360], [1560, 160, 6, 300, 380], [820, 520, -4, 320, 300]].map(([x, y, r, w, h], i) => (
      <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: h, background: i % 2 ? "#E8E1CF" : "#DDD4BE", transform: `rotate(${r}deg)`, boxShadow: "0 16px 36px rgba(0,0,0,0.7)", padding: 22, boxSizing: "border-box" }}>
        {Array.from({ length: 8 }, (_, k) => <div key={k} style={{ height: 6, margin: "13px 0", width: `${50 + ((k * 29 + i * 11) % 45)}%`, background: "rgba(26,23,20,0.35)", borderRadius: 3 }} />)}
      </div>
    ))}
    {/* foto do suspeito em destaque */}
    <div style={{ position: "absolute", left: 860, top: 90, width: 250, padding: "16px 16px 56px", background: "#F4F1EA", transform: "rotate(3deg)", boxShadow: "0 20px 44px rgba(0,0,0,0.8)" }}>
      <div style={{ height: 250, background: "linear-gradient(180deg, #3A3530, #14110E)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "50%", top: "20%", width: 84, height: 84, marginLeft: -42, borderRadius: "50%", background: "#0A0908" }} />
        <div style={{ position: "absolute", left: "50%", bottom: -40, width: 180, height: 130, marginLeft: -90, borderRadius: "50% 50% 0 0", background: "#0A0908" }} />
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontFamily: SERIF, fontWeight: 900, fontSize: 120, color: "rgba(224,53,63,0.9)" }}>?</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", fontFamily: ELITE, fontSize: 30, color: C.tinta }}>quem mentiu?</div>
    </div>
    {/* fios vermelhos saindo da foto */}
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      {[[270, 120], [660, 200], [1330, 100], [1710, 230], [980, 560]].map(([x, y], i) => <g key={i}>
        <path d={`M985 110 Q${(985 + x) / 2} ${(110 + y) / 2 + 60} ${x} ${y}`} stroke="#C0141E" strokeWidth={4.5} fill="none" />
        <circle cx={x} cy={y} r={11} fill="#C0141E" />
      </g>)}
      <circle cx={985} cy={110} r={13} fill="#E0353F" />
    </svg>
    <div style={{ position: "absolute", left: 1150, top: 470, transform: "rotate(-12deg)", border: `6px solid ${C.verm}`, color: C.verm, fontFamily: ELITE, fontSize: 52, padding: "0 18px", whiteSpace: "nowrap", opacity: 0.9 }}>ÁLIBI NÃO CONFIRMADO</div>
    {/* escuridão + facho da lanterna */}
    <AbsoluteFill style={{ background: "radial-gradient(circle 430px at 985px 230px, rgba(0,0,0,0) 0%, rgba(0,0,0,0.25) 55%, rgba(5,4,3,0.93) 100%)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(circle 430px at 985px 230px, rgba(255,236,190,0.16), rgba(0,0,0,0) 70%)", mixBlendMode: "screen" }} />
  </AbsoluteFill>
);
