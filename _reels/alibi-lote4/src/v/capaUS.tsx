import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { MONT, SERIF, SANS } from "../kit";
import { VERM } from "./tele";
// capas do formato telejornal: palavra grande em faixa vermelha + linha de baixo; texto no miolo 3:4
export const CapaUS: React.FC<{ img: string; pos?: string; topo: string; linha: string; h?: number }> = ({ img, pos = "50% 30%", topo, linha, h = 1920 }) => {
  const m = h === 1920 ? 0 : -240;
  return <AbsoluteFill style={{ background: "#000" }}>
    <Img src={staticFile(`img/${img}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: h, objectFit: "cover", objectPosition: pos, filter: "grayscale(0.85) contrast(1.15) brightness(0.62)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.92) 85%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 960 + m, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 52, letterSpacing: "0.12em", color: "#fff" }}>ÁLIBI</div>
      <div style={{ background: VERM, color: "#fff", fontFamily: MONT, fontWeight: 800, fontSize: 28, letterSpacing: "0.12em", padding: "8px 14px" }}>CASO REAL</div>
    </div>
    <div style={{ position: "absolute", left: 90, right: 90, top: 1060 + m, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: VERM, padding: "6px 30px", fontFamily: MONT, fontWeight: 800, fontSize: 132, lineHeight: 1.05, color: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,0.7)" }}>{topo}</div>
      <div style={{ marginTop: 34, fontFamily: MONT, fontWeight: 800, fontSize: 54, lineHeight: 1.15, color: "#fff", textShadow: "0 4px 20px #000" }}>{linha}</div>
    </div>
  </AbsoluteFill>;
};
