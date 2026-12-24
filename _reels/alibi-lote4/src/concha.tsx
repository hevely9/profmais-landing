import React from "react";
import { AbsoluteFill, Composition, OffthreadVideo, interpolate, registerRoot, staticFile, useCurrentFrame, continueRender, delayRender } from "remotion";

const h = delayRender("fontes");
Promise.all([
  new FontFace("DS", `url(${staticFile("lum/dancing-script-latin-500-normal.woff2")})`, { weight: "500" }).load(),
  new FontFace("IN", `url(${staticFile("fonts/inter-latin-600-normal.woff2")})`, { weight: "600" }).load(),
]).then((fs) => { fs.forEach((f) => document.fonts.add(f)); continueRender(h); });

const COR = "#FFF4C2";
const sombra = "0 1px 6px rgba(110,60,30,0.55)";
const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const Estrela: React.FC<{ x: number; y: number; s: number; d: number }> = ({ x, y, s, d }) => {
  const f = useCurrentFrame();
  const k = 0.82 + 0.18 * Math.sin((f + d) / 7);
  const a = interpolate(f, [d % 12, (d % 12) + 8], [0, 1], cl);
  return (
    <svg viewBox="-50 -50 100 100" style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, opacity: a, transform: `scale(${k}) rotate(${Math.sin((f + d) / 20) * 8}deg)`, filter: "drop-shadow(0 1px 4px rgba(120,70,40,0.35))" }}>
      <polygon fill={COR} points="0,-48 11,-15 46,-15 18,6 28,40 0,19 -28,40 -18,6 -46,-15 -11,-15" />
    </svg>
  );
};

type Linha = { t: string; tipo: "script" | "sans"; size: number };
type P = { linhas: Linha[]; estrelas: [number, number, number][] };

const Concha: React.FC<P> = ({ linhas, estrelas }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 8], [0, 1], cl);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <OffthreadVideo src={staticFile("lum/concha.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <AbsoluteFill style={{ opacity: a }}>
        <div style={{ position: "absolute", top: 820, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
          {linhas.map((l, i) => (
            <div key={i} style={{ color: COR, textShadow: sombra, lineHeight: l.tipo === "script" ? 0.95 : 1.1, fontFamily: l.tipo === "script" ? "DS" : "IN", fontWeight: l.tipo === "script" ? 500 : 600, fontSize: l.size, marginTop: l.tipo === "script" ? -8 : 0, letterSpacing: l.tipo === "sans" ? 0.5 : 0 }}>{l.t}</div>
          ))}
        </div>
        {estrelas.map(([x, y, s], i) => <Estrela key={i} x={x} y={y} s={s} d={i * 9} />)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const E1: [number, number, number][] = [[350, 800, 70], [445, 790, 46], [300, 930, 50], [720, 1030, 66]];
const E2: [number, number, number][] = [[300, 840, 54], [780, 860, 60], [290, 1030, 46], [760, 1060, 62]];
const op: Record<string, P> = {
  "Concha-1": { linhas: [{ t: "luminária", tipo: "script", size: 120 }, { t: "de concha", tipo: "script", size: 120 }], estrelas: E1 },
  "Concha-2": { linhas: [{ t: "pov:", tipo: "sans", size: 46 }, { t: "seu quarto", tipo: "script", size: 112 }, { t: "virou pinterest", tipo: "sans", size: 50 }], estrelas: E2 },
  "Concha-3": { linhas: [{ t: "pov: você achou a", tipo: "sans", size: 46 }, { t: "luminária", tipo: "script", size: 124 }, { t: "mais linda do tiktok", tipo: "sans", size: 46 }], estrelas: E2 },
};

const Root: React.FC = () => (
  <>
    {Object.entries(op).map(([id, p]) => (
      <Composition key={id} id={id} component={Concha} defaultProps={p} width={1080} height={1920} fps={24} durationInFrames={240} />
    ))}
  </>
);
registerRoot(Root);
