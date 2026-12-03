import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile } from "remotion";
import { C, COURIER, ELITE, MONT, SANS, SOMBRA, lin, q, useT } from "./kit";
// Peças de cena reutilizáveis (vieram do trailer Mangione). Texto sempre acima de y 1240.
export const Selo: React.FC<{ r: number; texto: string; x?: number; y: number; rot?: number; size?: number }> = ({ r, texto, x = 540, y, rot = -8, size = 90 }) => {
  const { t, o } = useT();
  if (t < o(r) - 0.01) return null;
  const k = lin(t, o(r) - 0.01, o(r) + 0.1, Easing.in(Easing.cubic));
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${interpolate(k, [0, 1], [2.4, 1])})`, opacity: Math.min(1, k * 1.5),
    border: `9px solid ${C.verm}`, borderRadius: 10, padding: "10px 26px", color: C.verm, fontFamily: ELITE, fontSize: size, lineHeight: 1, letterSpacing: "0.06em", whiteSpace: "nowrap",
    background: "rgba(10,10,11,0.82)", boxShadow: "0 18px 50px rgba(0,0,0,0.8)", textShadow: "0 0 18px rgba(224,53,63,0.5)" }}>{texto}</div>;
};
export const Cred: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 34, top: 1262, fontFamily: SANS, fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;
export const FotoCheia: React.FC<{ src: string; r: [number, number]; credito: string; pos?: string; zoom?: [number, number]; a?: number; pb?: number; noite?: boolean }> = ({ src, r, credito, pos = "50% 50%", zoom = [1.05, 1.18], a = 0.3, pb = 0, noite }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[1]), Easing.linear);
  const f = noite ? "brightness(0.85) contrast(1.12) saturate(0.75)" : `grayscale(${pb}) contrast(1.06)`;
  return <>
    <AbsoluteFill><Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom[0] + (zoom[1] - zoom[0]) * k})`, filter: f }} /></AbsoluteFill>
    <AbsoluteFill style={{ background: `rgba(10,10,11,${a})` }} />
    <Cred t={credito} />
  </>;
};
export const Retrato: React.FC<{ src: string; r: [number, number]; credito: string; top?: number; w?: number; ar: number; pos?: string; pb?: (t: number) => number; rot?: number; zoom?: number; children?: React.ReactNode }> = ({ src, r, credito, top = 360, w = 900, ar, pos = "50% 40%", pb, rot = 0, zoom = 0.08, children }) => {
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
export const Flash: React.FC<{ r: number; forte?: boolean }> = ({ r, forte }) => {
  const { t, o } = useT();
  const k = 1 - lin(t, o(r), o(r) + 0.18, Easing.out(Easing.quad));
  if (t < o(r) || k <= 0) return null;
  return <AbsoluteFill style={{ background: "#fff", opacity: (forte ? 0.85 : 0.55) * k }} />;
};
export const Tremor: React.FC<{ r: number; children: React.ReactNode; forca?: number }> = ({ r, children, forca = 14 }) => {
  const { t, o } = useT();
  const k = t < o(r) ? 0 : 1 - lin(t, o(r), o(r) + 0.5);
  return <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 70) * forca * k}px, ${Math.cos(t * 55) * forca * k}px)` }}>{children}</AbsoluteFill>;
};
export const Pop: React.FC<{ r: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ r, children, style }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.05, o(r) + 0.3, Easing.out(Easing.back(1.6)));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", opacity: Math.min(1, k * 1.4), transform: `scale(${0.8 + 0.2 * k})`, ...style }}>{children}</div>;
};
export const Chip: React.FC<{ texto: string; cor?: string; fundo?: string; size?: number }> = ({ texto, cor = C.tinta, fundo = C.osso, size = 44 }) =>
  <div style={{ padding: "10px 24px", background: fundo, fontFamily: MONT, fontWeight: 800, fontSize: size, color: cor, boxShadow: "0 14px 40px rgba(0,0,0,0.7)", whiteSpace: "nowrap" }}>{texto}</div>;
export const Circulo: React.FC<{ r: number; cx: number; cy: number; rx: number; ry: number }> = ({ r, cx, cy, rx, ry }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.5, Easing.inOut(Easing.cubic));
  if (k <= 0) return null;
  const L = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2) * 1.12;
  return <svg width="1080" height="1920" style={{ position: "absolute", left: 0, top: 0 }}>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={C.verm} strokeWidth="10" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)} transform={`rotate(-12 ${cx} ${cy})`} style={{ filter: "drop-shadow(0 0 12px rgba(224,53,63,0.7))" }} />
  </svg>;
};
export const Mosaico: React.FC<{ r: number; fotos: string[] }> = ({ r, fotos }) => {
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
export const Provas: React.FC<{ itens: [number, string][]; top?: number }> = ({ itens, top = 360 }) => {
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
export const Divide: React.FC<{ r: number; esq: string; dir: string }> = ({ r, esq, dir }) => {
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
export const Calendario: React.FC<{ r: number; dia: string; mes: string; sub: string; top?: number }> = ({ r, dia, mes, sub, top = 280 }) => {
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
export const Risco: React.FC<{ r: number; y: number; w?: number }> = ({ r, y, w = 760 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.25, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: (1080 - w) / 2, top: y, width: w * k, height: 16, background: C.verm, transform: "rotate(-6deg)", transformOrigin: "left", boxShadow: "0 0 18px rgba(224,53,63,0.8)" }} />;
};
export const Bilhete: React.FC<{ r: number; linhas: string[]; top?: number; rot?: number; vel?: number }> = ({ r, linhas, top = 420, rot = -2, vel = 24 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.1, o(r) + 0.35, Easing.out(Easing.cubic));
  const total = linhas.join("\n");
  const n = Math.max(0, Math.floor((t - o(r)) * vel));
  return <div style={{ position: "absolute", left: 90, right: 90, top, padding: "44px 46px 50px", background: "#F2EAD3", transform: `rotate(${rot}deg) scale(${0.9 + 0.1 * k})`, opacity: k, boxShadow: "0 30px 80px rgba(0,0,0,0.85)" }}>
    <div style={{ whiteSpace: "pre-wrap", fontFamily: COURIER, fontWeight: 700, fontSize: 58, lineHeight: 1.3, color: "#1A1714" }}>{total.slice(0, n)}<span style={{ opacity: Math.floor(t * 3) % 2 ? 1 : 0 }}>▍</span></div>
  </div>;
};

// mapa com rota vermelha traçada de A até B (genérico)
type Pt = { x: number; y: number; nome: string; sub?: string; lx?: number; ly?: number };
export const Rota: React.FC<{ r: number; chega: number; de: Pt; ate: Pt; ctrl?: [number, number] }> = ({ r, chega, de, ate, ctrl }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(chega), Easing.inOut(Easing.cubic));
  const a = lin(t, o(r) - 0.1, o(r) + 0.3);
  const b = lin(t, o(chega) - 0.05, o(chega) + 0.35, Easing.out(Easing.back(1.8)));
  const P0 = [de.x, de.y], P2 = [ate.x, ate.y], P1 = ctrl ?? [(de.x + ate.x) / 2 + 160, Math.min(de.y, ate.y) - 160];
  const pt = (u: number) => [(1 - u) ** 2 * P0[0] + 2 * (1 - u) * u * P1[0] + u * u * P2[0], (1 - u) ** 2 * P0[1] + 2 * (1 - u) * u * P1[1] + u * u * P2[1]];
  const [x, y] = pt(k);
  const d = `M ${P0[0]} ${P0[1]} Q ${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}`;
  const pulso = 1 + 0.15 * Math.sin(t * 7);
  return <AbsoluteFill>
    <svg width="1080" height="1920" style={{ position: "absolute" }}>
      <defs><pattern id="grr" width="54" height="54" patternUnits="userSpaceOnUse"><path d="M 54 0 L 0 0 0 54" fill="none" stroke="rgba(236,231,220,0.08)" strokeWidth="1" /></pattern></defs>
      <rect width="1080" height="1920" fill="url(#grr)" />
      <path d={d} fill="none" stroke="rgba(236,231,220,0.18)" strokeWidth="6" strokeDasharray="14 14" />
      <path d={d} fill="none" stroke={C.verm} strokeWidth="9" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} style={{ filter: "drop-shadow(0 0 10px rgba(224,53,63,0.8))" }} />
      <circle cx={P0[0]} cy={P0[1]} r={18} fill={C.osso} opacity={a} />
      {k > 0.02 && k < 0.99 && <circle cx={x} cy={y} r={14} fill={C.verm} />}
      {b > 0 && <><circle cx={P2[0]} cy={P2[1]} r={22 * b} fill={C.verm} /><circle cx={P2[0]} cy={P2[1]} r={60 * pulso * b} fill="none" stroke={C.verm} strokeWidth="4" opacity="0.7" /></>}
    </svg>
    <div style={{ position: "absolute", left: de.lx ?? de.x - 60, top: de.ly ?? de.y + 40, opacity: a, fontFamily: MONT, fontWeight: 800, fontSize: 46, color: C.osso, textShadow: SOMBRA, lineHeight: 1.1 }}>{de.nome}{de.sub && <><br /><span style={{ fontSize: 30, fontFamily: COURIER }}>{de.sub}</span></>}</div>
    <div style={{ position: "absolute", left: ate.lx ?? ate.x - 60, top: ate.ly ?? ate.y + 50, opacity: b, fontFamily: MONT, fontWeight: 800, fontSize: 46, color: C.verm, textShadow: SOMBRA, lineHeight: 1.1 }}>{ate.nome}{ate.sub && <><br /><span style={{ fontSize: 30, color: C.osso, fontFamily: COURIER }}>{ate.sub}</span></>}</div>
  </AbsoluteFill>;
};

// celular: tela de bloqueio com a hora e uma notificação de "mensagem enviada" (sem inventar o texto)
export const Celular: React.FC<{ r: number; hora: string; envio: number; titulo: string; linha: string; top?: number }> = ({ r, hora, envio, titulo, linha, top = 300 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.1, o(r) + 0.4, Easing.out(Easing.back(1.3)));
  const n = lin(t, o(envio) - 0.05, o(envio) + 0.35, Easing.out(Easing.back(1.6)));
  if (k <= 0) return null;
  const dots = Math.floor(t * 4) % 4;
  return <div style={{ position: "absolute", left: 270, top, width: 540, height: 900, borderRadius: 70, background: "linear-gradient(160deg,#1d1f26 0%,#07080b 100%)", border: "12px solid #2a2c33", boxShadow: "0 40px 120px rgba(0,0,0,0.9), inset 0 0 0 2px #444", transform: `translateY(${(1 - k) * 200}px) rotate(${(1 - k) * 6 - 1.5}deg)`, opacity: Math.min(1, k * 1.3), overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 200, top: 18, width: 120, height: 32, borderRadius: 20, background: "#000" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", fontFamily: SANS, fontWeight: 300, fontSize: 150, color: "#EEF0F5", letterSpacing: "-0.02em" }}>{hora}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 30, color: "rgba(238,240,245,0.7)" }}>{n > 0 ? "mensagem enviada" : `digitando${".".repeat(dots)}`}</div>
    {n > 0 && <div style={{ position: "absolute", left: 30, right: 30, top: 380, padding: "26px 28px", borderRadius: 30, background: "rgba(236,231,220,0.16)", backdropFilter: "blur(10px)", opacity: Math.min(1, n * 1.4), transform: `scale(${0.85 + 0.15 * n})` }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 30, color: "#EEF0F5" }}>{titulo}</div>
      <div style={{ marginTop: 8, fontFamily: SANS, fontWeight: 500, fontSize: 30, color: "rgba(238,240,245,0.85)" }}>{linha}</div>
    </div>}
  </div>;
};

// dois números lado a lado (idades, datas)
export const Par: React.FC<{ itens: [number, string, string][]; top?: number }> = ({ itens, top = 420 }) => {
  const { t, o } = useT();
  return <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", gap: 60 }}>
    {itens.map(([r, num, rot], i) => {
      const k = lin(t, o(r) - 0.05, o(r) + 0.3, Easing.out(Easing.back(1.7)));
      return <div key={i} style={{ width: 400, padding: "28px 0 24px", background: i ? C.lacre : "rgba(236,231,220,0.95)", textAlign: "center", opacity: Math.min(1, k * 1.4), transform: `scale(${0.6 + 0.4 * k}) rotate(${i ? 2 : -2}deg)`, boxShadow: "0 24px 60px rgba(0,0,0,0.8)" }}>
        <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 170, lineHeight: 1, color: i ? C.osso : C.tinta }}>{num}</div>
        <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 36, letterSpacing: "0.1em", color: i ? C.osso : C.tinta }}>{rot}</div>
      </div>;
    })}
  </div>;
};

// semáforo animado: verde até `amarelo`, vermelho a partir de `vermelho`; opcional carro chegando pela transversal
export const Semaforo: React.FC<{ r: number; amarelo?: number; vermelho: number; carro?: number; x?: number; top?: number }> = ({ r, amarelo, vermelho, carro, x = 700, top = 250 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.1, o(r) + 0.35, Easing.out(Easing.back(1.4)));
  if (k <= 0) return null;
  const ver = t >= o(vermelho), ama = !ver && amarelo !== undefined && t >= o(amarelo);
  const luz = (on: boolean, cor: string) => <div style={{ width: 150, height: 150, borderRadius: 75, margin: "18px auto", background: on ? cor : "#1b1b1d", boxShadow: on ? `0 0 60px 18px ${cor}, inset 0 -10px 20px rgba(0,0,0,0.3)` : "inset 0 6px 16px rgba(0,0,0,0.8)" }} />;
  const kc = carro === undefined ? 0 : lin(t, o(carro) - 0.6, o(carro), Easing.out(Easing.cubic));
  return <>
    <div style={{ position: "absolute", left: x, top, width: 210, padding: "10px 0", borderRadius: 30, background: "#111214", border: "6px solid #2c2d31", boxShadow: "0 30px 80px rgba(0,0,0,0.9)", transform: `translateY(${(1 - k) * -300}px)`, opacity: Math.min(1, k * 1.4) }}>
      {luz(ver, "#FF2B2B")}{luz(ama, "#FFB020")}{luz(!ver && !ama, "#21D16B")}
    </div>
    {carro !== undefined && kc > 0 && <div style={{ position: "absolute", left: interpolate(kc, [0, 1], [-420, 120]), top: top + 440, width: 360, height: 130 }}>
      <svg width="360" height="130" viewBox="0 0 360 130"><path d="M20 90 L50 45 Q60 30 80 30 L240 30 Q262 30 276 48 L310 80 Q340 84 344 100 L344 110 L16 110 L16 96 Z" fill={C.osso} /><circle cx="90" cy="112" r="20" fill="#0A0A0B" stroke={C.osso} strokeWidth="5" /><circle cx="270" cy="112" r="20" fill="#0A0A0B" stroke={C.osso} strokeWidth="5" /><rect x="320" y="84" width="22" height="12" fill="#FFE9A0" /></svg>
    </div>}
  </>;
};

// foto larga (aérea, TV 16:9 recortada) emoldurada no meio, com a própria foto desfocada ao fundo — não estica nem borra
export const Largo: React.FC<{ src: string; r: [number, number]; credito: string; ar?: number; top?: number; pos?: string; noite?: boolean; pb?: number }> = ({ src, r, credito, ar = 2.6, top = 640, pos = "50% 50%", noite, pb = 0 }) =>
  <Retrato src={src} r={r} credito={credito} top={top} w={1040} ar={ar} pos={pos} zoom={0.12} pb={() => pb + (noite ? 0.2 : 0)} />;

// vídeo real emoldurado (trecho de rede social/TV), com o próprio vídeo desfocado ao fundo. Começa a tocar em r0.
export const Tela: React.FC<{ src: string; r0: number; ar: number; credito: string; top?: number; w?: number; selo?: string }> = ({ src, r0, ar, credito, top = 380, w = 1000, selo }) => {
  const { t, o } = useT();
  const file = staticFile(`v/${src}.mp4`);
  const k = lin(t, o(r0), o(r0) + 0.3, Easing.out(Easing.cubic));
  return <Sequence from={q(o(r0))} layout="none">
    <AbsoluteFill><OffthreadVideo src={file} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.35)", transform: "scale(1.3)" }} /></AbsoluteFill>
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: w / ar, overflow: "hidden", border: "8px solid #D9D2C0", boxSizing: "border-box", boxShadow: "0 30px 90px rgba(0,0,0,0.9)", transform: `scale(${0.94 + 0.06 * k})` }}>
      <OffthreadVideo src={file} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      {selo && <div style={{ position: "absolute", left: 18, top: 18, padding: "6px 14px", background: C.lacre, color: C.osso, fontFamily: MONT, fontWeight: 800, fontSize: 30, display: "flex", alignItems: "center", gap: 10 }}><span style={{ width: 14, height: 14, borderRadius: 7, background: C.osso, opacity: Math.floor(t * 2) % 2 ? 1 : 0.3 }} />{selo}</div>}
    </div>
    <Cred t={credito} />
  </Sequence>;
};
// recorte de jornal: veículo + data + manchete real (sem logo), entra de lado
export const Manchete: React.FC<{ r: number; veiculo: string; data: string; titulo: string; top?: number; rot?: number; x?: number }> = ({ r, veiculo, data, titulo, top = 420, rot = -2, x = 90 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.4, Easing.out(Easing.back(1.3)));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: x, right: 1080 - x - 900, top, width: 900, padding: "30px 38px 36px", background: "#F2EDE1", boxShadow: "0 24px 70px rgba(0,0,0,0.85)", transform: `translateX(${(1 - k) * 700}px) rotate(${rot}deg)`, opacity: Math.min(1, k * 1.5) }}>
    <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "3px solid #1A1A1A", paddingBottom: 10, marginBottom: 18, fontFamily: COURIER, fontSize: 26, color: "#333", textTransform: "uppercase", letterSpacing: 1 }}><span style={{ fontWeight: 700 }}>{veiculo}</span><span>{data}</span></div>
    <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontWeight: 700, fontSize: 52, lineHeight: 1.12, color: "#111" }}>{titulo}</div>
  </div>;
};
