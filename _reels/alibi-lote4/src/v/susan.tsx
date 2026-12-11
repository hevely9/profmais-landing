import React from "react";
import palavras from "../../public/palavras-susan.json";
import { C, Contador, Faixa, Plano, Reel, Rotulo, Titulo, mkCtx } from "../kit";
import { Bilhete, Calendario, Chip, Flash, FotoCheia, Largo, Par, Pop, Provas, Retrato, Risco, Selo, Semaforo, Tremor } from "../cenas";

// ÁLIBI · Susan Smith (Union, Carolina do Sul, 1994 → audiência de condicional de 19/11/2026). Narração: James, 201 s. HISTÓRIA COMPLETA.
// Sensibilidade: as vítimas são crianças → nenhuma foto delas; nada de detalhe da morte além do que o roteiro diz.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxSs = mkCtx({
  caso: "", audio: "susan", words: (palavras as Ws).words, lead: 0.1, fimVozRaw: 201.46, final: "alibi", proximo: "NO PERFIL", cta: ["", ""],
  trilha: "ss-trilha-mix",
  chave: /^(nove|televisão|sabia|estavam|manchetes|1994|union|susan|separados|semáforo|vermelho|armado|cadeirinhas|negro|parou|desconfiança|wells|fechava|ninguém|mentira|confessou|sequestrador|lago|água|motivo|carta|filhos|depressão|júri|morte|perpétua|negado|unânime|2028)/i,
  semLegenda: [[-1, 3.1]],
  sfx: [
    { src: "braam", r: 0.0, vol: 1.0 }, { src: "tique", r: 0.3, vol: 0.4 }, { src: "tique", r: 2.3, vol: 0.4 }, { src: "whoosh", r: 3.1, vol: 0.3 },
    { src: "whoosh", r: 7.6, vol: 0.3 }, { src: "braam", r: 11.3, vol: 0.9 }, { src: "sub", r: 11.3, vol: 0.7 }, { src: "impacto2", r: 13.6, vol: 0.5 },
    { src: "whoosh", r: 15.7, vol: 0.3 }, { src: "riser", r: 18.0, vol: 0.3 }, { src: "whoosh", r: 20.5, vol: 0.3 }, { src: "impacto", r: 22.8, vol: 0.5 },
    { src: "whoosh", r: 25.0, vol: 0.25 }, { src: "whoosh", r: 28.4, vol: 0.25 }, { src: "tique", r: 29.7, vol: 0.35 }, { src: "whoosh", r: 31.1, vol: 0.25 },
    { src: "carimbo", r: 33.6, vol: 0.45 }, { src: "whoosh", r: 34.2, vol: 0.25 }, { src: "impacto", r: 36.9, vol: 0.4 }, { src: "impacto", r: 38.7, vol: 0.4 },
    { src: "whoosh", r: 40.2, vol: 0.3 }, { src: "carimbo", r: 40.8, vol: 0.4 }, { src: "whoosh", r: 43.5, vol: 0.25 }, { src: "whoosh", r: 46.3, vol: 0.25 },
    { src: "tique", r: 48.2, vol: 0.4 }, { src: "impacto2", r: 50.8, vol: 0.6 }, { src: "whoosh", r: 52.8, vol: 0.3 }, { src: "whoosh", r: 55.6, vol: 0.25 },
    { src: "coracao", r: 56.4, vol: 0.5 }, { src: "whoosh", r: 59.7, vol: 0.25 }, { src: "tecla", r: 60.7, vol: 0.3 }, { src: "braam", r: 63.1, vol: 0.7 },
    { src: "whoosh", r: 67.7, vol: 0.25 }, { src: "tique", r: 68.6, vol: 0.3 }, { src: "tique", r: 69.5, vol: 0.3 }, { src: "whoosh", r: 72.0, vol: 0.25 },
    { src: "whoosh", r: 75.5, vol: 0.25 }, { src: "whoosh", r: 78.2, vol: 0.25 }, { src: "whoosh", r: 80.9, vol: 0.2 }, { src: "impacto2", r: 83.8, vol: 0.6 },
    { src: "whoosh", r: 87.9, vol: 0.25 }, { src: "tique", r: 91.4, vol: 0.4 }, { src: "whoosh", r: 94.3, vol: 0.25 }, { src: "carimbo", r: 96.0, vol: 0.45 },
    { src: "whoosh", r: 97.4, vol: 0.25 }, { src: "carimbo", r: 98.6, vol: 0.4 }, { src: "whoosh", r: 101.6, vol: 0.25 }, { src: "impacto2", r: 104.4, vol: 0.6 },
    { src: "braam", r: 105.8, vol: 1.0 }, { src: "sub", r: 105.8, vol: 0.8 }, { src: "whoosh", r: 109.1, vol: 0.25 }, { src: "subida", r: 111.0, vol: 0.3 },
    { src: "whoosh", r: 113.5, vol: 0.25 }, { src: "tique", r: 114.6, vol: 0.35 }, { src: "tique", r: 116.2, vol: 0.35 }, { src: "coracao", r: 119.2, vol: 0.5 },
    { src: "braam", r: 122.5, vol: 0.7 }, { src: "whoosh", r: 125.5, vol: 0.25 }, { src: "whoosh", r: 129.8, vol: 0.25 }, { src: "carimbo", r: 132.3, vol: 0.45 },
    { src: "whoosh", r: 133.5, vol: 0.25 }, { src: "whoosh", r: 135.8, vol: 0.25 }, { src: "whoosh", r: 138.9, vol: 0.25 }, { src: "whoosh", r: 144.4, vol: 0.3 },
    { src: "tique", r: 148.0, vol: 0.4 }, { src: "impacto2", r: 150.7, vol: 0.7 }, { src: "carimbo", r: 153.4, vol: 0.45 }, { src: "trava", r: 153.9, vol: 0.35 },
    { src: "whoosh", r: 154.6, vol: 0.25 }, { src: "impacto", r: 155.0, vol: 0.45 }, { src: "whoosh", r: 159.6, vol: 0.25 }, { src: "tique", r: 160.0, vol: 0.35 },
    { src: "whoosh", r: 161.8, vol: 0.25 }, { src: "carimbo", r: 166.9, vol: 0.55 }, { src: "whoosh", r: 167.6, vol: 0.25 }, { src: "carimbo", r: 168.0, vol: 0.4 },
    { src: "whoosh", r: 171.8, vol: 0.25 }, { src: "whoosh", r: 176.1, vol: 0.25 }, { src: "whoosh", r: 179.1, vol: 0.25 }, { src: "whoosh", r: 182.3, vol: 0.25 },
    { src: "tique", r: 182.9, vol: 0.35 }, { src: "whoosh", r: 187.2, vol: 0.25 }, { src: "braam", r: 189.1, vol: 1.0 }, { src: "sub", r: 189.1, vol: 0.8 },
    { src: "whoosh", r: 190.2, vol: 0.25 }, { src: "impacto", r: 192.6, vol: 0.5 }, { src: "whoosh", r: 194.0, vol: 0.25 }, { src: "braam", r: 199.0, vol: 0.6 },
  ],
});

const CR = {
  wyff: "Reprodução · WYFF News 4 (arquivo, 1994)",
  cbs: "Reprodução · CBS News (arquivo)",
  arq: "Reprodução · arquivo de TV (1994)",
  rua: "Union (SC) · Reprodução · YouTube",
  abc: "Reprodução · ABC News",
  ap: "Reprodução · AP",
  wltx: "Reprodução · News 19 WLTX",
  today: "Reprodução · TODAY / NBC",
};

const BUSCA: [number, string][] = [[67.7, "VOLUNTÁRIOS"], [68.6, "HELICÓPTEROS"], [69.5, "MERGULHADORES"]];
const LAGO: [number, string][] = [[113.5, "DESCEU DO CARRO"], [114.6, "SOLTOU O FREIO DE MÃO"], [116.2, "DEIXOU O CARRO DESCER"]];
const FILHOS: [number, string, string][] = [[36.2, "3", "ANOS · MICHAEL"], [38.0, "14", "MESES · ALEX"]];

export const Susan: React.FC = () => (
  <Reel ctx={ctxSs}>
    {/* ═══ GANCHO ═══ */}
    <Plano r={[-0.2, 3.1]} forte>
      <FotoCheia src="ss-choro94" r={[-0.2, 3.1]} credito={CR.wyff} pos="40% 40%" zoom={[1.15, 1.28]} a={0.45} />
      <Titulo r={0.0} top={300} size={170}>9 DIAS</Titulo>
      <Rotulo r={1.4} texto="DURANTE NOVE DIAS" top={500} size={48} cor={C.fita} />
    </Plano>
    <Plano r={[3.1, 7.6]}>
      <FotoCheia src="ss-casal" r={[3.1, 7.6]} credito={CR.wyff} pos="65% 40%" zoom={[1.1, 1.25]} a={0.35} />
      <Titulo r={3.2} top={290} size={84}>UMA MÃE CHOROU NA TV</Titulo>
      <Faixa r={4.9} texto="PEDINDO OS FILHOS DE VOLTA" top={500} size={56} />
    </Plano>
    <Plano r={[7.6, 11.3]}>
      <FotoCheia src="ss-multidao94" r={[7.6, 11.3]} credito={CR.wyff} pos="55% 40%" zoom={[1.05, 1.18]} a={0.45} />
      <Titulo r={7.7} top={290} size={80}>OS EUA INTEIROS PROCURARAM</Titulo>
      <Faixa r={10.1} texto="DOIS MENINOS" top={500} size={66} />
    </Plano>
    <Plano r={[11.3, 15.7]}>
      <Tremor r={11.3} forca={16}><FotoCheia src="ss-susan94" r={[11.3, 15.7]} credito={CR.wyff} pos="45% 30%" zoom={[1.2, 1.05]} a={0.4} pb={0.5} /></Tremor>
      <Titulo r={11.3} top={300} size={100}>SÓ QUE ELA SABIA</Titulo>
      <Selo r={13.6} texto="ONDE ELES ESTAVAM" y={620} rot={-5} size={80} />
    </Plano>
    <Flash r={11.3} forte />
    <Plano r={[15.7, 20.5]}>
      <FotoCheia src="ss-ap26" r={[15.7, 20.5]} credito={CR.ap} pos="50% 30%" zoom={[1.05, 1.15]} a={0.4} />
      <Rotulo r={16.6} texto="MAIS DE 30 ANOS DEPOIS" top={290} size={50} cor={C.fita} />
      <Faixa r={18.6} texto="O CASO VOLTOU PRAS MANCHETES" top={380} size={56} />
    </Plano>

    {/* ═══ 1994 ═══ */}
    <Plano r={[20.5, 25.0]}>
      <Largo src="ss-estrada" r={[20.5, 25.0]} credito={CR.rua} ar={1100 / 720} top={620} pb={0.6} />
      <Rotulo r={20.5} texto="PRA ENTENDER, A GENTE VOLTA PRA" top={280} size={40} cor={C.fita} />
      <Titulo r={22.8} top={360} size={200}>1994</Titulo>
    </Plano>
    <Plano r={[25.0, 28.4]}>
      <FotoCheia src="ss-union" r={[25.0, 28.4]} credito={CR.rua} zoom={[1.05, 1.18]} a={0.35} />
      <Titulo r={25.0} top={290} size={130}>UNION</Titulo>
      <Rotulo r={26.0} texto="CIDADE PEQUENA · CAROLINA DO SUL" top={450} size={42} cor={C.fita} />
    </Plano>
    <Plano r={[28.4, 31.1]}>
      <Retrato src="ss-susan94" r={[28.4, 31.1]} credito={CR.wyff} top={420} w={820} ar={1200 / 720} pos="45% 30%" zoom={0.1} />
      <Faixa r={28.4} texto="SUSAN SMITH" top={280} size={80} />
      <Pop r={29.7} style={{ left: 640, top: 900 }}><Chip texto="23 ANOS" fundo={C.fita} size={60} /></Pop>
    </Plano>
    <Plano r={[31.1, 34.2]}>
      <FotoCheia src="ss-casal" r={[31.1, 34.2]} credito={CR.wyff} pos="45% 40%" zoom={[1.15, 1.05]} a={0.35} />
      <Rotulo r={31.1} texto="CASADA COM O DAVID" top={290} size={52} cor={C.fita} />
      <Selo r={33.6} texto="SEPARADOS" y={500} rot={-6} size={110} />
    </Plano>
    <Plano r={[34.2, 37.9]}>
      <FotoCheia src="ss-casal" r={[34.2, 37.9]} credito={CR.wyff} pos="30% 40%" zoom={[1.3, 1.4]} a={0.6} pb={0.6} />
      <Rotulo r={34.2} texto="DOIS FILHOS" top={270} size={56} cor={C.fita} />
      <Par itens={FILHOS} top={380} />
    </Plano>
    <Plano r={[37.9, 40.2]}>
      <FotoCheia src="ss-multidao94" r={[37.9, 40.2]} credito={CR.wyff} pos="60% 40%" zoom={[1.3, 1.4]} a={0.6} pb={0.6} />
      <Rotulo r={34.2} texto="DOIS FILHOS" top={270} size={56} cor={C.fita} />
      <Par itens={FILHOS} top={380} />
    </Plano>

    {/* ═══ A NOITE DE 25 DE OUTUBRO ═══ */}
    <Plano r={[40.2, 43.5]}>
      <FotoCheia src="ss-noite" r={[40.2, 43.5]} credito={CR.wyff} zoom={[1.1, 1.2]} noite a={0.3} />
      <Calendario r={40.8} dia="25" mes="OUT" sub="1994 · À NOITE" top={260} />
    </Plano>
    <Plano r={[43.5, 46.3]}>
      <FotoCheia src="ss-noite" r={[43.5, 46.3]} credito={CR.wyff} pos="80% 50%" zoom={[1.35, 1.45]} noite a={0.4} />
      <Rotulo r={43.5} texto="ELA BATE NA PORTA DE UMA CASA" top={290} size={42} cor={C.fita} />
      <Faixa r={44.1} texto="CHORANDO, DESESPERADA" top={380} size={62} />
    </Plano>
    <Plano r={[46.3, 50.4]}>
      <FotoCheia src="ss-semaforo" r={[46.3, 50.4]} credito={CR.rua} pos="60% 50%" zoom={[1.1, 1.2]} noite a={0.55} />
      <Semaforo r={46.4} amarelo={47.6} vermelho={48.2} x={780} top={660} />
      <Rotulo r={46.7} texto="CONTA QUE PAROU" top={300} size={44} cor={C.fita} />
      <Titulo r={47.6} top={370} size={70}>NUM SEMÁFORO VERMELHO</Titulo>
      <Faixa r={49.0} texto="CRUZAMENTO VAZIO" top={540} size={56} />
    </Plano>
    <Plano r={[50.4, 52.8]}>
      <Tremor r={50.8}><FotoCheia src="ss-estrada" r={[50.4, 52.8]} credito={CR.rua} zoom={[1.2, 1.32]} noite a={0.55} pb={0.6} /></Tremor>
      <Titulo r={50.8} top={300} size={96}>UM HOMEM ARMADO</Titulo>
      <Rotulo r={51.5} texto="ENTROU NO CARRO" top={520} size={50} cor={C.fita} />
    </Plano>
    <Flash r={50.8} />
    <Plano r={[52.8, 55.6]}>
      <FotoCheia src="ss-estrada" r={[52.8, 55.6]} credito={CR.rua} pos="70% 50%" zoom={[1.35, 1.5]} noite a={0.5} pb={0.6} />
      <Rotulo r={52.8} texto="MANDOU ELA DESCER" top={300} size={50} cor={C.fita} />
      <Faixa r={54.1} texto="E FUGIU COM O CARRO" top={390} size={66} />
    </Plano>
    <Plano r={[55.6, 59.7]}>
      <FotoCheia src="ss-noite" r={[55.6, 59.7]} credito={CR.wyff} pos="30% 50%" zoom={[1.4, 1.5]} noite a={0.45} />
      <Titulo r={55.8} top={300} size={86}>COM OS DOIS MENINOS</Titulo>
      <Rotulo r={57.3} texto="PRESOS NAS CADEIRINHAS" top={520} size={46} cor={C.fita} />
      <Rotulo r={58.4} texto="NO BANCO DE TRÁS" top={590} size={46} />
    </Plano>
    <Plano r={[59.7, 63.1]}>
      <FotoCheia src="ss-noite" r={[59.7, 63.1]} credito={CR.wyff} pos="45% 50%" zoom={[1.5, 1.6]} noite a={0.5} />
      <Rotulo r={59.7} texto="ELA DESCREVE O HOMEM" top={260} size={48} cor={C.fita} />
      <Bilhete r={60.3} linhas={["SUSPEITO:", "HOMEM NEGRO,", "DE BONÉ"]} top={360} vel={26} />
    </Plano>

    {/* ═══ O PAÍS PAROU ═══ */}
    <Plano r={[63.1, 67.7]}>
      <FotoCheia src="ss-multidao94" r={[63.1, 67.7]} credito={CR.wyff} pos="40% 40%" zoom={[1.05, 1.2]} a={0.45} />
      <Titulo r={63.3} top={290} size={110}>O PAÍS PAROU</Titulo>
      <Rotulo r={64.7} texto="O RETRATO FALADO EM TODOS OS CANAIS" top={450} size={38} cor={C.fita} />
    </Plano>
    <Plano r={[67.7, 72.0]}>
      <FotoCheia src="ss-imprensa" r={[67.7, 72.0]} credito={CR.arq} pos="40% 40%" zoom={[1.1, 1.22]} a={0.55} />
      <Rotulo r={67.7} texto="PROCURARAM OS MENINOS" top={260} size={48} cor={C.fita} />
      <Provas itens={BUSCA} top={350} />
    </Plano>
    <Plano r={[72.0, 75.5]}>
      <FotoCheia src="ss-choro94" r={[72.0, 75.5]} credito={CR.wyff} pos="35% 40%" zoom={[1.05, 1.15]} a={0.35} />
      <Rotulo r={72.0} texto="AO LADO DO MARIDO" top={290} size={50} cor={C.fita} />
      <Faixa r={73.6} texto="ELA IA À TELEVISÃO" top={370} size={66} />
    </Plano>
    <Plano r={[75.5, 78.2]}>
      <FotoCheia src="ss-casal" r={[75.5, 78.2]} credito={CR.wyff} pos="72% 35%" zoom={[1.4, 1.5]} a={0.35} />
      <Rotulo r={75.5} texto="PEDINDO AO SEQUESTRADOR" top={290} size={46} cor={C.fita} />
      <Titulo r={76.3} top={360} size={80}>QUE DEVOLVESSE OS FILHOS</Titulo>
    </Plano>
    <Plano r={[78.2, 80.9]}>
      <FotoCheia src="ss-union" r={[78.2, 80.9]} credito={CR.rua} pos="30% 50%" zoom={[1.2, 1.3]} a={0.5} pb={0.5} />
      <Rotulo r={78.2} texto="E NA CIDADE" top={290} size={50} cor={C.fita} />
      <Titulo r={79.4} top={360} size={100}>HOMENS NEGROS</Titulo>
    </Plano>
    <Plano r={[80.9, 83.8]}>
      <FotoCheia src="ss-semaforo" r={[80.9, 83.8]} credito={CR.rua} pos="30% 50%" zoom={[1.2, 1.3]} a={0.5} pb={0.5} />
      <Rotulo r={80.9} texto="PASSARAM A SER PARADOS" top={290} size={46} cor={C.fita} />
      <Faixa r={81.8} texto="E OLHADOS COM DESCONFIANÇA" top={370} size={56} />
    </Plano>

    {/* ═══ O XERIFE E O SEMÁFORO ═══ */}
    <Plano r={[83.8, 87.9]}>
      <Retrato src="ss-xerife" r={[83.8, 87.9]} credito={CR.wyff} top={400} w={860} ar={1280 / 720} pos="50% 30%" zoom={0.1} />
      <Rotulo r={83.8} texto="MAS O XERIFE" top={250} size={50} cor={C.fita} />
      <Faixa r={84.5} texto="HOWARD WELLS" top={940} size={72} />
      <Rotulo r={85.3} texto="PERCEBEU QUE A HISTÓRIA NÃO FECHAVA" top={1080} size={38} />
    </Plano>
    <Plano r={[87.9, 94.3]}>
      <FotoCheia src="ss-semaforo" r={[87.9, 94.3]} credito={CR.rua} pos="55% 50%" zoom={[1.05, 1.18]} noite a={0.6} />
      <Semaforo r={87.95} amarelo={90.8} vermelho={91.4} carro={91.6} x={780} top={660} />
      <Rotulo r={88.0} texto="AQUELE SEMÁFORO" top={290} size={44} cor={C.fita} />
      <Titulo r={90.1} top={360} size={68}>SÓ FICA VERMELHO</Titulo>
      <Faixa r={91.4} texto="QUANDO CHEGA OUTRO CARRO" top={540} size={50} />
    </Plano>
    <Plano r={[94.3, 97.4]}>
      <Largo src="ss-estrada" r={[94.3, 97.4]} credito={CR.rua} ar={1100 / 720} top={640} />
      <Titulo r={94.5} top={290} size={92}>E ELA JURAVA</Titulo>
      <Selo r={96.0} texto="NÃO TINHA NINGUÉM" y={500} rot={-5} size={74} />
    </Plano>
    <Plano r={[97.4, 101.6]}>
      <FotoCheia src="ss-xerife2" r={[97.4, 101.6]} credito={CR.wyff} pos="45% 35%" zoom={[1.1, 1.2]} a={0.55} />
      <Calendario r={97.6} dia="3" mes="NOV" sub="NONO DIA · A SÓS COM O XERIFE" top={260} />
    </Plano>
    <Plano r={[101.6, 105.5]}>
      <FotoCheia src="ss-semaforo" r={[101.6, 105.5]} credito={CR.rua} pos="70% 50%" zoom={[1.3, 1.4]} a={0.6} pb={0.8} />
      <Rotulo r={101.6} texto="ELE DISSE QUE SABIA:" top={290} size={50} cor={C.fita} />
      <Titulo r={103.1} top={370} size={70}>A HISTÓRIA DO SEMÁFORO</Titulo>
      <Selo r={104.4} texto="ERA MENTIRA" y={640} rot={-6} size={110} />
    </Plano>
    <Plano r={[105.5, 109.1]}>
      <Retrato src="ss-escolta" r={[105.5, 109.1]} credito={CR.cbs} top={380} w={560} ar={670 / 720} pos="50% 30%" />
      <Selo r={105.8} texto="ELA CONFESSOU" y={300} rot={-5} size={86} />
      <Faixa r={107.1} texto="NÃO EXISTIA SEQUESTRADOR" top={1020} size={56} />
    </Plano>
    <Flash r={105.8} forte />

    {/* ═══ O QUE ACONTECEU ═══ */}
    <Plano r={[109.1, 113.5]}>
      <Largo src="ss-lago" r={[109.1, 113.5]} credito={CR.wyff} ar={1024 / 400} top={640} />
      <Rotulo r={109.1} texto="NAQUELA NOITE, ELA MESMA DIRIGIU ATÉ O" top={280} size={36} cor={C.fita} />
      <Titulo r={111.7} top={350} size={86}>LAGO JOHN D. LONG</Titulo>
    </Plano>
    <Plano r={[113.5, 116.2]}>
      <FotoCheia src="ss-lago" r={[113.5, 116.2]} credito={CR.wyff} zoom={[1.1, 1.2]} a={0.6} pb={0.6} />
      <Provas itens={LAGO} top={320} />
    </Plano>
    <Plano r={[116.2, 119.1]}>
      <FotoCheia src="ss-noite" r={[116.2, 119.1]} credito={CR.wyff} pos="60% 50%" zoom={[1.2, 1.3]} noite a={0.5} />
      <Provas itens={LAGO} top={320} />
      <Rotulo r={117.4} texto="PRA DENTRO DA ÁGUA" top={700} size={50} cor={C.fita} />
    </Plano>
    <Plano r={[119.1, 122.3]}>
      <Largo src="ss-carro" r={[119.1, 122.3]} credito={CR.wyff} ar={1280 / 720} top={620} pb={1} />
      <Titulo r={119.2} top={290} size={86}>OS DOIS MENINOS</Titulo>
      <Rotulo r={119.9} texto="AINDA ESTAVAM NAS CADEIRINHAS" top={410} size={42} cor={C.fita} />
    </Plano>
    <Flash r={119.1} />

    {/* ═══ O MOTIVO ═══ */}
    <Plano r={[122.3, 125.5]}>
      <FotoCheia src="ss-susan94" r={[122.3, 125.5]} credito={CR.wyff} pos="45% 30%" zoom={[1.1, 1.2]} a={0.5} pb={1} />
      <Titulo r={122.5} top={300} size={120}>O MOTIVO?</Titulo>
      <Rotulo r={123.6} texto="DIAS ANTES..." top={460} size={50} cor={C.fita} />
    </Plano>
    <Plano r={[125.5, 129.8]}>
      <FotoCheia src="ss-union" r={[125.5, 129.8]} credito={CR.rua} pos="60% 50%" zoom={[1.2, 1.3]} a={0.6} pb={0.5} />
      <Rotulo r={125.5} texto="ELA RECEBEU UMA CARTA" top={280} size={48} cor={C.fita} />
      <Titulo r={126.3} top={350} size={76}>DE UM HOMEM RICO DA CIDADE</Titulo>
      <Rotulo r={127.9} texto="POR QUEM ESTAVA APAIXONADA" top={560} size={42} />
    </Plano>
    <Plano r={[129.8, 133.5]}>
      <FotoCheia src="ss-casal" r={[129.8, 133.5]} credito={CR.wyff} pos="70% 40%" zoom={[1.3, 1.4]} a={0.65} pb={0.8} />
      <Rotulo r={129.8} texto="NA CARTA, ELE TERMINAVA TUDO" top={280} size={44} cor={C.fita} />
      <Rotulo r={131.8} texto="E DIZIA QUE" top={360} size={44} />
      <Selo r={132.3} texto="NÃO QUERIA FILHOS" y={540} rot={-5} size={78} />
    </Plano>
    <Plano r={[133.5, 138.9]}>
      <FotoCheia src="ss-imprensa" r={[133.5, 138.9]} credito={CR.arq} pos="45% 40%" zoom={[1.1, 1.25]} a={0.6} />
      <Pop r={133.6} style={{ left: 90, top: 280 }}><Chip texto="PROMOTORIA" fundo={C.lacre} cor={C.osso} size={50} /></Pop>
      <Titulo r={134.9} top={380} size={76}>FOI POR ISSO</Titulo>
      <Pop r={135.9} style={{ left: 90, top: 560 }}><Chip texto="DEFESA" size={50} /></Pop>
      <Faixa r={137.7} texto="ELA ESTAVA EM DEPRESSÃO" top={660} size={56} />
    </Plano>
    <Plano r={[138.9, 144.4]}>
      <FotoCheia src="ss-lago" r={[138.9, 144.4]} credito={CR.wyff} pos="30% 50%" zoom={[1.2, 1.35]} a={0.6} pb={0.8} />
      <Rotulo r={138.9} texto="SEGUNDO A DEFESA, FOI AO LAGO" top={280} size={42} cor={C.fita} />
      <Titulo r={139.8} top={350} size={76}>PRA MORRER JUNTO</Titulo>
      <Rotulo r={141.7} texto="E NO ÚLTIMO SEGUNDO" top={540} size={44} />
      <Faixa r={142.7} texto="SAIU DO CARRO" top={610} size={62} />
    </Plano>

    {/* ═══ O JULGAMENTO ═══ */}
    <Plano r={[144.4, 147.4]}>
      <Retrato src="ss-escolta" r={[144.4, 147.4]} credito={CR.cbs} top={480} w={560} ar={670 / 720} pos="50% 30%" rot={-1} />
      <Titulo r={144.4} top={280} size={100}>JULHO DE 1995</Titulo>
    </Plano>
    <Plano r={[147.4, 152.4]}>
      <FotoCheia src="ss-imprensa" r={[147.4, 152.4]} credito={CR.arq} pos="60% 40%" zoom={[1.2, 1.32]} a={0.6} pb={0.6} />
      <Rotulo r={147.4} texto="O JÚRI LEVA" top={280} size={50} cor={C.fita} />
      <Titulo r={148.0} top={350} size={86}>2 HORAS E MEIA</Titulo>
      <Rotulo r={149.4} texto="PRA CONDENAR PELOS DOIS ASSASSINATOS" top={480} size={36} />
      <Selo r={150.7} texto="CULPADA" y={700} rot={-6} size={120} />
    </Plano>
    <Flash r={150.7} />
    <Plano r={[152.4, 154.6]}>
      <FotoCheia src="ss-escolta" r={[152.4, 154.6]} credito={CR.cbs} pos="50% 25%" zoom={[1.1, 1.2]} a={0.55} pb={0.6} />
      <Rotulo r={152.4} texto="MAS RECUSA A" top={300} size={50} cor={C.fita} />
      <Selo r={153.4} texto="PENA DE MORTE" y={480} rot={-5} size={96} />
      <Risco r={153.9} y={472} w={820} />
    </Plano>
    <Plano r={[154.6, 159.6]}>
      <Retrato src="ss-presa" r={[154.6, 159.6]} credito={CR.today} top={460} w={520} ar={520 / 720} pos="50% 30%" />
      <Faixa r={155.0} texto="PRISÃO PERPÉTUA" top={270} size={76} />
      <Rotulo r={156.5} texto="PODE PEDIR LIBERDADE APÓS 30 ANOS" top={1180} size={36} cor={C.fita} />
    </Plano>

    {/* ═══ OS 30 ANOS CHEGARAM ═══ */}
    <Plano r={[159.6, 161.8]}>
      <FotoCheia src="ss-sala" r={[159.6, 161.8]} credito={CR.ap} zoom={[1.1, 1.2]} a={0.5} />
      <Contador r={159.8} ate={160.6} valor={30} sufixo=" ANOS" top={300} size={160} cor={C.fita} />
      <Faixa r={160.7} texto="CHEGARAM" top={490} size={66} />
    </Plano>
    <Plano r={[161.8, 167.6]}>
      <Largo src="ss-video24" r={[161.8, 167.6]} credito={CR.abc} ar={1280 / 560} top={640} />
      <Rotulo r={161.8} texto="NOVEMBRO DE 2024" top={260} size={52} cor={C.fita} />
      <Titulo r={164.2} top={330} size={76}>PRIMEIRO PEDIDO</Titulo>
      <Selo r={166.9} texto="NEGADO" x={760} y={1080} rot={-8} size={110} />
    </Plano>
    <Plano r={[167.6, 171.8]}>
      <FotoCheia src="ss-ap26" r={[167.6, 171.8]} credito={CR.ap} pos="50% 30%" zoom={[1.2, 1.3]} a={0.6} />
      <Calendario r={167.8} dia="19" mes="NOV" sub="2026 · ELA TENTA DE NOVO" top={260} />
    </Plano>
    <Plano r={[171.8, 176.1]}>
      <Largo src="ss-ap26" r={[171.8, 176.1]} credito={CR.ap} ar={980 / 520} top={600} />
      <Rotulo r={171.8} texto="POR VÍDEO, DE DENTRO DA PRISÃO" top={280} size={42} cor={C.fita} />
      <Faixa r={174.5} texto="PEDIU DESCULPAS" top={370} size={70} />
    </Plano>
    <Plano r={[176.1, 179.1]}>
      <Retrato src="ss-david-hoje" r={[176.1, 179.1]} credito={CR.today} top={480} w={1000} ar={1280 / 560} pos="40% 40%" zoom={0.1} />
      <Rotulo r={176.1} texto="O EX-MARIDO" top={260} size={50} cor={C.fita} />
      <Faixa r={177.1} texto="DAVID SMITH" top={330} size={72} />
      <Rotulo r={177.9} texto="O PAI DOS MENINOS" top={1020} size={46} />
    </Plano>
    <Plano r={[179.1, 182.3]}>
      <FotoCheia src="ss-david26" r={[179.1, 182.3]} credito={CR.wltx} pos="50% 40%" zoom={[1.1, 1.2]} a={0.45} />
      <Rotulo r={179.1} texto="ESTAVA LÁ PRA PEDIR" top={290} size={48} cor={C.fita} />
      <Titulo r={180.4} top={360} size={80}>QUE ELA CONTINUE PRESA</Titulo>
    </Plano>
    <Plano r={[182.3, 187.2]}>
      <FotoCheia src="ss-familia" r={[182.3, 187.2]} credito={CR.ap} pos="50% 40%" zoom={[1.05, 1.18]} a={0.5} />
      <Contador r={182.5} ate={183.5} valor={10000} prefixo="+" top={290} size={170} cor={C.fita} />
      <Rotulo r={183.5} texto="PESSOAS ASSINARAM UMA PETIÇÃO" top={480} size={42} />
      <Faixa r={185.5} texto="CONTRA A SOLTURA" top={560} size={62} />
    </Plano>
    <Plano r={[187.2, 190.2]}>
      <FotoCheia src="ss-sala" r={[187.2, 190.2]} credito={CR.ap} pos="40% 50%" zoom={[1.2, 1.3]} a={0.55} />
      <Rotulo r={187.2} texto="A DECISÃO FOI UNÂNIME" top={300} size={52} cor={C.fita} />
      <Selo r={189.1} texto="NEGADO" y={540} rot={-7} size={150} />
    </Plano>
    <Flash r={189.1} forte />
    <Plano r={[190.2, 194.0]}>
      <Retrato src="ss-presa" r={[190.2, 194.0]} credito={CR.today} top={560} w={440} ar={520 / 720} pos="50% 30%" pb={() => 0.8} />
      <Rotulo r={190.2} texto="A PRÓXIMA CHANCE JÁ TEM DATA" top={260} size={44} cor={C.fita} />
      <Titulo r={192.6} top={340} size={180}>2028</Titulo>
    </Plano>
    <Plano r={[194.0, 199.0]}>
      <FotoCheia src="ss-david-sala" r={[194.0, 199.0]} credito={CR.wyff.replace(" (arquivo, 1994)", "")} pos="50% 40%" zoom={[1.05, 1.18]} a={0.5} />
      <Rotulo r={194.0} texto="A CADA DOIS ANOS" top={290} size={52} cor={C.fita} />
      <Faixa r={195.5} texto="ESSA FAMÍLIA REVIVE TUDO" top={380} size={60} />
      <Rotulo r={197.5} texto="OUTRA VEZ" top={500} size={50} />
    </Plano>

    {/* ═══ FECHAMENTO ═══ */}
    <Plano r={[199.0, 201.8]}>
      <FotoCheia src="ss-lago" r={[199.0, 201.8]} credito={CR.wyff} zoom={[1.2, 1.1]} a={0.55} pb={0.6} />
      <Titulo r={199.0} top={360} size={80}>O CASO SUSAN SMITH</Titulo>
      <Faixa r={199.1} texto="PRÓXIMO CASO NO PERFIL" top={700} size={54} />
      <Rotulo r={200.7} texto="SEGUE O ÁLIBI" top={820} size={58} />
    </Plano>
  </Reel>
);
