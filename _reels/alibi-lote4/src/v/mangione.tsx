import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import palavras from "../../public/palavras-mangione.json";
import { C, COURIER, Clip, Contador, ELITE, Faixa, MONT, Plano, Reel, Rotulo, SANS, SOMBRA, Titulo, clamp, lin, mkCtx, useT } from "../kit";
import { Hora } from "../dossie";
const Selo: React.FC<{ r: number; texto: string; x?: number; y: number; rot?: number; size?: number }> = ({ r, texto, x = 540, y, rot = -8, size = 90 }) => {
  const { t, o } = useT();
  if (t < o(r) - 0.01) return null;
  const k = lin(t, o(r) - 0.01, o(r) + 0.1, Easing.in(Easing.cubic));
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${interpolate(k, [0, 1], [2.4, 1])})`, opacity: Math.min(1, k * 1.5),
    border: `9px solid ${C.verm}`, borderRadius: 10, padding: "10px 26px", color: C.verm, fontFamily: ELITE, fontSize: size, lineHeight: 1, letterSpacing: "0.06em", whiteSpace: "nowrap",
    background: "rgba(10,10,11,0.82)", boxShadow: "0 18px 50px rgba(0,0,0,0.8)", textShadow: "0 0 18px rgba(224,53,63,0.5)" }}>{texto}</div>;
};

// ÁLIBI · CASO MANGIONE (Nova York, dez/2024 → dez/2026). Narração: James (eleven_v4), 93 s. Formato TRAILER.
// Fatos: denúncia federal e estadual, decisões de jan/2026 (pena de morte fora) e ago/2026 (declaração de culpa),
// audiência estadual 10/12 e sentença federal 18/12 — conferidos na imprensa antes do roteiro.
// Sensibilidade: nada do vídeo do disparo; vítima tratada com respeito; nada de glamourizar o acusado.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxMg = mkCtx({
  caso: "Nº 054", audio: "mangione", words: (palavras as Ws).words, lead: 0.1, fimVozRaw: 93.32, final: "alibi", proximo: "NO PERFIL", cta: ["", ""],
  trilha: "mg-trilha-mix",
  chave: /^(negar|defender|depor|capuz|sorriso|400|mcdonald's|arma|3d|falso|caderno|mangione|ídolo|família|filhos|dividiu|morte|culpado|fazendo|acabou|homicídio|sentença|perpétua|thompson|cinco|controle)/i,
  semLegenda: [[-1, 3.3], [75.4, 77.6]],
  sfx: [
    { src: "braam", r: 0.0, vol: 1.0 }, { src: "impacto2", r: 1.04, vol: 0.8 }, { src: "impacto2", r: 2.2, vol: 0.9 }, { src: "sub", r: 2.2, vol: 0.8 },
    { src: "whoosh", r: 3.3, vol: 0.3 }, { src: "whoosh", r: 5.9, vol: 0.3 }, { src: "subida", r: 7.88, vol: 0.3 },
    { src: "impacto", r: 12.28, vol: 0.45 }, { src: "tique", r: 15.0, vol: 0.45 }, { src: "whoosh", r: 17.1, vol: 0.3 }, { src: "whoosh", r: 19.3, vol: 0.25 },
    { src: "braam", r: 22.66, vol: 0.6 }, { src: "tique", r: 25.26, vol: 0.4 }, { src: "impacto2", r: 28.52, vol: 0.6 },
    { src: "whoosh", r: 29.84, vol: 0.3 }, { src: "tecla", r: 30.0, vol: 0.3 }, { src: "subida", r: 31.9, vol: 0.3 }, { src: "whoosh", r: 35.15, vol: 0.3 },
    { src: "impacto", r: 37.86, vol: 0.45 }, { src: "carimbo", r: 40.6, vol: 0.45 }, { src: "carimbo", r: 42.94, vol: 0.45 }, { src: "carimbo", r: 44.4, vol: 0.45 },
    { src: "braam", r: 45.42, vol: 0.9 }, { src: "sub", r: 45.42, vol: 0.7 }, { src: "whoosh", r: 48.2, vol: 0.3 },
    { src: "impacto2", r: 51.86, vol: 0.6 }, { src: "whoosh", r: 54.3, vol: 0.3 }, { src: "carimbo", r: 57.04, vol: 0.5 }, { src: "whoosh", r: 57.95, vol: 0.2 },
    { src: "whoosh", r: 62.0, vol: 0.3 }, { src: "impacto2", r: 66.24, vol: 0.6 }, { src: "whoosh", r: 68.0, vol: 0.3 },
    { src: "carimbo", r: 69.92, vol: 0.5 }, { src: "trava", r: 70.6, vol: 0.4 }, { src: "whoosh", r: 71.55, vol: 0.3 }, { src: "carimbo", r: 72.78, vol: 0.5 },
    { src: "whoosh", r: 74.35, vol: 0.25 }, { src: "tecla", r: 75.4, vol: 0.3 },
    { src: "braam", r: 77.66, vol: 1.0 }, { src: "sub", r: 77.66, vol: 0.8 }, { src: "impacto", r: 80.38, vol: 0.45 }, { src: "whoosh", r: 83.0, vol: 0.3 },
    { src: "impacto", r: 85.56, vol: 0.45 }, { src: "subida", r: 88.42, vol: 0.3 }, { src: "braam", r: 89.06, vol: 0.8 }, { src: "trava", r: 89.1, vol: 0.4 }, { src: "whoosh", r: 90.85, vol: 0.3 },
  ],
});

// créditos
const CR = {
  nypd: "Reprodução · NYPD (câmeras de segurança)",
  fbi: "Reprodução · FBI",
  hilton: "New York Hilton Midtown · Foto: Jim.henderson · CC0 · Wikimedia Commons",
  hiltonN: "New York Hilton Midtown · Foto: Tdorante10 · CC BY-SA 4.0 · Wikimedia Commons",
  forbes: "Reprodução · Forbes",
  thompson: "Brian Thompson · Reprodução · Inside Edition",
  mesa: "McDonald's de Altoona (PA) · Foto: Quintin Soloviev · CC BY 4.0 · Wikimedia Commons",
  cbs: "Reprodução · CBS News (câmera corporal)",
  ap: "Reprodução · AP (câmera corporal)",
  fox: "Reprodução · FOX 9",
  pa: "Reprodução · Polícia da Pensilvânia",
  ap2: "Reprodução · AP",
  nbc: "Reprodução · NBC News",
  cnn: "Reprodução · CNN",
  esboco: "Desenho de tribunal · Reprodução · CBS News",
  esboco2: "Desenho de tribunal: Jane Rosenberg · Reprodução · IndyStar",
};
const Cred: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 34, top: 1262, fontFamily: SANS, fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;

const FotoCheia: React.FC<{ src: string; r: [number, number]; credito: string; pos?: string; zoom?: [number, number]; a?: number; pb?: number; noite?: boolean }> = ({ src, r, credito, pos = "50% 50%", zoom = [1.05, 1.18], a = 0.3, pb = 0, noite }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[1]), Easing.linear);
  const f = noite ? "brightness(0.85) contrast(1.12) saturate(0.75)" : `grayscale(${pb}) contrast(1.06)`;
  return <>
    <AbsoluteFill><Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom[0] + (zoom[1] - zoom[0]) * k})`, filter: f }} /></AbsoluteFill>
    <AbsoluteFill style={{ background: `rgba(10,10,11,${a})` }} />
    <Cred t={credito} />
  </>;
};
const Retrato: React.FC<{ src: string; r: [number, number]; credito: string; top?: number; w?: number; ar: number; pos?: string; pb?: (t: number) => number; rot?: number; zoom?: number; children?: React.ReactNode }> = ({ src, r, credito, top = 360, w = 900, ar, pos = "50% 40%", pb, rot = 0, zoom = 0.08, children }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[1]), Easing.linear);
  const g = pb ? pb(t) : 0;
  const file = staticFile(`img/${src}.jpg`);
  return <>
    <AbsoluteFill><Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) grayscale(0.5) brightness(0.35)", transform: "scale(1.25)" }} /></AbsoluteFill>
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: w / ar, overflow: "hidden", border: "10px solid #D9D2C0", boxSizing: "border-box", boxShadow: "0 30px 90px rgba(0,0,0,0.9)", transform: `rotate(${rot}deg)` }}>
      <Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${1.0 + zoom * k})`, filter: `grayscale(${g}) contrast(1.06)` }} />
      {children}
    </div>
    <Cred t={credito} />
  </>;
};
const Flash: React.FC<{ r: number; forte?: boolean }> = ({ r, forte }) => {
  const { t, o } = useT();
  const k = 1 - lin(t, o(r), o(r) + 0.18, Easing.out(Easing.quad));
  if (t < o(r) || k <= 0) return null;
  return <AbsoluteFill style={{ background: "#fff", opacity: (forte ? 0.85 : 0.55) * k }} />;
};
const Tremor: React.FC<{ r: number; children: React.ReactNode; forca?: number }> = ({ r, children, forca = 14 }) => {
  const { t, o } = useT();
  const k = t < o(r) ? 0 : 1 - lin(t, o(r), o(r) + 0.5);
  return <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 70) * forca * k}px, ${Math.cos(t * 55) * forca * k}px)` }}>{children}</AbsoluteFill>;
};
const Pop: React.FC<{ r: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ r, children, style }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.05, o(r) + 0.3, Easing.out(Easing.back(1.6)));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", opacity: Math.min(1, k * 1.4), transform: `scale(${0.8 + 0.2 * k})`, ...style }}>{children}</div>;
};
const Chip: React.FC<{ texto: string; cor?: string; fundo?: string; size?: number }> = ({ texto, cor = C.tinta, fundo = C.osso, size = 44 }) =>
  <div style={{ padding: "10px 24px", background: fundo, fontFamily: MONT, fontWeight: 800, fontSize: size, color: cor, boxShadow: "0 14px 40px rgba(0,0,0,0.7)", whiteSpace: "nowrap" }}>{texto}</div>;

// GANCHO: três cápsulas de latão, cada palavra "gravada" batendo na tela
const Capsulas: React.FC<{ itens: [number, string][]; top?: number }> = ({ itens, top = 330 }) => {
  const { t, o } = useT();
  return <>{itens.map(([r, txt], i) => {
    if (t < o(r) - 0.02 && r > 0) return null;
    const k = r <= 0 ? lin(t, 0, 0.12, Easing.in(Easing.cubic)) : lin(t, o(r) - 0.02, o(r) + 0.1, Easing.in(Easing.cubic));
    const tremor = (1 - lin(t, o(r), o(r) + 0.4)) * 8;
    const rot = [-3, 2, -1.5][i];
    return <div key={i} style={{ position: "absolute", left: 130, top: top + i * 190, width: 820, height: 150, transform: `rotate(${rot}deg) scale(${interpolate(k, [0, 1], [2.2, 1])}) translate(${Math.sin(t * 80) * tremor}px, 0)`, opacity: Math.min(1, k * 1.5) }}>
      {/* corpo da cápsula */}
      <div style={{ position: "absolute", left: 40, top: 0, right: 0, bottom: 0, borderRadius: "10px 26px 26px 10px", background: "linear-gradient(180deg, #F3D58A 0%, #C9973C 38%, #8A5F1C 78%, #5E3F10 100%)", boxShadow: "0 24px 60px rgba(0,0,0,0.85), inset 0 3px 0 rgba(255,255,255,0.45)" }} />
      {/* base (aro) */}
      <div style={{ position: "absolute", left: 0, top: -6, width: 56, bottom: -6, borderRadius: 10, background: "linear-gradient(180deg, #E9C574 0%, #A87A2C 50%, #5E3F10 100%)", boxShadow: "inset -4px 0 8px rgba(0,0,0,0.45)" }} />
      <div style={{ position: "absolute", left: 0, right: 30, top: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 800, fontSize: 92, letterSpacing: "0.08em", color: "#3B2507", textShadow: "0 2px 0 rgba(255,236,180,0.55), 0 -1px 0 rgba(0,0,0,0.5)" }}>{txt}</div>
    </div>;
  })}</>;
};

// círculo vermelho desenhado à mão em volta do rosto
const Circulo: React.FC<{ r: number; cx: number; cy: number; rx: number; ry: number }> = ({ r, cx, cy, rx, ry }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.5, Easing.inOut(Easing.cubic));
  if (k <= 0) return null;
  const L = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2) * 1.12;
  return <svg width="1080" height="1920" style={{ position: "absolute", left: 0, top: 0 }}>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={C.verm} strokeWidth="10" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)} transform={`rotate(-12 ${cx} ${cy})`} style={{ filter: "drop-shadow(0 0 12px rgba(224,53,63,0.7))" }} />
  </svg>;
};

// "a foto rodou o mundo": mosaico de reproduções pipocando
const Mosaico: React.FC<{ r: number; fotos: string[] }> = ({ r, fotos }) => {
  const { t, o } = useT();
  return <AbsoluteFill>
    {fotos.map((src, i) => {
      const col = i % 3, lin_ = Math.floor(i / 3);
      const k = lin(t, o(r) + i * 0.1, o(r) + i * 0.1 + 0.25, Easing.out(Easing.back(1.7)));
      if (k <= 0) return null;
      const rot = ((i * 37) % 9) - 4;
      return <div key={i} style={{ position: "absolute", left: 40 + col * 340, top: 300 + lin_ * 235, width: 320, height: 220, overflow: "hidden", border: "6px solid #ECE7DC", boxShadow: "0 18px 40px rgba(0,0,0,0.8)", transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.5) }}>
        <Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }} />
      </div>;
    })}
  </AbsoluteFill>;
};

// rota Nova York → Altoona (PA) com linha vermelha sendo traçada
const Rota: React.FC<{ r: number; chega: number }> = ({ r, chega }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(chega), Easing.inOut(Easing.cubic));
  const a = lin(t, o(r) - 0.1, o(r) + 0.3);
  const b = lin(t, o(chega) - 0.05, o(chega) + 0.35, Easing.out(Easing.back(1.8)));
  const P0 = [820, 560], P1 = [560, 360], P2 = [240, 900];
  const pt = (u: number) => [(1 - u) ** 2 * P0[0] + 2 * (1 - u) * u * P1[0] + u * u * P2[0], (1 - u) ** 2 * P0[1] + 2 * (1 - u) * u * P1[1] + u * u * P2[1]];
  const [x, y] = pt(k);
  const d = `M ${P0[0]} ${P0[1]} Q ${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}`;
  const pulso = 1 + 0.15 * Math.sin(t * 7);
  return <AbsoluteFill>
    <svg width="1080" height="1920" style={{ position: "absolute" }}>
      <defs><pattern id="grm" width="54" height="54" patternUnits="userSpaceOnUse"><path d="M 54 0 L 0 0 0 54" fill="none" stroke="rgba(236,231,220,0.08)" strokeWidth="1" /></pattern></defs>
      <rect width="1080" height="1920" fill="url(#grm)" />
      <path d={d} fill="none" stroke="rgba(236,231,220,0.18)" strokeWidth="6" strokeDasharray="14 14" />
      <path d={d} fill="none" stroke={C.verm} strokeWidth="9" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} style={{ filter: "drop-shadow(0 0 10px rgba(224,53,63,0.8))" }} />
      <circle cx={P0[0]} cy={P0[1]} r={18} fill={C.osso} opacity={a} />
      {k > 0.02 && k < 0.99 && <circle cx={x} cy={y} r={14} fill={C.verm} />}
      {b > 0 && <><circle cx={P2[0]} cy={P2[1]} r={22 * b} fill={C.verm} /><circle cx={P2[0]} cy={P2[1]} r={60 * pulso * b} fill="none" stroke={C.verm} strokeWidth="4" opacity="0.7" /></>}
    </svg>
    <div style={{ position: "absolute", left: 640, top: 600, opacity: a, fontFamily: MONT, fontWeight: 800, fontSize: 46, color: C.osso, textShadow: SOMBRA }}>NOVA YORK</div>
    <div style={{ position: "absolute", left: 120, top: 950, opacity: b, fontFamily: MONT, fontWeight: 800, fontSize: 46, color: C.verm, textShadow: SOMBRA, lineHeight: 1.1 }}>ALTOONA<br /><span style={{ fontSize: 30, color: C.osso, fontFamily: COURIER }}>PENSILVÂNIA</span></div>
  </AbsoluteFill>;
};

// o que ele levava (com checagem uma a uma)
const Provas: React.FC<{ itens: [number, string][]; top?: number }> = ({ itens, top = 360 }) => {
  const { t, o } = useT();
  return <div style={{ position: "absolute", left: 70, right: 70, top }}>
    {itens.map(([r, txt], i) => {
      const k = lin(t, o(r) - 0.05, o(r) + 0.3, Easing.out(Easing.back(1.4)));
      if (k <= 0) return null;
      return <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 30, opacity: Math.min(1, k * 1.4), transform: `translateX(${(1 - k) * 60}px) rotate(${i % 2 ? 1 : -1}deg)` }}>
        <div style={{ width: 88, height: 88, background: C.lacre, border: `4px solid ${C.osso}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 800, fontSize: 40, color: C.osso, flexShrink: 0 }}>{i + 1}</div>
        <div style={{ padding: "14px 26px", background: "rgba(236,231,220,0.95)", fontFamily: MONT, fontWeight: 800, fontSize: 50, color: C.tinta, boxShadow: "0 16px 40px rgba(0,0,0,0.7)" }}>{txt}</div>
      </div>;
    })}
  </div>;
};

// tela dividida com rachadura: "o país se dividiu"
const Divide: React.FC<{ r: number; esq: string; dir: string }> = ({ r, esq, dir }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.35, Easing.out(Easing.cubic));
  const abre = lin(t, o(r) + 0.3, o(r) + 1.2, Easing.out(Easing.cubic)) * 30;
  const zig = "M 540 0 L 560 180 L 515 360 L 570 560 L 520 760 L 565 960 L 525 1160 L 555 1360 L 530 1560 L 550 1920";
  return <AbsoluteFill>
    <div style={{ position: "absolute", left: -abre, top: 0, width: 540, height: 1920, overflow: "hidden" }}>
      <Img src={staticFile(`img/${esq}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "55% 50%", filter: "contrast(1.08) brightness(0.8)" }} />
    </div>
    <div style={{ position: "absolute", left: 540 + abre, top: 0, width: 540, height: 1920, overflow: "hidden" }}>
      <Img src={staticFile(`img/${dir}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", filter: "grayscale(1) brightness(0.75)" }} />
    </div>
    <svg width="1080" height="1920" style={{ position: "absolute" }}>
      <path d={zig} fill="none" stroke="#0A0A0B" strokeWidth={14 + abre} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
      <path d={zig} fill="none" stroke={C.verm} strokeWidth="4" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
    </svg>
  </AbsoluteFill>;
};

// folha de calendário caindo e sendo circulada
const Calendario: React.FC<{ r: number; dia: string; mes: string; sub: string; top?: number }> = ({ r, dia, mes, sub, top = 280 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.1, o(r) + 0.4, Easing.out(Easing.back(1.5)));
  const c = lin(t, o(r) + 0.45, o(r) + 1.0, Easing.inOut(Easing.cubic));
  if (k <= 0) return null;
  const L = 900;
  return <div style={{ position: "absolute", left: 330, top, width: 420, transform: `translateY(${(1 - k) * -260}px) rotate(${(1 - k) * -14 - 2}deg)`, opacity: Math.min(1, k * 1.5) }}>
    <div style={{ background: "#F2EAD3", boxShadow: "0 30px 80px rgba(0,0,0,0.85)" }}>
      <div style={{ background: C.lacre, padding: "14px 0", textAlign: "center", fontFamily: MONT, fontWeight: 800, fontSize: 52, letterSpacing: "0.2em", color: C.osso }}>{mes}</div>
      <div style={{ position: "relative", textAlign: "center", fontFamily: MONT, fontWeight: 800, fontSize: 230, lineHeight: 1.15, color: C.tinta }}>
        {dia}
        <svg width="420" height="270" style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx="210" cy="140" rx="160" ry="105" fill="none" stroke={C.verm} strokeWidth="9" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - c)} transform="rotate(-8 210 140)" />
        </svg>
      </div>
    </div>
    <div style={{ marginTop: 22, textAlign: "center", fontFamily: COURIER, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.osso, textShadow: SOMBRA, whiteSpace: "nowrap", marginLeft: -200, marginRight: -200 }}>{sub}</div>
  </div>;
};

// risco vermelho por cima de um carimbo ("tirou da mesa")
const Risco: React.FC<{ r: number; y: number; w?: number }> = ({ r, y, w = 760 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.25, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: (1080 - w) / 2, top: y, width: w * k, height: 16, background: C.verm, transform: "rotate(-6deg)", transformOrigin: "left", boxShadow: "0 0 18px rgba(224,53,63,0.8)" }} />;
};

// citação datilografada
const Bilhete: React.FC<{ r: number; linhas: string[]; top?: number; rot?: number; vel?: number }> = ({ r, linhas, top = 420, rot = -2, vel = 24 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.1, o(r) + 0.35, Easing.out(Easing.cubic));
  const total = linhas.join("\n");
  const n = Math.max(0, Math.floor((t - o(r)) * vel));
  return <div style={{ position: "absolute", left: 90, right: 90, top, padding: "44px 46px 50px", background: "#F2EAD3", transform: `rotate(${rot}deg) scale(${0.9 + 0.1 * k})`, opacity: k, boxShadow: "0 30px 80px rgba(0,0,0,0.85)" }}>
    <div style={{ whiteSpace: "pre-wrap", fontFamily: COURIER, fontWeight: 700, fontSize: 58, lineHeight: 1.3, color: "#1A1714" }}>{total.slice(0, n)}<span style={{ opacity: Math.floor(t * 3) % 2 ? 1 : 0 }}>▍</span></div>
  </div>;
};

const PROVAS: [number, string][] = [[40.6, "ARMA FEITA EM IMPRESSORA 3D"], [42.94, "DOCUMENTO FALSO"], [44.4, "UM CADERNO"]];
const CAPS: [number, string][] = [[0.0, "NEGAR"], [1.04, "DEFENDER"], [2.2, "DEPOR"]];

export const Mangione: React.FC = () => (
  <Reel ctx={ctxMg}>
    {/* ═══ GANCHO ═══ */}
    <Plano r={[-0.2, 3.3]} forte>
      <FotoCheia src="mg-capuz" r={[-0.2, 3.3]} credito={CR.nypd} pos="50% 30%" zoom={[1.15, 1.3]} a={0.45} pb={0.3} />
      <Capsulas itens={CAPS} />
    </Plano>
    <Flash r={1.04} /><Flash r={2.2} forte />
    <Plano r={[3.3, 5.9]}>
      <FotoCheia src="mg-hotel2" r={[3.3, 5.9]} credito={CR.nypd} zoom={[1.2, 1.32]} a={0.55} />
      <Capsulas itens={CAPS} top={260} />
      <Rotulo r={3.3} texto="TRÊS PALAVRAS" top={880} size={56} cor={C.fita} />
      <Faixa r={4.76} texto="GRAVADAS NAS CÁPSULAS" top={960} size={56} />
      <Rotulo r={5.0} texto="no original: DENY · DEFEND · DEPOSE" top={1090} size={30} />
    </Plano>
    <Plano r={[5.9, 7.88]}>
      <FotoCheia src="mg-hilton" r={[5.9, 7.88]} credito={CR.hilton} pos="50% 60%" zoom={[1.1, 1.22]} a={0.3} />
      <Rotulo r={5.92} texto="NUMA CALÇADA DE" top={330} size={46} cor={C.fita} />
      <Titulo r={6.96} top={400} size={130}>NOVA YORK</Titulo>
    </Plano>
    <Plano r={[7.88, 12.2]}>
      <Clip src="mg-protesto" r0={7.88} dur={4.4} a={0.35} />
      <Cred t={CR.forbes} />
      <Faixa r={7.9} texto="ISSO ACONTECEU DE VERDADE" top={290} size={50} />
      <Titulo r={9.1} top={420} size={82}>O CASO MAIS DEBATIDO</Titulo>
      <Rotulo r={10.54} texto="DOS ESTADOS UNIDOS" top={620} size={54} />
    </Plano>
    <Flash r={3.3} /><Flash r={5.9} /><Flash r={7.88} />

    {/* ═══ A MANHÃ ═══ */}
    <Plano r={[12.2, 14.95]}>
      <FotoCheia src="mg-hilton-noite" r={[12.2, 14.95]} credito={CR.hiltonN} zoom={[1.05, 1.16]} noite a={0.3} />
      <Titulo r={12.28} top={330} size={104}>4 DE DEZEMBRO</Titulo>
      <Rotulo r={13.46} texto="2024" top={460} size={70} cor={C.fita} />
    </Plano>
    <Plano r={[14.95, 17.1]}>
      <FotoCheia src="mg-hilton-noite" r={[14.95, 17.1]} credito={CR.hiltonN} pos="25% 50%" zoom={[1.3, 1.4]} noite a={0.4} />
      <Hora r={15.0} hora="06:44" top={380} sub="DA MANHÃ · MANHATTAN" />
      <Rotulo r={16.2} texto="na frente do hotel Hilton" top={700} size={40} />
    </Plano>
    <Flash r={12.2} />

    {/* ═══ A VÍTIMA ═══ */}
    <Plano r={[17.1, 19.3]}>
      <Retrato src="mg-thompson" r={[17.1, 19.3]} credito={CR.thompson} top={330} w={820} ar={760 / 720} pos="50% 30%" zoom={0.1} />
      <Rotulo r={17.12} texto="A VÍTIMA" top={240} size={46} cor={C.fita} />
      <Faixa r={17.14} texto="BRIAN THOMPSON" top={1130} size={62} />
      <Pop r={18.22} style={{ left: 720, top: 380 }}><Chip texto="50 ANOS" /></Pop>
    </Plano>
    <Plano r={[19.3, 22.6]}>
      <Retrato src="mg-thompson" r={[19.3, 22.6]} credito={CR.thompson} top={560} w={600} ar={760 / 720} pos="50% 30%" rot={-2} pb={() => 0.3} />
      <Rotulo r={19.32} texto="CEO DA" top={250} size={46} cor={C.fita} />
      <Titulo r={19.9} top={310} size={78}>UNITEDHEALTHCARE</Titulo>
      <Rotulo r={20.22} texto="a maior seguradora de saúde dos EUA" top={420} size={38} />
    </Plano>

    {/* ═══ O HOMEM DE CAPUZ ═══ */}
    <Plano r={[22.6, 25.2]}>
      <Tremor r={22.66}><FotoCheia src="mg-desconhecido" r={[22.6, 25.2]} credito={CR.nypd} pos="50% 35%" zoom={[1.05, 1.2]} a={0.35} /></Tremor>
      <Titulo r={22.66} top={290} size={88}>UM HOMEM DE CAPUZ</Titulo>
      <Faixa r={23.68} texto="ESPERAVA POR ELE" top={1120} size={60} />
    </Plano>
    <Plano r={[25.2, 28.45]}>
      <FotoCheia src="mg-hotel2" r={[25.2, 28.45]} credito={CR.nypd} pos="45% 40%" zoom={[1.3, 1.45]} a={0.55} pb={1} />
      <Contador r={25.26} ate={26.0} valor={5} sufixo=" DIAS" top={330} size={170} cor={C.verm} />
      <Rotulo r={26.72} texto="E A POLÍCIA TINHA SÓ UMA PISTA" top={580} size={40} />
    </Plano>
    <Plano r={[28.45, 29.84]}>
      <Retrato src="mg-sorriso" r={[28.45, 29.84]} credito={CR.nypd} top={180} w={760} ar={735 / 1000} pos="50% 50%" zoom={0.05} />
      <Circulo r={28.6} cx={560} cy={500} rx={190} ry={170} />
      <Faixa r={28.52} texto="UM SORRISO" top={1130} size={70} />
    </Plano>
    <Flash r={28.45} forte />
    <Plano r={[29.84, 31.85]}>
      <FotoCheia src="mg-fbi" r={[29.84, 31.85]} credito={CR.fbi} zoom={[1.0, 1.1]} a={0.9} />
      <Faixa r={29.84} texto="A FOTO RODOU O MUNDO" top={170} size={54} />
      <Mosaico r={29.9} fotos={["mg-sorriso", "mg-fbi", "mg-hotel", "mg-desconhecido", "mg-sorriso", "mg-hotel2", "mg-hotel", "mg-capuz", "mg-fbi", "mg-sorriso", "mg-desconhecido", "mg-hotel"]} />
    </Plano>

    {/* ═══ A CAPTURA ═══ */}
    <Plano r={[31.85, 35.15]}>
      <FotoCheia src="mg-hilton-noite" r={[31.85, 35.15]} credito={CR.hiltonN} zoom={[1.2, 1.3]} noite a={0.82} />
      <Rotulo r={31.9} texto="ATÉ QUE, A MAIS DE" top={230} size={44} cor={C.fita} />
      <Rota r={32.0} chega={35.0} />
      <Contador r={33.18} ate={34.4} valor={400} sufixo=" KM" top={1080} size={130} />
    </Plano>
    <Plano r={[35.15, 37.8]}>
      <Clip src="mg-mesa" r0={35.15} dur={2.7} a={0.3} />
      <Cred t={CR.mesa} />
      <Titulo r={35.26} top={290} size={104}>McDONALD'S</Titulo>
      <Rotulo r={36.12} texto="ALTOONA · PENSILVÂNIA" top={420} size={46} cor={C.fita} />
    </Plano>
    <Plano r={[37.8, 39.6]}>
      <FotoCheia src="mg-bodycam2" r={[37.8, 39.6]} credito={CR.cbs} pos="42% 40%" zoom={[1.15, 1.3]} a={0.2} />
      <Rotulo r={37.28} texto="UM FUNCIONÁRIO" top={260} size={44} cor={C.fita} />
      <Faixa r={37.86} texto="OLHOU DUAS VEZES" top={330} size={66} />
    </Plano>
    <Flash r={37.8} forte />
    <Plano r={[39.6, 42.85]}>
      <FotoCheia src="mg-bodycam" r={[39.6, 42.85]} credito={CR.ap} pos="55% 50%" zoom={[1.1, 1.2]} a={0.6} />
      <Rotulo r={39.64} texto="COM ELE:" top={260} size={56} cor={C.fita} />
      <Provas itens={PROVAS} />
    </Plano>
    <Plano r={[42.85, 45.4]}>
      <FotoCheia src="mg-mesa" r={[42.85, 45.4]} credito={CR.mesa} pos="45% 50%" zoom={[1.2, 1.3]} a={0.62} />
      <Rotulo r={39.64} texto="COM ELE:" top={260} size={56} cor={C.fita} />
      <Provas itens={PROVAS} />
    </Plano>

    {/* ═══ O ACUSADO ═══ */}
    <Plano r={[45.4, 48.2]}>
      <Clip src="mg-helicoptero" r0={45.4} dur={2.8} a={0.25} />
      <Cred t={CR.fox} />
      <Rotulo r={45.42} texto="O ACUSADO" top={250} size={46} cor={C.fita} />
      <Titulo r={45.42} top={320} size={100}>LUIGI MANGIONE</Titulo>
      <Faixa r={46.82} texto="26 ANOS" top={1120} size={66} />
    </Plano>
    <Flash r={45.4} forte />
    <Plano r={[48.2, 51.8]}>
      <Retrato src="mg-fichado" r={[48.2, 51.8]} credito={CR.pa} top={480} w={600} ar={630 / 720} pos="50% 30%" rot={1} />
      <Rotulo r={48.28} texto="FORMADO EM UMA DAS" top={240} size={44} cor={C.fita} />
      <Titulo r={49.16} top={300} size={64}>UNIVERSIDADES MAIS CARAS DO PAÍS</Titulo>
      <Pop r={50.3} style={{ left: 560, top: 1110 }}><Chip texto="IVY LEAGUE" fundo={C.lacre} cor={C.osso} size={40} /></Pop>
    </Plano>

    {/* ═══ A DIVISÃO ═══ */}
    <Plano r={[51.8, 54.3]}>
      <Tremor r={51.86}><Retrato src="mg-escolta" r={[51.8, 54.3]} credito={CR.fox} top={600} w={1020} ar={1280 / 550} pos="50% 40%" /></Tremor>
      <Titulo r={51.86} top={290} size={84}>E AÍ O CASO</Titulo>
      <Faixa r={52.92} texto="SAIU DO CONTROLE" top={420} size={72} />
    </Plano>
    <Flash r={51.8} />
    <Plano r={[54.3, 57.95]}>
      <Clip src="mg-cartaz-apoio" r0={54.3} dur={3.7} a={0.3} />
      <Cred t={CR.forbes} />
      <Rotulo r={54.36} texto="UMA PARTE DA INTERNET" top={250} size={44} cor={C.fita} />
      <Titulo r={55.38} top={320} size={70}>TRANSFORMOU O ACUSADO</Titulo>
      <Selo r={57.04} texto="EM ÍDOLO" x={540} y={1060} rot={-7} size={110} />
    </Plano>
    <Plano r={[57.95, 62.0]}>
      <Retrato src="mg-thompson" r={[57.95, 62.0]} credito={CR.thompson} top={450} w={700} ar={760 / 720} pos="50% 30%" pb={(t) => interpolate(t, [58, 60], [0.2, 1], clamp)} />
      <Rotulo r={57.95} texto="DO OUTRO LADO" top={250} size={46} cor={C.fita} />
      <Titulo r={59.12} top={320} size={82}>UMA FAMÍLIA</Titulo>
      <Faixa r={60.14} texto="QUE PERDEU UM PAI DE DOIS FILHOS" top={1150} size={44} />
    </Plano>
    <Plano r={[62.0, 66.2]}>
      <Clip src="mg-protesto" r0={62.0} dur={4.2} zoom={[1.15, 1.25]} a={0.45} />
      <Cred t={CR.forbes} />
      <Faixa r={62.28} texto="A RAIVA CONTRA OS PLANOS DE SAÚDE" top={300} size={44} />
      <Titulo r={63.96} top={430} size={72}>VIROU O CENTRO DA CONVERSA</Titulo>
    </Plano>
    <Plano r={[66.2, 68.0]}>
      <Divide r={66.24} esq="mg-cartaz-apoio" dir="mg-thompson" />
      <Cred t={`${CR.forbes} · ${CR.thompson}`} />
      <Titulo r={66.24} top={820} size={84}>O PAÍS SE DIVIDIU</Titulo>
    </Plano>
    <Flash r={66.2} />

    {/* ═══ A JUSTIÇA ═══ */}
    <Plano r={[68.0, 71.55]}>
      <Retrato src="mg-terno" r={[68.0, 71.55]} credito={CR.nbc} top={640} w={1000} ar={1280 / 600} pos="50% 40%" />
      <Rotulo r={68.02} texto="JANEIRO DE 2026" top={250} size={52} cor={C.fita} />
      <Rotulo r={68.94} texto="A JUSTIÇA TIROU DA MESA A" top={330} size={38} />
      <Selo r={69.92} texto="PENA DE MORTE" x={540} y={480} rot={-5} size={92} />
      <Risco r={70.6} y={472} w={800} />
    </Plano>
    <Plano r={[71.55, 74.35]}>
      <Retrato src="mg-esboco" r={[71.55, 74.35]} credito={CR.esboco} top={360} w={820} ar={760 / 720} pos="50% 40%" rot={-1} />
      <Rotulo r={71.6} texto="AGOSTO DE 2026" top={250} size={52} cor={C.fita} />
      <Selo r={72.78} texto="CULPADO" x={720} y={1080} rot={-10} size={110} />
    </Plano>
    <Plano r={[74.35, 77.6]}>
      <Retrato src="mg-esboco2" r={[74.35, 77.6]} credito={CR.esboco2} top={860} w={1060} ar={1280 / 380} pos="50% 50%" />
      <Rotulo r={74.38} texto="E DISSE AO JUIZ" top={250} size={46} cor={C.fita} />
      <Bilhete r={75.4} linhas={["“EU SABIA O QUE", "ESTAVA FAZENDO.”"]} top={360} vel={26} />
    </Plano>

    {/* ═══ VIRADA: AINDA NÃO ACABOU ═══ */}
    <Plano r={[77.6, 80.3]}>
      <Tremor r={77.66} forca={18}><FotoCheia src="mg-rosto" r={[77.6, 80.3]} credito={CR.nbc} pos="50% 40%" zoom={[1.25, 1.08]} a={0.5} pb={1} /></Tremor>
      <Titulo r={77.66} top={300} size={86}>MAS A HISTÓRIA</Titulo>
      <Faixa r={78.42} texto="AINDA NÃO ACABOU" top={430} size={72} />
    </Plano>
    <Flash r={77.6} forte />
    <Plano r={[80.3, 83.0]}>
      <FotoCheia src="mg-hilton" r={[80.3, 83.0]} credito={CR.hilton} pos="50% 40%" zoom={[1.15, 1.28]} a={0.6} pb={0.5} />
      <Calendario r={80.38} dia="10" mes="DEZ" sub="AUDIÊNCIA EM NOVA YORK" top={260} />
      <Rotulo r={81.88} texto="A DEFESA TENTA DERRUBAR" top={930} size={44} cor={C.fita} />
    </Plano>
    <Plano r={[83.0, 85.5]}>
      <Retrato src="mg-escolta" r={[83.0, 85.5]} credito={CR.fox} top={640} w={1060} ar={1280 / 550} pos="50% 40%" pb={() => 0.6} />
      <Rotulo r={83.0} texto="A DEFESA TENTA DERRUBAR" top={250} size={40} cor={C.fita} />
      <Faixa r={83.18} texto="A ACUSAÇÃO DE HOMICÍDIO" top={320} size={58} />
      <Rotulo r={84.34} texto="NA JUSTIÇA DE NOVA YORK" top={450} size={40} />
    </Plano>
    <Plano r={[85.5, 88.4]}>
      <FotoCheia src="mg-close" r={[85.5, 88.4]} credito={CR.cnn} pos="50% 40%" zoom={[1.1, 1.2]} a={0.6} pb={0.6} />
      <Calendario r={85.56} dia="18" mes="DEZ" sub="A SENTENÇA FEDERAL" top={260} />
      <Rotulo r={87.32} texto="o dia em que a pena é decidida" top={930} size={40} />
    </Plano>
    <Plano r={[88.4, 90.85]}>
      <FotoCheia src="mg-helicoptero" r={[88.4, 90.85]} credito={CR.fox} pos="62% 50%" zoom={[1.3, 1.42]} a={0.5} pb={0.4} />
      <Titulo r={88.42} top={300} size={72}>ELE PODE PEGAR</Titulo>
      <Selo r={89.06} texto="PRISÃO PERPÉTUA" x={540} y={560} rot={-6} size={92} />
    </Plano>
    <Flash r={89.06} forte />

    {/* ═══ FECHAMENTO ═══ */}
    <Plano r={[90.85, 93.6]}>
      <FotoCheia src="mg-hilton-noite" r={[90.85, 93.6]} credito={CR.hiltonN} zoom={[1.15, 1.05]} noite a={0.6} />
      <Titulo r={90.88} top={360} size={80}>O CASO MANGIONE</Titulo>
      <Rotulo r={90.88} texto="ainda está sendo escrito" top={460} size={42} />
      <Faixa r={90.88} texto="PRÓXIMO CASO NO PERFIL" top={760} size={52} />
      <Rotulo r={92.52} texto="SEGUE O ÁLIBI" top={870} size={56} />
    </Plano>
  </Reel>
);
