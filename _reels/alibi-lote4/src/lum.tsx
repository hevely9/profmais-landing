import React from "react";
import { AbsoluteFill, Composition, Img, interpolate, registerRoot, staticFile, useCurrentFrame, Easing, continueRender, delayRender } from "remotion";

const h = delayRender("fontes");
Promise.all([
  new FontFace("PF", `url(${staticFile("lum/playfair-display-latin-400-normal.woff2")})`, { weight: "400" }).load(),
  new FontFace("PF", `url(${staticFile("lum/playfair-display-latin-500-normal.woff2")})`, { weight: "500" }).load(),
]).then((fs) => { fs.forEach((f) => document.fonts.add(f)); continueRender(h); });

const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

// foto com zoom lento + leve balanço de "câmera na mão"
const Foto: React.FC<{ src: string; from: number; dur: number; z0: number; z1: number; ox?: number; oy?: number; brilho?: number }> = ({ src, from, dur, z0, z1, ox = 50, oy = 50, brilho = 1 }) => {
  const f = useCurrentFrame() - from;
  const z = interpolate(f, [0, dur], [z0, z1], { ...cl, easing: Easing.inOut(Easing.sin) });
  const dx = Math.sin(f / 19) * 5 + Math.sin(f / 7.3) * 1.2;
  const dy = Math.cos(f / 23) * 6 + Math.cos(f / 8.1) * 1.2;
  return (
    <Img src={staticFile(src)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", transformOrigin: `${ox}% ${oy}%`, transform: `translate(${dx}px,${dy}px) scale(${z})`, filter: `brightness(${brilho})` }} />
  );
};

const Brilho: React.FC<{ x: number; y: number; r: number; a: number }> = ({ x, y, r, a }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity: a, mixBlendMode: "screen",
    background: "radial-gradient(circle, rgba(255,214,140,0.95) 0%, rgba(255,180,90,0.45) 30%, rgba(255,150,60,0) 70%)" }} />
);

const Lum: React.FC = () => {
  const f = useCurrentFrame();
  // cena 2: luz apaga→acende (clique no frame 100)
  const on = interpolate(f, [100, 106], [0, 1], cl);
  const flare = interpolate(f, [100, 104, 130], [0, 1, 0.35], cl);
  // virada da capa 168→196
  const ang = interpolate(f, [168, 198], [0, -100], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const sombra = interpolate(f, [168, 198], [0.55, 0], cl);
  const txtA = interpolate(f, [4, 14], [0, 1], cl);
  const resp = 0.85 + 0.15 * Math.sin(f / 9);
  return (
    <AbsoluteFill style={{ background: "#120a05" }}>
      {f < 76 && <AbsoluteFill><Foto src="lum/l1.png" from={0} dur={76} z0={1.12} z1={1.0} oy={55} /></AbsoluteFill>}
      {f >= 270 && <AbsoluteFill><Foto src="lum/l4.png" from={270} dur={66} z0={1.0} z1={1.09} ox={45} oy={35} />
        <Brilho x={390} y={420} r={300} a={0.35 * resp} /></AbsoluteFill>}
      {f >= 166 && f < 272 && (
        <AbsoluteFill style={{ opacity: interpolate(f, [262, 272], [1, 0], cl) }}>
          <Foto src="lum/l3.png" from={166} dur={106} z0={1.04} z1={1.13} ox={45} oy={45} />
          <Brilho x={360} y={430} r={330} a={0.3 * resp} />
          <AbsoluteFill style={{ background: `rgba(0,0,0,${sombra})` }} />
        </AbsoluteFill>
      )}
      {f >= 70 && f < 200 && (
        <AbsoluteFill style={{ perspective: 2200, opacity: interpolate(f, [70, 78], [0, 1], cl) }}>
          <AbsoluteFill style={{ transformOrigin: "0% 50%", transform: `rotateY(${ang}deg)`, backfaceVisibility: "hidden" }}>
            <Foto src="lum/l2.png" from={70} dur={130} z0={1.0} z1={1.07} oy={30} brilho={0.42 + 0.58 * on} />
            <Brilho x={650} y={330} r={420} a={flare * 0.8} />
            <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(0,0,0,0) 40%, rgba(0,0,0,${-ang / 180}) 100%)` }} />
          </AbsoluteFill>
        </AbsoluteFill>
      )}
      {/* clarão do corte */}
      <AbsoluteFill style={{ background: "#ffe2b0", opacity: interpolate(f, [100, 102, 110], [0, 0.18, 0], cl) }} />
      <AbsoluteFill style={{ background: "#000", opacity: interpolate(f, [0, 4, 324, 336], [0.6, 0, 0, 1], cl) }} />
      {/* legenda no estilo da referência */}
      <div style={{ position: "absolute", top: 1290, left: 140, right: 140, padding: "18px 0 14px", borderRadius: 40, background: "radial-gradient(ellipse at center, rgba(20,10,4,0.42) 0%, rgba(20,10,4,0) 72%)", textAlign: "center", opacity: txtA, color: "#fff", fontFamily: "PF", fontWeight: 500, fontSize: 52, lineHeight: 1.08, letterSpacing: -0.5, textShadow: "0 2px 12px rgba(0,0,0,0.7), 0 0 3px rgba(0,0,0,0.5)" }}>
        a luminária de livro<br />perfeita pra quem ama ler<br />
        <span style={{ fontFamily: "Noto Color Emoji", fontSize: 36 }}>💡📖</span>
      </div>
    </AbsoluteFill>
  );
};

const Root: React.FC = () => <Composition id="Lum" component={Lum} width={1080} height={1920} fps={30} durationInFrames={336} />;
registerRoot(Root);
