import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { COURIER, MONT, SANS, SERIF } from "../kit";
import { VERM } from "./tele";

// CARROSSEL TELEJORNAL (Modo Foto, desafio 1-2-3-4): cada foto é um "quadro de reportagem".
// Barra de progresso no topo (estilo stories), foto real emoldurada sobre ela mesma desfocada,
// selo de hora em cima da foto, tarja vermelha com a seção, manchete grande com 1 trecho em destaque.
// Área segura: x 90–990, y 300–1540.
export type CarTeleProps = {
  img: string; ar: number; pos?: string; n: number; total: number; hora: string; sec: string;
  linhas: { t: string; d?: boolean }[]; size?: number; sub?: string; credito: string;
  final?: { pergunta: string; palavra: string; resto: string };
  fim?: string;
};

const W = 900;
export const CarTele: React.FC<CarTeleProps> = ({ img, ar, pos = "50% 35%", n, total, hora, sec, linhas, size = 86, sub, credito, final, fim }) => {
  const src = staticFile(`img/${img}.jpg`);
  const maxH = final ? 520 : 600;
  let w = W, h = W / ar;
  if (h > maxH) { h = maxH; w = h * ar; }
  const top = 450;
  return <AbsoluteFill style={{ background: "#08080A", overflow: "hidden" }}>
    <AbsoluteFill><Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, filter: "blur(44px) brightness(0.38) saturate(0.85)", transform: "scale(1.3)" }} /></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 25%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.92) 80%)" }} />
    {/* linhas de varredura discretas (cara de TV) */}
    <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 2px, transparent 2px, transparent 6px)" }} />

    {/* progresso estilo stories */}
    <div style={{ position: "absolute", left: 90, right: 90, top: 300, display: "flex", gap: 12 }}>
      {Array.from({ length: total }).map((_, i) => <div key={i} style={{ flex: 1, height: 8, borderRadius: 4, background: i < n ? VERM : "rgba(255,255,255,0.28)" }} />)}
    </div>
    {/* selo */}
    <div style={{ position: "absolute", left: 90, right: 90, top: 340, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 46, letterSpacing: "0.1em", color: "#fff" }}>ÁLIBI</span>
        <span style={{ display: "flex", alignItems: "center", gap: 10, background: VERM, padding: "6px 14px", fontFamily: MONT, fontWeight: 800, fontSize: 26, color: "#fff", letterSpacing: "0.06em" }}>
          <span style={{ width: 12, height: 12, borderRadius: 6, background: "#fff" }} />URGENTE</span>
      </div>
      <span style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 34, color: "#fff", letterSpacing: "0.08em" }}>{n}/{total}</span>
    </div>

    {/* foto emoldurada */}
    <div style={{ position: "absolute", left: (1080 - w) / 2, top: top + (maxH - h) / 2, width: w, height: h, overflow: "hidden", outline: "4px solid rgba(255,255,255,0.9)", boxShadow: "0 30px 90px rgba(0,0,0,0.9)" }}>
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, filter: "contrast(1.06)" }} />
      <div style={{ position: "absolute", left: 0, bottom: 0, background: "rgba(0,0,0,0.78)", padding: "8px 16px", fontFamily: COURIER, fontWeight: 700, fontSize: 28, color: "#fff", letterSpacing: "0.06em", borderTop: `4px solid ${VERM}` }}>{hora}</div>
    </div>
    <div style={{ position: "absolute", right: 90, top: top + maxH + 8, fontFamily: SANS, fontWeight: 600, fontSize: 18, color: "rgba(255,255,255,0.6)" }}>{credito}</div>

    {/* tarja + manchete */}
    <div style={{ position: "absolute", left: 0, right: 0, top: top + maxH + 50 }}>
      <div style={{ marginLeft: 90, marginRight: 90, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ background: "#fff", padding: "6px 16px", fontFamily: MONT, fontWeight: 800, fontSize: 28, color: VERM, letterSpacing: "0.05em" }}>{sec}</div>
        {!final && !fim && <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 32, color: "#fff", display: "flex", alignItems: "center", gap: 10, paddingBottom: 4 }}>arrasta <span style={{ fontSize: 44, color: VERM, lineHeight: 0.8 }}>→</span></div>}
      </div>
      <div style={{ height: 10, background: `linear-gradient(90deg, ${VERM} 0%, ${VERM} 80%, #8E0F14 100%)`, marginTop: 0 }} />
      <div style={{ marginLeft: 90, marginRight: 90, marginTop: 26 }}>
        {linhas.map((l, i) => <div key={i} style={{ display: "flex" }}>
          <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: size, lineHeight: 1.06, color: l.d ? "#111" : "#fff", background: l.d ? "#fff" : "none", padding: l.d ? "2px 16px 8px" : "0 0 2px", margin: l.d ? "8px 0" : 0, boxShadow: l.d ? `-10px 0 0 ${VERM}` : "none", textShadow: l.d ? "none" : "0 4px 22px rgba(0,0,0,0.95)" }}>{l.t}</div>
        </div>)}
        {sub && <div style={{ marginTop: 18, fontFamily: SANS, fontWeight: 600, fontSize: 38, lineHeight: 1.25, color: "rgba(255,255,255,0.88)" }}>{sub}</div>}
        {fim && <div style={{ marginTop: 26, padding: "18px 24px", borderLeft: `10px solid ${VERM}`, background: "rgba(255,255,255,0.1)", fontFamily: SANS, fontWeight: 800, fontSize: 36, color: "#fff" }}>{fim}</div>}
        {final && <div style={{ marginTop: 26, padding: "22px 26px", borderLeft: `10px solid ${VERM}`, background: "rgba(255,255,255,0.1)" }}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 40, color: "#fff", lineHeight: 1.2 }}>{final.pergunta}</div>
          <div style={{ marginTop: 10, fontFamily: SANS, fontWeight: 800, fontSize: 40, color: "#fff", lineHeight: 1.2 }}>Comenta <span style={{ background: VERM, padding: "0 12px" }}>{final.palavra}</span> {final.resto}</div>
        </div>}
      </div>
    </div>
  </AbsoluteFill>;
};
