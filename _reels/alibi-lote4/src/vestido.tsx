import React from "react";
import { AbsoluteFill, Composition, OffthreadVideo, interpolate, registerRoot, staticFile, useCurrentFrame, continueRender, delayRender } from "remotion";

// Legenda "femininazinha" no estilo da concha: script + sans, brilhinhos piscando.
const h = delayRender("fontes");
Promise.all([
  new FontFace("DS", `url(${staticFile("lum/dancing-script-latin-500-normal.woff2")})`, { weight: "500" }).load(),
  new FontFace("IN", `url(${staticFile("fonts/inter-latin-600-normal.woff2")})`, { weight: "600" }).load(),
]).then((fs) => { fs.forEach((f) => document.fonts.add(f)); continueRender(h); });

const COR = "#FFF1F4";
const sombra = "0 2px 10px rgba(90,10,30,0.75), 0 0 2px rgba(60,0,20,0.6)";
const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

// brilho de 4 pontas
const Brilho: React.FC<{ x: number; y: number; s: number; d: number }> = ({ x, y, s, d }) => {
  const f = useCurrentFrame();
  const k = 0.7 + 0.3 * Math.abs(Math.sin((f + d) / 8));
  const a = interpolate(f, [d % 12, (d % 12) + 8], [0, 1], cl);
  return (
    <svg viewBox="-50 -50 100 100" style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, opacity: a, transform: `scale(${k}) rotate(${Math.sin((f + d) / 18) * 12}deg)`, filter: "drop-shadow(0 1px 5px rgba(90,10,30,0.6))" }}>
      <path fill={COR} d="M0,-48 C5,-12 12,-5 48,0 C12,5 5,12 0,48 C-5,12 -12,5 -48,0 C-12,-5 -5,-12 0,-48 Z" />
    </svg>
  );
};

type Linha = { t: string; tipo: "script" | "sans"; size: number };
type P = { linhas: Linha[]; brilhos: [number, number, number][]; top: number };

const Vestido: React.FC<P> = ({ linhas, brilhos, top }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 8], [0, 1], cl);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <OffthreadVideo src={staticFile("lum/vestido.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <AbsoluteFill style={{ opacity: a }}>
        <div style={{ position: "absolute", top, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
          {linhas.map((l, i) => (
            <div key={i} style={{ color: COR, textShadow: sombra, lineHeight: l.tipo === "script" ? 0.95 : 1.1, fontFamily: l.tipo === "script" ? "DS" : "IN", fontWeight: l.tipo === "script" ? 500 : 600, fontSize: l.size, marginTop: l.tipo === "script" ? -6 : 0, letterSpacing: l.tipo === "sans" ? 1 : 0 }}>{l.t}</div>
          ))}
        </div>
        {brilhos.map(([x, y, s], i) => <Brilho key={i} x={x} y={y} s={s} d={i * 9} />)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const B: [number, number, number][] = [[250, 390, 56], [830, 430, 64], [300, 590, 42], [790, 600, 48]];
const Root: React.FC = () => (
  <Composition id="Vestido" component={Vestido} width={1080} height={1920} fps={24} durationInFrames={240}
    defaultProps={{ top: 360, brilhos: B, linhas: [{ t: "o vestido", tipo: "sans", size: 50 }, { t: "perfeito", tipo: "script", size: 140 }, { t: "existe...", tipo: "sans", size: 50 }] }} />
);
registerRoot(Root);
