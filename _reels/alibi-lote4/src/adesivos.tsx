import React from "react";
import { AbsoluteFill } from "remotion";
import { C, COURIER, SERIF } from "./kit";

// ÁLIBI · ADESIVOS (28/11/2026): selos com fundo branco/papel, iguais à identidade do site do jogo,
// em PNG transparente para colar nos vídeos (CapCut → Sobrepor). Borda branca "recortada" + sombra = cara de adesivo.
const Logo: React.FC<{ size: number; cor?: string }> = ({ size, cor = C.osso }) => (
  <span style={{ position: "relative", display: "inline-block", fontFamily: SERIF, fontWeight: 900, fontSize: size, letterSpacing: "0.14em", color: cor, padding: `0 ${size * 0.16}px`, lineHeight: 1 }}>
    <span style={{ position: "absolute", left: -size * 0.06, right: -size * 0.06, top: "42%", bottom: "4%", background: C.lacre, transform: "skewX(-12deg) rotate(-1.5deg)", borderRadius: size * 0.06 }} />
    <span style={{ position: "relative" }}>ÁLIBI</span>
  </span>
);
const SOMBRA = "drop-shadow(0 10px 18px rgba(0,0,0,0.45))";

// 1 · Selo branco arredondado (o mais simples, combina com tudo)
export const Adesivo1: React.FC = () => <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
  <div style={{ filter: SOMBRA, transform: "rotate(-3deg)" }}>
    <div style={{ background: "#FFFFFF", borderRadius: 60, padding: 14 }}>
      <div style={{ background: "#F4F1EA", borderRadius: 48, padding: "34px 64px 30px", display: "flex", alignItems: "center", gap: 28 }}>
        <Logo size={120} cor={C.tinta} />
      </div>
    </div>
  </div>
</AbsoluteFill>;

// 2 · Etiqueta de arquivo (papel + fita dourada + “ARQUIVO”, igual ao topo do site)
export const Adesivo2: React.FC = () => <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
  <div style={{ position: "relative", filter: SOMBRA, transform: "rotate(-4deg)" }}>
    <div style={{ background: "#FFFFFF", padding: 12, borderRadius: 10 }}>
      <div style={{ background: C.papel, padding: "40px 60px 34px", borderRadius: 4, textAlign: "center" }}>
        <Logo size={116} cor={C.tinta} />
        <div style={{ marginTop: 18, fontFamily: COURIER, fontWeight: 700, fontSize: 34, letterSpacing: "0.5em", color: C.tinta, paddingLeft: "0.5em" }}>ARQUIVO</div>
      </div>
    </div>
    <div style={{ position: "absolute", left: -34, top: -18, width: 170, height: 50, background: "rgba(201,162,39,0.85)", transform: "rotate(-28deg)" }} />
    <div style={{ position: "absolute", right: -34, bottom: -14, width: 170, height: 50, background: "rgba(201,162,39,0.85)", transform: "rotate(-28deg)" }} />
  </div>
</AbsoluteFill>;

// 3 · Carimbo redondo (papel branco, aro vermelho, texto em volta)
export const Adesivo3: React.FC = () => {
  const R = 250, txt = "TODA HISTÓRIA TEM UM ÁLIBI • CASOS REAIS • ";
  return <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
    <div style={{ filter: SOMBRA, transform: "rotate(-8deg)" }}>
      <div style={{ width: R * 2 + 28, height: R * 2 + 28, borderRadius: "50%", background: "#FFFFFF", display: "grid", placeItems: "center" }}>
        <div style={{ position: "relative", width: R * 2, height: R * 2, borderRadius: "50%", background: "#F4F1EA", border: `10px solid ${C.lacre}`, boxSizing: "border-box", display: "grid", placeItems: "center" }}>
          <svg width={R * 2} height={R * 2} style={{ position: "absolute", inset: -10 }} viewBox={`0 0 ${R * 2} ${R * 2}`}>
            <defs><path id="aro" d={`M ${R} ${R} m -${R - 62} 0 a ${R - 62} ${R - 62} 0 1 1 ${2 * (R - 62)} 0 a ${R - 62} ${R - 62} 0 1 1 -${2 * (R - 62)} 0`} /></defs>
            <text fontFamily={COURIER} fontWeight={700} fontSize={36} letterSpacing="5" fill={C.tinta}><textPath href="#aro">{txt}</textPath></text>
          </svg>
          <Logo size={70} cor={C.tinta} />
        </div>
      </div>
    </div>
  </AbsoluteFill>;
};
