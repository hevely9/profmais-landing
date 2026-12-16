import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { C, COURIER, MONT, SANS, SERIF, SOMBRA, lin, useT } from "../kit";

// ── ÁLIBI · formato TELEJORNAL (referência: reportagem de TV com tarja vermelha fixa) ──
// Área segura do celular: texto em x 110–970 e y 250–1500.
// Camadas: selo ÁLIBI/CASO REAL (y 262) · imagem (caixa y 360–960) · slot de texto (y 975–1100)
//          · TARJA fixa (y 1112–1245) · crédito (y 1250) · legenda do kit (y 1340–1480).
export const VERM = "#C3161C";
export const BOX = { top: 360, h: 600, w: 1000 };
export const SLOT = 975, SLOT2 = 1030;

// selo fixo no canto: "CASO REAL" desde o início, "ÁLIBI" depois do gancho
export const Selo: React.FC<{ fim: number }> = ({ fim }) => {
  const { t } = useT();
  const a = lin(t, 0.3, 0.6) * (1 - lin(t, fim - 0.2, fim + 0.2));
  const b = lin(t, 3.0, 3.4) * (1 - lin(t, fim - 0.2, fim + 0.2));
  if (a <= 0) return null;
  return <div style={{ position: "absolute", left: 110, top: 262, display: "flex", alignItems: "center", gap: 14 }}>
    <div style={{ opacity: b, fontFamily: SERIF, fontWeight: 900, fontSize: 40, letterSpacing: "0.1em", color: "#fff", textShadow: "0 2px 10px #000" }}>ÁLIBI</div>
    <div style={{ opacity: a, background: VERM, color: "#fff", fontFamily: MONT, fontWeight: 800, fontSize: 22, letterSpacing: "0.12em", padding: "6px 12px", display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ width: 10, height: 10, borderRadius: 5, background: "#fff", opacity: Math.floor(t * 1.5) % 2 ? 1 : 0.3 }} />CASO REAL</div>
  </div>;
};

// tarja de manchete (fica o vídeo todo; troca a cada bloco com uma "varrida")
export type Bloco = { r: number; sec: string; txt: string; fonte: string };
export const Tarja: React.FC<{ blocos: Bloco[]; fim: number }> = ({ blocos, fim }) => {
  const { t } = useT();
  if (t > fim + 0.2) return null;
  const i = blocos.reduce((acc, b, j) => (t >= b.r ? j : acc), -1);
  if (i < 0) return null;
  const b = blocos[i];
  const k = lin(t, b.r, b.r + 0.35, Easing.out(Easing.cubic));
  const kk = lin(t, b.r + 0.12, b.r + 0.5, Easing.out(Easing.cubic));
  const sai = 1 - lin(t, fim - 0.1, fim + 0.2);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 1112, opacity: sai }}>
    <div style={{ marginLeft: 110, display: "inline-block", background: "#fff", padding: "5px 16px", fontFamily: MONT, fontWeight: 800, fontSize: 24, letterSpacing: "0.08em", color: VERM,
      transformOrigin: "left", transform: `scaleX(${k})` }}>{b.sec}</div>
    <div style={{ position: "relative", height: 92, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, background: `linear-gradient(90deg, ${VERM} 0%, ${VERM} 85%, #8E0F14 100%)`, transformOrigin: "left", transform: `scaleX(${k})`,
        boxShadow: "0 10px 30px rgba(0,0,0,0.6)" }} />
      <div style={{ position: "absolute", left: 110, right: 110, top: 0, bottom: 0, display: "flex", alignItems: "center", fontFamily: MONT, fontWeight: 800,
        fontSize: b.txt.length > 52 ? 31 : 36, lineHeight: 1.12, color: "#fff", opacity: kk, transform: `translateX(${(1 - kk) * 30}px)` }}>{b.txt}</div>
    </div>
    <div style={{ marginLeft: 110, marginRight: 110, marginTop: 8, fontFamily: SANS, fontWeight: 600, fontSize: 18, color: "rgba(255,255,255,0.78)", textShadow: "0 1px 4px #000", whiteSpace: "nowrap", overflow: "hidden" }}>{b.fonte}</div>
  </div>;
};

// foto real emoldurada na caixa, com a própria foto desfocada ao fundo; movimento contínuo (zoom + deslize)
export const Mold: React.FC<{ src: string; r: [number, number]; ar: number; pos?: string; z?: [number, number]; dx?: number; pb?: number; escuro?: number; top?: number; maxH?: number }> =
  ({ src, r, ar, pos = "50% 40%", z = [1.0, 1.1], dx = 0, pb = 0, escuro = 0, top = BOX.top, maxH = BOX.h }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[1]), Easing.linear);
  let w = BOX.w, h = w / ar;
  if (h > maxH) { h = maxH; w = h * ar; }
  const y = top + (maxH - h) / 2;
  const file = staticFile(`img/${src}.jpg`);
  return <>
    <AbsoluteFill><Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(36px) brightness(0.4) saturate(0.8)", transform: `scale(${1.3 + 0.08 * k})` }} /></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.85) 100%)" }} />
    <div style={{ position: "absolute", left: (1080 - w) / 2, top: y, width: w, height: h, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.85)", outline: "3px solid rgba(255,255,255,0.85)" }}>
      <Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${z[0] + (z[1] - z[0]) * k}) translateX(${dx * (k - 0.5)}px)`, filter: `grayscale(${pb}) contrast(1.05) brightness(${1 - escuro})` }} />
    </div>
  </>;
};
// fundo cheio escurecido (para gráficos por cima)
export const Fundo: React.FC<{ src: string; r: [number, number]; a?: number; pos?: string; pb?: number }> = ({ src, r, a = 0.72, pos = "50% 50%", pb = 0.4 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[1]), Easing.linear);
  return <>
    <AbsoluteFill><Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${1.15 + 0.1 * k})`, filter: `grayscale(${pb}) blur(3px)` }} /></AbsoluteFill>
    <AbsoluteFill style={{ background: `rgba(6,6,8,${a})` }} />
  </>;
};

// tarja de nome (lower third) no slot logo abaixo da imagem
export const Nome: React.FC<{ r: number; nome: string; cargo: string }> = ({ r, nome, cargo }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.35, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 110, top: SLOT, transform: `translateX(${(1 - k) * -40}px)`, opacity: Math.min(1, k * 1.5) }}>
    <div style={{ display: "inline-block", background: "#fff", padding: "8px 20px", fontFamily: MONT, fontWeight: 800, fontSize: 38, color: "#111", borderLeft: `10px solid ${VERM}` }}>{nome}</div>
    <div style={{ marginTop: 6, display: "inline-block", background: "rgba(10,10,11,0.85)", padding: "5px 20px", fontFamily: SANS, fontWeight: 600, fontSize: 26, color: "#fff", marginLeft: 0 }}>{cargo}</div>
  </div>;
};
// frase em destaque (slot): caixa branca com texto preto
export const Card: React.FC<{ r: number; texto: string; top?: number; size?: number }> = ({ r, texto, top = SLOT, size = 44 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.03, o(r) + 0.3, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 110, right: 110, top, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * 20}px)` }}>
    <div style={{ background: "rgba(255,255,255,0.96)", padding: "10px 24px", fontFamily: MONT, fontWeight: 800, fontSize: size, color: "#111", lineHeight: 1.1, textAlign: "center", boxShadow: "0 12px 30px rgba(0,0,0,0.6)" }}>{texto}</div>
  </div>;
};
// citação em serifa
export const Cita: React.FC<{ r: number; texto: string; quem?: string; top?: number; size?: number }> = ({ r, texto, quem, top = SLOT - 10, size = 50 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.6, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 110, right: 110, top, textAlign: "center", opacity: k }}>
    <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: size, lineHeight: 1.1, color: "#fff", textShadow: SOMBRA }}>“{texto}”</div>
    {quem && <div style={{ marginTop: 6, fontFamily: COURIER, fontWeight: 700, fontSize: 26, color: "#ddd", letterSpacing: "0.08em" }}>{quem}</div>}
  </div>;
};
// relógio digital grande
export const Relogio: React.FC<{ r: number; de: string; ate: string; ateR: number; sub: string; top?: number }> = ({ r, de, ate, ateR, sub, top = 470 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.05, o(r) + 0.3, Easing.out(Easing.back(1.4)));
  if (k <= 0) return null;
  const [h0, m0] = de.split(":").map(Number), [h1, m1] = ate.split(":").map(Number);
  const a = h0 * 60 + m0, b = h1 * 60 + m1;
  const v = Math.round(interpolate(t, [o(r), o(ateR)], [a, b], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const hh = String(Math.floor(v / 60)).padStart(2, "0"), mm = String(v % 60).padStart(2, "0");
  return <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", opacity: Math.min(1, k * 1.4), transform: `scale(${0.85 + 0.15 * k})` }}>
    <div style={{ display: "inline-block", border: `6px solid ${VERM}`, background: "rgba(0,0,0,0.75)", padding: "10px 46px", fontFamily: MONT, fontWeight: 800, fontSize: 200, color: "#fff", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
      {hh}<span style={{ opacity: Math.floor(t * 2) % 2 ? 1 : 0.25 }}>:</span>{mm}</div>
    <div style={{ marginTop: 22, fontFamily: COURIER, fontWeight: 700, fontSize: 40, letterSpacing: "0.12em", color: "#fff", textShadow: SOMBRA }}>{sub}</div>
  </div>;
};
// volta no tempo: linhas de fita, tremor e contador de ano/dia correndo para trás
export const Rebobina: React.FC<{ r: number; dur?: number; de: number; ate: number; fmt: (n: number) => string; sub: string }> = ({ r, dur = 2, de, ate, fmt, sub }) => {
  const { t, f, o } = useT();
  if (t < o(r)) return null;
  const k = lin(t, o(r), o(r) + dur * 0.85, Easing.inOut(Easing.cubic));
  const ativo = t < o(r) + dur;
  const v = Math.round(de + (ate - de) * k);
  return <>
    {ativo && <AbsoluteFill style={{ background: `repeating-linear-gradient(0deg, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.07) 2px, transparent 2px, transparent ${6 + (f % 3)}px)`, mixBlendMode: "screen" }} />}
    {ativo && <div style={{ position: "absolute", left: 0, right: 0, top: 300 + ((f * 37) % 700), height: 26, background: "rgba(255,255,255,0.18)", filter: "blur(4px)" }} />}
    <div style={{ position: "absolute", left: 0, right: 0, top: 520, textAlign: "center" }}>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 64, color: "#fff", opacity: ativo ? (Math.floor(t * 4) % 2 ? 1 : 0.4) : 0, letterSpacing: "0.1em" }}>◀◀ REBOBINANDO</div>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 230, color: "#fff", textShadow: SOMBRA, fontVariantNumeric: "tabular-nums", lineHeight: 1.05, transform: `translateX(${ativo ? Math.sin(f * 2.1) * 6 : 0}px)` }}>{fmt(v)}</div>
      <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 40, letterSpacing: "0.1em", color: "#fff", opacity: lin(t, o(r) + dur * 0.8, o(r) + dur), textShadow: SOMBRA }}>{sub}</div>
    </div>
  </>;
};
// única entrada grande da marca
export const Marca: React.FC<{ r: number }> = ({ r }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.6, Easing.out(Easing.back(1.3)));
  const l = lin(t, o(r) + 0.4, o(r) + 1.0, Easing.inOut(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 0, right: 0, top: 500, textAlign: "center", opacity: Math.min(1, k * 1.3) }}>
    <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 190, letterSpacing: "0.12em", color: "#fff", transform: `scale(${1.2 - 0.2 * k})`, textShadow: "0 8px 40px rgba(0,0,0,0.9)" }}>ÁLIBI</div>
    <div style={{ height: 6, width: 420 * l, margin: "6px auto 26px", background: VERM }} />
    <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 44, color: "#fff", opacity: l, letterSpacing: "0.04em" }}>Casos reais. Fatos apurados.</div>
  </div>;
};
// números grandes lado a lado no slot (ex.: 13 MORTOS · 32 FERIDOS)
export const Numeros: React.FC<{ itens: { r: number; v: number; rot: string }[]; top?: number; size?: number }> = ({ itens, top = 965, size = 96 }) => {
  const { t, o } = useT();
  return <div style={{ position: "absolute", left: 110, right: 110, top, display: "flex", justifyContent: "center", gap: 70 }}>
    {itens.map((it, i) => {
      const k = lin(t, o(it.r), o(it.r) + 0.8, Easing.out(Easing.cubic));
      if (t < o(it.r) - 0.05) return null;
      return <div key={i} style={{ textAlign: "center" }}>
        <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: size, lineHeight: 1, color: "#fff", textShadow: SOMBRA, fontVariantNumeric: "tabular-nums" }}>{Math.round(it.v * k)}</div>
        <div style={{ marginTop: 4, background: VERM, padding: "4px 14px", fontFamily: MONT, fontWeight: 800, fontSize: 28, color: "#fff", letterSpacing: "0.06em" }}>{it.rot}</div>
      </div>;
    })}
  </div>;
};
// tela dividida, mesmo peso para os dois lados
export const Divide: React.FC<{ a: { r: number; tit: string; txt: string }; b: { r: number; tit: string; txt: string } }> = ({ a, b }) => {
  const { t, o } = useT();
  const lado = (s: { r: number; tit: string; txt: string }, i: number) => {
    const k = lin(t, o(s.r), o(s.r) + 0.4, Easing.out(Easing.cubic));
    return <div style={{ flex: 1, opacity: k, transform: `translateY(${(1 - k) * 40}px)`, background: "rgba(10,10,11,0.82)", border: `3px solid ${i ? "#fff" : VERM}`, padding: "34px 24px", textAlign: "center", minHeight: 360, boxSizing: "border-box" }}>
      <div style={{ display: "inline-block", background: i ? "#fff" : VERM, color: i ? "#111" : "#fff", fontFamily: MONT, fontWeight: 800, fontSize: 30, padding: "6px 14px", letterSpacing: "0.06em" }}>{s.tit}</div>
      <div style={{ marginTop: 28, fontFamily: MONT, fontWeight: 800, fontSize: 46, lineHeight: 1.12, color: "#fff" }}>{s.txt}</div>
    </div>;
  };
  return <div style={{ position: "absolute", left: 110, right: 110, top: 460, display: "flex", gap: 24 }}>{lado(a, 0)}{lado(b, 1)}</div>;
};
// etapas que acendem em sequência, com linha vermelha correndo (linha do tempo / rota de fuga)
export const Etapas: React.FC<{ itens: { r: number; t: string; s?: string }[]; top?: number; H?: number }> = ({ itens, top = 430, H = 128 }) => {
  const { t, o } = useT();
  const n = itens.length;
  const alt = itens.slice(1).reduce((acc, it) => acc + lin(t, o(it.r) - 0.45, o(it.r), Easing.inOut(Easing.cubic)) * H, 0);
  return <div style={{ position: "absolute", left: 150, right: 110, top }}>
    <div style={{ position: "absolute", left: 28, top: 30, width: 6, height: (n - 1) * H, background: "rgba(255,255,255,0.25)" }} />
    <div style={{ position: "absolute", left: 28, top: 30, width: 6, height: alt, background: VERM }} />
    {itens.map((it, i) => {
      const k = lin(t, o(it.r) - 0.05, o(it.r) + 0.35, Easing.out(Easing.back(1.5)));
      const on = k > 0;
      return <div key={i} style={{ position: "absolute", left: 0, top: i * H, display: "flex", alignItems: "center", gap: 26, opacity: on ? 1 : 0.35 }}>
        <div style={{ width: 62, height: 62, borderRadius: 31, background: on ? VERM : "rgba(255,255,255,0.15)", border: "4px solid #fff", transform: `scale(${on ? 0.8 + 0.2 * k : 0.8})`, boxSizing: "border-box",
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 800, fontSize: 28, color: "#fff" }}>{i + 1}</div>
        <div style={{ transform: `translateX(${(1 - Math.min(1, k)) * 30}px)` }}>
          <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 46, color: "#fff", textShadow: SOMBRA, lineHeight: 1.05 }}>{it.t}</div>
          {it.s && <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 28, color: "#ddd", marginTop: 4 }}>{it.s}</div>}
        </div>
      </div>;
    })}
  </div>;
};
// onda sonora de ligação (gráfico, não é o áudio real); "cortar" achata a onda
export const Onda: React.FC<{ r: number; corta?: number; volta?: number; rotulo?: string; top?: number; alto?: number }> = ({ r, corta, volta, rotulo = "LIGAÇÃO PARA A EMERGÊNCIA", top = 420, alto = 300 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.3);
  const plano = corta !== undefined && t >= o(corta) && (volta === undefined || t < o(volta));
  const bars = 46;
  return <div style={{ position: "absolute", left: 110, right: 110, top, opacity: k }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONT, fontWeight: 800, fontSize: 30, color: "#fff", letterSpacing: "0.06em" }}>
      <span style={{ width: 18, height: 18, borderRadius: 9, background: VERM, opacity: Math.floor(t * 2) % 2 ? 1 : 0.3 }} />{rotulo}</div>
    <div style={{ marginTop: 30, height: alto, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      {Array.from({ length: bars }).map((_, i) => {
        const a = plano ? 0.02 : Math.abs(Math.sin(t * 7.3 + i * 0.7) * Math.sin(t * 2.1 + i * 0.23)) * (0.35 + 0.65 * Math.abs(Math.sin(i * 0.37 + t)));
        return <div key={i} style={{ width: 9, height: Math.max(6, a * (alto - 10)), background: plano ? "rgba(255,255,255,0.5)" : VERM, borderRadius: 4 }} />;
      })}
    </div>
    <div style={{ marginTop: 18, textAlign: "right", fontFamily: SANS, fontWeight: 600, fontSize: 20, color: "rgba(255,255,255,0.6)" }}>representação gráfica · não é o áudio original</div>
  </div>;
};
// envelope de e-mail com data
export const Email: React.FC<{ r: number; ano: string; linhas: [number, string][] }> = ({ r, ano, linhas }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.45, Easing.out(Easing.back(1.4)));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 140, right: 140, top: 400, opacity: Math.min(1, k * 1.4), transform: `scale(${0.85 + 0.15 * k}) rotate(-1.5deg)` }}>
    <div style={{ background: "#F4F1EA", padding: "30px 34px", boxShadow: "0 30px 80px rgba(0,0,0,0.85)", borderTop: `14px solid ${VERM}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: COURIER, fontWeight: 700, fontSize: 30, color: "#444" }}><span>✉ E-MAILS</span><span style={{ color: VERM }}>{ano}</span></div>
      <div style={{ height: 2, background: "#ccc", margin: "16px 0 10px" }} />
      {linhas.map(([lr, s], i) => {
        const kk = lin(t, o(lr), o(lr) + 0.35);
        return <div key={i} style={{ opacity: kk, transform: `translateX(${(1 - kk) * 20}px)`, fontFamily: MONT, fontWeight: 800, fontSize: 44, color: "#111", lineHeight: 1.15, marginTop: 14 }}>{s}</div>;
      })}
    </div>
  </div>;
};
