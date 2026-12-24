import React from "react";
import { AbsoluteFill, Composition, OffthreadVideo, interpolate, registerRoot, staticFile, useCurrentFrame, continueRender, delayRender } from "remotion";

const h = delayRender("fontes");
new FontFace("IN", `url(${staticFile("fonts/inter-latin-800-normal.woff2")})`, { weight: "800" }).load().then((f) => { document.fonts.add(f); continueRender(h); });

type P = { src: string; texto: string };
const G: React.FC<P> = ({ src, texto }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 5], [0, 1], { extrapolateRight: "clamp" });
  const s = interpolate(f, [0, 6], [0.92, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <OffthreadVideo src={staticFile(src)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", top: 300, left: 110, right: 110, textAlign: "center", opacity: a, transform: `scale(${s})` }}>
        <span style={{ fontFamily: "IN, 'Noto Color Emoji'", fontWeight: 800, fontSize: 60, lineHeight: 1.22, color: "#fff",
          WebkitTextStroke: "2px rgba(0,0,0,0.85)", paintOrder: "stroke fill", textShadow: "0 3px 10px rgba(0,0,0,0.55)" }}>{texto}</span>
      </div>
    </AbsoluteFill>
  );
};
const T1 = "Logo no dia que eu tô liso, resolveram quase dar essa garrafa de graça 🥲";
const T2 = "Eu jurando que ia economizar esse mês e aparece essa garrafa por esse preço";
const v: Record<string, [string, string, number, number]> = {
  "Garrafa-IA-1": ["lum/garrafa-ia.mp4", T1, 24, 240], "Garrafa-IA-2": ["lum/garrafa-ia.mp4", T2, 24, 240],
  "Garrafa-Real-1": ["lum/garrafa-real.mp4", T1, 30, 317], "Garrafa-Real-2": ["lum/garrafa-real.mp4", T2, 30, 317],
};
const Root: React.FC = () => <>{Object.entries(v).map(([id, [src, texto, fps, d]]) => <Composition key={id} id={id} component={G} defaultProps={{ src, texto }} width={1080} height={1920} fps={fps} durationInFrames={d} />)}</>;
registerRoot(Root);
