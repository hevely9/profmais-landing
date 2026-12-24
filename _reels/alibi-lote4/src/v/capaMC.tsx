import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { MONT, SERIF, SOMBRA } from "../kit";
const VERM = "#E0353F";
// Capa 1080x1920 — texto dentro da área segura (x 90–990, y 380–1540), rosto inteiro.
export const CapaMC: React.FC = () => (
  <AbsoluteFill style={{ background: "#0A0A0B" }}>
    <AbsoluteFill><Img src={staticFile("img/mc-maria5.5.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.3)", transform: "scale(1.3)" }} /></AbsoluteFill>
    <Img src={staticFile("img/mc-maria5.5.jpg")} style={{ position: "absolute", left: 0, top: 640, width: 1080, height: 1080, objectFit: "cover", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 14%, #000 85%, transparent 100%)" }} />
    <div style={{ position: "absolute", left: 90, top: 400, fontFamily: SERIF, fontWeight: 900, fontSize: 54, letterSpacing: "0.14em", color: "#ECE7DC" }}>ÁLIBI</div>
    <div style={{ position: "absolute", left: 90, right: 90, top: 480, fontFamily: MONT, fontWeight: 800, fontSize: 120, lineHeight: 1.0, color: "#fff", textShadow: SOMBRA }}>
      ELA FILMOU O PRÓPRIO<br /><span style={{ background: VERM, padding: "0 18px", display: "inline-block", marginTop: 14 }}>ASSASSINO</span>
    </div>
    <div style={{ position: "absolute", left: 90, top: 1440, background: "#fff", color: "#111", fontFamily: MONT, fontWeight: 800, fontSize: 40, padding: "10px 24px" }}>2 DIAS ANTES DO CRIME</div>
  </AbsoluteFill>
);
