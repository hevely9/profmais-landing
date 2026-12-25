import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import palavras from "../../public/palavras-pa.json";
import { C, COURIER, Contador, MONT, Plano, Reel, SANS, SERIF, SOMBRA, lin, mkCtx, q, useT } from "../kit";

// ÁLIBI · PATRÍCIA CEZAR NOGUEIRA (Bom Repouso-MG, 10/01/2026).
// Gancho: cabeçalho do Álibi + o áudio real que ela gravava no WhatsApp, num tocador. O áudio toca inteiro, até o fim
// (como foi divulgado pela imprensa; só som, nenhuma imagem do crime). Depois, narração com o que a imprensa publicou e onde o caso está.
// Imagens: foto dela (reprodução da imprensa), lavouras de morango do Sul de Minas, Bom Repouso, milharal e PMMG (Wikimedia Commons).
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxPA = mkCtx({
  caso: "", audio: "pa-voz", trilha: "pa-trilha", words: (palavras as Ws).words, lead: 0, fimVozRaw: 128.88, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  semLegenda: [[0, 14.8]],
  chave: /^(patrícia|nogueira|29|terminou|baleada|grito|10|bom|repouso|morango|intervalo|chorando|medo|dionata|11|aceitou|martelo|protetiva|casa|adiantou|ameaças|morrer|arma|milharal|sozinha|mato|cães|drones|helicóptero|20|domingo|confessou|preso|feminicídio|preventiva|julgamento|ajuda|ela)/i,
  sfx: [{ src: "carimbo", r: 66.33, vol: 0.3 }, { src: "carimbo", r: 69.13, vol: 0.3 }, { src: "carimbo", r: 100.13, vol: 0.3 }, { src: "carimbo", r: 103.23, vol: 0.3 }],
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
    <div style={{ background: "#fff", color: "#111", fontFamily: MONT, fontWeight: 800, fontSize: 46, padding: "8px 26px 6px 40px" }}>{nome}</div>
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
const Item: React.FC<{ r: number; texto: string; top: number }> = ({ r, texto, top }) => {
  const { t } = useT();
  const k = lin(t, r - 0.05, r + 0.3, Easing.out(Easing.back(1.6)));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 120, top, display: "flex", alignItems: "center", gap: 28, opacity: k, transform: `translateX(${(1 - k) * -60}px)` }}>
    <div style={{ width: 74, height: 74, border: `6px solid ${C.osso}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 800, fontSize: 60, color: VERM, transform: `scale(${k})` }}>✓</div>
    <span style={{ fontFamily: MONT, fontWeight: 800, fontSize: 64, color: C.osso, textShadow: SOMBRA }}>{texto}</span>
  </div>;
};
const Flash: React.FC<{ r: number; v?: number }> = ({ r, v = 0.6 }) => {
  const { t } = useT();
  const k = Math.max(0, 1 - Math.abs(t - r) / 0.18);
  return k > 0 ? <AbsoluteFill style={{ background: `rgba(255,255,255,${k * v})` }} /> : null;
};

// ── tocador de mensagem de voz (estilo WhatsApp) ──
const DUR_AUDIO = 14.4;
const Tocador: React.FC<{ top: number; parado?: boolean }> = ({ top, parado }) => {
  const { t } = useT();
  const fim = Math.min(t, DUR_AUDIO);
  const p = parado ? DUR_AUDIO / 34 : fim / 34; // a mensagem original era maior: a barra para no meio
  const barras = 40;
  const tocando = !parado && t < DUR_AUDIO;
  return <div style={{ position: "absolute", left: 70, right: 70, top, display: "flex", justifyContent: "flex-end" }}>
    <div style={{ width: 900, background: "#005C4B", borderRadius: "30px 8px 30px 30px", padding: "22px 26px 14px", boxShadow: "0 18px 50px rgba(0,0,0,0.6)", filter: tocando ? "none" : "grayscale(0.85) brightness(0.8)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 96, height: 96, borderRadius: "50%", overflow: "hidden", flexShrink: 0, border: "3px solid #25D366" }}><Img src={staticFile("img/pa-cnn.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "28% 30%", transform: "scale(1.6)" }} /></div>
        <div style={{ fontSize: 54, color: "#E9EDEF", width: 44, textAlign: "center", fontFamily: SANS, fontWeight: 800 }}>{tocando ? "❚❚" : "▶"}</div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 5, height: 84, position: "relative" }}>
          {Array.from({ length: barras }).map((_, i) => {
            const base = 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6));
            const tocada = i / barras < p;
            const vivo = tocando && tocada && i / barras > p - 0.05 ? 1 + 0.4 * Math.sin(t * 30 + i) : 1;
            return <div key={i} style={{ flex: 1, height: `${Math.min(100, base * 70 * vivo)}%`, borderRadius: 4, background: tocada ? "#53BDEB" : "rgba(233,237,239,0.45)" }} />;
          })}
          <div style={{ position: "absolute", left: `${p * 100}%`, top: "50%", width: 24, height: 24, marginLeft: -12, marginTop: -12, borderRadius: "50%", background: "#53BDEB" }} />
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, paddingLeft: 118, fontFamily: SANS, fontWeight: 600, fontSize: 27, color: "rgba(233,237,239,0.75)" }}>
        <span>0:{String(Math.floor(fim)).padStart(2, "0")}</span><span>{parado || t >= DUR_AUDIO ? "gravação interrompida" : "sábado · manhã"}</span>
      </div>
    </div>
  </div>;
};

// ── CABEÇALHO DO ÁLIBI: o áudio real, como se estivesse sendo ouvido ──
const FALAS: [number, number, string][] = [
  [0.0, 1.5, "Bom dia, amor."],
  [1.5, 3.9, "Ah, não tô muito bem, não, viu?"],
  [3.9, 5.2, "Olha, tô aqui na roça,"],
  [5.2, 8.6, "tô no intervalo aqui, agora que eles foram encher os tanques…"],
  [8.6, 11.2, "Mas eu tava *chorando* cedo já."],
  [11.2, 13.15, "Tava sulfatando o morango porque…"],
];
const Cabecalho: React.FC = () => {
  const { t } = useT();
  const marca = lin(t, 0, 0.35, Easing.out(Easing.cubic)), linha = lin(t, 0.15, 0.7);
  const tit = ["ELA", "GRAVAVA", "UM", "ÁUDIO", "QUANDO", "FOI", "MORTA"];
  const barra = lin(t, 0.9, 1.3, Easing.out(Easing.cubic));
  const box = lin(t, 0, 0.4, Easing.out(Easing.cubic));
  const parou = t >= DUR_AUDIO;
  const kz = lin(t, 0, DUR_AUDIO, Easing.linear);
  const rec = Math.floor(t * 2) % 2 === 0;
  const fala = FALAS.find(([a, b]) => t >= a && t < b);
  const flash = Math.max(0, 1 - Math.abs(t - DUR_AUDIO) / 0.15) * 0.7;
  const treme = parou ? (1 - lin(t, DUR_AUDIO, DUR_AUDIO + 0.5)) * 10 : 0;
  const aviso = lin(t, DUR_AUDIO + 0.15, DUR_AUDIO + 0.6, Easing.out(Easing.cubic));
  return <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 70) * treme}px, ${Math.cos(t * 53) * treme}px)` }}>
    <AbsoluteFill><Img src={staticFile("img/pa-morango4.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(30px) brightness(0.32) ${parou ? "grayscale(1)" : ""}`, transform: `scale(${1.3 + 0.1 * kz})` }} /></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,10,11,0.85) 0%, rgba(10,10,11,0.2) 30%, rgba(10,10,11,0.25) 70%, rgba(10,10,11,0.9) 100%)" }} />
    {/* marca + selo */}
    <div style={{ position: "absolute", left: 40, top: 205, opacity: marca, transform: `translateX(${(1 - marca) * -30}px)` }}>
      <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 52, letterSpacing: "0.14em", color: C.osso }}>ÁLIBI</div>
      <div style={{ height: 4, width: 190 * linha, background: VERM, marginTop: 2 }} />
    </div>
    <div style={{ position: "absolute", right: 40, top: 214, opacity: marca, display: "flex", alignItems: "center", gap: 12, background: VERM, padding: "8px 18px" }}>
      <div style={{ width: 16, height: 16, borderRadius: 8, background: "#fff", opacity: rec ? 1 : 0.25 }} />
      <span style={{ fontFamily: MONT, fontWeight: 800, fontSize: 30, color: "#fff", letterSpacing: "0.06em" }}>ÁUDIO REAL</span>
    </div>
    {/* manchete palavra a palavra */}
    <div style={{ position: "absolute", left: 40, right: 40, top: 300, display: "flex", flexWrap: "wrap", columnGap: 18 }}>
      {tit.map((p, i) => {
        const k = lin(t, 0.1 + i * 0.12, 0.32 + i * 0.12, Easing.out(Easing.back(1.8)));
        return <span key={i} style={{ fontFamily: MONT, fontWeight: 800, fontSize: 74, lineHeight: 1.04, color: p === "MORTA" ? VERM : "#fff", opacity: Math.min(1, k * 1.5), transform: `scale(${1.4 - 0.4 * k})`, display: "inline-block", textShadow: SOMBRA }}>{p}</span>;
      })}
    </div>
    {/* faixa vermelha */}
    <div style={{ position: "absolute", left: 0, top: 470, width: 1080 * barra, overflow: "hidden", whiteSpace: "nowrap", background: VERM }}>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 31, color: "#fff", padding: "10px 40px" }}>LAVOURA DE MORANGO · BOM REPOUSO (MG)</div>
    </div>
    {/* foto dela */}
    <div style={{ position: "absolute", left: 140, top: 548, width: 800, height: 450, overflow: "hidden", opacity: box, transform: `scale(${0.94 + 0.06 * box}) rotate(-1.2deg)`, border: "8px solid #D9D2C0", boxShadow: "0 30px 80px rgba(0,0,0,0.85)" }}>
      <Img src={staticFile("img/pa-cnn.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "35% 30%", transform: `scale(${1 + 0.1 * kz})`, filter: parou ? "grayscale(1) brightness(0.75)" : "none" }} />
      <div style={{ position: "absolute", left: 0, bottom: 18 }}>
        <div style={{ background: "#fff", color: "#111", fontFamily: MONT, fontWeight: 800, fontSize: 36, padding: "6px 20px 4px 24px" }}>PATRÍCIA, 29 ANOS</div>
      </div>
    </div>
    <Tocador top={1030} />
    {/* transcrição do áudio */}
    {fala && <div style={{ position: "absolute", left: 80, right: 170, top: 1330, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.2, color: C.osso, textShadow: "0 3px 14px rgba(0,0,0,0.95), 0 0 2px #000" }}>
      “{fala[2].split("*").map((s, i) => <span key={i} style={{ color: i % 2 ? VERM : C.osso }}>{s}</span>)}”
    </div>}
    {/* o áudio para */}
    {aviso > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 1200, textAlign: "center", opacity: aviso, transform: `scale(${1.3 - 0.3 * aviso})` }}>
      <span style={{ background: VERM, color: "#fff", fontFamily: MONT, fontWeight: 800, fontSize: 52, padding: "10px 26px" }}>O ÁUDIO PAROU AQUI.</span>
    </div>}
    <AbsoluteFill style={{ background: `rgba(255,255,255,${flash})` }} />
    <Cr t="Áudio e foto divulgados pela imprensa · Reprodução" top={1276} />
  </AbsoluteFill>;
};

// medida protetiva (documento)
const Medida: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  const k = lin(t, r, r + 0.45, Easing.out(Easing.back(1.3)));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 170, top: 330, width: 740, height: 640, background: "#EFE9DC", boxShadow: "0 25px 60px rgba(0,0,0,0.75)", transform: `rotate(-3deg) translateY(${(1 - k) * -600}px)`, padding: 44, boxSizing: "border-box", fontFamily: COURIER, color: "#1A1714" }}>
    <div style={{ fontWeight: 700, fontSize: 24, letterSpacing: "0.1em" }}>PODER JUDICIÁRIO · MINAS GERAIS</div>
    <div style={{ fontWeight: 700, fontSize: 46, marginTop: 18 }}>MEDIDA PROTETIVA</div>
    <div style={{ fontWeight: 700, fontSize: 30, marginTop: 6 }}>DE URGÊNCIA · LEI MARIA DA PENHA</div>
    {[90, 78, 86, 64].map((w, j) => <div key={j} style={{ height: 14, background: "rgba(26,23,20,0.18)", marginTop: 26, width: `${w}%` }} />)}
    <div style={{ position: "absolute", left: 44, bottom: 40, fontWeight: 700, fontSize: 30 }}>29 / 11 / 2025</div>
  </div>;
};
// ficha do suspeito (não há foto oficial publicada: só o nome)
const Ficha: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  const a = lin(t, r, r + 0.4, Easing.out(Easing.back(1.4))), b = lin(t, r + 0.5, r + 0.9, Easing.out(Easing.back(1.4))), fio = lin(t, r + 1.0, r + 1.8);
  return <>
    <div style={{ position: "absolute", left: 70, top: 400, width: 430, background: "#F3EEE3", padding: "18px 18px 70px", boxShadow: "0 20px 50px rgba(0,0,0,0.8)", transform: `rotate(-4deg) scale(${a})`, opacity: Math.min(1, a * 2) }}>
      <Img src={staticFile("img/pa-selfie.jpg")} style={{ width: 394, height: 394, objectFit: "cover", objectPosition: "45% 30%" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 18, textAlign: "center", fontFamily: COURIER, fontWeight: 700, fontSize: 30, color: "#1A1714" }}>PATRÍCIA</div>
    </div>
    <div style={{ position: "absolute", left: 590, top: 620, width: 420, height: 482, background: "#1C1D21", border: "3px solid #3A3C42", boxShadow: "0 20px 50px rgba(0,0,0,0.8)", transform: `rotate(4deg) scale(${b})`, opacity: Math.min(1, b * 2), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
      <svg width="200" height="220" viewBox="0 0 200 220"><circle cx="100" cy="70" r="52" fill="#3A3C42" /><path d="M10 220 Q10 130 100 130 Q190 130 190 220 Z" fill="#3A3C42" /></svg>
      <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 30, color: C.osso }}>DIONATA</div>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 24, color: VERM, letterSpacing: "0.1em" }}>EX-NAMORADO</div>
    </div>
    <svg width="1080" height="1920" style={{ position: "absolute", left: 0, top: 0 }}>
      <path d="M 330 630 Q 560 590 760 760" stroke={VERM} strokeWidth={8} fill="none" strokeDasharray={600} strokeDashoffset={600 * (1 - fio)} />
    </svg>
  </>;
};
// mensagem pra prima (paráfrase, sem aspas: o texto exato não foi divulgado)
const Mensagem: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  const k = lin(t, r, r + 0.4, Easing.out(Easing.back(1.4)));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 110, top: 600, width: 860, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 28, color: "rgba(236,231,220,0.8)", marginBottom: 10 }}>mensagem para a prima</div>
    <div style={{ background: "#202C33", color: "#E9EDEF", borderRadius: "8px 30px 30px 30px", padding: "26px 30px", fontFamily: SANS, fontWeight: 600, fontSize: 46, lineHeight: 1.25, boxShadow: "0 18px 50px rgba(0,0,0,0.6)" }}>
      Ela já tinha perdido o <span style={{ color: VERM, fontWeight: 800 }}>medo de morrer</span>.
    </div>
  </div>;
};

export const Patricia: React.FC = () => (
  <Reel ctx={ctxPA}>
    <Plano r={[0, 17.53]} forte><Cabecalho /></Plano>

    {/* onde e quem */}
    <Plano r={[17.53, 20.93]}><Tela src="pa-morango1" r={[17.53, 20.93]} pos={["50% 50%", "60% 50%"]} z={[1.05, 1.2]} /><Entra r={17.63} top={290}><T2 cor={VERM}>LAVOURA DE MORANGO</T2></Entra><Entra r={19.53} top={350}><T1 size={70}>Sul de Minas Gerais</T1></Entra><Cr t={WM} /></Plano>
    <Plano r={[20.93, 25.93]}><Tela src="pa-cnn" r={[20.93, 25.93]} inteira z={[1.0, 1.06]} a={0.15} /><Nome r={21.63} nome="PATRÍCIA CEZAR NOGUEIRA" info="29 ANOS" /><Cr /></Plano>
    <Plano r={[25.93, 31.43]}><Tela src="pa-cnn" r={[25.93, 31.43]} pos={["35% 30%", "35% 30%"]} pb a={0.45} z={[1.1, 1.25]} /><Entra r={26.03} top={290}><T1 size={74}>O áudio nunca terminou.</T1></Entra><Entra r={29.03} top={1060}><T2 cor={VERM} size={38}>SURPREENDIDA E BALEADA</T2></Entra><Cr /></Plano>
    <Plano r={[31.43, 34.53]}><Tela src="pa-morango4" r={[31.43, 34.53]} pb a={0.7} /><Tocador top={700} parado /><Entra r={31.53} top={330}><T2>A GRAVAÇÃO REGISTROU</T2></Entra><Entra r={32.43} top={400}><T1 size={66}>o disparo e o grito.</T1></Entra></Plano>

    {/* o dia */}
    <Plano r={[34.53, 39.73]}><Tela src="pa-cidade" r={[34.53, 39.73]} pos={["50% 55%", "45% 55%"]} z={[1.0, 1.15]} /><Entra r={34.63} top={290}><T2>SÁBADO</T2></Entra><Entra r={34.93} top={350}><T1 size={120}>10 · 01 · 2026</T1></Entra><Entra r={37.83} top={1060}><T2 cor={VERM} size={36}>ZONA RURAL DE BOM REPOUSO (MG)</T2></Entra><Cr t={WM} /><Flash r={34.53} v={0.4} /></Plano>
    <Plano r={[39.73, 46.33]}><Tela src="pa-morango2" r={[39.73, 46.33]} pos={["30% 70%", "45% 70%"]} z={[1.1, 1.3]} /><Entra r={39.83} top={290}><T1 size={66}>Ela trabalhava na lavoura</T1></Entra><Entra r={42.13} top={1000}><T2 cor={VERM}>NO INTERVALO</T2></Entra><Entra r={43.43} top={1060}><T1 size={54}>se afastou pra mandar uma mensagem</T1></Entra><Cr t={WM} /></Plano>
    <Plano r={[46.33, 51.23]}><Tela src="pa-selfie" r={[46.33, 51.23]} pos={["45% 35%", "45% 35%"]} a={0.75} pb z={[1.15, 1.25]} /><Tocador top={600} parado />
      <Entra r={46.53} top={290}><T2>NO ÁUDIO</T2></Entra><Entra r={47.13} top={860}><T1 size={62}>"Não tô muito bem"</T1></Entra><Entra r={48.83} top={960}><T1 size={62}>"Tava <span style={{ color: VERM }}>chorando</span> cedo já"</T1></Entra><Cr /></Plano>

    {/* o motivo do medo */}
    <Plano r={[51.23, 59.03]}><Tela src="pa-selfie" r={[51.23, 59.03]} a={0.85} pb /><Entra r={51.33} top={230}><T1 size={60}>Ela tinha motivo pra ter medo.</T1></Entra><Ficha r={53.33} />
      <Contador r={55.23} ate={56.03} valor={11} sufixo=" MESES DE NAMORO" top={1150} size={52} /><Entra r={58.13} top={1195}><T2 cor={VERM} size={36}>ELE NÃO ACEITOU O FIM</T2></Entra></Plano>
    <Plano r={[59.03, 63.23]}><Tela src="pa-cnn" r={[59.03, 63.23]} a={0.8} pb pos={["35% 30%", "35% 30%"]} /><Entra r={59.13} top={290}><T2>SEGUNDO A FAMÍLIA</T2></Entra><Entra r={60.63} top={560}><T1 size={78}>Quebrou a TV dela</T1></Entra><Entra r={62.23} top={680}><T1 size={78} cor={VERM}>com um martelo</T1></Entra><Flash r={62.43} v={0.35} /><Cr /></Plano>
    <Plano r={[63.23, 69.03]}><Tela src="pa-selfie" r={[63.23, 69.03]} a={0.85} pb /><Medida r={63.33} /><Selo r={66.33} texto="CONCEDIDA" top={760} size={66} /><Entra r={67.83} top={1060}><T1 size={66}>E mudou de casa.</T1></Entra></Plano>
    <Plano r={[69.03, 76.43]}><Tela src="pa-cnn" r={[69.03, 76.43]} a={0.8} pb pos={["35% 30%", "35% 30%"]} z={[1.1, 1.2]} /><Selo r={69.13} texto="NÃO ADIANTOU" top={300} size={78} /><Entra r={70.03} top={470}><T2>AS AMEAÇAS CONTINUARAM</T2></Entra><Mensagem r={72.03} /><Cr /></Plano>
    <Plano r={[76.43, 80.63]}><Tela src="kt-viatura2" r={[76.43, 80.63]} a={0.45} z={[1.0, 1.12]} /><Entra r={76.53} top={290}><T2>SEGUNDO A POLÍCIA</T2></Entra><Entra r={78.03} top={1020}><T1 size={64}>ele procurava uma <span style={{ color: VERM }}>arma</span> pra comprar</T1></Entra><Cr t="Imagem ilustrativa" /></Plano>

    {/* a emboscada (sem cena violenta) */}
    <Plano r={[80.63, 84.83]}><Tela src="pa-milho" r={[80.63, 84.83]} pos={["50% 60%", "50% 60%"]} z={[1.0, 1.35]} a={0.4} /><Entra r={80.73} top={290}><T2>NAQUELA MANHÃ</T2></Entra><Entra r={81.93} top={1040}><T1 size={72}>escondido no <span style={{ color: VERM }}>milharal</span></T1></Entra><Cr t={WM} /><Flash r={80.63} v={0.35} /></Plano>
    <Plano r={[84.83, 89.43]}><Tela src="pa-milharal" r={[84.83, 89.43]} pos={["20% 50%", "80% 50%"]} z={[1.0, 1.0]} a={0.45} pb /><Entra r={84.93} top={300}><T1 size={70}>Esperou ela ficar sozinha.</T1></Entra><Entra r={87.23} top={1040}><T2 cor={VERM} size={40}>ATIROU E FUGIU PELO MATO</T2></Entra><Cr t={WM} /></Plano>

    {/* a caçada */}
    <Plano r={[89.43, 94.13]}><Tela src="as-heli" r={[89.43, 94.13]} a={0.55} z={[1.05, 1.2]} /><Entra r={89.53} top={290}><T1 size={80}>Força-tarefa</T1></Entra><Item r={91.83} texto="CÃES" top={500} /><Item r={92.73} texto="DRONES" top={640} /><Item r={93.33} texto="HELICÓPTERO" top={780} /><Cr t="Imagem ilustrativa" /></Plano>
    <Plano r={[94.13, 99.53]}><Video src="dc-mata" r0={94.13} a={0.45} /><Sequence from={q(97.03)} layout="none"><Video src="dc-mata2" r0={0} a={0.45} /></Sequence><Contador r={94.23} ate={96.03} valor={20} prefixo="+" sufixo=" HORAS" top={330} size={130} /><Entra r={94.63} top={480}><T2>DE BUSCAS</T2></Entra><Entra r={96.73} top={1040}><T1 size={58}>encontrado numa área de mata</T1></Entra><Cr t="Imagem ilustrativa" /></Plano>
    <Plano r={[99.53, 104.33]}><Tela src="pa-pmmg" r={[99.53, 104.33]} pos={["50% 45%", "50% 45%"]} a={0.45} z={[1.0, 1.12]} /><Selo r={100.13} texto="PRESO" top={330} size={96} /><Entra r={100.63} top={500}><T2>DOMINGO DE MANHÃ</T2></Entra><Selo r={103.23} texto="CONFESSOU" top={980} size={80} rot={5} /><Cr t={WM} /></Plano>
    <Plano r={[104.33, 109.43]}><Tela src="kt-viatura2" r={[104.33, 109.43]} a={0.5} z={[1.12, 1.0]} /><Entra r={104.43} top={290}><T1 size={66}>Outro homem foi preso</T1></Entra><Entra r={106.43} top={1040}><T2 cor={VERM} size={34}>SUSPEITO DE AJUDAR NA FUGA</T2></Entra><Cr t="Imagem ilustrativa" /></Plano>

    {/* hoje */}
    <Plano r={[109.43, 114.43]}><Video src="dc-justica" r0={109.43} a={0.5} /><Entra r={109.63} top={300}><T2>DIONATA DA SILVA SCHMITT</T2></Entra><Entra r={110.93} top={370}><T1 size={74} cor={VERM}>Feminicídio</T1></Entra><Entra r={112.33} top={500}><T2>PRISÃO PREVENTIVA MANTIDA</T2></Entra><Cr t="Imagem ilustrativa" /></Plano>
    <Plano r={[114.43, 117.63]}><Video src="jl-cela" r0={114.43} from={1.2} a={0.45} /><Entra r={114.53} top={300}><T2>ATÉ AGORA</T2></Entra><Entra r={115.33} top={1040}><T1 size={62}>Ainda sem data de julgamento</T1></Entra><Cr t="Imagem ilustrativa" /></Plano>
    <Plano r={[117.63, 126.03]}><Tela src="pa-cnn" r={[117.63, 126.03]} a={0.75} inteira z={[1.0, 1.06]} />
      <Item r={118.83} texto="MEDIDA PROTETIVA" top={340} /><Item r={120.03} texto="PEDIU AJUDA" top={480} /><Item r={121.53} texto="MUDOU DE CASA" top={620} />
      <Entra r={123.13} top={1020}><T1 size={64}>E mesmo assim, ele chegou até ela.</T1></Entra><Cr /></Plano>
    <Plano r={[126.03, 129.23]}><Tela src="pa-cnn" r={[126.03, 129.23]} a={0.25} inteira z={[1.0, 1.06]} /><Entra r={126.13} top={300}><T2 size={28}>EM MEMÓRIA DE</T2><T1 size={76}>Patrícia Cezar Nogueira</T1></Entra><Cr /></Plano>
  </Reel>
);
