import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { C, COURIER, MONT, SANS, SERIF, SOMBRA, lin, q } from "../kit";

// ÁLIBI · vídeo real (interior de Goiás, dez/2026) com cabeçalho e legenda do Álibi.
// O vídeo amador é exibido recortado: ficam de fora a marca da TV e a enquete da reportagem original.
// Fatos: só o que a reportagem publicou ("segundo a mulher envolvida"). Sem enquete e sem pedir comentário.
const VERM = "#E0353F";
export const DUR_GO = 95.5;
export const TOTAL_GO = q(DUR_GO + 11.5);

const HIST: [number, number, string][] = [
  [0, 7, "Interior de Goiás. Segundo a mulher, o *ex* seguiu o carro dela depois de uma festa."],
  [7, 15, "Ele *tirou ela do carro* à força."],
  [15, 25, "E ameaçou a família dela com uma *faca*."],
  [25, 38, "Quem estava lá começou a *filmar*."],
  [38, 52, "Um parente dela estava *armado*."],
  [52, 66, "E o ex *desafiou* ele."],
  [66, 80, "A discussão foi parar no meio da rua…"],
  [80, 90, "Até que o parente *atirou* contra o carro do ex."],
  [90, 92.3, "“Me atirou esse vagabundo aí, ó!”"],
  [92.3, DUR_GO, "“*Liga pra polícia!*”"],
];
const FIM: [number, string, number, string?][] = [
  [0.4, "O EX FOI LOCALIZADO", 70, "E DETIDO"],
  [3.0, "O ATIRADOR SE APRESENTOU À POLÍCIA", 44],
  [4.6, "Disse que jogou a arma num rio.", 54],
  [6.6, "O revólver não foi encontrado.", 54],
];
const marcado = (s: string) => s.split("*").map((p, i) => <span key={i} style={{ color: i % 2 ? VERM : C.osso }}>{p}</span>);

export const Goias: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  const marca = lin(t, 0, 0.35, Easing.out(Easing.cubic)), linha = lin(t, 0.15, 0.7);
  const tit = ["O", "EX", "APARECEU", "COM", "UMA", "FACA"];
  const barra = lin(t, 0.9, 1.3, Easing.out(Easing.cubic));
  const box = lin(t, 0, 0.35, Easing.out(Easing.cubic));
  const rec = Math.floor(t * 2) % 2 === 0;
  const h = HIST.find(([a, b]) => t >= a && t < b);
  const kh = h ? lin(t, h[0], h[0] + 0.3, Easing.out(Easing.cubic)) : 0;
  const fim = t >= DUR_GO;
  const tf = t - DUR_GO;
  const fecho = tf >= 8.6;
  return <AbsoluteFill style={{ background: "#0A0A0B" }}>
    <Audio src={staticFile("v/go-briga.mp4")} endAt={q(DUR_GO)} />
    <Sequence from={q(DUR_GO)}><Audio src={staticFile("audio/ra-trilha.mp3")} startFrom={q(132)} volume={(fr) => Math.min(1, fr / 30) * 0.9} /></Sequence>
    {/* fundo: o próprio vídeo desfocado */}
    <AbsoluteFill><OffthreadVideo src={staticFile("v/go-briga.mp4")} muted endAt={q(DUR_GO) - 1} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(34px) brightness(0.35) ${fim ? "grayscale(1)" : ""}`, transform: "scale(1.3)" }} /></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,10,11,0.85) 0%, rgba(10,10,11,0.25) 30%, rgba(10,10,11,0.3) 70%, rgba(10,10,11,0.9) 100%)" }} />
    {!fim && <>
      <div style={{ position: "absolute", left: 40, top: 205, opacity: marca }}>
        <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 52, letterSpacing: "0.14em", color: C.osso }}>ÁLIBI</div>
        <div style={{ height: 4, width: 190 * linha, background: VERM, marginTop: 2 }} />
      </div>
      <div style={{ position: "absolute", right: 40, top: 214, opacity: marca, display: "flex", alignItems: "center", gap: 12, background: VERM, padding: "8px 18px" }}>
        <div style={{ width: 16, height: 16, borderRadius: 8, background: "#fff", opacity: rec ? 1 : 0.25 }} />
        <span style={{ fontFamily: MONT, fontWeight: 800, fontSize: 30, color: "#fff", letterSpacing: "0.06em" }}>VÍDEO REAL</span>
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 295, display: "flex", flexWrap: "wrap", columnGap: 18 }}>
        {tit.map((p, i) => {
          const k = lin(t, 0.05 + i * 0.13, 0.27 + i * 0.13, Easing.out(Easing.back(1.8)));
          return <span key={i} style={{ fontFamily: MONT, fontWeight: 800, fontSize: 78, lineHeight: 1.04, color: p === "FACA" ? VERM : "#fff", opacity: Math.min(1, k * 1.5), transform: `scale(${1.4 - 0.4 * k})`, display: "inline-block", textShadow: SOMBRA }}>{p}</span>;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, top: 478, width: 1080 * barra, overflow: "hidden", whiteSpace: "nowrap", background: VERM }}>
        <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 31, color: "#fff", padding: "8px 40px" }}>INTERIOR DE GOIÁS · DEZEMBRO DE 2026</div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 540, width: 1080, height: 730, overflow: "hidden", opacity: box, transform: `scale(${0.95 + 0.05 * box})`, boxShadow: "0 30px 80px rgba(0,0,0,0.85)" }}>
        <OffthreadVideo src={staticFile("v/go-briga.mp4")} muted style={{ width: "100%", height: "100%" }} />
        <div style={{ position: "absolute", right: 16, bottom: 10, fontFamily: SANS, fontWeight: 600, fontSize: 18, color: "rgba(236,231,220,0.75)", textShadow: "0 1px 4px #000" }}>Vídeo amador · Reprodução</div>
      </div>
      {h && <div style={{ position: "absolute", left: 60, right: 170, top: 1300, opacity: kh, transform: `translateY(${(1 - kh) * 20}px)`, background: "rgba(10,10,11,0.85)", borderLeft: `10px solid ${VERM}`, padding: "18px 26px" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.2, color: C.osso }}>{marcado(h[2])}</div>
      </div>}
    </>}
    {fim && <AbsoluteFill><Img src={staticFile("img/go-briga-ex.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) brightness(0.75) contrast(1.15)", transform: `scale(${1.15 + 0.1 * Math.min(1, tf / 11)})` }} /><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,10,11,0.8), rgba(10,10,11,0.35) 45%, rgba(10,10,11,0.85))" }} /></AbsoluteFill>}
    {fim && !fecho && <>
      <div style={{ position: "absolute", left: 40, top: 205, fontFamily: SERIF, fontWeight: 900, fontSize: 52, letterSpacing: "0.14em", color: C.osso }}>ÁLIBI</div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 300, fontFamily: COURIER, fontWeight: 700, fontSize: 30, letterSpacing: "0.14em", color: VERM, textAlign: "center", opacity: lin(tf, 0, 0.4) }}>DEPOIS DO VÍDEO</div>
      {FIM.map(([a, s, size, s2], i) => {
        const k = lin(tf, a, a + 0.4, Easing.out(Easing.cubic));
        if (k <= 0) return null;
        const tops = [420, 700, 800, 960];
        return <div key={i} style={{ position: "absolute", left: 60, right: 60, top: tops[i], textAlign: "center", opacity: k, filter: `blur(${(1 - k) * 8}px)`, transform: `translateY(${(1 - k) * 24}px)`, fontFamily: MONT, fontWeight: 800, fontSize: size, lineHeight: 1.1, color: i === 3 ? VERM : C.osso, textShadow: SOMBRA }}>
          {s}{s2 && <div style={{ color: VERM }}>{s2}</div>}</div>;
      })}
    </>}
    {fecho && <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: "rgba(10,10,11,0.75)" }}>
      <div style={{ textAlign: "center", opacity: lin(tf, 8.6, 9.0) }}>
        <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 120, letterSpacing: "0.14em", color: C.osso }}>ÁLIBI</div>
        <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 40, color: C.osso, marginTop: 30, letterSpacing: "0.1em" }}>PRÓXIMO CASO NO PERFIL</div>
        <div style={{ display: "inline-block", marginTop: 24, background: VERM, color: "#fff", fontFamily: MONT, fontWeight: 800, fontSize: 44, padding: "10px 28px" }}>SEGUE O ÁLIBI</div>
      </div>
    </AbsoluteFill>}
  </AbsoluteFill>;
};
