import React from "react";
import { AbsoluteFill, Easing, Img, staticFile } from "remotion";
import palavras from "../../public/palavras-cp.json";
import { C, COURIER, Clip, MONT, Plano, Reel, SANS, SERIF, SOMBRA, lin, mkCtx, useT } from "../kit";

// ÁLIBI · CHACINA DE CAMPINAS (31/12/2016) — formato "série documental".
// Contado pelo lado da Isamara: os avisos, o plano, a noite e o que ficou. Sem imagem da criança, sem cena violenta,
// sem corpo. Fotos: reproduções de redes sociais/imprensa usadas em reportagens. Trilha original sintetizada.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxCP = mkCtx({
  caso: "", audio: "cp-voz", trilha: "cp-trilha", words: (palavras as Ws).words, lead: 0, fimVozRaw: 148.6, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  semLegenda: [[9.7, 15.4]],
  chave: /^(cinco|isamara|ninguém|parar|2016|campinas|meia-noite|41|sidnei|46|nunca|2005|boletins|agressão|ameaça|guarda|planejou|cartas|áudios|maria|penha|mulheres|natal|ano|série|muro|fogos|banheiro|polícia|tarde|doze|nove|julgamento|arma|feminicídio|avisos)/i,
  sfx: [{ src: "carimbo", r: 48.6, vol: 0.3 }, { src: "carimbo", r: 49.7, vol: 0.3 }, { src: "carimbo", r: 124.9, vol: 0.3 }, { src: "carimbo", r: 135.2, vol: 0.35 }],
});

const CR = "Reprodução · redes sociais / imprensa";
const Cr: React.FC<{ t?: string }> = ({ t = CR }) => <div style={{ position: "absolute", right: 120, top: 1262, fontFamily: SANS, fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;
const VERM = "#E50914";

// ── visual de série: faixas de cinema + correção de cor ──
const Cinema: React.FC = () => <>
  <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,30,40,0.25), rgba(40,10,0,0.18))", mixBlendMode: "soft-light" }} />
  <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 120, background: "#000" }} />
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: "#000" }} />
</>;

// foto num quadro largo (sem ampliar demais) sobre ela mesma desfocada, com movimento de câmera
const Tela: React.FC<{ src: string; r: [number, number]; pos?: string; z?: [number, number]; dx?: number; a?: number; pb?: boolean; noite?: boolean }> =
  ({ src, r, pos = "50% 40%", z = [1.0, 1.1], dx = 30, a = 0.35, pb = false, noite = false }) => {
  const { t } = useT();
  const k = lin(t, r[0], r[1], Easing.linear);
  const filtro = noite ? "brightness(0.62) saturate(0.7) hue-rotate(190deg) contrast(1.15)" : pb ? "grayscale(1) contrast(1.15) brightness(0.9)" : "contrast(1.08) saturate(0.85)";
  const f = staticFile(`img/${src}.jpg`);
  return <>
    <AbsoluteFill><Img src={f} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(40px) brightness(0.32) ${pb || noite ? "grayscale(0.8)" : ""}`, transform: "scale(1.3)" }} /></AbsoluteFill>
    <div style={{ position: "absolute", left: 0, top: 200, width: 1080, height: 1060, overflow: "hidden", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 9%, #000 86%, transparent 100%)" }}>
      <Img src={f} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, filter: filtro, transform: `scale(${z[0] + (z[1] - z[0]) * k}) translateX(${(k - 0.5) * dx}px)` }} />
    </div>
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${a + 0.15}) 0%, rgba(0,0,0,${a * 0.6}) 40%, rgba(0,0,0,${a + 0.3}) 100%)` }} />
  </>;
};
const Entra: React.FC<{ r: number; children: React.ReactNode; top: number; d?: number }> = ({ r, children, top, d = 0.45 }) => {
  const { t } = useT();
  const k = lin(t, r - 0.05, r + d, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 60, right: 60, top, textAlign: "center", opacity: k, filter: `blur(${(1 - k) * 8}px)`, transform: `translateY(${(1 - k) * 24}px)` }}>{children}</div>;
};
const T1: React.FC<{ children: React.ReactNode; size?: number; cor?: string }> = ({ children, size = 84, cor = C.osso }) =>
  <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: cor, textShadow: SOMBRA, letterSpacing: "0.01em" }}>{children}</div>;
const T2: React.FC<{ children: React.ReactNode; size?: number; cor?: string }> = ({ children, size = 34, cor = C.osso }) =>
  <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: size, letterSpacing: "0.22em", color: cor, textShadow: SOMBRA }}>{children}</div>;
const Nome: React.FC<{ r: number; nome: string; info: string; top?: number }> = ({ r, nome, info, top = 1030 }) => {
  const { t } = useT();
  const k = lin(t, r - 0.05, r + 0.5, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 80, top, opacity: k }}>
    <div style={{ width: 120 * k, height: 5, background: VERM, marginBottom: 14 }} />
    <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 64, color: C.osso, textShadow: SOMBRA, transform: `translateX(${(1 - k) * -40}px)` }}>{nome}</div>
    <div style={{ fontFamily: MONT, fontWeight: 300, fontSize: 32, color: C.osso, letterSpacing: "0.12em", marginTop: 6, textShadow: SOMBRA }}>{info}</div>
  </div>;
};

// cartela de capítulo (entra sobre a cena, fica ~2,4 s)
const Capitulo: React.FC<{ r: number; n: string; titulo: string }> = ({ r, n, titulo }) => {
  const { t } = useT();
  const a = lin(t, r, r + 0.6, Easing.out(Easing.cubic)), b = lin(t, r + 2.4, r + 3.0);
  const k = a * (1 - b);
  if (k <= 0) return null;
  return <AbsoluteFill style={{ background: `rgba(0,0,0,${0.55 * k})`, alignItems: "center", justifyContent: "center", opacity: k }}>
    <div style={{ textAlign: "center", marginTop: -200 }}>
      <T2 cor={VERM} size={30}>CAPÍTULO {n}</T2>
      <div style={{ width: 380 * a, height: 2, background: C.osso, margin: "22px auto" }} />
      <T1 size={110}>{titulo}</T1>
    </div>
  </AbsoluteFill>;
};

// ── abertura da série ──
const Abertura: React.FC = () => {
  const { t } = useT();
  const s = t - 9.7;
  const logo = lin(s, 0.9, 1.6, Easing.out(Easing.cubic)), brilho = lin(s, 1.0, 2.2);
  const tit = lin(s, 3.2, 3.9, Easing.out(Easing.cubic));
  const sai = lin(s, 5.2, 5.7);
  return <AbsoluteFill style={{ background: "#000", opacity: 1 - sai }}>
    <AbsoluteFill style={{ opacity: 0.35 * lin(s, 0, 1.5) }}><Img src={staticFile("img/cp-casa.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.35) saturate(0.4) hue-rotate(190deg) blur(2px)", transform: `scale(${1.25 - 0.1 * lin(s, 0, 5.7, Easing.linear)})` }} /></AbsoluteFill>
    <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", opacity: logo * (1 - tit * 0.3) }}>
      <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 150, letterSpacing: "0.12em", color: VERM, textShadow: `0 0 ${40 * logo}px rgba(229,9,20,0.6)`, transform: `scale(${1.3 - 0.3 * logo})`, display: "inline-block", position: "relative", overflow: "hidden" }}>
        ÁLIBI
        <div style={{ position: "absolute", top: 0, bottom: 0, width: 120, left: `${-20 + brilho * 140}%`, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)", transform: "skewX(-20deg)" }} />
      </div>
      <div style={{ marginTop: 10, opacity: lin(s, 1.6, 2.3) }}><T2 size={28}>UMA SÉRIE DOCUMENTAL</T2></div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 960, textAlign: "center", opacity: tit, transform: `scale(${1.15 - 0.15 * tit})`, filter: `blur(${(1 - tit) * 10}px)` }}>
      <T1 size={150}>A VIRADA</T1>
      <div style={{ marginTop: 18 }}><T2 size={30}>CAMPINAS · 31.12.2016</T2></div>
    </div>
  </AbsoluteFill>;
};

// ── boletins de ocorrência caindo um a um ──
const Boletins: React.FC<{ r: number; passo?: number; top?: number; anos?: boolean }> = ({ r, passo = 0.55, top = 330, anos = false }) => {
  const { t } = useT();
  const n = Math.min(5, Math.max(0, Math.floor((t - r) / passo) + 1));
  return <>
    {Array.from({ length: 5 }).map((_, i) => {
      const k = lin(t, r + i * passo, r + i * passo + 0.3, Easing.out(Easing.back(1.4)));
      if (k <= 0) return null;
      const rot = [-6, 4, -2, 7, -3][i];
      return <div key={i} style={{ position: "absolute", left: 150 + i * 22, top: top + i * 34, width: 700, height: 620, background: "#EFE9DC", boxShadow: "0 25px 60px rgba(0,0,0,0.75)", transform: `rotate(${rot}deg) translateY(${(1 - k) * -500}px)`, opacity: Math.min(1, k * 2), padding: 40, boxSizing: "border-box", fontFamily: COURIER, color: "#1A1714" }}>
        <div style={{ fontWeight: 700, fontSize: 24, letterSpacing: "0.1em" }}>POLÍCIA CIVIL · ESTADO DE SÃO PAULO</div>
        <div style={{ fontWeight: 700, fontSize: 44, marginTop: 18 }}>BOLETIM DE OCORRÊNCIA</div>
        {[0, 1, 2, 3, 4, 5].map((j) => <div key={j} style={{ height: 14, background: "rgba(26,23,20,0.18)", marginTop: 26, width: `${[92, 80, 88, 60, 85, 70][j]}%` }} />)}
        <div style={{ position: "absolute", right: 40, bottom: 34, fontWeight: 700, fontSize: 30 }}>{i + 1} / 5</div>
      </div>;
    })}
    <div style={{ position: "absolute", left: 0, right: 0, top: 1060, textAlign: "center" }}>
      <span style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 120, color: VERM, textShadow: SOMBRA }}>{n}</span>
      <span style={{ fontFamily: MONT, fontWeight: 800, fontSize: 40, color: C.osso, letterSpacing: "0.15em", marginLeft: 20, textShadow: SOMBRA }}>{anos ? "BOs · 2005 → 2015" : "AVISOS"}</span>
    </div>
  </>;
};

// ── carimbo de cena ──
const Selo: React.FC<{ r: number; texto: string; top: number; rot?: number; size?: number; cor?: string }> = ({ r, texto, top, rot = -7, size = 70, cor = VERM }) => {
  const { t } = useT();
  const k = lin(t, r - 0.02, r + 0.18, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center" }}>
    <span style={{ display: "inline-block", border: `7px solid ${cor}`, color: cor, padding: "6px 26px", fontFamily: MONT, fontWeight: 800, fontSize: size, letterSpacing: "0.06em", transform: `rotate(${rot}deg) scale(${2.2 - 1.2 * k})`, opacity: k, background: "rgba(0,0,0,0.25)", textShadow: "0 2px 10px rgba(0,0,0,0.6)" }}>{texto}</span>
  </div>;
};

// ── relógio da virada ──
const Relogio: React.FC<{ r: number; h0: [number, number, number]; top?: number; cor?: string }> = ({ r, h0, top = 520, cor = C.osso }) => {
  const { t } = useT();
  const total = h0[0] * 3600 + h0[1] * 60 + h0[2] + Math.max(0, Math.floor((t - r) * 2));
  const hh = Math.floor(total / 3600) % 24, mm = Math.floor(total / 60) % 60, ss = total % 60;
  const p = (x: number) => String(x).padStart(2, "0");
  const pisca = Math.floor(t * 2) % 2 === 0;
  return <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", fontFamily: COURIER, fontWeight: 700, fontSize: 190, color: cor, textShadow: `0 0 40px ${cor === VERM ? "rgba(229,9,20,0.6)" : "rgba(255,255,255,0.25)"}`, letterSpacing: "0.02em" }}>
    {p(hh)}<span style={{ opacity: pisca ? 1 : 0.2 }}>:</span>{p(mm)}<span style={{ fontSize: 90, opacity: 0.7 }}>:{p(ss)}</span>
  </div>;
};

// ── fogos no céu (partículas) ──
const Fogos: React.FC<{ r: number; flashes?: boolean }> = ({ r, flashes = false }) => {
  const { t } = useT();
  const bursts = [[0.2, 300, 420, "#FFD27A"], [0.9, 760, 360, "#FF6A6A"], [1.6, 520, 520, "#9AD0FF"], [2.4, 220, 600, "#FFFFFF"], [3.0, 860, 480, "#FFD27A"], [3.7, 450, 330, "#FF9A5A"]] as const;
  const f = flashes ? Math.max(0, 1 - ((t - r) % 0.7) / 0.12) * (t > r ? 0.18 : 0) : 0;
  return <>
    {bursts.map(([d, x, y, c], i) => {
      const s = t - r - d;
      if (s < 0 || s > 1.8) return null;
      const k = lin(s, 0, 1.2, Easing.out(Easing.cubic)), fade = 1 - lin(s, 0.6, 1.8);
      return <div key={i} style={{ position: "absolute", left: x, top: y }}>
        <div style={{ position: "absolute", left: -260, top: -260, width: 520, height: 520, borderRadius: 260, background: `radial-gradient(circle, ${c}55 0%, transparent 60%)`, opacity: fade * (1 - k * 0.5) }} />
        {Array.from({ length: 40 }).map((_, j) => {
          const ang = (j / 40) * Math.PI * 2 + i, rad = (150 + (j % 3) * 40) * k;
          const x0 = Math.cos(ang) * rad, y0 = Math.sin(ang) * rad + 70 * s * s;
          return <div key={j} style={{ position: "absolute", left: x0, top: y0, width: 46 * k, height: 5, borderRadius: 3, transformOrigin: "left center", transform: `rotate(${ang + Math.PI}rad)`, background: `linear-gradient(90deg, #fff, ${c} 30%, transparent)`, opacity: fade, boxShadow: `0 0 12px ${c}` }} />;
        })}
      </div>;
    })}
    <AbsoluteFill style={{ background: `rgba(255,240,220,${f})` }} />
  </>;
};

// ── carta com linhas tarjadas e marcações ──
const Carta: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  const linhas = [88, 72, 94, 65, 90, 78, 84, 58, 92, 70];
  return <div style={{ position: "absolute", left: 130, top: 300, width: 820, height: 900, background: "#F1EBDD", transform: "rotate(-2deg)", boxShadow: "0 30px 80px rgba(0,0,0,0.85)", padding: "60px 56px", boxSizing: "border-box" }}>
    <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 44, color: "#2A241D" }}>Cartas e áudios</div>
    <div style={{ fontFamily: COURIER, fontSize: 24, color: "#5A5045", marginTop: 6 }}>enviados a amigos antes do crime · conteúdo resumido</div>
    {linhas.map((w, i) => {
      const k = lin(t, r + 0.4 + i * 0.25, r + 0.7 + i * 0.25, Easing.out(Easing.cubic));
      return <div key={i} style={{ height: 26, marginTop: 30, width: `${w * k}%`, background: i % 3 === 1 ? "#141210" : "rgba(42,36,29,0.28)" }} />;
    })}
  </div>;
};
const Etiqueta: React.FC<{ r: number; texto: string; top: number; left?: number }> = ({ r, texto, top, left = 90 }) => {
  const { t } = useT();
  const k = lin(t, r - 0.05, r + 0.35, Easing.out(Easing.back(1.6)));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left, top, transform: `scale(${k}) rotate(-2deg)`, transformOrigin: "left center", background: VERM, color: "#fff", fontFamily: MONT, fontWeight: 800, fontSize: 40, padding: "10px 22px", boxShadow: "0 12px 30px rgba(0,0,0,0.6)" }}>{texto}</div>;
};

// ── calendário: Natal riscado, Réveillon marcado ──
const Calendario: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  const risca = lin(t, r + 0.9, r + 1.4), circ = lin(t, r + 4.0, r + 4.8);
  const dia = (n: string, l: string, x: number) => <div style={{ position: "absolute", left: x, top: 420, width: 360, height: 420, background: "#F1EBDD", boxShadow: "0 25px 60px rgba(0,0,0,0.8)", textAlign: "center" }}>
    <div style={{ background: VERM, color: "#fff", fontFamily: MONT, fontWeight: 800, fontSize: 36, padding: 14, letterSpacing: "0.15em" }}>DEZ · 2016</div>
    <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 200, color: "#1A1714", lineHeight: 1.1 }}>{n}</div>
    <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 32, color: "#5A5045", letterSpacing: "0.1em" }}>{l}</div>
  </div>;
  return <>
    {dia("25", "NATAL", 90)}
    {dia("31", "RÉVEILLON", 630)}
    <svg width="1080" height="1920" style={{ position: "absolute", left: 0, top: 0 }}>
      <line x1={110} y1={460} x2={110 + 320 * risca} y2={460 + 360 * risca} stroke={VERM} strokeWidth={16} strokeLinecap="round" />
      <ellipse cx={810} cy={630} rx={230} ry={270} fill="none" stroke={VERM} strokeWidth={12} strokeDasharray={1600} strokeDashoffset={1600 * (1 - circ)} />
    </svg>
  </>;
};

// ── número de série raspado ──
const Serie: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  const k = lin(t, r + 1.6, r + 2.8);
  const num = "Nº SÉRIE  KS471903";
  return <div style={{ position: "absolute", left: 90, right: 90, top: 520, height: 360, background: "linear-gradient(135deg, #3A3D42, #1C1E21 60%, #2C2F33)", borderRadius: 18, boxShadow: "0 30px 80px rgba(0,0,0,0.85), inset 0 2px 0 rgba(255,255,255,0.15)", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 60, top: 140, fontFamily: COURIER, fontWeight: 700, fontSize: 50, color: "#B8BDC4", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>{num}</div>
    <div style={{ position: "absolute", left: 340, top: 120, height: 110, width: 560 * k, background: "repeating-linear-gradient(100deg, #8D9299 0 3px, #55595F 3px 7px, #A6ABB2 7px 9px)", filter: "blur(0.6px)" }} />
    <div style={{ position: "absolute", left: 60, bottom: 30, fontFamily: MONT, fontWeight: 800, fontSize: 26, color: "#7E838A", letterSpacing: "0.2em" }}>ILUSTRAÇÃO</div>
  </div>;
};

// ── chamada para a polícia ──
const Ligacao: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  const k = lin(t, r, r + 0.5, Easing.out(Easing.cubic));
  return <div style={{ position: "absolute", left: 250, top: 300, width: 580, height: 900, borderRadius: 60, background: "#0E0F12", border: "6px solid #2A2C31", boxShadow: "0 30px 90px rgba(0,0,0,0.9)", opacity: k, transform: `translateY(${(1 - k) * 60}px)`, textAlign: "center" }}>
    <div style={{ marginTop: 150, fontFamily: SANS, fontWeight: 600, fontSize: 34, color: "#9AA0A6" }}>chamando…</div>
    <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 150, color: "#fff", marginTop: 20 }}>190</div>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 32, color: "#9AA0A6" }}>Polícia Militar</div>
    <div style={{ margin: "140px auto 0", width: 150, height: 150, borderRadius: 75, background: "#E53935", transform: `scale(${1 + 0.06 * Math.sin(t * 8)})`, boxShadow: `0 0 0 ${20 + 14 * Math.sin(t * 8)}px rgba(229,57,53,0.25)` }} />
  </div>;
};

// ── velas em memória (12), 9 mulheres em vermelho ──
const Velas: React.FC<{ r: number; nove?: number }> = ({ r, nove }) => {
  const { t } = useT();
  return <div style={{ position: "absolute", left: 90, right: 90, top: 380, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", rowGap: 70 }}>
    {Array.from({ length: 12 }).map((_, i) => {
      const k = lin(t, r + i * 0.28, r + i * 0.28 + 0.4, Easing.out(Easing.cubic));
      const mulher = nove !== undefined && t >= nove + i * 0.08 && i < 9;
      const cor = mulher ? VERM : "#FFC872";
      const fl = 1 + 0.08 * Math.sin(t * 13 + i * 2);
      return <div key={i} style={{ textAlign: "center", opacity: 0.25 + 0.75 * k }}>
        <div style={{ width: 26, height: 44 * fl, margin: "0 auto", borderRadius: "50% 50% 40% 40%", background: `radial-gradient(ellipse at 50% 70%, #fff 0%, ${cor} 45%, transparent 75%)`, opacity: k, boxShadow: `0 0 ${50 * k}px ${cor}` }} />
        <div style={{ width: 54, height: 120, margin: "6px auto 0", background: "linear-gradient(90deg, #CFC6B4, #F3EDE1 50%, #BFB6A4)", borderRadius: 6 }} />
      </div>;
    })}
  </div>;
};

// ── reclassificação: homicídio → feminicídio ──
const Reclass: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  const risca = lin(t, r + 4.6, r + 5.1);
  return <div style={{ position: "absolute", left: 110, top: 330, width: 860, height: 760, background: "#F1EBDD", transform: "rotate(1.5deg)", boxShadow: "0 30px 80px rgba(0,0,0,0.85)", padding: 56, boxSizing: "border-box", fontFamily: COURIER, color: "#1A1714" }}>
    <div style={{ fontWeight: 700, fontSize: 26, letterSpacing: "0.1em" }}>POLÍCIA CIVIL · CAMPINAS</div>
    <div style={{ fontWeight: 700, fontSize: 40, marginTop: 14 }}>INQUÉRITO · TIPIFICAÇÃO</div>
    <div style={{ marginTop: 40, fontSize: 30 }}>Vítimas reclassificadas:</div>
    <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 170, color: VERM, lineHeight: 1 }}>9</div>
    <div style={{ position: "relative", display: "inline-block", fontWeight: 700, fontSize: 64, marginTop: 30 }}>
      HOMICÍDIO
      <div style={{ position: "absolute", left: 0, top: "52%", height: 8, width: `${risca * 100}%`, background: VERM }} />
    </div>
  </div>;
};

export const Campinas: React.FC = () => (
  <Reel ctx={ctxCP}>
    {/* GANCHO: os avisos */}
    <Plano r={[0, 5.0]} forte><Tela src="cp-isamara" r={[0, 5]} a={0.55} pb pos="50% 30%" /><Boletins r={0.0} passo={0.5} /></Plano>
    <Plano r={[5.0, 7.8]}><Tela src="cp-isamara" r={[5, 7.8]} pos="50% 30%" z={[1.0, 1.12]} a={0.3} />
      <Entra r={5.1} top={300}><T2 cor={VERM}>ISAMARA AVISOU A POLÍCIA</T2></Entra><Entra r={5.2} top={360}><T1 size={140}>5 VEZES</T1></Entra></Plano>
    <Plano r={[7.8, 9.7]}><Tela src="cp-sidnei" r={[7.8, 9.7]} pb a={0.45} pos="40% 45%" /><Entra r={7.9} top={300}><T1 size={78}>E ninguém conseguiu parar ele.</T1></Entra></Plano>

    {/* ABERTURA */}
    <Plano r={[9.7, 15.4]} soco={false}><Abertura /></Plano>

    {/* 31/12, Campinas */}
    <Plano r={[15.4, 21.2]}><Tela src="cp-casa" r={[15.4, 21.2]} noite z={[1.0, 1.15]} a={0.25} /><Fogos r={16.2} />
      <Entra r={15.6} top={330}><T2 cor={VERM}>31 DE DEZEMBRO DE 2016</T2></Entra><Entra r={18.8} top={390}><T1 size={96}>Campinas, SP</T1></Entra><Cr /></Plano>
    <Plano r={[21.2, 24.2]}><Tela src="cp-casa" r={[21.2, 24.2]} noite a={0.55} /><Relogio r={21.2} h0={[23, 52, 40]} /><Entra r={21.4} top={820}><T2>FALTAVAM POUCOS MINUTOS</T2></Entra></Plano>

    {/* CAPÍTULO 1 — OS AVISOS */}
    <Plano r={[24.2, 30.0]}><Tela src="cp-isamara" r={[24.2, 30]} pos="50% 30%" a={0.3} /><Capitulo r={24.2} n="1" titulo="OS AVISOS" />
      <Nome r={26.0} nome="Isamara Filier" info="41 ANOS · MÃE DO JOÃO VICTOR, 8" /><Cr /></Plano>
    <Plano r={[30.0, 37.5]}><Tela src="cp-sidnei" r={[30, 37.5]} pos="40% 40%" a={0.35} /><Entra r={30.1} top={300}><T2 cor={VERM}>O EX-MARIDO</T2></Entra>
      <Nome r={32.6} nome="Sidnei Ramis de Araújo" info="46 ANOS · TÉCNICO DE LABORATÓRIO" /><Cr /></Plano>
    <Plano r={[37.5, 43.1]}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, overflow: "hidden" }}><Tela src="cp-isamara" r={[37.5, 43.1]} pos="50% 30%" a={0.3} /></div>
      <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, overflow: "hidden" }}><Tela src="cp-sidnei" r={[37.5, 43.1]} pos="35% 40%" a={0.45} pb /></div>
      <div style={{ position: "absolute", left: 534, top: 0, width: 12, height: 1920, background: "#000" }} />
      <Entra r={38.0} top={330}><T1 size={110}>3 ANOS</T1><T2>SEPARADOS</T2></Entra><Entra r={41.0} top={560}><T1 size={70} cor={VERM}>Ele nunca aceitou.</T1></Entra><Cr /></Plano>
    <Plano r={[43.1, 50.9]}><Tela src="cp-isamara" r={[43.1, 50.9]} a={0.65} pb pos="50% 30%" /><Boletins r={45.0} passo={0.55} anos />
      <Selo r={48.6} texto="AGRESSÃO" top={560} rot={-9} /><Selo r={49.7} texto="AMEAÇA" top={700} rot={6} /></Plano>
    <Plano r={[50.9, 57.7]}><Tela src="cp-familia" r={[50.9, 57.7]} a={0.6} pb />
      <Entra r={51.0} top={330}><T2 cor={VERM}>NA JUSTIÇA</T2></Entra><Entra r={52.4} top={400}><T1 size={92}>A disputa pela guarda do filho</T1></Entra>
      <Entra r={55.0} top={720}><T2>E ELE NÃO ACEITAVA TER PERDIDO</T2></Entra><Cr /></Plano>

    {/* CAPÍTULO 2 — O PLANO */}
    <Plano r={[57.7, 60.8]}><Tela src="cp-sidnei" r={[57.7, 60.8]} pb a={0.5} pos="40% 45%" /><Capitulo r={57.7} n="2" titulo="O PLANO" /></Plano>
    <Plano r={[60.8, 69.1]}><Tela src="cp-sidnei" r={[60.8, 69.1]} pb a={0.75} /><Carta r={60.8} />
      <Etiqueta r={65.4} texto="CULPAVA ISAMARA" top={560} /><Etiqueta r={67.0} texto="E A JUSTIÇA" top={660} left={300} /></Plano>
    <Plano r={[69.1, 72.6]}><Tela src="cp-sidnei" r={[69.1, 72.6]} pb a={0.8} />
      <Entra r={69.2} top={330}><T2 cor={VERM}>ATACAVA A</T2></Entra><Entra r={69.9} top={400}><T1 size={110}>Lei Maria da Penha</T1></Entra></Plano>
    <Plano r={[72.6, 75.3]}><Tela src="cp-familia" r={[72.6, 75.3]} pb a={0.45} z={[1.0, 1.1]} /><Entra r={72.7} top={300}><T2 cor={VERM}>O ALVO</T2></Entra><Entra r={73.3} top={360}><T1 size={86}>As mulheres da família</T1></Entra><Cr /></Plano>
    <Plano r={[75.3, 79.3]}><Tela src="cp-casa" r={[75.3, 79.3]} a={0.8} pb /><Calendario r={75.3} /></Plano>
    <Plano r={[79.3, 83.3]}><Tela src="cp-sidnei" r={[79.3, 83.3]} a={0.8} pb /><Serie r={79.3} /><Entra r={81.2} top={940}><T2 cor={VERM}>NÚMERO DE SÉRIE RASPADO</T2></Entra></Plano>

    {/* CAPÍTULO 3 — A VIRADA */}
    <Plano r={[83.3, 89.2]}><Tela src="cp-casa" r={[83.3, 89.2]} noite a={0.3} z={[1.0, 1.12]} /><Capitulo r={83.3} n="3" titulo="A VIRADA" />
      <Entra r={86.4} top={330}><T2>A FESTA DA FAMÍLIA</T2></Entra><Entra r={88.2} top={390}><T1 size={70}>Vila Proost de Souza</T1></Entra><Cr /></Plano>
    <Plano r={[89.2, 95.8]}><Tela src="cp-casa" r={[89.2, 95.8]} noite a={0.6} /><Relogio r={89.2} h0={[23, 55, 10]} cor={VERM} />
      <Entra r={91.8} top={830}><T2>ESTACIONOU O CARRO</T2></Entra><Entra r={93.7} top={890}><T1 size={80}>Pulou o muro.</T1></Entra></Plano>
    <Plano r={[95.8, 99.6]}><Tela src="cp-casa" r={[95.8, 99.6]} noite a={0.65} /><Fogos r={96.0} flashes />
      <Entra r={97.9} top={700}><T1 size={92}>Parecia fogos.</T1></Entra></Plano>
    <Plano r={[99.6, 104.2]}><Tela src="cp-casa" r={[99.6, 104.2]} noite a={0.8} /><Ligacao r={99.6} /></Plano>
    <Plano r={[104.2, 107.3]}><Clip src="cp-rua" r0={104.2} dur={3.1} a={0.25} zoom={[1.0, 1.08]} /><Entra r={105.8} top={330}><T1 size={110}>Já era tarde.</T1></Entra><Cr t="Reprodução · imprensa" /></Plano>
    <Plano r={[107.3, 113.0]}><Tela src="cp-familia" r={[107.3, 113]} a={0.82} pb /><Velas r={107.4} /><Entra r={107.4} top={1100}><T1 size={80}>12 vidas</T1></Entra></Plano>
    <Plano r={[113.0, 118.7]}><Tela src="cp-isamara" r={[113, 118.7]} a={0.82} pb pos="50% 30%" /><Velas r={112.0} nove={115.9} /><Entra r={115.9} top={1100}><T1 size={74} cor={VERM}>9 eram mulheres</T1></Entra></Plano>
    <Plano r={[118.7, 121.8]}><Tela src="cp-sidnei" r={[118.7, 121.8]} pb a={0.7} /><Entra r={119.0} top={330}><T2>ELE TIROU A PRÓPRIA VIDA ALI</T2></Entra></Plano>

    {/* CAPÍTULO 4 — O QUE FICOU */}
    <Plano r={[121.8, 128.6]}><Tela src="cp-casa" r={[121.8, 128.6]} pb a={0.55} /><Capitulo r={121.8} n="4" titulo="O QUE FICOU" />
      <Selo r={124.9} texto="SEM JULGAMENTO" top={700} size={64} /><Entra r={125.4} top={330}><T2>ORIGEM DA ARMA</T2><T1 size={72} cor={VERM}>nunca descoberta</T1></Entra></Plano>
    <Plano r={[128.6, 136.9]}><Tela src="cp-familia" r={[128.6, 136.9]} pb a={0.75} /><Reclass r={129.6} /><Selo r={135.2} texto="FEMINICÍDIO" top={1060} rot={-5} size={78} /></Plano>
    <Plano r={[136.9, 143.2]}><Tela src="cp-isamara" r={[136.9, 143.2]} a={0.55} pos="50% 30%" />
      <Entra r={137.0} top={320}><T1 size={76}>5 boletins</T1></Entra><Entra r={139.3} top={420}><T1 size={76}>1 disputa de guarda</T1></Entra><Entra r={140.9} top={520}><T1 size={76}>Cartas com o plano</T1></Entra></Plano>
    <Plano r={[143.2, 152.5]}><Tela src="cp-isamara" r={[143.2, 152.5]} a={0.5} pos="50% 30%" z={[1.1, 1.25]} />
      <Entra r={143.3} top={380} d={0.8}><T1 size={94}>Todos os avisos estavam lá.</T1></Entra>
      <Entra r={145.3} top={760}><T2 size={26}>EM MEMÓRIA DAS 12 VÍTIMAS</T2></Entra><Cr /></Plano>
    <Cinema />
  </Reel>
);
