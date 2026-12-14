import React from "react";
import palavras from "../../public/palavras-us-cb.json";
import { Carimbo, Faixa, Plano, Reel, Rotulo, Titulo, mkCtx } from "../kit";
import { Bloco, Card, Cita, Divide, Etapas, Fundo, Marca, Mold, Nome, Numeros, Onda, Rebobina, SLOT, SLOT2, Selo, Tarja } from "./tele";

// ÁLIBI · CRAIG BELL (chefe de polícia de Elko New Market, morto em 4/12/2026, Minneapolis). Formato telejornal. Voz: James (ElevenLabs).
// Acusações sempre atribuídas ("segundo a promotoria/acusação"). Sem som de tiro. Imagens: reprodução de reportagens, recortadas sem logos.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxCB = mkCtx({
  caso: "", audio: "us-cb-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 207.25, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(emergência|mãos|luta|tiros|baleado|chefe|folga|casa|dezembro|minneapolis|álibi|55|gerente|2010|2024|aposentado|neve|escuro|vizinho|arrombar|rendeu|segundo|vigia|buzinou|correu|caído|hospital|caçada|cercas|lixeira|hora|invadiu|verde|garagem|dna|jesdel|24|homicídio|milhões|machado|furto|11|35|mexicano|deportação|moriarty|recusou|igreja|logan|coração|ninguém)/i,
  sfx: [],
});
export const FIM_CB = ctxCB.FIM_VOZ;

const blocos: Bloco[] = [
  { r: 0.0, sec: "CASO REAL · MINNESOTA, EUA", txt: "Chefe de polícia é morto na porta de casa depois de flagrar ladrões", fonte: "Reprodução · Polícia de Elko New Market / TV local · Fontes: KSTP, AP" },
  { r: 23.2, sec: "A VOLTA NO TEMPO", txt: "Minneapolis, EUA · sexta-feira, 4 de dezembro, começo da manhã", fonte: "Reprodução · TV local" },
  { r: 34.6, sec: "ÁLIBI", txt: "Casos reais, com base no que a polícia e a imprensa apuraram", fonte: "" },
  { r: 44.0, sec: "QUEM ERA CRAIG BELL", txt: "Ex-gerente, entrou na polícia em 2010 e virou chefe em 2024", fonte: "Reprodução · Polícia de Elko New Market · Fontes: Fox 6, AP" },
  { r: 76.9, sec: "A MANHÃ DO CRIME", txt: "Chefe rende suspeito que tentava arrombar o carro dele, segundo a promotoria", fonte: "Reprodução · TV local · Fontes: KSTP, Fox 9" },
  { r: 110.8, sec: "A CAÇADA", txt: "Segundo a acusação, suspeito pulou cercas, se escondeu numa lixeira e invadiu uma casa", fonte: "Reprodução · TV local · Fontes: Fox 9, KSTP" },
  { r: 140.1, sec: "O SUSPEITO", txt: "Jesdel Rodriguez Nicholas, 24 anos, é acusado de homicídio", fonte: "Reprodução · Hennepin County / imprensa · Fontes: KSTP, Fox 9" },
  { r: 162.9, sec: "A DISPUTA", txt: "Governo pede deportação; promotora quer o julgamento nos EUA", fonte: "Reprodução · imprensa · Fontes: Fox 9, AP" },
  { r: 189.2, sec: "A DESPEDIDA", txt: "Centenas de policiais se despedem do chefe Craig Bell", fonte: "Reprodução · imprensa · Fontes: AP" },
];

const AR: Record<string, number> = { "us-cb-altar": 1.64, "us-cb-bca": 2.62, "us-cb-bell1": 1.84, "us-cb-bell2": 1.57, "us-cb-bell3": 1.82, "us-cb-bell4": 0.78, "us-cb-casual": 0.89,
  "us-cb-flag": 2.08, "us-cb-machado": 1.03, "us-cb-mem1": 2.23, "us-cb-mem2": 2.87, "us-cb-mem3": 2.03, "us-cb-moriarty": 0.98, "us-cb-moriarty2": 2.22, "us-cb-night": 1.78,
  "us-cb-presser": 2.62, "us-cb-proc": 2.62, "us-cb-susp": 1.15, "us-cb-susp2": 1.5 };
const M: React.FC<{ s: string; r: [number, number]; pos?: string; z?: [number, number]; dx?: number; pb?: number; escuro?: number }> = ({ s, ...p }) => <Mold src={`us-cb-${s}`} ar={AR[`us-cb-${s}`]} {...p} />;
const F: React.FC<{ s: string; r: [number, number]; a?: number; pos?: string }> = ({ s, ...p }) => <Fundo src={`us-cb-${s}`} {...p} />;
const fuga = [
  { r: 117.2, t: "PULOU CERCAS", s: "armado, segundo a acusação" },
  { r: 119.5, t: "LIXEIRA", s: "escondido por mais de 1 hora" },
  { r: 123.3, t: "CASA INVADIDA", s: "levou uma jaqueta verde" },
  { r: 133.3, t: "GARAGEM", s: "achado ferido, dentro de um carro" },
];
const carreira = [
  { r: 50.4, t: "GERENTE", s: "10 anos, formado em administração" },
  { r: 57.0, t: "2010 · ENTRA NA POLÍCIA", s: "Elko New Market" },
  { r: 64.1, t: "2024 · VIRA CHEFE", s: "" },
];
const lados = { a: { r: 177.8, tit: "GOVERNO DOS EUA", txt: "Entregar para deportação" }, b: { r: 185.2, tit: "PROMOTORA", txt: "Julgar pelo crime ali mesmo" } };

export const CraigBell: React.FC = () => (
  <Reel ctx={ctxCB}>
    {/* 1 · GANCHO */}
    <Plano r={[0.0, 6.1]} forte>
      <F s="night" r={[0.0, 6.1]} a={0.62} />
      <Onda r={0.0} />
      <Faixa r={4.2} texto="MÃOS PRA CIMA" top={SLOT} size={56} />
    </Plano>
    <Plano r={[6.1, 10.2]}>
      <F s="night" r={[6.1, 10.2]} a={0.7} pos="30% 50%" />
      <Onda r={6.1} corta={9.25} />
      <Card r={7.4} texto="UMA LUTA" size={42} top={SLOT - 30} />
      <Faixa r={9.1} texto="TRÊS TIROS" top={SLOT2 + 20} size={56} />
    </Plano>
    <Plano r={[10.2, 15.2]}>
      <M s="night" r={[10.2, 15.2]} z={[1.0, 1.12]} />
      <Rotulo r={10.3} texto="E LOGO EM SEGUIDA, O PRÓPRIO POLICIAL:" top={SLOT} size={28} />
      <Faixa r={13.0} texto="AVISOU QUE FOI BALEADO" top={SLOT2} size={46} />
    </Plano>
    <Plano r={[15.2, 19.3]}>
      <M s="bell1" r={[15.2, 19.3]} z={[1.0, 1.1]} />
      <Nome r={16.0} nome="CHEFE DE POLÍCIA" cargo="de uma cidade inteira" />
    </Plano>
    <Plano r={[19.3, 23.2]}>
      <M s="mem1" r={[19.3, 23.2]} dx={60} />
      <Faixa r={20.0} texto="DE FOLGA, NA PORTA DE CASA" top={SLOT} size={46} />
    </Plano>

    {/* 2 · A VOLTA NO TEMPO */}
    <Plano r={[23.2, 26.3]}>
      <F s="night" r={[23.2, 26.3]} a={0.6} pos="70% 50%" />
      <Rebobina r={23.3} de={11} ate={4} fmt={(n) => `${n} DEZ`} sub="SEXTA-FEIRA · COMEÇO DA MANHÃ" />
    </Plano>
    <Plano r={[26.3, 30.6]}>
      <M s="night" r={[26.3, 30.6]} pb={0.2} dx={-70} />
      <Card r={27.6} texto="SEXTA · 4 DE DEZEMBRO" size={46} />
      <Rotulo r={28.2} texto="AINDA ESCURO" top={SLOT2 + 50} size={30} />
    </Plano>
    <Plano r={[30.6, 34.6]}>
      <M s="bca" r={[30.6, 34.6]} z={[1.0, 1.1]} />
      <Titulo r={31.4} top={SLOT - 10} size={80}>Minneapolis</Titulo>
      <Rotulo r={32.4} texto="MINNESOTA · ESTADOS UNIDOS" top={SLOT2 + 50} size={30} />
    </Plano>

    {/* 3 · APRESENTAÇÃO */}
    <Plano r={[34.6, 40.0]}>
      <F s="proc" r={[34.6, 40.0]} a={0.8} />
      <Marca r={35.0} />
    </Plano>
    <Plano r={[40.0, 44.0]}>
      <M s="presser" r={[40.0, 44.0]} dx={60} />
      <Card r={40.2} texto="POLÍCIA · PROMOTORIA · IMPRENSA" size={38} />
    </Plano>

    {/* 4 · QUEM ERA CRAIG BELL */}
    <Plano r={[44.0, 48.5]}>
      <M s="bell2" r={[44.0, 48.5]} z={[1.0, 1.1]} />
      <Nome r={44.2} nome="CRAIG BELL · 55 ANOS" cargo="chefe de polícia de Elko New Market" />
    </Plano>
    <Plano r={[48.5, 52.4]}>
      <F s="casual" r={[48.5, 52.4]} a={0.78} pos="50% 30%" />
      <Etapas itens={carreira} />
    </Plano>
    <Plano r={[52.4, 56.9]}>
      <M s="casual" r={[52.4, 56.9]} z={[1.0, 1.12]} pos="50% 30%" />
      <Card r={53.6} texto="VOLUNTÁRIO NA PATRULHA AQUÁTICA" size={38} />
    </Plano>
    <Plano r={[56.9, 60.5]}>
      <F s="bell4" r={[56.9, 60.5]} a={0.78} pos="50% 25%" />
      <Etapas itens={carreira} />
    </Plano>
    <Plano r={[60.5, 63.9]}>
      <M s="mem1" r={[60.5, 63.9]} dx={-60} />
      <Card r={60.6} texto="ELKO NEW MARKET · PERTO DE MINNEAPOLIS" size={34} />
    </Plano>
    <Plano r={[63.9, 65.7]}>
      <F s="bell3" r={[63.9, 65.7]} a={0.78} />
      <Etapas itens={carreira} />
    </Plano>
    <Plano r={[65.7, 72.1]}>
      <M s="bell1" r={[65.7, 72.1]} z={[1.12, 1.0]} />
      <Rotulo r={65.8} texto="SEGUNDO UM COLEGA" top={SLOT} size={32} />
      <Faixa r={67.6} texto="JÁ PODIA TER SE APOSENTADO" top={SLOT2} size={46} />
    </Plano>
    <Plano r={[72.1, 76.9]}>
      <M s="bell4" r={[72.1, 76.9]} z={[1.0, 1.1]} pos="50% 30%" />
      <Cita r={73.6} texto="Tirava a neve da calçada dos vizinhos" quem="LEMBRANÇA DE UM PASTOR" size={44} />
    </Plano>

    {/* 5 · A MANHÃ DO CRIME */}
    <Plano r={[76.9, 79.2]}>
      <M s="night" r={[76.9, 79.2]} escuro={0.2} z={[1.15, 1.25]} pos="20% 50%" />
      <Card r={77.0} texto="AINDA NO ESCURO" size={46} />
    </Plano>
    <Plano r={[79.2, 83.4]}>
      <M s="bca" r={[79.2, 83.4]} dx={-60} />
      <Faixa r={79.7} texto="UM VIZINHO AVISOU" top={SLOT} size={50} />
      <Rotulo r={81.6} texto="GENTE MEXENDO NOS CARROS DA RUA" top={SLOT2 + 50} size={28} />
    </Plano>
    <Plano r={[83.4, 88.1]}>
      <M s="night" r={[83.4, 88.1]} z={[1.0, 1.1]} pos="60% 50%" />
      <Rotulo r={83.5} texto="SEGUNDO A PROMOTORIA" top={SLOT} size={32} />
      <Faixa r={86.4} texto="TENTAVA ARROMBAR O CARRO DELE" top={SLOT2} size={42} />
    </Plano>
    <Plano r={[88.1, 91.1]}>
      <F s="night" r={[88.1, 91.1]} a={0.7} />
      <Onda r={88.1} />
      <Faixa r={89.0} texto="RENDEU E LIGOU PARA A EMERGÊNCIA" top={SLOT} size={40} />
    </Plano>
    <Plano r={[91.1, 95.0]}>
      <M s="bca" r={[91.1, 95.0]} z={[1.1, 1.0]} pos="70% 50%" />
      <Faixa r={91.8} texto="UM SEGUNDO HOMEM NUM CARRO" top={SLOT} size={44} />
    </Plano>
    <Plano r={[95.0, 99.7]}>
      <M s="night" r={[95.0, 99.7]} dx={70} />
      <Rotulo r={95.1} texto="SEGUNDO A ACUSAÇÃO" top={SLOT} size={32} />
      <Faixa r={98.2} texto="O VIGIA BUZINOU" top={SLOT2} size={50} />
    </Plano>
    <Plano r={[99.7, 104.1]}>
      <F s="night" r={[99.7, 104.1]} a={0.7} pos="20% 50%" />
      <Onda r={99.7} />
      <Faixa r={102.0} texto="O SUSPEITO CORREU" top={SLOT} size={50} />
    </Plano>
    <Plano r={[104.1, 108.0]}>
      <M s="night" r={[104.1, 108.0]} pb={0.5} z={[1.1, 1.22]} />
      <Faixa r={106.8} texto="ENCONTRADO CAÍDO NA RUA" top={SLOT} size={46} />
    </Plano>
    <Plano r={[108.0, 110.8]}>
      <M s="mem3" r={[108.0, 110.8]} z={[1.0, 1.1]} />
      <Rotulo r={108.1} texto="AINDA COM A ARMA NAS MÃOS" top={SLOT} size={30} />
      <Faixa r={110.0} texto="MORREU NO HOSPITAL" top={SLOT2} size={48} />
    </Plano>

    {/* 6 · A CAÇADA */}
    <Plano r={[110.8, 113.9]}>
      <M s="bca" r={[110.8, 113.9]} z={[1.0, 1.12]} />
      <Titulo r={112.9} top={SLOT} size={74}>A caçada</Titulo>
    </Plano>
    <Plano r={[113.9, 121.8]}>
      <F s="night" r={[113.9, 121.8]} a={0.8} />
      <Rotulo r={114.0} texto="SEGUNDO A ACUSAÇÃO · CÂMERAS MOSTRAM" top={330} size={28} />
      <Etapas itens={fuga} />
    </Plano>
    <Plano r={[121.8, 125.9]}>
      <M s="bca" r={[121.8, 125.9]} dx={70} pos="30% 50%" />
      <Faixa r={123.3} texto="INVADIU UMA CASA" top={SLOT} size={50} />
    </Plano>
    <Plano r={[125.9, 129.8]}>
      <M s="night" r={[125.9, 129.8]} z={[1.2, 1.1]} pos="80% 50%" />
      <Card r={126.0} texto="A JAQUETA VERDE" size={46} />
      <Rotulo r={127.6} texto="APARECEU NELE NAS IMAGENS" top={SLOT2 + 50} size={30} />
    </Plano>
    <Plano r={[129.8, 135.7]}>
      <F s="bca" r={[129.8, 135.7]} a={0.8} />
      <Etapas itens={fuga} />
    </Plano>
    <Plano r={[135.7, 140.1]}>
      <M s="bca" r={[135.7, 140.1]} z={[1.0, 1.12]} pos="60% 50%" />
      <Rotulo r={135.8} texto="SEGUNDO A PROMOTORIA" top={SLOT} size={32} />
      <Faixa r={137.3} texto="O DNA DA CENA BATEU" top={SLOT2} size={50} />
    </Plano>

    {/* 7 · O SUSPEITO */}
    <Plano r={[140.1, 143.8]}>
      <F s="night" r={[140.1, 143.8]} a={0.72} />
      <Onda r={140.1} rotulo="DE VOLTA À LIGAÇÃO DO COMEÇO" />
    </Plano>
    <Plano r={[143.8, 148.9]}>
      <M s="susp" r={[143.8, 148.9]} z={[1.0, 1.08]} pos="50% 30%" />
      <Nome r={146.8} nome="JESDEL RODRIGUEZ NICHOLAS" cargo="24 anos · o homem que o chefe rendeu" />
    </Plano>
    <Plano r={[148.9, 152.0]}>
      <M s="susp2" r={[148.9, 152.0]} z={[1.1, 1.0]} />
      <Card r={150.9} texto="9 DE DEZEMBRO" size={50} />
    </Plano>
    <Plano r={[152.0, 154.2]}>
      <M s="susp" r={[152.0, 154.2]} pb={0.8} z={[1.1, 1.18]} pos="50% 30%" />
      <Carimbo r={153.1} texto="ACUSADO DE HOMICÍDIO" y={SLOT + 50} size={54} />
    </Plano>
    <Plano r={[154.2, 156.9]}>
      <M s="presser" r={[154.2, 156.9]} dx={-60} />
      <Faixa r={154.4} texto="FIANÇA: US$ 2 MILHÕES" top={SLOT} size={50} />
    </Plano>
    <Plano r={[156.9, 162.9]}>
      <M s="machado" r={[156.9, 162.9]} z={[1.0, 1.1]} pos="50% 30%" />
      <Nome r={158.0} nome="DIEGO MACHADO · 26 ANOS" cargo="responde por furto, não pela morte" />
    </Plano>

    {/* 8 · A DISPUTA */}
    <Plano r={[162.9, 166.9]}>
      <M s="susp2" r={[162.9, 166.9]} pb={0.8} z={[1.0, 1.12]} />
      <Titulo r={163.0} top={SLOT} size={60}>E havia mais um detalhe.</Titulo>
    </Plano>
    <Plano r={[166.9, 172.4]}>
      <M s="susp" r={[166.9, 172.4]} pb={0.6} z={[1.08, 1.0]} pos="50% 30%" />
      <Rotulo r={167.0} texto="SEGUNDO A FOX 9" top={316} size={28} />
      <Numeros top={965} itens={[{ r: 168.0, v: 11, rot: "PROCESSOS" }, { r: 170.3, v: 35, rot: "FALTAS EM AUDIÊNCIAS" }]} size={96} />
    </Plano>
    <Plano r={[172.4, 177.6]}>
      <M s="presser" r={[172.4, 177.6]} z={[1.0, 1.12]} />
      <Rotulo r={172.5} texto="SEGUNDO O GOVERNO AMERICANO" top={SLOT} size={30} />
      <Faixa r={174.5} texto="MEXICANO, SEM DOCUMENTOS" top={SLOT2} size={46} />
    </Plano>
    <Plano r={[177.6, 181.8]}>
      <F s="presser" r={[177.6, 181.8]} a={0.8} />
      <Divide {...lados} />
    </Plano>
    <Plano r={[181.8, 185.0]}>
      <M s="moriarty" r={[181.8, 185.0]} z={[1.0, 1.1]} pos="50% 30%" />
      <Nome r={183.8} nome="MARY MORIARTY" cargo="promotora do condado de Hennepin" />
    </Plano>
    <Plano r={[185.0, 189.2]}>
      <F s="moriarty2" r={[185.0, 189.2]} a={0.8} />
      <Divide {...lados} />
    </Plano>

    {/* 9 · A DESPEDIDA */}
    <Plano r={[189.2, 192.7]}>
      <M s="proc" r={[189.2, 192.7]} dx={70} />
      <Card r={189.3} texto="NO DIA DA ACUSAÇÃO" size={44} />
    </Plano>
    <Plano r={[192.7, 195.7]}>
      <M s="flag" r={[192.7, 195.7]} z={[1.0, 1.12]} />
      <Faixa r={193.3} texto="CENTENAS DE POLICIAIS" top={SLOT} size={50} />
    </Plano>
    <Plano r={[195.7, 200.3]}>
      <M s="altar" r={[195.7, 200.3]} z={[1.0, 1.1]} />
      <Cita r={197.4} texto="O pai era o coração da família" quem="LOGAN, O FILHO" size={46} />
    </Plano>
    <Plano r={[200.3, 204.3]}>
      <M s="bell2" r={[200.3, 204.3]} z={[1.0, 1.1]} />
      <Faixa r={201.2} texto="ATÉ AGORA, NINGUÉM FOI JULGADO" top={SLOT} size={42} />
    </Plano>
    <Plano r={[204.3, 207.7]}>
      <M s="bell4" r={[204.3, 207.7]} pb={0.6} z={[1.0, 1.1]} pos="50% 30%" />
    </Plano>
    <Tarja blocos={blocos} fim={FIM_CB} />
    <Selo fim={FIM_CB} />
  </Reel>
);
