import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SANS } from "../kit";

// ÁLIBI · TORRE DE ENERGIA (Engenheiro Navarro/MG, 09/12/2026) — formato cabeçalho + vídeo real (pedido do usuário, 15/12).
// 0–30 s: vídeos reais do Marcos no alto da torre (som original). 30–66 s: a notícia, com fotos dos Bombeiros e das vítimas.
// Vídeos conferidos: uniforme STN = o mesmo da foto oficial do Marcos; o clipe B foi divulgado pela Itatiaia.
// NÃO usar o vídeo de uniforme bege ("momentos antes de torre cair em MG"): não há veículo confirmando que é deste caso.
// Fontes: Metrópoles (Polícia Civil, Bombeiros, Samu). Nomes: lista da Polícia Civil.
const FPS = 30;
export const TOTAL_TR = 66 * FPS;
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const M1 = "🕯️ Esse é o Marcos, de 34 anos, no alto da torre onde trabalhava. Ele e mais cinco colegas perderam a vida quando a estrutura desabou, em Minas Gerais";
const M2 = "🚨 Torre de energia desaba com seis trabalhadores no alto, no Norte de Minas; todos eram do Norte e do Nordeste do país";

const Cab: React.FC<{ txt: string }> = ({ txt }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 250, height: 340, background: "#fff", padding: "22px 110px 0", boxSizing: "border-box" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <div style={{ width: 78, height: 78, borderRadius: "50%", overflow: "hidden", flex: "none" }}><Img src={staticFile("img/perfil.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
      <div style={{ lineHeight: 1.1 }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 36, color: "#000" }}>Álibi · Casos Reais</div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 28, color: "#666" }}>@alibi.criminal</div>
      </div>
    </div>
    <div style={{ height: 214, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: txt.length > 115 ? 33 : 36, lineHeight: 1.15, color: "#000", textAlign: "center", textTransform: "uppercase" }}>{txt}</div>
    </div>
  </div>
);

const AREA: React.CSSProperties = { position: "absolute", left: 0, top: 600, width: 1080, height: 900, overflow: "hidden", background: "#111" };

const Vid: React.FC<{ src: string; vol: number }> = ({ src, vol }) => (
  <div style={AREA}>
    <OffthreadVideo src={staticFile(`vid/${src}.mp4`)} muted style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(26px) brightness(0.5)", transform: "scale(1.2)" }} />
    <OffthreadVideo src={staticFile(`vid/${src}.mp4`)} volume={vol} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "contain" }} />
  </div>
);

const Foto: React.FC<{ src: string; d: number }> = ({ src, d }) => {
  const f = useCurrentFrame();
  const k = Math.min(1, f / (d * FPS));
  const o = interpolate(f, [0, 12], [0, 1], cl);
  return <div style={{ ...AREA, opacity: o }}>
    <Img src={staticFile(`img/${src}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(26px) brightness(0.5)", transform: "scale(1.2)" }} />
    <Img src={staticFile(`img/${src}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.02 + 0.08 * k})` }} />
  </div>;
};

// faixa de texto jornalística na parte de baixo da área da imagem
const Info: React.FC<{ a: string; b?: string; bEm?: number }> = ({ a, b, bEm = 1.2 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [4, 16], [0, 1], cl);
  const kb = interpolate(f, [bEm * FPS, bEm * FPS + 12], [0, 1], cl);
  return <div style={{ position: "absolute", left: 110, right: 110, top: 1150, opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>
    <div style={{ background: "#fff", borderLeft: "10px solid #d71920", padding: "16px 22px", fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.15, color: "#000", textTransform: "uppercase" }}>{a}</div>
    {b && <div style={{ marginTop: 10, background: "rgba(0,0,0,0.82)", padding: "12px 22px", fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.2, color: "#fff", opacity: kb }}>{b}</div>}
  </div>;
};

// nome sobre o vídeo
const Rotulo: React.FC<{ nome: string; sub: string }> = ({ nome, sub }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [10, 22], [0, 1], cl);
  return <div style={{ position: "absolute", left: 110, top: 1330, opacity: k }}>
    <div style={{ display: "inline-block", background: "#fff", borderLeft: "10px solid #d71920", padding: "8px 18px", fontFamily: SANS, fontWeight: 800, fontSize: 38, color: "#000" }}>{nome}</div>
    <div style={{ marginTop: 6 }}><span style={{ background: "rgba(0,0,0,0.8)", padding: "4px 14px", fontFamily: SANS, fontWeight: 600, fontSize: 28, color: "#fff" }}>{sub}</span></div>
  </div>;
};

const VIT: [string, string, string][] = [
  ["tr-marcos", "Marcos Venilson Pestano dos Santos", "34 anos · Santa Rita (MA)"],
  ["tr-edmilson", "Edmilson Souza", "34 anos · Irituia (PA)"],
  ["tr-jose", "José da Costa Rodrigues", "28 anos · Esperantina (PI)"],
  ["tr-cicero", "Cícero Leandro Nascimento", "36 anos · Coronel Ezequiel (RN)"],
  ["tr-elimar", "Elimar Lima Carvalho", "32 anos · Morro do Chapéu do Piauí (PI)"],
  ["tr-douglas", "Douglas Gama Souza", "39 anos · Buritirama (BA)"],
];
const Vitimas: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{ ...AREA, background: "#0d0d0f" }}>
    <div style={{ position: "absolute", top: 18, left: 0, right: 0, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 34, color: "#fff", letterSpacing: 1 }}>QUEM ERAM OS SEIS TRABALHADORES</div>
    {VIT.map(([src, nome, sub], i) => {
      const k = interpolate(f, [i * 18, i * 18 + 14], [0, 1], cl);
      const x = 110 + (i % 3) * 292, y = 80 + Math.floor(i / 3) * 410;
      return <div key={src} style={{ position: "absolute", left: x, top: y, width: 272, opacity: k, transform: `translateY(${(1 - k) * 24}px)` }}>
        <div style={{ width: 272, height: 300, overflow: "hidden", outline: "3px solid #fff" }}><Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }} /></div>
        <div style={{ marginTop: 8, fontFamily: SANS, fontWeight: 800, fontSize: 21, lineHeight: 1.1, color: "#fff", textAlign: "center" }}>{nome}</div>
        <div style={{ marginTop: 2, fontFamily: SANS, fontWeight: 600, fontSize: 17, color: "#bbb", textAlign: "center" }}>{sub}</div>
      </div>;
    })}
  </div>;
};

const Credito: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 110, top: 1505, fontFamily: SANS, fontWeight: 600, fontSize: 20, color: "rgba(255,255,255,0.55)" }}>{t}</div>;

const s = (x: number) => Math.round(x * FPS);
export const Torre: React.FC = () => {
  const f = useCurrentFrame();
  const mus = interpolate(f, [0, s(29), s(31), s(63), s(66)], [0.1, 0.1, 0.32, 0.32, 0], cl);
  return <AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("audio/kt-trilha-mix.mp3")} volume={() => mus} />
    {/* PARTE 1 · o Marcos no alto da torre, som original */}
    <Sequence from={0} durationInFrames={s(13.1)}><Vid src="tr-a" vol={1} /><Rotulo nome="MARCOS, 34 ANOS" sub="filmado por um amigo, no alto da torre" /></Sequence>
    <Sequence from={s(13.1)} durationInFrames={s(16.9)}><Vid src="tr-b" vol={1} /><Rotulo nome="O MESMO SORRISO" sub="vídeo gravado por ele no trabalho" /></Sequence>
    <Sequence from={0} durationInFrames={s(30)}><Cab txt={M1} /><Credito t="Vídeos: redes sociais / Itatiaia" /></Sequence>
    {/* PARTE 2 · a notícia */}
    <Sequence from={s(30)} durationInFrames={s(36)}><Cab txt={M2} /><Credito t="Fotos: Corpo de Bombeiros de MG / Metrópoles" /></Sequence>
    <Sequence from={s(30)} durationInFrames={s(6)}><Foto src="tr-b4" d={6} /><Info a="9 de dezembro · 12h10" b="Zona rural de Engenheiro Navarro, no Norte de Minas" /></Sequence>
    <Sequence from={s(36)} durationInFrames={s(6)}><Foto src="tr-b1" d={6} /><Info a="A torre estava em montagem" b="Ainda não tinha energia. Cerca de 150 pessoas trabalhavam na obra" /></Sequence>
    <Sequence from={s(42)} durationInFrames={s(6)}><Foto src="tr-b3" d={6} /><Info a="Eles estavam a cerca de 30 metros de altura" b="Instalavam os cabos quando a estrutura cedeu" /></Sequence>
    <Sequence from={s(48)} durationInFrames={s(10)}><Vitimas /></Sequence>
    <Sequence from={s(58)} durationInFrames={s(4)}><Foto src="tr-b5" d={8} /><Info a="A Polícia Civil investiga a causa" b="O delegado deu prazo de 30 dias para concluir" /></Sequence>
    <Sequence from={s(62)} durationInFrames={s(4)}><Foto src="tr-b6" d={4} /><Info a="A despedida" b="Os corpos foram levados de avião para os estados de origem" /></Sequence>
  </AbsoluteFill>;
};
