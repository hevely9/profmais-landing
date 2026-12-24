import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import palavras from "../../public/palavras-trianon.json";
import { C, COURIER, Carimbo, Contador, ELITE, Faixa, MONT, Plano, Reel, Rotulo, SANS, SERIF, SOMBRA, Titulo, TituloVivo, clamp, lin, mkCtx, useT } from "../kit";
import { Mural } from "../dossie";

// ÁLIBI · MANÍACO DO TRIANON (Av. Paulista, São Paulo, 1986–1989). Narração: James (eleven_v4), 3 min.
// Fatos: Wikipédia PT ("Maníaco do Trianon") e EN ("Fortunato Botton Neto"); a PT cita a Superinteressante (digital e ligação).
// Série da HBO Max anunciada em jun/2025 (CNN Brasil, Tela Viva), sem data de estreia. Nada gráfico; vítimas sem foto.
// Imagens: Parque Trianon e Av. Paulista (Wikimedia Commons, licenças nos créditos); foto do Fortunato = reprodução da imprensa.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxTri = mkCtx({
  caso: "Nº 053", audio: "trianon", words: (palavras as Ws).words, lead: 0.1, fimVozRaw: 186.85, final: "alibi", proximo: "NO PERFIL", cta: ["", ""],
  chave: /^(13|paulista|trianon|pilo|chantage|polícia|armadilha|extorsão|aids|silêncio|digital|telefone|taubaté|hbo|max|1986|1987|1989|1997|gays|masp|nunca|três|sete|7|3|flagrante|rastreou|condenação|escondido)/i,
  semLegenda: [[-1, 3.45]],
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.55 }, { src: "whoosh", r: 3.45, vol: 0.3 }, { src: "impacto", r: 6.8, vol: 0.35 }, { src: "whoosh", r: 9.2, vol: 0.3 },
    { src: "carimbo", r: 15.8, vol: 0.5 }, { src: "whoosh", r: 17.1, vol: 0.3 }, { src: "tecla", r: 17.4, vol: 0.3 }, { src: "whoosh", r: 19.7, vol: 0.25 },
    { src: "tique", r: 22.08, vol: 0.35 }, { src: "tique", r: 25.32, vol: 0.35 }, { src: "whoosh", r: 26.2, vol: 0.25 }, { src: "subida", r: 30.2, vol: 0.3 },
    { src: "whoosh", r: 39.1, vol: 0.25 }, { src: "impacto", r: 42.82, vol: 0.45 }, { src: "carimbo", r: 46.16, vol: 0.5 }, { src: "whoosh", r: 50.9, vol: 0.25 },
    { src: "tique", r: 51.82, vol: 0.3 }, { src: "tique", r: 54.1, vol: 0.3 }, { src: "tique", r: 55.16, vol: 0.3 },
    { src: "whoosh", r: 56.2, vol: 0.25 }, { src: "coracao", r: 61.9, vol: 0.4 }, { src: "impacto", r: 65.5, vol: 0.4 }, { src: "whoosh", r: 66.5, vol: 0.25 },
    { src: "cassete", r: 70.0, vol: 0.3 }, { src: "tique", r: 73.2, vol: 0.3 }, { src: "tique", r: 81.76, vol: 0.3 }, { src: "tique", r: 89.66, vol: 0.3 }, { src: "tique", r: 91.1, vol: 0.3 },
    { src: "carimbo", r: 92.94, vol: 0.45 }, { src: "whoosh", r: 94.2, vol: 0.25 }, { src: "impacto", r: 97.5, vol: 0.35 }, { src: "whoosh", r: 102.9, vol: 0.25 },
    { src: "impacto", r: 106.68, vol: 0.35 }, { src: "tecla", r: 109.3, vol: 0.3 }, { src: "carimbo", r: 113.0, vol: 0.45 }, { src: "subida", r: 114.6, vol: 0.3 },
    { src: "impacto", r: 118.32, vol: 0.45 }, { src: "whoosh", r: 123.7, vol: 0.25 }, { src: "carimbo", r: 126.76, vol: 0.45 }, { src: "trava", r: 129.94, vol: 0.4 },
    { src: "impacto", r: 131.48, vol: 0.55 }, { src: "carimbo", r: 133.26, vol: 0.45 }, { src: "tecla", r: 134.5, vol: 0.3 }, { src: "tique", r: 137.62, vol: 0.4 },
    { src: "subida", r: 141.3, vol: 0.3 }, { src: "tique", r: 143.48, vol: 0.35 }, { src: "whoosh", r: 146.0, vol: 0.25 }, { src: "tique", r: 149.12, vol: 0.35 },
    { src: "impacto", r: 151.74, vol: 0.4 }, { src: "impacto", r: 153.86, vol: 0.4 }, { src: "impacto", r: 155.68, vol: 0.5 }, { src: "trava", r: 157.92, vol: 0.45 },
    { src: "carimbo", r: 164.22, vol: 0.45 }, { src: "whoosh", r: 165.5, vol: 0.25 }, { src: "tique", r: 174.52, vol: 0.35 }, { src: "whoosh", r: 176.6, vol: 0.25 },
  ],
});

// créditos
const CR_PILO = "Reprodução · imprensa (Fortunato Botton Neto)";
const CR = {
  vista: "Foto: Gabriela M. Fernandes · CC BY 4.0 · Wikimedia Commons",
  parque: "Foto: Boaventuravinicius · CC BY 4.0 · Wikimedia Commons",
  ebdc: "Foto: EM.Antunes · CC BY-SA 4.0 · Wikimedia Commons",
  ebdc6: "Foto: Lrdeoliveira · CC BY-SA 4.0 · Wikimedia Commons",
  masp: "MASP, Av. Paulista · Foto: Cleber Vallin · CC BY-SA 4.0 · Wikimedia Commons",
  tw: "Av. Paulista · Foto: Sérgio Valle Duarte · CC BY 3.0 · Wikimedia Commons",
  pano: "Parque Trianon · Foto: Diego Torres Silvestre · CC BY 2.0 · Wikimedia Commons",
  p16: "Parque Trianon · Foto: Mike Peel · CC BY-SA 4.0 · Wikimedia Commons",
};
const Cred: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 34, top: 1262, fontFamily: SANS, fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;

// foto em tela cheia com zoom contínuo
const FotoCheia: React.FC<{ src: string; r: [number, number]; credito: string; pos?: string; zoom?: [number, number]; a?: number; pb?: number; noite?: boolean }> = ({ src, r, credito, pos = "50% 50%", zoom = [1.05, 1.18], a = 0.3, pb = 0, noite }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[1]), Easing.linear);
  const f = noite ? "brightness(0.82) contrast(1.12) saturate(0.7) hue-rotate(185deg) sepia(0.1)" : `grayscale(${pb}) contrast(1.06)`;
  return <>
    <AbsoluteFill><Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom[0] + (zoom[1] - zoom[0]) * k})`, filter: f }} /></AbsoluteFill>
    {noite && <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,14,30,0.4), rgba(8,10,20,0.05) 50%, rgba(8,10,20,0.45))" }} />}
    <AbsoluteFill style={{ background: `rgba(10,10,11,${Math.min(a, 0.5)})` }} />
    <Cred t={credito} />
  </>;
};
// foto emoldurada sobre fundo desfocado (horizontal ou retrato), sem esticar
const Retrato: React.FC<{ src: string; r: [number, number]; credito: string; top?: number; w?: number; ar: number; pos?: string; pb?: (t: number) => number; rot?: number; zoom?: number }> = ({ src, r, credito, top = 360, w = 900, ar, pos = "50% 40%", pb, rot = 0, zoom = 0.08 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[1]), Easing.linear);
  const g = pb ? pb(t) : 0;
  const file = staticFile(`img/${src}.jpg`);
  return <>
    <AbsoluteFill><Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) grayscale(0.6) brightness(0.35)", transform: "scale(1.25)" }} /></AbsoluteFill>
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: w / ar, overflow: "hidden", border: "10px solid #D9D2C0", boxSizing: "border-box", boxShadow: "0 30px 90px rgba(0,0,0,0.9)", transform: `rotate(${rot}deg)` }}>
      <Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${1.0 + zoom * k})`, filter: `grayscale(${g}) contrast(1.06)` }} />
    </div>
    <Cred t={credito} />
  </>;
};
const Flash: React.FC<{ r: number }> = ({ r }) => {
  const { t, o } = useT();
  const k = 1 - lin(t, o(r), o(r) + 0.18, Easing.out(Easing.quad));
  if (t < o(r) || k <= 0) return null;
  return <AbsoluteFill style={{ background: "#fff", opacity: 0.65 * k }} />;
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

// mapa da Paulista: avenida, MASP de um lado, Parque Trianon do outro
const Mapa: React.FC<{ r: number; parque: number; masp: number }> = ({ r, parque, masp }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 1.2, Easing.inOut(Easing.cubic));
  const kp = lin(t, o(parque) - 0.05, o(parque) + 0.4, Easing.out(Easing.back(1.6)));
  const km = lin(t, o(masp) - 0.05, o(masp) + 0.4, Easing.out(Easing.back(1.6)));
  const pulso = 1 + 0.12 * Math.sin(t * 6);
  return <AbsoluteFill>
    <svg width="1080" height="1920" style={{ position: "absolute" }}>
      <defs><pattern id="gr" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(236,231,220,0.07)" strokeWidth="1" /></pattern></defs>
      <rect width="1080" height="1920" fill="url(#gr)" />
      {/* ruas transversais */}
      {[200, 380, 700, 880].map((x, i) => <line key={i} x1={x} y1={420} x2={x - 60} y2={1220} stroke="rgba(236,231,220,0.22)" strokeWidth="10" strokeDasharray={900} strokeDashoffset={900 * (1 - k)} />)}
      {/* a avenida */}
      <line x1={60} y1={860} x2={60 + 960 * k} y2={760} stroke={C.osso} strokeWidth="34" strokeLinecap="round" opacity="0.85" />
      <line x1={60} y1={860} x2={60 + 960 * k} y2={760} stroke="#0A0A0B" strokeWidth="3" strokeDasharray="24 20" />
      {/* parque (lado de baixo) */}
      <g opacity={kp} transform={`translate(560 990) scale(${0.7 + 0.3 * kp})`}>
        <rect x="-150" y="-110" width="300" height="200" rx="24" fill="rgba(70,140,80,0.55)" stroke="#7FD38A" strokeWidth="5" />
        {[[-90, -50], [-20, -60], [60, -40], [-60, 20], [20, 10], [90, 30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="26" fill="rgba(127,211,138,0.6)" />)}
      </g>
      {/* MASP (lado de cima) */}
      <g opacity={km} transform={`translate(500 640) scale(${0.7 + 0.3 * km})`}>
        <rect x="-140" y="-60" width="280" height="90" fill="rgba(224,53,63,0.35)" stroke={C.verm} strokeWidth="5" />
        <rect x="-140" y="30" width="18" height="40" fill={C.verm} /><rect x="122" y="30" width="18" height="40" fill={C.verm} />
      </g>
      {kp > 0.5 && <circle cx={560} cy={990} r={170 * pulso} fill="none" stroke={C.verm} strokeWidth="4" opacity="0.6" />}
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1110, textAlign: "center", opacity: kp, fontFamily: MONT, fontWeight: 800, fontSize: 56, color: "#9FE3A8", textShadow: SOMBRA }}>PARQUE TRIANON</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 500, textAlign: "center", opacity: km, fontFamily: MONT, fontWeight: 800, fontSize: 52, color: C.verm, textShadow: SOMBRA }}>MASP</div>
    <div style={{ position: "absolute", left: 120, top: 905, opacity: k, fontFamily: COURIER, fontWeight: 700, fontSize: 30, letterSpacing: "0.2em", color: C.osso, transform: "rotate(-6deg)", textShadow: SOMBRA }}>AV. PAULISTA</div>
  </AbsoluteFill>;
};

// ficha do "perfil" que ele escolhia
const Ficha: React.FC<{ r: number; itens: [number, string][] }> = ({ r, itens }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.45, Easing.out(Easing.cubic));
  return <div style={{ position: "absolute", left: 90, right: 90, top: 380, padding: "40px 46px", background: C.papel, transform: `rotate(-1.2deg) translateY(${(1 - k) * 60}px)`, opacity: k, boxShadow: "0 30px 80px rgba(0,0,0,0.8)" }}>
    <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 30, letterSpacing: "0.16em", color: C.lacre }}>O TIPO DE CLIENTE QUE ELE ESCOLHIA</div>
    <div style={{ height: 3, background: C.tinta, opacity: 0.4, margin: "16px 0 22px" }} />
    {itens.map(([ri, txt], i) => {
      const ik = lin(t, o(ri) - 0.05, o(ri) + 0.3, Easing.out(Easing.cubic));
      return <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, opacity: ik, transform: `translateX(${(1 - ik) * -30}px)`, fontFamily: MONT, fontWeight: 800, fontSize: 60, color: C.tinta, lineHeight: 1.45 }}>
        <span style={{ width: 46, height: 46, border: `5px solid ${C.tinta}`, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: C.lacre }}>{ik > 0.6 ? "✓" : ""}</span>{txt}</div>;
    })}
  </div>;
};

// passo a passo (sem detalhe gráfico)
const Passos: React.FC<{ itens: [number, string][]; top?: number }> = ({ itens, top = 330 }) => {
  const { t, o } = useT();
  return <div style={{ position: "absolute", left: 70, right: 70, top }}>
    {itens.map(([r, txt], i) => {
      const k = lin(t, o(r) - 0.05, o(r) + 0.3, Easing.out(Easing.back(1.4)));
      if (k <= 0) return null;
      const ultimo = i === itens.length - 1;
      return <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 24, opacity: Math.min(1, k * 1.4), transform: `translateX(${(1 - k) * 50}px)` }}>
        <div style={{ width: 84, height: 84, borderRadius: 42, background: ultimo ? C.lacre : "rgba(236,231,220,0.15)", border: `3px solid ${ultimo ? C.verm : C.osso}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 800, fontSize: 44, color: C.osso }}>{i + 1}</div>
        <div style={{ padding: "12px 22px", background: "rgba(10,10,11,0.82)", fontFamily: MONT, fontWeight: 800, fontSize: 52, color: ultimo ? C.verm : C.osso }}>{txt}</div>
      </div>;
    })}
  </div>;
};

// bilhete de chantagem datilografado
const Bilhete: React.FC<{ r: number; linhas: string[]; top?: number; rot?: number; vel?: number }> = ({ r, linhas, top = 420, rot = -2, vel = 24 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.1, o(r) + 0.35, Easing.out(Easing.cubic));
  const total = linhas.join("\n");
  const n = Math.max(0, Math.floor((t - o(r)) * vel));
  const vis = total.slice(0, n);
  return <div style={{ position: "absolute", left: 100, right: 100, top, padding: "50px 50px 60px", background: "#F2EAD3", transform: `rotate(${rot}deg) scale(${0.9 + 0.1 * k})`, opacity: k, boxShadow: "0 30px 80px rgba(0,0,0,0.85)" }}>
    <div style={{ whiteSpace: "pre-wrap", fontFamily: COURIER, fontWeight: 700, fontSize: 56, lineHeight: 1.3, color: "#1A1714" }}>{vis}<span style={{ opacity: Math.floor(t * 3) % 2 ? 1 : 0 }}>▍</span></div>
  </div>;
};

// impressão digital com laser
const Digital: React.FC<{ r: number; ok: number }> = ({ r, ok }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.5, Easing.out(Easing.cubic));
  const scan = ((t - o(r)) % 1.6) / 1.6;
  const casou = t >= o(ok);
  const cor = casou ? C.verm : "#7FD3C8";
  return <div style={{ position: "absolute", left: 290, top: 380, width: 500, height: 620, opacity: k }}>
    <svg width="500" height="620" viewBox="0 0 100 124">
      {Array.from({ length: 13 }, (_, i) => <ellipse key={i} cx="50" cy="62" rx={6 + i * 3.4} ry={9 + i * 4.2} fill="none" stroke={cor} strokeWidth="1.1" strokeDasharray={`${8 + (i % 3) * 5} ${2 + (i % 4)}`} transform={`rotate(${(i % 2 ? 4 : -3)} 50 62)`} opacity={0.55 + 0.03 * i} />)}
    </svg>
    {!casou && <div style={{ position: "absolute", left: -40, right: -40, top: 620 * scan, height: 6, background: "#7FD3C8", boxShadow: "0 0 30px #7FD3C8" }} />}
    {casou && <div style={{ position: "absolute", left: -60, right: -60, top: 250, textAlign: "center", padding: "10px 0", background: C.lacre, fontFamily: MONT, fontWeight: 800, fontSize: 48, color: "#fff", transform: "rotate(-6deg)" }}>COMPATÍVEL</div>}
  </div>;
};

// telefone rastreado
const Rastreio: React.FC<{ r: number; achou: number }> = ({ r, achou }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.4, Easing.out(Easing.cubic));
  const ak = lin(t, o(achou) - 0.1, o(achou) + 0.3, Easing.out(Easing.back(1.6)));
  const ondas = [0, 0.5, 1.0].map((d) => ((t - o(r) + d) % 1.5) / 1.5);
  return <AbsoluteFill style={{ opacity: k }}>
    <svg width="1080" height="1920" style={{ position: "absolute" }}>
      {ondas.map((w, i) => <circle key={i} cx={300} cy={760} r={60 + w * 360} fill="none" stroke="#9CC4E8" strokeWidth="4" opacity={1 - w} />)}
      <path d={`M 300 760 Q 540 520 ${300 + 480 * Math.min(1, k * 1.2)} ${760 + 120 * Math.min(1, k * 1.2)}`} stroke={C.verm} strokeWidth="6" fill="none" strokeDasharray="18 12" />
    </svg>
    <div style={{ position: "absolute", left: 230, top: 680, width: 140, height: 160, borderRadius: 18, background: "#1E1E22", border: "4px solid #9CC4E8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 86 }}>☎</div>
    <div style={{ position: "absolute", left: 650, top: 790, width: 300, padding: "14px 0", textAlign: "center", border: `4px solid ${ak > 0.5 ? C.verm : C.ossoE}`, background: "rgba(10,10,11,0.85)", fontFamily: COURIER, fontWeight: 700, fontSize: 34, color: ak > 0.5 ? C.verm : C.ossoE }}>{ak > 0.5 ? "RASTREADA" : "BUSCANDO…"}</div>
  </AbsoluteFill>;
};

// funil 13 → 7 → 3
const Funil: React.FC<{ marcas: [number, number, string][] }> = ({ marcas }) => {
  const { t, o } = useT();
  return <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
    {marcas.map(([r, n, lbl], i) => {
      const k = lin(t, o(r) - 0.05, o(r) + 0.35, Easing.out(Easing.back(1.5)));
      const w = [900, 640, 380][i];
      const ultimo = i === marcas.length - 1;
      return <div key={i} style={{ width: w, padding: "18px 0", textAlign: "center", opacity: Math.min(1, k * 1.4), transform: `scale(${0.7 + 0.3 * k})`, background: ultimo ? C.lacre : "rgba(10,10,11,0.85)", border: `4px solid ${ultimo ? C.verm : "rgba(236,231,220,0.5)"}`, boxShadow: "0 20px 50px rgba(0,0,0,0.7)" }}>
        <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 130, color: C.osso, lineHeight: 1 }}>{n}</div>
        <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 32, letterSpacing: "0.16em", color: ultimo ? "#fff" : C.fita, marginTop: 6 }}>{lbl}</div>
      </div>;
    })}
  </div>;
};

// 13 marcas: só 3 viraram condenação
const Treze: React.FC<{ r: number; tres: number }> = ({ r, tres }) => {
  const { t, o } = useT();
  const k3 = lin(t, o(tres) - 0.1, o(tres) + 0.4);
  return <div style={{ position: "absolute", left: 90, right: 90, top: 380, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 22 }}>
    {Array.from({ length: 13 }, (_, i) => {
      const k = lin(t, o(r) + i * 0.08, o(r) + i * 0.08 + 0.25, Easing.out(Easing.back(1.6)));
      const conde = i < 3;
      const cor = conde && k3 > 0.5 ? C.verm : "rgba(236,231,220,0.75)";
      return <div key={i} style={{ height: 150, border: `5px solid ${cor}`, background: conde && k3 > 0.5 ? "rgba(163,20,28,0.35)" : "rgba(10,10,11,0.6)", opacity: Math.min(1, k * 1.4) * (conde ? 1 : 1 - 0.55 * k3), transform: `scale(${0.6 + 0.4 * k})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 800, fontSize: 52, color: cor }}>{i + 1}</div>;
    })}
  </div>;
};

// grades de cela
const Grades: React.FC<{ r: number }> = ({ r }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.1, o(r) + 0.35, Easing.out(Easing.bounce));
  return <AbsoluteFill style={{ transform: `translateY(${(1 - k) * -1920}px)` }}>
    {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", top: 0, bottom: 0, left: 40 + i * 125, width: 26, background: "linear-gradient(90deg, #2A2A2E, #8A8A90 40%, #3A3A40)", boxShadow: "6px 0 18px rgba(0,0,0,0.7)" }} />)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, height: 26, background: "linear-gradient(180deg, #2A2A2E, #8A8A90 40%, #3A3A40)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1180, height: 26, background: "linear-gradient(180deg, #2A2A2E, #8A8A90 40%, #3A3A40)" }} />
  </AbsoluteFill>;
};

// envelope de dinheiro (a armadilha)
const Envelope: React.FC<{ r: number }> = ({ r }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.05, o(r) + 0.4, Easing.out(Easing.back(1.4)));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 250, top: 700, width: 580, height: 340, background: "#C9A56A", border: "4px solid #8A6A3A", transform: `rotate(-5deg) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 1.4), boxShadow: "0 30px 70px rgba(0,0,0,0.85)" }}>
    <svg width="580" height="340" style={{ position: "absolute" }}><path d="M 0 0 L 290 190 L 580 0" fill="none" stroke="#8A6A3A" strokeWidth="5" /></svg>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 30, textAlign: "center", fontFamily: COURIER, fontWeight: 700, fontSize: 40, color: "#3A2A1C" }}>A ENTREGA DO DINHEIRO</div>
  </div>;
};

const REC: React.FC<{ r: number }> = ({ r }) => {
  const { t, o } = useT();
  if (t < o(r)) return null;
  const on = Math.floor(t * 2.4) % 2 === 0;
  return <div style={{ position: "absolute", left: 70, top: 300, display: "flex", alignItems: "center", gap: 12, padding: "8px 18px", border: `3px solid ${C.verm}`, background: "rgba(10,10,11,0.7)", fontFamily: MONT, fontWeight: 800, fontSize: 34, color: C.verm, letterSpacing: "0.1em" }}>
    <span style={{ width: 18, height: 18, borderRadius: 9, background: C.verm, opacity: on ? 1 : 0.2 }} />POLÍCIA NA ESPERA</div>;
};

// itens que ele levava
const Itens: React.FC<{ r: number }> = ({ r }) => {
  const { t, o } = useT();
  const lista = ["RELÓGIO", "DINHEIRO", "JOIAS", "CHEQUES"];
  return <div style={{ position: "absolute", left: 80, right: 80, top: 480, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 22 }}>
    {lista.map((s, i) => {
      const k = lin(t, o(r) + i * 0.35, o(r) + i * 0.35 + 0.3, Easing.out(Easing.back(1.6)));
      return <div key={i} style={{ padding: "16px 30px", border: `4px dashed ${C.fita}`, background: "rgba(10,10,11,0.8)", fontFamily: MONT, fontWeight: 800, fontSize: 50, color: C.osso, opacity: Math.min(1, k * 1.4), transform: `scale(${0.7 + 0.3 * k}) rotate(${(i % 2 ? 2 : -2)}deg)` }}>{s}</div>;
    })}
  </div>;
};

// mural das vítimas (sem fotos, por respeito) ligado ao "mesmo jeito"
const MURAL = (
  <Mural
    itens={[
      { id: "v1", r: 73.2, x: 70, y: 380, w: 440, titulo: "DEZ/1986", sub: "decorador, 66 anos · 1ª vítima registrada", rot: -3 },
      { id: "v2", r: 81.76, x: 570, y: 560, w: 440, titulo: "AGO/1987", sub: "psiquiatra Antonio Carlos Di Giacomo", rot: 2 },
      { id: "v3", r: 89.66, x: 90, y: 820, w: 400, titulo: "DIRETOR DE TEATRO", sub: "morto no apartamento", rot: 2 },
      { id: "v4", r: 91.1, x: 590, y: 1000, w: 400, titulo: "PROFESSOR", sub: "morto no apartamento", rot: -2 },
    ]}
    fios={[{ a: "v1", b: "v2", r: 88.0 }, { a: "v2", b: "v3", r: 90.0 }, { a: "v3", b: "v4", r: 91.6 }]}
    camera={[[70, 1.08, 0, 40], [80, 1.12, -40, -20], [88.6, 1.0, 0, 0], [94, 0.96, 0, 0]]}
  />
);

export const Trianon: React.FC = () => (
  <Reel ctx={ctxTri}>
    {/* ═══ GANCHO (0–19,7 s) ═══ */}
    <Plano r={[-0.2, 3.45]} forte>
      <Retrato src="tr-pilo" r={[-0.2, 3.45]} credito={CR_PILO} top={390} w={700} ar={1000 / 1084} pos="50% 40%" zoom={0.12} rot={-1} />
      <TituloVivo top={175} size={84} destaque="13" linhas={[[["ATÉ", 0.0], ["13", 0.28]], [["HOMENS", 0.86], ["MORTOS", 1.24]]]} />
      <TituloVivo top={1175} size={52} destaque="PAULISTA" linhas={[[["PERTO", 1.94], ["DA", 2.36], ["AVENIDA", 2.62], ["PAULISTA", 2.9]]]} />
    </Plano>
    <Plano r={[3.45, 6.8]}>
      <FotoCheia src="tr-vista" r={[3.45, 6.8]} credito={CR.vista} pos="50% 60%" zoom={[1.1, 1.22]} noite a={0.15} />
      <Titulo r={3.5} top={330} size={88}>E QUASE NINGUÉM</Titulo>
      <Faixa r={4.9} texto="FOI ATRÁS DO ASSASSINO" top={460} size={60} />
    </Plano>
    <Plano r={[6.8, 9.2]}>
      <FotoCheia src="tr-masp2" r={[6.8, 9.2]} credito={CR.masp} pos="40% 50%" zoom={[1.1, 1.2]} a={0.3} />
      <Rotulo r={6.85} texto="ESSA HISTÓRIA VAI VIRAR SÉRIE" top={340} size={44} cor={C.fita} />
      <Titulo r={8.5} top={420} size={130}>HBO MAX</Titulo>
      <Rotulo r={8.8} texto="série anunciada em 2025 · ainda sem estreia" top={600} size={34} />
    </Plano>
    <Plano r={[9.2, 14.0]}>
      <Retrato src="tr-masp" r={[9.2, 14.0]} credito={CR.masp} top={530} w={960} ar={1280 / 960} pb={() => 0.8} rot={-1} />
      <Faixa r={9.8} texto="ISSO ACONTECEU DE VERDADE" top={280} size={52} />
      <Titulo r={11.44} top={380} size={84}>SÃO PAULO</Titulo>
      <Rotulo r={12.4} texto="FIM DOS ANOS 80 · 1986–1989" top={1180} size={40} cor={C.fita} />
    </Plano>
    <Plano r={[14.0, 17.1]}>
      <Tremor r={15.8}><Retrato src="tr-pilo" r={[14.0, 17.1]} credito={CR_PILO} top={430} w={680} ar={1000 / 1084} pos="50% 40%" pb={() => 0.7} rot={1} /></Tremor>
      <Titulo r={14.26} top={240} size={64}>QUEM DERRUBOU O ASSASSINO</Titulo>
      <Carimbo r={15.82} texto="NÃO FOI A POLÍCIA" x={540} y={1215} rot={-5} size={78} />
    </Plano>
    <Plano r={[17.1, 19.7]}>
      <FotoCheia src="tr-tronco" r={[17.1, 19.7]} credito={CR.parque} zoom={[1.1, 1.2]} a={0.6} />
      <Rotulo r={17.12} texto="FOI UM RAPAZ QUE ELE CHANTAGEAVA" top={300} size={44} cor={C.fita} />
      <Bilhete r={17.4} linhas={["OU VOCÊ PAGA…", "OU EU CONTO."]} top={480} vel={18} />
    </Plano>
    <Flash r={3.45} /><Flash r={6.8} /><Flash r={9.2} /><Flash r={14.0} /><Flash r={17.1} />

    {/* ═══ O LUGAR ═══ */}
    <Plano r={[19.7, 26.2]}>
      <FotoCheia src="tr-pano" r={[19.7, 26.2]} credito={CR.pano} zoom={[1.0, 1.1]} a={0.82} pos="40% 50%" />
      <Rotulo r={19.8} texto="PRA ENTENDER, A GENTE VOLTA PRO" top={280} size={40} cor={C.fita} />
      <Mapa r={20.0} parque={22.08} masp={25.32} />
    </Plano>
    <Plano r={[26.2, 30.2]}>
      <FotoCheia src="tr-p19" r={[26.2, 30.2]} credito={CR.p16} zoom={[1.05, 1.15]} a={0.25} />
      <Titulo r={26.32} top={300} size={110}>DE DIA</Titulo>
      <Pop r={27.66} style={{ left: 90, top: 520 }}><div style={{ padding: "12px 26px", background: C.osso, fontFamily: MONT, fontWeight: 800, fontSize: 56, color: C.tinta }}>TERNO</div></Pop>
      <Pop r={28.44} style={{ left: 400, top: 650 }}><div style={{ padding: "12px 26px", background: C.osso, fontFamily: MONT, fontWeight: 800, fontSize: 56, color: C.tinta }}>MUSEU</div></Pop>
      <Pop r={29.3} style={{ left: 640, top: 780 }}><div style={{ padding: "12px 26px", background: C.osso, fontFamily: MONT, fontWeight: 800, fontSize: 56, color: C.tinta }}>BANCO</div></Pop>
    </Plano>
    <Plano r={[30.2, 33.4]}>
      <FotoCheia src="tr-ebdc8" r={[30.2, 33.4]} credito={CR.ebdc} zoom={[1.1, 1.25]} noite a={0.2} />
      <Titulo r={30.24} top={300} size={110}>À NOITE</Titulo>
      <Rotulo r={31.28} texto="o parque virava outro lugar" top={450} size={44} />
    </Plano>
    <Plano r={[33.4, 39.1]}>
      <FotoCheia src="tr-ponte" r={[33.4, 39.1]} credito={CR.parque} zoom={[1.05, 1.2]} noite a={0.25} />
      <Rotulo r={33.46} texto="PONTO DE ENCONTRO DE" top={300} size={42} cor={C.fita} />
      <Titulo r={34.7} top={370} size={84}>HOMENS GAYS</Titulo>
      <Faixa r={36.9} texto="QUE PRECISAVAM SE ESCONDER" top={500} size={52} />
    </Plano>

    {/* ═══ QUEM ERA ═══ */}
    <Plano r={[39.1, 45.0]}>
      <Retrato src="tr-pilo" r={[39.1, 45.0]} credito={CR_PILO} top={300} w={720} ar={1000 / 1084} pos="50% 40%" rot={1} pb={(t) => interpolate(t, [39, 42.8], [0.9, 0.2], clamp)} />
      <Rotulo r={39.3} texto="UM RAPAZ DE 20 E POUCOS ANOS" top={1080} size={40} cor={C.fita} />
      <Titulo r={42.82} top={1140} size={70}>FORTUNATO BOTTON NETO</Titulo>
    </Plano>
    <Flash r={42.82} />
    <Plano r={[45.0, 50.9]}>
      <Retrato src="tr-pilo" r={[45.0, 50.9]} credito={CR_PILO} top={410} w={700} ar={1000 / 1084} pos="50% 40%" rot={-1} />
      <Rotulo r={45.1} texto="NA RUA, ELE ERA O" top={300} size={44} cor={C.fita} />
      <Carimbo r={46.16} texto="PILO" x={830} y={470} rot={-12} size={110} />
      <Faixa r={47.18} texto="GAROTO DE PROGRAMA" top={1180} size={54} />
    </Plano>
    <Plano r={[50.9, 56.2]}>
      <FotoCheia src="tr-p16b" r={[50.9, 56.2]} credito={CR.p16} zoom={[1.05, 1.15]} a={0.55} />
      <Ficha r={50.9} itens={[[51.82, "30 a 50 anos"], [54.1, "moravam sozinhos"], [55.16, "tinham dinheiro"]]} />
    </Plano>

    {/* ═══ COMO ELE AGIA (sem detalhe gráfico) ═══ */}
    <Plano r={[56.2, 61.9]}>
      <FotoCheia src="tr-masp" r={[56.2, 61.9]} credito={CR.masp} pos="15% 50%" zoom={[1.05, 1.18]} a={0.45} />
      <Passos itens={[[57.28, "O APARTAMENTO DELES"], [59.1, "A BEBIDA"], [61.44, "SEM REAÇÃO"]]} />
    </Plano>
    <Plano r={[61.9, 66.5]}>
      <FotoCheia src="tr-tw" r={[61.9, 66.5]} credito={CR.tw} pos="75% 50%" zoom={[1.1, 1.2]} a={0.3} />
      <Titulo r={62.48} top={380} size={74}>AMARRAVA AS VÍTIMAS</Titulo>
      <Carimbo r={65.5} texto="E MATAVA" x={540} y={720} rot={-8} size={110} />
    </Plano>
    <Flash r={65.5} />
    <Plano r={[66.5, 70.0]}>
      <FotoCheia src="tr-masp2" r={[66.5, 70.0]} credito={CR.masp} pos="80% 50%" zoom={[1.15, 1.25]} a={0.5} pb={0.6} />
      <Rotulo r={66.62} texto="DEPOIS IA EMBORA LEVANDO" top={320} size={44} cor={C.fita} />
      <Faixa r={68.54} texto="O QUE TINHA DE VALOR" top={420} size={60} />
    </Plano>

    {/* ═══ AS VÍTIMAS (mural sem fotos) ═══ */}
    <Plano r={[70.0, 79.6]}>{MURAL}<Titulo r={70.18} top={200} size={64}>DEZEMBRO DE 1986</Titulo></Plano>
    <Plano r={[79.6, 88.6]}>{MURAL}<Titulo r={79.8} top={200} size={64}>AGOSTO DE 1987</Titulo></Plano>
    <Plano r={[88.6, 94.2]}>{MURAL}<Carimbo r={92.94} texto="SEMPRE DO MESMO JEITO" x={540} y={260} rot={-4} size={64} /></Plano>

    {/* ═══ O SILÊNCIO ═══ */}
    <Plano r={[94.2, 97.4]}>
      <FotoCheia src="tr-masp" r={[94.2, 97.4]} credito={CR.masp} pos="60% 50%" zoom={[1.2, 1.3]} a={0.5} pb={1} />
      <Rotulo r={94.4} texto="A POLÍCIA ATÉ DESCONFIAVA DE UM" top={340} size={40} cor={C.fita} />
      <Titulo r={96.2} top={420} size={92}>ASSASSINO EM SÉRIE</Titulo>
    </Plano>
    <Plano r={[97.4, 102.9]}>
      <FotoCheia src="tr-ebdc12" r={[97.4, 102.9]} credito={CR.ebdc} zoom={[1.1, 1.22]} noite a={0.45} />
      <Rotulo r={97.5} texto="MAS AS VÍTIMAS ERAM HOMENS GAYS" top={300} size={42} cor={C.fita} />
      <Faixa r={99.76} texto="NO AUGE DO MEDO DA AIDS" top={380} size={56} />
      <Titulo r={101.7} top={1100} size={70}>QUASE NINGUÉM FALAVA</Titulo>
    </Plano>
    <Plano r={[102.9, 106.6]}>
      <FotoCheia src="tr-ebdc6" r={[102.9, 106.6]} credito={CR.ebdc6} zoom={[1.08, 1.2]} noite a={0.35} />
      <Titulo r={103.1} top={330} size={78}>ESCONDERAM A VIDA INTEIRA</Titulo>
      <Rotulo r={106.0} texto="quem eram" top={540} size={52} />
    </Plano>
    <Plano r={[106.6, 108.9]}>
      <Tremor r={106.68}><Retrato src="tr-pilo" r={[106.6, 108.9]} credito={CR_PILO} top={330} w={640} ar={1000 / 1084} pos="50% 40%" rot={-1} /></Tremor>
      <Faixa r={106.68} texto="E O PILO SABIA DISSO" top={1060} size={58} />
    </Plano>
    <Plano r={[108.9, 114.6]}>
      <FotoCheia src="tr-tronco" r={[108.9, 114.6]} credito={CR.parque} zoom={[1.15, 1.3]} a={0.65} />
      <Rotulo r={109.16} texto="ALGUNS CLIENTES, ELE CHANTAGEAVA" top={290} size={40} cor={C.fita} />
      <Bilhete r={109.3} linhas={["OU VOCÊ PAGA…", "OU EU CONTO", "PRA TODO MUNDO."]} top={420} vel={14} />
      <Carimbo r={113.0} texto="CHANTAGEM" x={680} y={980} rot={-10} size={84} />
    </Plano>
    <Plano r={[114.6, 118.2]}>
      <FotoCheia src="tr-vista" r={[114.6, 118.2]} credito={CR.vista} pos="50% 40%" zoom={[1.2, 1.35]} noite a={0.45} />
      <Titulo r={114.84} top={320} size={80}>ESSE SILÊNCIO</Titulo>
      <Rotulo r={115.64} texto="PROTEGEU O ASSASSINO POR" top={450} size={42} cor={C.fita} />
      <Contador r={116.4} ate={117.4} valor={3} sufixo=" ANOS" top={540} size={160} />
    </Plano>

    {/* ═══ A ARMADILHA ═══ */}
    <Plano r={[118.2, 123.7]}>
      <FotoCheia src="tr-masp2" r={[118.2, 123.7]} credito={CR.masp} pos="30% 50%" zoom={[1.1, 1.22]} a={0.5} />
      <Titulo r={118.32} top={300} size={180}>1989</Titulo>
      <Rotulo r={121.1} texto="UM ESTUDANTE" top={540} size={56} />
      <Faixa r={121.82} texto="RESOLVEU NÃO PAGAR MAIS" top={640} size={58} />
    </Plano>
    <Flash r={118.32} />
    <Plano r={[123.7, 129.7]}>
      <FotoCheia src="tr-p19v" r={[123.7, 129.7]} credito={CR.p16} zoom={[1.1, 1.25]} noite a={0.55} />
      <REC r={124.5} />
      <Rotulo r={123.88} texto="ELE FOI À POLÍCIA" top={400} size={48} />
      <Carimbo r={126.76} texto="ARMADILHA" x={540} y={560} rot={-6} size={100} />
      <Envelope r={127.72} />
    </Plano>
    <Plano r={[129.7, 134.3]}>
      <Tremor r={131.48} forca={20}><Retrato src="tr-pilo" r={[129.7, 134.3]} credito={CR_PILO} top={450} w={660} ar={1000 / 1084} pos="50% 40%" rot={2} /></Tremor>
      <Rotulo r={129.94} texto="O PILO APARECEU" top={240} size={46} cor={C.fita} />
      <Faixa r={131.48} texto="PRESO EM FLAGRANTE" top={320} size={64} />
      <Carimbo r={133.26} texto="POR EXTORSÃO" x={540} y={1215} rot={-5} size={80} />
    </Plano>
    <Flash r={131.48} />

    {/* ═══ A CONFISSÃO E AS PROVAS ═══ */}
    <Plano r={[134.3, 141.3]}>
      <FotoCheia src="tr-tw" r={[134.3, 141.3]} credito={CR.tw} pos="40% 50%" zoom={[1.2, 1.3]} a={0.5} pb={1} />
      <Rotulo r={134.42} texto="NA DELEGACIA, ELE COMEÇOU A FALAR" top={290} size={38} cor={C.fita} />
      <Bilhete r={135.6} linhas={["CONFISSÃO:", "7 HOMENS MORTOS", "DESDE 1986."]} top={420} rot={1} vel={20} />
      <Contador r={137.62} ate={138.4} valor={7} top={1000} size={150} cor={C.verm} />
    </Plano>
    <Plano r={[141.3, 146.0]}>
      <FotoCheia src="tr-p16b" r={[141.3, 146.0]} credito={CR.p16} zoom={[1.1, 1.2]} a={0.82} />
      <Rotulo r={141.44} texto="AS PISTAS JÁ ESTAVAM LÁ" top={250} size={44} cor={C.fita} />
      <Digital r={142.2} ok={144.9} />
      <Rotulo r={143.48} texto="IMPRESSÃO DIGITAL · QUARTO DA 1ª VÍTIMA" top={1080} size={34} />
    </Plano>
    <Plano r={[146.0, 150.1]}>
      <FotoCheia src="tr-p19" r={[146.0, 150.1]} credito={CR.p16} zoom={[1.1, 1.2]} a={0.82} />
      <Rotulo r={146.42} texto="UMA LIGAÇÃO FEITA DO TELEFONE DELA" top={300} size={38} cor={C.fita} />
      <Rastreio r={146.4} achou={149.12} />
    </Plano>
    <Plano r={[150.1, 156.4]}>
      <FotoCheia src="tr-tronco" r={[150.1, 156.4]} credito={CR.parque} zoom={[1.2, 1.3]} a={0.8} />
      <Funil marcas={[[151.74, 13, "MORTES SUSPEITAS"], [153.86, 7, "CONFESSADAS"], [155.68, 3, "CONDENAÇÕES"]]} />
    </Plano>

    {/* ═══ O FIM DELE ═══ */}
    <Plano r={[156.4, 160.0]}>
      <FotoCheia src="tr-tw" r={[156.4, 160.0]} credito={CR.tw} pos="85% 50%" zoom={[1.3, 1.4]} a={0.5} pb={1} />
      <Grades r={157.92} />
      <Titulo r={157.92} top={500} size={66}>CASA DE CUSTÓDIA</Titulo>
      <Titulo r={158.96} top={600} size={100}>TAUBATÉ</Titulo>
    </Plano>
    <Plano r={[160.0, 165.5]}>
      <FotoCheia src="tr-masp" r={[160.0, 165.5]} credito={CR.masp} pos="70% 50%" zoom={[1.3, 1.4]} a={0.5} pb={1} />
      <div style={{ position: "absolute", left: 80, right: 80, top: 360, padding: "44px 50px", background: C.papel, transform: "rotate(-1deg)", boxShadow: "0 30px 80px rgba(0,0,0,0.8)" }}>
        <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 30, letterSpacing: "0.14em", color: C.tinta, opacity: 0.75 }}>O PSIQUIATRA QUE EXAMINOU O PILO</div>
        <div style={{ height: 3, background: C.tinta, opacity: 0.5, margin: "16px 0 26px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 66, lineHeight: 1.18, color: C.tinta }}>se fosse solto, ele ia matar de novo.</div>
      </div>
      <Carimbo r={164.22} texto="LAUDO" x={760} y={980} rot={-10} size={90} />
    </Plano>
    <Plano r={[165.5, 172.1]}>
      <Retrato src="tr-pilo" r={[165.5, 172.1]} credito={CR_PILO} top={300} w={700} ar={1000 / 1084} pos="50% 40%" pb={(t) => interpolate(t, [165.8, 168.5], [0, 1], clamp)} />
      <Titulo r={165.8} top={1080} size={76}>ELE NUNCA SAIU</Titulo>
      <Rotulo r={168.32} texto="MORREU NA PRISÃO EM 1997 · complicações da AIDS" top={1180} size={32} cor={C.fita} />
    </Plano>

    {/* ═══ FECHAMENTO ═══ */}
    <Plano r={[172.1, 176.6]}>
      <FotoCheia src="tr-ebdc12" r={[172.1, 176.6]} credito={CR.ebdc} zoom={[1.2, 1.3]} a={0.78} pb={0.8} />
      <Rotulo r={172.24} texto="DAS 13 MORTES SUSPEITAS" top={250} size={44} cor={C.fita} />
      <Treze r={172.34} tres={174.52} />
      <Faixa r={175.0} texto="SÓ 3 VIRARAM CONDENAÇÃO" top={1000} size={56} />
    </Plano>
    <Plano r={[176.6, 180.1]}>
      <FotoCheia src="tr-vista" r={[176.6, 180.1]} credito={CR.vista} pos="50% 50%" zoom={[1.05, 1.15]} a={0.25} />
      <Titulo r={176.68} top={330} size={76}>O PARQUE TRIANON</Titulo>
      <Rotulo r={177.54} texto="continua lá, no meio da Paulista" top={440} size={44} />
    </Plano>
    <Plano r={[180.1, 187.2]}>
      <FotoCheia src="tr-pano" r={[180.1, 187.2]} credito={CR.pano} zoom={[1.0, 1.08]} a={0.55} pos="45% 50%" />
      <div style={{ position: "absolute", left: 60, right: 60, top: 420, textAlign: "center", fontFamily: ELITE, fontSize: 60, lineHeight: 1.3, color: C.osso, textShadow: SOMBRA }}>a história dessas vítimas<br />vai ser contada.</div>
      <Faixa r={183.68} texto="PRÓXIMO CASO NO PERFIL" top={760} size={52} />
      <Rotulo r={185.78} texto="SEGUE O ÁLIBI" top={870} size={56} />
    </Plano>
  </Reel>
);
