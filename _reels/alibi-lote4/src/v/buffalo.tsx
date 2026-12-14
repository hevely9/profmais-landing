import React from "react";
import palavras from "../../public/palavras-buffalo.json";
import { C, Contador, Faixa, Plano, Reel, Rotulo, Titulo, mkCtx } from "../kit";
import { Bilhete, Calendario, Chip, Flash, FotoCheia, Largo, Mosaico, Pop, Provas, Retrato, Selo, Tremor } from "../cenas";

// ÁLIBI · Buffalo Bill (O Silêncio dos Inocentes) = Ed Gein + Ted Bundy + Gary Heidnik. Narração 199,6 s.
// Sensibilidade: nenhuma foto de vítima; nada de imagens de restos/objetos do Gein; crítica de representação trans citada com cuidado.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxBb = mkCtx({
  caso: "", audio: "buffalo", words: (palavras as Ws).words, lead: 0.1, fimVozRaw: 199.62, final: "alibi", proximo: "NO PERFIL", cta: ["", ""],
  trilha: "bb-trilha-mix",
  chave: /^(assustadores|cinema|criminosos|verdade|silêncio|inocentes|oscars|terror|poço|pele|buffalo|três|existiram|gein|plainfield|wisconsin|desaparece|fiscal|morta|túmulos|humana|insano|psicose|bundy|sete|truque|tipoia|muletas|atacava|sofá|van|duas|trinta|elétrica|heidnik|seis|porão|fugiu|pensilvânia|harris|fbi|killers|trans|clarice|chance)/i,
  semLegenda: [[-1, 3.8]],
  sfx: [
    { src: "braam", r: 0.0, vol: 1.0 }, { src: "whoosh", r: 3.8, vol: 0.3 }, { src: "impacto2", r: 4.8, vol: 0.5 }, { src: "carimbo", r: 7.0, vol: 0.45 },
    { src: "whoosh", r: 8.2, vol: 0.3 }, { src: "tique", r: 10.3, vol: 0.4 }, { src: "whoosh", r: 12.2, vol: 0.3 }, { src: "impacto", r: 13.0, vol: 0.45 },
    { src: "whoosh", r: 16.3, vol: 0.25 }, { src: "carimbo", r: 18.8, vol: 0.45 }, { src: "whoosh", r: 20.0, vol: 0.25 }, { src: "whoosh", r: 24.1, vol: 0.25 },
    { src: "subida", r: 26.5, vol: 0.3 }, { src: "whoosh", r: 28.6, vol: 0.3 }, { src: "braam", r: 30.3, vol: 0.9 }, { src: "sub", r: 30.3, vol: 0.6 },
    { src: "whoosh", r: 31.8, vol: 0.3 }, { src: "impacto2", r: 34.2, vol: 0.6 }, { src: "carimbo", r: 36.0, vol: 0.5 },
    // Gein
    { src: "impacto", r: 37.5, vol: 0.5 }, { src: "whoosh", r: 39.5, vol: 0.25 }, { src: "tique", r: 43.1, vol: 0.4 }, { src: "whoosh", r: 46.0, vol: 0.25 },
    { src: "carimbo", r: 48.1, vol: 0.45 }, { src: "tecla", r: 49.7, vol: 0.3 }, { src: "whoosh", r: 55.4, vol: 0.25 }, { src: "impacto2", r: 58.7, vol: 0.6 },
    { src: "whoosh", r: 59.6, vol: 0.25 }, { src: "coracao", r: 62.5, vol: 0.5 }, { src: "whoosh", r: 67.3, vol: 0.25 }, { src: "carimbo", r: 68.6, vol: 0.4 },
    { src: "carimbo", r: 69.8, vol: 0.45 }, { src: "whoosh", r: 71.7, vol: 0.25 }, { src: "impacto", r: 75.0, vol: 0.5 }, { src: "whoosh", r: 76.1, vol: 0.25 },
    { src: "whoosh", r: 79.9, vol: 0.25 }, { src: "carimbo", r: 80.7, vol: 0.45 }, { src: "whoosh", r: 84.3, vol: 0.25 }, { src: "tique", r: 86.4, vol: 0.4 },
    { src: "tique", r: 87.6, vol: 0.4 },
    // Bundy
    { src: "impacto", r: 89.7, vol: 0.5 }, { src: "whoosh", r: 91.7, vol: 0.25 }, { src: "carimbo", r: 91.8, vol: 0.35 }, { src: "carimbo", r: 92.8, vol: 0.35 },
    { src: "carimbo", r: 93.7, vol: 0.35 }, { src: "whoosh", r: 95.2, vol: 0.25 }, { src: "tique", r: 97.9, vol: 0.4 }, { src: "whoosh", r: 98.8, vol: 0.25 },
    { src: "carimbo", r: 101.6, vol: 0.4 }, { src: "carimbo", r: 103.1, vol: 0.4 }, { src: "carimbo", r: 103.9, vol: 0.4 }, { src: "carimbo", r: 105.2, vol: 0.4 },
    { src: "whoosh", r: 108.1, vol: 0.25 }, { src: "braam", r: 110.0, vol: 0.8 }, { src: "sub", r: 110.0, vol: 0.6 }, { src: "whoosh", r: 110.6, vol: 0.3 },
    { src: "whoosh", r: 114.4, vol: 0.25 }, { src: "carimbo", r: 114.6, vol: 0.4 }, { src: "carimbo", r: 116.0, vol: 0.4 }, { src: "carimbo", r: 117.3, vol: 0.4 },
    { src: "whoosh", r: 120.0, vol: 0.25 }, { src: "tique", r: 121.3, vol: 0.4 }, { src: "whoosh", r: 122.5, vol: 0.25 }, { src: "tique", r: 124.0, vol: 0.4 },
    { src: "whoosh", r: 125.8, vol: 0.25 }, { src: "tique", r: 126.4, vol: 0.4 }, { src: "whoosh", r: 128.6, vol: 0.25 }, { src: "impacto2", r: 130.1, vol: 0.7 },
    // Heidnik
    { src: "impacto", r: 132.4, vol: 0.5 }, { src: "whoosh", r: 134.8, vol: 0.25 }, { src: "whoosh", r: 140.1, vol: 0.25 }, { src: "tique", r: 141.0, vol: 0.4 },
    { src: "carimbo", r: 146.2, vol: 0.5 }, { src: "whoosh", r: 147.8, vol: 0.25 }, { src: "subida", r: 149.5, vol: 0.3 }, { src: "impacto", r: 151.5, vol: 0.45 },
    { src: "whoosh", r: 153.4, vol: 0.25 }, { src: "whoosh", r: 155.6, vol: 0.25 }, { src: "carimbo", r: 157.6, vol: 0.5 },
    // fecho
    { src: "whoosh", r: 161.9, vol: 0.3 }, { src: "impacto2", r: 164.7, vol: 0.5 }, { src: "whoosh", r: 166.2, vol: 0.25 }, { src: "whoosh", r: 171.6, vol: 0.25 },
    { src: "whoosh", r: 175.5, vol: 0.25 }, { src: "whoosh", r: 182.1, vol: 0.25 }, { src: "tecla", r: 183.4, vol: 0.3 }, { src: "whoosh", r: 186.7, vol: 0.25 },
    { src: "whoosh", r: 190.5, vol: 0.3 }, { src: "braam", r: 194.8, vol: 0.7 }, { src: "whoosh", r: 196.8, vol: 0.3 },
  ],
});

const CR = {
  filme: "O Silêncio dos Inocentes (1991) · Orion/MGM · Reprodução",
  oscar: "Oscar 1992 · Reprodução · ABC/AMPAS",
  gein: "Ed Gein · Reprodução · arquivo",
  plain: "Plainfield (WI) · Reprodução · YouTube",
  policia: "Polícia · Reprodução · YouTube",
  livro: "Arquivo do caso Gein · Reprodução · YouTube",
  bundy: "Ted Bundy · Reprodução · arquivo de TV",
  bundyF: "Ted Bundy, Flórida · Reprodução · arquivo",
  heid: "Gary Heidnik · Reprodução · arquivo",
  heidC: "Casa de Heidnik, Filadélfia · Reprodução · arquivo",
  harris: "Thomas Harris · Reprodução · YouTube",
};

const GEIN: [number, string][] = [[68.6, "OBJETOS"], [69.8, "ROUPAS DE PELE HUMANA"]];
const PERFIL: [number, string][] = [[91.8, "BONITO"], [92.8, "EDUCADO"], [93.7, "ESTUDANTE DE DIREITO"]];
const TRUQUE: [number, string][] = [[101.6, "BRAÇO NA TIPOIA"], [103.1, "OU DE MULETAS"], [103.9, "CARREGANDO LIVROS"], [105.2, "PEDIA AJUDA ATÉ O CARRO"]];
const FILME: [number, string][] = [[114.6, "BRAÇO ENGESSADO"], [116.0, "SOFÁ PESADO"], [117.3, "AJUDA PRA LEVAR ATÉ A VAN"]];
const TRES = ["bb-gein", "bb-bundy", "bb-heidnik"];

export const Buffalo: React.FC = () => (
  <Reel ctx={ctxBb}>
    {/* ═══ GANCHO ═══ */}
    <Plano r={[-0.2, 3.8]} forte>
      <Tremor r={0.2}><FotoCheia src="bb-bill2" r={[-0.2, 3.8]} credito={CR.filme} pos="50% 35%" zoom={[1.15, 1.3]} a={0.45} /></Tremor>
      <Rotulo r={0.0} texto="UM DOS SERIAL KILLERS" top={290} size={52} cor={C.fita} />
      <Titulo r={1.8} top={370} size={92}>MAIS ASSUSTADORES DO CINEMA</Titulo>
    </Plano>
    <Plano r={[3.8, 8.2]}>
      <FotoCheia src="bb-cartaz" r={[3.8, 8.2]} credito={CR.filme} zoom={[1.3, 1.4]} a={0.8} pb={1} />
      <Mosaico r={4.8} fotos={TRES} />
      <Rotulo r={3.8} texto="FOI MONTADO COM PEDAÇOS DE" top={190} size={44} cor={C.fita} />
      <Titulo r={5.6} top={620} size={96}>CRIMINOSOS</Titulo>
      <Selo r={7.0} texto="DE VERDADE" y={900} rot={-6} size={110} />
    </Plano>
    <Flash r={3.8} />
    <Plano r={[8.2, 12.2]}>
      <FotoCheia src="bb-cartaz" r={[8.2, 12.2]} credito={CR.filme} pos="50% 50%" zoom={[1.0, 1.12]} a={0.2} />
      <Rotulo r={8.3} texto="O SILÊNCIO DOS INOCENTES" top={260} size={54} cor={C.fita} />
      <Pop r={10.3} style={{ left: 400, top: 340 }}><Chip texto="1991" fundo={C.fita} size={80} /></Pop>
    </Plano>
    <Plano r={[12.2, 16.3]}>
      <Largo src="bb-oscar" r={[12.2, 16.3]} credito={CR.oscar} ar={1280 / 720} top={620} />
      <Rotulo r={12.3} texto="GANHOU OS" top={230} size={50} cor={C.fita} />
      <Contador r={13.0} ate={13.4} valor={5} sufixo=" OSCARS" top={290} size={120} />
      <Faixa r={15.2} texto="INCLUINDO MELHOR FILME" top={460} size={58} />
    </Plano>
    <Plano r={[16.3, 20.0]}>
      <FotoCheia src="bb-jodie-oscar" r={[16.3, 20.0]} credito={CR.oscar} pos="50% 35%" zoom={[1.05, 1.18]} a={0.45} />
      <Rotulo r={16.4} texto="ATÉ HOJE, É O" top={280} size={50} cor={C.fita} />
      <Titulo r={17.5} top={350} size={88}>ÚNICO FILME DE TERROR</Titulo>
      <Selo r={18.8} texto="QUE CONSEGUIU ISSO" y={1050} rot={-5} size={76} />
    </Plano>

    {/* ═══ O FILME ═══ */}
    <Plano r={[20.0, 24.1]}>
      <FotoCheia src="bb-clarice" r={[20.0, 24.1]} credito={CR.filme} pos="50% 35%" zoom={[1.05, 1.18]} a={0.4} />
      <Rotulo r={20.0} texto="NO FILME, O FBI CAÇA" top={280} size={50} cor={C.fita} />
      <Titulo r={22.1} top={350} size={96}>UM ASSASSINO</Titulo>
      <Faixa r={22.8} texto="QUE SEQUESTRA MULHERES" top={560} size={60} />
    </Plano>
    <Plano r={[24.1, 28.6]}>
      <FotoCheia src="bb-clarice2" r={[24.1, 28.6]} credito={CR.filme} pos="50% 35%" zoom={[1.2, 1.3]} a={0.55} pb={0.5} />
      <Rotulo r={24.2} texto="MANTÉM ELAS PRESAS" top={280} size={50} cor={C.fita} />
      <Titulo r={25.3} top={350} size={110}>NUM POÇO</Titulo>
      <Faixa r={26.3} texto="E QUER USAR A PELE DELAS" top={540} size={56} />
    </Plano>
    <Plano r={[28.6, 31.8]}>
      <FotoCheia src="bb-bill" r={[28.6, 31.8]} credito={CR.filme} pos="50% 35%" zoom={[1.1, 1.22]} a={0.35} />
      <Rotulo r={28.7} texto="O APELIDO DELE" top={290} size={52} cor={C.fita} />
      <Titulo r={30.3} top={360} size={124}>BUFFALO BILL</Titulo>
    </Plano>
    <Flash r={30.3} forte />
    <Plano r={[31.8, 34.2]}>
      <FotoCheia src="bb-bill3" r={[31.8, 34.2]} credito={CR.filme} pos="50% 35%" zoom={[1.2, 1.3]} a={0.6} pb={0.6} />
      <Rotulo r={31.8} texto="MAS O BUFFALO BILL" top={290} size={50} cor={C.fita} />
      <Titulo r={32.7} top={360} size={96}>NÃO É UM HOMEM SÓ</Titulo>
    </Plano>
    <Plano r={[34.2, 37.4]}>
      <FotoCheia src="bb-bill3" r={[34.2, 37.4]} credito={CR.filme} pos="50% 35%" zoom={[1.3, 1.4]} a={0.8} pb={1} />
      <Titulo r={34.2} top={170} size={110}>SÃO TRÊS</Titulo>
      <Mosaico r={34.4} fotos={TRES} />
      <Selo r={36.0} texto="E TODOS EXISTIRAM" y={720} rot={-5} size={80} />
    </Plano>

    {/* ═══ 1. ED GEIN ═══ */}
    <Plano r={[37.4, 39.5]}>
      <Retrato src="bb-gein" r={[37.4, 39.5]} credito={CR.gein} top={480} w={640} ar={760 / 720} pos="50% 40%" pb={() => 1} zoom={0.1} />
      <Rotulo r={37.5} texto="O PRIMEIRO" top={250} size={52} cor={C.fita} />
      <Faixa r={38.4} texto="ED GEIN" top={330} size={100} />
    </Plano>
    <Flash r={37.5} />
    <Plano r={[39.5, 43.0]}>
      <Retrato src="bb-estrada" r={[39.5, 43.0]} credito={CR.plain} ar={520 / 720} top={540} w={540} />
      <Titulo r={39.6} top={260} size={104}>PLAINFIELD</Titulo>
      <Rotulo r={40.8} texto="CIDADEZINHA RURAL DO WISCONSIN" top={420} size={44} cor={C.fita} />
    </Plano>
    <Plano r={[43.0, 46.0]}>
      <FotoCheia src="bb-livro-gein" r={[43.0, 46.0]} credito={CR.livro} pos="40% 50%" zoom={[1.2, 1.3]} a={0.7} />
      <Calendario r={43.1} dia="16" mes="NOV" sub="1957" top={280} />
    </Plano>
    <Plano r={[46.0, 49.5]}>
      <FotoCheia src="bb-policia" r={[46.0, 49.5]} credito={CR.policia} pos="50% 50%" zoom={[1.2, 1.3]} noite a={0.75} pb={1} />
      <Rotulo r={46.1} texto="A DONA DA LOJA DE FERRAGENS" top={290} size={46} cor={C.fita} />
      <Selo r={48.1} texto="DESAPARECE" y={520} rot={-6} size={120} />
    </Plano>
    <Plano r={[49.5, 55.4]}>
      <FotoCheia src="bb-gein2" r={[49.5, 55.4]} credito={CR.gein} pos="50% 40%" zoom={[1.05, 1.18]} a={0.65} pb={1} />
      <Rotulo r={49.6} texto="A ÚLTIMA NOTA FISCAL DO DIA" top={280} size={46} cor={C.fita} />
      <Bilhete r={50.8} linhas={["EM NOME DE:", "ED GEIN"]} top={380} vel={18} />
      <Rotulo r={52.9} texto="FAZENDEIRO SOLITÁRIO, MORAVA SOZINHO" top={900} size={40} />
    </Plano>
    <Plano r={[55.4, 59.6]}>
      <Largo src="bb-policia" r={[55.4, 59.6]} credito={CR.policia} ar={900 / 720} top={560} />
      <Rotulo r={55.5} texto="A POLÍCIA VAI ATÉ A FAZENDA" top={260} size={46} cor={C.fita} />
      <Titulo r={57.5} top={330} size={96}>E ENCONTRA</Titulo>
      <Selo r={58.7} texto="A MULHER MORTA" y={1100} rot={-5} size={84} />
    </Plano>
    <Flash r={58.7} />
    <Plano r={[59.6, 62.4]}>
      <FotoCheia src="bb-gein" r={[59.6, 62.4]} credito={CR.gein} pos="50% 40%" zoom={[1.1, 1.2]} a={0.6} pb={1} />
      <Rotulo r={59.6} texto="MAS FOI O RESTO" top={290} size={52} cor={C.fita} />
      <Titulo r={60.7} top={360} size={90}>QUE CHOCOU OS EUA</Titulo>
    </Plano>
    <Plano r={[62.4, 67.3]}>
      <Retrato src="bb-cemiterio" r={[62.4, 67.3]} credito={CR.plain} ar={420 / 600} top={620} w={460} pb={() => 0.7} rot={2} />
      <Rotulo r={62.5} texto="DURANTE ANOS, ELE TIROU" top={240} size={48} cor={C.fita} />
      <Titulo r={64.6} top={310} size={86}>CORPOS DE TÚMULOS</Titulo>
      <Rotulo r={65.9} texto="DO CEMITÉRIO LOCAL" top={530} size={46} />
    </Plano>
    <Plano r={[67.3, 71.7]}>
      <FotoCheia src="bb-livro-gein" r={[67.3, 71.7]} credito={CR.livro} pos="75% 50%" zoom={[1.2, 1.3]} a={0.85} pb={1} />
      <Rotulo r={67.4} texto="E COM ELES, FAZIA" top={280} size={52} cor={C.fita} />
      <Provas itens={GEIN} top={370} />
    </Plano>
    <Plano r={[71.7, 76.1]}>
      <FotoCheia src="bb-bill2" r={[71.7, 76.1]} credito={CR.filme} pos="50% 35%" zoom={[1.1, 1.22]} a={0.5} />
      <Rotulo r={71.8} texto="A IDEIA DE UM HOMEM QUE QUERIA" top={270} size={42} cor={C.fita} />
      <Titulo r={73.2} top={340} size={80}>VESTIR A PELE DE OUTRA PESSOA</Titulo>
      <Selo r={75.0} texto="VEIO DAÍ" y={1050} rot={-6} size={110} />
    </Plano>
    <Plano r={[76.1, 79.9]}>
      <Retrato src="bb-gein2" r={[76.1, 79.9]} credito={CR.gein} top={560} w={520} ar={560 / 720} pos="50% 40%" pb={() => 1} rot={-2} />
      <Rotulo r={76.2} texto="ELE CONFESSOU TAMBÉM" top={250} size={50} cor={C.fita} />
      <Faixa r={77.4} texto="A MORTE DA DONA DE UM BAR" top={330} size={56} />
    </Plano>
    <Plano r={[79.9, 84.3]}>
      <FotoCheia src="bb-gein" r={[79.9, 84.3]} credito={CR.gein} pos="50% 40%" zoom={[1.2, 1.3]} a={0.6} pb={1} />
      <Rotulo r={80.0} texto="FOI CONSIDERADO" top={280} size={52} cor={C.fita} />
      <Selo r={80.7} texto="INSANO" y={470} rot={-6} size={140} />
      <Rotulo r={81.7} texto="E VIVEU O RESTO DA VIDA EM HOSPITAIS PSIQUIÁTRICOS" top={640} size={38} />
    </Plano>
    <Plano r={[84.3, 89.6]}>
      <FotoCheia src="bb-gein2" r={[84.3, 89.6]} credito={CR.gein} pos="50% 40%" zoom={[1.3, 1.4]} a={0.75} pb={1} />
      <Rotulo r={84.4} texto="O CASO TAMBÉM INSPIROU" top={280} size={50} cor={C.fita} />
      <Pop r={86.4} style={{ left: 300, top: 400 }}><Chip texto="PSICOSE" fundo={C.lacre} cor={C.osso} size={80} /></Pop>
      <Pop r={87.5} style={{ left: 90, top: 560 }}><Chip texto="O MASSACRE DA SERRA ELÉTRICA" size={50} /></Pop>
    </Plano>

    {/* ═══ 2. TED BUNDY ═══ */}
    <Plano r={[89.6, 91.7]}>
      <FotoCheia src="bb-bundy" r={[89.6, 91.7]} credito={CR.bundy} pos="45% 40%" zoom={[1.05, 1.15]} a={0.4} />
      <Rotulo r={89.7} texto="O SEGUNDO" top={290} size={52} cor={C.fita} />
      <Faixa r={90.8} texto="TED BUNDY" top={370} size={100} />
    </Plano>
    <Flash r={89.7} />
    <Plano r={[91.7, 95.2]}>
      <FotoCheia src="bb-bundy2" r={[91.7, 95.2]} credito={CR.bundy} pos="40% 40%" zoom={[1.1, 1.2]} a={0.6} />
      <Provas itens={PERFIL} top={320} />
    </Plano>
    <Plano r={[95.2, 98.8]}>
      <Largo src="bb-bundy-tv" r={[95.2, 98.8]} credito={CR.bundy} ar={1280 / 720} top={640} />
      <Rotulo r={95.3} texto="NOS ANOS 70, MATOU MULHERES EM" top={240} size={42} cor={C.fita} />
      <Rotulo r={97.5} texto="PELO MENOS" top={320} size={44} />
      <Contador r={97.9} ate={98.5} valor={7} sufixo=" ESTADOS" top={380} size={120} />
    </Plano>
    <Plano r={[98.8, 103.8]}>
      <FotoCheia src="bb-bundy-tribunal" r={[98.8, 103.8]} credito={CR.bundy} pos="40% 40%" zoom={[1.1, 1.2]} a={0.65} />
      <Rotulo r={98.9} texto="E TINHA UM TRUQUE" top={260} size={54} cor={C.fita} />
      <Provas itens={TRUQUE} top={350} />
    </Plano>
    <Plano r={[103.8, 108.1]}>
      <FotoCheia src="bb-bundy2" r={[103.8, 108.1]} credito={CR.bundy} pos="60% 40%" zoom={[1.2, 1.3]} a={0.7} pb={0.6} />
      <Rotulo r={98.9} texto="E TINHA UM TRUQUE" top={260} size={54} cor={C.fita} />
      <Provas itens={TRUQUE} top={350} />
    </Plano>
    <Plano r={[108.1, 110.6]}>
      <Tremor r={110.0} forca={16}><FotoCheia src="bb-bundy" r={[108.1, 110.6]} credito={CR.bundy} pos="45% 40%" zoom={[1.2, 1.35]} a={0.6} pb={1} /></Tremor>
      <Rotulo r={108.2} texto="QUANDO A VÍTIMA SE APROXIMAVA" top={290} size={44} cor={C.fita} />
      <Selo r={110.0} texto="ELE ATACAVA" y={560} rot={-6} size={110} />
    </Plano>
    <Flash r={110.0} forte />
    <Plano r={[110.6, 114.4]}>
      <FotoCheia src="bb-bill3" r={[110.6, 114.4]} credito={CR.filme} pos="50% 35%" zoom={[1.05, 1.18]} a={0.45} />
      <Rotulo r={110.7} texto="NO FILME" top={280} size={52} cor={C.fita} />
      <Titulo r={112.0} top={350} size={86}>O BUFFALO BILL FAZ</Titulo>
      <Faixa r={112.9} texto="EXATAMENTE ISSO" top={560} size={70} />
    </Plano>
    <Plano r={[114.4, 120.0]}>
      <FotoCheia src="bb-bill" r={[114.4, 120.0]} credito={CR.filme} pos="50% 35%" zoom={[1.15, 1.3]} a={0.6} />
      <Provas itens={FILME} top={320} />
    </Plano>
    <Plano r={[120.0, 122.5]}>
      <FotoCheia src="bb-bundy-preso" r={[120.0, 122.5]} credito={CR.bundyF} pos="50% 30%" zoom={[1.05, 1.15]} a={0.45} />
      <Rotulo r={120.1} texto="BUNDY FUGIU DA PRISÃO" top={280} size={50} cor={C.fita} />
      <Contador r={121.3} ate={121.7} valor={2} sufixo=" VEZES" top={350} size={130} />
    </Plano>
    <Plano r={[122.5, 125.8]}>
      <Largo src="bb-juiz" r={[122.5, 125.8]} credito={CR.bundyF} ar={1280 / 720} top={620} />
      <Rotulo r={122.6} texto="FOI PEGO NA" top={240} size={50} cor={C.fita} />
      <Titulo r={123.1} top={300} size={110}>FLÓRIDA</Titulo>
      <Pop r={124.0} style={{ left: 400, top: 1240 - 90 }}><Chip texto="1978" fundo={C.fita} size={70} /></Pop>
    </Plano>
    <Plano r={[125.8, 128.6]}>
      <FotoCheia src="bb-bundy-tribunal" r={[125.8, 128.6]} credito={CR.bundyF} pos="30% 40%" zoom={[1.2, 1.3]} a={0.6} />
      <Rotulo r={125.9} texto="CONFESSOU" top={280} size={54} cor={C.fita} />
      <Contador r={126.4} ate={126.8} valor={30} top={350} size={160} />
      <Rotulo r={126.8} texto="ASSASSINATOS" top={540} size={60} />
    </Plano>
    <Plano r={[128.6, 132.3]}>
      <FotoCheia src="bb-bundy-preso" r={[128.6, 132.3]} credito={CR.bundyF} pos="50% 30%" zoom={[1.15, 1.3]} a={0.65} pb={1} />
      <Rotulo r={128.7} texto="EXECUTADO NA CADEIRA ELÉTRICA" top={290} size={46} cor={C.fita} />
      <Selo r={130.1} texto="1989" y={560} rot={-6} size={150} />
    </Plano>
    <Flash r={130.1} />

    {/* ═══ 3. GARY HEIDNIK ═══ */}
    <Plano r={[132.3, 134.8]}>
      <FotoCheia src="bb-heidnik" r={[132.3, 134.8]} credito={CR.heid} pos="50% 40%" zoom={[1.05, 1.15]} a={0.4} pb={0.6} />
      <Rotulo r={132.4} texto="O TERCEIRO" top={290} size={52} cor={C.fita} />
      <Faixa r={133.5} texto="GARY HEIDNIK" top={370} size={96} />
    </Plano>
    <Flash r={132.4} />
    <Plano r={[134.8, 140.1]}>
      <Retrato src="bb-heidnik-casa" r={[134.8, 140.1]} credito={CR.heidC} ar={440 / 400} top={540} w={760} pb={() => 1} rot={-1} />
      <Titulo r={134.9} top={250} size={100}>FILADÉLFIA</Titulo>
      <Rotulo r={135.9} texto="ENTRE 1986 E 1987" top={400} size={52} cor={C.fita} />
    </Plano>
    <Plano r={[140.1, 146.1]}>
      <Largo src="bb-heidnik-91" r={[140.1, 146.1]} credito={CR.heid} ar={1.9} top={760} pos="40% 40%" />
      <Rotulo r={140.2} texto="ELE SEQUESTROU" top={260} size={52} cor={C.fita} />
      <Contador r={141.0} ate={141.5} valor={6} sufixo=" MULHERES" top={330} size={120} />
      <Faixa r={142.3} texto="PRESAS NUM BURACO" top={540} size={66} />
      <Rotulo r={144.4} texto="QUE ELE CAVOU NO PORÃO DE CASA" top={660} size={44} />
    </Plano>
    <Plano r={[146.1, 147.8]}>
      <FotoCheia src="bb-heidnik-ficha" r={[146.1, 147.8]} credito={CR.heid} pos="50% 40%" zoom={[1.3, 1.4]} a={0.7} pb={1} />
      <Selo r={146.2} texto="DUAS MORRERAM ALI" y={560} rot={-5} size={90} />
    </Plano>
    <Plano r={[147.8, 153.4]}>
      <FotoCheia src="bb-policia" r={[147.8, 153.4]} credito={CR.policia} zoom={[1.3, 1.4]} noite a={0.65} pb={0.8} />
      <Rotulo r={147.8} texto="ATÉ QUE UMA DELAS" top={260} size={52} cor={C.fita} />
      <Titulo r={148.8} top={330} size={74}>CONVENCEU ELE A DEIXÁ-LA SAIR</Titulo>
      <Faixa r={151.5} texto="FUGIU E CHAMOU A POLÍCIA" top={640} size={56} />
    </Plano>
    <Plano r={[153.4, 155.6]}>
      <FotoCheia src="bb-bill2" r={[153.4, 155.6]} credito={CR.filme} pos="50% 35%" zoom={[1.2, 1.3]} a={0.55} />
      <Rotulo r={153.5} texto="DAÍ NASCEU" top={290} size={52} cor={C.fita} />
      <Titulo r={154.3} top={360} size={86}>O POÇO DO BUFFALO BILL</Titulo>
    </Plano>
    <Plano r={[155.6, 161.9]}>
      <FotoCheia src="bb-heidnik-ficha" r={[155.6, 161.9]} credito={CR.heid} pos="50% 40%" zoom={[1.05, 1.2]} a={0.6} pb={1} />
      <Rotulo r={155.7} texto="HEIDNIK FOI EXECUTADO EM" top={280} size={48} cor={C.fita} />
      <Selo r={157.6} texto="1999" y={520} rot={-6} size={150} />
      <Rotulo r={159.6} texto="A ÚLTIMA EXECUÇÃO DA PENSILVÂNIA" top={760} size={42} />
    </Plano>

    {/* ═══ O ESCRITOR E O FBI ═══ */}
    <Plano r={[161.9, 166.2]}>
      <FotoCheia src="bb-harris" r={[161.9, 166.2]} credito={CR.harris} pos="50% 40%" zoom={[1.05, 1.15]} a={0.5} />
      <Rotulo r={162.0} texto="O ESCRITOR" top={260} size={50} cor={C.fita} />
      <Faixa r={162.9} texto="THOMAS HARRIS" top={330} size={86} />
      <Titulo r={163.8} top={500} size={78}>JUNTOU OS TRÊS NUM SÓ</Titulo>
    </Plano>
    <Plano r={[166.2, 171.6]}>
      <FotoCheia src="bb-clarice2" r={[166.2, 171.6]} credito={CR.filme} pos="50% 35%" zoom={[1.05, 1.18]} a={0.45} />
      <Rotulo r={166.3} texto="E O FILME AINDA MOSTROU" top={280} size={48} cor={C.fita} />
      <Titulo r={168.4} top={350} size={96}>UM SETOR DO FBI</Titulo>
      <Rotulo r={169.8} texto="QUE POUCA GENTE CONHECIA" top={560} size={48} />
    </Plano>
    <Plano r={[171.6, 175.5]}>
      <FotoCheia src="bb-hopkins" r={[171.6, 175.5]} credito={CR.filme} pos="50% 35%" zoom={[1.05, 1.18]} a={0.45} />
      <Rotulo r={171.7} texto="A UNIDADE QUE ESTUDAVA" top={280} size={50} cor={C.fita} />
      <Titulo r={173.0} top={350} size={78}>COMO PENSAM OS SERIAL KILLERS</Titulo>
    </Plano>
    <Plano r={[175.5, 182.1]}>
      <FotoCheia src="bb-bill3" r={[175.5, 182.1]} credito={CR.filme} pos="50% 35%" zoom={[1.2, 1.3]} a={0.6} pb={0.6} />
      <Rotulo r={175.6} texto="O PERSONAGEM É CRITICADO ATÉ HOJE" top={270} size={42} cor={C.fita} />
      <Titulo r={178.3} top={340} size={78}>POR MISTURAR VIOLÊNCIA</Titulo>
      <Faixa r={180.2} texto="COM IDENTIDADE DE GÊNERO" top={560} size={58} />
    </Plano>
    <Plano r={[182.1, 186.7]}>
      <FotoCheia src="bb-cartaz" r={[182.1, 186.7]} credito={CR.filme} zoom={[1.15, 1.25]} a={0.75} />
      <Rotulo r={182.2} texto="NO PRÓPRIO LIVRO, OS PERSONAGENS DIZEM" top={270} size={38} cor={C.fita} />
      <Bilhete r={183.5} linhas={["ELE NÃO É", "UMA PESSOA TRANS"]} top={380} vel={20} />
    </Plano>

    {/* ═══ FECHAMENTO ═══ */}
    <Plano r={[186.7, 190.5]}>
      <FotoCheia src="bb-clarice" r={[186.7, 190.5]} credito={CR.filme} pos="50% 35%" zoom={[1.1, 1.2]} a={0.45} />
      <Rotulo r={186.8} texto="NA FICÇÃO, A AGENTE CLARICE" top={270} size={46} cor={C.fita} />
      <Titulo r={188.7} top={340} size={84}>SALVA A ÚLTIMA VÍTIMA</Titulo>
    </Plano>
    <Plano r={[190.5, 196.8]}>
      <FotoCheia src="bb-cemiterio" r={[190.5, 196.8]} credito={CR.plain} zoom={[1.3, 1.4]} noite a={0.8} pb={1} />
      <Rotulo r={190.6} texto="NA VIDA REAL, AS VÍTIMAS DE" top={170} size={46} cor={C.fita} />
      <Mosaico r={192.6} fotos={TRES} />
      <Selo r={194.8} texto="NÃO TIVERAM ESSA CHANCE" y={720} rot={-5} size={70} />
    </Plano>
    <Plano r={[196.8, 200.0]}>
      <FotoCheia src="bb-cartaz" r={[196.8, 200.0]} credito={CR.filme} zoom={[1.15, 1.05]} a={0.8} />
      <Titulo r={196.8} top={360} size={80}>O VERDADEIRO BUFFALO BILL</Titulo>
      <Faixa r={196.9} texto="PRÓXIMO CASO NO PERFIL" top={700} size={54} />
      <Rotulo r={198.8} texto="SEGUE O ÁLIBI" top={820} size={58} />
    </Plano>
  </Reel>
);
