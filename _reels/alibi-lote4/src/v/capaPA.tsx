import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { MONT, SERIF, SOMBRA } from "../kit";
const VERM = "#E0353F";
// Capa 1080x1920 — texto dentro da área segura (x 90–990, y 380–1540), rosto inteiro, tocador de áudio como elemento de curiosidade.
export const CapaPA: React.FC = () => (
  <AbsoluteFill style={{ background: "#0A0A0B" }}>
    <AbsoluteFill><Img src={staticFile("img/pa-selfie.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.3)", transform: "scale(1.3)" }} /></AbsoluteFill>
    <Img src={staticFile("img/pa-selfie.jpg")} style={{ position: "absolute", left: 0, top: 720, width: 1080, height: 940, objectFit: "cover", objectPosition: "45% 30%", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 14%, #000 85%, transparent 100%)" }} />
    <div style={{ position: "absolute", left: 90, top: 400, fontFamily: SERIF, fontWeight: 900, fontSize: 54, letterSpacing: "0.14em", color: "#ECE7DC" }}>ÁLIBI</div>
    <div style={{ position: "absolute", left: 90, right: 90, top: 480, fontFamily: MONT, fontWeight: 800, fontSize: 112, lineHeight: 1.0, color: "#fff", textShadow: SOMBRA }}>
      O ÁUDIO QUE<br />ELA NÃO<br /><span style={{ background: VERM, padding: "0 18px", display: "inline-block", marginTop: 14 }}>TERMINOU</span>
    </div>
    <div style={{ position: "absolute", left: 90, top: 1440, display: "flex", alignItems: "center", gap: 16, background: "#005C4B", borderRadius: 40, padding: "14px 28px" }}>
      <span style={{ fontFamily: MONT, fontWeight: 800, fontSize: 40, color: "#fff" }}>▶ 0:13</span>
      <span style={{ fontFamily: MONT, fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,0.85)" }}>ÁUDIO REAL</span>
    </div>
  </AbsoluteFill>
);
