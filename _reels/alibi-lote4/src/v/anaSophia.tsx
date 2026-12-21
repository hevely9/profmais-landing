import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import palavras from "../../public/palavras-as.json";
import { Carimbo, Faixa, Plano, Reel, Titulo, TituloVivo, lin, mkCtx, q, useT } from "../kit";
import { Bloco, Card, Etapas, Fundo, Mold, Nome, Selo, SLOT, Tarja, VERM } from "./tele";

// ÁLIBI · CASO ANA SOPHIA (Roma, Bananeiras-PB, 04/07/2023). Formato telejornal.
// Narração: James (ElevenLabs). Imagens: câmeras de segurança e fotos divulgadas na época das buscas (recortadas da
// referência, sem rosto do apresentador), mapa do Wikimedia Commons. Tiago Fontes nunca foi julgado: sempre "apontado".
// Sem detalhe da motivação apontada no inquérito (criança; respeito à família).
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxAS = mkCtx({
  caso: "", audio: "as-voz", trilha: "as-trilha", words: (palavras as Ws).words, lead: 0, fimVozRaw: 168.6, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(8|oito|paraíba|metros|julgado|nunca|encontrado|roma|bananeiras|2023|sophia|sempre|florido|saída|casa\.|megaoperação|açudes|nada|alvo|prova|câmeras|vulto|saindo|tiago|diretora|celular|decomposição|dna|agosto|foragido|novembro|2024|premeditado|sozinho|julgamento|arquivado|2025|filha|arquivamento|flores)/i,
  sfx: [{ src: "carimbo", r: 13.9 }, { src: "carimbo", r: 69.35 }, { src: "carimbo", r: 123.6 }, { src: "carimbo", r: 151.3 }, { src: "carimbo", r: 161.35 }],
});
export const FIM_AS = ctxAS.FIM_VOZ;

const CR_CAM = "Reprodução · câmeras de segurança (divulgadas na investigação)";
const CR_FAM = "Reprodução · foto divulgada pela família nas buscas";
const CR_TV = "Reprodução · imprensa da Paraíba";
const Cr: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 110, top: 1290, fontFamily: "Inter", fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;

// vídeo real numa caixa, com ele mesmo desfocado ao fundo
const VBox: React.FC<{ src: string; r0: number; from?: number; ar?: number; maxH?: number; top?: number; foco?: string; credito?: string; z?: [number, number]; dur?: number; scan?: boolean }> =
  ({ src, r0, from = 0, ar = 1080 / 608, maxH = 600, top = 360, foco = "50% 50%", credito = CR_CAM, z = [1.0, 1.1], dur = 5, scan = false }) => {
  const { t } = useT();
  let w = 1000, h = w / ar;
  if (h > maxH) { h = maxH; w = h * ar; }
  const y = top + (maxH - h) / 2;
  const k = Math.min(1, Math.max(0, (t - r0) / dur));
  const zz = z[0] + (z[1] - z[0]) * k;
  const file = staticFile(`v/${src}.mp4`);
  const sy = ((t - r0) * 0.6) % 1;
  return <>
    <Sequence from={q(r0)} layout="none">
      <AbsoluteFill><OffthreadVideo src={file} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(0.42) saturate(0.85)", transform: "scale(1.35)" }} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.85) 100%)" }} />
      <div style={{ position: "absolute", left: (1080 - w) / 2, top: y, width: w, height: h, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.85)", outline: "3px solid rgba(255,255,255,0.85)" }}>
        <OffthreadVideo src={file} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zz})`, transformOrigin: foco, filter: scan ? "contrast(1.15) saturate(1.1)" : undefined }} />
        {scan && <>
          <div style={{ position: "absolute", left: 0, right: 0, top: `${sy * 100}%`, height: 6, background: "rgba(80,255,140,0.85)", boxShadow: "0 0 30px rgba(80,255,140,0.9)" }} />
          <div style={{ position: "absolute", left: 18, top: 14, fontFamily: "Courier", fontWeight: 700, fontSize: 26, color: "#7CFFA8", textShadow: "0 1px 4px #000", opacity: Math.floor(t * 2) % 2 ? 1 : 0.5 }}>● ANÁLISE DE IMAGEM</div>
        </>}
      </div>
    </Sequence>
    <Cr t={credito} />
  </>;
};
// vídeo real em tela cheia, escurecido (para texto grande por cima)
const VFundo: React.FC<{ src: string; r0: number; from?: number; a?: number }> = ({ src, r0, from = 0, a = 0.62 }) => {
  const { t } = useT();
  const k = Math.min(1, Math.max(0, (t - r0) / 5));
  return <>
    <Sequence from={q(r0)} layout="none">
      <AbsoluteFill><OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.12 + 0.08 * k})`, filter: "grayscale(0.4)" }} /></AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(6,6,8,${a})` }} />
    </Sequence>
    <Cr t={CR_CAM} />
  </>;
};
const AR: Record<string, number> = { "as-grama": 1080 / 1350, "as-grama2": 1080 / 1350, "as-retrato": 1080 / 1350, "as-aniver": 1068 / 777, "as-parque": 1068 / 623, "as-mergulho": 1068 / 709, "as-heli": 1068 / 463, "as-retro": 1068 / 586, "as-caes": 1068 / 592 };
const M: React.FC<{ s: string; r: [number, number]; pos?: string; z?: [number, number]; pb?: number; cr?: string; escuro?: number; top?: number; maxH?: number }> = ({ s, cr = CR_FAM, ...p }) => <><Mold src={s} ar={AR[s]} pos="50% 35%" {...p} /><Cr t={cr} /></>;

// mapa do Brasil (Commons), aproximando até Bananeiras-PB
const MAPA = { w: 1964, h: 1439, alvo: [1199, 389] as const };
const Mapa: React.FC<{ r: [number, number]; pino: number }> = ({ r, pino }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[0]) + 2.2, Easing.inOut(Easing.cubic));
  const S = 0.62 + (2.4 - 0.62) * k; // de Brasil inteiro para o Nordeste
  const cx = 540, cy = 650;
  const ox = cx - MAPA.alvo[0] * S, oy = cy - MAPA.alvo[1] * S;
  const kp = lin(t, o(pino) - 0.05, o(pino) + 0.35, Easing.out(Easing.back(1.8)));
  const pulso = ((t - o(pino)) % 1.2) / 1.2;
  return <>
    <AbsoluteFill style={{ background: "#BED9FF" }} />
    <Img src={staticFile("img/as-mapa.jpg")} style={{ position: "absolute", left: ox, top: oy, width: MAPA.w * S, height: MAPA.h * S, filter: "saturate(0.75) brightness(0.9)" }} />
    {kp > 0 && <>
      <div style={{ position: "absolute", left: cx - 44, top: cy - 44, width: 88, height: 88, borderRadius: 44, border: `4px solid ${VERM}`, opacity: 1 - pulso, transform: `scale(${0.4 + pulso})` }} />
      <div style={{ position: "absolute", left: cx - 17, top: cy - 17, width: 34, height: 34, borderRadius: 17, background: VERM, border: "5px solid #fff", transform: `scale(${kp})`, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", top: cy - 90, right: 1080 - cx + 20, opacity: Math.min(1, kp), background: "#111", color: "#fff", padding: "6px 14px", fontFamily: "Mont", fontWeight: 800, fontSize: 32, whiteSpace: "nowrap", borderLeft: `6px solid ${VERM}` }}>ROMA · BANANEIRAS (PB)</div>
    </>}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.8) 66%, rgba(0,0,0,0.92) 100%)" }} />
    <Cr t="Mapa: Wikimedia Commons" />
  </>;
};

// celular com as pesquisas (reconstituição gráfica do que a polícia divulgou; não é print real)
const Busca: React.FC<{ itens: { r: number; txt: string }[] }> = ({ itens }) => {
  const { t, o } = useT();
  return <div style={{ position: "absolute", left: 250, top: 360, width: 580, height: 600, borderRadius: 46, background: "#111", border: "10px solid #2a2a2e", boxShadow: "0 30px 80px rgba(0,0,0,0.9)", overflow: "hidden" }}>
    <div style={{ padding: "26px 26px 10px", fontFamily: "Inter", fontWeight: 700, fontSize: 22, color: "#9aa", display: "flex", justifyContent: "space-between" }}><span>05/07/2023</span><span>manhã</span></div>
    <div style={{ margin: "6px 22px 18px", padding: "14px 20px", borderRadius: 30, background: "#222", fontFamily: "Inter", fontWeight: 600, fontSize: 24, color: "#ccc" }}>🔍  Pesquisar</div>
    {itens.map((it, i) => {
      const k = lin(t, o(it.r), o(it.r) + 1.0, Easing.linear);
      if (k <= 0) return null;
      const n = Math.ceil(it.txt.length * k);
      return <div key={i} style={{ margin: "0 22px 14px", padding: "16px 18px", borderRadius: 16, background: i === itens.length - 1 && k > 0.99 ? "rgba(195,22,28,0.35)" : "#1c1c20", borderLeft: `6px solid ${VERM}`,
        fontFamily: "Inter", fontWeight: 700, fontSize: 28, lineHeight: 1.2, color: "#fff" }}>{it.txt.slice(0, n)}<span style={{ opacity: k < 1 && Math.floor(t * 3) % 2 ? 1 : 0 }}>|</span></div>;
    })}
  </div>;
};

// documento do inquérito: linhas surgindo
const Doc: React.FC<{ r: number; linhas: { r: number; txt: string }[] }> = ({ r, linhas }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.45, Easing.out(Easing.cubic));
  return <div style={{ position: "absolute", left: 140, right: 140, top: 380, height: 560, background: "#EFE9DB", transform: `rotate(-1.2deg) translateY(${(1 - k) * 60}px)`, opacity: k, boxShadow: "0 30px 80px rgba(0,0,0,0.85)", padding: "36px 44px", boxSizing: "border-box" }}>
    <div style={{ fontFamily: "Courier", fontWeight: 700, fontSize: 26, color: "#555", letterSpacing: "0.08em" }}>POLÍCIA CIVIL DA PARAÍBA</div>
    <div style={{ fontFamily: "Mont", fontWeight: 800, fontSize: 44, color: "#1A1714", marginTop: 6 }}>INQUÉRITO CONCLUÍDO</div>
    <div style={{ fontFamily: "Courier", fontWeight: 700, fontSize: 26, color: "#555" }}>maio de 2024 · caso Ana Sophia</div>
    <div style={{ height: 3, background: "#1A1714", margin: "18px 0 20px" }} />
    {linhas.map((l, i) => {
      const kk = lin(t, o(l.r), o(l.r) + 0.35, Easing.out(Easing.cubic));
      return <div key={i} style={{ fontFamily: "Courier", fontWeight: 700, fontSize: 32, color: "#1A1714", lineHeight: 1.35, opacity: kk, transform: `translateX(${(1 - kk) * 20}px)` }}>■ {l.txt}</div>;
    })}
  </div>;
};

const blocos: Bloco[] = [
  { r: 0.0, sec: "CASO REAL · PARAÍBA", txt: "Menina de 8 anos some perto de casa", fonte: "Fontes: Polícia Civil-PB, MPPB, Jornal da Paraíba, A União" },
  { r: 53.6, sec: "AS BUSCAS", txt: "Megaoperação procura Ana Sophia", fonte: "Fontes: Jornal da Paraíba, A União" },
  { r: 79.9, sec: "A INVESTIGAÇÃO", txt: "Câmeras levam a casa vizinha", fonte: "Fontes: Polícia Civil-PB, Diário do Nordeste" },
  { r: 113.38, sec: "O SUSPEITO", txt: "Suspeito foge e é achado morto", fonte: "Fontes: Polícia Civil-PB, A União" },
  { r: 133.56, sec: "O DESFECHO", txt: "Inquérito concluído; caso arquivado", fonte: "Fontes: Polícia Civil-PB, MPPB, TJPB" },
];

const TL = [
  { r: 113.38, t: "FIM DE AGOSTO", s: "buscas na casa dele" },
  { r: 119.42, t: "SETEMBRO", s: "Tiago some" },
  { r: 122.12, t: "PRISÃO PEDIDA", s: "vira foragido" },
  { r: 125.72, t: "NOVEMBRO", s: "encontrado morto numa mata" },
];

export const AnaSophia: React.FC = () => (
  <Reel ctx={ctxAS}>
    {/* 1 · GANCHO */}
    <Plano r={[0, 3.1]} forte>
      <M s="as-retrato" r={[0, 3.1]} z={[1.15, 1.0]} top={330} maxH={640} />
      <TituloVivo top={990} size={66} destaque="8" linhas={[[["SÓ", 1.8], ["8", 2.02], ["ANOS", 2.44]]]} />
    </Plano>
    <Plano r={[3.1, 5.3]}>
      <VBox src="as-rua-a" r0={3.1} z={[1.0, 1.12]} dur={2.2} />
      <Card r={3.2} texto="PAROU A PARAÍBA" size={50} />
    </Plano>
    <Plano r={[5.3, 7.9]}>
      <VBox src="as-rua-c" r0={5.3} z={[1.05, 1.2]} dur={2.6} foco="45% 55%" />
      <Faixa r={6.0} texto="A POUCOS METROS DE CASA" top={SLOT} size={52} />
    </Plano>
    <Plano r={[7.9, 11.0]}>
      <VBox src="as-cam2" r0={7.9} z={[1.0, 1.1]} dur={3.1} />
      <Card r={8.6} texto="ONDE TODO MUNDO SE CONHECE" size={42} />
    </Plano>
    <Plano r={[11.0, 13.0]}>
      <M s="as-aniver" r={[11.0, 13.0]} z={[1.0, 1.08]} />
      <Card r={11.2} texto="A POLÍCIA DESCOBRIU QUEM FOI" size={42} />
    </Plano>
    <Plano r={[13.0, 15.6]}>
      <M s="as-aniver" r={[13.0, 15.6]} z={[1.08, 1.16]} pb={0.6} escuro={0.25} />
      <Carimbo r={13.9} texto="NUNCA SERÁ JULGADO" y={1030} size={66} rot={-5} />
    </Plano>
    <Plano r={[15.6, 19.3]}>
      <M s="as-grama2" r={[15.6, 19.3]} z={[1.0, 1.1]} />
      <Faixa r={16.46} texto="O CORPO NUNCA FOI ENCONTRADO" top={SLOT} size={46} />
    </Plano>

    {/* 2 · O DIA */}
    <Plano r={[19.3, 25.9]}>
      <Mapa r={[19.3, 25.9]} pino={21.6} />
      <Card r={19.4} texto="ISSO ACONTECEU DE VERDADE" size={44} />
    </Plano>
    <Plano r={[25.9, 27.8]}>
      <VBox src="as-rua-d" r0={25.9} z={[1.0, 1.1]} dur={1.9} />
      <Card r={25.95} texto="4 DE JULHO DE 2023" size={54} />
    </Plano>
    <Plano r={[27.8, 34.1]}>
      <M s="as-grama" r={[27.8, 34.1]} z={[1.0, 1.12]} />
      <Nome r={28.8} nome="ANA SOPHIA" cargo="8 anos · distrito de Roma, Bananeiras" />
    </Plano>
    <Plano r={[34.1, 36.0]}>
      <M s="as-parque" r={[34.1, 36.0]} z={[1.0, 1.08]} />
      <Card r={34.2} texto="ELA FAZIA ISSO SEMPRE" size={46} />
    </Plano>
    <Plano r={[36.0, 40.3]}>
      <VBox src="as-rua-a" r0={36.0} z={[1.0, 1.25]} dur={4.3} foco="68% 55%" />
      <Card r={37.6} texto="VESTIDO AZUL FLORIDO" size={50} />
    </Plano>
    <Plano r={[40.3, 44.36]}>
      <VBox src="as-rua-b" r0={40.3} z={[1.0, 1.12]} dur={4} />
      <Card r={40.5} texto="A FAMÍLIA DA AMIGA IA SAIR" size={44} />
    </Plano>
    <Plano r={[44.36, 46.36]}>
      <VBox src="as-close2" r0={44.36} ar={1080 / 1506} z={[1.0, 1.08]} dur={2} />
      <Card r={44.4} texto="E ELA VOLTA PRA CASA" size={48} />
    </Plano>
    <Plano r={[46.36, 52.02]}>
      <VBox src="as-circ-a" r0={46.36} z={[1.0, 1.12]} dur={5.6} />
      <Card r={46.6} texto="PARA NA CASA DE OUTRA AMIGA" size={42} />
    </Plano>
    <Plano r={[52.02, 53.6]} forte>
      <VFundo src="as-rua-c" r0={52.02} from={2} a={0.55} />
      <Titulo r={52.1} top={560} size={92}>Ela nunca chegou em casa.</Titulo>
    </Plano>

    {/* 3 · AS BUSCAS */}
    <Plano r={[53.6, 57.42]}>
      <M s="as-retrato" r={[53.6, 57.42]} z={[1.0, 1.08]} />
      <Card r={53.8} texto="NO MESMO DIA, A POLÍCIA" size={46} />
    </Plano>
    <Plano r={[57.42, 61.6]}>
      <M s="as-heli" r={[57.42, 61.6]} z={[1.0, 1.15]} cr={CR_TV} />
      <Card r={57.5} texto="MEGAOPERAÇÃO" size={60} />
    </Plano>
    <Plano r={[61.6, 66.3]}>
      <M s="as-caes" r={[61.6, 66.3]} z={[1.0, 1.12]} cr={CR_TV} />
      <Card r={61.7} texto="CÃES · HELICÓPTERO · MERGULHADORES" size={36} />
    </Plano>
    <Plano r={[66.3, 67.92]}>
      <M s="as-mergulho" r={[66.3, 67.92]} z={[1.0, 1.1]} cr={CR_TV} />
      <Card r={66.35} texto="AÇUDES" size={60} />
    </Plano>
    <Plano r={[67.92, 70.95]}>
      <M s="as-retro" r={[67.92, 70.95]} z={[1.0, 1.1]} cr={CR_TV} escuro={0.15} />
      <Carimbo r={69.3} texto="NADA" y={1030} size={96} rot={-6} />
    </Plano>
    <Plano r={[70.95, 75.2]}>
      <M s="as-aniver" r={[70.95, 75.2]} z={[1.1, 1.0]} pb={0.5} />
      <Card r={71.05} texto="A FAMÍLIA VIROU ALVO" size={50} />
    </Plano>
    <Plano r={[75.2, 79.9]}>
      <M s="as-parque" r={[75.2, 79.9]} z={[1.0, 1.1]} pb={0.5} />
      <Card r={75.3} texto="BOATOS SEM NENHUMA PROVA" size={46} />
    </Plano>

    {/* 4 · A INVESTIGAÇÃO */}
    <Plano r={[79.9, 84.74]}>
      <VBox src="as-cam2" r0={79.9} z={[1.0, 1.15]} dur={4.8} scan />
      <Card r={80.1} texto="A RESPOSTA ESTAVA NAS CÂMERAS" size={40} />
    </Plano>
    <Plano r={[84.74, 90.12]}>
      <VBox src="as-cam2b" r0={84.74} z={[1.05, 1.3]} dur={5.4} foco="45% 40%" scan />
      <Card r={85.0} texto="UM VULTO ENTRANDO NUMA CASA" size={42} />
    </Plano>
    <Plano r={[90.12, 93.48]} forte>
      <VFundo src="as-cam2b" r0={90.12} from={2.5} a={0.6} />
      <Titulo r={90.3} top={520} size={86}>Nenhuma imagem dela saindo.</Titulo>
    </Plano>
    <Plano r={[93.48, 99.82]}>
      <VBox src="as-cam2b" r0={93.48} z={[1.3, 1.5]} dur={6.3} foco="45% 40%" />
      <Nome r={93.6} nome="TIAGO FONTES" cargo="marido da diretora da escola dela" />
    </Plano>
    <Plano r={[99.82, 113.38]}>
      <Fundo src="as-retro" r={[99.82, 113.38]} a={0.82} />
      <Busca itens={[{ r: 103.3, txt: "decomposição de corpo humano" }, { r: 105.4, txt: "estágios de putrefação" }, { r: 108.2, txt: "em quanto tempo o cabelo perde o DNA" }]} />
      <Card r={99.9} texto="SIGILO DO CELULAR QUEBRADO" size={42} />
      <Cr t="Reconstituição gráfica · pesquisas citadas pela Polícia Civil" />
    </Plano>

    {/* 5 · O SUSPEITO */}
    <Plano r={[113.38, 119.42]}>
      <Fundo src="as-caes" r={[113.38, 119.42]} a={0.8} />
      <Etapas itens={TL} top={420} H={135} />
    </Plano>
    <Plano r={[119.42, 125.72]} soco={false}>
      <Fundo src="as-heli" r={[119.42, 125.72]} a={0.8} />
      <Etapas itens={TL} top={420} H={135} />
      <Carimbo r={123.6} texto="FORAGIDO" y={1035} size={80} rot={-5} />
    </Plano>
    <Plano r={[125.72, 130.84]} soco={false}>
      <Fundo src="as-retro" r={[125.72, 130.84]} a={0.8} />
      <Etapas itens={TL} top={420} H={135} />
    </Plano>
    <Plano r={[130.84, 133.56]}>
      <Fundo src="as-retro" r={[130.84, 133.56]} a={0.86} />
      <Titulo r={131.0} top={520} size={64}>Segundo a perícia, ele tirou a própria vida.</Titulo>
    </Plano>

    {/* 6 · O DESFECHO */}
    <Plano r={[133.56, 147.42]}>
      <Fundo src="as-grama" r={[133.56, 147.42]} a={0.85} />
      <Doc r={133.6} linhas={[{ r: 139.0, txt: "Autor apontado: Tiago Fontes" }, { r: 141.5, txt: "Ocultação do corpo" }, { r: 143.8, txt: "Crime premeditado" }, { r: 145.22, txt: "Agiu sozinho" }]} />
    </Plano>
    <Plano r={[147.42, 152.86]} soco={false}>
      <Fundo src="as-grama" r={[147.42, 152.86]} a={0.85} />
      <Doc r={0} linhas={[{ r: 0, txt: "Autor apontado: Tiago Fontes" }, { r: 0, txt: "Ocultação do corpo" }, { r: 0, txt: "Crime premeditado" }, { r: 0, txt: "Agiu sozinho" }]} />
      <Card r={147.5} texto="NUNCA HOUVE JULGAMENTO" size={48} />
      <Carimbo r={151.3} texto="ARQUIVADO" y={700} size={110} rot={-9} />
    </Plano>
    <Plano r={[152.86, 157.44]}>
      <M s="as-aniver" r={[152.86, 157.44]} z={[1.0, 1.1]} />
      <Card r={153.0} texto="2025 · A FAMÍLIA PEDE REABERTURA" size={40} />
    </Plano>
    <Plano r={[157.44, 161.12]}>
      <M s="as-grama2" r={[157.44, 161.12]} z={[1.0, 1.1]} />
      <Card r={158.6} texto="SÓ QUERIAM ENCONTRAR A FILHA" size={42} />
    </Plano>
    <Plano r={[161.12, 163.0]}>
      <M s="as-parque" r={[161.12, 163.0]} z={[1.05, 1.1]} pb={0.7} escuro={0.3} />
      <Carimbo r={161.3} texto="ARQUIVAMENTO MANTIDO" y={1030} size={58} rot={-5} />
    </Plano>
    <Plano r={[163.0, 168.9]}>
      <M s="as-retrato" r={[163.0, 168.9]} z={[1.12, 1.0]} />
      <Card r={164.6} texto="ATÉ HOJE, SEM UM LUGAR PRA LEVAR FLORES" size={36} />
    </Plano>
    <Tarja blocos={blocos} fim={FIM_AS} />
    <Selo fim={FIM_AS} />
  </Reel>
);
