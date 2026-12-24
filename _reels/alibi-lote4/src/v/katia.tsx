import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import palavras from "../../public/palavras-katia.json";
import { C, Carimbo, Contador, Faixa, MONT, Plano, Reel, Rotulo, SANS, SERIF, Titulo, lin, mkCtx, q, useT } from "../kit";
import { Calendario, Cred, Flash, Provas, Retrato, Rota } from "../cenas";
import { Hora } from "../dossie";

// ÁLIBI · KÁTIA (Cáceres/MT, 30/11/2026). Narração + trechos reais (delegado no gancho, amiga no fórum).
// Fontes: Metrópoles, Correio 24h, MidiaNews, VG Notícias, Olhar Direto, Única News, ReporterMT. Nada gráfico; tudo atribuído à polícia.
// Tempos = trilha mestre "katia" (0–8,7 delegado · 8,75–131,95 narração · 132,2–146,65 amiga · 146,9–161,25 narração).
type Ws = { words: { text: string; start: number; end: number }[] };

const cortes = [3.0, 5.8, 8.75, 10.85, 13.6, 15.43, 18.85, 22.33, 24.93, 28.2, 31.49, 33.9, 36.75, 41.59, 44.95, 49.39, 53.21, 58.41, 60.81, 64.2, 67.37, 72.13, 77.67, 79.91, 84.33, 88.45, 91.9, 93.71, 98.35, 103.41, 105.09, 108.3, 113.01, 118.43, 123.65, 127.05, 129.5, 136.6, 139.4, 143.4, 146.65, 151.17, 155.48, 158.19];
const carimbos = [86.2, 94.2, 102.85, 103.6, 150.0];

export const ctxKT = mkCtx({
  caso: "", audio: "katia", words: (palavras as Ws).words, lead: 0, fimVozRaw: 161.25, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], trilha: "kt-trilha-mix",
  chave: /^(sociedade|vítima|inocente|passageiro|corrida|kátia|cáceres|trinta|voluntária|igreja|segunda|três|paradas|bancária|cavalhada|canivete|amarrou|morta|fogueira|identificação|bolsa|celulares|carro|pix|duzentos|irmã|colegas|sumiço|abandonado|clarão|polícia|renato|preso|confessou|estupro|roubo|receptação|homicídio|planejou|latrocínio|sequestro|fórum|justiça|preventiva|várzea|trabalhando|amiga|mulher|motorista|explicação|palavras|merece)/i,
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.4 },
    ...cortes.map((r) => ({ src: "whoosh", r, vol: 0.2 })),
    ...carimbos.map((r) => ({ src: "carimbo", r, vol: 0.42 })),
    { src: "impacto", r: 95.81, vol: 0.35 },
    { src: "tique", r: 68.95, vol: 0.3 }, { src: "tique", r: 69.89, vol: 0.3 }, { src: "tique", r: 71.21, vol: 0.3 },
    { src: "tique", r: 108.43, vol: 0.3 }, { src: "tique", r: 109.49, vol: 0.3 }, { src: "tique", r: 110.13, vol: 0.3 }, { src: "tique", r: 111.25, vol: 0.3 },
    { src: "tique", r: 119.81, vol: 0.3 }, { src: "tique", r: 120.95, vol: 0.3 }, { src: "tique", r: 121.85, vol: 0.3 },
  ],
});

const CR = "Reprodução · VG Notícias";
const CR_TV = "Reprodução · SBT / imprensa de MT";
const CR_IMP = "Reprodução · imprensa de MT";
const CR_CARRO = "Reprodução · imprensa de MT (placa preservada)";

const Vid: React.FC<{ src: string; r0: number; ar: number; from?: number; top?: number; w?: number; credito?: string; selo?: string; pb?: number; zoom?: [number, number, number] }> = ({ src, r0, ar, from = 0, top = 300, w = 1000, credito = CR, selo, pb = 0, zoom }) => {
  const { t, o } = useT();
  const file = staticFile(`v/${src}.mp4`);
  const k = lin(t, o(r0), o(r0) + 0.3, Easing.out(Easing.cubic));
  const z = zoom ? zoom[0] + (zoom[1] - zoom[0]) * lin(t, o(r0), o(r0) + zoom[2]) : 1;
  return <Sequence from={q(Math.max(0, o(r0)))} layout="none">
    <AbsoluteFill><OffthreadVideo src={file} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.32) grayscale(0.4)", transform: "scale(1.3)" }} /></AbsoluteFill>
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: w / ar, overflow: "hidden", border: "8px solid #D9D2C0", boxSizing: "border-box", boxShadow: "0 30px 90px rgba(0,0,0,0.9)", transform: `scale(${0.94 + 0.06 * k})` }}>
      <OffthreadVideo src={file} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: `grayscale(${pb}) contrast(1.05)`, transform: `scale(${z})` }} />
      {selo && <div style={{ position: "absolute", left: 18, top: 18, padding: "6px 14px", background: C.lacre, color: C.osso, fontFamily: MONT, fontWeight: 800, fontSize: 28, display: "flex", alignItems: "center", gap: 10 }}><span style={{ width: 14, height: 14, borderRadius: 7, background: C.osso, opacity: Math.floor(t * 2) % 2 ? 1 : 0.3 }} />{selo}</div>}
    </div>
    <Cred t={credito} />
  </Sequence>;
};
const BgVid: React.FC<{ src: string; r0: number; from?: number; a?: number }> = ({ src, r0, from = 0, a = 0.45 }) => <Sequence from={q(Math.max(0, r0))} layout="none">
  <AbsoluteFill><OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(8px) brightness(${a}) grayscale(0.4)`, transform: "scale(1.15)" }} /></AbsoluteFill>
</Sequence>;
const AudioReal: React.FC<{ r: number; texto: string; top?: number }> = ({ r, texto, top = 90 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.05, o(r) + 0.25, Easing.out(Easing.back(1.6)));
  return <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 1.4), transform: `scale(${0.85 + 0.15 * k})` }}>
    <div style={{ padding: "10px 24px", background: C.lacre, color: C.osso, fontFamily: MONT, fontWeight: 800, fontSize: 34, display: "flex", alignItems: "center", gap: 14, boxShadow: "0 12px 40px rgba(0,0,0,0.8)" }}>
      <span style={{ width: 18, height: 18, borderRadius: 9, background: C.osso, opacity: Math.floor(t * 2.5) % 2 ? 1 : 0.25 }} />{texto}
    </div>
  </div>;
};
const cinzaAte = (a: number, b: number) => (t: number) => lin(t, a, b);

const AR_DEL = 1080 / 1164, AR_AM = 1080 / 1110, AR_FO = 1080 / 544, AR_NO = 1080 / 562;
const AR_K = 576 / 816, AR_K2 = 512 / 600, AR_SF = 445 / 520, AR_R3 = 540 / 385, AR_R2 = 396 / 464, AR_CA = 502 / 394, AR_VT = 392 / 600;
// amiga: vídeo sincronizado com o áudio real (master 132,2 = 3,85 s do clipe)
const am = (r: number) => 3.85 + (r - 132.2);

export const Katia: React.FC = () => (
  <Reel ctx={ctxKT}>
    {/* GANCHO: fala real do delegado (sincronizada) */}
    <Plano r={[0, 3.0]} forte><Vid src="kt-deleg-c" r0={0} from={42.7} ar={AR_DEL} w={720} top={200} /><AudioReal r={0} texto="ÁUDIO REAL · DELEGADO DO CASO" /></Plano>
    <Plano r={[3.0, 5.8]}><Vid src="kt-deleg-c" r0={3.0} from={45.7} ar={AR_DEL} w={720} top={200} zoom={[1, 1.15, 2.8]} /><AudioReal r={3.0} texto="ÁUDIO REAL · DELEGADO DO CASO" /></Plano>
    <Plano r={[5.8, 8.75]}>
      <Retrato src="kt-katia2" r={[5.8, 8.75]} ar={AR_K2} w={700} top={200} pos="50% 30%" credito={CR_TV} />
      <AudioReal r={5.8} texto="ÁUDIO REAL · DELEGADO" />
      <Faixa r={7.6} texto="MAIS UMA VÍTIMA" top={1060} size={60} />
    </Plano>
    <Plano r={[8.75, 10.85]}>
      <Vid src="kt-deleg-c" r0={8.75} from={31} ar={AR_DEL} w={720} top={200} />
      <Rotulo r={8.8} texto="DELEGADO FÁBIO MATEUS · POLÍCIA CIVIL" top={1090} size={34} />
    </Plano>
    <Plano r={[10.85, 13.6]}>
      <Retrato src="kt-renato3" r={[10.85, 13.6]} ar={AR_R3} w={960} top={330} pos="50% 30%" credito={CR_IMP} pb={() => 0.7} />
      <Faixa r={12.7} texto="O PASSAGEIRO" top={1060} size={64} />
    </Plano>
    <Plano r={[13.6, 15.43]}>
      <Retrato src="kt-selfie" r={[13.6, 15.43]} ar={AR_SF} w={720} top={190} pos="50% 40%" credito={CR_TV} />
      <Faixa r={13.8} texto="A ÚLTIMA CORRIDA" top={1070} size={60} />
    </Plano>
    <Plano r={[15.43, 18.85]}>
      <BgVid src="kt-forum-c" r0={15.43} from={30} a={0.5} />
      <Rotulo r={15.5} texto="ISSO ACONTECEU NESTA SEMANA" top={260} size={42} />
      <Rota r={16.6} chega={18.2} de={{ x: 780, y: 560, nome: "CUIABÁ", sub: "capital" }} ate={{ x: 300, y: 920, nome: "CÁCERES (MT)", sub: "~220 km", lx: 120 }} />
    </Plano>
    {/* quem era ela */}
    <Plano r={[18.85, 22.33]}>
      <Retrato src="kt-katia" r={[18.85, 22.33]} ar={AR_K} w={560} top={170} pos="50% 30%" credito={CR_IMP} />
      <Titulo r={18.9} top={980} size={72}>Kátia Aparecida</Titulo>
      <Faixa r={20.9} texto="36 ANOS" top={1100} size={60} />
    </Plano>
    <Plano r={[22.33, 24.93]}>
      <Retrato src="kt-selfie" r={[22.33, 24.93]} ar={AR_SF} w={720} top={190} pos="50% 40%" credito={CR_TV} />
      <Faixa r={22.5} texto="MOTORISTA DE APLICATIVO" top={1070} size={54} />
    </Plano>
    <Plano r={[24.93, 28.2]}>
      <Retrato src="kt-katia2" r={[24.93, 28.2]} ar={AR_K2} w={700} top={230} pos="50% 30%" credito={CR_TV} />
      <Rotulo r={25.0} texto="NO FIM DE SEMANA ANTERIOR" top={140} size={40} />
      <Faixa r={27.0} texto="VOLUNTÁRIA" top={1080} size={64} />
    </Plano>
    <Plano r={[28.2, 31.49]}>
      <Retrato src="kt-katia" r={[28.2, 31.49]} ar={AR_K} w={560} top={170} pos="50% 30%" credito={CR_IMP} />
      <Faixa r={28.4} texto="NA COZINHA DO ENCONTRO" top={980} size={52} />
      <Rotulo r={29.9} texto="DE JOVENS DA IGREJA" top={1090} size={40} />
    </Plano>
    {/* a corrida */}
    <Plano r={[31.49, 33.9]}>
      <BgVid src="kt-forum-c" r0={31.49} from={30} />
      <Calendario r={31.55} dia="30" mes="NOV" sub="SEGUNDA-FEIRA" top={330} />
    </Plano>
    <Plano r={[33.9, 36.75]}>
      <BgVid src="kt-forum-c" r0={33.9} from={33} />
      <Hora r={33.95} hora="15:00" top={420} sub="POR VOLTA DAS TRÊS DA TARDE" />
      <Faixa r={35.4} texto="CORRIDA ACEITA" top={900} size={60} />
    </Plano>
    <Plano r={[36.75, 41.59]}>
      <BgVid src="kt-forum-c" r0={36.75} from={50} />
      <Rotulo r={36.8} texto="O PASSAGEIRO PEDIU" top={300} size={42} />
      <Provas top={400} itens={[[37.9, "DUAS PARADAS"], [39.4, "1 · AGÊNCIA BANCÁRIA"]]} />
    </Plano>
    <Plano r={[41.59, 44.95]}>
      <BgVid src="kt-forum-c" r0={41.59} from={48} a={0.5} />
      <Rota r={41.7} chega={43.8} de={{ x: 760, y: 480, nome: "AGÊNCIA BANCÁRIA" }} ate={{ x: 320, y: 880, nome: "CASA DELE", sub: "bairro Cavalhada", lx: 120 }} />
    </Plano>
    {/* o crime, segundo a polícia */}
    <Plano r={[44.95, 49.39]}>
      <Retrato src="kt-renato3" r={[44.95, 49.39]} ar={AR_R3} w={960} top={330} pos="50% 30%" credito={CR_IMP} pb={() => 0.85} />
      <Rotulo r={45.0} texto="SEGUNDO A POLÍCIA" top={220} size={42} />
      <Faixa r={47.4} texto="AMEAÇADA COM UM CANIVETE" top={1060} size={50} />
    </Plano>
    <Plano r={[49.39, 53.21]}>
      <BgVid src="kt-forum-c" r0={49.39} from={44.5} a={0.5} />
      <Provas top={420} itens={[[49.4, "MÃOS AMARRADAS"], [51.0, "LEVADA PARA DENTRO DA CASA"]]} />
    </Plano>
    <Plano r={[53.21, 58.41]}>
      <Retrato src="kt-renato2" r={[53.21, 58.41]} ar={AR_R2} w={560} top={200} pos="50% 30%" credito={CR_IMP} pb={() => 0.9} />
      <Rotulo r={53.25} texto="ELE SAIU" top={110} size={42} />
      <Faixa r={54.5} texto="A VERSÃO DELE" top={900} size={58} />
      <Rotulo r={56.9} texto="AO VOLTAR, ELA JÁ ESTAVA MORTA" top={1010} size={36} />
    </Plano>
    <Plano r={[58.41, 60.81]}>
      <Vid src="kt-noite-c" r0={58.41} from={10} ar={AR_NO} w={1040} top={420} credito={CR_IMP} />
      <Rotulo r={58.5} texto="A CASA · NOITE DE 30 DE NOVEMBRO" top={320} size={34} />
      <Faixa r={59.6} texto="APAGAR O CRIME" top={1020} size={60} />
    </Plano>
    <Plano r={[60.81, 64.2]}>
      <Vid src="kt-noite-c" r0={60.81} from={20} ar={AR_NO} w={1040} top={420} credito={CR_IMP} pb={0.3} />
      <Faixa r={61.3} texto="UMA FOGUEIRA" top={1020} size={60} />
      <Rotulo r={62.8} texto="NOS FUNDOS DA CASA" top={320} size={38} />
    </Plano>
    <Plano r={[64.2, 67.37]}>
      <Vid src="kt-noite-c" r0={64.2} from={32} ar={AR_NO} w={1040} top={420} credito={CR_IMP} pb={0.5} zoom={[1, 1.12, 3.2]} />
      <Faixa r={64.6} texto="PRA DIFICULTAR A IDENTIFICAÇÃO" top={1020} size={44} />
    </Plano>
    <Plano r={[67.37, 72.13]}>
      <BgVid src="kt-forum-c" r0={67.37} from={36} a={0.45} />
      <Retrato src="kt-carro" r={[70.5, 72.13]} ar={AR_CA} w={640} top={780} credito={CR_CARRO} />
      <Rotulo r={67.4} texto="E FICOU COM TUDO" top={300} size={44} />
      <Provas top={400} itens={[[68.95, "A BOLSA"], [69.89, "OS DOIS CELULARES"], [71.21, "O CARRO DELA"]]} />
    </Plano>
    <Plano r={[72.13, 77.67]}>
      <BgVid src="kt-forum-c" r0={72.13} from={42} a={0.45} />
      <Rotulo r={72.8} texto="PIX DA CONTA DELA" top={380} size={44} />
      <Contador r={73.3} ate={74.6} valor={240} prefixo="R$ " top={470} size={170} cor={C.verm} />
      <Faixa r={75.9} texto="PARA A CONTA DA IRMÃ DELE" top={760} size={48} />
    </Plano>
    {/* as colegas */}
    <Plano r={[77.67, 79.91]}>
      <Vid src="kt-forum-c" r0={77.67} from={38} ar={AR_FO} w={1040} top={420} />
      <Faixa r={78.3} texto="AS COLEGAS" top={1020} size={60} />
    </Plano>
    <Plano r={[79.91, 84.33]}>
      <Retrato src="kt-selfie" r={[79.91, 84.33]} ar={AR_SF} w={720} top={190} pos="50% 40%" credito={CR_TV} pb={cinzaAte(80.5, 83)} />
      <Faixa r={80.9} texto="ESTRANHARAM O SUMIÇO" top={1070} size={52} />
    </Plano>
    <Plano r={[84.33, 88.45]}>
      <Retrato src="kt-carro" r={[84.33, 88.45]} ar={AR_CA} w={960} top={280} credito={CR_CARRO} />
      <Rotulo r={84.4} texto="PRIMEIRO, O CARRO DELA" top={170} size={42} />
      <Carimbo r={86.2} texto="ABANDONADO" y={1080} size={86} rot={-5} />
    </Plano>
    <Plano r={[88.45, 91.9]}>
      <Vid src="kt-noite-c" r0={88.45} from={26} ar={AR_NO} w={1040} top={420} credito={CR_IMP} />
      <Faixa r={89.9} texto="UM CLARÃO NOS FUNDOS" top={1020} size={54} />
    </Plano>
    <Plano r={[91.9, 93.71]}>
      <Retrato src="kt-viatura2" r={[91.9, 93.71]} ar={AR_VT} w={560} top={170} credito={CR_TV} />
      <Faixa r={92.3} texto="POLÍCIA ACIONADA" top={1060} size={56} />
    </Plano>
    <Plano r={[93.71, 95.81]}>
      <Retrato src="kt-renato3" r={[93.71, 95.81]} ar={AR_R3} w={960} top={330} pos="50% 30%" credito={CR_IMP} pb={() => 1} />
      <Carimbo r={94.2} texto="A CASA DO PASSAGEIRO" y={1060} size={62} rot={-4} />
    </Plano>
    <Plano r={[95.81, 98.35]} soco={false}>
      <Retrato src="kt-katia2" r={[95.81, 98.35]} ar={AR_K2} w={700} top={230} pos="50% 30%" credito={CR_TV} pb={cinzaAte(96, 97.5)} />
      <Flash r={95.81} />
      <Rotulo r={96.4} texto="KÁTIA APARECIDA · 36 ANOS" top={1080} size={38} />
    </Plano>
    {/* a prisão */}
    <Plano r={[98.35, 103.41]}>
      <Retrato src="kt-renato2" r={[98.35, 103.41]} ar={AR_R2} w={520} top={150} pos="50% 30%" credito={CR_IMP} />
      <Rotulo r={98.4} texto="NA MESMA NOITE" top={80} size={38} />
      <Titulo r={99.65} top={790} size={60}>Renato Gonçalves Correia</Titulo>
      <Faixa r={101.4} texto="39 ANOS" top={900} size={54} />
      <Carimbo r={102.85} texto="PRESO" y={1080} size={92} rot={-6} />
    </Plano>
    <Plano r={[103.41, 105.09]}>
      <Vid src="kt-deleg-c" r0={103.41} from={33} ar={AR_DEL} w={720} top={200} />
      <Carimbo r={103.6} texto="CONFESSOU" y={1060} size={88} rot={5} />
    </Plano>
    <Plano r={[105.09, 108.3]}>
      <Retrato src="kt-renato3" r={[105.09, 108.3]} ar={AR_R3} w={960} top={330} pos="50% 30%" credito={CR_IMP} pb={() => 0.8} />
      <Faixa r={106.6} texto="PASSAGENS DESDE 2005" top={1060} size={54} />
    </Plano>
    <Plano r={[108.3, 113.01]}>
      <BgVid src="kt-deleg-c" r0={108.3} from={34} a={0.35} />
      <Rotulo r={108.35} texto="REGISTROS, SEGUNDO A POLÍCIA" top={300} size={40} />
      <Provas top={400} itens={[[108.43, "ESTUPRO"], [109.49, "ROUBO"], [110.13, "RECEPTAÇÃO"], [111.25, "TENTATIVAS DE HOMICÍDIO"]]} />
    </Plano>
    <Plano r={[113.01, 118.43]}>
      <Vid src="kt-deleg-c" r0={113.01} from={36} ar={AR_DEL} w={720} top={200} zoom={[1, 1.12, 5.4]} />
      <Rotulo r={113.1} texto="NO DEPOIMENTO" top={110} size={40} />
      <Faixa r={116.6} texto="ADMITIU QUE PLANEJOU" top={1060} size={56} />
    </Plano>
    <Plano r={[118.43, 123.65]}>
      <BgVid src="kt-forum-c" r0={118.43} from={30.5} a={0.45} />
      <Rotulo r={118.5} texto="O CASO É INVESTIGADO COMO" top={300} size={40} />
      <Provas top={400} itens={[[119.81, "LATROCÍNIO"], [120.95, "SEQUESTRO"], [121.85, "OCULTAÇÃO DE CADÁVER"]]} />
    </Plano>
    <Plano r={[123.65, 127.05]}>
      <Retrato src="kt-viatura2" r={[123.65, 127.05]} ar={AR_VT} w={560} top={170} credito={CR_TV} pb={() => 0.5} />
      <Rotulo r={123.7} texto="A INVESTIGAÇÃO CONTINUA" top={1080} size={40} />
    </Plano>
    {/* o fórum */}
    <Plano r={[127.05, 129.5]}>
      <Vid src="kt-forum-c" r0={127.05} from={23.5} ar={AR_FO} w={1040} top={420} />
      <Rotulo r={127.1} texto="1º DE DEZEMBRO" top={300} size={42} />
    </Plano>
    <Plano r={[129.5, 132.2]}>
      <Vid src="kt-forum-c" r0={129.5} from={40} ar={AR_FO} w={1040} top={420} />
      <Faixa r={130.0} texto="JUSTIÇA POR KÁTIA" top={1020} size={60} />
    </Plano>
    {/* fala real da amiga (sincronizada) */}
    <Plano r={[132.2, 136.6]}>
      <Vid src="kt-amiga-c" r0={132.2} from={am(132.2)} ar={AR_AM} w={760} top={200} />
      <AudioReal r={132.2} texto="ÁUDIO REAL · AMIGA DE KÁTIA" />
      <Rotulo r={132.4} texto="MOTORISTA, EM FRENTE AO FÓRUM" top={1010} size={34} />
    </Plano>
    <Plano r={[136.6, 139.4]}>
      <Vid src="kt-forum-c" r0={136.6} from={82.5} ar={AR_FO} w={1040} top={420} />
      <AudioReal r={136.6} texto="ÁUDIO REAL · AMIGA DE KÁTIA" />
    </Plano>
    <Plano r={[139.4, 143.4]}>
      <Vid src="kt-amiga-c" r0={139.4} from={am(139.4)} ar={AR_AM} w={760} top={200} zoom={[1, 1.1, 4]} />
      <AudioReal r={139.4} texto="ÁUDIO REAL · AMIGA DE KÁTIA" />
    </Plano>
    <Plano r={[143.4, 146.65]}>
      <Retrato src="kt-katia2" r={[143.4, 146.65]} ar={AR_K2} w={700} top={230} pos="50% 30%" credito={CR_TV} />
      <AudioReal r={143.4} texto="ÁUDIO REAL · AMIGA DE KÁTIA" />
    </Plano>
    {/* hoje */}
    <Plano r={[146.65, 151.17]}>
      <Retrato src="kt-renato2" r={[146.65, 151.17]} ar={AR_R2} w={520} top={200} pos="50% 30%" credito={CR_IMP} pb={() => 1} />
      <Rotulo r={146.7} texto="AUDIÊNCIA DE CUSTÓDIA" top={110} size={40} />
      <Carimbo r={150.0} texto="PRISÃO PREVENTIVA" y={1000} size={64} rot={-4} />
    </Plano>
    <Plano r={[151.17, 155.48]}>
      <BgVid src="kt-forum-c" r0={151.17} from={18.5} a={0.5} />
      <Rotulo r={151.2} texto="NESTE SÁBADO · 5 DE DEZEMBRO" top={260} size={38} />
      <Rota r={152.2} chega={154.6} de={{ x: 300, y: 900, nome: "CÁCERES", lx: 100 }} ate={{ x: 780, y: 560, nome: "VÁRZEA GRANDE", sub: "penitenciária", lx: 520 }} />
    </Plano>
    <Plano r={[155.48, 158.19]}>
      <Retrato src="kt-selfie" r={[155.48, 158.19]} ar={AR_SF} w={720} top={190} pos="50% 40%" credito={CR_TV} />
      <Rotulo r={155.6} texto="KÁTIA, 36 ANOS · MOTORISTA DE APLICATIVO" top={1060} size={32} />
    </Plano>
    <Plano r={[158.19, 161.6]}>
      <Retrato src="kt-katia2" r={[158.19, 161.6]} ar={AR_K2} w={700} top={230} pos="50% 30%" credito={CR_TV} pb={cinzaAte(158.5, 161)} />
    </Plano>
  </Reel>
);

// ── CAPA ──
export const CapaKT: React.FC = () => (
  <AbsoluteFill style={{ background: C.preto }}>
    <Img src={staticFile("img/kt-katia2.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.3) grayscale(0.5)", transform: "scale(1.2)" }} />
    <div style={{ position: "absolute", left: 60, right: 60, top: 250, textAlign: "center", fontFamily: MONT, fontWeight: 800, fontSize: 104, lineHeight: 1.02, color: C.osso, textShadow: "0 6px 28px rgba(0,0,0,0.95)" }}>
      ELA SÓ ACEITOU UMA <span style={{ color: C.verm }}>CORRIDA</span>
    </div>
    <div style={{ position: "absolute", left: 90, top: 600, width: 620, height: 727, border: "10px solid #D9D2C0", boxSizing: "border-box", overflow: "hidden", boxShadow: "0 30px 90px rgba(0,0,0,0.9)" }}>
      <Img src={staticFile("img/kt-katia2.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", filter: "contrast(1.06)" }} />
    </div>
    <div style={{ position: "absolute", left: 650, top: 1010, width: 340, background: "#ECE7DC", padding: "12px 12px 0", transform: "rotate(5deg)", boxShadow: "0 24px 60px rgba(0,0,0,0.85)" }}>
      <Img src={staticFile("img/kt-renato3.jpg")} style={{ width: "100%", height: 260, objectFit: "cover", objectPosition: "50% 30%", display: "block", filter: "grayscale(0.8)" }} />
      <div style={{ padding: "10px 0 14px", textAlign: "center", fontFamily: MONT, fontWeight: 800, fontSize: 30, color: C.tinta }}>O PASSAGEIRO</div>
    </div>
    <div style={{ position: "absolute", left: 90, right: 90, top: 1370, fontFamily: MONT, fontWeight: 800, fontSize: 44, lineHeight: 1.15, color: C.osso, textShadow: "0 4px 18px #000" }}>
      Kátia, 36 anos · Cáceres (MT)
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1700, textAlign: "center", fontFamily: SERIF, fontWeight: 900, fontSize: 42, letterSpacing: "0.12em", color: C.osso }}>ÁLIBI</div>
  </AbsoluteFill>
);

// ── VÍDEO "CABEÇALHO" (manchete no topo + fotos e vídeo reais; sem narração — a música entra no app) ──
const CAB_T = 24;
const pares: [number, string, string][] = [[0, "kt-katia2", "kt-selfie"], [4, "kt-katia", "kt-renato2"], [8, "kt-carro", "kt-viatura2"], [12, "kt-selfie", "kt-renato3"], [16, "kt-katia2", "kt-carro"], [20, "kt-katia", "kt-selfie"]];
const faixaVid: [number, string, number][] = [[0, "kt-noite-c", 2], [8, "kt-noite-c", 26], [12, "kt-forum-c", 23.5], [16, "kt-forum-c", 40], [20, "kt-forum-c", 82.5]];
const FotoCab: React.FC<{ src: string; x: number; t0: number }> = ({ src, x, t0 }) => {
  const t = useCurrentFrame() / 30;
  const z = 1.0 + 0.07 * Math.min(1, (t - t0) / 4);
  return <div style={{ position: "absolute", left: x, top: 480, width: 535, height: 540, overflow: "hidden", background: "#111" }}>
    <Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", transform: `scale(${z})` }} />
  </div>;
};
export const KatiaCab: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const p = [...pares].reverse().find((x) => t >= x[0])!;
  return <AbsoluteFill style={{ background: "#000" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 200, height: 270, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 36px", boxSizing: "border-box" }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 47, lineHeight: 1.16, color: "#000", textAlign: "center", textTransform: "uppercase" }}>
        🚨 Motorista de aplicativo é morta após aceitar corrida em Cáceres (MT); passageiro foi preso e confessou
      </div>
    </div>
    <FotoCab key={`a${p[0]}`} src={p[1]} x={0} t0={p[0]} />
    <FotoCab key={`b${p[0]}`} src={p[2]} x={545} t0={p[0]} />
    {faixaVid.map(([r, src, from], i) => {
      const fim = i + 1 < faixaVid.length ? faixaVid[i + 1][0] : CAB_T;
      return <Sequence key={i} from={q(r)} durationInFrames={q(fim - r)} layout="none">
        <div style={{ position: "absolute", left: 0, top: 1030, width: 1080, height: 540, overflow: "hidden" }}>
          <OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </Sequence>;
    })}
    <div style={{ position: "absolute", left: 30, top: 1584, fontFamily: SANS, fontWeight: 600, fontSize: 22, color: "rgba(255,255,255,0.55)" }}>Imagens: reprodução · VG Notícias, SBT e imprensa de MT</div>
  </AbsoluteFill>;
};
export const CAB_FRAMES = q(CAB_T);
