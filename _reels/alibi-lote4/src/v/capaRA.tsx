import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { MONT, SERIF, SOMBRA } from "../kit";
const VERM = "#E0353F";
// Capa 1080x1920 — imagem real da câmera (12h28), sem rosto de criança; texto na área segura (x 90–990, y 380–1540).
export const CapaRA: React.FC = () => (
  <AbsoluteFill style={{ background: "#0A0A0B" }}>
    <AbsoluteFill><Img src={staticFile("img/ra-cftv5.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.3)", transform: "scale(1.3)" }} /></AbsoluteFill>
    <Img src={staticFile("img/ra-cftv5.jpg")} style={{ position: "absolute", left: 0, top: 860, width: 1080, height: 866, objectFit: "cover", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 10%, #000 88%, transparent 100%)" }} />
    <div style={{ position: "absolute", left: 90, top: 400, fontFamily: SERIF, fontWeight: 900, fontSize: 54, letterSpacing: "0.14em", color: "#ECE7DC" }}>ÁLIBI</div>
    <div style={{ position: "absolute", left: 90, right: 90, top: 480, fontFamily: MONT, fontWeight: 800, fontSize: 112, lineHeight: 1.0, color: "#fff", textShadow: SOMBRA }}>
      ELA CONFIAVA<br /><span style={{ background: VERM, padding: "0 18px", display: "inline-block", marginTop: 14 }}>NELE</span>
    </div>
    <div style={{ position: "absolute", left: 90, top: 1440, display: "flex", alignItems: "center", gap: 16, background: VERM, padding: "14px 28px" }}>
      <span style={{ fontFamily: MONT, fontWeight: 800, fontSize: 40, color: "#fff" }}>● 12h28</span>
      <span style={{ fontFamily: MONT, fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,0.9)" }}>CÂMERA REAL</span>
    </div>
  </AbsoluteFill>
);
