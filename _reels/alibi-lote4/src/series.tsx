import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, COURIER, ELITE, MONT, SANS, SERIF, clamp } from "./kit";

// ÁLIBI · MOLDES DAS 4 SÉRIES FIXAS (02/12/2026): Áudio real · Versão × Fato · Quem era ela · Você resolveria?
// Cada série tem cor de etiqueta, cabeçalho e assinatura próprios, sobre a mesma base (fundo escuro, ÁLIBI, faixa vermelha).
// Os textos/imagens daqui são EXEMPLOS para a prévia; nos vídeos, vêm de cada caso.
const SERIES = {
  audio: { nome: "ÁUDIO REAL", cor: "#E0353F" },
  versao: { nome: "VERSÃO × FATO", cor: "#C9A227" },
  quem: { nome: "QUEM ERA ELA", cor: "#ECE7DC" },
  resolve: { nome: "VOCÊ RESOLVERIA?", cor: "#4FA3E0" },
} as const;
type S = keyof typeof SERIES;

const Marca: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <span style={{ position: "relative", display: "inline-block", fontFamily: SERIF, fontWeight: 900, fontSize: size, letterSpacing: "0.14em", color: C.osso, padding: "0 8px", lineHeight: 1 }}>
    <span style={{ position: "absolute", left: -3, right: -3, top: "42%", bottom: "4%", background: C.lacre, transform: "skewX(-12deg) rotate(-1.5deg)", borderRadius: 3 }} />
    <span style={{ position: "relative" }}>ÁLIBI</span>
  </span>
);
// cabeçalho comum: abaixo da área que o TikTok cobre (y ≥ 230)
const Cabecalho: React.FC<{ s: S; titulo: string; sub?: string }> = ({ s, titulo, sub }) => {
  const f = useCurrentFrame(); const on = Math.floor(f / 15) % 2 === 0;
  return <>
    <div style={{ position: "absolute", left: 60, right: 60, top: 232, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Marca />
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 14px", border: `2px solid ${SERIES[s].cor}`, fontFamily: MONT, fontWeight: 800, fontSize: 24, letterSpacing: "0.12em", color: SERIES[s].cor }}>
        {s === "audio" && <span style={{ width: 14, height: 14, borderRadius: "50%", background: C.verm, opacity: on ? 1 : 0.2 }} />}
        {SERIES[s].nome}
      </div>
    </div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 300 }}>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 58, lineHeight: 1.05, color: C.osso, textShadow: "0 4px 18px #000" }}>{titulo}</div>
      {sub && <div style={{ display: "inline-block", marginTop: 10, background: C.lacre, padding: "2px 14px", fontFamily: MONT, fontWeight: 800, fontSize: 36, color: C.osso }}>{sub}</div>}
    </div>
  </>;
};
const Rodape: React.FC = () => (
  <div style={{ position: "absolute", left: 60, right: 200, top: 1640, fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 30, color: "rgba(236,231,220,0.75)" }}>toda história tem um álibi.</div>
);
const Fundo: React.FC = () => <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 0%, #2A2420 0%, ${C.preto} 60%)` }} />;

// ═══ 1 · ÁUDIO REAL — foto real, onda sonora viva, quem fala + tradução ═══
export const AudioReal: React.FC<{ img?: string; titulo?: string; sub?: string; quem?: string; fala?: string; tag?: string }> = ({
  img = "eliza-capa", titulo = "ELA AVISOU A POLÍCIA", sub = "MESES ANTES DE SUMIR", quem = "ELIZA", fala = "“Se você for na delegacia, eu vou atrás de você.”", tag = "ÁUDIO REAL · 2009" }) => {
  const f = useCurrentFrame();
  const barras = Array.from({ length: 46 }, (_, i) => { const v = Math.abs(Math.sin(i * 1.7 + f * 0.35) * Math.cos(i * 0.6 - f * 0.18)); return 14 + v * 110 * (0.5 + 0.5 * Math.sin(i / 46 * Math.PI)); });
  return <AbsoluteFill>
    <Fundo />
    <Img src={staticFile(`img/${img}.jpg`)} style={{ position: "absolute", left: 0, top: 470, width: 1080, height: 820, objectFit: "cover", filter: "grayscale(0.35) brightness(0.62) contrast(1.1)", transform: `scale(${1.05 + f * 0.0004})` }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0A0A0B 22%, rgba(10,10,11,0.1) 34%, rgba(10,10,11,0.15) 55%, #0A0A0B 72%)" }} />
    <Cabecalho s="audio" titulo={titulo} sub={sub} />
    <div style={{ position: "absolute", left: 60, top: 500, padding: "6px 14px", background: "rgba(10,10,11,0.8)", borderLeft: `6px solid ${C.verm}`, fontFamily: COURIER, fontWeight: 700, fontSize: 24, letterSpacing: "0.12em", color: C.osso }}>{tag}</div>
    {/* onda sonora */}
    <div style={{ position: "absolute", left: 60, right: 60, top: 1170, height: 140, display: "flex", alignItems: "center", gap: 6 }}>
      {barras.map((h, i) => <div key={i} style={{ flex: 1, height: h, borderRadius: 4, background: i < 20 ? C.verm : "rgba(236,231,220,0.55)" }} />)}
    </div>
    {/* quem fala + tradução */}
    <div style={{ position: "absolute", left: 60, right: 170, top: 1340 }}>
      <div style={{ display: "inline-block", background: C.verm, padding: "4px 14px", fontFamily: MONT, fontWeight: 800, fontSize: 28, letterSpacing: "0.1em", color: "#fff" }}>{quem}:</div>
      <div style={{ marginTop: 14, fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.15, color: "#fff", textShadow: "0 3px 14px #000" }}>{fala}</div>
    </div>
    <Rodape />
  </AbsoluteFill>;
};

// ═══ 2 · VERSÃO × FATO — o que disseram contra o que a prova mostrou ═══
export const VersaoFato: React.FC<{ titulo?: string; sub?: string; quem?: string; disse?: string; prova?: string; fonte?: string }> = ({
  titulo = "CASO ISABELLA NARDONI", sub = "SÃO PAULO · 2008", quem = "O PAI DISSE", disse = "“Alguém entrou no apartamento.”", prova = "A perícia não encontrou sinais de outra pessoa no apartamento.", fonte = "PERÍCIA · LAUDO DO CASO" }) => {
  const f = useCurrentFrame(); const k = interpolate(f, [10, 22], [1.6, 1], clamp);
  return <AbsoluteFill>
    <Fundo />
    <Cabecalho s="versao" titulo={titulo} sub={sub} />
    {/* versão */}
    <div style={{ position: "absolute", left: 60, right: 60, top: 500, height: 420, background: "#1C1815", border: "2px solid #3A342E", padding: "34px 40px", boxSizing: "border-box" }}>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 30, letterSpacing: "0.16em", color: C.fita }}>VERSÃO · {quem}</div>
      <div style={{ position: "absolute", left: 24, top: 70, fontFamily: SERIF, fontWeight: 900, fontSize: 220, lineHeight: 1, color: "rgba(201,162,39,0.18)" }}>“</div>
      <div style={{ marginTop: 40, fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 62, lineHeight: 1.15, color: C.osso }}>{disse}</div>
    </div>
    {/* divisor */}
    <div style={{ position: "absolute", left: 0, right: 0, top: 940, textAlign: "center" }}>
      <span style={{ display: "inline-block", padding: "6px 26px", background: C.lacre, fontFamily: MONT, fontWeight: 800, fontSize: 40, color: "#fff", letterSpacing: "0.1em" }}>×</span>
    </div>
    {/* fato */}
    <div style={{ position: "absolute", left: 60, right: 60, top: 1030, minHeight: 420, background: C.papel, padding: "34px 40px", boxSizing: "border-box", boxShadow: "0 24px 60px rgba(0,0,0,0.7)", transform: "rotate(-1deg)" }}>
      <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.tinta }}>FATO · {fonte}</div>
      <div style={{ marginTop: 26, fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.2, color: C.tinta }}>{prova}</div>
      <div style={{ position: "absolute", right: 40, bottom: 30, transform: `rotate(-12deg) scale(${k})`, border: `6px solid ${C.verm}`, color: C.verm, fontFamily: ELITE, fontSize: 52, padding: "0 18px", opacity: 0.9 }}>NÃO BATE</div>
    </div>
    <Rodape />
  </AbsoluteFill>;
};

// ═══ 4 · VOCÊ RESOLVERIA? — 3 pistas numeradas, contagem, resposta no fim ═══
export const VoceResolveria: React.FC<{ titulo?: string; sub?: string; pistas?: string[]; pergunta?: string }> = ({
  titulo = "QUEM MENTIU?", sub = "3 PISTAS · 1 CULPADO", pergunta = "Quem está mentindo?",
  pistas = ["O marido diz que dormiu às 22h e não ouviu nada.", "O celular dele mandou mensagem às 23h40.", "A porta dos fundos estava trancada por dentro."] }) => {
  const f = useCurrentFrame(); const seg = 10 - Math.min(10, Math.floor(f / 30));
  return <AbsoluteFill>
    <Fundo />
    <AbsoluteFill style={{ opacity: 0.16, backgroundImage: "radial-gradient(#5A4A3A 1px, transparent 1.4px)", backgroundSize: "7px 7px" }} />
    <Cabecalho s="resolve" titulo={titulo} sub={sub} />
    {pistas.map((p, i) => (
      <div key={i} style={{ position: "absolute", left: 60 + (i % 2) * 40, right: 100 - (i % 2) * 40, top: 520 + i * 250, background: i === 2 ? "#F4F1EA" : C.papel, padding: "26px 30px 26px 120px", boxShadow: "0 18px 40px rgba(0,0,0,0.7)", transform: `rotate(${[-1.5, 1.2, -0.8][i]}deg)` }}>
        <div style={{ position: "absolute", left: 26, top: 24, width: 72, height: 72, borderRadius: "50%", background: SERIES.resolve.cor, display: "grid", placeItems: "center", fontFamily: MONT, fontWeight: 800, fontSize: 40, color: "#fff" }}>{i + 1}</div>
        <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 22, letterSpacing: "0.16em", color: "#5A5045" }}>PISTA {i + 1}</div>
        <div style={{ marginTop: 8, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.2, color: C.tinta }}>{p}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 60, right: 170, top: 1300, display: "flex", alignItems: "center", gap: 24 }}>
      <div style={{ width: 120, height: 120, flex: "none", borderRadius: "50%", border: `8px solid ${SERIES.resolve.cor}`, display: "grid", placeItems: "center", fontFamily: MONT, fontWeight: 800, fontSize: 56, color: C.osso }}>{seg}</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.15, color: C.osso }}>{pergunta}</div>
    </div>
    <div style={{ position: "absolute", left: 60, right: 170, top: 1480, fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.fita }}>Casos completos para investigar: link no perfil.</div>
    <Rodape />
  </AbsoluteFill>;
};
