import React from "react";
import { AbsoluteFill, Composition, OffthreadVideo, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame, continueRender, delayRender } from "remotion";

const h = delayRender("fontes");
new FontFace("MT", `url(${staticFile("fonts/montserrat-latin-800-normal.woff2")})`, { weight: "800" }).load().then((f) => { document.fonts.add(f); continueRender(h); });

const TOTAL = 835;
// trocas de cor no clipe (já cortado): 37,187,322,458,593,729
const txt: { from: number; to: number; l1: string; l2: string }[] = [
  { from: 0, to: 70, l1: "Chega de quarto escuro", l2: "faz isso aqui 💀" },
  { from: 78, to: 183, l1: "Vermelho", l2: "pra noite a dois 😏" },
  { from: 195, to: 318, l1: "Laranja", l2: "pra vibe de pôr do sol 🌅" },
  { from: 330, to: 454, l1: "Rosa", l2: "pra noite de skincare 🛁" },
  { from: 466, to: 589, l1: "Verde", l2: "pra começar de novo 🌱" },
  { from: 601, to: 725, l1: "Azul", l2: "pra noite de jogo 🎮" },
  { from: 737, to: TOTAL, l1: "Depois me agradece 😭", l2: "tá no carrinho laranja 🛒" },
];

const Texto: React.FC<{ l1: string; l2: string; dur: number; last: boolean }> = ({ l1, l2, dur, last }) => {
  const f = useCurrentFrame();
  const a = last ? interpolate(f, [0, 6], [0, 1], { extrapolateRight: "clamp" })
    : interpolate(f, [0, 6, dur - 5, dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s = interpolate(f, [0, 6], [0.94, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 300, left: 90, right: 90, textAlign: "center", opacity: a, transform: `scale(${s})`, color: "#fff",
      fontFamily: "MT, 'Noto Color Emoji'", fontWeight: 800, fontSize: 58, lineHeight: 1.2, textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}>
      {l1}<br />{l2}
    </div>
  );
};

const Torre30: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <OffthreadVideo src={staticFile("lum/torre30.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    {txt.map((t, i) => (
      <Sequence key={i} from={t.from} durationInFrames={t.to - t.from}>
        <Texto l1={t.l1} l2={t.l2} dur={t.to - t.from} last={i === txt.length - 1} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

registerRoot(() => <Composition id="Torre30" component={Torre30} width={1080} height={1920} fps={30} durationInFrames={TOTAL} />);
