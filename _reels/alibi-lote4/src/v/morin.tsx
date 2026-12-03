import React from "react";
import palavras from "../../public/palavras-morin.json";
import { C, Contador, Faixa, Plano, Reel, Rotulo, Titulo, mkCtx } from "../kit";
import { Bilhete, Calendario, Chip, Divide, Flash, FotoCheia, Largo, Pop, Provas, Retrato, Rota, Selo, Tremor } from "../cenas";

// ÁLIBI · Margy Palm & Stephen Morin (Texas, 1981 → execução em 1985 → série "Fear Not", Paramount+). Narração: James, 192 s.
// Sensibilidade: nenhuma foto de vítima; as mortes são citadas sem detalhe.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxMo = mkCtx({
  caso: "", audio: "morin", words: (palavras as Ws).words, lead: 0.1, fimVozRaw: 192.44, final: "alibi", proximo: "NO PERFIL", cta: ["", ""],
  trilha: "mo-trilha-mix",
  chave: /^(arma|caçando|fé|viva|paramount|hathaway|morin|camaleão|falsos|vegas|deserto|escapa|colorado|texas|onze|sobrevive|morta|vazio|janela|margy|arbusto|kerrville|grita|implora|deus|perdão|mudar|escuta|arranhão|cristianismo|preso|culpado|morte|huntsville|veia|oração|fear|vanity)/i,
  semLegenda: [[-1, 2.3]],
  sfx: [
    { src: "braam", r: 0.0, vol: 1.0 }, { src: "trava", r: 0.2, vol: 0.5 }, { src: "whoosh", r: 2.3, vol: 0.3 }, { src: "impacto2", r: 3.7, vol: 0.5 },
    { src: "whoosh", r: 6.5, vol: 0.3 }, { src: "impacto", r: 8.6, vol: 0.5 }, { src: "whoosh", r: 10.7, vol: 0.3 }, { src: "tique", r: 12.7, vol: 0.4 },
    { src: "whoosh", r: 13.5, vol: 0.3 }, { src: "impacto2", r: 15.8, vol: 0.5 }, { src: "whoosh", r: 17.2, vol: 0.25 }, { src: "braam", r: 21.4, vol: 0.7 },
    { src: "whoosh", r: 26.3, vol: 0.25 }, { src: "tique", r: 29.3, vol: 0.4 }, { src: "whoosh", r: 30.9, vol: 0.25 }, { src: "whoosh", r: 34.4, vol: 0.3 },
    { src: "subida", r: 37.0, vol: 0.3 }, { src: "whoosh", r: 39.4, vol: 0.25 }, { src: "whoosh", r: 43.0, vol: 0.25 }, { src: "carimbo", r: 44.9, vol: 0.45 },
    { src: "whoosh", r: 46.5, vol: 0.3 }, { src: "whoosh", r: 50.8, vol: 0.25 }, { src: "impacto", r: 51.5, vol: 0.4 }, { src: "whoosh", r: 53.4, vol: 0.3 },
    { src: "whoosh", r: 56.7, vol: 0.25 }, { src: "tique", r: 57.9, vol: 0.4 }, { src: "carimbo", r: 60.3, vol: 0.4 }, { src: "carimbo", r: 65.0, vol: 0.4 },
    { src: "carimbo", r: 70.7, vol: 0.4 }, { src: "carimbo", r: 74.8, vol: 0.45 }, { src: "impacto2", r: 75.9, vol: 0.5 }, { src: "whoosh", r: 78.7, vol: 0.3 },
    { src: "subida", r: 81.3, vol: 0.3 }, { src: "whoosh", r: 84.3, vol: 0.25 }, { src: "carimbo", r: 86.1, vol: 0.5 }, { src: "whoosh", r: 87.4, vol: 0.3 },
    { src: "whoosh", r: 89.8, vol: 0.3 }, { src: "carimbo", r: 91.1, vol: 0.4 }, { src: "whoosh", r: 92.3, vol: 0.25 }, { src: "impacto", r: 96.3, vol: 0.45 },
    { src: "whoosh", r: 98.0, vol: 0.25 }, { src: "braam", r: 101.3, vol: 0.9 }, { src: "sub", r: 101.3, vol: 0.7 }, { src: "impacto2", r: 103.4, vol: 0.7 },
    { src: "whoosh", r: 104.4, vol: 0.3 }, { src: "whoosh", r: 108.5, vol: 0.25 }, { src: "whoosh", r: 110.9, vol: 0.25 }, { src: "carimbo", r: 115.2, vol: 0.45 },
    { src: "carimbo", r: 116.5, vol: 0.45 }, { src: "whoosh", r: 117.8, vol: 0.25 }, { src: "tique", r: 118.4, vol: 0.3 }, { src: "tique", r: 119.8, vol: 0.3 },
    { src: "tique", r: 121.1, vol: 0.3 }, { src: "impacto", r: 123.4, vol: 0.4 }, { src: "whoosh", r: 124.7, vol: 0.3 }, { src: "carimbo", r: 127.9, vol: 0.45 },
    { src: "whoosh", r: 129.1, vol: 0.25 }, { src: "whoosh", r: 133.7, vol: 0.3 }, { src: "braam", r: 139.0, vol: 0.9 }, { src: "sub", r: 139.0, vol: 0.7 },
    { src: "whoosh", r: 141.8, vol: 0.25 }, { src: "carimbo", r: 146.3, vol: 0.5 }, { src: "whoosh", r: 150.3, vol: 0.25 }, { src: "whoosh", r: 153.5, vol: 0.25 },
    { src: "whoosh", r: 156.2, vol: 0.25 }, { src: "carimbo", r: 159.4, vol: 0.4 }, { src: "whoosh", r: 162.4, vol: 0.25 }, { src: "tique", r: 166.1, vol: 0.4 },
    { src: "coracao", r: 167.7, vol: 0.5 }, { src: "whoosh", r: 170.9, vol: 0.25 }, { src: "tecla", r: 172.7, vol: 0.3 }, { src: "whoosh", r: 176.8, vol: 0.3 },
    { src: "impacto2", r: 178.6, vol: 0.6 }, { src: "whoosh", r: 181.5, vol: 0.25 }, { src: "whoosh", r: 186.0, vol: 0.3 }, { src: "braam", r: 189.8, vol: 0.6 },
  ],
});

const CR = {
  margy: "Margy Palm · Reprodução · It's Supernatural! (ISN)",
  ficha: "Stephen Morin · Reprodução · Justiça Criminal do Texas",
  arq: "Stephen Morin · Reprodução · arquivo de jornal",
  vegas: "Las Vegas, 1979 · Reprodução · arquivo",
  estrada: "Texas Hill Country · Reprodução · YouTube",
  kerr: "Kerrville (TX) · Reprodução · YouTube",
  hunts: "Huntsville Unit (TX) · Reprodução · YouTube",
  cela: "Corredor de celas · Reprodução · YouTube",
  anne: "Anne Hathaway · Reprodução",
};

const ONDA: [number, string][] = [[60.3, "CORPUS CHRISTI"], [65.0, "ESTACIONAMENTO DE HOTEL"], [70.7, "SAN ANTONIO"], [74.8, "SAÍDA DE RESTAURANTE"]];
const FE: [number, string][] = [[118.4, "FALA DE DEUS"], [119.8, "FALA DE PERDÃO"], [121.1, "DIZ QUE ELE PODE MUDAR"]];

export const Morin: React.FC = () => (
  <Reel ctx={ctxMo}>
    {/* ═══ GANCHO ═══ */}
    <Plano r={[-0.2, 2.3]} forte>
      <Tremor r={0.2}><FotoCheia src="mo-estrada" r={[-0.2, 2.3]} credito={CR.estrada} zoom={[1.2, 1.32]} a={0.5} pb={0.6} /></Tremor>
      <Titulo r={0.0} top={300} size={96}>UMA ARMA APONTADA</Titulo>
      <Faixa r={1.0} texto="PRA CABEÇA" top={520} size={80} />
    </Plano>
    <Plano r={[2.3, 6.5]}>
      <Retrato src="mo-rosto" r={[2.3, 6.5]} credito={CR.arq} top={500} w={600} ar={620 / 720} pos="50% 40%" zoom={0.12} />
      <Rotulo r={2.3} texto="NO BANCO DO LADO" top={250} size={50} cor={C.fita} />
      <Faixa r={3.7} texto="O HOMEM QUE O TEXAS CAÇAVA" top={330} size={56} />
    </Plano>
    <Flash r={2.3} />
    <Plano r={[6.5, 10.7]}>
      <FotoCheia src="mo-margy" r={[6.5, 10.7]} credito={CR.margy} pos="50% 30%" zoom={[1.05, 1.18]} a={0.35} />
      <Rotulo r={6.5} texto="E FOI" top={290} size={50} cor={C.fita} />
      <Titulo r={7.3} top={360} size={100}>FALANDO DE FÉ</Titulo>
      <Selo r={8.6} texto="QUE ELA SAIU VIVA" y={1050} rot={-5} size={80} />
    </Plano>
    <Plano r={[10.7, 13.5]}>
      <FotoCheia src="mo-estrada2" r={[10.7, 13.5]} credito={CR.estrada} zoom={[1.1, 1.22]} a={0.45} />
      <Rotulo r={10.7} texto="ESSA HISTÓRIA REAL" top={290} size={50} cor={C.fita} />
      <Titulo r={11.9} top={360} size={104}>VAI VIRAR SÉRIE</Titulo>
      <Pop r={12.7} style={{ left: 330, top: 520 }}><Chip texto="PARAMOUNT+" fundo="#0064FF" cor="#fff" size={64} /></Pop>
    </Plano>
    <Plano r={[13.5, 17.2]}>
      <Retrato src="mo-anne" r={[13.5, 17.2]} credito={CR.anne} top={420} w={600} ar={560 / 590} pos="50% 30%" zoom={0.1} />
      <Rotulo r={14.1} texto="QUEM VAI VIVER ESSA MULHER" top={260} size={46} cor={C.fita} />
      <Faixa r={15.8} texto="ANNE HATHAWAY" top={1060} size={76} />
    </Plano>
    <Flash r={15.8} />

    {/* ═══ O HOMEM ═══ */}
    <Plano r={[17.2, 21.4]}>
      <FotoCheia src="mo-estrada" r={[17.2, 21.4]} credito={CR.estrada} pos="40% 50%" zoom={[1.3, 1.4]} noite a={0.6} pb={0.8} />
      <Rotulo r={17.2} texto="PRA ENTENDER, A GENTE PRECISA CONHECER" top={290} size={36} cor={C.fita} />
      <Titulo r={19.3} top={360} size={80}>O HOMEM DO BANCO DO PASSAGEIRO</Titulo>
    </Plano>
    <Plano r={[21.4, 26.3]}>
      <Retrato src="mo-ficha" r={[21.4, 26.3]} credito={CR.ficha} top={380} w={460} ar={300 / 590} pos="50% 40%" zoom={0.08} />
      <Faixa r={21.4} texto="STEPHEN MORIN" top={250} size={76} />
      <Pop r={22.5} style={{ left: 600, top: 760 }}><Chip texto="RHODE ISLAND" size={44} /></Pop>
      <Pop r={24.3} style={{ left: 640, top: 860 }}><Chip texto="1951" fundo={C.fita} size={60} /></Pop>
    </Plano>
    <Plano r={[26.3, 30.9]}>
      <FotoCheia src="mo-jornal" r={[26.3, 30.9]} credito={CR.arq} pos="70% 40%" zoom={[1.1, 1.25]} a={0.55} />
      <Rotulo r={26.3} texto="ADULTO, VIROU" top={290} size={50} cor={C.fita} />
      <Titulo r={27.4} top={360} size={110}>UM CAMALEÃO</Titulo>
      <Pop r={29.3} style={{ left: 260, top: 540 }}><Chip texto="5 NOMES FALSOS" fundo={C.lacre} cor={C.osso} size={66} /></Pop>
    </Plano>
    <Plano r={[30.9, 34.4]}>
      <Retrato src="mo-rosto" r={[30.9, 34.4]} credito={CR.arq} top={520} w={560} ar={620 / 720} pos="50% 40%" pb={() => 0.4} rot={2} />
      <Rotulo r={30.9} texto="MUDAVA A APARÊNCIA" top={260} size={50} cor={C.fita} />
      <Faixa r={32.2} texto="E DE CIDADE O TEMPO TODO" top={340} size={58} />
    </Plano>

    {/* ═══ LAS VEGAS → COLORADO → TEXAS ═══ */}
    <Plano r={[34.4, 39.4]}>
      <FotoCheia src="mo-vegas" r={[34.4, 39.4]} credito={CR.vegas} zoom={[1.05, 1.18]} a={0.45} />
      <Rotulo r={34.4} texto="FIM DOS ANOS 70" top={280} size={52} cor={C.fita} />
      <Titulo r={36.0} top={350} size={80}>MULHERES JOVENS DESAPARECEM</Titulo>
      <Faixa r={38.2} texto="EM LAS VEGAS" top={570} size={66} />
    </Plano>
    <Plano r={[39.4, 43.0]}>
      <FotoCheia src="mo-vegas2" r={[39.4, 43.0]} credito={CR.vegas} zoom={[1.2, 1.32]} a={0.6} pb={0.6} />
      <Titulo r={39.5} top={300} size={86}>OS CORPOS APARECEM</Titulo>
      <Rotulo r={40.4} texto="MESES DEPOIS, NO DESERTO" top={500} size={48} cor={C.fita} />
    </Plano>
    <Plano r={[43.0, 46.5]}>
      <Retrato src="mo-ficha" r={[43.0, 46.5]} credito={CR.ficha} top={420} w={420} ar={300 / 590} pos="50% 40%" pb={() => 0.3} rot={-2} />
      <Rotulo r={43.0} texto="A POLÍCIA SUSPEITA DELE" top={260} size={48} cor={C.fita} />
      <Selo r={44.9} texto="MAS ELE SEMPRE ESCAPA" y={1100} rot={-5} size={70} />
    </Plano>
    <Plano r={[46.5, 50.8]}>
      <FotoCheia src="mo-colinas" r={[46.5, 50.8]} credito={CR.estrada} zoom={[1.2, 1.3]} a={0.82} />
      <Rotulo r={46.5} texto="NOVEMBRO DE 1981" top={230} size={52} cor={C.fita} />
      <Rota r={47.2} chega={49.6} de={{ x: 220, y: 900, nome: "LAS VEGAS", lx: 120, ly: 950 }} ate={{ x: 820, y: 560, nome: "COLORADO", lx: 640, ly: 620 }} ctrl={[400, 500]} />
    </Plano>
    <Plano r={[50.8, 53.4]}>
      <FotoCheia src="mo-vegas" r={[50.8, 53.4]} credito={CR.vegas} pos="70% 50%" zoom={[1.3, 1.4]} a={0.6} pb={1} />
      <Titulo r={51.0} top={300} size={90}>UMA JOVEM É MORTA</Titulo>
      <Rotulo r={52.0} texto="NUM QUARTO DE MOTEL" top={500} size={50} cor={C.fita} />
    </Plano>
    <Plano r={[53.4, 56.7]}>
      <FotoCheia src="mo-colinas" r={[53.4, 56.7]} credito={CR.estrada} zoom={[1.3, 1.4]} a={0.82} />
      <Faixa r={53.6} texto="E FOGE DE NOVO" top={230} size={66} />
      <Rota r={54.0} chega={55.5} de={{ x: 820, y: 520, nome: "COLORADO", lx: 640, ly: 420 }} ate={{ x: 600, y: 1000, nome: "TEXAS", lx: 520, ly: 1050 }} ctrl={[980, 800]} />
    </Plano>

    {/* ═══ A ONDA NO TEXAS ═══ */}
    <Plano r={[56.7, 60.3]}>
      <FotoCheia src="mo-estrada2" r={[56.7, 60.3]} credito={CR.estrada} zoom={[1.1, 1.22]} a={0.5} />
      <Rotulo r={56.7} texto="ALI, EM MENOS DE" top={290} size={50} cor={C.fita} />
      <Contador r={57.9} ate={58.4} valor={2} sufixo=" SEMANAS" top={370} size={130} />
    </Plano>
    <Plano r={[60.3, 65.0]}>
      <FotoCheia src="mo-colinas" r={[60.3, 65.0]} credito={CR.estrada} pos="30% 50%" zoom={[1.2, 1.3]} a={0.72} />
      <Provas itens={ONDA} top={280} />
      <Rotulo r={61.4} texto="SEQUESTRO: 11 DIAS PRESA" top={830} size={44} cor={C.fita} />
      <Rotulo r={63.7} texto="ELA SOBREVIVE" top={900} size={50} />
    </Plano>
    <Plano r={[65.0, 70.5]}>
      <FotoCheia src="mo-vegas2" r={[65.0, 70.5]} credito={CR.vegas} zoom={[1.3, 1.4]} a={0.75} pb={0.8} />
      <Provas itens={ONDA} top={280} />
      <Rotulo r={65.0} texto="LEVA OUTRA JOVEM" top={830} size={44} cor={C.fita} />
      <Rotulo r={68.1} texto="ENCONTRADA MORTA NO DIA SEGUINTE" top={900} size={42} />
    </Plano>
    <Plano r={[70.5, 74.3]}>
      <FotoCheia src="mo-kerrville" r={[70.5, 74.3]} credito={CR.estrada} zoom={[1.2, 1.3]} a={0.75} pb={0.6} />
      <Provas itens={ONDA} top={280} />
      <Rotulo r={71.3} texto="ATIRA EM DUAS PESSOAS" top={830} size={44} cor={C.fita} />
      <Rotulo r={72.7} texto="QUE SOBREVIVEM" top={900} size={50} />
    </Plano>
    <Plano r={[74.3, 78.7]}>
      <FotoCheia src="mo-estrada" r={[74.3, 78.7]} credito={CR.estrada} zoom={[1.3, 1.4]} noite a={0.75} pb={0.8} />
      <Provas itens={ONDA} top={280} />
      <Rotulo r={74.5} texto="11 DE DEZEMBRO" top={830} size={44} cor={C.fita} />
      <Rotulo r={75.9} texto="MATA UMA MULHER" top={900} size={54} />
    </Plano>

    {/* ═══ A FUGA PELA JANELA ═══ */}
    <Plano r={[78.7, 81.3]}>
      <FotoCheia src="mo-vegas" r={[78.7, 81.3]} credito={CR.vegas} pos="20% 50%" zoom={[1.2, 1.3]} noite a={0.6} />
      <Rotulo r={78.7} texto="NESSA MESMA NOITE" top={290} size={50} cor={C.fita} />
      <Titulo r={80.2} top={360} size={86}>A POLÍCIA DESCOBRE O MOTEL</Titulo>
    </Plano>
    <Plano r={[81.3, 84.3]}>
      <FotoCheia src="mo-vegas2" r={[81.3, 84.3]} credito={CR.vegas} pos="30% 50%" zoom={[1.4, 1.5]} noite a={0.55} />
      <Rotulo r={81.3} texto="ONDE ELE ESTÁ ESCONDIDO" top={290} size={46} cor={C.fita} />
      <Faixa r={83.0} texto="E CERCA O PRÉDIO" top={370} size={70} />
    </Plano>
    <Plano r={[84.3, 87.4]}>
      <FotoCheia src="mo-cela" r={[84.3, 87.4]} credito={CR.cela} zoom={[1.1, 1.22]} a={0.55} pb={0.8} />
      <Titulo r={84.4} top={300} size={86}>OS POLICIAIS ENTRAM</Titulo>
      <Selo r={86.1} texto="QUARTO VAZIO" y={560} rot={-6} size={110} />
    </Plano>
    <Plano r={[87.4, 89.8]}>
      <FotoCheia src="mo-rosto" r={[87.4, 89.8]} credito={CR.arq} pos="50% 40%" zoom={[1.0, 1.1]} a={0.6} />
      <Rotulo r={87.4} texto="ELE FUGIU" top={300} size={56} cor={C.fita} />
      <Faixa r={88.0} texto="PELA JANELA DO BANHEIRO" top={380} size={62} />
    </Plano>

    {/* ═══ MARGY ═══ */}
    <Plano r={[89.8, 92.3]}>
      <FotoCheia src="mo-estrada2" r={[89.8, 92.3]} credito={CR.estrada} pos="60% 50%" zoom={[1.2, 1.3]} a={0.55} />
      <Calendario r={90.0} dia="12" mes="DEZ" sub="1981 · NA MANHÃ SEGUINTE" top={260} />
    </Plano>
    <Plano r={[92.3, 95.7]}>
      <Retrato src="mo-margy2" r={[92.3, 95.7]} credito={CR.margy} top={480} w={640} ar={1} pos="50% 30%" zoom={0.1} />
      <Rotulo r={92.3} texto="UMA MULHER DE 30 ANOS" top={250} size={50} cor={C.fita} />
      <Rotulo r={93.6} texto="SAI DE UMA LOJA EM SAN ANTONIO" top={320} size={40} />
    </Plano>
    <Plano r={[95.7, 98.0]}>
      <FotoCheia src="mo-margy3" r={[95.7, 98.0]} credito={CR.margy} pos="50% 30%" zoom={[1.05, 1.15]} a={0.35} />
      <Rotulo r={95.7} texto="O NOME DELA" top={290} size={50} cor={C.fita} />
      <Faixa r={96.3} texto="MARGY PALM" top={370} size={90} />
    </Plano>
    <Plano r={[98.0, 103.1]}>
      <Tremor r={101.3} forca={16}><FotoCheia src="mo-estrada2" r={[98.0, 103.1]} credito={CR.estrada} pos="20% 50%" zoom={[1.3, 1.45]} a={0.6} pb={0.7} /></Tremor>
      <Rotulo r={98.0} texto="NO ESTACIONAMENTO" top={280} size={50} cor={C.fita} />
      <Titulo r={99.4} top={350} size={74}>UM HOMEM SAI DE TRÁS DE UM ARBUSTO</Titulo>
      <Faixa r={101.3} texto="E APONTA UMA ARMA" top={620} size={66} />
    </Plano>
    <Flash r={101.3} forte />
    <Plano r={[103.1, 104.4]}>
      <Retrato src="mo-ficha" r={[103.1, 104.4]} credito={CR.ficha} top={420} w={420} ar={300 / 590} pos="50% 40%" />
      <Selo r={103.2} texto="ERA O MORIN" y={300} rot={-5} size={96} />
    </Plano>
    <Plano r={[104.4, 108.5]}>
      <FotoCheia src="mo-colinas" r={[104.4, 108.5]} credito={CR.estrada} pos="60% 50%" zoom={[1.3, 1.4]} a={0.82} />
      <Rotulo r={104.4} texto="MANDA ELA DIRIGIR ATÉ A RODOVIÁRIA" top={230} size={40} cor={C.fita} />
      <Rota r={105.6} chega={107.7} de={{ x: 820, y: 1000, nome: "SAN ANTONIO", lx: 560, ly: 1050 }} ate={{ x: 260, y: 600, nome: "KERRVILLE", lx: 160, ly: 660 }} ctrl={[400, 1000]} />
    </Plano>
    <Plano r={[108.5, 110.9]}>
      <Largo src="mo-kerrville" r={[108.5, 110.9]} credito={CR.kerr} ar={1280 / 720} top={600} />
      <Titulo r={108.5} top={290} size={100}>KERRVILLE</Titulo>
      <Rotulo r={109.2} texto="A MAIS DE UMA HORA DALI" top={420} size={46} cor={C.fita} />
    </Plano>

    {/* ═══ A VIAGEM ═══ */}
    <Plano r={[110.9, 115.0]}>
      <FotoCheia src="mo-estrada" r={[110.9, 115.0]} credito={CR.estrada} zoom={[1.05, 1.2]} a={0.45} />
      <Rotulo r={110.9} texto="DURANTE A VIAGEM, A MARGY FAZ" top={280} size={42} cor={C.fita} />
      <Titulo r={112.8} top={350} size={80}>O QUE NINGUÉM ESPERAVA</Titulo>
    </Plano>
    <Plano r={[115.0, 117.8]}>
      <FotoCheia src="mo-margy4" r={[115.0, 117.8]} credito={CR.margy} pos="50% 30%" zoom={[1.1, 1.2]} a={0.4} pb={0.4} />
      <Selo r={115.2} texto="ELA NÃO GRITA" y={360} rot={-6} size={86} />
      <Selo r={116.5} texto="NÃO IMPLORA" y={560} rot={4} size={86} />
    </Plano>
    <Plano r={[117.8, 120.5]}>
      <FotoCheia src="mo-margy3" r={[117.8, 120.5]} credito={CR.margy} pos="50% 35%" zoom={[1.15, 1.25]} a={0.6} />
      <Rotulo r={117.8} texto="ELA COMEÇA A" top={260} size={50} cor={C.fita} />
      <Provas itens={FE} top={340} />
    </Plano>
    <Plano r={[120.5, 123.2]}>
      <FotoCheia src="mo-margy" r={[120.5, 123.2]} credito={CR.margy} pos="50% 30%" zoom={[1.2, 1.3]} a={0.6} />
      <Rotulo r={117.8} texto="ELA COMEÇA A" top={260} size={50} cor={C.fita} />
      <Provas itens={FE} top={340} />
    </Plano>
    <Plano r={[123.2, 124.7]}>
      <FotoCheia src="mo-rosto" r={[123.2, 124.7]} credito={CR.arq} pos="50% 40%" zoom={[1.15, 1.05]} a={0.45} />
      <Faixa r={123.3} texto="E ELE ESCUTA" top={330} size={90} />
    </Plano>
    <Plano r={[124.7, 129.1]}>
      <FotoCheia src="mo-kerrville" r={[124.7, 129.1]} credito={CR.kerr} zoom={[1.1, 1.22]} a={0.45} />
      <Rotulo r={124.7} texto="NA RODOVIÁRIA" top={280} size={52} cor={C.fita} />
      <Titulo r={126.4} top={350} size={96}>ELE DEIXA ELA IR</Titulo>
      <Selo r={127.9} texto="SEM UM ARRANHÃO" y={640} rot={-5} size={84} />
    </Plano>
    <Plano r={[129.1, 133.7]}>
      <FotoCheia src="mo-margy4" r={[129.1, 133.7]} credito={CR.margy} pos="50% 30%" zoom={[1.05, 1.15]} a={0.5} />
      <Rotulo r={129.1} texto="MAIS TARDE, ELE DIRIA" top={280} size={48} cor={C.fita} />
      <Titulo r={130.7} top={350} size={80}>QUE ELA O CONVERTEU</Titulo>
      <Faixa r={131.8} texto="AO CRISTIANISMO" top={560} size={66} />
    </Plano>

    {/* ═══ PRISÃO E JULGAMENTO ═══ */}
    <Plano r={[133.7, 136.8]}>
      <FotoCheia src="mo-estrada2" r={[133.7, 136.8]} credito={CR.kerr} pos="50% 50%" zoom={[1.3, 1.4]} a={0.55} />
      <Rotulo r={133.7} texto="MAS NA RODOVIÁRIA" top={290} size={50} cor={C.fita} />
      <Titulo r={134.1} top={360} size={86}>A POLÍCIA JÁ ESPERAVA</Titulo>
    </Plano>
    <Plano r={[136.8, 141.8]}>
      <Retrato src="mo-ficha" r={[136.8, 141.8]} credito={CR.ficha} top={400} w={420} ar={300 / 590} pos="50% 40%" rot={1} />
      <Rotulo r={136.8} texto="O HOMEM MAIS PROCURADO DO TEXAS" top={260} size={40} cor={C.fita} />
      <Selo r={139.0} texto="PRESO" x={760} y={1000} rot={-10} size={120} />
      <Rotulo r={140.2} texto="SEM RESISTIR" top={1180} size={46} />
    </Plano>
    <Flash r={139.0} forte />
    <Plano r={[141.8, 146.1]}>
      <FotoCheia src="mo-jornal" r={[141.8, 146.1]} credito={CR.arq} pos="30% 40%" zoom={[1.1, 1.2]} a={0.55} />
      <Rotulo r={141.8} texto="NA JUSTIÇA" top={280} size={50} cor={C.fita} />
      <Titulo r={143.0} top={350} size={86}>SE DECLAROU CULPADO</Titulo>
      <Pop r={144.0} style={{ left: 170, top: 580 }}><Chip texto="2 ASSASSINATOS NO TEXAS" fundo={C.lacre} cor={C.osso} size={50} /></Pop>
    </Plano>
    <Plano r={[146.1, 150.3]}>
      <FotoCheia src="mo-jornal" r={[146.1, 150.3]} credito={CR.arq} pos="85% 40%" zoom={[1.3, 1.4]} a={0.5} pb={0.5} />
      <Selo r={146.3} texto="CONDENADO À MORTE" y={380} rot={-5} size={84} />
      <Rotulo r={148.0} texto="E DEPOIS, TAMBÉM NO COLORADO" top={560} size={46} cor={C.fita} />
    </Plano>

    {/* ═══ A LIGAÇÃO ═══ */}
    <Plano r={[150.3, 153.5]}>
      <FotoCheia src="mo-margy2" r={[150.3, 153.5]} credito={CR.margy} pos="50% 30%" zoom={[1.05, 1.15]} a={0.4} />
      <Titulo r={150.4} top={300} size={110}>E A MARGY?</Titulo>
      <Rotulo r={151.6} texto="NÃO SUMIU DA VIDA DELE" top={460} size={48} cor={C.fita} />
    </Plano>
    <Plano r={[153.5, 156.2]}>
      <FotoCheia src="mo-margy3" r={[153.5, 156.2]} credito={CR.margy} pos="50% 35%" zoom={[1.1, 1.2]} a={0.5} />
      <Rotulo r={153.5} texto="A FÉ QUE SALVOU ELA" top={290} size={50} cor={C.fita} />
      <Faixa r={155.6} texto="VIROU UMA LIGAÇÃO" top={370} size={70} />
    </Plano>
    <Plano r={[156.2, 159.1]}>
      <FotoCheia src="mo-margy4" r={[156.2, 159.1]} credito={CR.margy} pos="50% 30%" zoom={[1.2, 1.3]} a={0.5} pb={0.5} />
      <Rotulo r={156.2} texto="QUE DUROU" top={290} size={50} cor={C.fita} />
      <Titulo r={157.2} top={360} size={96}>ATÉ O ÚLTIMO DIA</Titulo>
    </Plano>

    {/* ═══ A EXECUÇÃO ═══ */}
    <Plano r={[159.1, 162.4]}>
      <FotoCheia src="mo-huntsville2" r={[159.1, 162.4]} credito={CR.hunts} zoom={[1.1, 1.2]} a={0.6} pb={0.6} />
      <Calendario r={159.2} dia="13" mes="MAR" sub="1985" top={260} />
    </Plano>
    <Plano r={[162.4, 164.8]}>
      <FotoCheia src="mo-huntsville" r={[162.4, 164.8]} credito={CR.hunts} zoom={[1.1, 1.2]} a={0.45} pb={0.4} />
      <Rotulo r={162.4} texto="PRISÃO DE" top={290} size={50} cor={C.fita} />
      <Titulo r={163.0} top={360} size={110}>HUNTSVILLE</Titulo>
    </Plano>
    <Plano r={[164.8, 167.7]}>
      <FotoCheia src="mo-cela" r={[164.8, 167.7]} credito={CR.cela} zoom={[1.1, 1.2]} a={0.55} pb={0.6} />
      <Rotulo r={164.8} texto="OS TÉCNICOS PASSARAM QUASE" top={280} size={44} cor={C.fita} />
      <Contador r={166.1} ate={167.0} valor={45} sufixo=" MINUTOS" top={360} size={130} />
    </Plano>
    <Plano r={[167.7, 170.9]}>
      <FotoCheia src="mo-cela" r={[167.7, 170.9]} credito={CR.cela} pos="20% 50%" zoom={[1.4, 1.5]} a={0.65} pb={1} />
      <Rotulo r={167.7} texto="PROCURANDO UMA VEIA" top={300} size={50} cor={C.fita} />
      <Faixa r={169.5} texto="PRA INJEÇÃO LETAL" top={380} size={66} />
    </Plano>
    <Plano r={[170.9, 176.8]}>
      <FotoCheia src="mo-rosto" r={[170.9, 176.8]} credito={CR.arq} pos="50% 40%" zoom={[1.0, 1.12]} a={0.75} pb={1} />
      <Rotulo r={170.9} texto="AS ÚLTIMAS PALAVRAS DELE" top={260} size={48} cor={C.fita} />
      <Bilhete r={172.7} linhas={["UMA ORAÇÃO,", "PEDINDO PERDÃO", "PELAS PESSOAS ALI"]} top={360} vel={22} />
    </Plano>

    {/* ═══ A SÉRIE ═══ */}
    <Plano r={[176.8, 181.5]}>
      <Retrato src="mo-anne" r={[176.8, 181.5]} credito={CR.anne} top={560} w={560} ar={560 / 590} pos="50% 30%" />
      <Rotulo r={176.8} texto="AGORA, ESSA HISTÓRIA VIRA" top={250} size={44} cor={C.fita} />
      <Titulo r={178.6} top={320} size={130}>FEAR NOT</Titulo>
      <Pop r={180.4} style={{ left: 640, top: 1060 }}><Chip texto="6 EPISÓDIOS" fundo={C.fita} size={50} /></Pop>
    </Plano>
    <Plano r={[181.5, 186.0]}>
      <FotoCheia src="mo-margy" r={[181.5, 186.0]} credito={CR.margy} pos="50% 30%" zoom={[1.05, 1.18]} a={0.55} />
      <Pop r={181.6} style={{ left: 330, top: 270 }}><Chip texto="PARAMOUNT+" fundo="#0064FF" cor="#fff" size={64} /></Pop>
      <Rotulo r={182.8} texto="BASEADA NUMA REPORTAGEM DA" top={420} size={44} cor={C.fita} />
      <Faixa r={184.3} texto="VANITY FAIR" top={500} size={80} />
    </Plano>
    <Plano r={[186.0, 189.8]}>
      <Divide r={186.05} esq="mo-anne" dir="mo-margy2" />
      <Titulo r={186.2} top={300} size={76}>ANNE HATHAWAY É A MARGY</Titulo>
      <Faixa r={188.5} texto="E TAMBÉM PRODUZ A SÉRIE" top={1000} size={54} />
    </Plano>

    {/* ═══ FECHAMENTO ═══ */}
    <Plano r={[189.8, 192.8]}>
      <FotoCheia src="mo-estrada" r={[189.8, 192.8]} credito={CR.estrada} zoom={[1.15, 1.05]} a={0.6} pb={0.5} />
      <Titulo r={189.8} top={360} size={80}>O CASO MARGY PALM</Titulo>
      <Faixa r={189.9} texto="PRÓXIMO CASO NO PERFIL" top={700} size={54} />
      <Rotulo r={191.6} texto="SEGUE O ÁLIBI" top={820} size={58} />
    </Plano>
  </Reel>
);
