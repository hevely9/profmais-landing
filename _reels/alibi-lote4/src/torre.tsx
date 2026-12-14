import React from "react";
import { AbsoluteFill, Composition, OffthreadVideo, Sequence, Loop, interpolate, registerRoot, staticFile, useCurrentFrame, continueRender, delayRender } from "remotion";

const h = delayRender("fontes");
new FontFace("MT", `url(${staticFile("fonts/montserrat-latin-800-normal.woff2")})`, { weight: "800" }).load().then((f) => { document.fonts.add(f); continueRender(h); });

const FPS = 30, INTRO = 72, SEG = 90;
// rotação de matiz a partir da base vermelha
const cores: { rot: number; l1: string; l2: string }[] = [
  { rot: 0, l1: "Vermelho", l2: "pra noite a dois 😏" },
  { rot: 30, l1: "Laranja", l2: "pra vibe de pôr do sol 🌅" },
  { rot: -38, l1: "Rosa", l2: "pra noite de skincare 🛁" },
  { rot: 85, l1: "Verde", l2: "pra começar de novo 🌱" },
  { rot: 188, l1: "Azul", l2: "pra noite de jogo 🎮" },
  { rot: -88, l1: "Depois me agradece 😭", l2: "tá no carrinho laranja 🛒" },
];

const Texto: React.FC<{ l1: string; l2: string; dur: number }> = ({ l1, l2, dur }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 5, dur - 6, dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 300, left: 90, right: 90, textAlign: "center", opacity: a, color: "#fff",
      fontFamily: "MT, 'Noto Color Emoji'", fontWeight: 800, fontSize: 58, lineHeight: 1.2, textShadow: "0 2px 12px rgba(0,0,0,0.55)" }}>
      {l1}<br />{l2}
    </div>
  );
};

const Cor: React.FC<{ rot: number }> = ({ rot }) => {
  const f = useCurrentFrame();
  const flash = interpolate(f, [0, 3, 10], [0.35, 1.25, 1], { extrapolateRight: "clamp" });
  const z = 1 + f * 0.00035;
  return (
    <AbsoluteFill style={{ filter: `hue-rotate(${rot}deg) brightness(${flash})`, transform: `scale(${z})` }}>
      <Loop durationInFrames={90}><OffthreadVideo src={staticFile("lum/torre-base.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} /></Loop>
    </AbsoluteFill>
  );
};

const Torre: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Sequence durationInFrames={INTRO}>
      <OffthreadVideo src={staticFile("lum/torre-intro.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <Texto l1="Chega de quarto escuro" l2="faz isso aqui 💀" dur={INTRO} />
    </Sequence>
    {cores.map((c, i) => (
      <Sequence key={i} from={INTRO + i * SEG} durationInFrames={SEG}>
        <Cor rot={c.rot} />
        <Texto l1={c.l1} l2={c.l2} dur={SEG} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

registerRoot(() => <Composition id="Torre" component={Torre} width={1080} height={1920} fps={FPS} durationInFrames={INTRO + SEG * cores.length} />);
