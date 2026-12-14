import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, Sequence, staticFile } from "remotion";
import palavras from "../../public/palavras-pb.json";
import { Carimbo, Faixa, Plano, Reel, Titulo, TituloVivo, lin, mkCtx, q, useT } from "../kit";
import { Bloco, Card, Divide, Etapas, Fundo, Mold, Nome, Numeros, Rebobina, Relogio, SLOT, Selo, Tarja } from "./tele";

// ÁLIBI · PRISCILA BELFORT (desaparecida desde 09/01/2004, Rio). Formato telejornal.
// Áudio: faixa única = narração James + 5 trechos reais do Vitor Belfort (entrevista em inglês com legenda,
// Flow Podcast e série "Volta, Priscila"). Montada fora do Remotion (mix.py); tempos abaixo são dessa faixa.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxPB = mkCtx({
  caso: "", audio: "pb-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 265.8, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  semLegenda: [[6.3, 16.25], [117.0, 126.3]],
  chave: /^(ufc|campeão|almoçar|voltou|priscila|mentira|corpo|teoria|2004|29|jovita|depressão|namoro|namorado|véspera|estranha|cólica|telefone|sozinha|vista|câmera|testemunha|resgate|desaparece|ninguém|gigantes|22|camiseta|mundo|milhares|2007|41|elaine|quadrilha|nove|9|traficantes|sítio|desmoronou|sigilo|soltos|inventou|teorias|tráfico|fuga|gravidez|menstruação|aborto|escondido|prova|ex-namorado|aberto|viva|maior|dor|enterrar|anônima)/i,
  sfx: [],
});
export const FIM_PB = ctxPB.FIM_VOZ;

const CR_FOTO = "Reprodução · arquivo da família (via imprensa)";
const CR_FLOW = "Reprodução · Flow Podcast";
const CR_DOC = "Reprodução · série “Volta, Priscila” (Disney+)";
const CR_VEN = "Reprodução · entrevista de Vitor Belfort";
const CR_TV = "Reprodução · imprensa";
const Cr: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 110, top: 1262, fontFamily: "Inter", fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;

// vídeo real numa caixa (com ele mesmo desfocado ao fundo). pos = enquadramento (ex.: "50% 0%" esconde legenda queimada embaixo)
const VBox: React.FC<{ src: string; r0: number; from?: number; ar: number; maxH?: number; top?: number; pos?: string; credito: string; z?: [number, number]; dur?: number }> =
  ({ src, r0, from = 0, ar, maxH = 600, top = 360, pos = "50% 50%", credito, z = [1.0, 1.08], dur = 4 }) => {
  const { t } = useT();
  let w = 1000, h = w / ar;
  if (h > maxH) { h = maxH; w = h * ar; }
  const y = top + (maxH - h) / 2;
  const k = Math.min(1, Math.max(0, (t - r0) / dur));
  const zz = z[0] + (z[1] - z[0]) * k;
  const file = staticFile(`v/${src}.mp4`);
  return <>
    <Sequence from={q(r0)} layout="none">
      <AbsoluteFill><OffthreadVideo src={file} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(0.42) saturate(0.85)", transform: "scale(1.35)" }} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.85) 100%)" }} />
      <div style={{ position: "absolute", left: (1080 - w) / 2, top: y, width: w, height: h, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.85)", outline: "3px solid rgba(255,255,255,0.85)" }}>
        <OffthreadVideo src={file} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zz})`, transformOrigin: "50% 40%" }} />
      </div>
    </Sequence>
    <Cr t={credito} />
  </>;
};
const AR: Record<string, number> = {
  "pb-jovita": 540 / 690, "pb-rosto": 540 / 690, "pb-mic": 540 / 690, "pb-vitorufc": 540 / 690, "pb-bw": 1.2, "pb-cartaz": 1.2, "pb-camisa": 1080 / 950,
  "pb-vitortv": 1080 / 1060, "pb-rio": 1.08, "pb-predio": 1.08, "pb-jovens": 576 / 594, "pb-jovita2": 1080 / 1120,
};
const M: React.FC<{ s: string; r: [number, number]; pos?: string; z?: [number, number]; pb?: number; cr?: string }> = ({ s, cr = CR_FOTO, pos = "50% 35%", ...p }) => <><Mold src={s} ar={AR[s]} pos={pos} {...p} /><Cr t={cr} /></>;
const Fu: React.FC<{ s: string; r: [number, number]; a?: number; cr?: string; pos?: string }> = ({ s, r, a = 0.62, cr = CR_FOTO, pos }) => <><Fundo src={s} r={r} a={a} pos={pos} /><Cr t={cr} /></>;

const DOC = 1080 / 580; // faixa da série sem a legenda queimada
const FLOW = 1080 / 758;

const blocos: Bloco[] = [
  { r: 0.0, sec: "CASO REAL · RIO DE JANEIRO", txt: "Irmã de Vitor Belfort saiu para almoçar em 2004 e sumiu", fonte: "Fontes: G1, O Globo, JB, Metrópoles, série “Volta, Priscila” (Disney+)" },
  { r: 33.5, sec: "QUEM ERA PRISCILA", txt: "Priscila Belfort, 29 anos, servidora da prefeitura do Rio", fonte: "Fontes: G1, Metrópoles, série “Volta, Priscila”" },
  { r: 59.5, sec: "9 DE JANEIRO DE 2004", txt: "Ela avisou que ia almoçar e nunca mais foi vista", fonte: "Fontes: G1, Metrópoles, relatos da família na série" },
  { r: 104.1, sec: "A BUSCA", txt: "Família espalhou fotos; Vitor lutou com o rosto da irmã", fonte: "Fontes: O Globo, UFC 46 (31/01/2004)" },
  { r: 126.3, sec: "A CONFISSÃO · 2007", txt: "Mulher diz ter participado do crime; a versão desmorona", fonte: "Fontes: G1 (08/08/2007), JB (31/08/2007), Tribuna PR" },
  { r: 176.6, sec: "AS TEORIAS", txt: "Tráfico, fuga ou aborto: nenhuma foi provada", fonte: "Fontes: Metrópoles, série “Volta, Priscila”, Linha Direta (2007)" },
  { r: 224.9, sec: "HOJE", txt: "Caso segue aberto; a família acredita que ela está viva", fonte: "Fontes: Ministério Público do RJ (via Metrópoles)" },
];

export const Priscila: React.FC = () => (
  <Reel ctx={ctxPB}>
    {/* 1 · GANCHO */}
    <Plano r={[0, 3.0]} forte>
      <M s="pb-vitorufc" r={[0, 3.0]} z={[1.15, 1.0]} pos="50% 30%" cr={CR_TV} />
      <TituloVivo top={955} size={58} destaque="UFC" linhas={[[["A", 0.0], ["IRMÃ", 0.1], ["DE", 0.5], ["UM", 0.6]], [["CAMPEÃO", 0.8], ["DO", 1.2], ["UFC", 1.4]]]} />
    </Plano>
    <Plano r={[3.0, 6.35]}>
      <M s="pb-rio" r={[3.0, 6.35]} z={[1.0, 1.12]} cr={CR_TV} />
      <Card r={3.05} texto="SAIU PRA ALMOÇAR" size={50} />
      <Faixa r={5.0} texto="E NUNCA MAIS VOLTOU" top={1040} size={50} />
    </Plano>
    <Plano r={[6.35, 10.78]}>
      <VBox src="pb-vitoren" r0={6.35} from={0} ar={16 / 9} credito={CR_VEN} dur={4.4} />
      <Nome r={6.6} nome="VITOR BELFORT" cargo="irmão de Priscila · ex-campeão do UFC" />
    </Plano>
    <Plano r={[10.78, 16.25]}>
      <VBox src="pb-vitoren" r0={10.78} from={5.1} ar={16 / 9} credito={CR_VEN} z={[1.08, 1.16]} dur={5.4} />
    </Plano>
    <Plano r={[16.25, 20.6]}>
      <M s="pb-rosto" r={[16.25, 20.6]} z={[1.0, 1.12]} />
      <Nome r={19.5} nome="PRISCILA BELFORT" cargo="desaparecida há 22 anos" />
    </Plano>
    <Plano r={[20.6, 29.0]}>
      <Fu s="pb-cartaz" r={[20.6, 29.0]} a={0.6} />
      <Etapas top={440} itens={[{ r: 22.0, t: "CONFISSÃO FALSA" }, { r: 24.8, t: "CORPO NUNCA ACHADO" }, { r: 26.9, t: "UMA TEORIA DA FAMÍLIA" }]} />
    </Plano>
    <Plano r={[29.0, 33.5]}>
      <Fu s="pb-rio" r={[29.0, 33.5]} a={0.55} cr={CR_TV} />
      <Rebobina r={29.3} de={2026} ate={2004} fmt={(n) => `${n}`} sub="RIO DE JANEIRO" />
    </Plano>

    {/* 2 · QUEM ERA */}
    <Plano r={[33.5, 38.4]}>
      <M s="pb-mic" r={[33.5, 38.4]} z={[1.0, 1.1]} />
      <Nome r={33.8} nome="PRISCILA BELFORT" cargo="29 anos" />
    </Plano>
    <Plano r={[38.4, 42.3]}>
      <M s="pb-predio" r={[38.4, 42.3]} z={[1.0, 1.12]} cr={CR_TV} />
      <Card r={38.6} texto="SECRETARIA DE ESPORTES · CENTRO" size={38} />
    </Plano>
    <Plano r={[42.3, 48.3]}>
      <M s="pb-jovens" r={[42.3, 48.3]} z={[1.0, 1.1]} pos="50% 30%" />
      <Card r={42.6} texto="A IRMÃ MAIS VELHA DO VITOR" size={42} />
    </Plano>
    <Plano r={[48.3, 51.8]}>
      <VBox src="pb-doc" r0={48.3} from={84} ar={DOC} pos="50% 0%" credito={CR_DOC} />
      <Card r={48.5} texto="PINTAVA, DESENHAVA" size={46} />
    </Plano>
    <Plano r={[51.8, 57.6]}>
      <M s="pb-bw" r={[51.8, 57.6]} z={[1.0, 1.1]} pos="50% 25%" pb={1} />
      <Faixa r={55.3} texto="DEPRESSÃO DESDE OS 16" top={SLOT} size={52} />
    </Plano>
    <Plano r={[57.6, 59.5]}>
      <M s="pb-rosto" r={[57.6, 59.5]} z={[1.12, 1.2]} pb={0.6} />
      <Card r={57.8} texto="O NAMORO NÃO IA BEM" size={46} />
    </Plano>

    {/* 3 · O DIA */}
    <Plano r={[59.5, 67.0]}>
      <Fu s="pb-camisa" r={[59.5, 67.0]} a={0.66} pos="50% 30%" />
      <Etapas top={440} itens={[{ r: 59.8, t: "A VÉSPERA", s: "conversa com o namorado" }, { r: 65.6, t: "VOLTOU ESTRANHA", s: "segundo a família" }]} />
    </Plano>
    <Plano r={[67.0, 71.2]}>
      <VBox src="pb-doc" r0={67.0} from={138} ar={DOC} pos="50% 0%" credito={CR_DOC} />
      <Card r={67.2} texto="9/1 · ACORDOU COM CÓLICA" size={42} />
    </Plano>
    <Plano r={[71.2, 74.5]}>
      <M s="pb-jovita" r={[71.2, 74.5]} z={[1.0, 1.1]} cr={CR_DOC} />
      <Nome r={71.4} nome="DONA JOVITA" cargo="mãe de Priscila" />
    </Plano>
    <Plano r={[74.5, 77.3]}>
      <M s="pb-jovita2" r={[74.5, 77.3]} z={[1.0, 1.08]} pos="50% 30%" cr={CR_TV} />
      <Card r={75.8} texto="O TELEFONE TOCOU" size={46} />
    </Plano>
    <Plano r={[77.3, 80.3]}>
      <M s="pb-rosto" r={[77.3, 80.3]} z={[1.1, 1.0]} pb={0.4} />
      <Card r={77.5} texto="ERA O NAMORADO" size={46} />
    </Plano>
    <Plano r={[80.3, 84.9]}>
      <M s="pb-predio" r={[80.3, 84.9]} z={[1.12, 1.0]} cr={CR_TV} />
      <Card r={82.2} texto="ELA ESTAVA NO TRABALHO" size={44} />
    </Plano>
    <Plano r={[84.9, 88.5]}>
      <Fu s="pb-rio" r={[84.9, 88.5]} a={0.55} cr={CR_TV} />
      <Relogio r={85.0} de="12:40" ate="13:00" ateR={85.9} sub="SAIU PARA ALMOÇAR · SOZINHA" />
    </Plano>
    <Plano r={[88.5, 91.6]} forte>
      <Fu s="pb-cartaz" r={[88.5, 91.6]} a={0.5} />
      <Titulo r={89.8} top={600} size={92}>Nunca mais foi vista.</Titulo>
    </Plano>
    <Plano r={[91.6, 95.7]}>
      <Fu s="pb-predio" r={[91.6, 95.7]} a={0.62} cr={CR_TV} />
      <Etapas top={440} itens={[{ r: 91.7, t: "SEM CÂMERA" }, { r: 92.8, t: "SEM TESTEMUNHA" }, { r: 94.0, t: "SEM PEDIDO DE RESGATE" }]} />
    </Plano>
    <Plano r={[95.7, 100.4]}>
      <VBox src="pb-flow" r0={95.7} from={0.11} ar={FLOW} credito={CR_FLOW} dur={4.7} />
      <Nome r={95.9} nome="VITOR BELFORT" cargo="no Flow Podcast" />
    </Plano>
    <Plano r={[100.4, 101.55]}>
      <VBox src="pb-flow" r0={100.4} from={9.46} ar={FLOW} credito={CR_FLOW} z={[1.12, 1.15]} />
    </Plano>
    <Plano r={[101.55, 104.1]}>
      <VBox src="pb-flow" r0={101.55} from={20.3} ar={FLOW} credito={CR_FLOW} z={[1.0, 1.06]} />
    </Plano>

    {/* 4 · A BUSCA */}
    <Plano r={[104.1, 107.6]}>
      <M s="pb-cartaz" r={[104.1, 107.6]} z={[1.0, 1.1]} />
      <Card r={104.8} texto="FOTOS GIGANTES PELA CIDADE" size={42} />
    </Plano>
    <Plano r={[107.6, 110.2]}>
      <M s="pb-camisa" r={[107.6, 110.2]} z={[1.0, 1.1]} pos="50% 30%" />
      <Numeros top={965} itens={[{ r: 107.9, v: 22, rot: "DIAS DEPOIS" }]} />
    </Plano>
    <Plano r={[110.2, 113.5]}>
      <M s="pb-vitorufc" r={[110.2, 113.5]} z={[1.0, 1.12]} pos="50% 40%" cr={CR_TV} />
      <Faixa r={111.7} texto="“VOLTA, PRISCILA”" top={SLOT} size={56} />
    </Plano>
    <Plano r={[113.5, 117.0]}>
      <M s="pb-vitortv" r={[113.5, 117.0]} z={[1.0, 1.1]} pos="50% 30%" cr={CR_TV} />
      <Card r={115.2} texto="CAMPEÃO DO MUNDO" size={50} />
    </Plano>
    <Plano r={[117.0, 126.3]}>
      <VBox src="pb-doc" r0={117.0} from={14.6} ar={1080 / 716} credito={CR_DOC} dur={9} />
      <Nome r={117.2} nome="VITOR BELFORT" cargo="na série “Volta, Priscila”" />
    </Plano>

    {/* 5 · A CONFISSÃO */}
    <Plano r={[126.3, 129.7]}>
      <M s="pb-cartaz" r={[126.3, 129.7]} z={[1.1, 1.0]} />
      <Card r={127.0} texto="MILHARES DE DENÚNCIAS" size={46} />
    </Plano>
    <Plano r={[129.7, 131.4]}>
      <M s="pb-rosto" r={[129.7, 131.4]} z={[1.0, 1.08]} pb={0.5} />
      <Card r={129.8} texto="NENHUMA PISTA" size={50} />
    </Plano>
    <Plano r={[131.4, 139.3]}>
      <Fu s="pb-jovita2" r={[131.4, 139.3]} a={0.6} pos="50% 30%" cr={CR_TV} />
      <Rebobina r={131.5} de={2004} ate={2007} fmt={(n) => `${n}`} sub="LINHA DIRETA · TV GLOBO" />
      <Numeros top={965} itens={[{ r: 135.3, v: 41, rot: "DIAS DEPOIS" }]} />
    </Plano>
    <Plano r={[139.3, 141.6]}>
      <Fu s="pb-bw" r={[139.3, 141.6]} a={0.55} />
      <Card r={139.4} texto="ELAINE PAIVA SE ENTREGA" size={46} />
    </Plano>
    <Plano r={[141.6, 153.5]}>
      <Fu s="pb-rosto" r={[141.6, 153.5]} a={0.66} />
      <Etapas top={440} itens={[{ r: 143.2, t: "A QUADRILHA", s: "sequestro e morte, segundo ela" }, { r: 146.9, t: "O MOTIVO", s: "dívida de R$ 9 mil com traficantes" }, { r: 150.6, t: "O LOCAL", s: "um sítio em São Gonçalo" }]} />
    </Plano>
    <Plano r={[153.5, 156.6]}>
      <M s="pb-rio" r={[153.5, 156.6]} z={[1.0, 1.1]} cr={CR_TV} />
      <Card r={153.7} texto="A POLÍCIA CAVOU" size={48} />
    </Plano>
    <Plano r={[156.6, 158.5]}>
      <Fu s="pb-rio" r={[156.6, 158.5]} a={0.6} cr={CR_TV} />
      <Carimbo r={157.3} texto="NENHUM CORPO" y={760} size={86} rot={-6} />
    </Plano>
    <Plano r={[158.5, 160.7]} forte>
      <Fu s="pb-bw" r={[158.5, 160.7]} a={0.55} />
      <Titulo r={159.4} top={600} size={88}>A história desmoronou.</Titulo>
    </Plano>
    <Plano r={[160.7, 168.0]}>
      <Fu s="pb-cartaz" r={[160.7, 168.0]} a={0.66} />
      <Divide a={{ r: 160.9, tit: "O QUE ELA DISSE", txt: "Quadrilha, dívida, sítio" }} b={{ r: 162.5, tit: "O SIGILO TELEFÔNICO", txt: "Nenhum contato com Priscila" }} />
    </Plano>
    <Plano r={[168.0, 172.8]}>
      <M s="pb-bw" r={[168.0, 172.8]} z={[1.0, 1.1]} pb={1} pos="50% 25%" />
      <Card r={168.2} texto="O DEPOIMENTO MUDOU VÁRIAS VEZES" size={36} />
    </Plano>
    <Plano r={[172.8, 176.6]}>
      <Fu s="pb-cartaz" r={[172.8, 176.6]} a={0.55} />
      <Carimbo r={173.0} texto="SUSPEITOS SOLTOS" y={620} size={78} rot={-5} />
      <Card r={174.2} texto="POR QUE ELA INVENTOU?" size={46} />
    </Plano>

    {/* 6 · AS TEORIAS */}
    <Plano r={[176.6, 180.4]} forte>
      <Fu s="pb-camisa" r={[176.6, 180.4]} a={0.58} pos="50% 30%" />
      <Titulo r={178.0} top={600} size={92}>Sobraram as teorias.</Titulo>
    </Plano>
    <Plano r={[180.4, 185.0]}>
      <M s="pb-bw" r={[180.4, 185.0]} z={[1.1, 1.0]} pb={1} pos="50% 25%" />
      <Card r={180.6} texto="TEORIA 1 · O TRÁFICO" size={46} />
      <Carimbo r={184.0} texto="NUNCA PROVADA" y={700} size={76} rot={-6} />
    </Plano>
    <Plano r={[185.0, 188.2]}>
      <M s="pb-mic" r={[185.0, 188.2]} z={[1.0, 1.1]} />
      <Card r={185.2} texto="TEORIA 2 · A FUGA" size={46} />
    </Plano>
    <Plano r={[188.2, 192.8]}>
      <M s="pb-rosto" r={[188.2, 192.8]} z={[1.0, 1.1]} pb={0.3} />
      <Card r={188.4} texto="O NAMORADO ACREDITAVA EM FUGA" size={36} />
    </Plano>
    <Plano r={[192.8, 194.7]}>
      <M s="pb-jovita" r={[192.8, 194.7]} z={[1.1, 1.0]} cr={CR_DOC} />
      <Card r={192.9} texto="A MÃE NUNCA ACREDITOU" size={44} />
    </Plano>
    <Plano r={[194.7, 200.0]}>
      <VBox src="pb-doc" r0={194.7} from={96} ar={DOC} pos="50% 0%" credito={CR_DOC} />
      <Card r={195.0} texto="TEORIA 3 · A GRAVIDEZ" size={46} />
    </Plano>
    <Plano r={[200.0, 205.5]}>
      <VBox src="pb-doc" r0={200.0} from={6} ar={DOC} pos="50% 0%" credito={CR_DOC} />
      <Nome r={200.2} nome="JOANA PRADO" cargo="cunhada de Priscila" />
    </Plano>
    <Plano r={[205.5, 213.0]}>
      <Fu s="pb-rosto" r={[205.5, 213.0]} a={0.66} />
      <Etapas top={440} itens={[{ r: 207.5, t: "CLÍNICA DE ABORTO", s: "na hora do almoço" }, { r: 209.9, t: "ALGO DEU ERRADO" }, { r: 211.6, t: "CORPO ESCONDIDO" }]} />
    </Plano>
    <Plano r={[213.0, 214.9]}>
      <Fu s="pb-camisa" r={[213.0, 214.9]} a={0.55} pos="50% 30%" />
      <Carimbo r={213.3} texto="SEM PROVAS" y={700} size={90} rot={-6} />
    </Plano>
    <Plano r={[214.9, 218.1]}>
      <M s="pb-vitorufc" r={[214.9, 218.1]} z={[1.0, 1.1]} pos="50% 30%" cr={CR_TV} />
      <Card r={215.2} texto="VITOR CONSIDERA ESSA HIPÓTESE" size={36} />
    </Plano>
    <Plano r={[218.1, 224.9]}>
      <VBox src="pb-flow" r0={218.1} from={116.1} ar={FLOW} credito={CR_FLOW} dur={6.8} />
    </Plano>

    {/* 7 · HOJE */}
    <Plano r={[224.9, 231.6]}>
      <M s="pb-jovita2" r={[224.9, 231.6]} z={[1.0, 1.1]} pos="50% 30%" cr={CR_TV} />
      <Card r={226.0} texto="CASO ABERTO NO MP DO RIO" size={44} />
    </Plano>
    <Plano r={[231.6, 234.3]}>
      <M s="pb-jovita" r={[231.6, 234.3]} z={[1.0, 1.1]} cr={CR_DOC} />
      <Nome r={231.8} nome="DONA JOVITA" cargo="procura a filha há 22 anos" />
    </Plano>
    <Plano r={[234.3, 238.4]}>
      <M s="pb-mic" r={[234.3, 238.4]} z={[1.1, 1.0]} />
      <Card r={235.5} texto="A FAMÍLIA ACREDITA QUE ELA ESTÁ VIVA" size={34} />
    </Plano>
    <Plano r={[238.4, 241.9]}>
      <VBox src="pb-flow" r0={238.4} from={163.7} ar={FLOW} credito={CR_FLOW} dur={3.5} />
    </Plano>
    <Plano r={[241.9, 252.3]}>
      <VBox src="pb-flow" r0={241.9} from={168.1} ar={FLOW} credito={CR_FLOW} z={[1.05, 1.2]} dur={10.4} />
    </Plano>
    <Plano r={[252.3, 258.2]}>
      <M s="pb-rosto" r={[252.3, 258.2]} z={[1.0, 1.12]} />
      <Card r={252.5} texto="DESAPARECIDA DESDE 9/1/2004" size={40} />
    </Plano>
    <Plano r={[258.2, 262.8]}>
      <Fu s="pb-cartaz" r={[258.2, 262.8]} a={0.62} />
      <Card r={258.4} texto="DISQUE DENÚNCIA RJ · (21) 2253-1177" size={36} />
    </Plano>
    <Plano r={[262.8, 266.2]}>
      <M s="pb-camisa" r={[262.8, 266.2]} z={[1.0, 1.08]} pos="50% 30%" />
    </Plano>
    <Tarja blocos={blocos} fim={FIM_PB} />
    <Selo fim={FIM_PB} />
  </Reel>
);
