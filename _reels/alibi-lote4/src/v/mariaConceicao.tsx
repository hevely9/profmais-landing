import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import palavras from "../../public/palavras-mc.json";
import { C, COURIER, MONT, Plano, Reel, SANS, SERIF, SOMBRA, lin, mkCtx, q, useT } from "../kit";

// ÁLIBI · MARIA DA CONCEIÇÃO — o vídeo que ela gravou dois dias antes de ser morta.
// Gancho: cabeçalho do Álibi + a fala real dela, completa. Depois, narração (só fatos que a família contou).
// Sem cena violenta. Trilha original. Imagens: reprodução do vídeo publicado nas redes e de entrevista da filha.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxMC = mkCtx({
  caso: "", audio: "mc-voz", trilha: "mc-trilha", words: (palavras as Ws).words, lead: 0, fimVozRaw: 108.4, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(assassinada|envenenada|futuro|assassino|cardíaco|corpo|brincadeira|maria|josé|dois|dias|dez|anos|nunca|vizinhos|ninguém|medo|boletins|envenenamento|examinar|perigo|quem|andréia|aviso|nome|rosto|acidente|polícia|câmera)/i,
  sfx: [{ src: "carimbo", r: 37.0, vol: 0.3 }, { src: "carimbo", r: 74.5, vol: 0.3 }, { src: "carimbo", r: 95.3, vol: 0.25 }, { src: "carimbo", r: 96.3, vol: 0.25 }, { src: "carimbo", r: 97.9, vol: 0.25 }],
});

const VERM = "#E0353F";
const CR = "Reprodução · redes sociais";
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
    <span style={{ display: "inline-block", border: `7px solid ${VERM}`, color: VERM, padding: "6px 26px", fontFamily: MONT, fontWeight: 800, fontSize: size, letterSpacing: "0.05em", transform: `rotate(${rot}deg) scale(${2.2 - 1.2 * k})`, opacity: k, background: "rgba(0,0,0,0.35)" }}>{texto}</span>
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

// foto num quadro largo sobre ela mesma desfocada (rosto sempre inteiro: imagem quadrada num quadro 1080x1060)
const Tela: React.FC<{ src: string; r: [number, number]; pos?: string; z?: [number, number]; a?: number; pb?: boolean }> = ({ src, r, pos = "50% 40%", z = [1.0, 1.08], a = 0.3, pb = false }) => {
  const { t } = useT();
  const k = lin(t, r[0], r[1], Easing.linear);
  const f = staticFile(`img/${src}.jpg`);
  return <>
    <AbsoluteFill><Img src={f} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.3) grayscale(0.6)", transform: "scale(1.3)" }} /></AbsoluteFill>
    <div style={{ position: "absolute", left: 0, top: 200, width: 1080, height: 1060, overflow: "hidden", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 8%, #000 88%, transparent 100%)" }}>
      <Img src={f} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, filter: pb ? "grayscale(1) contrast(1.1) brightness(0.9)" : "contrast(1.06) saturate(0.9)", transform: `scale(${z[0] + (z[1] - z[0]) * k})` }} />
    </div>
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${a + 0.15}) 0%, rgba(0,0,0,${a * 0.5}) 40%, rgba(0,0,0,${a + 0.3}) 100%)` }} />
  </>;
};
// vídeo real num quadro (mesmo princípio: quadro largo, rosto inteiro)
const Video: React.FC<{ src: string; r0: number; from?: number; top?: number; h?: number; pos?: string; pb?: boolean; fundo?: boolean; rate?: number }> = ({ src, r0, from = 0, top = 200, h = 1060, pos = "50% 35%", pb = false, fundo = true, rate = 1 }) => (
  <Sequence from={q(r0)} layout="none">
    {fundo && <AbsoluteFill><OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} playbackRate={rate} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.3)", transform: "scale(1.3)" }} /></AbsoluteFill>}
    <div style={{ position: "absolute", left: 0, top, width: 1080, height: h, overflow: "hidden" }}>
      <OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} playbackRate={rate} muted style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, filter: pb ? "grayscale(1) contrast(1.1)" : "none" }} />
    </div>
  </Sequence>
);

const Aproxima: React.FC<{ a: number; b: number; k: number; origem: string; children: React.ReactNode }> = ({ a, b, k, origem, children }) => {
  const { t } = useT();
  return <AbsoluteFill style={{ transform: `scale(${1 + k * lin(t, a, b)})`, transformOrigin: origem }}>{children}</AbsoluteFill>;
};

// ── CABEÇALHO DO ÁLIBI (gancho com a fala real) ──
const Cabecalho: React.FC = () => {
  const { t } = useT();
  const marca = lin(t, 0, 0.35, Easing.out(Easing.cubic)), linha = lin(t, 0.15, 0.7);
  const tit = ["ELA", "FILMOU", "O", "PRÓPRIO", "ASSASSINO"];
  const barra = lin(t, 0.9, 1.3, Easing.out(Easing.cubic));
  const box = lin(t, 0, 0.4, Easing.out(Easing.cubic));
  const flash = Math.max(0, 1 - Math.abs(t - 6.15) / 0.2) * 0.5 + Math.max(0, 1 - Math.abs(t - 14.75) / 0.2) * 0.35;
  const punch = 1 + 0.05 * Math.max(0, 1 - Math.abs(t - 6.2) / 0.5) + 0.04 * Math.max(0, 1 - Math.abs(t - 14.8) / 0.5);
  const jose = t >= 6.55 && t < 9.25;
  const seg = Math.floor(t + 1);
  const rec = Math.floor(t * 2) % 2 === 0;
  const fala = "toda história tem um álibi.";
  const nTipo = Math.floor(lin(t, 1.5, 3.2, Easing.linear) * fala.length);
  return <AbsoluteFill>
    {/* fundo: o próprio vídeo desfocado */}
    <AbsoluteFill><OffthreadVideo src={staticFile("v/mc-gancho.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(45px) brightness(0.28)", transform: "scale(1.3)" }} /></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,10,11,0.85) 0%, rgba(10,10,11,0.2) 30%, rgba(10,10,11,0.2) 70%, rgba(10,10,11,0.85) 100%)" }} />
    {/* marca + selo */}
    <div style={{ position: "absolute", left: 40, top: 205, opacity: marca, transform: `translateX(${(1 - marca) * -30}px)` }}>
      <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 52, letterSpacing: "0.14em", color: C.osso }}>ÁLIBI</div>
      <div style={{ height: 4, width: 190 * linha, background: VERM, marginTop: 2 }} />
    </div>
    <div style={{ position: "absolute", right: 40, top: 214, opacity: marca, display: "flex", alignItems: "center", gap: 12, background: VERM, padding: "8px 18px" }}>
      <div style={{ width: 16, height: 16, borderRadius: 8, background: "#fff", opacity: rec ? 1 : 0.25 }} />
      <span style={{ fontFamily: MONT, fontWeight: 800, fontSize: 30, color: "#fff", letterSpacing: "0.06em" }}>CASO REAL</span>
    </div>
    {/* manchete palavra a palavra */}
    <div style={{ position: "absolute", left: 40, right: 40, top: 300, display: "flex", flexWrap: "wrap", columnGap: 20 }}>
      {tit.map((p, i) => {
        const k = lin(t, 0.1 + i * 0.13, 0.32 + i * 0.13, Easing.out(Easing.back(1.8)));
        return <span key={i} style={{ fontFamily: MONT, fontWeight: 800, fontSize: 82, lineHeight: 1.02, color: p === "ASSASSINO" ? VERM : "#fff", opacity: Math.min(1, k * 1.5), transform: `scale(${1.4 - 0.4 * k})`, display: "inline-block", textShadow: SOMBRA }}>{p}</span>;
      })}
    </div>
    {/* faixa vermelha */}
    <div style={{ position: "absolute", left: 0, top: 492, width: 1080 * barra, overflow: "hidden", whiteSpace: "nowrap", background: VERM }}>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 33, color: "#fff", padding: "10px 40px" }}>VÍDEO GRAVADO 2 DIAS ANTES DO CRIME</div>
    </div>
    {/* quadro do vídeo real */}
    <div style={{ position: "absolute", left: 0, top: 560, width: 1080, height: 710, overflow: "hidden", opacity: box, transform: `scale(${(0.94 + 0.06 * box) * punch})`, boxShadow: `0 0 0 3px rgba(224,53,63,${0.5 + 0.4 * Math.sin(t * 4)}), 0 30px 80px rgba(0,0,0,0.8)` }}>
      <OffthreadVideo src={staticFile("v/mc-gancho.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 38%" }} />
      {/* trecho em que ela vira a câmera pro ex-marido: quadro original inteiro (ele fica no canto do vídeo dela) */}
      {jose && <Sequence from={q(6.55)} layout="none">
        <AbsoluteFill><OffthreadVideo src={staticFile("v/mc-jose-full.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(30px) brightness(0.45)", transform: "scale(1.2)" }} /></AbsoluteFill>
        <AbsoluteFill style={{ transform: `scale(${1 + 0.45 * lin(t, 7.0, 9.2)})`, transformOrigin: "82% 62%" }}><OffthreadVideo src={staticFile("v/mc-jose-full.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "contain" }} /></AbsoluteFill>
      </Sequence>}
      <AbsoluteFill style={{ background: `rgba(255,255,255,${flash})` }} />
      <div style={{ position: "absolute", right: 22, top: 18, fontFamily: COURIER, fontWeight: 700, fontSize: 30, color: "#fff", textShadow: "0 2px 6px #000", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 18, height: 18, borderRadius: 9, background: VERM, opacity: rec ? 1 : 0.2 }} />REC 00:00:{String(seg).padStart(2, "0")}
      </div>
      <div style={{ position: "absolute", left: 0, bottom: 34 }}>
        <div style={{ background: "#fff", color: "#111", fontFamily: MONT, fontWeight: 800, fontSize: 42, padding: "8px 24px 6px 30px" }}>{jose ? "JOSÉ GOMES COSTA" : "MARIA DA CONCEIÇÃO"}</div>
        <div style={{ display: "inline-block", background: VERM, color: "#fff", fontFamily: MONT, fontWeight: 800, fontSize: 25, padding: "6px 20px 6px 30px" }}>{jose ? "O EX-MARIDO, FILMADO POR ELA" : "GRAVOU ESTE VÍDEO 2 DIAS ANTES DE MORRER"}</div>
      </div>
    </div>
    <div style={{ position: "absolute", left: 40, top: 1520, fontFamily: COURIER, fontSize: 30, color: "rgba(236,231,220,0.85)" }}>{fala.slice(0, nTipo)}<span style={{ opacity: rec ? 1 : 0 }}>▌</span></div>
    <Cr top={1276} />
  </AbsoluteFill>;
};

// boletins de ocorrência caindo (sem número exato: a família fala em "vários")
const Boletins: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  return <>{Array.from({ length: 4 }).map((_, i) => {
    const k = lin(t, r + i * 0.45, r + i * 0.45 + 0.3, Easing.out(Easing.back(1.4)));
    if (k <= 0) return null;
    return <div key={i} style={{ position: "absolute", left: 160 + i * 24, top: 330 + i * 36, width: 680, height: 560, background: "#EFE9DC", boxShadow: "0 25px 60px rgba(0,0,0,0.75)", transform: `rotate(${[-6, 4, -2, 6][i]}deg) translateY(${(1 - k) * -500}px)`, padding: 40, boxSizing: "border-box", fontFamily: COURIER, color: "#1A1714" }}>
      <div style={{ fontWeight: 700, fontSize: 24, letterSpacing: "0.1em" }}>POLÍCIA CIVIL</div>
      <div style={{ fontWeight: 700, fontSize: 42, marginTop: 16 }}>BOLETIM DE OCORRÊNCIA</div>
      {[92, 80, 88, 60, 85].map((w, j) => <div key={j} style={{ height: 14, background: "rgba(26,23,20,0.18)", marginTop: 26, width: `${w}%` }} />)}
      <div style={{ position: "absolute", left: 40, bottom: 34, fontWeight: 700, fontSize: 26 }}>Vítima: Maria da Conceição</div>
    </div>;
  })}</>;
};
// celular com o vídeo dela tocando
const Celular: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  const k = lin(t, r, r + 0.5, Easing.out(Easing.cubic));
  return <div style={{ position: "absolute", left: 270, top: 300, width: 540, height: 900, borderRadius: 56, background: "#0E0F12", border: "10px solid #2A2C31", boxShadow: "0 30px 90px rgba(0,0,0,0.9)", overflow: "hidden", opacity: k, transform: `translateY(${(1 - k) * 80}px) rotate(${(1 - k) * 4}deg)` }}>
    <Sequence from={q(r)} layout="none"><OffthreadVideo src={staticFile("v/mc-gancho.mp4")} muted style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%" }} /></Sequence>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 8, background: "rgba(255,255,255,0.25)" }}><div style={{ height: 8, width: `${lin(t, r, r + 7.5, Easing.linear) * 100}%`, background: VERM }} /></div>
  </div>;
};
// lista com marcações
const Item: React.FC<{ r: number; texto: string; top: number }> = ({ r, texto, top }) => {
  const { t } = useT();
  const k = lin(t, r - 0.05, r + 0.3, Easing.out(Easing.back(1.6)));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 120, top, display: "flex", alignItems: "center", gap: 28, opacity: k, transform: `translateX(${(1 - k) * -60}px)` }}>
    <div style={{ width: 74, height: 74, border: `6px solid ${C.osso}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 800, fontSize: 60, color: VERM, transform: `scale(${k})` }}>✓</div>
    <span style={{ fontFamily: MONT, fontWeight: 800, fontSize: 64, color: C.osso, textShadow: SOMBRA }}>{texto}</span>
  </div>;
};
// mural: foto dela, foto dele, fio vermelho
const Mural: React.FC<{ r: number }> = ({ r }) => {
  const { t } = useT();
  const a = lin(t, r, r + 0.4, Easing.out(Easing.back(1.4))), b = lin(t, r + 0.4, r + 0.8, Easing.out(Easing.back(1.4))), fio = lin(t, r + 2.3, r + 3.1);
  const Foto = ({ src, x, y, rot, k, nome }: { src: string; x: number; y: number; rot: number; k: number; nome: string }) =>
    <div style={{ position: "absolute", left: x, top: y, width: 420, background: "#F3EEE3", padding: "18px 18px 70px", boxShadow: "0 20px 50px rgba(0,0,0,0.8)", transform: `rotate(${rot}deg) scale(${k})`, opacity: Math.min(1, k * 2) }}>
      <Img src={staticFile(`img/${src}.jpg`)} style={{ width: 384, height: 384, objectFit: "cover", objectPosition: "50% 40%", filter: "grayscale(0.3)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 18, textAlign: "center", fontFamily: COURIER, fontWeight: 700, fontSize: 30, color: "#1A1714" }}>{nome}</div>
    </div>;
  return <>
    <Foto src="mc-maria3" x={60} y={330} rot={-4} k={a} nome="MARIA" />
    <Foto src="mc-jose" x={600} y={560} rot={5} k={b} nome="JOSÉ" />
    <svg width="1080" height="1920" style={{ position: "absolute", left: 0, top: 0 }}>
      <path d="M 300 560 Q 560 520 800 780" stroke={VERM} strokeWidth={8} fill="none" strokeDasharray={700} strokeDashoffset={700 * (1 - fio)} />
    </svg>
  </>;
};

export const MariaConceicao: React.FC = () => (
  <Reel ctx={ctxMC}>
    <Plano r={[0, 16.8]} soco={false}><Cabecalho /></Plano>

    <Plano r={[16.8, 19.2]}><Video src="mc-gancho" r0={16.8} from={1.0} pb /><Entra r={16.9} top={290}><T1 size={88}>Parecia uma brincadeira.</T1></Entra><Cr /></Plano>
    <Plano r={[19.2, 22.2]}><Tela src="mc-maria5.5" r={[19.2, 22.2]} /><Nome r={20.8} nome="MARIA DA CONCEIÇÃO" info="AUTORA DO VÍDEO" /><Cr /></Plano>
    <Plano r={[22.2, 28.1]}><Tela src="mc-jose" r={[22.2, 28.1]} pos="50% 50%" z={[1.0, 1.12]} a={0.25} /><Entra r={22.4} top={290}><T2 cor={VERM}>O HOMEM QUE ELA FILMA</T2></Entra><Nome r={25.3} nome="JOSÉ GOMES COSTA" info="EX-MARIDO DE MARIA" /><Cr /></Plano>
    <Plano r={[28.1, 32.1]}><Video src="mc-gancho" r0={28.1} from={2.6} /><Entra r={28.3} top={1040}><T1 size={68}>"Aqui está o futuro <span style={{ color: VERM }}>assassino</span>"</T1></Entra><Cr /></Plano>
    <Plano r={[32.1, 35.2]}><Aproxima a={32.1} b={35.2} k={0.25} origem="88% 55%"><Video src="mc-jose-full" r0={32.1} from={0.3} rate={0.78} pos="50% 50%" /></Aproxima><Entra r={32.2} top={1080}><T1 size={70}>Ele: "É, vai brincando."</T1></Entra><Cr /></Plano>

    <Plano r={[35.2, 42.2]}><Tela src="mc-maria3" r={[35.2, 42.2]} pb a={0.5} /><Entra r={35.3} top={290}><T1 size={90}>Não era.</T1></Entra><Selo r={37.0} texto="2 DIAS DEPOIS" top={620} /><Entra r={39.4} top={860}><T2>MARIA FOI ASSASSINADA</T2></Entra></Plano>
    <Plano r={[42.2, 50.4]}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, overflow: "hidden" }}><Tela src="mc-maria5.5" r={[42.2, 50.4]} pos="50% 40%" a={0.45} pb /></div>
      <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, overflow: "hidden" }}><Tela src="mc-jose" r={[42.2, 50.4]} pos="65% 45%" a={0.45} pb /></div>
      <div style={{ position: "absolute", left: 534, top: 0, width: 12, height: 1920, background: "#000" }} />
      <Entra r={42.3} top={300}><T2>SEPARADOS HAVIA</T2></Entra><Entra r={44.0} top={360}><T1 size={170} cor={VERM}>10 ANOS</T1></Entra><Entra r={46.4} top={580}><T1 size={60}>E ele nunca saiu da vida dela.</T1></Entra><Cr /></Plano>
    <Plano r={[50.4, 57.1]}><Tela src="mc-maria3" r={[50.4, 57.1]} a={0.55} />
      <Entra r={50.5} top={290}><T2 cor={VERM}>SEGUNDO A FILHA</T2></Entra><Entra r={52.4} top={350}><T1 size={66}>Não podia dar bom dia aos vizinhos</T1></Entra><Entra r={54.9} top={1080}><T1 size={66} cor={VERM}>Nem conversar com ninguém</T1></Entra><Cr /></Plano>
    <Plano r={[57.1, 64.8]}><Video src="mc-filha" r0={57.1} pos="50% 30%" /><Nome r={57.4} nome="ANDRÉIA" info="FILHA DE MARIA DA CONCEIÇÃO" /><Cr t="Reprodução · entrevista" /></Plano>
    <Plano r={[64.8, 71.5]}><Tela src="mc-maria5.5" r={[64.8, 71.5]} pb a={0.7} /><Entra r={64.9} top={250}><T1 size={70}>Ela não ficou calada.</T1></Entra><Boletins r={67.6} /><Entra r={69.2} top={1010}><T2 cor={VERM} size={38}>VÁRIOS BOLETINS CONTRA ELE</T2></Entra></Plano>

    <Plano r={[71.5, 76.6]}><Video src="mc-gancho" r0={71.5} from={0} /><Entra r={71.6} top={280}><T2>REPARA NO QUE ELA DIZ</T2></Entra><Selo r={74.5} texto="ENVENENADA" top={1080} rot={-5} /><Cr /></Plano>
    <Plano r={[76.6, 81.1]}><Video src="mc-gancho" r0={76.6} from={10.6} /><Entra r={76.8} top={270}><T1 size={60}>"Mesmo que pareça um ataque cardíaco…"</T1></Entra><Entra r={79.0} top={1080}><T1 size={66}>"…mandem examinar o <span style={{ color: VERM }}>corpo</span>"</T1></Entra><Cr /></Plano>
    <Plano r={[81.1, 85.5]}><Tela src="mc-maria3" r={[81.1, 85.5]} a={0.8} pb /><Mural r={81.1} /><Entra r={83.4} top={1060}><T1 size={74}>Ela sabia de quem.</T1></Entra></Plano>
    <Plano r={[85.5, 92.9]}><Tela src="mc-filha" r={[85.5, 92.9]} a={0.75} pos="50% 30%" /><Celular r={85.5} /><Entra r={87.2} top={230}><T2>ENCONTRADO PELA FILHA</T2></Entra><Entra r={90.3} top={1060}><T1 size={80} cor={VERM}>O último aviso</T1></Entra></Plano>
    <Plano r={[92.9, 100.2]}><Video src="mc-gancho" r0={92.9} from={4.6} pb /><AbsoluteFill style={{ background: "rgba(0,0,0,0.55)" }} />
      <Entra r={93.0} top={280}><T2>UM VÍDEO DE POUCOS SEGUNDOS</T2></Entra><Item r={95.3} texto="O NOME DELE" top={520} /><Item r={96.3} texto="O ROSTO DELE" top={680} /><Item r={97.9} texto="NÃO FOI ACIDENTE" top={840} /></Plano>
    <Plano r={[100.2, 105.5]}><Tela src="mc-maria5.5" r={[100.2, 105.5]} a={0.4} />
      <Entra r={100.3} top={980}><T1 size={70}>Avisou a polícia.</T1></Entra><Entra r={102.6} top={1090}><T1 size={70}>Avisou a <span style={{ color: VERM }}>câmera</span>.</T1></Entra><Cr /></Plano>
    <Plano r={[105.5, 112.5]}><Tela src="mc-maria3" r={[105.5, 112.5]} a={0.4} z={[1.0, 1.1]} /><Entra r={105.6} top={300}><T2 size={28}>EM MEMÓRIA DE</T2><T1 size={84}>Maria da Conceição</T1></Entra><Cr /></Plano>
  </Reel>
);
