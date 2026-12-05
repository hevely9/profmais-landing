import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import palavras from "../../public/palavras-gercino.json";
import { C, Carimbo, Contador, Faixa, MONT, Plano, Reel, Rotulo, SERIF, Titulo, lin, mkCtx, q, useT } from "../kit";
import { Calendario, Circulo, Cred, Flash, FotoCheia, Provas, Retrato, Rota } from "../cenas";
import { Hora, Manchetes, Mural } from "../dossie";

// ÁLIBI · SEU GERCINO (Pedro de Toledo/SP, nov 2026). Narração + trechos reais (áudio da chamada no gancho, fala do delegado no meio).
// Fontes: Record/R7 (Balanço Geral e Cidade Alerta), CNN Brasil, A Tribuna, Metrópoles, VTV News. Vítima: nada do cativeiro, nada gráfico.
// Tempos = trilha mestre "gercino" (0–6,1 áudio real da chamada · 6,2–119,7 narração · 120–132 delegado · 132,6–184,7 narração).
type Ws = { words: { text: string; start: number; end: number }[] };

const cortes = [2.2, 4.6, 6.2, 9.6, 14.0, 16.9, 21.4, 26.0, 28.9, 32.2, 36.9, 39.6, 42.8, 47.0, 51.0, 54.0, 57.4, 60.3, 62.6, 66.4, 68.0, 71.5, 75.4, 80.0, 85.0, 88.9, 93.6, 97.4, 101.3, 106.2, 111.8, 114.1, 117.7, 120.1, 126.0, 132.4, 135.0, 138.2, 142.9, 147.6, 153.0, 157.1, 160.7, 163.7, 167.9, 174.1, 177.5, 181.0];
const carimbos = [37.9, 41.0, 56.0, 82.0, 105.0, 141.2, 149.6, 169.0, 169.9];

export const ctxGC = mkCtx({
  caso: "", audio: "gercino", words: (palavras as Ws).words, lead: 0, fimVozRaw: 184.73, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], trilha: "gc-trilha-mix",
  chave: /^(saldo|setenta|vítima|verdade|gercino|vanessa|demitiu|assédio|neto|bloqueou|capuz|armado|senhas|resgate|contas|thiago|mil|nome|conversas|morto|pressa|rastro|moisés|flagrante|confessou|mongaguá|obrigou|cemitério|presos|porta|álibi|executaram|esperaram|quarenta|cento)/i,
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.45 },
    ...cortes.map((r) => ({ src: "whoosh", r, vol: 0.22 })),
    ...carimbos.map((r) => ({ src: "carimbo", r, vol: 0.42 })),
    { src: "impacto", r: 68.6, vol: 0.45 }, { src: "impacto", r: 114.1, vol: 0.4 },
    { src: "tique", r: 60.4, vol: 0.3 }, { src: "tique", r: 60.9, vol: 0.3 }, { src: "tique", r: 61.4, vol: 0.3 }, { src: "tique", r: 61.9, vol: 0.3 },
  ],
});

const CR = "Reprodução · Record / R7";
const CR_CA = "Reprodução · Record (Cidade Alerta)";
const CR_SOC = "Reprodução · redes sociais / imprensa";

// vídeo real emoldurado sobre ele mesmo desfocado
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
// fundo de vídeo real desfocado e escuro (para mapa, calendário, relógio)
const BgVid: React.FC<{ src: string; r0: number; from?: number; a?: number }> = ({ src, r0, from = 0, a = 0.5 }) => <Sequence from={q(Math.max(0, r0))} layout="none">
  <AbsoluteFill><OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(8px) brightness(${a}) grayscale(0.4)`, transform: "scale(1.15)" }} /></AbsoluteFill>
</Sequence>;
// etiqueta de "áudio real" (pisca) no topo
const AudioReal: React.FC<{ r: number; texto: string; top?: number }> = ({ r, texto, top = 70 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r) - 0.05, o(r) + 0.25, Easing.out(Easing.back(1.6)));
  return <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 1.4), transform: `scale(${0.85 + 0.15 * k})` }}>
    <div style={{ padding: "10px 24px", background: C.lacre, color: C.osso, fontFamily: MONT, fontWeight: 800, fontSize: 36, display: "flex", alignItems: "center", gap: 14, boxShadow: "0 12px 40px rgba(0,0,0,0.8)" }}>
      <span style={{ width: 18, height: 18, borderRadius: 9, background: C.osso, opacity: Math.floor(t * 2.5) % 2 ? 1 : 0.25 }} />{texto}
    </div>
  </div>;
};
const cinzaAte = (a: number, b: number) => (t: number) => lin(t, a, b);

const AR_CALL = 1080 / 1560, AR_V = 1080 / 1500, AR_CARRO = 1080 / 1350, AR_CA = 1080 / 492, AR_G = 720 / 560;

export const Gercino: React.FC = () => (
  <Reel ctx={ctxGC}>
    {/* GANCHO: áudio real da chamada de vídeo */}
    <Plano r={[0, 2.2]} forte><Vid src="gc-call" r0={0} from={0.4} ar={AR_CALL} w={740} top={170} selo="CHAMADA DE VÍDEO" /><AudioReal r={0} texto="ÁUDIO REAL · O SEQUESTRADOR" /></Plano>
    <Plano r={[2.2, 4.6]}><Vid src="gc-call" r0={2.2} from={4.2} ar={AR_CALL} w={740} top={170} selo="CHAMADA DE VÍDEO" zoom={[1, 1.12, 2.4]} /><AudioReal r={2.2} texto="ÁUDIO REAL · O SEQUESTRADOR" /></Plano>
    <Plano r={[4.6, 6.2]}>
      <Vid src="gc-call" r0={4.6} from={6.4} ar={AR_CALL} w={740} top={170} selo="CHAMADA DE VÍDEO" />
      <AudioReal r={4.6} texto="ÁUDIO REAL" />
      <Rotulo r={4.65} texto="DO OUTRO LADO DA CHAMADA" top={1190} size={36} />
    </Plano>
    <Plano r={[6.2, 9.6]}>
      <Vid src="gc-call" r0={6.2} from={4.6} ar={AR_CALL} w={740} top={170} zoom={[1.05, 1.2, 3.4]} />
      <Faixa r={7.4} texto="O SALDO DA VÍTIMA" top={1110} size={60} />
    </Plano>
    <Plano r={[9.6, 14.0]}>
      <Vid src="gc-cctv" r0={9.6} from={8.0} ar={AR_V} w={760} top={170} selo="CÂMERA DE SEGURANÇA" />
      <Faixa r={11.0} texto="75 ANOS" top={1120} size={64} />
    </Plano>
    <Plano r={[14.0, 16.9]}>
      <Vid src="gc-cctv" r0={14.0} from={0} ar={AR_V} w={760} top={170} pb={0.5} />
      <Faixa r={14.7} texto="ISSO ACONTECEU DE VERDADE" top={1120} size={54} />
    </Plano>
    <Plano r={[16.9, 21.4]}>
      <Manchetes itens={[
        [16.95, "Videochamada mostra comerciante sequestrado no Vale do Ribeira no banco de trás de carro antes de ser morto em SP", "A TRIBUNA"],
        [18.3, "Polícia prende suspeitos de sequestrar e matar comerciante em SP", "CNN BRASIL"],
        [19.7, "Suspeito de sequestrar comerciante é morto após resistir a abordagem da PM", "METRÓPOLES"],
      ]} />
      <Rotulo r={16.95} texto="PEDRO DE TOLEDO (SP) · NOVEMBRO DE 2026" top={190} size={34} />
    </Plano>
    {/* quem era ele */}
    <Plano r={[21.4, 26.0]}>
      <Retrato src="gc-gercino" r={[21.4, 26.0]} ar={AR_G} w={860} top={200} pos="50% 30%" credito={CR_CA} />
      <Titulo r={21.5} top={900} size={74}>Gercino Batista</Titulo>
      <Faixa r={24.0} texto="40 ANOS DE MERCADINHO" top={1060} size={54} />
    </Plano>
    <Plano r={[26.0, 28.9]}>
      <Vid src="gc-cctv" r0={26.0} from={0.5} ar={AR_V} w={760} top={170} />
      <Rotulo r={26.1} texto="VALE DO RIBEIRA · SP" top={1180} size={38} />
    </Plano>
    {/* a ex-funcionária */}
    <Plano r={[28.9, 32.2]}>
      <Retrato src="gc-vanessa" r={[28.9, 32.2]} ar={720 / 696} w={760} top={220} pos="50% 40%" credito={CR_SOC} />
      <Titulo r={30.3} top={1000} size={74}>Vanessa</Titulo>
      <Rotulo r={30.4} texto="EX-FUNCIONÁRIA DO MERCADO" top={1110} size={36} />
    </Plano>
    <Plano r={[32.2, 36.9]}>
      <Retrato src="gc-gercino-vanessa" r={[32.2, 36.9]} ar={1080 / 560} w={1000} top={330} credito={CR_CA} />
      <Rotulo r={32.3} texto="SEGUNDO A REPORTAGEM DA RECORD" top={250} size={34} />
    </Plano>
    <Plano r={[36.9, 39.6]}>
      <Retrato src="gc-vanessa" r={[36.9, 39.6]} ar={720 / 696} w={760} top={220} pos="50% 40%" credito={CR_SOC} pb={cinzaAte(37, 38.5)} />
      <Carimbo r={37.9} texto="DEMITIDA" y={1000} size={96} rot={-6} />
    </Plano>
    {/* a cobrança */}
    <Plano r={[39.6, 42.8]}>
      <Retrato src="gc-gercino-vanessa" r={[39.6, 42.8]} ar={1080 / 560} w={1000} top={330} credito={CR_CA} pb={() => 0.6} />
      <Rotulo r={39.7} texto="PARA A FAMÍLIA" top={240} size={44} />
      <Carimbo r={41.0} texto="O COMEÇO" y={1000} size={96} rot={-4} />
    </Plano>
    <Plano r={[42.8, 47.0]}>
      <Retrato src="gc-gercino" r={[42.8, 47.0]} ar={AR_G} w={680} top={540} pos="50% 30%" credito={CR_CA} pb={() => 1} />
      <Rotulo r={42.85} texto="SEGUNDO A FAMÍLIA" top={200} size={38} />
      <Provas top={290} itens={[[43.0, "QUASE 1 ANO"], [45.3, "DINHEIRO TODO MÊS"]]} />
    </Plano>
    <Plano r={[47.0, 51.0]}>
      <Retrato src="gc-vanessa" r={[47.0, 51.0]} ar={720 / 696} w={700} top={220} pos="50% 40%" credito={CR_SOC} pb={() => 0.8} />
      <Faixa r={48.6} texto="AMEAÇA: ACUSAR DE ASSÉDIO" top={990} size={52} />
    </Plano>
    <Plano r={[51.0, 54.0]}>
      <Retrato src="gc-gercino" r={[51.0, 54.0]} ar={AR_G} w={820} top={220} pos="50% 30%" credito={CR_CA} />
      <Faixa r={51.6} texto="O NETO, ADVOGADO, DESCOBRE" top={950} size={50} />
    </Plano>
    <Plano r={[54.0, 57.4]}>
      <Retrato src="gc-vanessa" r={[54.0, 57.4]} ar={720 / 696} w={700} top={220} pos="50% 40%" credito={CR_SOC} pb={() => 1} />
      <Rotulo r={54.1} texto="PAGAMENTOS CORTADOS" top={140} size={40} />
      <Carimbo r={56.0} texto="BLOQUEADA" y={1040} size={92} rot={5} />
    </Plano>
    {/* o dia */}
    <Plano r={[57.4, 60.3]}>
      <BgVid src="gc-cctv" r0={57.4} from={1.2} />
      <Rotulo r={57.45} texto="DOIS MESES DEPOIS" top={240} size={44} />
      <Calendario r={58.4} dia="23" mes="NOV" sub="SEGUNDA-FEIRA" top={380} />
    </Plano>
    <Plano r={[60.3, 62.6]}>
      <BgVid src="gc-cctv" r0={60.3} from={1.0} />
      <Hora r={60.35} hora="05:20" top={520} sub="DA MANHÃ" />
    </Plano>
    <Plano r={[62.6, 66.4]}>
      <Vid src="gc-cctv" r0={62.6} from={0} ar={AR_V} w={760} top={170} selo="CÂMERA DE SEGURANÇA" />
      <Rotulo r={63.0} texto="ABRINDO O MERCADO, COMO TODO DIA" top={1180} size={36} />
    </Plano>
    <Plano r={[66.4, 68.0]}>
      <Vid src="gc-cctv" r0={66.4} from={4.6} ar={AR_V} w={760} top={170} selo="CÂMERA DE SEGURANÇA" />
      <Faixa r={66.45} texto="O CARRO" top={1100} size={64} />
    </Plano>
    <Plano r={[68.0, 71.5]} soco={false}>
      <Vid src="gc-cctv" r0={68.0} from={7.6} ar={AR_V} w={760} top={170} selo="CÂMERA DE SEGURANÇA" />
      <Flash r={68.6} />
    </Plano>
    <Plano r={[71.5, 75.4]}>
      <Vid src="gc-cctv" r0={71.5} from={11.1} ar={AR_V} w={760} top={170} selo="CÂMERA DE SEGURANÇA" zoom={[1, 1.15, 3.9]} />
      <Faixa r={73.2} texto="OUTRO SEQUESTRADOR, ARMADO" top={1100} size={50} />
    </Plano>
    {/* as senhas */}
    <Plano r={[75.4, 80.0]}>
      <Vid src="gc-cctv" r0={75.4} from={12.5} ar={AR_V} w={760} top={170} pb={0.6} />
      <Rotulo r={75.5} texto="DO CELULAR DELE, PARA A FAMÍLIA" top={1120} size={36} />
    </Plano>
    <Plano r={[80.0, 85.0]}>
      <BgVid src="gc-carro" r0={80.0} from={0} />
      <Provas top={420} itens={[[80.1, "SENHAS DO BANCO"]]} />
      <Carimbo r={82.0} texto="SEM RESGATE" y={720} size={92} rot={-5} />
      <Faixa r={83.5} texto="QUERIAM AS CONTAS" top={980} size={60} />
    </Plano>
    {/* a chamada */}
    <Plano r={[85.0, 88.9]}>
      <Vid src="gc-call" r0={85.0} from={0.4} ar={AR_CALL} w={740} top={170} selo="CHAMADA DE VÍDEO" />
      <Rotulo r={85.1} texto="NO MEIO DA ESTRADA" top={1180} size={40} />
    </Plano>
    <Plano r={[88.9, 93.6]}>
      <Retrato src="gc-thiago" r={[88.9, 93.6]} ar={720 / 840} w={600} top={190} pos="50% 30%" credito={CR_SOC} />
      <Titulo r={90.2} top={1000} size={74}>Thiago</Titulo>
      <Rotulo r={91.0} texto="EX-MARIDO DE VANESSA · SEGUNDO A POLÍCIA" top={1110} size={32} />
    </Plano>
    <Plano r={[93.6, 97.4]}>
      <Vid src="gc-call" r0={93.6} from={4.4} ar={AR_CALL} w={740} top={170} zoom={[1.05, 1.25, 3.8]} />
      <Contador r={94.3} ate={96.6} valor={100} prefixo="+ R$ " sufixo=" MIL" top={1060} size={110} cor={C.verm} />
    </Plano>
    <Plano r={[97.4, 101.3]}>
      <Retrato src="gc-whats2" r={[97.4, 101.3]} ar={720 / 1060} w={640} top={150} pos="50% 0%" credito={CR_SOC} />
      <Rotulo r={97.5} texto="MENSAGENS QUE A POLÍCIA ATRIBUI A VANESSA" top={1120} size={30} />
    </Plano>
    <Plano r={[101.3, 106.2]} soco={false}>
      <Retrato src="gc-whats2" r={[101.3, 106.2]} ar={720 / 1060} w={760} top={120} pos="50% 0%" credito={CR_SOC} zoom={0} />
      <Circulo r={101.5} cx={487} cy={194} rx={360} ry={66} />
      <Circulo r={104.0} cx={487} cy={328} rx={360} ry={66} />
      <Carimbo r={105.0} texto="APAGADAS" y={1000} size={88} rot={-5} />
    </Plano>
    {/* a viagem e a morte */}
    <Plano r={[106.2, 111.8]}>
      <BgVid src="gc-carro" r0={106.2} from={0} />
      <Rota r={106.6} chega={110.2} de={{ x: 300, y: 860, nome: "PEDRO DE TOLEDO", sub: "Vale do Ribeira", lx: 90 }} ate={{ x: 760, y: 400, nome: "FRANCISCO MORATO", sub: "Grande SP", lx: 470, ly: 230 }} />
      <Contador r={107.0} ate={109.8} valor={170} sufixo=" KM" top={1100} size={110} />
    </Plano>
    <Plano r={[111.8, 114.1]}>
      <Vid src="gc-carro" r0={111.8} from={1.0} ar={AR_CARRO} w={760} top={200} />
      <Rotulo r={111.9} texto="TRANSFERÊNCIAS PELO CELULAR DELE" top={1170} size={34} />
    </Plano>
    <Plano r={[114.1, 117.7]} soco={false}>
      <Retrato src="gc-gercino" r={[114.1, 117.7]} ar={AR_G} w={860} top={200} pos="50% 30%" credito={CR_CA} pb={() => 1} />
      <Flash r={114.1} forte />
      <Faixa r={115.6} texto="MORTO NO MESMO DIA" top={950} size={62} />
    </Plano>
    <Plano r={[117.7, 120.1]}>
      <Vid src="gc-deleg" r0={117.7} from={0.5} ar={AR_V} w={760} top={170} />
      <Rotulo r={117.75} texto="DELEGADO DO CASO" top={1180} size={40} />
    </Plano>
    {/* fala real do delegado */}
    <Plano r={[120.1, 126.0]}>
      <Vid src="gc-deleg-ca" r0={120.1} from={0.15} ar={AR_CA} w={1040} top={480} credito={CR_CA} />
      <AudioReal r={120.1} texto="ÁUDIO REAL · DELEGADO" top={300} />
    </Plano>
    <Plano r={[126.0, 132.4]}>
      <Vid src="gc-deleg-ca" r0={126.0} from={6.05} ar={AR_CA} w={1040} top={480} credito={CR_CA} zoom={[1.05, 1.18, 6.4]} />
      <AudioReal r={126.0} texto="ÁUDIO REAL · DELEGADO" top={300} />
      <Faixa r={128.4} texto="NEM ESPERARAM O DINHEIRO" top={1060} size={52} />
    </Plano>
    {/* a investigação */}
    <Plano r={[132.4, 135.0]}>
      <Vid src="gc-carro" r0={132.4} from={0} ar={AR_CARRO} w={760} top={200} selo="O CARRO" />
      <Faixa r={133.4} texto="O RASTRO" top={1060} size={64} />
    </Plano>
    <Plano r={[135.0, 138.2]}>
      <Vid src="gc-policia" r0={135.0} from={0} ar={AR_V} w={760} top={170} />
      <Rotulo r={135.1} texto="O CARRO É ENCONTRADO" top={1180} size={40} />
    </Plano>
    <Plano r={[138.2, 140.6]}>
      <Vid src="gc-policia" r0={138.2} from={1.6} ar={AR_V} w={760} top={170} />
      <Rotulo r={138.4} texto="MOISÉS · IRMÃO DE THIAGO" top={1180} size={40} />
    </Plano>
    <Plano r={[140.6, 142.9]}>
      <Vid src="gc-carro" r0={140.6} from={0.3} ar={AR_CARRO} w={760} top={200} pb={0.7} />
      <Carimbo r={141.2} texto="PRESO" y={1000} size={96} rot={-6} />
    </Plano>
    <Plano r={[142.9, 147.6]}>
      <Retrato src="gc-suspeitos" r={[142.9, 147.6]} ar={1080 / 530} w={1000} top={360} credito={CR_CA} />
      <Rotulo r={143.0} texto="OS SUSPEITOS" top={260} size={40} />
      <Faixa r={144.6} texto="CONFESSOU, DIZ A POLÍCIA" top={950} size={52} />
    </Plano>
    <Plano r={[147.6, 153.0]}>
      <Retrato src="gc-vanessa2" r={[147.6, 153.0]} ar={284 / 470} w={520} top={170} pos="50% 30%" credito={CR_CA} pb={cinzaAte(148, 150)} />
      <Rotulo r={148.6} texto="MONGAGUÁ · DENÚNCIA ANÔNIMA" top={90} size={36} />
      <Carimbo r={149.6} texto="PRESA" y={1090} size={92} rot={5} />
    </Plano>
    <Plano r={[153.0, 157.1]}>
      <Retrato src="gc-vanessa" r={[153.0, 157.1]} ar={720 / 696} w={700} top={220} pos="50% 40%" credito={CR_SOC} pb={() => 0.85} />
      <Faixa r={154.4} texto="“FUI OBRIGADA”, DIZ ELA" top={990} size={54} />
    </Plano>
    <Plano r={[157.1, 160.7]}>
      <Retrato src="gc-thiago" r={[157.1, 160.7]} ar={720 / 840} w={600} top={190} pos="50% 30%" credito={CR_SOC} pb={() => 0.8} />
      <Rotulo r={157.2} texto="RECÉM-SAÍDO DA CADEIA" top={1060} size={40} />
    </Plano>
    <Plano r={[160.7, 163.7]}>
      <BgVid src="gc-call" r0={160.7} from={0.4} />
      <Calendario r={160.75} dia="24" mes="NOV" sub="SE ESCONDE NUM CEMITÉRIO" top={330} />
    </Plano>
    <Plano r={[163.7, 167.9]}>
      <Retrato src="gc-thiago" r={[163.7, 167.9]} ar={720 / 840} w={600} top={190} pos="50% 30%" credito={CR_SOC} pb={() => 1} />
      <Faixa r={164.0} texto="REAGIU, SEGUNDO A PM" top={1020} size={52} />
      <Rotulo r={166.3} texto="FOI MORTO NA ABORDAGEM" top={1130} size={38} />
    </Plano>
    {/* hoje */}
    <Plano r={[167.9, 174.1]} soco={false}>
      <Mural camera={[[167.9, 1.0, 0, 0], [174.1, 1.05, 0, 10]]}
        itens={[
          { id: "g", r: 167.95, x: 390, y: 640, w: 300, h: 340, img: "gc-gercino", titulo: "SEU GERCINO", sub: "75 anos", cinza: false },
          { id: "m", r: 168.4, x: 40, y: 230, w: 340, titulo: "MOISÉS", sub: "preso", rot: -3 },
          { id: "v", r: 169.2, x: 700, y: 230, w: 340, titulo: "VANESSA", sub: "presa", rot: 3 },
          { id: "t", r: 169.9, x: 40, y: 450, w: 340, titulo: "THIAGO", sub: "morto pela PM", rot: 2 },
          { id: "x", r: 171.0, x: 700, y: 450, w: 340, titulo: "MAIS ALGUÉM?", sub: "polícia investiga", rot: -2 },
        ]}
        fios={[{ a: "m", b: "g", r: 168.6 }, { a: "v", b: "g", r: 169.4 }, { a: "t", b: "g", r: 170.1 }, { a: "x", b: "g", r: 171.3 }]} />
    </Plano>
    {/* fecho */}
    <Plano r={[174.1, 177.5]}>
      <Retrato src="gc-gercino" r={[174.1, 177.5]} ar={AR_G} w={860} top={200} pos="50% 30%" credito={CR_CA} />
      <Rotulo r={174.2} texto="O SEU GERCINO DO MERCADINHO" top={1000} size={40} />
    </Plano>
    <Plano r={[177.5, 181.0]}>
      <Vid src="gc-cctv" r0={177.5} from={0} ar={AR_V} w={760} top={170} pb={1} />
      <Faixa r={178.5} texto="A MESMA PORTA" top={1100} size={60} />
    </Plano>
    <Plano r={[181.0, 185.1]}>
      <Retrato src="gc-gercino" r={[181.0, 185.1]} ar={AR_G} w={860} top={200} pos="50% 30%" credito={CR_CA} pb={cinzaAte(181.5, 184)} />
      <Rotulo r={181.1} texto="GERCINO BATISTA · 75 ANOS" top={1000} size={40} />
    </Plano>
  </Reel>
);

// ── CAPA ──
export const CapaGC: React.FC = () => (
  <AbsoluteFill style={{ background: C.preto }}>
    <Img src={staticFile("img/gc-capa-call.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.3) grayscale(0.5)", transform: "scale(1.2)" }} />
    <div style={{ position: "absolute", left: 60, right: 60, top: 250, textAlign: "center", fontFamily: MONT, fontWeight: 800, fontSize: 100, lineHeight: 1.02, color: C.osso, textShadow: "0 6px 28px rgba(0,0,0,0.95)" }}>
      LIGARAM PRA MOSTRAR O <span style={{ color: C.verm }}>SALDO</span>
    </div>
    <div style={{ position: "absolute", left: 60, top: 590, width: 660, height: 860, border: "10px solid #D9D2C0", boxSizing: "border-box", overflow: "hidden", boxShadow: "0 30px 90px rgba(0,0,0,0.9)" }}>
      <Img src={staticFile("img/gc-capa-call.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% 75%", filter: "contrast(1.08) saturate(0.9)" }} />
      <div style={{ position: "absolute", left: 18, top: 18, padding: "6px 14px", background: C.lacre, color: C.osso, fontFamily: MONT, fontWeight: 800, fontSize: 30 }}>● CHAMADA DE VÍDEO REAL</div>
    </div>
    <div style={{ position: "absolute", left: 640, top: 1080, width: 360, background: "#ECE7DC", padding: "12px 12px 0", transform: "rotate(5deg)", boxShadow: "0 24px 60px rgba(0,0,0,0.85)" }}>
      <Img src={staticFile("img/gc-gercino.jpg")} style={{ width: "100%", height: 300, objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />
      <div style={{ padding: "10px 0 14px", textAlign: "center", fontFamily: MONT, fontWeight: 800, fontSize: 32, color: C.tinta }}>SEU GERCINO, 75</div>
    </div>
    <div style={{ position: "absolute", left: 60, right: 460, top: 1500, fontFamily: MONT, fontWeight: 800, fontSize: 46, lineHeight: 1.15, color: C.osso, textShadow: "0 4px 18px #000" }}>
      Ele estava no banco de trás
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1700, textAlign: "center", fontFamily: SERIF, fontWeight: 900, fontSize: 42, letterSpacing: "0.12em", color: C.osso }}>ÁLIBI</div>
  </AbsoluteFill>
);
