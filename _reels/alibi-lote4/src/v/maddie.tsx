import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, MONT, SANS, SERIF, clamp } from "../kit";

// ÁLIBI · Madeleine McCann (28/11/2026) — vídeo de fotos enviado pelo usuário (sem áudio), dentro da moldura Cinema do Álibi,
// com título e uma linha do tempo em cartões (o conteúdo original nosso, para o TikTok não marcar como repostagem).
// Tom: memória, respeito; nada de especulação. Fatos: desapareceu em 03/05/2007 na Praia da Luz (Algarve), aos 3 anos;
// suspeito alemão apontado em 2020, que nega e nunca foi acusado pelo desaparecimento; caso em aberto.
export const MADDIE_TOTAL = Math.round(78.1 * 30);
const J = { x: 110, y: 470, w: 860, h: 1060 }; // janela (igual à moldura Cinema)
const FATOS: [number, number, string, string?][] = [
  [0.3, 6.4, "Madeleine tinha", "3 anos."],
  [6.6, 12.9, "3 de maio de 2007.", "Praia da Luz, Portugal."],
  [13.1, 19.4, "Ela dormia no apartamento", "com os irmãos gêmeos."],
  [19.6, 25.9, "Os pais jantavam com amigos", "a uns 50 metros dali."],
  [26.1, 32.4, "Às 22h, a mãe foi ver as crianças.", "Madeleine não estava mais lá."],
  [32.6, 38.9, "Os cartazes mostravam", "uma marca rara no olho direito dela."],
  [39.1, 45.4, "Buscas em vários países.", "Milhões de cartazes."],
  [45.6, 51.9, "Em 2020, a polícia alemã", "apontou um suspeito."],
  [52.1, 58.4, "Ele nega. E nunca foi acusado", "pelo desaparecimento."],
  [58.6, 64.9, "Os pais nunca", "pararam de procurar."],
  [65.1, 71.4, "Hoje, Madeleine", "teria 23 anos."],
  [71.6, 78.1, "Até hoje, ninguém sabe", "o que aconteceu com ela."],
];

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

export const Maddie: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  const S = 0.8; // vídeo reduzido; o miolo das fotos (y 290–1615) cai dentro da janela
  return <AbsoluteFill style={{ background: C.preto }}>
    <div style={{ position: "absolute", left: J.x, top: J.y, width: J.w, height: J.h, borderRadius: 18, overflow: "hidden", background: "#000" }}>
      <OffthreadVideo src={staticFile("v/maddie/m.mp4")} muted style={{ position: "absolute", width: 1080 * S, height: 1920 * S, left: (J.w - 1080 * S) / 2, top: -(290 * S) + (J.h - 1325 * S) / 2 }} />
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
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 60, lineHeight: 1.05, color: C.osso }}>MADELEINE McCANN</div>
      <div style={{ display: "inline-block", marginTop: 10, background: C.lacre, padding: "2px 16px", fontFamily: MONT, fontWeight: 800, fontSize: 38, color: C.osso }}>DESAPARECIDA HÁ 19 ANOS</div>
    </div>
    {/* linha do tempo em cartões, dentro da janela (fora dos botões do TikTok à direita) */}
    {FATOS.map(([de, ate, l1, l2], i) => {
      const k = interpolate(t, [de, de + 0.35, ate - 0.3, ate], [0, 1, 1, 0], clamp); if (k <= 0) return null;
      return <div key={i} style={{ position: "absolute", left: J.x + 34, right: 1080 - J.x - J.w + 60, top: 1360, opacity: k, transform: `translateY(${(1 - k) * 14}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <div style={{ width: 30, height: 4, background: C.verm }} />
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 22, letterSpacing: "0.2em", color: C.fita }}>{String(i + 1).padStart(2, "0")} / {FATOS.length}</div>
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: 1.18, color: "#fff", textShadow: "0 3px 12px #000" }}>{l1}</div>
        {l2 && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: 1.18, color: "#FF5A63", textShadow: "0 3px 12px #000" }}>{l2}</div>}
      </div>;
    })}
    {/* barra de progresso + assinatura */}
    <div style={{ position: "absolute", left: J.x, width: J.w, top: J.y + J.h + 34, height: 3, background: "#2A2520" }}>
      <div style={{ width: `${Math.min(1, t / 78.1) * 100}%`, height: "100%", background: C.lacre }} />
    </div>
    <div style={{ position: "absolute", left: J.x, right: 1080 - J.x - J.w, top: J.y + J.h + 56, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 34, color: C.osso }}>toda história tem um álibi.</div>
  </AbsoluteFill>;
};
