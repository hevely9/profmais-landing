import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";

// Legenda fixa no estilo do texto nativo do TikTok: branca, contorno fino escuro, sem fundo, centralizada.
const Legenda: React.FC<{ linhas: string[] }> = ({ linhas }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <OffthreadVideo src={staticFile("vestido.mp4")} />
    <div style={{ position: "absolute", left: 60, width: 900, top: 1060, textAlign: "center", fontFamily: 'TikTokSans, "Noto Color Emoji"', fontWeight: 600, fontSize: 54, lineHeight: 1.2, color: "#fff", textShadow: "-2px 0px 0 rgba(0,0,0,.9), 2px 0px 0 rgba(0,0,0,.9), 0px -2px 0 rgba(0,0,0,.9), 0px 2px 0 rgba(0,0,0,.9), -1.5px -1.5px 0 rgba(0,0,0,.9), 1.5px -1.5px 0 rgba(0,0,0,.9), -1.5px 1.5px 0 rgba(0,0,0,.9), 1.5px 1.5px 0 rgba(0,0,0,.9), 0 2px 6px rgba(0,0,0,.35)" }}>
      {linhas.map((l, i) => <div key={i}>{l}</div>)}
    </div>
  </AbsoluteFill>
);

export const Pov1 = () => <Legenda linhas={["POV: você é a convidada", "que todo mundo vai perguntar", "“de onde é esse vestido?” 👀🩵"]} />;
export const Pov2 = () => <Legenda linhas={["POV: esse vestido custa", "menos que o salto que", "você vai usar com ele 🤭🩵"]} />;
export const Pov3 = () => <Legenda linhas={["POV: você achou o vestido", "que vai te fazer desistir", "de usar preto 🖤 ➜ 🩵"]} />;
export const Pov4 = () => <Legenda linhas={["Gente, esse vestido tá", "simplesmente perfeito…", "olha esse azul 🥹🩵"]} />;
