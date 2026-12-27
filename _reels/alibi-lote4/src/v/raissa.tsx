import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import palavras from "../../public/palavras-ra.json";
import { C, COURIER, Contador, MONT, Plano, Reel, SANS, SERIF, SOMBRA, lin, mkCtx, q, useT } from "../kit";

// ÁLIBI · RAÍSSA ELOÁ CAPARELLI DADONA (São Paulo, 29/09/2019).
// Gancho: a imagem real da câmera de rua (12h28) — ela de mãos dadas com o amigo de 12 anos (rosto dele já borrado na origem).
// Regras deste caso (vítima criança): nenhuma foto de rosto dela; nada do corpo; o abuso só é dito como consta na sentença.
// Fontes: Correio Braziliense/Estado de Minas (01/10/2019), Terra/Estadão (sentença, 06/11/2019), SBT News, ClickPB.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxRA = mkCtx({
  caso: "", audio: "ra-voz", trilha: "ra-trilha", words: (palavras as Ws).words, lead: 0, fimVozRaw: 145.55, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(raíssa|viva|9|amigo|12|morta|parque|ele|paulo|2019|morro|autista|vizinho|29|anhanguera|pula-pula|sumido|menina|câmeras|tranquila|sacola|quatro|ferida|vida|não|delegacia|desconhecido|confessou|isolado|escondeu|esconder|adulto|homicídio|vulnerável|fundação|três|liberdade|divulgado|perus|pouquíssimas)/i,
  sfx: [{ src: "carimbo", r: 54.45, vol: 0.3 }, { src: "carimbo", r: 88.55, vol: 0.3 }, { src: "carimbo", r: 96.9, vol: 0.3 }, { src: "carimbo", r: 130.6, vol: 0.3 }],
});

const VERM = "#E0353F";
const CR = "Reprodução · imprensa";
const WM = "Foto: Wikimedia Commons";
const Cr: React.FC<{ t?: string; top?: number }> = ({ t = CR, top = 1262 }) => <div style={{ position: "absolute", right: 120, top, fontFamily: SANS, fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;

const Entra: React.FC<{ r: number; children: React.ReactNode; top: number; d?: number }> = ({ r, children, top, d = 0.45 }) => {
  const { t } = useT();
  const k = lin(t, r - 0.05, r + d, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 60, right: 60, top, textAlign: "center", opacity: k, filter: `blur(${(1 - k) * 8}px)`, transform: `translateY(${(1 - k) * 24}px)` }}>{children}</div>;
};
const T1: React.FC<{ children: React.ReactNode; size?: number; cor?: string }> = ({ children, size = 84, cor = C.osso }) =>
  <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: size, lineHeight: 1.08, color: cor, textShadow: SOMBRA }}>{children}</div>;
const T2: React.FC<{ children: React.ReactNode; size?: number; cor?: string }> = ({ children, size = 34, cor = C.osso }) =>
  <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: size, letterSpacing: "0.2em", color: cor, textShadow: SOMBRA }}>{children}</div>;
const Selo: React.FC<{ r: number; texto: string; top: number; rot?: number; size?: number }> = ({ r, texto, top, rot = -7, size = 70 }) => {
  const { t } = useT();
  const k = lin(t, r - 0.02, r + 0.18, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center" }}>
    <span style={{ display: "inline-block", border: `7px solid ${VERM}`, color: VERM, padding: "6px 26px", fontFamily: MONT, fontWeight: 800, fontSize: size, letterSpacing: "0.05em", transform: `rotate(${rot}deg) scale(${2.2 - 1.2 * k})`, opacity: k, background: "rgba(0,0,0,0.45)" }}>{texto}</span>
  </div>;
};
const Nome: React.FC<{ r: number; nome: string; info: string; top?: number }> = ({ r, nome, info, top = 1080 }) => {
  const { t } = useT();
  const k = lin(t, r - 0.05, r + 0.45, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 0, top, transform: `translateX(${(1 - k) * -500}px)` }}>
    <div style={{ background: "#fff", color: "#111", fontFamily: MONT, fontWeight: 800, fontSize: 40, padding: "8px 26px 6px 40px" }}>{nome}</div>
    <div style={{ display: "inline-block", background: VERM, color: "#fff", fontFamily: MONT, fontWeight: 800, fontSize: 26, padding: "6px 22px 6px 40px", letterSpacing: "0.04em" }}>{info}</div>
  </div>;
};
// foto num quadro largo sobre ela mesma desfocada
const Tela: React.FC<{ src: string; r: [number, number]; pos?: [string, string]; z?: [number, number]; a?: number; pb?: boolean; top?: number; h?: number; inteira?: boolean }> =
  ({ src, r, pos = ["50% 40%", "50% 40%"], z = [1.0, 1.1], a = 0.3, pb = false, top = 200, h = 1060, inteira = false }) => {
  const { t } = useT();
  const k = lin(t, r[0], r[1], Easing.linear);
  const f = staticFile(`img/${src}.jpg`);
  const [x0, y0] = pos[0].split(" ").map(parseFloat), [x1, y1] = pos[1].split(" ").map(parseFloat);
  return <>
    <AbsoluteFill><Img src={f} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.3) grayscale(0.5)", transform: "scale(1.3)" }} /></AbsoluteFill>
    <div style={{ position: "absolute", left: 0, top, width: 1080, height: h, overflow: "hidden", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 8%, #000 88%, transparent 100%)" }}>
      <Img src={f} style={{ width: "100%", height: "100%", objectFit: inteira ? "contain" : "cover", objectPosition: `${x0 + (x1 - x0) * k}% ${y0 + (y1 - y0) * k}%`, filter: pb ? "grayscale(1) contrast(1.1) brightness(0.9)" : "contrast(1.06) saturate(0.95)", transform: `scale(${z[0] + (z[1] - z[0]) * k})` }} />
    </div>
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${a + 0.15}) 0%, rgba(0,0,0,${a * 0.5}) 40%, rgba(0,0,0,${a + 0.3}) 100%)` }} />
  </>;
};
const Video: React.FC<{ src: string; r0: number; from?: number; pb?: boolean; a?: number }> = ({ src, r0, from = 0, pb = false, a = 0.35 }) => (
  <Sequence from={q(r0)} layout="none">
    <AbsoluteFill><OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: pb ? "grayscale(1) contrast(1.1)" : "none" }} /></AbsoluteFill>
    <AbsoluteFill style={{ background: `rgba(0,0,0,${a})` }} />
  </Sequence>
);
const Item: React.FC<{ r: number; texto: string; top: number; size?: number }> = ({ r, texto, top, size = 64 }) => {
  const { t } = useT();
  const k = lin(t, r - 0.05, r + 0.3, Easing.out(Easing.back(1.6)));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 120, top, display: "flex", alignItems: "center", gap: 28, opacity: k, transform: `translateX(${(1 - k) * -60}px)` }}>
    <div style={{ width: 74, height: 74, border: `6px solid ${C.osso}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 800, fontSize: 60, color: VERM, transform: `scale(${k})` }}>✓</div>
    <span style={{ fontFamily: MONT, fontWeight: 800, fontSize: size, color: C.osso, textShadow: SOMBRA }}>{texto}</span>
  </div>;
};
const Flash: React.FC<{ r: number; v?: number }> = ({ r, v = 0.6 }) => {
  const { t } = useT();
  const k = Math.max(0, 1 - Math.abs(t - r) / 0.18);
  return k > 0 ? <AbsoluteFill style={{ background: `rgba(255,255,255,${k * v})` }} /> : null;
};


// câmera de rua: o clipe real num quadro largo, sobre ele mesmo desfocado
const CW = 1080, CH = 866;
const Cam: React.FC<{ r0: number; from?: number; top?: number; w?: number; pb?: boolean; rate?: number; a?: number }> = ({ r0, from = 0, top = 380, w = 1080, pb = false, rate = 1, a = 0.2 }) => {
  const h = (w / CW) * CH;
  const f = staticFile("v/ra-cftv.mp4");
  const filt = pb ? "grayscale(1) contrast(1.1) brightness(0.85)" : "contrast(1.05)";
  return <Sequence from={q(r0)} layout="none">
    <AbsoluteFill><OffthreadVideo src={f} startFrom={q(from)} playbackRate={rate} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(36px) brightness(0.3) ${pb ? "grayscale(1)" : ""}`, transform: "scale(1.25)" }} /></AbsoluteFill>
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: h, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.8)" }}>
      <OffthreadVideo src={f} startFrom={q(from)} playbackRate={rate} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: filt }} />
    </div>
    <AbsoluteFill style={{ background: `rgba(0,0,0,${a})` }} />
  </Sequence>;
};
// zoom na câmera acompanhando os dois (posição medida no clipe: ela vai de x 312 → 1053)
const CamZoom: React.FC<{ r0: number; from: number; dur: number }> = ({ r0, from, dur }) => {
  const { t } = useT();
  const k = lin(t, r0, r0 + dur, Easing.linear);
  const x = 600 + (880 - 600) * k + 40, y = 525 + (650 - 525) * k - 20, s = 2.1 + 0.25 * k;
  const top = 380;
  return <Sequence from={q(r0)} layout="none">
    <AbsoluteFill style={{ background: "#0A0A0B" }} />
    <div style={{ position: "absolute", left: 0, top, width: CW, height: CH, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.8)" }}>
      <OffthreadVideo src={staticFile("v/ra-cftv.mp4")} startFrom={q(from)} muted style={{ position: "absolute", left: 0, top: 0, width: CW, height: CH, transformOrigin: "0 0", transform: `translate(${CW / 2 - x * s}px, ${CH / 2 - y * s}px) scale(${s})`, filter: "contrast(1.08)" }} />
    </div>
  </Sequence>;
};
const Etiqueta: React.FC<{ r: number; texto: string; left: number; top: number; cor?: string }> = ({ r, texto, left, top, cor = "#fff" }) => {
  const { t } = useT();
  const k = lin(t, r - 0.05, r + 0.35, Easing.out(Easing.back(1.6)));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left, top, opacity: k, transform: `scale(${0.8 + 0.2 * k})`, transformOrigin: "0 0" }}>
    <span style={{ background: cor, color: cor === "#fff" ? "#111" : "#fff", fontFamily: MONT, fontWeight: 800, fontSize: 34, padding: "6px 18px 4px" }}>{texto}</span>
  </div>;
};
// gancho: cabeçalho do Álibi + a câmera real
const Gancho: React.FC = () => {
  const { t } = useT();
  const marca = lin(t, 0, 0.35, Easing.out(Easing.cubic)), linha = lin(t, 0.15, 0.7);
  const tit = ["A", "ÚLTIMA", "IMAGEM", "DA", "RAÍSSA", "VIVA"];
  const rec = Math.floor(t * 2) % 2 === 0;
  return <AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,10,11,0.9) 0%, rgba(10,10,11,0.0) 28%, rgba(10,10,11,0.0) 70%, rgba(10,10,11,0.85) 100%)" }} />
    <div style={{ position: "absolute", left: 40, top: 205, opacity: marca, transform: `translateX(${(1 - marca) * -30}px)` }}>
      <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 52, letterSpacing: "0.14em", color: C.osso }}>ÁLIBI</div>
      <div style={{ height: 4, width: 190 * linha, background: VERM, marginTop: 2 }} />
    </div>
    <div style={{ position: "absolute", right: 40, top: 214, opacity: marca, display: "flex", alignItems: "center", gap: 12, background: VERM, padding: "8px 18px" }}>
      <div style={{ width: 16, height: 16, borderRadius: 8, background: "#fff", opacity: rec ? 1 : 0.25 }} />
      <span style={{ fontFamily: MONT, fontWeight: 800, fontSize: 30, color: "#fff", letterSpacing: "0.06em" }}>CÂMERA REAL</span>
    </div>
    <div style={{ position: "absolute", left: 40, right: 40, top: 300, display: "flex", flexWrap: "wrap", columnGap: 18 }}>
      {tit.map((p, i) => {
        const k = lin(t, 0.05 + i * 0.13, 0.27 + i * 0.13, Easing.out(Easing.back(1.8)));
        return <span key={i} style={{ fontFamily: MONT, fontWeight: 800, fontSize: 74, lineHeight: 1.04, color: p === "VIVA" ? VERM : "#fff", opacity: Math.min(1, k * 1.5), transform: `scale(${1.4 - 0.4 * k})`, display: "inline-block", textShadow: SOMBRA }}>{p}</span>;
      })}
    </div>
  </AbsoluteFill>;
};
// dois cartões (sem foto: são crianças) ligados por um fio
const Duo: React.FC<{ r: number; top?: number }> = ({ r, top = 420 }) => {
  const { t } = useT();
  const a = lin(t, r, r + 0.4, Easing.out(Easing.back(1.4))), b = lin(t, r + 1.0, r + 1.4, Easing.out(Easing.back(1.4))), fio = lin(t, r + 1.6, r + 2.4);
  const Card: React.FC<{ k: number; x: number; nome: string; idade: string; rot: number }> = ({ k, x, nome, idade, rot }) => k <= 0 ? null :
    <div style={{ position: "absolute", left: x, top, width: 380, height: 470, background: "#EFE9DC", padding: 22, boxSizing: "border-box", transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * k})`, opacity: k, boxShadow: "0 25px 60px rgba(0,0,0,0.8)" }}>
      <div style={{ height: 300, background: "linear-gradient(180deg,#2a2a2e,#151517)", display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden" }}>
        <svg width="220" height="260" viewBox="0 0 220 260"><circle cx="110" cy="90" r="58" fill="#3c3c42" /><path d="M10 260 C20 170 70 150 110 150 C150 150 200 170 210 260 Z" fill="#3c3c42" /><text x="110" y="112" textAnchor="middle" fontFamily="Mont" fontWeight="800" fontSize="64" fill="#6a6a72">?</text></svg>
      </div>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 40, color: "#1A1714", marginTop: 18, textAlign: "center" }}>{nome}</div>
      <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 30, color: VERM, textAlign: "center" }}>{idade}</div>
    </div>;
  return <>
    {fio > 0 && <svg style={{ position: "absolute", left: 0, top: 0 }} width={1080} height={1920}><line x1={330} y1={top + 200} x2={330 + (750 - 330) * fio} y2={top + 200 + 40 * fio} stroke={VERM} strokeWidth={6} /></svg>}
    <Card k={a} x={90} nome="RAÍSSA" idade="9 ANOS" rot={-4} />
    <Card k={b} x={610} nome="O VIZINHO" idade="12 ANOS" rot={4} />
  </>;
};
// mapa simples: festa → parque, 4 km
const Mapa: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  const p1 = lin(t, r, r + 0.4, Easing.out(Easing.back(2))), p2 = lin(t, r + 0.5, r + 0.9, Easing.out(Easing.back(2))), d = lin(t, r + 0.9, r + 2.6, Easing.inOut(Easing.cubic));
  const A = [260, 860], B = [800, 470];
  const Pin: React.FC<{ k: number; x: number; y: number; nome: string; dx: number }> = ({ k, x, y, nome, dx }) => k <= 0 ? null : <>
    <div style={{ position: "absolute", left: x - 26, top: y - 26, width: 52, height: 52, borderRadius: 26, background: VERM, border: "6px solid #fff", transform: `scale(${k})` }} />
    <div style={{ position: "absolute", left: x + dx, top: y - 26, opacity: k, background: "#fff", color: "#111", fontFamily: MONT, fontWeight: 800, fontSize: 32, padding: "6px 16px 4px", whiteSpace: "nowrap" }}>{nome}</div>
  </>;
  return <>
    <svg style={{ position: "absolute", left: 0, top: 0 }} width={1080} height={1920}>
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={0} y1={330 + i * 60} x2={1080} y2={300 + i * 60 + (i % 3) * 30} stroke="rgba(236,231,220,0.07)" strokeWidth={i % 4 === 0 ? 10 : 3} />)}
      {Array.from({ length: 10 }).map((_, i) => <line key={"v" + i} x1={i * 120} y1={300} x2={i * 120 + 90} y2={1200} stroke="rgba(236,231,220,0.06)" strokeWidth={i % 3 === 0 ? 9 : 3} />)}
      {d > 0 && <path d={`M${A[0]} ${A[1]} C 420 760, 560 620, ${B[0]} ${B[1]}`} fill="none" stroke={VERM} strokeWidth={9} strokeDasharray="1200" strokeDashoffset={1200 * (1 - d)} strokeLinecap="round" />}
    </svg>
    <Pin k={p1} x={A[0]} y={A[1]} nome="FESTA (CEU)" dx={40} />
    <Pin k={p2} x={B[0]} y={B[1]} nome="PARQUE" dx={-230} />
  </>;
};
// versões do garoto
const Versao: React.FC<{ r: number; n: string; texto: string; top: number; risco?: number }> = ({ r, n, texto, top, risco }) => {
  const { t } = useT();
  const k = lin(t, r - 0.05, r + 0.35, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  const x = risco ? lin(t, risco, risco + 0.4) : 0;
  return <div style={{ position: "absolute", left: 70, right: 70, top, opacity: k, transform: `translateX(${(1 - k) * -80}px)`, background: "rgba(10,10,11,0.82)", borderLeft: `10px solid ${VERM}`, padding: "16px 26px" }}>
    <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 26, color: VERM, letterSpacing: "0.12em" }}>{n}</div>
    <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 46, color: C.osso, position: "relative", display: "inline-block" }}>{texto}
      {x > 0 && <div style={{ position: "absolute", left: 0, top: "52%", height: 7, width: `${x * 100}%`, background: VERM }} />}</div>
  </div>;
};
// representação do Ministério Público (documento)
const Doc: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  const k = lin(t, r, r + 0.45, Easing.out(Easing.back(1.3)));
  if (k <= 0) return null;
  const linhas = [[1.4, "Levou a vítima a um local isolado"], [3.2, "Abuso sexual (estupro de vulnerável)"], [5.0, "Morte para esconder o crime"]] as const;
  return <div style={{ position: "absolute", left: 120, top: 330, width: 840, height: 640, background: "#EFE9DC", boxShadow: "0 25px 60px rgba(0,0,0,0.75)", transform: `rotate(-2deg) translateY(${(1 - k) * -600}px)`, padding: 44, boxSizing: "border-box", fontFamily: COURIER, color: "#1A1714" }}>
    <div style={{ fontWeight: 700, fontSize: 24, letterSpacing: "0.1em" }}>MINISTÉRIO PÚBLICO · SÃO PAULO</div>
    <div style={{ fontWeight: 700, fontSize: 46, marginTop: 18 }}>REPRESENTAÇÃO</div>
    <div style={{ fontWeight: 700, fontSize: 28, marginTop: 4 }}>VARA DA INFÂNCIA E DA JUVENTUDE</div>
    {linhas.map(([d, s], j) => { const v = lin(t, r + d, r + d + 0.35); return <div key={j} style={{ marginTop: 34, fontSize: 32, fontWeight: 700, opacity: v, transform: `translateX(${(1 - v) * 30}px)` }}>— {s}</div>; })}
  </div>;
};
// manchete da sentença
const Manchete: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  const k = lin(t, r, r + 0.45, Easing.out(Easing.back(1.2)));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 70, right: 70, top: 420, background: "#fff", padding: "34px 40px 26px", boxShadow: "0 25px 60px rgba(0,0,0,0.8)", transform: `scale(${0.85 + 0.15 * k}) rotate(${-1.5 * k}deg)`, opacity: k }}>
    <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 24, color: VERM, letterSpacing: "0.08em" }}>BRASIL · CIDADES · NOV/2019</div>
    <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.12, color: "#111", marginTop: 12 }}>Justiça condena adolescente de 12 anos por morte da menina Raíssa</div>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 22, color: "#666", marginTop: 16 }}>Reprodução · Terra / Estadão</div>
  </div>;
};

export const Raissa: React.FC = () => (
  <Reel ctx={ctxRA}>
    {/* GANCHO: a câmera real */}
    <Plano r={[0, 9.65]} forte><Cam r0={0} top={490} w={1000} a={0} /><Gancho />
      <Etiqueta r={2.5} texto="RAÍSSA · 9 ANOS" left={70} top={1180} /><Etiqueta r={5.8} texto="O AMIGO · 12 ANOS" left={590} top={1182} cor={VERM} />
      <Cr t="Câmera de segurança · Reprodução" top={1262} /></Plano>
    <Plano r={[9.65, 12.95]}><Tela src="ra-placa" r={[9.65, 12.95]} z={[1.15, 1.0]} a={0.45} /><Entra r={10.7} top={300}><T2>E QUEM CHAMOU OS GUARDAS</T2></Entra><Entra r={11.8} top={1040}><T1 size={110} cor={VERM}>foi ele.</T1></Entra><Cr /><Flash r={9.65} v={0.5} /></Plano>

    {/* quem era Raíssa */}
    <Plano r={[12.95, 17.45]}><Tela src="tr-masp" r={[12.95, 17.45]} a={0.45} z={[1.0, 1.15]} /><Entra r={13.1} top={300}><T2>ISSO ACONTECEU DE VERDADE</T2></Entra><Entra r={14.3} top={380}><T1 size={96}>São Paulo</T1></Entra><Entra r={15.4} top={1040}><T2 cor={VERM} size={40}>SETEMBRO · 2019</T2></Entra><Cr t="Imagem ilustrativa" /></Plano>
    <Plano r={[17.45, 24.95]}><Tela src="ra-rua" r={[17.45, 24.95]} pos={["20% 50%", "75% 50%"]} z={[1.35, 1.35]} a={0.35} /><Nome r={17.6} nome="RAÍSSA ELOÁ CAPARELLI DADONA" info="9 ANOS · MORRO DOCE, ZONA NORTE" top={980} /><Entra r={22.4} top={300}><T2>MORAVA COM A MÃE E O IRMÃO</T2></Entra><Cr /></Plano>
    <Plano r={[24.95, 29.25]}><Video src="ra-cftv" r0={24.95} from={0.5} pb a={0.7} /><Item r={25.5} texto="AUTISTA" top={420} /><Item r={26.7} texto="MUITO TÍMIDA" top={560} /><Item r={28.3} texto="QUASE NÃO CONFIAVA" top={700} size={52} /><Cr t="Câmera de segurança · Reprodução" /></Plano>
    <Plano r={[29.25, 35.05]}><Tela src="ra-rua" r={[29.25, 35.05]} a={0.75} z={[1.2, 1.3]} pb /><Entra r={29.35} top={290}><T1 size={70}>Mas confiava num vizinho</T1></Entra><Duo r={30.5} top={470} /><Entra r={33.0} top={1040}><T2 size={32}>BRINCAVAM JUNTOS NA RUA</T2></Entra><Cr /></Plano>

    {/* a festa */}
    <Plano r={[35.05, 41.6]}><Tela src="ra-ceu-ref" r={[35.05, 41.6]} z={[1.0, 1.15]} a={0.35} /><Entra r={35.2} top={300}><T2>DOMINGO · 29/09/2019</T2></Entra><Entra r={39.0} top={1000}><T2 size={30}>FESTA PARA CRIANÇAS NO</T2><T1 size={64}>CEU Parque Anhanguera</T1></Entra><Cr /><Flash r={35.05} v={0.35} /></Plano>
    <Plano r={[41.6, 46.3]}><Tela src="hk-festa" r={[41.6, 46.3]} a={0.55} z={[1.1, 1.25]} /><Item r={41.9} texto="PULA-PULA" top={380} size={58} /><Item r={42.7} texto="PIPOCA" top={510} size={58} /><Item r={43.4} texto="ALGODÃO-DOCE" top={640} size={58} /><Entra r={44.7} top={1020}><T1 size={58}>E o vizinho também estava lá.</T1></Entra><Cr t="Imagem ilustrativa" /></Plano>
    <Plano r={[46.3, 52.45]}><Tela src="ra-ceu-ref" r={[46.3, 52.45]} pos={["15% 50%", "35% 50%"]} z={[1.5, 1.6]} a={0.45} /><Entra r={46.5} top={290}><T2>A MÃE DEIXOU RAÍSSA</T2></Entra><Entra r={47.4} top={360}><T1 size={62}>na fila do pula-pula, com ele</T1></Entra><Entra r={50.2} top={1040}><T2 size={30}>E FOI COMPRAR PIPOCA, ALI DO LADO</T2></Entra><Cr /></Plano>
    <Plano r={[52.45, 55.7]}><Tela src="ra-ceu-ref" r={[52.45, 55.7]} pos={["70% 50%", "70% 50%"]} z={[1.3, 1.5]} a={0.45} pb /><Entra r={52.6} top={300}><T2>QUANDO ELA OLHOU DE VOLTA</T2></Entra><Selo r={54.45} texto="SUMIU" top={520} size={120} /><Flash r={54.45} v={0.5} /><Cr /></Plano>
    <Plano r={[55.7, 59.65]}><Tela src="ra-ceu-ref" r={[55.7, 59.65]} z={[1.3, 1.0]} a={0.5} pb /><Entra r={55.9} top={1040}><T2 size={30}>PROCUROU PELA FESTA INTEIRA</T2></Entra><Entra r={57.6} top={300}><T1 size={68}>Ninguém tinha visto a menina.</T1></Entra><Cr /></Plano>

    {/* a câmera */}
    <Plano r={[59.65, 68.0]}><Cam r0={59.65} from={0} a={0.05} /><Entra r={59.8} top={230}><T2>CÂMERA DA RUA · 29/09</T2></Entra><Entra r={62.4} top={280}><T1 size={84} cor={VERM}>12h28</T1></Entra><Entra r={65.7} top={1180}><T2 size={34}>DE MÃO DADA COM O AMIGO</T2></Entra><Cr t="Câmera de segurança · Reprodução" /><Flash r={59.65} v={0.35} /></Plano>
    <Plano r={[68.0, 70.45]}><CamZoom r0={68.0} from={5.6} dur={2.45} /><Entra r={68.15} top={250}><T1 size={70}>Ele levava uma sacola.</T1></Entra><Cr t="Câmera de segurança · Reprodução" /></Plano>

    {/* o parque */}
    <Plano r={[70.45, 74.7]}><Tela src="ra-placa" r={[70.45, 74.7]} z={[1.0, 1.15]} a={0.4} /><Entra r={70.6} top={290}><T2>NAQUELA TARDE</T2></Entra><Entra r={71.8} top={1020}><T1 size={58}>um menino procurou os seguranças do parque</T1></Entra><Cr /><Flash r={70.45} v={0.35} /></Plano>
    <Plano r={[74.7, 79.6]}><Tela src="ra-rua" r={[74.7, 79.6]} a={0.85} z={[1.2, 1.2]} pb /><Mapa r={74.75} /><Contador r={75.0} ate={76.2} valor={4} sufixo=" KM" top={240} size={96} cor={VERM} /><Entra r={77.0} top={1020}><T1 size={54}>“Achei uma menina ferida no mato”</T1></Entra></Plano>
    <Plano r={[79.6, 84.7]}><Video src="dc-mata" r0={79.6} a={0.5} /><Sequence from={q(82.55)} layout="none"><Video src="dc-mata2" r0={0} a={0.5} /></Sequence><Entra r={79.8} top={300}><T2>OS GUARDAS FORAM ATÉ LÁ</T2></Entra><Entra r={83.0} top={1040}><T1 size={60}>Raíssa já estava sem vida.</T1></Entra><Cr t="Imagem ilustrativa" /></Plano>
    <Plano r={[84.7, 89.85]}><Tela src="ra-placa" r={[84.7, 89.85]} a={0.8} z={[1.2, 1.3]} pb /><Entra r={84.85} top={260}><T1 size={58}>“Você conhece a menina?”</T1></Entra><Duo r={85.6} top={400} /><Selo r={88.55} texto="ERA O VIZINHO" top={980} size={64} rot={-4} /><Cr /></Plano>

    {/* a confissão */}
    <Plano r={[89.85, 97.65]}><Tela src="kt-viatura2" r={[89.85, 97.65]} a={0.6} z={[1.0, 1.15]} /><Entra r={90.0} top={290}><T2>NA DELEGACIA</T2></Entra><Versao r={91.9} n="VERSÃO 1" texto="Não conhecia a menina" top={400} risco={96.6} /><Versao r={94.5} n="VERSÃO 2" texto="Foi um homem desconhecido" top={570} risco={96.7} /><Selo r={96.9} texto="CONFESSOU" top={800} size={90} /><Cr t="Imagem ilustrativa" /></Plano>
    <Plano r={[97.65, 105.4]}><Tela src="ra-placa" r={[97.65, 105.4]} a={0.85} z={[1.0, 1.1]} pb /><Doc r={97.8} /><Entra r={103.3} top={1040}><T2 size={30} cor={VERM}>SEGUNDO A PROMOTORIA</T2></Entra></Plano>

    {/* a Justiça */}
    <Plano r={[105.4, 111.35]}><Video src="dc-justica" r0={105.4} a={0.5} /><Entra r={106.0} top={290}><T1 size={96}>12 anos</T1></Entra><Entra r={107.1} top={410}><T2 size={28}>NÃO PODIA SER JULGADO COMO ADULTO</T2></Entra><Entra r={109.5} top={1020}><T2 size={30}>VARA DA INFÂNCIA E DA JUVENTUDE</T2></Entra><Cr t="Imagem ilustrativa" /></Plano>
    <Plano r={[111.35, 116.5]}><Video src="jl-cela" r0={111.35} from={2.0} a={0.55} /><Entra r={111.5} top={290}><T2>6 DE NOVEMBRO DE 2019</T2></Entra><Manchete r={112.4} /><Cr t="Imagem ilustrativa" /></Plano>
    <Plano r={[116.5, 121.7]}><Tela src="mo-cela" r={[116.5, 121.7]} a={0.6} z={[1.0, 1.12]} pb /><Item r={116.6} texto="HOMICÍDIO QUALIFICADO" top={380} size={44} /><Item r={117.9} texto="ESTUPRO DE VULNERÁVEL" top={510} size={44} /><Item r={120.4} texto="INTERNAÇÃO: FUNDAÇÃO CASA" top={640} size={40} /><Cr t="Imagem ilustrativa" /></Plano>
    <Plano r={[121.7, 125.15]}><Video src="jl-bars" r0={121.7} a={0.45} /><Entra r={121.8} top={290}><T2>PELA LEI</T2></Entra><Contador r={122.7} ate={124.3} valor={3} sufixo=" ANOS" top={400} size={140} /><Entra r={123.4} top={580}><T2 cor={VERM}>NO MÁXIMO</T2></Entra><Cr t="Imagem ilustrativa" /></Plano>

    {/* hoje */}
    <Plano r={[125.15, 132.35]}><Tela src="ra-rua" r={[125.15, 132.35]} pos={["80% 50%", "30% 50%"]} z={[1.3, 1.3]} a={0.6} pb /><Entra r={125.4} top={290}><T2>HOJE</T2></Entra><Entra r={127.9} top={360}><T1 size={72}>ele já pode estar livre</T1></Entra><Selo r={130.6} texto="NOME EM SIGILO" top={980} size={64} rot={5} /><Cr /><Flash r={125.15} v={0.3} /></Plano>
    <Plano r={[132.35, 137.05]}><Cam r0={132.35} from={0} rate={0.7} pb a={0.15} /><Entra r={132.5} top={200}><T2 size={28}>EM MEMÓRIA DE</T2><T1 size={52}>Raíssa Eloá Caparelli Dadona</T1></Entra><Cr t="Câmera de segurança · Reprodução" /></Plano>
    <Plano r={[137.05, 145.9]} soco={false}><Cam r0={132.35} from={0} rate={0.7} pb a={0.15} /><Entra r={138.6} top={230}><T2 size={30}>CONFIAVA EM POUCAS PESSOAS</T2></Entra><Entra r={140.6} top={1180}><T1 size={64} cor={VERM}>Uma delas era ele.</T1></Entra><Cr t="Câmera de segurança · Reprodução" /></Plano>
  </Reel>
);
