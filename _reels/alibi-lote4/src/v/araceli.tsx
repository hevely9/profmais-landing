import React from "react";
import palavras from "../../public/palavras-araceli.json";
import { Carimbo, Faixa, Marcador, Plano, Reel, Rotulo, Titulo, TituloVivo, mkCtx } from "../kit";
import { Calendario, FotoCheia, Provas, Retrato, Rota } from "../cenas";

// ÁLIBI · CASO ARACELI (Vitória/ES, 1973). Voz: clone do Iderlindo (Fish Audio, speech-1.5), gerada por parágrafo.
// Regras: nenhuma foto da vítima (menor); nada gráfico. Imagens: Wikimedia Commons (locais), recortes de jornal/TV com crédito.
type Ws = { words: { text: string; start: number; end: number }[] };

const cortes = [2.85, 5.35, 9.0, 12.85, 16.8, 21.6, 26.3, 30.5, 34.0, 37.0, 41.0, 44.0, 50.95, 60.1, 63.4, 65.55, 69.6, 72.7, 76.9, 84.1, 88.4, 92.9, 96.4];
const tiques = [16.9, 18.6, 20.3, 45.5, 46.62, 48.22, 55.46, 56.86, 59.1, 93.04, 93.64, 94.68];

export const ctxAR = mkCtx({
  caso: "", audio: "ar-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 100.3, final: "parte2",
  continua: ["PARTE 2", "as mortes que ninguém explicou", "segue o Álibi ↗"], cta: ["", ""],
  chave: /^(8|oito|escola|nunca|1973|araceli|colégio|suá|vitória|mãe|ônibus|bar|vida|seis|matagal|hospital|exames|acusação|michelini|presa|três|influentes|helal|dantinho|pai|condenados|anulada|absolvidos|ninguém|crime|esquecida|18|nacional|detalhe|morrer|testemunhas|demais|coincidência|parte)/i,
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.22 },
    ...cortes.map((r) => ({ src: "whoosh", r, vol: 0.1 })),
    ...tiques.map((r) => ({ src: "tique", r, vol: 0.16 })),
    { src: "carimbo", r: 42.62, vol: 0.22 }, { src: "carimbo", r: 64.48, vol: 0.22 }, { src: "carimbo", r: 69.84, vol: 0.25 },
    { src: "impacto", r: 71.02, vol: 0.16 }, { src: "impacto", r: 96.52, vol: 0.18 },
  ],
});

const CR_LOC = "Foto: Wikimedia Commons (CC BY)";
const CR_JOR = "Reprodução · jornal da época";
const CR_TV = "Reprodução · TV, arquivo de 1977";
const CR_SBT = "Reprodução · SBT";
const AR_ACU = 1080 / 702, AR_MAN = 1640 / 148, AR_DJ = 700 / 836, AR_AN = 600 / 904, AR_D = 1080 / 673;

export const Araceli: React.FC = () => (
  <Reel ctx={ctxAR}>
    {/* GANCHO */}
    <Plano r={[0, 2.85]} forte>
      <FotoCheia src="ar-tv1977" r={[0, 2.85]} credito={CR_TV} pb={0.6} a={0.5} />
      <TituloVivo top={520} size={140} destaque="8" linhas={[[["ELA", 0], ["TINHA", 0.36]], [["8", 0.58], ["ANOS", 0.94]]]} />
      <Faixa r={1.96} texto="SAIU DA ESCOLA" top={980} size={60} />
    </Plano>
    <Plano r={[2.85, 5.35]}>
      <Retrato src="ar-manchete" r={[2.85, 5.35]} ar={AR_MAN} w={1000} top={560} credito={CR_JOR} zoom={0.05} />
      <Rotulo r={2.9} texto="JORNAL DA ÉPOCA" top={460} size={34} />
      <Faixa r={3.58} texto="E NUNCA MAIS VOLTOU PRA CASA" top={860} size={54} />
    </Plano>
    {/* quando e onde */}
    <Plano r={[5.35, 9.0]}>
      <FotoCheia src="ar-centro" r={[5.35, 9.0]} credito={CR_LOC} a={0.55} />
      <Rotulo r={5.4} texto="ISSO ACONTECEU DE VERDADE" top={170} size={40} />
      <Calendario r={5.42} dia="18" mes="MAIO" sub="1973 · VITÓRIA (ES)" top={300} />
    </Plano>
    <Plano r={[9.0, 12.85]}>
      <FotoCheia src="ar-sua" r={[9.0, 12.85]} credito={CR_LOC} a={0.5} />
      <Rotulo r={9.06} texto="UMA SEXTA-FEIRA" top={330} size={42} />
      <Titulo r={10.96} top={760} size={84}>Araceli Cabrera Crespo</Titulo>
      <Faixa r={12.34} texto="8 ANOS" top={1000} size={60} />
    </Plano>
    <Plano r={[12.85, 16.8]}>
      <FotoCheia src="ar-enseada" r={[12.85, 16.8]} credito={CR_LOC} a={0.35} />
      <Marcador r={13.42} x={560} y={760} texto="COLÉGIO SÃO PEDRO" />
      <Rotulo r={14.72} texto="PRAIA DO SUÁ · VITÓRIA" top={300} size={42} />
    </Plano>
    <Plano r={[16.8, 21.6]}>
      <FotoCheia src="ar-sua" r={[16.8, 21.6]} credito={CR_LOC} a={0.62} pb={0.3} pos="50% 70%" />
      <Provas top={420} itens={[[16.88, "SAIU MAIS CEDO"], [18.6, "A PEDIDO DA MÃE"], [20.32, "POR CAUSA DO ÔNIBUS"]]} />
    </Plano>
    <Plano r={[21.6, 26.3]}>
      <FotoCheia src="ar-enseada" r={[21.6, 26.3]} credito={CR_LOC} a={0.5} zoom={[1.15, 1.25]} />
      <Rotulo r={21.7} texto="NA SAÍDA" top={250} size={44} />
      <Rota r={22.4} chega={24.18} de={{ x: 760, y: 560, nome: "ESCOLA" }} ate={{ x: 300, y: 920, nome: "UM BAR", sub: "a poucos minutos", lx: 120 }} />
    </Plano>
    <Plano r={[26.3, 30.5]}>
      <FotoCheia src="ar-tv1977" r={[26.3, 30.5]} credito={CR_TV} pb={0.85} a={0.45} />
      <Rotulo r={26.4} texto="E DEPOIS DISSO..." top={330} size={44} />
      <Faixa r={28.08} texto="NINGUÉM MAIS VIU A ARACELI" top={960} size={52} />
    </Plano>
    {/* seis dias depois */}
    <Plano r={[30.5, 34.0]}>
      <FotoCheia src="ar-ponte" r={[30.5, 34.0]} credito={CR_LOC} pb={0.6} a={0.55} pos="15% 50%" />
      <Calendario r={30.6} dia="24" mes="MAIO" sub="SEIS DIAS DEPOIS" top={300} />
    </Plano>
    <Plano r={[34.0, 37.0]}>
      <FotoCheia src="ar-ponte" r={[34.0, 37.0]} credito={CR_LOC} pb={0.9} a={0.55} pos="5% 80%" zoom={[1.3, 1.45]} />
      <Rotulo r={34.05} texto="NUM MATAGAL" top={420} size={48} />
      <Faixa r={35.08} texto="ATRÁS DO HOSPITAL INFANTIL" top={900} size={52} />
    </Plano>
    <Plano r={[37.0, 41.0]}>
      <FotoCheia src="ar-centro" r={[37.0, 41.0]} credito={CR_LOC} pb={1} a={0.72} pos="50% 30%" />
      <Rotulo r={37.06} texto="O CORPO FOI ESCONDIDO" top={620} size={46} />
      <Faixa r={38.96} texto="PRA DIFICULTAR A IDENTIFICAÇÃO" top={760} size={48} />
    </Plano>
    <Plano r={[41.0, 44.0]}>
      <Retrato src="ar-manchete" r={[41.0, 44.0]} ar={AR_MAN} w={1000} top={560} credito={CR_JOR} pb={() => 0.4} />
      <Rotulo r={41.04} texto="OS EXAMES CONFIRMARAM" top={440} size={40} />
      <Carimbo r={42.62} texto="ERA A ARACELI" y={900} size={84} />
    </Plano>
    {/* a acusação */}
    <Plano r={[44.0, 50.95]}>
      <FotoCheia src="ar-anchieta" r={[44.0, 50.95]} credito={CR_LOC} pb={0.7} a={0.65} />
      <Rotulo r={44.0} texto="SEGUNDO A ACUSAÇÃO" top={270} size={42} />
      <Provas top={400} itens={[[45.54, "LEVADA A UM BAR"], [46.62, "DA FAMÍLIA MICHELINI"], [48.22, "MANTIDA PRESA"]]} />
    </Plano>
    <Plano r={[50.95, 60.1]}>
      <Retrato src="ar-acusados" r={[50.95, 60.1]} ar={AR_ACU} w={1000} top={380} credito={CR_JOR} pb={() => 0.3} zoom={0.04} />
      <Rotulo r={51.0} texto="3 ACUSADOS" top={250} size={48} />
      <Faixa r={53.4} texto="FAMÍLIAS INFLUENTES DO ES" top={1060} size={50} />
      <Marcador r={55.46} x={760} y={560} texto="PAULO HELAL" />
      <Marcador r={56.86} x={150} y={700} texto="DANTE MICHELINI, O DANTINHO" />
      <Marcador r={59.1} x={430} y={820} texto="E O PAI DELE" />
    </Plano>
    {/* julgamentos */}
    <Plano r={[60.1, 63.4]}>
      <FotoCheia src="ar-anchieta" r={[60.1, 63.4]} credito={CR_LOC} pb={0.5} a={0.6} pos="30% 50%" />
      <Titulo r={60.34} top={520} size={200}>1980</Titulo>
      <Faixa r={62.24} texto="CONDENADOS" top={860} size={70} />
    </Plano>
    <Plano r={[63.4, 65.55]}>
      <Retrato src="ar-anulam" r={[63.4, 65.55]} ar={AR_AN} w={520} top={260} credito={CR_JOR} />
      <Carimbo r={64.48} texto="ANULADA" y={880} size={100} />
    </Plano>
    <Plano r={[65.55, 69.6]}>
      <FotoCheia src="ar-anchieta" r={[65.55, 69.6]} credito={CR_LOC} pb={0.8} a={0.62} pos="70% 50%" />
      <Titulo r={65.92} top={520} size={200}>1991</Titulo>
      <Rotulo r={67.64} texto="SEGUNDO JULGAMENTO" top={860} size={46} />
    </Plano>
    <Plano r={[69.6, 72.7]}>
      <Retrato src="ar-acusados" r={[69.6, 72.7]} ar={AR_ACU} w={1000} top={380} credito={CR_JOR} pb={() => 1} />
      <Carimbo r={69.84} texto="ABSOLVIDOS" y={700} size={110} />
      <Faixa r={71.02} texto="NINGUÉM PAGOU PELO CRIME" top={1080} size={54} />
    </Plano>
    {/* memória */}
    <Plano r={[72.7, 76.9]}>
      <FotoCheia src="ar-sua" r={[72.7, 76.9]} credito={CR_LOC} a={0.5} pos="50% 30%" />
      <Titulo r={73.26} top={640} size={92}>Ela não foi esquecida</Titulo>
    </Plano>
    <Plano r={[76.9, 84.1]}>
      <FotoCheia src="ar-centro" r={[76.9, 84.1]} credito={CR_LOC} a={0.6} pos="50% 70%" />
      <Calendario r={77.16} dia="18" mes="MAIO" sub="O DIA EM QUE ELA SUMIU" top={220} />
      <Faixa r={78.92} texto="DIA NACIONAL DE COMBATE AO ABUSO" top={930} size={42} />
      <Rotulo r={81.16} texto="E À EXPLORAÇÃO SEXUAL DE CRIANÇAS" top={1030} size={34} />
      <Rotulo r={82.98} texto="E ADOLESCENTES" top={1090} size={34} />
    </Plano>
    {/* gancho da parte 2 */}
    <Plano r={[84.1, 88.4]}>
      <Retrato src="ar-dantinho-jornal" r={[84.1, 88.4]} ar={AR_DJ} w={560} top={230} credito={CR_JOR} pb={() => 0.5} />
      <Rotulo r={84.22} texto="O DETALHE QUE QUASE NINGUÉM CONTA" top={960} size={36} />
    </Plano>
    <Plano r={[88.4, 92.9]}>
      <Retrato src="ar-dantinho" r={[88.4, 92.9]} ar={AR_D} w={1000} top={360} credito={CR_SBT} pb={() => 0.6} />
      <Faixa r={89.42} texto="PESSOAS LIGADAS AO CASO" top={1040} size={52} />
      <Rotulo r={90.66} texto="COMEÇARAM A MORRER" top={1140} size={44} />
    </Plano>
    <Plano r={[92.9, 96.4]}>
      <FotoCheia src="ar-centro" r={[92.9, 96.4]} credito={CR_LOC} pb={1} a={0.7} pos="50% 50%" />
      <Provas top={430} itens={[[93.04, "TESTEMUNHAS"], [93.64, "ENVOLVIDOS"], [94.68, "GENTE QUE SABIA DEMAIS"]]} />
    </Plano>
    <Plano r={[96.4, 100.65]}>
      <Retrato src="ar-acusados" r={[96.4, 100.65]} ar={AR_ACU} w={1000} top={300} credito={CR_JOR} pb={() => 1} />
      <Titulo r={96.52} top={1000} size={96}>Coincidência?</Titulo>
      <Faixa r={97.86} texto="PARTE 2 NO PERFIL" top={1140} size={52} />
    </Plano>
  </Reel>
);
