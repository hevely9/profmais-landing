import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { SANS } from "../kit";

// Story "distraído" sem som: tela real do jogo (recado da delegada), uma mensagem e uma barra "em breve…".
export const ST_FPS = 30;
export const ST_TOTAL = 8 * ST_FPS;
const s = (x: number) => Math.round(x * ST_FPS);

const Barra: React.FC<{ t: number }> = ({ t }) => {
  const p = interpolate(t, [1.6, 3.2, 4.4, 6.8, 8], [0.04, 0.46, 0.58, 0.87, 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
  const k = interpolate(t, [1.3, 1.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pts = ".".repeat(1 + (Math.floor(t * 2.5) % 3));
  return <div style={{ position: "absolute", left: 160, width: 700, top: 1420, padding: "22px 30px 16px", borderRadius: 26, background: "rgba(0,0,0,0.55)", opacity: k }}>
    <div style={{ height: 26, borderRadius: 13, background: "rgba(255,255,255,0.28)", overflow: "hidden" }}>
      <div style={{ width: `${p * 100}%`, height: "100%", borderRadius: 13, background: "#fff" }} />
    </div>
    <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", fontFamily: SANS, fontWeight: 700, fontSize: 36, color: "#fff", textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>
      <span>em breve{pts}</span><span>{Math.round(p * 100)}%</span>
    </div>
  </div>;
};

export const StoryTela: React.FC = () => {
  const t = useCurrentFrame() / ST_FPS;
  const km = interpolate(t, [0.4, 0.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* só a parte do recado da delegada (0–2,8 s do vídeo real), em câmera lenta suave */}
      <OffthreadVideo src={staticFile("ads/tela.mp4")} playbackRate={0.35} muted style={{ width: 1080, height: 1920 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, display: "flex", justifyContent: "center", opacity: km }}>
        <span style={{ background: "#fff", color: "#111", fontFamily: SANS, fontWeight: 700, fontSize: 44, padding: "12px 26px", borderRadius: 14, transform: "rotate(-2deg)" }}>esse jogo de caso criminal é um negócio…</span>
      </div>
      <Barra t={t} />
    </AbsoluteFill>
  );
};
