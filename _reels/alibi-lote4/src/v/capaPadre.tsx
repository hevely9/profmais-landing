import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, MONT, SERIF } from "../kit";

// Capa 1080x1920 do vídeo do padre Paulo Régis (texto no miolo seguro).
export const CapaPD: React.FC = () => (
  <AbsoluteFill style={{ background: C.preto }}>
    <Img src={staticFile("img/pd-x-camera.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.3) grayscale(0.4)", transform: "scale(1.2)" }} />
    <div style={{ position: "absolute", left: 60, right: 60, top: 300, textAlign: "center", fontFamily: MONT, fontWeight: 800, fontSize: 112, lineHeight: 1.0, color: C.osso, textShadow: "0 6px 28px rgba(0,0,0,0.95)" }}>
      UMA DAS <span style={{ background: C.lacre, padding: "0 14px" }}>ÚLTIMAS</span><br />IMAGENS
    </div>
    <div style={{ position: "absolute", left: 40, top: 720, width: 1000, height: 540, border: "10px solid #D9D2C0", boxSizing: "border-box", overflow: "hidden", boxShadow: "0 30px 90px rgba(0,0,0,0.9)" }}>
      <Img src={staticFile("img/pd-x-camera.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%", filter: "contrast(1.08)" }} />
      <div style={{ position: "absolute", left: 18, top: 18, padding: "6px 14px", background: C.lacre, color: C.osso, fontFamily: MONT, fontWeight: 800, fontSize: 28 }}>● CÂMERA</div>
    </div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 1350, textAlign: "center", fontFamily: MONT, fontWeight: 800, fontSize: 50, lineHeight: 1.2, color: C.osso, textShadow: "0 4px 18px #000" }}>
      Padre Paulo Régis<br /><span style={{ fontSize: 40, opacity: 0.85 }}>Guarapari (ES)</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1700, textAlign: "center", fontFamily: SERIF, fontWeight: 900, fontSize: 42, letterSpacing: "0.12em", color: C.osso }}>ÁLIBI</div>
  </AbsoluteFill>
);
