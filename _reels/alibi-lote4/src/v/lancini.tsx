import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import palavras from "../../public/palavras-jl.json";
import { Carimbo, Faixa, Plano, Reel, Titulo, TituloVivo, lin, mkCtx, q, useT } from "../kit";
import { Bloco, Card, Divide, Etapas, Fundo, Mold, Nome, Numeros, Rebobina, Relogio, SLOT, Selo, Tarja, VERM } from "./tele";

// ÁLIBI · JESSICA LANCINI (fuga da prisão de Haren, Bélgica, 06/12/2026). Formato telejornal.
// Narração: James (ElevenLabs). Imagens: reportagens da HLN e do Nieuwsblad (recortadas, sem logo nem legenda),
// mapa e fotos de Nivelles/Couvin do Wikimedia Commons. As filhas (menores) não aparecem.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxJL = mkCtx({
  caso: "", audio: "jl-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 132.6, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(trinta|30|roupa|filha|quinze|bélgica|jessica|psiquiatra|primeira|sumiu|2019|nicolas|guarda|nivelles|aquecedor|luminária|faca|elisabeth|morre|acusação|plano|2026|foragida|catorze|entrega|recurso|haren|modernas|namorado|reservada|meia|cela|ela\.|frente|couvin|frança|escuro|franja|procurados|europa|itália|tailândia|sabiam)/i,
  sfx: [],
});
export const FIM_JL = ctxJL.FIM_VOZ;

const CR_TV = "Reprodução · HLN / Nieuwsblad";
const CR_FOTO = "Reprodução · imprensa belga";
const CR_POL = "Reprodução · Polícia Federal da Bélgica (via imprensa)";
const CR_COM = "Wikimedia Commons";
const Cr: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 110, top: 1262, fontFamily: "Inter", fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;

// vídeo real numa caixa, com ele mesmo desfocado ao fundo; passo = troca de enquadramento a cada N s
const VBox: React.FC<{ src: string; r0: number; from?: number; ar?: number; maxH?: number; top?: number; passo?: number; foco?: string; credito?: string; z?: [number, number]; dur?: number }> =
  ({ src, r0, from = 0, ar = 1080 / 850, maxH = 600, top = 360, passo = 0, foco = "50% 45%", credito = CR_TV, z = [1.0, 1.08], dur = 4 }) => {
  const { t } = useT();
  let w = 1000, h = w / ar;
  if (h > maxH) { h = maxH; w = h * ar; }
  const y = top + (maxH - h) / 2;
  const k = Math.min(1, Math.max(0, (t - r0) / dur));
  const n = passo ? Math.floor(Math.max(0, t - r0) / passo) : 0;
  const zz = (passo && n % 2 ? 1.12 : 0) + z[0] + (z[1] - z[0]) * k;
  const file = staticFile(`v/${src}.mp4`);
  return <>
    <Sequence from={q(r0)} layout="none">
      <AbsoluteFill><OffthreadVideo src={file} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(0.42) saturate(0.85)", transform: "scale(1.35)" }} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.85) 100%)" }} />
      <div style={{ position: "absolute", left: (1080 - w) / 2, top: y, width: w, height: h, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.85)", outline: "3px solid rgba(255,255,255,0.85)" }}>
        <OffthreadVideo src={file} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zz})`, transformOrigin: foco }} />
      </div>
    </Sequence>
    <Cr t={credito} />
  </>;
};
// vídeo real em tela cheia, escurecido (para gráfico por cima)
const VFundo: React.FC<{ src: string; r0: number; from?: number; a?: number }> = ({ src, r0, from = 0, a = 0.62 }) => {
  const { t } = useT();
  const k = Math.min(1, Math.max(0, (t - r0) / 5));
  return <>
    <Sequence from={q(r0)} layout="none">
      <AbsoluteFill><OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.12 + 0.08 * k})`, filter: "grayscale(0.3)" }} /></AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(6,6,8,${a})` }} />
    </Sequence>
    <Cr t={CR_TV} />
  </>;
};
const AR: Record<string, number> = { "jl-selfie": 1080 / 850, "jl-noiva": 760 / 800, "jl-nicolas": 1080 / 850, "jl-nicolas2": 1080 / 850, "jl-jess2": 1080 / 850, "jl-procurada": 1080 / 850, "jl-nivelles": 4 / 3, "jl-couvin": 4 / 3, "jl-couvin2": 4 / 3 };
const M: React.FC<{ s: string; r: [number, number]; pos?: string; z?: [number, number]; pb?: number; cr?: string }> = ({ s, cr = CR_FOTO, ...p }) => <><Mold src={s} ar={AR[s]} pos="50% 35%" {...p} /><Cr t={cr} /></>;

// mapa da Bélgica (Commons). Coordenadas no arquivo 1920×1670; mostrado em escala S com deslocamento.
const S = 0.75, OX = -150, OY = 20;
const P = { haren: [906, 585], nivelles: [869, 770], couvin: [937, 1117] } as const;
const px = (p: readonly [number, number]) => [OX + p[0] * S, OY + p[1] * S];
const Pino: React.FC<{ r: number; p: readonly [number, number]; nome: string; lado?: 1 | -1 }> = ({ r, p, nome, lado = 1 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.05, o(r) + 0.35, Easing.out(Easing.back(1.8)));
  if (k <= 0) return null;
  const [x, y] = px(p);
  const pulso = ((t - o(r)) % 1.2) / 1.2;
  return <>
    <div style={{ position: "absolute", left: x - 40, top: y - 40, width: 80, height: 80, borderRadius: 40, border: `4px solid ${VERM}`, opacity: 1 - pulso, transform: `scale(${0.4 + pulso})` }} />
    <div style={{ position: "absolute", left: x - 16, top: y - 16, width: 32, height: 32, borderRadius: 16, background: VERM, border: "5px solid #fff", transform: `scale(${k})`, boxSizing: "border-box" }} />
    <div style={{ position: "absolute", top: y - 26, ...(lado > 0 ? { left: x + 34 } : { right: 1080 - x + 34 }), opacity: Math.min(1, k), background: "#111", color: "#fff", padding: "6px 14px",
      fontFamily: "Mont", fontWeight: 800, fontSize: 32, whiteSpace: "nowrap", borderLeft: `6px solid ${VERM}` }}>{nome}</div>
  </>;
};
const Mapa: React.FC<{ r: [number, number]; children?: React.ReactNode }> = ({ r, children }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[1]), Easing.linear);
  const z = 1 + 0.06 * k;
  return <>
    <AbsoluteFill style={{ background: "#0d0f12" }} />
    <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "540px 650px" }}>
      <Img src={staticFile("img/jl-mapa.png")} style={{ position: "absolute", left: OX, top: OY, width: 1920 * S, height: 1670 * S, filter: "saturate(0.7) brightness(0.92)" }} />
      {children}
    </AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.8) 66%, rgba(0,0,0,0.92) 100%)" }} />
    <Cr t="Mapa: Wikimedia Commons" />
  </>;
};
// linha vermelha que se desenha entre dois pontos do mapa
const Rota: React.FC<{ r: [number, number]; a: readonly [number, number]; b: readonly [number, number] }> = ({ r, a, b }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[1]), Easing.inOut(Easing.cubic));
  if (k <= 0) return null;
  const [x0, y0] = px(a), [x1, y1] = px(b);
  const L = Math.hypot(x1 - x0, y1 - y0);
  return <svg style={{ position: "absolute", left: 0, top: 0 }} width={1080} height={1920}>
    <line x1={x0} y1={y0} x2={x0 + (x1 - x0) * k} y2={y0 + (y1 - y0) * k} stroke={VERM} strokeWidth={9} strokeDasharray="22 12" strokeLinecap="round" />
    <circle cx={x0 + (x1 - x0) * k} cy={y0 + (y1 - y0) * k} r={12} fill="#fff" opacity={k < 1 ? 1 : 0} />
    <text x={x0 + 30} y={y0 + L * 0.5} fill="#fff" fontFamily="Mont" fontWeight={800} fontSize={30} opacity={lin(t, o(r[1]) - 0.3, o(r[1]))}>~150 KM</text>
  </svg>;
};
// antes × agora: duas fotos lado a lado
const Compara: React.FC<{ r: number; r2: number }> = ({ r, r2 }) => {
  const { t, o } = useT();
  const caixa = (src: string, rot: string, rr: number, left: number) => {
    const k = lin(t, o(rr), o(rr) + 0.4, Easing.out(Easing.cubic));
    return <div style={{ position: "absolute", left, top: 380, width: 410, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
      <div style={{ width: 410, height: 520, overflow: "hidden", outline: "3px solid #fff", boxShadow: "0 20px 60px rgba(0,0,0,0.8)" }}>
        <Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", transform: `scale(${1.05 + 0.05 * lin(t, o(rr), o(rr) + 6)})` }} /></div>
      <div style={{ marginTop: 12, textAlign: "center" }}><span style={{ background: rot === "AGORA" ? VERM : "#fff", color: rot === "AGORA" ? "#fff" : "#111", fontFamily: "Mont", fontWeight: 800, fontSize: 32, padding: "4px 16px" }}>{rot}</span></div>
    </div>;
  };
  return <>{caixa("jl-selfie", "ANTES", r, 120)}{caixa("jl-procurada", "AGORA", r2, 550)}</>;
};

const blocos: Bloco[] = [
  { r: 0.0, sec: "CASO REAL · BÉLGICA", txt: "Condenada por matar o ex-marido foge da prisão no lugar da filha", fonte: "Fontes: HLN, Nieuwsblad, RTBF, La Libre, L'Avenir, DH" },
  { r: 20.7, sec: "O CRIME · 2019", txt: "Nicolas Degand foi morto na casa da ex-mulher, em Nivelles", fonte: "Fontes: Cour d'assises du Brabant wallon (via L'Avenir, DH, RTBF)" },
  { r: 60.9, sec: "O JÚRI · 2026", txt: "Jessica faltou ao próprio júri e foi condenada como foragida", fonte: "Fontes: L'Avenir, DH, RTBF" },
  { r: 83.6, sec: "A FUGA · 6 DE DEZEMBRO", txt: "Ela trocou de lugar com a filha durante a visita, diz a polícia", fonte: "Fontes: HLN, Nieuwsblad, BX1, La Libre" },
  { r: 106.8, sec: "A CAÇADA", txt: "Carro da fuga achado em Couvin; ela segue foragida com o namorado", fonte: "Fontes: Polícia Federal da Bélgica, BX1, 21 News, La Libre" },
];

export const Lancini: React.FC = () => (
  <Reel ctx={ctxJL}>
    {/* 1 · GANCHO */}
    <Plano r={[0, 3.6]} forte>
      <M s="jl-selfie" r={[0, 3.6]} z={[1.18, 1.0]} />
      <TituloVivo top={990} size={64} destaque="30" linhas={[[["CONDENADA", 0.32], ["A", 0.84], ["30", 1.19], ["ANOS", 1.54]]]} />
    </Plano>
    <Plano r={[3.6, 5.1]}>
      <VBox src="jl-ext1" r0={3.6} ar={1080 / 760} z={[1.0, 1.12]} dur={1.5} />
      <Card r={3.9} texto="E SAIU DA PRISÃO" size={50} />
    </Plano>
    <Plano r={[5.1, 8.5]}>
      <VBox src="jl-roupa" r0={5.1} z={[1.0, 1.15]} dur={3.4} />
      <Faixa r={5.9} texto="COM A ROUPA DA FILHA" top={SLOT} size={56} />
    </Plano>
    <Plano r={[8.5, 12.7]}>
      <Mapa r={[8.5, 12.7]}><Pino r={10.42} p={P.haren} nome="PRISÃO DE HAREN" /></Mapa>
      <Card r={8.7} texto="ACONTECEU DE VERDADE" size={46} />
    </Plano>
    <Plano r={[12.7, 17.7]}>
      <M s="jl-jess2" r={[12.7, 17.7]} z={[1.0, 1.12]} />
      <Nome r={13.66} nome="JESSICA LANCINI" cargo="44 anos · psiquiatra" />
    </Plano>
    <Plano r={[17.7, 20.7]}>
      <M s="jl-selfie" r={[17.7, 20.7]} z={[1.1, 1.22]} pb={0.5} />
      <Faixa r={18.96} texto="NÃO FOI A PRIMEIRA VEZ" top={SLOT} size={52} />
    </Plano>

    {/* 2 · O CRIME (2019) */}
    <Plano r={[20.7, 24.4]}>
      <Fundo src="jl-nivelles" r={[20.7, 24.4]} a={0.5} />
      <Rebobina r={20.9} de={2026} ate={2019} fmt={(n) => `${n}`} sub="NIVELLES · BÉLGICA" />
      <Cr t={CR_COM} />
    </Plano>
    <Plano r={[24.4, 28.9]}>
      <M s="jl-nicolas" r={[24.4, 28.9]} z={[1.0, 1.1]} />
      <Nome r={25.28} nome="NICOLAS DEGAND" cargo="ex-marido de Jessica" />
    </Plano>
    <Plano r={[28.9, 33.4]}>
      <M s="jl-noiva" r={[28.9, 33.4]} z={[1.0, 1.08]} pos="50% 30%" />
      <Card r={29.1} texto="A BRIGA PELA GUARDA DAS FILHAS" size={38} />
    </Plano>
    <Plano r={[33.4, 38.5]}>
      <M s="jl-nivelles" r={[33.4, 38.5]} z={[1.0, 1.12]} cr={CR_COM} />
      <Card r={33.6} texto="3 DE MARÇO DE 2019 · NIVELLES" size={40} />
    </Plano>
    <Plano r={[38.5, 45.3]}>
      <Fundo src="jl-nivelles" r={[38.5, 45.3]} a={0.58} />
      <Etapas top={440} itens={[{ r: 38.98, t: "O PEDIDO", s: "ajuda com um aquecedor" }, { r: 43.4, t: "O ATAQUE", s: "com uma luminária" }, { r: 47.48, t: "A FACA", s: "a mãe, Elisabeth" }, { r: 50.24, t: "NICOLAS MORRE" }]} />
      <Cr t={CR_COM} />
    </Plano>
    <Plano r={[45.3, 51.8]} soco={false}>
      <Fundo src="jl-nicolas2" r={[45.3, 51.8]} a={0.6} />
      <Etapas top={440} itens={[{ r: 38.98, t: "O PEDIDO", s: "ajuda com um aquecedor" }, { r: 43.4, t: "O ATAQUE", s: "com uma luminária" }, { r: 47.48, t: "A FACA", s: "a mãe, Elisabeth" }, { r: 50.24, t: "NICOLAS MORRE" }]} />
      <Cr t={CR_FOTO} />
    </Plano>
    <Plano r={[51.8, 58.4]}>
      <Fundo src="jl-jess2" r={[51.8, 58.4]} a={0.58} />
      <Divide a={{ r: 52.0, tit: "A MÃE", txt: "“Defendi minha filha”" }} b={{ r: 55.6, tit: "A ACUSAÇÃO", txt: "As duas participaram" }} />
      <Cr t={CR_FOTO} />
    </Plano>
    <Plano r={[58.4, 60.9]}>
      <M s="jl-selfie" r={[58.4, 60.9]} z={[1.15, 1.0]} />
      <Faixa r={58.8} texto="O PLANO ERA DELA" top={SLOT} size={58} />
    </Plano>

    {/* 3 · O JÚRI (2026) */}
    <Plano r={[60.9, 65.2]}>
      <M s="jl-noiva" r={[60.9, 65.2]} z={[1.1, 1.0]} pb={0.6} pos="50% 30%" />
      <Card r={61.1} texto="MARÇO DE 2026 · O JÚRI" size={44} />
    </Plano>
    <Plano r={[65.2, 68.5]}>
      <M s="jl-jess2" r={[65.2, 68.5]} z={[1.0, 1.08]} pb={0.7} />
      <Carimbo r={66.8} texto="FORAGIDA" y={1035} size={80} rot={-5} />
    </Plano>
    <Plano r={[68.5, 72.0]}>
      <VBox src="jl-bars" r0={68.5} z={[1.0, 1.12]} dur={3.5} />
      <Numeros top={965} itens={[{ r: 70.6, v: 30, rot: "ANOS · JESSICA" }, { r: 73.82, v: 14, rot: "ANOS · A MÃE" }]} />
    </Plano>
    <Plano r={[72.0, 75.3]} soco={false}>
      <VBox src="jl-corr3" r0={72.0} z={[1.0, 1.1]} dur={3.3} />
      <Numeros top={965} itens={[{ r: 70.6, v: 30, rot: "ANOS · JESSICA" }, { r: 73.82, v: 14, rot: "ANOS · A MÃE" }]} />
    </Plano>
    <Plano r={[75.3, 79.4]}>
      <VBox src="jl-cela" r0={75.3} from={1} z={[1.0, 1.1]} />
      <Card r={75.9} texto="ELA SE ENTREGA E RECORRE" size={44} />
    </Plano>
    <Plano r={[79.4, 83.6]}>
      <VBox src="jl-id" r0={79.4} z={[1.0, 1.12]} />
      <Card r={80.3} texto="2/12 · ÚLTIMO RECURSO NEGADO" size={40} />
    </Plano>

    {/* 4 · A FUGA */}
    <Plano r={[83.6, 85.6]}>
      <VBox src="jl-ext2" r0={83.6} z={[1.0, 1.1]} dur={2} />
      <Numeros top={965} itens={[{ r: 83.7, v: 4, rot: "DIAS DEPOIS" }]} />
    </Plano>
    <Plano r={[85.6, 89.4]}>
      <VBox src="jl-corr1" r0={85.6} z={[1.0, 1.12]} />
      <Card r={85.8} texto="PRISÃO DE HAREN · BRUXELAS" size={42} />
    </Plano>
    <Plano r={[89.4, 93.3]}>
      <VBox src="jl-vis" r0={89.4} ar={1080 / 770} z={[1.0, 1.12]} />
      <Card r={89.6} texto="VISITA DE DOMINGO" size={46} />
    </Plano>
    <Plano r={[93.3, 98.3]}>
      <VFundo src="jl-corr2" r0={93.3} />
      <Relogio r={93.4} de="13:00" ate="13:30" ateR={94.6} sub="DE VOLTA PARA A CELA" />
    </Plano>
    <Plano r={[98.3, 100.2]} forte>
      <VFundo src="jl-cela" r0={98.3} from={4} a={0.42} />
      <Titulo r={99.1} top={600} size={96}>Não era ela.</Titulo>
    </Plano>
    <Plano r={[100.2, 103.4]}>
      <VBox src="jl-cabelo" r0={100.2} z={[1.0, 1.12]} dur={3} />
      <Card r={100.3} texto="ERA A FILHA, DE 15 ANOS" size={46} />
    </Plano>
    <Plano r={[103.4, 106.8]}>
      <VBox src="jl-park" r0={103.4} z={[1.0, 1.1]} dur={3} />
      <Card r={104.7} texto="ELA JÁ ESTAVA LÁ FORA" size={46} />
    </Plano>

    {/* 5 · A CAÇADA */}
    <Plano r={[106.8, 111.6]}>
      <Mapa r={[106.8, 111.6]}>
        <Pino r={106.9} p={P.haren} nome="HAREN" />
        <Rota r={[107.3, 109.0]} a={P.haren} b={P.couvin} />
        <Pino r={109.12} p={P.couvin} nome="COUVIN" />
      </Mapa>
      <Card r={109.2} texto="O CARRO, PERTO DA FRANÇA" size={44} />
    </Plano>
    <Plano r={[111.6, 117.9]}>
      <Fundo src="jl-procurada" r={[111.6, 117.9]} a={0.7} />
      <Compara r={111.9} r2={113.0} />
      <Card r={114.2} texto="CABELO ESCURO · FRANJA" size={46} />
      <Cr t={CR_POL} />
    </Plano>
    <Plano r={[117.9, 120.8]}>
      <VBox src="jl-pol" r0={117.9} z={[1.0, 1.1]} dur={2.9} />
      <Faixa r={119.0} texto="MAIS PROCURADOS DA EUROPA" top={SLOT} size={48} />
    </Plano>
    <Plano r={[120.8, 125.9]}>
      <Fundo src="jl-couvin" r={[120.8, 125.9]} a={0.55} />
      <Divide a={{ r: 122.3, tit: "PISTA 1", txt: "Itália" }} b={{ r: 123.5, tit: "PISTA 2", txt: "Tailândia, onde vive o irmão" }} />
      <Cr t={CR_COM} />
    </Plano>
    <Plano r={[125.9, 129.7]}>
      <VBox src="jl-corr3" r0={125.9} from={4.5} z={[1.0, 1.1]} />
      <Card r={127.3} texto="AS FILHAS SABIAM DO PLANO?" size={42} />
    </Plano>
    <Plano r={[129.7, 133.0]}>
      <M s="jl-procurada" r={[129.7, 133.0]} z={[1.0, 1.1]} pb={0.3} cr={CR_POL} />
    </Plano>
    <Tarja blocos={blocos} fim={FIM_JL} />
    <Selo fim={FIM_JL} />
  </Reel>
);
