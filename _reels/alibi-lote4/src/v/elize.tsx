import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, MONT, SANS, SERIF, clamp } from "../kit";
import pal from "../../public/palavras-elize.json";

// ÁLIBI · Elize Matsunaga (29/11/2026) — vídeo quadrado enviado pelo usuário (entrevista + fotos), dentro da moldura Cinema,
// com legenda palavra a palavra da fala dela e duas frases nas fotos. Áudio e duração originais, sem mexer.
// Nada gráfico sobre o crime.
export const ELIZE_TOTAL = Math.floor(76.84 * 30);
const FIM = 76.84;
const J = { x: 110, y: 470, w: 860, h: 1060 }; // janela (igual à moldura Cinema)
const FATOS: [number, number, string, string?][] = [
  [30.4, 53.4, "Em 2012, Elize matou o marido, Marcos Matsunaga.", "A filha deles tinha 1 ano."],
  [53.6, 76.84, "Condenada pelo crime,", "ela diz que espera o perdão da filha."],
];
type W = { text: string; start: number; end: number };
const WS = (pal as { words: W[] }).words.map((w) => ({ ...w, text: w.text === "-la." ? "" : w.text === "respeitá" ? "respeitá-la." : w.text })).filter((w) => w.text);
const CHAVE = /^(filha|culpada|fiz|perdoar|respeitá-la)$/i;
const Legenda: React.FC<{ t: number }> = ({ t }) => {
  const pages = React.useMemo(() => {
    const ps: { de: number; ate: number; ws: W[] }[] = []; let cur: W[] = [];
    WS.forEach((w, i) => { cur.push(w); const prox = WS[i + 1]; if (/[.,?!]$/.test(w.text) || cur.length >= 4 || !prox || prox.start - w.end > 0.7) { ps.push({ de: cur[0].start, ate: 0, ws: cur }); cur = []; } });
    ps.forEach((p, i) => { const fim = p.ws[p.ws.length - 1].end + 0.8; p.ate = i < ps.length - 1 ? Math.min(ps[i + 1].de, fim) : fim; });
    return ps;
  }, []);
  const pg = pages.find((p) => t >= p.de - 0.06 && t < p.ate); if (!pg) return null;
  return <div style={{ position: "absolute", left: J.x + 30, right: 1080 - J.x - J.w + 30, top: 1380, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 14, rowGap: 4 }}>
    {pg.ws.map((w, i) => { const dita = t >= w.start - 0.04; const txt = w.text.replace(/[,]$/, ""); const ch = CHAVE.test(txt.replace(/[.?!]/g, ""));
      return <span key={i} style={{ fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.15, color: dita ? (ch ? "#FF5A63" : "#fff") : "rgba(255,255,255,0.35)", textShadow: "0 3px 14px #000, 0 0 2px #000" }}>{txt}</span>; })}
  </div>;
};

const Marca: React.FC = () => (
  <span style={{ position: "relative", display: "inline-block", fontFamily: SERIF, fontWeight: 900, fontSize: 46, letterSpacing: "0.14em", color: C.osso, padding: "0 8px", lineHeight: 1 }}>
    <span style={{ position: "absolute", left: -3, right: -3, top: "42%", bottom: "4%", background: C.lacre, transform: "skewX(-12deg) rotate(-1.5deg)", borderRadius: 3 }} />
    <span style={{ position: "relative" }}>ÁLIBI</span>
  </span>
);
const Pelicula: React.FC<{ left: number }> = ({ left }) => {
  const f = useCurrentFrame(); const P = 60; const dy = ((f % 120) / 120) * P * 2;
  return <div style={{ position: "absolute", left, top: 0, width: 70, height: 1920, background: "#050505", overflow: "hidden", borderLeft: "2px solid #1C1916", borderRight: "2px solid #1C1916" }}>
    {Array.from({ length: 36 }, (_, i) => <div key={i} style={{ position: "absolute", left: 18, top: i * P - P * 2 + dy, width: 34, height: 34, borderRadius: 6, background: "#2B2621" }} />)}
  </div>;
};

export const Elize: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  const S = J.h / 1080; // vídeo quadrado cobrindo a janela (corta um pouco das laterais)
  return <AbsoluteFill style={{ background: C.preto }}>
    <div style={{ position: "absolute", left: J.x, top: J.y, width: J.w, height: J.h, borderRadius: 18, overflow: "hidden", background: "#000" }}>
      <OffthreadVideo src={staticFile("v/elize/e.mp4")} style={{ position: "absolute", width: 1080 * S, height: 1080 * S, left: (J.w - 1080 * S) / 2, top: 0 }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 360, background: "linear-gradient(180deg, rgba(10,10,11,0) 0%, rgba(10,10,11,0.88) 75%)" }} />
    </div>
    <Pelicula left={12} />
    <Pelicula left={998} />
    <div style={{ position: "absolute", left: J.x - 10, top: J.y - 10, width: J.w + 20, height: J.h + 20, borderRadius: 26, border: `3px solid ${C.fita}`, boxSizing: "border-box", opacity: 0.85 }} />
    {/* topo: abaixo da área que o TikTok cobre */}
    <div style={{ position: "absolute", left: J.x, right: 1080 - J.x - J.w, top: 232, display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ flex: 1, height: 2, background: C.fita, opacity: 0.7 }} /><Marca /><div style={{ flex: 1, height: 2, background: C.fita, opacity: 0.7 }} />
    </div>
    <div style={{ position: "absolute", left: J.x, right: 1080 - J.x - J.w, top: 300, textAlign: "center" }}>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 60, lineHeight: 1.05, color: C.osso }}>ELIZE MATSUNAGA</div>
      <div style={{ display: "inline-block", marginTop: 10, background: C.lacre, padding: "2px 16px", fontFamily: MONT, fontWeight: 800, fontSize: 38, color: C.osso }}>O QUE ELA DIRIA À FILHA</div>
    </div>
    {/* linha do tempo em cartões, dentro da janela (fora dos botões do TikTok à direita) */}
    {FATOS.map(([de, ate, l1, l2], i) => {
      const k = interpolate(t, [de, de + 0.35, ate - 0.3, ate], [0, 1, 1, 0], clamp); if (k <= 0) return null;
      return <div key={i} style={{ position: "absolute", left: J.x + 34, right: 1080 - J.x - J.w + 40, top: 1290, opacity: k, transform: `translateY(${(1 - k) * 14}px)` }}>

        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.15, color: "#fff", textShadow: "0 3px 12px #000" }}>{l1}</div>
        {l2 && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.15, color: "#FF5A63", textShadow: "0 3px 12px #000" }}>{l2}</div>}
      </div>;
    })}
    <Legenda t={t} />
    {/* barra de progresso + assinatura */}
    <div style={{ position: "absolute", left: J.x, width: J.w, top: J.y + J.h + 34, height: 3, background: "#2A2520" }}>
      <div style={{ width: `${Math.min(1, t / FIM) * 100}%`, height: "100%", background: C.lacre }} />
    </div>
    <div style={{ position: "absolute", left: J.x, right: 1080 - J.x - J.w, top: J.y + J.h + 56, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 42, color: C.osso }}>toda história tem um álibi.</div>
  </AbsoluteFill>;
};
