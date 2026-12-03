import React from "react";
import palavras from "../../public/palavras-palmas.json";
import { C, Contador, Faixa, Plano, Reel, Rotulo, Titulo, mkCtx } from "../kit";
import { Bilhete, Calendario, Chip, Flash, FotoCheia, Largo, Manchete, Pop, Provas, Retrato, Selo, Tela } from "../cenas";

// ÁLIBI · Estudante investigada por fala racista no feriado da Consciência Negra (Palmas/TO, nov/2026).
// Narração (James) intercalada com trechos reais: vídeo original, SBT e o pedido de perdão.
// Cuidado: ela é INVESTIGADA (sem decisão da Justiça); sem nome da empresa/faculdade; "ameaça também é crime".
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxPm = mkCtx({
  caso: "", audio: "palmas", words: (palavras as Ws).words, lead: 0.1, fimVozRaw: 162.5, final: "alibi", proximo: "NO PERFIL", cta: ["", ""],
  trilha: "pm-trilha-mix",
  chave: /^(perdão|palmas|tocantins|branca|preto|brancos|falava|espalha|100|perícia|tv|ética|afasta|brincadeira|crime|racismo|inafiançável|prescreve|prisão|piada|aumentar|advogado|arrependida|infernais|morte|erro|continua|coletivo|justiça|muda)/i,
  semLegenda: [],
  sfx: [
    { src: "braam", r: 0.0, vol: 0.8 }, { src: "impacto2", r: 5.5, vol: 0.5 }, { src: "whoosh", r: 7.1, vol: 0.25 }, { src: "tique", r: 9.2, vol: 0.35 },
    { src: "whoosh", r: 11.0, vol: 0.25 }, { src: "whoosh", r: 14.7, vol: 0.25 }, { src: "whoosh", r: 17.0, vol: 0.25 }, { src: "tique", r: 18.8, vol: 0.35 },
    { src: "impacto", r: 22.5, vol: 0.4 }, { src: "whoosh", r: 37.7, vol: 0.3 }, { src: "carimbo", r: 43.0, vol: 0.35 }, { src: "tique", r: 45.6, vol: 0.35 },
    { src: "whoosh", r: 46.6, vol: 0.25 }, { src: "carimbo", r: 47.8, vol: 0.35 }, { src: "whoosh", r: 50.5, vol: 0.3 },
    { src: "whoosh", r: 56.3, vol: 0.25 }, { src: "carimbo", r: 59.7, vol: 0.35 }, { src: "carimbo", r: 63.0, vol: 0.35 }, { src: "carimbo", r: 66.6, vol: 0.35 },
    { src: "whoosh", r: 68.4, vol: 0.25 }, { src: "carimbo", r: 70.6, vol: 0.4 }, { src: "whoosh", r: 71.8, vol: 0.25 }, { src: "braam", r: 76.1, vol: 0.6 },
    { src: "whoosh", r: 76.8, vol: 0.25 }, { src: "carimbo", r: 81.8, vol: 0.35 }, { src: "carimbo", r: 83.4, vol: 0.35 }, { src: "carimbo", r: 84.8, vol: 0.35 },
    { src: "tecla", r: 88.7, vol: 0.25 }, { src: "whoosh", r: 93.0, vol: 0.25 }, { src: "tique", r: 93.2, vol: 0.35 }, { src: "whoosh", r: 98.9, vol: 0.25 },
    { src: "whoosh", r: 136.4, vol: 0.25 }, { src: "carimbo", r: 140.8, vol: 0.4 }, { src: "whoosh", r: 142.9, vol: 0.25 }, { src: "whoosh", r: 147.3, vol: 0.25 },
    { src: "whoosh", r: 153.0, vol: 0.25 }, { src: "impacto2", r: 156.0, vol: 0.45 }, { src: "whoosh", r: 159.7, vol: 0.3 },
  ],
});

const CR = {
  orig: "Vídeo publicado pela estudante · Reprodução",
  perd: "Vídeo da estudante com a defesa · Reprodução",
  tv: "SBT Jornalismo · Reprodução",
  palmas: "Palmas (TO) · Reprodução · YouTube",
  pc: "Polícia Civil do Tocantins · Reprodução",
  cn: "Consciência Negra · Foto: Ministério da Cultura · CC BY 2.0",
};
const CONSEQ: [number, string][] = [[59.7, "CONSELHO DE PSICOLOGIA: FERE A ÉTICA"], [63.0, "FACULDADE: PROCESSO INTERNO"], [66.6, "EMPRESA: AFASTADA"]];
const LEI: [number, string][] = [[81.8, "INAFIANÇÁVEL"], [83.4, "NÃO PRESCREVE"], [84.8, "2 A 5 ANOS DE PRISÃO"]];
const OR = 545 / 550, PR = 450 / 564, TV = 1016 / 711;

export const Palmas: React.FC = () => (
  <Reel ctx={ctxPm}>
    {/* ═══ GANCHO: o pedido de perdão ═══ */}
    <Plano r={[-0.2, 2.8]} forte>
      <Tela src="pm-perdao-0" r0={-0.1} ar={PR} credito={CR.perd} top={380} w={680} selo="REC" />
      <Rotulo r={0.0} texto="ESTUDANTE INVESTIGADA POR RACISMO" top={250} size={42} cor={C.fita} />
    </Plano>
    <Plano r={[2.8, 5.5]}>
      <Tela src="pm-perdao-0" r0={-0.1} ar={PR} credito={CR.perd} top={180} w={900} selo="REC" />
    </Plano>
    <Plano r={[5.5, 7.1]}>
      <FotoCheia src="pm-perd45" r={[5.5, 7.1]} credito={CR.perd} pos="50% 30%" zoom={[1.2, 1.3]} a={0.6} pb={0.6} />
      <Titulo r={5.5} top={600} size={120}>PERDÃO POR QUÊ?</Titulo>
    </Plano>
    <Flash r={5.5} />
    <Plano r={[7.1, 11.0]}>
      <FotoCheia src="pm-palmas3" r={[7.1, 11.0]} credito={CR.palmas} zoom={[1.2, 1.3]} noite a={0.65} pb={0.6} />
      <Rotulo r={7.1} texto="PRA ENTENDER, A GENTE PRECISA VOLTAR" top={300} size={42} cor={C.fita} />
      <Contador r={9.2} ate={9.7} valor={10} sufixo=" DIAS" top={380} size={150} />
    </Plano>
    <Plano r={[11.0, 14.7]}>
      <Largo src="pm-cn" r={[11.0, 14.7]} credito={CR.cn} ar={1280 / 720} top={700} />
      <Calendario r={11.1} dia="20" mes="NOV" sub="FERIADO DA CONSCIÊNCIA NEGRA" top={260} />
    </Plano>
    <Plano r={[14.7, 17.0]}>
      <Largo src="pm-palmas" r={[14.7, 17.0]} credito={CR.palmas} ar={1280 / 720} top={600} />
      <Titulo r={14.7} top={290} size={120}>PALMAS</Titulo>
      <Rotulo r={15.6} texto="TOCANTINS" top={450} size={56} cor={C.fita} />
    </Plano>
    <Plano r={[17.0, 22.5]}>
      <Retrato src="pm-orig16" r={[17.0, 22.5]} credito={CR.orig} top={520} w={700} ar={OR} pos="50% 50%" />
      <Rotulo r={17.0} texto="UMA ESTUDANTE DE PSICOLOGIA" top={250} size={46} cor={C.fita} />
      <Pop r={18.8} style={{ left: 400, top: 330 }}><Chip texto="23 ANOS" fundo={C.fita} size={60} /></Pop>
      <Faixa r={19.7} texto="GRAVA UM VÍDEO E POSTA" top={440} size={56} />
    </Plano>
    <Plano r={[22.5, 23.85]}>
      <FotoCheia src="pm-orig16" r={[22.5, 23.85]} credito={CR.orig} zoom={[1.3, 1.45]} a={0.7} pb={1} />
      <Titulo r={22.5} top={600} size={104}>OLHA O QUE ELA DIZ</Titulo>
    </Plano>

    {/* ═══ O VÍDEO ORIGINAL ═══ */}
    <Plano r={[23.85, 26.5]}>
      <Tela src="pm-video-2" r0={23.85} ar={OR} credito={CR.orig} top={420} w={900} selo="20/11" />
      <Rotulo r={23.85} texto="O VÍDEO ORIGINAL" top={290} size={48} cor={C.fita} />
    </Plano>
    <Plano r={[26.5, 27.85]}>
      <Tela src="pm-video-3" r0={26.5} ar={OR} credito={CR.orig} top={420} w={900} selo="20/11" />
      <Rotulo r={23.85} texto="O VÍDEO ORIGINAL" top={290} size={48} cor={C.fita} />
    </Plano>
    <Plano r={[27.85, 31.8]}>
      <Tela src="pm-video-4" r0={27.85} ar={OR} credito={CR.orig} top={420} w={900} selo="20/11" />
      <Rotulo r={23.85} texto="O VÍDEO ORIGINAL" top={290} size={48} cor={C.fita} />
    </Plano>
    <Plano r={[31.8, 34.4]}>
      <Tela src="pm-video-4" r0={27.85} ar={OR} credito={CR.orig} top={250} w={1040} selo="20/11" />
    </Plano>
    <Plano r={[34.4, 37.7]}>
      <Tela src="pm-video-4" r0={27.85} ar={OR} credito={CR.orig} top={420} w={820} selo="20/11" />
      <Rotulo r={23.85} texto="O VÍDEO ORIGINAL" top={290} size={48} cor={C.fita} />
    </Plano>

    {/* ═══ A REPERCUSSÃO ═══ */}
    <Plano r={[37.7, 40.9]}>
      <FotoCheia src="pm-orig18" r={[37.7, 40.9]} credito={CR.orig} zoom={[1.2, 1.35]} a={0.65} pb={1} />
      <Rotulo r={37.7} texto="EM POUCAS HORAS" top={300} size={52} cor={C.fita} />
      <Titulo r={39.4} top={370} size={100}>O VÍDEO SE ESPALHA</Titulo>
    </Plano>
    <Plano r={[40.9, 46.6]}>
      <FotoCheia src="pm-palacio2" r={[40.9, 46.6]} credito={CR.palmas} zoom={[1.2, 1.3]} a={0.75} pb={0.6} />
      <Rotulo r={40.9} texto="UM COLETIVO DO MOVIMENTO NEGRO DE PALMAS" top={260} size={36} cor={C.fita} />
      <Bilhete r={43.0} linhas={["BOLETIM DE", "OCORRÊNCIA"]} top={340} vel={20} />
      <Pop r={45.5} style={{ left: 330, top: 760 }}><Chip texto="DISQUE 100" fundo={C.lacre} cor={C.osso} size={72} /></Pop>
    </Plano>
    <Plano r={[46.6, 50.5]}>
      <Retrato src="pm-pc" r={[46.6, 50.5]} credito={CR.pc} top={600} w={520} ar={560 / 720} />
      <Titulo r={46.6} top={250} size={96}>POLÍCIA CIVIL</Titulo>
      <Faixa r={47.4} texto="ABRE INVESTIGAÇÃO" top={380} size={62} />
      <Rotulo r={48.9} texto="COM PERÍCIA NO VÍDEO" top={490} size={46} />
    </Plano>
    <Plano r={[50.5, 52.3]}>
      <FotoCheia src="pm-tv" r={[50.5, 52.3]} credito={CR.tv} pos="30% 40%" zoom={[1.2, 1.3]} a={0.6} />
      <Titulo r={50.5} top={600} size={104}>E O CASO CHEGA À TV</Titulo>
    </Plano>
    <Plano r={[52.3, 56.3]}>
      <Tela src="pm-tv-6" r0={52.3} ar={TV} credito={CR.tv} top={520} w={1000} />
      <Rotulo r={52.3} texto="O CASO NA TV" top={360} size={44} cor={C.fita} />
    </Plano>

    {/* ═══ AS CONSEQUÊNCIAS ═══ */}
    <Plano r={[56.3, 61.8]}>
      <FotoCheia src="pm-orig2" r={[56.3, 61.8]} credito={CR.orig} zoom={[1.2, 1.3]} a={0.78} pb={1} />
      <Manchete r={56.4} veiculo="Metrópoles" data="nov/2026" titulo="Aluna de psicologia é investigada por fala racista sobre Consciência Negra" top={260} />
      <Provas itens={CONSEQ} top={700} />
    </Plano>
    <Plano r={[61.8, 68.4]}>
      <FotoCheia src="pm-orig16" r={[61.8, 68.4]} credito={CR.orig} zoom={[1.3, 1.4]} a={0.78} pb={1} />
      <Manchete r={56.4} veiculo="Metrópoles" data="nov/2026" titulo="Aluna de psicologia é investigada por fala racista sobre Consciência Negra" top={260} />
      <Provas itens={CONSEQ} top={700} />
    </Plano>

    {/* ═══ "ERA BRINCADEIRA" × A LEI ═══ */}
    <Plano r={[68.4, 71.8]}>
      <Retrato src="pm-orig18" r={[68.4, 71.8]} credito={CR.orig} top={560} w={640} ar={OR} pos="50% 50%" rot={-2} />
      <Rotulo r={68.4} texto="A PRIMEIRA DEFESA DELA" top={280} size={48} cor={C.fita} />
      <Selo r={70.6} texto="ERA BRINCADEIRA" y={430} rot={-5} size={92} />
    </Plano>
    <Plano r={[71.8, 76.8]}>
      <FotoCheia src="pm-palacio" r={[71.8, 76.8]} credito={CR.palmas} zoom={[1.1, 1.22]} a={0.72} pb={0.6} />
      <Titulo r={71.8} top={300} size={96}>BRINCADEIRA LIVRA DE CRIME?</Titulo>
      <Selo r={76.1} texto="NÃO" y={760} rot={-6} size={200} />
    </Plano>
    <Flash r={76.1} forte />
    <Plano r={[76.8, 81.2]}>
      <FotoCheia src="pm-palacio" r={[76.8, 81.2]} credito={CR.palmas} pos="30% 50%" zoom={[1.25, 1.35]} a={0.8} pb={1} />
      <Manchete r={76.9} veiculo="Lei federal 14.532" data="11/01/2023" titulo="Injúria racial passa a ser tipificada como crime de racismo" top={300} rot={1} />
    </Plano>
    <Plano r={[81.2, 87.6]}>
      <FotoCheia src="pm-palmas" r={[81.2, 87.6]} credito={CR.palmas} pos="70% 50%" zoom={[1.3, 1.4]} noite a={0.75} pb={0.8} />
      <Rotulo r={81.2} texto="RACISMO É CRIME" top={260} size={56} cor={C.fita} />
      <Provas itens={LEI} top={360} />
    </Plano>
    <Plano r={[87.6, 93.0]}>
      <FotoCheia src="pm-orig12" r={[87.6, 93.0]} credito={CR.orig} zoom={[1.2, 1.3]} a={0.78} pb={1} />
      <Rotulo r={87.6} texto="E TEM MAIS" top={260} size={56} cor={C.fita} />
      <Bilhete r={88.7} linhas={["SE FOR EM TOM", "DE PIADA,", "A PENA AUMENTA"]} top={360} vel={24} />
      <Pop r={91.6} style={{ left: 170, top: 860 }}><Chip texto="+1/3 ATÉ A METADE · ART. 20-A" fundo={C.lacre} cor={C.osso} size={46} /></Pop>
    </Plano>

    {/* ═══ O PEDIDO DE PERDÃO ═══ */}
    <Plano r={[93.0, 98.9]}>
      <Retrato src="pm-perd24" r={[93.0, 98.9]} credito={CR.perd} top={560} w={560} ar={PR} />
      <Contador r={93.0} ate={93.5} valor={10} sufixo=" DIAS DEPOIS" top={250} size={96} />
      <Faixa r={96.6} texto="AO LADO DO ADVOGADO" top={400} size={58} />
    </Plano>
    <Plano r={[98.9, 103.6]}>
      <Tela src="pm-perdao-8" r0={98.9} ar={PR} credito={CR.perd} top={330} w={720} selo="REC" />
      <Rotulo r={98.9} texto="O PEDIDO DE PERDÃO" top={230} size={46} cor={C.fita} />
    </Plano>
    <Plano r={[103.6, 108.4]}>
      <Tela src="pm-perdao-8" r0={98.9} ar={PR} credito={CR.perd} top={170} w={900} selo="REC" />
    </Plano>
    <Plano r={[108.4, 112.0]}>
      <Tela src="pm-perdao-8" r0={98.9} ar={PR} credito={CR.perd} top={250} w={680} selo="REC" />
      <Selo r={110.1} texto="EXTREMAMENTE ARREPENDIDA" y={1150} rot={-4} size={64} />
    </Plano>
    <Plano r={[112.0, 115.9]}>
      <Tela src="pm-perdao-9" r0={112.0} ar={PR} credito={CR.perd} top={170} w={900} selo="REC" />
    </Plano>
    <Plano r={[115.9, 122.6]}>
      <Tela src="pm-perdao-9" r0={112.0} ar={PR} credito={CR.perd} top={330} w={680} selo="REC" />
      <Rotulo r={115.9} texto="ANTES, ELA TINHA" top={230} size={46} cor={C.fita} />
      <Pop r={117.2} style={{ left: 120, top: 1180 }}><Chip texto="EMPREGO" fundo={C.lacre} cor={C.osso} size={54} /></Pop>
      <Pop r={119.1} style={{ left: 560, top: 1180 }}><Chip texto="FACULDADE" fundo={C.lacre} cor={C.osso} size={54} /></Pop>
    </Plano>
    <Plano r={[122.6, 127.3]}>
      <Tela src="pm-perdao-9" r0={112.0} ar={PR} credito={CR.perd} top={170} w={900} selo="REC" />
    </Plano>
    <Plano r={[127.3, 132.1]}>
      <Tela src="pm-perdao-10" r0={127.3} ar={PR} credito={CR.perd} top={250} w={680} selo="REC" />
      <Selo r={128.0} texto="AMEAÇADA DE MORTE" y={1150} rot={-4} size={70} />
    </Plano>
    <Plano r={[132.1, 136.4]}>
      <Tela src="pm-perdao-10" r0={127.3} ar={PR} credito={CR.perd} top={170} w={900} selo="REC" />
    </Plano>

    {/* ═══ ONDE O CASO ESTÁ ═══ */}
    <Plano r={[136.4, 142.9]}>
      <FotoCheia src="pm-perd62" r={[136.4, 142.9]} credito={CR.perd} pos="50% 30%" zoom={[1.1, 1.2]} a={0.7} pb={0.8} />
      <Rotulo r={136.4} texto="SEGUNDO A DEFESA" top={280} size={50} cor={C.fita} />
      <Titulo r={138.3} top={350} size={96}>AMEAÇAS DE MORTE</Titulo>
      <Selo r={140.7} texto="AMEAÇA TAMBÉM É CRIME" y={700} rot={-5} size={74} />
    </Plano>
    <Plano r={[142.9, 147.3]}>
      <Retrato src="pm-pc" r={[142.9, 147.3]} credito={CR.pc} top={640} w={460} ar={560 / 720} rot={2} />
      <Titulo r={142.9} top={260} size={84}>O PERDÃO NÃO ENCERRA NADA</Titulo>
      <Faixa r={145.6} texto="A INVESTIGAÇÃO CONTINUA" top={470} size={58} />
    </Plano>
    <Plano r={[147.3, 153.0]}>
      <FotoCheia src="pm-palacio2" r={[147.3, 153.0]} credito={CR.palmas} pos="40% 50%" zoom={[1.2, 1.3]} a={0.75} pb={0.6} />
      <Rotulo r={147.3} texto="O MOVIMENTO NEGRO PEDIU AO MP" top={270} size={44} cor={C.fita} />
      <Titulo r={150.0} top={340} size={80}>INDENIZAÇÃO POR DANO MORAL COLETIVO</Titulo>
    </Plano>
    <Plano r={[153.0, 156.0]}>
      <FotoCheia src="pm-orla" r={[153.0, 156.0]} credito={CR.palmas} zoom={[1.1, 1.2]} a={0.7} pb={0.5} />
      <Rotulo r={153.0} texto="ATÉ AGORA" top={300} size={54} cor={C.fita} />
      <Titulo r={153.9} top={370} size={92}>SEM DECISÃO DA JUSTIÇA</Titulo>
    </Plano>
    <Plano r={[156.0, 159.7]}>
      <FotoCheia src="pm-perd33" r={[156.0, 159.7]} credito={CR.perd} pos="50% 30%" zoom={[1.05, 1.15]} a={0.6} pb={0.5} />
      <Titulo r={156.0} top={330} size={100}>O PERDÃO MUDA ALGUMA COISA?</Titulo>
    </Plano>
    <Plano r={[159.7, 162.9]}>
      <FotoCheia src="pm-palmas3" r={[159.7, 162.9]} credito={CR.palmas} zoom={[1.15, 1.05]} a={0.7} />
      <Faixa r={159.7} texto="PRÓXIMO CASO NO PERFIL" top={600} size={58} />
      <Rotulo r={161.7} texto="SEGUE O ÁLIBI" top={720} size={60} />
    </Plano>
  </Reel>
);
