import React from "react";
import palavras from "../../public/palavras-d4vd.json";
import { C, Clip, Contador, Faixa, Plano, Reel, Rotulo, Titulo, mkCtx } from "../kit";
import { Hora } from "../dossie";
import { Bilhete, Calendario, Celular, Chip, Cred, Divide, Flash, FotoCheia, Largo, Par, Pop, Provas, Retrato, Risco, Rota, Selo, Tremor } from "../cenas";

// ÁLIBI · d4vd / Celeste Rivas Hernandez (Los Angeles, 2024 → 2026). Narração: James (eleven_v4), 185 s. HISTÓRIA COMPLETA.
// Sensibilidade: vítima menor de idade → nenhuma foto dela (fotos do memorial desfocadas); nada de detalhe do corpo;
// tudo que é da acusação vem marcado "segundo a promotoria"; ele se declarou inocente e isso aparece na tela.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxDv = mkCtx({
  caso: "", audio: "d4vd", words: (palavras as Ws).words, lead: 0.1, fimVozRaw: 185.26, final: "alibi", proximo: "NO PERFIL", cta: ["", ""],
  trilha: "dv-trilha-mix",
  chave: /^(hollywood|guinchado|cheiro|cantor|fãs|celeste|tiktok|onze|treze|dezoito|fugiu|menor|volta|tesla|porta-malas|catorze|desmorona|cancelada|júri|depor|lago|documento|preso|versão|morta|mensagem|álibi|homicídio|abuso|ocultação|terabytes|morte|inocente|julgamento|data)/i,
  semLegenda: [[-1, 3.7]],
  sfx: [
    { src: "braam", r: 0.0, vol: 1.0 }, { src: "sub", r: 0.0, vol: 0.7 }, { src: "whoosh", r: 3.7, vol: 0.3 }, { src: "carimbo", r: 5.7, vol: 0.4 },
    { src: "impacto2", r: 6.9, vol: 0.6 }, { src: "whoosh", r: 8.2, vol: 0.25 }, { src: "subida", r: 9.6, vol: 0.3 }, { src: "impacto", r: 10.9, vol: 0.45 },
    { src: "whoosh", r: 12.3, vol: 0.3 }, { src: "impacto2", r: 13.9, vol: 0.5 }, { src: "riser", r: 15.2, vol: 0.35 }, { src: "braam", r: 17.2, vol: 0.8 },
    { src: "whoosh", r: 19.4, vol: 0.25 }, { src: "trava", r: 22.4, vol: 0.35 }, { src: "whoosh", r: 24.6, vol: 0.3 }, { src: "impacto", r: 25.4, vol: 0.4 },
    { src: "whoosh", r: 27.7, vol: 0.25 }, { src: "whoosh", r: 30.3, vol: 0.2 }, { src: "tique", r: 33.2, vol: 0.4 }, { src: "impacto2", r: 35.2, vol: 0.5 },
    { src: "whoosh", r: 37.1, vol: 0.25 }, { src: "tique", r: 37.3, vol: 0.3 }, { src: "tique", r: 38.5, vol: 0.3 }, { src: "tique", r: 39.7, vol: 0.3 },
    { src: "braam", r: 42.6, vol: 0.6 }, { src: "whoosh", r: 45.3, vol: 0.2 }, { src: "whoosh", r: 47.6, vol: 0.25 }, { src: "impacto", r: 50.7, vol: 0.45 },
    { src: "impacto", r: 52.7, vol: 0.4 }, { src: "impacto", r: 53.7, vol: 0.45 }, { src: "whoosh", r: 56.1, vol: 0.25 }, { src: "tique", r: 58.8, vol: 0.4 },
    { src: "whoosh", r: 60.3, vol: 0.25 }, { src: "whoosh", r: 65.8, vol: 0.3 }, { src: "subida", r: 68.4, vol: 0.3 }, { src: "braam", r: 71.8, vol: 0.8 },
    { src: "whoosh", r: 72.9, vol: 0.3 }, { src: "impacto2", r: 75.3, vol: 0.5 }, { src: "carimbo", r: 80.8, vol: 0.45 }, { src: "carimbo", r: 82.9, vol: 0.45 },
    { src: "coracao", r: 84.5, vol: 0.5 }, { src: "braam", r: 86.4, vol: 1.0 }, { src: "sub", r: 86.4, vol: 0.8 }, { src: "whoosh", r: 90.4, vol: 0.25 },
    { src: "impacto2", r: 93.7, vol: 0.7 }, { src: "impacto", r: 95.3, vol: 0.45 }, { src: "whoosh", r: 97.0, vol: 0.3 }, { src: "impacto2", r: 98.3, vol: 0.55 },
    { src: "carimbo", r: 100.0, vol: 0.45 }, { src: "trava", r: 100.3, vol: 0.35 }, { src: "whoosh", r: 101.0, vol: 0.25 }, { src: "tique", r: 102.9, vol: 0.35 },
    { src: "tique", r: 103.9, vol: 0.35 }, { src: "whoosh", r: 104.9, vol: 0.25 }, { src: "whoosh", r: 109.1, vol: 0.25 }, { src: "impacto", r: 111.0, vol: 0.4 },
    { src: "subida", r: 112.6, vol: 0.3 }, { src: "impacto", r: 116.4, vol: 0.45 }, { src: "whoosh", r: 118.8, vol: 0.3 }, { src: "braam", r: 122.1, vol: 1.0 },
    { src: "sub", r: 122.1, vol: 0.8 }, { src: "whoosh", r: 123.0, vol: 0.3 }, { src: "whoosh", r: 125.5, vol: 0.25 }, { src: "whoosh", r: 130.9, vol: 0.25 },
    { src: "tique", r: 132.0, vol: 0.4 }, { src: "whoosh", r: 136.7, vol: 0.25 }, { src: "tique", r: 137.7, vol: 0.4 }, { src: "coracao", r: 139.6, vol: 0.5 },
    { src: "whoosh", r: 141.2, vol: 0.25 }, { src: "tecla", r: 142.9, vol: 0.3 }, { src: "tique", r: 143.6, vol: 0.4 }, { src: "whoosh", r: 147.1, vol: 0.25 },
    { src: "braam", r: 150.1, vol: 0.9 }, { src: "whoosh", r: 151.0, vol: 0.25 }, { src: "carimbo", r: 152.4, vol: 0.45 }, { src: "carimbo", r: 154.1, vol: 0.45 },
    { src: "carimbo", r: 155.7, vol: 0.45 }, { src: "whoosh", r: 157.4, vol: 0.25 }, { src: "tique", r: 158.5, vol: 0.35 }, { src: "impacto2", r: 161.5, vol: 0.6 },
    { src: "whoosh", r: 162.8, vol: 0.25 }, { src: "carimbo", r: 163.9, vol: 0.5 }, { src: "whoosh", r: 167.7, vol: 0.25 }, { src: "tique", r: 170.2, vol: 0.35 },
    { src: "whoosh", r: 173.7, vol: 0.25 }, { src: "impacto2", r: 175.3, vol: 0.6 }, { src: "whoosh", r: 176.9, vol: 0.25 }, { src: "carimbo", r: 178.5, vol: 0.5 },
    { src: "whoosh", r: 179.9, vol: 0.25 }, { src: "trava", r: 181.5, vol: 0.4 }, { src: "braam", r: 182.5, vol: 0.6 },
  ],
});

const CR = {
  kcal: "Reprodução · KCAL / CBS News Los Angeles",
  cbs: "Reprodução · CBS News Los Angeles",
  show: "Reprodução · apresentação ao vivo",
  ft: "Reprodução · THE FIRST TAKE",
  et: "Reprodução · Entertainment Tonight",
  variety: "Reprodução · Variety",
  abc: "Reprodução · ABC7 Los Angeles",
  ap: "Reprodução · AP",
  apm: "Reprodução · AP (fotos da vítima desfocadas)",
  da: "Reprodução · Promotoria do Condado de Los Angeles",
  fox: "Reprodução · FOX 11 Los Angeles",
  ficha: "Reprodução · LAPD via FOX 11",
  ktla: "Reprodução · KTLA",
};

const ACUS: [number, string][] = [[152.4, "HOMICÍDIO QUALIFICADO"], [154.1, "ABUSO SEXUAL DE MENOR"], [155.7, "OCULTAÇÃO DO CORPO"]];
const CARREIRA: [number, string][] = [[37.3, "GRAVADORA GRANDE"], [38.5, "TURNÊ MUNDIAL"], [39.7, "ÁLBUM · ABRIL 2025"]];

export const D4vd: React.FC = () => (
  <Reel ctx={ctxDv}>
    {/* ═══ GANCHO: o carro ═══ */}
    <Plano r={[-0.2, 3.7]} forte>
      <Largo src="dv-tesla" r={[-0.2, 3.7]} credito={CR.kcal} ar={1280 / 422} top={700} />
      <Titulo r={0.0} top={280} size={104}>UM CARRO DE LUXO</Titulo>
      <Faixa r={1.2} texto="ABANDONADO EM HOLLYWOOD" top={520} size={58} />
    </Plano>
    <Plano r={[3.7, 6.9]}>
      <Largo src="dv-patio2" r={[3.7, 6.9]} credito={CR.kcal} ar={1280 / 442} top={720} />
      <Titulo r={4.0} top={280} size={96}>SEMANAS PARADO</Titulo>
      <Pop r={5.7} style={{ left: 330, top: 520 }}><Chip texto="LEVOU MULTA" fundo={C.fita} size={56} /></Pop>
    </Plano>
    <Plano r={[6.9, 8.2]}>
      <Tremor r={6.9}><FotoCheia src="dv-guincho-noite" r={[6.9, 8.2]} credito={CR.cbs} zoom={[1.2, 1.32]} noite a={0.3} /></Tremor>
      <Selo r={6.95} texto="GUINCHADO" y={420} rot={-6} size={110} />
    </Plano>
    <Flash r={6.9} />
    <Plano r={[8.2, 12.3]}>
      <Largo src="dv-patio3" r={[8.2, 12.3]} credito={CR.kcal} ar={1280 / 442} top={680} />
      <Rotulo r={8.3} texto="NO PÁTIO, UM FUNCIONÁRIO SENTIU" top={290} size={42} cor={C.fita} />
      <Titulo r={10.9} top={370} size={100}>UM CHEIRO ESTRANHO</Titulo>
    </Plano>
    <Plano r={[12.3, 16.1]}>
      <FotoCheia src="dv-palco" r={[12.3, 16.1]} credito={CR.show} zoom={[1.0, 1.12]} a={0.35} />
      <Rotulo r={12.4} texto="O CARRO ESTAVA NO NOME DE" top={290} size={40} cor={C.fita} />
      <Titulo r={13.9} top={360} size={110}>UM CANTOR</Titulo>
      <Faixa r={14.5} texto="COM MILHÕES DE FÃS" top={1100} size={62} />
    </Plano>
    <Plano r={[16.1, 19.4]}>
      <FotoCheia src="dv-fas" r={[16.1, 19.4]} credito={CR.show} zoom={[1.05, 1.2]} a={0.55} pb={0.4} />
      <Titulo r={16.3} top={330} size={84}>E O QUE TINHA LÁ DENTRO</Titulo>
      <Selo r={17.2} texto="MUDOU TUDO" y={640} rot={-5} size={104} />
    </Plano>
    <Flash r={17.2} forte />

    {/* ═══ AS DUAS PESSOAS ═══ */}
    <Plano r={[19.4, 22.2]}>
      <Clip src="dv-luzes" r0={19.4} dur={2.9} a={0.4} />
      <Cred t={CR.show} />
      <Rotulo r={19.4} texto="PRA ENTENDER" top={300} size={52} cor={C.fita} />
      <Titulo r={21.2} top={380} size={80}>A GENTE PRECISA CONHECER</Titulo>
    </Plano>
    <Plano r={[22.2, 24.6]}>
      <Divide r={22.25} esq="dv-oculos" dir="dv-memorial" />
      <Cred t={`${CR.abc} · ${CR.apm}`} />
      <Titulo r={22.4} top={820} size={100}>DUAS PESSOAS</Titulo>
    </Plano>
    <Plano r={[24.6, 27.7]}>
      <Retrato src="dv-oculos" r={[24.6, 27.7]} credito={CR.abc} top={420} w={900} ar={1100 / 640} pos="50% 35%" zoom={0.1} />
      <Rotulo r={24.6} texto="ELE" top={250} size={60} cor={C.fita} />
      <Faixa r={25.4} texto="DAVID BURKE" top={1020} size={72} />
      <Pop r={26.7} style={{ left: 640, top: 340 }}><Chip texto="“d4vd”" fundo={C.osso} size={60} /></Pop>
    </Plano>
    <Plano r={[27.7, 30.3]}>
      <FotoCheia src="dv-estudio" r={[27.7, 30.3]} credito={CR.ft} pos="50% 40%" zoom={[1.1, 1.2]} a={0.35} />
      <Rotulo r={27.7} texto="NASCEU NO TEXAS" top={290} size={48} cor={C.fita} />
      <Titulo r={29.2} top={370} size={76}>MÚSICA PRA VÍDEOS DE VIDEOGAME</Titulo>
    </Plano>
    <Plano r={[30.3, 32.9]}>
      <FotoCheia src="dv-estudio" r={[30.3, 32.9]} credito={CR.ft} pos="62% 30%" zoom={[1.35, 1.45]} a={0.45} />
      <Faixa r={31.4} texto="NO PRÓPRIO QUARTO" top={330} size={70} />
    </Plano>
    <Plano r={[32.9, 37.1]}>
      <FotoCheia src="dv-et" r={[32.9, 37.1]} credito={CR.et} pos="40% 35%" zoom={[1.1, 1.22]} a={0.4} />
      <Contador r={33.2} ate={33.9} valor={17} sufixo=" ANOS" top={290} size={150} cor={C.fita} />
      <Titulo r={35.2} top={470} size={84}>EXPLODIU NO TIKTOK</Titulo>
    </Plano>
    <Plano r={[37.1, 42.6]}>
      <FotoCheia src="dv-variety" r={[37.1, 42.6]} credito={CR.variety} pos="50% 35%" zoom={[1.05, 1.2]} a={0.55} />
      <Rotulo r={37.1} texto="VEIO A FAMA" top={250} size={50} cor={C.fita} />
      <Provas itens={CARREIRA} top={340} />
    </Plano>
    <Flash r={42.6} />

    {/* ═══ ELA ═══ */}
    <Plano r={[42.6, 45.3]}>
      <FotoCheia src="dv-memorial" r={[42.6, 45.3]} credito={CR.apm} pos="50% 40%" zoom={[1.05, 1.15]} a={0.45} />
      <Rotulo r={42.6} texto="ELA" top={260} size={60} cor={C.fita} />
      <Faixa r={43.4} texto="CELESTE RIVAS HERNANDEZ" top={340} size={60} />
    </Plano>
    <Plano r={[45.3, 47.6]}>
      <FotoCheia src="dv-vigilia" r={[45.3, 47.6]} credito={CR.cbs} zoom={[1.15, 1.25]} noite a={0.35} />
      <Titulo r={45.4} top={320} size={92}>LAKE ELSINORE</Titulo>
      <Rotulo r={46.5} texto="CALIFÓRNIA" top={430} size={50} cor={C.fita} />
    </Plano>
    <Plano r={[47.6, 51.8]}>
      <FotoCheia src="dv-memorial" r={[47.6, 51.8]} credito={CR.apm} pos="70% 100%" zoom={[1.1, 1.2]} a={0.55} pb={0.4} />
      <Rotulo r={47.6} texto="SEGUNDO A PROMOTORIA, ELES SE CONHECERAM" top={280} size={34} cor={C.fita} />
      <Rotulo r={50.0} texto="QUANDO ELA TINHA" top={350} size={44} />
      <Contador r={50.7} ate={51.3} valor={11} sufixo=" ANOS" top={430} size={170} cor={C.verm} />
    </Plano>
    <Plano r={[51.8, 56.1]}>
      <FotoCheia src="dv-vigilia" r={[51.8, 56.1]} credito={CR.cbs} pos="70% 50%" zoom={[1.1, 1.2]} noite a={0.45} />
      <Par itens={[[52.7, "13", "ELA"], [53.7, "18", "ELE"]]} top={300} />
      <Faixa r={54.4} texto="COMEÇOU UM RELACIONAMENTO" top={700} size={54} />
    </Plano>

    {/* ═══ 2024: AS FUGAS ═══ */}
    <Plano r={[56.1, 60.3]}>
      <FotoCheia src="dv-policia-noite" r={[56.1, 60.3]} credito={CR.cbs} zoom={[1.1, 1.22]} noite a={0.35} />
      <Rotulo r={56.2} texto="EM 2024, A CELESTE" top={280} size={46} cor={C.fita} />
      <Titulo r={58.0} top={350} size={96}>FUGIU DE CASA</Titulo>
      <Pop r={58.8} style={{ left: 360, top: 480 }}><Chip texto="3 VEZES" fundo={C.lacre} cor={C.osso} size={70} /></Pop>
    </Plano>
    <Plano r={[60.3, 63.2]}>
      <FotoCheia src="dv-policia-noite" r={[60.3, 63.2]} credito={CR.cbs} pos="80% 50%" zoom={[1.35, 1.45]} noite a={0.45} />
      <Rotulo r={60.3} texto="NUMA DELAS" top={290} size={48} cor={C.fita} />
      <Titulo r={61.3} top={360} size={80}>A POLÍCIA PROCUROU O CANTOR</Titulo>
    </Plano>
    <Plano r={[63.2, 65.8]}>
      <Retrato src="dv-variety" r={[63.2, 65.8]} credito={CR.variety} top={600} w={900} ar={1280 / 600} pos="50% 35%" pb={() => 0.5} />
      <Rotulo r={63.2} texto="ELE DISSE QUE NÃO SABIA" top={260} size={44} cor={C.fita} />
      <Faixa r={65.0} texto="QUE ELA ERA MENOR" top={340} size={64} />
    </Plano>
    <Plano r={[65.8, 70.1]}>
      <FotoCheia src="dv-vigilia" r={[65.8, 70.1]} credito={CR.cbs} pos="40% 50%" zoom={[1.1, 1.2]} noite a={0.6} />
      <Titulo r={65.9} top={300} size={100}>ABRIL DE 2025</Titulo>
      <Faixa r={68.4} texto="ELA SOME DE NOVO" top={440} size={66} />
    </Plano>
    <Plano r={[70.1, 72.9]}>
      <FotoCheia src="dv-memorial" r={[70.1, 72.9]} credito={CR.apm} pos="30% 60%" zoom={[1.2, 1.35]} a={0.65} pb={1} />
      <Titulo r={70.1} top={330} size={88}>E DESSA VEZ</Titulo>
      <Selo r={71.8} texto="NÃO VOLTA" y={560} rot={-6} size={120} />
    </Plano>
    <Flash r={71.8} forte />

    {/* ═══ SETEMBRO DE 2025: A DESCOBERTA ═══ */}
    <Plano r={[72.9, 76.5]}>
      <Largo src="dv-tesla" r={[72.9, 76.5]} credito={CR.kcal} ar={1280 / 422} top={640} />
      <Rotulo r={72.9} texto="SETEMBRO DE 2025" top={280} size={54} cor={C.fita} />
      <Faixa r={75.3} texto="O TESLA DO CANTOR" top={370} size={72} />
    </Plano>
    <Plano r={[76.5, 80.2]}>
      <Largo src="dv-patio" r={[76.5, 80.2]} credito={CR.kcal} ar={1280 / 500} top={700} />
      <Titulo r={76.5} top={280} size={80}>PARADO HÁ SEMANAS</Titulo>
      <Rotulo r={78.3} texto="PERTO DA CASA DELE, EM HOLLYWOOD" top={480} size={40} cor={C.fita} />
    </Plano>
    <Plano r={[80.2, 82.8]}>
      <FotoCheia src="dv-guincho-noite" r={[80.2, 82.8]} credito={CR.cbs} pos="30% 50%" zoom={[1.3, 1.4]} noite a={0.6} />
      <Calendario r={80.8} dia="5" mes="SET" sub="O CARRO É GUINCHADO" top={260} />
    </Plano>
    <Plano r={[82.8, 86.4]}>
      <FotoCheia src="dv-patio2" r={[82.8, 86.4]} credito={CR.kcal} pos="70% 50%" zoom={[1.3, 1.42]} a={0.6} />
      <Calendario r={82.9} dia="8" mes="SET" sub="O PÁTIO CHAMA A POLÍCIA" top={260} />
    </Plano>
    <Plano r={[86.4, 90.4]}>
      <Tremor r={86.4} forca={18}><FotoCheia src="dv-patio3" r={[86.4, 90.4]} credito={CR.kcal} pos="45% 40%" zoom={[1.35, 1.5]} a={0.5} pb={0.5} /></Tremor>
      <Titulo r={86.5} top={300} size={84}>NO PORTA‑MALAS</Titulo>
      <Faixa r={88.0} texto="OS RESTOS MORTAIS" top={430} size={64} />
      <Rotulo r={89.2} texto="DE UMA ADOLESCENTE" top={550} size={50} />
    </Plano>
    <Flash r={86.4} forte />
    <Plano r={[90.4, 94.8]}>
      <FotoCheia src="dv-memorial" r={[90.4, 94.8]} credito={CR.apm} pos="50% 45%" zoom={[1.1, 1.25]} a={0.55} />
      <Contador r={90.4} ate={91.0} valor={8} sufixo=" DIAS DEPOIS" top={290} size={100} cor={C.fita} />
      <Selo r={93.7} texto="ERA A CELESTE" y={560} rot={-5} size={100} />
    </Plano>
    <Plano r={[94.8, 97.0]}>
      <FotoCheia src="dv-vigilia" r={[94.8, 97.0]} credito={CR.cbs} pos="55% 50%" zoom={[1.2, 1.3]} noite a={0.5} />
      <Rotulo r={94.8} texto="ELA TINHA" top={300} size={50} cor={C.fita} />
      <Contador r={95.3} ate={95.9} valor={14} sufixo=" ANOS" top={380} size={170} />
    </Plano>

    {/* ═══ TUDO DESMORONA ═══ */}
    <Plano r={[97.0, 101.0]}>
      <FotoCheia src="dv-palco" r={[97.0, 101.0]} credito={CR.show} zoom={[1.2, 1.1]} a={0.55} pb={1} />
      <Titulo r={98.3} top={300} size={96}>TUDO DESMORONA</Titulo>
      <Selo r={100.0} texto="TURNÊ CANCELADA" y={660} rot={-5} size={84} />
      <Risco r={100.3} y={652} w={820} />
    </Plano>
    <Plano r={[101.0, 104.9]}>
      <FotoCheia src="dv-policia-noite" r={[101.0, 104.9]} credito={CR.cbs} pos="20% 50%" zoom={[1.2, 1.32]} noite a={0.5} />
      <Titulo r={101.1} top={300} size={80}>A POLÍCIA VASCULHA A CASA</Titulo>
      <Pop r={102.9} style={{ left: 140, top: 520 }}><Chip texto="COMPUTADORES" size={52} /></Pop>
      <Pop r={103.9} style={{ left: 560, top: 620 }}><Chip texto="CELULARES" fundo={C.lacre} cor={C.osso} size={52} /></Pop>
    </Plano>
    <Plano r={[104.9, 109.1]}>
      <FotoCheia src="dv-tribunal-file" r={[104.9, 109.1]} credito={CR.abc} zoom={[1.1, 1.22]} a={0.55} />
      <Titulo r={105.1} top={300} size={100}>UM GRANDE JÚRI</Titulo>
      <Rotulo r={106.3} texto="MESES OUVINDO TESTEMUNHAS" top={430} size={44} cor={C.fita} />
      <Faixa r={108.4} texto="EM SEGREDO" top={510} size={64} />
    </Plano>
    <Plano r={[109.1, 112.5]}>
      <FotoCheia src="dv-promotor2" r={[109.1, 112.5]} credito={CR.da} pos="50% 30%" zoom={[1.15, 1.25]} a={0.6} />
      <Rotulo r={109.1} texto="ATÉ A FAMÍLIA DO CANTOR" top={300} size={46} cor={C.fita} />
      <Titulo r={111.0} top={380} size={88}>É OBRIGADA A DEPOR</Titulo>
    </Plano>
    <Plano r={[112.5, 117.0]}>
      <FotoCheia src="dv-patio" r={[112.5, 117.0]} credito={CR.kcal} zoom={[1.3, 1.4]} a={0.6} />
      <Rotulo r={112.6} texto="E PERTO DE UM LAGO, A MAIS DE" top={220} size={40} cor={C.fita} />
      <Rota r={112.9} chega={114.8} de={{ x: 860, y: 900, nome: "HOLLYWOOD", lx: 660, ly: 940 }} ate={{ x: 240, y: 560, nome: "LAGO CACHUMA", sub: "SANTA BARBARA", lx: 120, ly: 640 }} ctrl={[640, 520]} />
      <Contador r={114.3} ate={115.0} valor={150} sufixo=" KM" top={1080} size={120} />
    </Plano>
    <Plano r={[117.0, 118.8]}>
      <FotoCheia src="dv-memorial" r={[117.0, 118.8]} credito={CR.apm} pos="60% 40%" zoom={[1.3, 1.4]} a={0.6} pb={0.8} />
      <Rotulo r={117.0} texto="APARECE" top={300} size={50} cor={C.fita} />
      <Faixa r={117.1} texto="UM DOCUMENTO DA CELESTE" top={380} size={62} />
    </Plano>

    {/* ═══ A PRISÃO ═══ */}
    <Plano r={[118.8, 123.0]}>
      <Retrato src="dv-ficha" r={[118.8, 123.0]} credito={CR.ficha} top={420} w={560} ar={348 / 470} pos="50% 40%" rot={1} />
      <Rotulo r={118.8} texto="16 DE ABRIL DE 2026" top={260} size={56} cor={C.fita} />
      <Selo r={122.1} texto="PRESO" x={760} y={1050} rot={-10} size={120} />
    </Plano>
    <Flash r={122.1} forte />

    {/* ═══ A VERSÃO DA PROMOTORIA ═══ */}
    <Plano r={[123.0, 125.5]}>
      <FotoCheia src="dv-promotor" r={[123.0, 125.5]} credito={CR.da} pos="45% 35%" zoom={[1.1, 1.2]} a={0.4} />
      <Titulo r={123.1} top={300} size={86}>A VERSÃO DA PROMOTORIA</Titulo>
    </Plano>
    <Plano r={[125.5, 130.9]}>
      <FotoCheia src="dv-promotor2" r={[125.5, 130.9]} credito={CR.da} pos="55% 35%" zoom={[1.3, 1.45]} a={0.6} />
      <Rotulo r={125.5} texto="ABRIL DE 2025" top={260} size={54} cor={C.fita} />
      <Bilhete r={127.4} linhas={["ELA TERIA AMEAÇADO", "CONTAR SOBRE O", "RELACIONAMENTO"]} top={380} vel={28} />
    </Plano>
    <Plano r={[130.9, 136.7]}>
      <FotoCheia src="dv-policia-noite" r={[130.9, 136.7]} credito={CR.cbs} pos="65% 50%" zoom={[1.2, 1.35]} noite a={0.6} />
      <Rotulo r={130.9} texto="NO DIA SEGUINTE" top={260} size={50} cor={C.fita} />
      <Hora r={132.0} hora="20:40" top={340} sub="CARRO DE APLICATIVO" />
      <Faixa r={134.9} texto="LEVA ELA ATÉ A CASA DELE" top={680} size={56} />
    </Plano>
    <Plano r={[136.7, 141.2]}>
      <FotoCheia src="dv-luzes" r={[136.7, 141.2]} credito={CR.show} zoom={[1.3, 1.4]} a={0.6} pb={1} />
      <Hora r={137.7} hora="22:00" top={300} sub="POR VOLTA DAS DEZ" />
      <Rotulo r={138.3} texto="SEGUNDO A ACUSAÇÃO" top={620} size={44} cor={C.fita} />
      <Faixa r={140.0} texto="ELA É MORTA ALI DENTRO" top={700} size={60} />
    </Plano>
    <Flash r={141.2} />
    <Plano r={[141.2, 147.1]}>
      <FotoCheia src="dv-luzes" r={[141.2, 147.1]} credito={CR.show} pos="30% 50%" zoom={[1.4, 1.5]} a={0.6} />
      <Celular r={141.3} hora="22:31" envio={143.6} titulo="Do celular dele" linha="perguntando onde ela estava" top={240} />
    </Plano>
    <Plano r={[147.1, 151.0]}>
      <FotoCheia src="dv-promotor" r={[147.1, 151.0]} credito={CR.da} pos="50% 35%" zoom={[1.25, 1.35]} a={0.6} pb={0.5} />
      <Rotulo r={147.1} texto="PRA PROMOTORIA, ERA A TENTATIVA" top={280} size={40} cor={C.fita} />
      <Rotulo r={149.4} texto="DE CRIAR UM" top={350} size={50} />
      <Selo r={150.1} texto="ÁLIBI" y={580} rot={-7} size={160} />
    </Plano>
    <Flash r={150.1} forte />

    {/* ═══ AS ACUSAÇÕES ═══ */}
    <Plano r={[151.0, 154.1]}>
      <FotoCheia src="dv-tribunal-file" r={[151.0, 154.1]} credito={CR.abc} pos="40% 50%" zoom={[1.3, 1.4]} a={0.6} />
      <Rotulo r={151.0} texto="AS ACUSAÇÕES" top={260} size={54} cor={C.fita} />
      <Provas itens={ACUS} top={360} />
    </Plano>
    <Plano r={[154.1, 157.4]}>
      <FotoCheia src="dv-corte" r={[154.1, 157.4]} credito={CR.ap} pos="35% 50%" zoom={[1.2, 1.3]} a={0.6} />
      <Rotulo r={151.0} texto="AS ACUSAÇÕES" top={260} size={54} cor={C.fita} />
      <Provas itens={ACUS} top={360} />
    </Plano>
    <Plano r={[157.4, 162.8]}>
      <FotoCheia src="dv-promotor2" r={[157.4, 162.8]} credito={CR.da} pos="45% 35%" zoom={[1.1, 1.25]} a={0.6} />
      <Contador r={158.5} ate={159.4} valor={40} sufixo=" TB" top={270} size={190} cor={C.fita} />
      <Rotulo r={159.5} texto="DE PROVAS, SEGUNDO A PROMOTORIA" top={480} size={38} />
      <Rotulo r={160.7} texto="QUE PODE PEDIR A" top={600} size={44} cor={C.fita} />
      <Selo r={161.5} texto="PENA DE MORTE" y={760} rot={-5} size={96} />
    </Plano>

    {/* ═══ A DEFESA E O TRIBUNAL ═══ */}
    <Plano r={[162.8, 167.7]}>
      <FotoCheia src="dv-corte" r={[162.8, 167.7]} credito={CR.ap} pos="25% 50%" zoom={[1.1, 1.22]} a={0.45} />
      <Titulo r={162.9} top={290} size={80}>ELE SE DECLAROU</Titulo>
      <Selo r={163.9} texto="INOCENTE" y={500} rot={-6} size={120} />
      <Rotulo r={165.0} texto="A DEFESA DIZ QUE ELE NÃO MATOU A CELESTE" top={700} size={40} />
    </Plano>
    <Plano r={[167.7, 170.2]}>
      <Retrato src="dv-esboco" r={[167.7, 170.2]} credito={CR.fox} top={480} w={1040} ar={1280 / 560} pos="50% 40%" />
      <Rotulo r={167.7} texto="JULHO DE 2026" top={270} size={60} cor={C.fita} />
    </Plano>
    <Plano r={[170.2, 173.7]}>
      <Retrato src="dv-audiencia" r={[170.2, 173.7]} credito={CR.ktla} top={560} w={1040} ar={1280 / 560} pos="50% 40%" />
      <Contador r={170.2} ate={170.8} valor={5} sufixo=" DIAS DE AUDIÊNCIA" top={270} size={76} cor={C.fita} />
      <Rotulo r={172.3} texto="E A JUÍZA DECIDIU" top={400} size={46} />
    </Plano>
    <Plano r={[173.7, 176.9]}>
      <FotoCheia src="dv-esboco" r={[173.7, 176.9]} credito={CR.fox} pos="50% 40%" zoom={[1.2, 1.32]} a={0.55} />
      <Rotulo r={173.7} texto="HÁ PROVAS SUFICIENTES" top={290} size={48} cor={C.fita} />
      <Faixa r={175.3} texto="ELE VAI A JULGAMENTO" top={370} size={70} />
    </Plano>
    <Flash r={175.3} />
    <Plano r={[176.9, 179.9]}>
      <FotoCheia src="dv-vigilia" r={[176.9, 179.9]} credito={CR.cbs} pos="30% 50%" zoom={[1.15, 1.25]} noite a={0.5} />
      <Rotulo r={176.9} texto="A FAMÍLIA DA CELESTE PEDE" top={300} size={48} cor={C.fita} />
      <Selo r={178.5} texto="PENA DE MORTE" y={520} rot={-5} size={100} />
    </Plano>
    <Plano r={[179.9, 182.5]}>
      <FotoCheia src="dv-corte" r={[179.9, 182.5]} credito={CR.ap} pos="30% 50%" zoom={[1.3, 1.2]} a={0.55} pb={1} />
      <Titulo r={180.1} top={300} size={96}>O JULGAMENTO</Titulo>
      <Selo r={181.5} texto="AINDA SEM DATA" y={520} rot={-6} size={96} />
    </Plano>

    {/* ═══ FECHAMENTO ═══ */}
    <Plano r={[182.5, 185.6]}>
      <FotoCheia src="dv-memorial" r={[182.5, 185.6]} credito={CR.apm} zoom={[1.15, 1.05]} a={0.6} pb={0.6} />
      <Titulo r={182.5} top={360} size={76}>O CASO CELESTE RIVAS</Titulo>
      <Faixa r={182.6} texto="PRÓXIMO CASO NO PERFIL" top={700} size={54} />
      <Rotulo r={184.2} texto="SEGUE O ÁLIBI" top={820} size={58} />
    </Plano>
  </Reel>
);
