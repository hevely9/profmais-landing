import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

// Stories "caso novo no perfil" (1080x1920, PNG). Área segura: 250–1680 (topo e barra de resposta do app livres).
export type StoryP = { img: string; ar: number; pos?: string; linhas: [string, boolean][][]; sub: string; dur: string; local: string; credito: string };

const VERM = "#D7192A", OSSO = "#F1ECE2";

export const Story: React.FC<StoryP> = ({ img, ar, pos = "50% 35%", linhas, sub, dur, local, credito }) => {
  const src = staticFile(`img/${img}`);
  const W = 940, H = Math.min(640, W / ar) < 560 ? 560 : Math.min(640, W / ar);
  return <AbsoluteFill style={{ background: "#070707", overflow: "hidden" }}>
    <Img src={src} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(46px) brightness(0.28) saturate(0.7)", transform: "scale(1.3)" }} />
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 45% at 50% 58%, rgba(215,25,42,0.28) 0%, transparent 70%), linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0.8) 100%)` }} />

    <div style={{ position: "absolute", left: 70, right: 70, top: 250, bottom: 240, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      {/* perfil */}
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 104, height: 104, borderRadius: "50%", padding: 5, background: `linear-gradient(135deg, ${VERM}, #6b0a12)` }}>
          <Img src={staticFile("img/perfil.png")} style={{ width: "100%", height: "100%", borderRadius: "50%", border: "4px solid #070707", objectFit: "cover", boxSizing: "border-box" }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "Playfair", fontWeight: 900, fontSize: 50, color: OSSO, letterSpacing: "0.04em", lineHeight: 1 }}>ÁLIBI</div>
          <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 30, color: "rgba(241,236,226,0.6)", marginTop: 6 }}>@alibi.criminal</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, background: VERM, padding: "12px 22px", borderRadius: 40 }}>
          <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#fff", boxShadow: "0 0 0 6px rgba(255,255,255,0.25)" }} />
          <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 28, color: "#fff", letterSpacing: "0.08em" }}>NOVO</div>
        </div>
      </div>

      {/* manchete */}
      <div>
        <div style={{ fontFamily: "Courier", fontWeight: 700, fontSize: 30, color: VERM, letterSpacing: "0.28em", marginBottom: 22 }}>CASO NOVO NO PERFIL</div>
        {linhas.map((l, i) => <div key={i} style={{ fontFamily: "Mont", fontWeight: 800, fontSize: 84, lineHeight: 1.12, color: OSSO, textTransform: "uppercase" }}>
          {l.map(([w, d], j) => <span key={j} style={d ? { background: VERM, color: "#fff", padding: "0 14px", marginRight: 6, boxDecorationBreak: "clone" } : { marginRight: 22 }}>{w}</span>)}
        </div>)}
      </div>

      {/* "vídeo" */}
      <div>
        <div style={{ position: "relative", width: W, height: H, borderRadius: 26, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.85), 0 0 0 3px rgba(255,255,255,0.9)" }}>
          <Img src={src} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(24px) brightness(0.5)", transform: "scale(1.2)" }} />
          <Img src={src} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", objectPosition: pos }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.75) 100%)" }} />
          <div style={{ position: "absolute", left: "50%", top: "50%", width: 150, height: 150, marginLeft: -75, marginTop: -75, borderRadius: "50%", background: "rgba(0,0,0,0.45)", border: "5px solid #fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 0, height: 0, borderTop: "34px solid transparent", borderBottom: "34px solid transparent", borderLeft: "56px solid #fff", marginLeft: 12 }} />
          </div>
          <div style={{ position: "absolute", left: 24, top: 24, background: VERM, color: "#fff", fontFamily: "Inter", fontWeight: 800, fontSize: 24, letterSpacing: "0.1em", padding: "8px 16px" }}>CASO REAL</div>
          <div style={{ position: "absolute", left: 26, bottom: 24, fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: "#fff" }}>📍 {local}</div>
          <div style={{ position: "absolute", right: 24, bottom: 22, background: "rgba(0,0,0,0.75)", color: "#fff", fontFamily: "Inter", fontWeight: 800, fontSize: 30, padding: "6px 14px", borderRadius: 8 }}>{dur}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
          <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 36, color: OSSO, lineHeight: 1.25, maxWidth: 860 }}>{sub}</div>
        </div>
        <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 18, color: "rgba(241,236,226,0.45)", marginTop: 8 }}>{credito}</div>
      </div>

      {/* CTA */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <div style={{ background: VERM, color: "#fff", fontFamily: "Mont", fontWeight: 800, fontSize: 46, padding: "26px 56px", borderRadius: 60, boxShadow: "0 16px 40px rgba(215,25,42,0.45)", letterSpacing: "0.02em" }}>▶  ASSISTA NO PERFIL</div>
        <div style={{ fontFamily: "Courier", fontWeight: 700, fontSize: 24, color: "rgba(241,236,226,0.55)", letterSpacing: "0.3em" }}>TODA HISTÓRIA TEM UM ÁLIBI</div>
      </div>
    </div>
  </AbsoluteFill>;
};

export const STORIES: Record<string, StoryP> = {
  "Story-Kremer": {
    img: "pr-kremer.jpg", ar: 736 / 800, pos: "50% 30%",
    linhas: [[["Policial", false], ["da", false], ["PRF", false]], [["é", false], ["ATROPELADO", true]], [["em", false], ["blitz", false], ["da", false], ["Lei", false], ["Seca", false]]],
    sub: "Anderson Kremer, 48 anos, não resistiu.", dur: "0:44", local: "Paranaguá (PR)", credito: "Foto: reprodução",
  },
  "Story-Posse": {
    img: "go-wem.jpg", ar: 1270 / 1706, pos: "50% 30%",
    linhas: [[["Ele", false], ["ia", false]], [["apresentar", false]], [["o", false], ["TCC", true]]],
    sub: "Foi morto em casa, 4 dias antes. A ex é a principal suspeita.", dur: "2:41", local: "Posse (GO)", credito: "Foto: reprodução · Metrópoles",
  },
  "Story-Olinda": {
    img: "ol-entrev-still.jpg", ar: 1, pos: "50% 40%",
    linhas: [[["“Me", false], ["apaixonei", false]], [["POR ELA”", true]]],
    sub: "Suspeito de matar a própria irmã numa padaria fala ao ser preso.", dur: "1:24", local: "Olinda (PE)", credito: "Imagem: reprodução · TV Jornal / SBT",
  },
};
