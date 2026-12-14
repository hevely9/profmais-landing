import React from "react";
import palavras from "../../public/palavras-araceli.json";
import { Carimbo, Faixa, Marcador, Plano, Reel, Rotulo, Titulo, TituloVivo, mkCtx } from "../kit";
import { Calendario, FotoCheia, Provas, Retrato, Rota } from "../cenas";

// ÁLIBI · CASO ARACELI (Vitória/ES, 1973). Voz: clone do Iderlindo (Fish Audio, speech-1.5), gerada por parágrafo.
// Regras: nenhuma foto da vítima (menor); nada gráfico. Imagens: Wikimedia Commons (locais), recortes de jornal/TV com crédito.
type Ws = { words: { text: string; start: number; end: number }[] };

const cortes = [2.77, 5.05, 8.88, 13.07, 18.34, 21.74, 26.68, 30.82, 35.04, 38.38, 42.36, 45.8, 52.5, 62.72, 66.7, 68.95, 73.46, 76.62, 81.2, 89.3, 93.5, 98.0, 102.34];
const tiques = [18.64, 20.44, 47.96, 49.1, 50.52, 57.86, 59.22, 61.74, 98.12, 99.18, 100.56];

export const ctxAR = mkCtx({
  caso: "", audio: "ar-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 106.82, final: "parte2",
  continua: ["PARTE 2", "as mortes que ninguém explicou", "segue o Álibi ↗"], cta: ["", ""],
  chave: /^(8|oito|escola|nunca|1973|araceli|colégio|suá|vitória|mãe|ônibus|bar|vida|seis|matagal|hospital|exames|acusação|michelini|presa|três|influentes|helal|dantinho|pai|condenados|anulada|absolvidos|ninguém|crime|esquecida|18|nacional|detalhe|morrer|testemunhas|demais|coincidência|parte)/i,
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.22 },
    ...cortes.map((r) => ({ src: "whoosh", r, vol: 0.1 })),
    ...tiques.map((r) => ({ src: "tique", r, vol: 0.16 })),
    { src: "carimbo", r: 44.04, vol: 0.22 }, { src: "carimbo", r: 67.88, vol: 0.22 }, { src: "carimbo", r: 73.78, vol: 0.25 },
    { src: "impacto", r: 74.96, vol: 0.16 }, { src: "impacto", r: 102.6, vol: 0.18 },
  ],
});

const CR_LOC = "Foto: Wikimedia Commons (CC BY)";
const CR_JOR = "Reprodução · jornal da época";
const CR_TV = "Reprodução · TV, arquivo de 1977";
const CR_SBT = "Reprodução · SBT";
const AR_JOR = 1080 / 280, AR_ACU = 1080 / 702, AR_MAN = 1640 / 148, AR_DJ = 700 / 836, AR_AN = 600 / 904, AR_D = 1080 / 673;

export const Araceli: React.FC = () => (
  <Reel ctx={ctxAR}>
    {/* GANCHO */}
    <Plano r={[0.0, 2.77]} forte>
      <FotoCheia src="ar-centro" r={[0.0, 2.77]} credito={CR_LOC} pb={0.5} a={0.6} zoom={[1.25, 1.1]} />
      <TituloVivo top={520} size={140} destaque="8" linhas={[[["ELA", 0.0], ["TINHA", 0.28]], [["8", 0.54], ["ANOS", 0.92]]]} />
      <Faixa r={1.82} texto="SAIU DA ESCOLA" top={980} size={60} />
    </Plano>
    <Plano r={[2.77, 5.05]}>
      <Retrato src="ar-jornal" r={[2.77, 5.05]} ar={AR_JOR} w={1000} top={560} credito={CR_JOR} zoom={0.06} />
      <Rotulo r={2.82} texto="JORNAL DA ÉPOCA" top={460} size={34} />
      <Faixa r={3.16} texto="E NUNCA MAIS VOLTOU PRA CASA" top={860} size={54} />
    </Plano>
    {/* quando e onde */}
    <Plano r={[5.05, 8.88]}>
      <FotoCheia src="ar-centro" r={[5.05, 8.88]} credito={CR_LOC} a={0.55} />
      <Rotulo r={5.1} texto="ISSO ACONTECEU DE VERDADE" top={170} size={40} />
      <Calendario r={5.26} dia="18" mes="MAIO" sub="1973 · VITÓRIA (ES)" top={300} />
    </Plano>
    <Plano r={[8.88, 13.07]}>
      <FotoCheia src="ar-sua" r={[8.88, 13.07]} credito={CR_LOC} a={0.5} />
      <Rotulo r={9.12} texto="UMA SEXTA-FEIRA" top={330} size={42} />
      <Titulo r={11.16} top={760} size={84}>Araceli Cabrera Crespo</Titulo>
      <Faixa r={12.56} texto="8 ANOS" top={1000} size={60} />
    </Plano>
    <Plano r={[13.07, 18.34]}>
      <FotoCheia src="ar-enseada" r={[13.07, 18.34]} credito={CR_LOC} a={0.35} />
      <Marcador r={14.66} x={560} y={760} texto="COLÉGIO SÃO PEDRO" />
      <Rotulo r={16.12} texto="PRAIA DO SUÁ · VITÓRIA" top={300} size={42} />
      <Faixa r={13.9} texto="SAIU MAIS CEDO" top={1000} size={58} />
    </Plano>
    <Plano r={[18.34, 21.74]}>
      <FotoCheia src="ar-sua" r={[18.34, 21.74]} credito={CR_LOC} a={0.62} pb={0.3} pos="50% 70%" />
      <Rotulo r={18.36} texto="POR QUÊ?" top={330} size={44} />
      <Provas top={420} itens={[[18.64, "A PEDIDO DA MÃE"], [20.44, "POR CAUSA DO ÔNIBUS"]]} />
    </Plano>
    <Plano r={[21.74, 26.68]}>
      <FotoCheia src="ar-enseada" r={[21.74, 26.68]} credito={CR_LOC} a={0.5} zoom={[1.15, 1.25]} />
      <Rotulo r={22.42} texto="NA SAÍDA" top={250} size={44} />
      <Rota r={22.64} chega={24.3} de={{ x: 760, y: 560, nome: "ESCOLA" }} ate={{ x: 300, y: 920, nome: "UM BAR", sub: "a poucos minutos", lx: 120 }} />
    </Plano>
    <Plano r={[26.68, 30.82]}>
      <FotoCheia src="ar-sua" r={[26.68, 30.82]} credito={CR_LOC} pb={1} a={0.6} pos="50% 25%" zoom={[1.2, 1.35]} />
      <Rotulo r={26.76} texto="E DEPOIS DISSO..." top={330} size={44} />
      <Faixa r={28.36} texto="NINGUÉM MAIS VIU A ARACELI" top={960} size={52} />
    </Plano>
    {/* seis dias depois */}
    <Plano r={[30.82, 35.04]}>
      <FotoCheia src="ar-ponte" r={[30.82, 35.04]} credito={CR_LOC} pb={0.6} a={0.55} pos="15% 50%" />
      <Calendario r={31.32} dia="24" mes="MAIO" sub="SEIS DIAS DEPOIS" top={300} />
    </Plano>
    <Plano r={[35.04, 38.38]}>
      <FotoCheia src="ar-ponte" r={[35.04, 38.38]} credito={CR_LOC} pb={0.9} a={0.55} pos="5% 80%" zoom={[1.3, 1.45]} />
      <Rotulo r={35.09} texto="NUM MATAGAL" top={420} size={48} />
      <Faixa r={36.32} texto="ATRÁS DO HOSPITAL INFANTIL" top={900} size={52} />
    </Plano>
    <Plano r={[38.38, 42.36]}>
      <FotoCheia src="ar-centro" r={[38.38, 42.36]} credito={CR_LOC} pb={1} a={0.72} pos="50% 30%" />
      <Rotulo r={38.42} texto="O CORPO FOI ESCONDIDO" top={620} size={46} />
      <Faixa r={40.26} texto="PRA DIFICULTAR A IDENTIFICAÇÃO" top={760} size={48} />
    </Plano>
    <Plano r={[42.36, 45.8]}>
      <Retrato src="ar-jornal" r={[42.36, 45.8]} ar={AR_JOR} w={1000} top={560} credito={CR_JOR} pb={() => 0.4} />
      <Rotulo r={42.38} texto="OS EXAMES CONFIRMARAM" top={440} size={40} />
      <Carimbo r={44.04} texto="ERA A ARACELI" y={900} size={84} />
    </Plano>
    {/* a acusação */}
    <Plano r={[45.8, 52.5]}>
      <FotoCheia src="ar-anchieta" r={[45.8, 52.5]} credito={CR_LOC} pb={0.7} a={0.65} />
      <Rotulo r={45.86} texto="SEGUNDO A ACUSAÇÃO" top={270} size={42} />
      <Provas top={400} itens={[[47.96, "LEVADA A UM BAR"], [49.1, "DA FAMÍLIA MICHELINI"], [50.52, "MANTIDA PRESA"]]} />
    </Plano>
    <Plano r={[52.5, 62.72]}>
      <Retrato src="ar-acusados" r={[52.5, 62.72]} ar={AR_ACU} w={1000} top={380} credito={CR_JOR} pb={() => 0.3} zoom={0.04} />
      <Rotulo r={52.54} texto="3 ACUSADOS" top={250} size={48} />
      <Faixa r={55.66} texto="FAMÍLIAS INFLUENTES DO ES" top={1060} size={50} />
      <Marcador r={57.86} x={770} y={800} texto="PAULO HELAL" />
      <Marcador r={59.22} x={170} y={830} texto="DANTINHO" />
      <Marcador r={61.74} x={450} y={930} texto="O PAI DELE" />
    </Plano>
    {/* julgamentos */}
    <Plano r={[62.72, 66.7]}>
      <FotoCheia src="ar-anchieta" r={[62.72, 66.7]} credito={CR_LOC} pb={0.5} a={0.6} pos="30% 50%" />
      <Titulo r={63.34} top={520} size={200}>1980</Titulo>
      <Faixa r={65.54} texto="CONDENADOS" top={860} size={70} />
    </Plano>
    <Plano r={[66.7, 68.95]}>
      <Retrato src="ar-anulam" r={[66.7, 68.95]} ar={AR_AN} w={520} top={260} credito={CR_JOR} />
      <Carimbo r={67.88} texto="ANULADA" y={880} size={100} />
    </Plano>
    <Plano r={[68.95, 73.46]}>
      <FotoCheia src="ar-anchieta" r={[68.95, 73.46]} credito={CR_LOC} pb={0.8} a={0.62} pos="70% 50%" />
      <Titulo r={69.12} top={520} size={200}>1991</Titulo>
      <Rotulo r={71.36} texto="SEGUNDO JULGAMENTO" top={860} size={46} />
    </Plano>
    <Plano r={[73.46, 76.62]}>
      <Retrato src="ar-acusados" r={[73.46, 76.62]} ar={AR_ACU} w={1000} top={380} credito={CR_JOR} pb={() => 1} />
      <Carimbo r={73.78} texto="ABSOLVIDOS" y={700} size={110} />
      <Faixa r={74.96} texto="NINGUÉM PAGOU PELO CRIME" top={1080} size={54} />
    </Plano>
    {/* memória */}
    <Plano r={[76.62, 81.2]}>
      <FotoCheia src="ar-sua" r={[76.62, 81.2]} credito={CR_LOC} a={0.5} pos="50% 30%" />
      <Titulo r={77.54} top={640} size={92}>Ela não foi esquecida</Titulo>
    </Plano>
    <Plano r={[81.2, 89.3]}>
      <FotoCheia src="ar-centro" r={[81.2, 89.3]} credito={CR_LOC} a={0.6} pos="50% 70%" />
      <Calendario r={81.66} dia="18" mes="MAIO" sub="O DIA EM QUE ELA SUMIU" top={220} />
      <Faixa r={83.64} texto="DIA NACIONAL DE COMBATE AO ABUSO" top={930} size={42} />
      <Rotulo r={86.14} texto="E À EXPLORAÇÃO SEXUAL DE CRIANÇAS" top={1030} size={34} />
      <Rotulo r={88.18} texto="E ADOLESCENTES" top={1090} size={34} />
    </Plano>
    {/* gancho da parte 2 */}
    <Plano r={[89.3, 93.5]}>
      <Retrato src="ar-dantinho-jornal" r={[89.3, 93.5]} ar={AR_DJ} w={560} top={230} credito={CR_JOR} pb={() => 0.5} />
      <Rotulo r={89.78} texto="O DETALHE QUE QUASE NINGUÉM CONTA" top={960} size={36} />
    </Plano>
    <Plano r={[93.5, 98.0]}>
      <Retrato src="ar-dantinho" r={[93.5, 98.0]} ar={AR_D} w={1000} top={360} credito={CR_SBT} pb={() => 0.6} />
      <Faixa r={95.12} texto="PESSOAS LIGADAS AO CASO" top={1040} size={52} />
      <Rotulo r={96.38} texto="COMEÇARAM A MORRER" top={1140} size={44} />
    </Plano>
    <Plano r={[98.0, 102.34]}>
      <FotoCheia src="ar-centro" r={[98.0, 102.34]} credito={CR_LOC} pb={1} a={0.7} pos="50% 50%" />
      <Provas top={430} itens={[[98.12, "TESTEMUNHAS"], [99.18, "ENVOLVIDOS"], [100.56, "GENTE QUE SABIA DEMAIS"]]} />
    </Plano>
    <Plano r={[102.34, 107.17]}>
      <Retrato src="ar-acusados" r={[102.34, 107.17]} ar={AR_ACU} w={1000} top={300} credito={CR_JOR} pb={() => 1} />
      <Titulo r={102.6} top={1000} size={96}>Coincidência?</Titulo>
      <Faixa r={104.0} texto="PARTE 2 NO PERFIL" top={1140} size={52} />
    </Plano>
  </Reel>
);
