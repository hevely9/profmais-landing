import React from "react";
import palavras from "../../public/palavras-padre.json";
import { Carimbo, Faixa, Marcador, Plano, Reel, Rotulo, Titulo, TituloVivo, mkCtx } from "../kit";
import { Calendario, FotoCheia, Provas, Retrato, Rota } from "../cenas";

// ÁLIBI · PADRE PAULO RÉGIS (Vila Velha/Guarapari, ES, dez/2026). Voz: Fish (app, voz "Jornalista"), pausas encurtadas.
// Regras: nada de corpo/cova em detalhe; acusações sempre "segundo a polícia". Imagens: reprodução de reportagens + Commons.
type Ws = { words: { text: string; start: number; end: number }[] };

const cortes = [4.9, 11.5, 17.5, 22.5, 27.0, 31.4, 35.1, 38.3, 41.4, 46.9, 50.3, 55.2, 58.2, 62.4, 65.9, 71.6, 75.8, 80.5, 84.8, 88.9, 94.3, 100.1, 106.1, 112.1,
  114.5, 118.4, 121.2, 126.1, 132.5, 138.6, 144.0, 148.5, 152.3, 156.2, 160.9, 164.0, 170.1, 175.8, 179.6, 185.3, 189.9, 194.7, 200.9, 205.7, 212.2, 216.5,
  220.3, 224.4, 229.4, 232.6, 237.0, 240.0, 244.1, 248.8];
const tiques = [28.5, 30.8, 135.5, 137.8, 156.4, 157.8, 158.9, 171.6, 174.0, 195.9, 197.8, 199.3, 206.9, 210.1, 232.8, 237.3, 238.8];

export const ctxPD = mkCtx({
  caso: "", audio: "pd-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 251.75, final: "alibi", proximo: "NO PERFIL", cta: ["", ""],
  chave: /^(últimas|imagens|câmera|guarapari|passageiro|15|cova|ninguém|65|colatina|34|fevereiro|fiéis|domingo|última|folga|elevador|homem|obrigado|setiba|mata|família|respondida|explosão|queimado|óculos|lá|picape|rômulo|26|preso|escondeu|helicóptero|drones|cães|desaparecido|sol|baleado|confessou|vídeo|identidade|crucifixo|perícia|acaso|oportunidade|sigilo|três|latrocínio|queimou|ajudou|íntegro|evangelho)/i,
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.3 },
    ...cortes.map((r) => ({ src: "whoosh", r, vol: 0.1 })),
    ...tiques.map((r) => ({ src: "tique", r, vol: 0.16 })),
    { src: "impacto", r: 21.3, vol: 0.18 }, { src: "impacto", r: 99.4, vol: 0.3 },
    { src: "carimbo", r: 92.2, vol: 0.22 }, { src: "carimbo", r: 159.4, vol: 0.22 }, { src: "carimbo", r: 184.4, vol: 0.25 }, { src: "carimbo", r: 228.4, vol: 0.22 },
  ],
});

const CR_CAM = "Reprodução · câmera de monitoramento / Metrópoles";
const CR_ELEV = "Reprodução · câmera do elevador / Metrópoles";
const CR_MET = "Reprodução · Metrópoles";
const CR_RS = "Reprodução · redes sociais";
const CR_SBT = "Reprodução · SBT";
const CR_TVG = "Reprodução · TV Guarapari";
const CR_LOC = "Foto: Wikimedia Commons (CC BY-SA)";
const AR_CAM2 = 1170 / 410, AR_C2 = 640 / 350, AR_CAM = 1200 / 720, AR_ELEV = 600 / 650, AR_RET = 600 / 800, AR_ROM = 520 / 800, AR_DEL = 1280 / 330, AR_OC = 600 / 670, AR_PB = 675 / 450;

export const Padre: React.FC = () => (
  <Reel ctx={ctxPD}>
    {/* GANCHO */}
    <Plano r={[0.0, 4.9]} forte>
      <Retrato src="pd-x-camera" r={[0.0, 4.9]} ar={AR_CAM} w={1000} top={560} credito={CR_CAM} zoom={0.1} />
      <TituloVivo top={250} size={96} destaque="ÚLTIMAS" linhas={[[["UMA", 0.7], ["DAS", 0.9]], [["ÚLTIMAS", 1.2], ["IMAGENS", 1.7]]]} />
      <Marcador r={2.4} x={690} y={680} texto="PADRE PAULO" />
    </Plano>
    <Plano r={[4.9, 11.5]}>
      <FotoCheia src="pd-c-rodsol" r={[4.9, 11.5]} credito={CR_LOC} a={0.45} zoom={[1.15, 1.3]} />
      <Rotulo r={5.1} texto="CÂMERA DE TRÂNSITO" top={240} size={42} />
      <Rota r={7.8} chega={9.2} de={{ x: 780, y: 520, nome: "VILA VELHA" }} ate={{ x: 330, y: 960, nome: "GUARAPARI", sub: "Espírito Santo", lx: 120 }} />
    </Plano>
    <Plano r={[11.5, 17.5]}>
      <Retrato src="pd-x-camera" r={[11.5, 17.5]} ar={AR_CAM} w={1000} top={560} credito={CR_CAM} zoom={0.14} />
      <Rotulo r={11.6} texto="NO BANCO DO PASSAGEIRO" top={380} size={44} />
      <Marcador r={12.2} x={240} y={690} texto="QUEM?" />
      <Faixa r={14.4} texto="CONHECIA HAVIA 15 DIAS" top={1240} size={56} />
    </Plano>
    <Plano r={[17.5, 22.5]}>
      <FotoCheia src="pd-x-setiba" r={[17.5, 22.5]} credito={CR_MET} a={0.4} zoom={[1.05, 1.2]} />
      <Rotulo r={17.5} texto="TRÊS DIAS DEPOIS" top={300} size={46} />
      <Faixa r={21.0} texto="UMA COVA RASA" top={1000} size={66} />
    </Plano>
    <Plano r={[22.5, 27.0]}>
      <Retrato src="pd-x-pb" r={[22.5, 27.0]} ar={AR_PB} w={1000} top={300} credito={CR_MET} pb={() => 1} />
      <Titulo r={23.9} top={1000} size={78}>O que aconteceu entre os dois?</Titulo>
    </Plano>
    {/* quem era */}
    <Plano r={[27.0, 31.4]}>
      <Retrato src="pd-x-padre-camisa" r={[27.0, 31.4]} ar={AR_RET} w={560} top={170} credito={CR_RS} />
      <Provas top={980} itens={[[28.5, "65 ANOS"], [30.8, "DE COLATINA (ES)"]]} />
    </Plano>
    <Plano r={[31.4, 35.1]}>
      <FotoCheia src="pd-padre-paulo-regis" r={[31.4, 35.1]} credito={CR_RS} a={0.35} pos="45% 40%" />
      <Titulo r={32.4} top={980} size={150}>34 anos</Titulo>
      <Faixa r={33.4} texto="DE SACERDÓCIO" top={1170} size={56} />
    </Plano>
    <Plano r={[35.1, 38.3]}>
      <FotoCheia src="pd-padre-es" r={[35.1, 38.3]} credito={CR_RS} a={0.35} pos="55% 40%" />
      <Rotulo r={35.3} texto="FEVEREIRO DE 2026" top={260} size={44} />
      <Faixa r={36.8} texto="PARÓQUIA SANTA MÃE DE DEUS" top={1060} size={50} />
    </Plano>
    <Plano r={[38.3, 41.4]}>
      <FotoCheia src="pd-padre-es" r={[38.3, 41.4]} credito={CR_RS} a={0.4} pos="50% 25%" zoom={[1.3, 1.42]} />
      <Rotulo r={39.0} texto="BAIRRO IBES · VILA VELHA" top={300} size={44} />
    </Plano>
    <Plano r={[41.4, 46.9]}>
      <FotoCheia src="pd-padre-regis" r={[41.4, 46.9]} credito={CR_RS} a={0.35} pos="45% 40%" />
      <Rotulo r={42.3} texto="FICOU CONHECIDO POR..." top={260} size={42} />
      <Faixa r={44.5} texto="CUMPRIMENTAR UM POR UM" top={1060} size={54} />
    </Plano>
    <Plano r={[46.9, 50.3]}>
      <Retrato src="pd-x-padre-sorri" r={[46.9, 50.3]} ar={AR_RET} w={600} top={200} credito={CR_RS} />
      <Provas top={1050} itens={[[48.6, "IDOSOS"], [49.7, "CRIANÇAS"]]} />
    </Plano>
    <Plano r={[50.3, 55.2]}>
      <FotoCheia src="pd-padre-paulo-regis" r={[50.3, 55.2]} credito={CR_RS} a={0.45} pos="40% 30%" zoom={[1.2, 1.32]} />
      <Calendario r={51.8} dia="6" mes="DEZ" sub="DOMINGO · MISSA" top={300} />
    </Plano>
    <Plano r={[55.2, 58.2]}>
      <Retrato src="pd-x-pb" r={[55.2, 58.2]} ar={AR_PB} w={1000} top={360} credito={CR_MET} pb={() => 1} zoom={0.12} />
      <Titulo r={56.6} top={1060} size={90}>Seria a última.</Titulo>
    </Plano>
    {/* a segunda-feira */}
    <Plano r={[58.2, 62.4]}>
      <FotoCheia src="pd-padre-regis" r={[58.2, 62.4]} credito={CR_RS} a={0.6} pb={0.6} pos="45% 35%" zoom={[1.2, 1.3]} />
      <Calendario r={59.7} dia="7" mes="DEZ" sub="SEGUNDA · DIA DE FOLGA" top={300} />
    </Plano>
    <Plano r={[62.4, 65.9]}>
      <Retrato src="pd-x-padre-camisa" r={[62.4, 65.9]} ar={AR_RET} w={520} top={170} credito={CR_RS} pb={() => 0.4} />
      <Rotulo r={62.6} texto="DE MANHÃ, AOS OUTROS PADRES:" top={900} size={36} />
      <Titulo r={63.5} top={970} size={110}>"Bom dia"</Titulo>
    </Plano>
    <Plano r={[65.9, 71.6]}>
      <Retrato src="pd-x-elevador" r={[65.9, 71.6]} ar={AR_ELEV} w={760} top={300} credito={CR_ELEV} zoom={0.1} />
      <Rotulo r={67.2} texto="CÂMERA DO ELEVADOR" top={200} size={44} />
      <Marcador r={70.0} x={540} y={700} texto="UM HOMEM" />
    </Plano>
    <Plano r={[71.6, 75.8]}>
      <Retrato src="pd-x-camera" r={[71.6, 75.8]} ar={AR_CAM} w={1000} top={560} credito={CR_CAM} zoom={0.12} />
      <Rotulo r={71.8} texto="O MESMO HOMEM" top={380} size={48} />
      <Marcador r={72.4} x={240} y={690} texto="AQUI" />
      <Marcador r={74.0} x={690} y={680} texto="O PADRE" />
    </Plano>
    <Plano r={[75.8, 80.5]}>
      <Retrato src="pd-x-camera2" r={[75.8, 80.5]} ar={AR_CAM2} w={1040} top={600} credito={CR_SBT} zoom={0.12} />
      <Rotulo r={75.8} texto="SEGUNDO A POLÍCIA" top={440} size={44} />
      <Faixa r={77.8} texto="ELE NÃO FOI OBRIGADO" top={1060} size={58} />
    </Plano>
    <Plano r={[80.5, 84.8]}>
      <FotoCheia src="pd-c-rodsol2" r={[80.5, 84.8]} credito={CR_LOC} a={0.4} noite />
      <Rotulo r={81.4} texto="A TARDE INTEIRA JUNTOS" top={300} size={44} />
      <Faixa r={83.6} texto="À NOITE..." top={1060} size={62} />
    </Plano>
    <Plano r={[84.8, 88.9]}>
      <FotoCheia src="pd-x-setiba" r={[84.8, 88.9]} credito={CR_MET} a={0.55} noite pos="50% 30%" />
      <Titulo r={85.2} top={420} size={110}>Setiba Ville</Titulo>
      <Rotulo r={86.6} texto="LOTEAMENTO CERCADO DE MATA" top={620} size={40} />
    </Plano>
    <Plano r={[88.9, 94.3]}>
      <Retrato src="pd-x-pb" r={[88.9, 94.3]} ar={AR_PB} w={1000} top={300} credito={CR_MET} pb={() => 1} />
      <Rotulo r={90.1} texto="A FAMÍLIA MANDAVA MENSAGENS" top={1000} size={40} />
      <Carimbo r={92.2} texto="SEM RESPOSTA" y={760} size={96} />
    </Plano>
    {/* o carro */}
    <Plano r={[94.3, 100.1]}>
      <FotoCheia src="pd-x-setiba" r={[94.3, 100.1]} credito={CR_MET} a={0.78} noite pos="50% 60%" zoom={[1.3, 1.4]} />
      <Calendario r={94.7} dia="8" mes="DEZ" sub="TERÇA · 2H DA MANHÃ" top={260} />
      <Faixa r={99.3} texto="UMA EXPLOSÃO" top={1060} size={70} />
    </Plano>
    <Plano r={[100.1, 106.1]} forte>
      <FotoCheia src="pd-x-carro" r={[100.1, 106.1]} credito={CR_MET} a={0.3} zoom={[1.05, 1.2]} />
      <Rotulo r={100.6} texto="QUANDO AMANHECEU" top={300} size={44} />
      <Faixa r={103.4} texto="O CARRO DO PADRE, QUEIMADO" top={1060} size={54} />
    </Plano>
    <Plano r={[106.1, 112.1]}>
      <Retrato src="pd-x-oculos" r={[106.1, 112.1]} ar={AR_OC} w={760} top={250} credito={CR_MET} zoom={0.15} />
      <Faixa r={108.2} texto="OS ÓCULOS DO PADRE" top={1130} size={56} />
      <Rotulo r={109.5} texto="QUEBRADOS, SEM UMA DAS LENTES" top={1230} size={34} />
    </Plano>
    <Plano r={[112.1, 114.5]}>
      <Retrato src="pd-x-carro2" r={[112.1, 114.5]} ar={AR_C2} w={1000} top={380} credito={CR_SBT} pb={() => 1} />
      <Titulo r={112.4} top={1000} size={96}>Mas o padre não estava lá.</Titulo>
    </Plano>
    <Plano r={[114.5, 118.4]}>
      <FotoCheia src="pd-c-rodsol2" r={[114.5, 118.4]} credito={CR_LOC} a={0.55} noite pos="30% 50%" zoom={[1.2, 1.3]} />
      <Rotulo r={114.8} texto="OUTRA CÂMERA, NAQUELA NOITE" top={300} size={40} />
      <Faixa r={117.8} texto="UMA PICAPE BRANCA" top={1060} size={62} />
    </Plano>
    <Plano r={[118.4, 121.2]}>
      <FotoCheia src="pd-c-rodsol" r={[118.4, 121.2]} credito={CR_LOC} a={0.6} noite pos="60% 50%" zoom={[1.25, 1.35]} />
      <Rotulo r={118.8} texto="NA MESMA DIREÇÃO DO CARRO" top={300} size={42} />
    </Plano>
    <Plano r={[121.2, 126.1]}>
      <FotoCheia src="pd-c-rodsol2" r={[121.2, 126.1]} credito={CR_LOC} a={0.6} noite pos="70% 50%" zoom={[1.3, 1.4]} />
      <Rotulo r={121.5} texto="ATÉ AGORA" top={300} size={44} />
      <Faixa r={123.3} texto="LIGAÇÃO NÃO CONFIRMADA" top={1060} size={56} />
    </Plano>
    {/* o suspeito */}
    <Plano r={[126.1, 132.5]}>
      <Retrato src="pd-x-romulo" r={[126.1, 132.5]} ar={AR_ROM} w={560} top={170} credito={CR_RS} />
      <Rotulo r={127.0} texto="O HOMEM DAS IMAGENS" top={90} size={36} />
      <Titulo r={128.9} top={1060} size={70}>Rômulo Teixeira Pinto</Titulo>
      <Faixa r={130.8} texto="26 ANOS" top={1220} size={52} />
    </Plano>
    <Plano r={[132.5, 138.6]}>
      <FotoCheia src="pd-x-romulo" r={[132.5, 138.6]} credito={CR_RS} a={0.62} pb={0.8} pos="50% 30%" />
      <Rotulo r={132.8} texto="SEGUNDO A SECRETARIA DE JUSTIÇA" top={300} size={34} />
      <Provas top={420} itens={[[135.5, "QUASE 2 ANOS PRESO"], [137.8, "FURTO · TRÁFICO · ARMA"]]} />
    </Plano>
    <Plano r={[138.6, 144.0]}>
      <FotoCheia src="pd-x-romulo" r={[138.6, 144.0]} credito={CR_RS} a={0.62} pb={0.8} pos="50% 60%" zoom={[1.2, 1.3]} />
      <Provas top={420} itens={[[135.5, "QUASE 2 ANOS PRESO"], [137.8, "FURTO · TRÁFICO · ARMA"], [141.6, "SOLTO EM AGOSTO DE 2025"]]} />
    </Plano>
    <Plano r={[144.0, 148.5]}>
      <FotoCheia src="pd-x-core" r={[144.0, 148.5]} credito={CR_MET} a={0.4} pos="50% 30%" />
      <Faixa r={144.8} texto="PRISÃO DECRETADA" top={300} size={60} />
      <Rotulo r={147.0} texto="ELE SE ESCONDEU NA MATA" top={1060} size={42} />
    </Plano>
    <Plano r={[148.5, 152.3]}>
      <FotoCheia src="pd-x-core" r={[148.5, 152.3]} credito={CR_MET} a={0.5} pos="50% 70%" zoom={[1.25, 1.35]} />
      <Rotulo r={149.5} texto="DELEGADO FRANCO MALINI" top={300} size={40} />
    </Plano>
    <Plano r={[152.3, 156.2]}>
      <FotoCheia src="pd-x-setiba" r={[152.3, 156.2]} credito={CR_MET} a={0.45} pos="20% 40%" zoom={[1.3, 1.4]} />
      <Faixa r={152.3} texto="FUGIA PARA A VEGETAÇÃO" top={1060} size={54} />
    </Plano>
    <Plano r={[156.2, 160.9]}>
      <FotoCheia src="pd-x-core" r={[156.2, 160.9]} credito={CR_MET} a={0.6} pb={0.5} />
      <Provas top={380} itens={[[156.4, "HELICÓPTERO"], [157.8, "DRONES"], [158.9, "CÃES"]]} />
      <Carimbo r={159.4} texto="NADA" y={1000} size={120} />
    </Plano>
    <Plano r={[160.9, 164.0]}>
      <Retrato src="pd-x-pb" r={[160.9, 164.0]} ar={AR_PB} w={1000} top={360} credito={CR_MET} pb={() => 1} />
      <Faixa r={161.6} texto="E O PADRE CONTINUAVA DESAPARECIDO" top={1060} size={44} />
    </Plano>
    {/* a prisão */}
    <Plano r={[164.0, 170.1]}>
      <FotoCheia src="pd-c-rodsol" r={[164.0, 170.1]} credito={CR_LOC} a={0.4} zoom={[1.1, 1.25]} />
      <Calendario r={164.2} dia="10" mes="DEZ" sub="QUINTA · DE MANHÃ" top={260} />
      <Faixa r={168.6} texto="À BEIRA DA RODOVIA DO SOL" top={1060} size={52} />
    </Plano>
    <Plano r={[170.1, 175.8]}>
      <FotoCheia src="pd-x-romulo" r={[170.1, 175.8]} credito={CR_RS} a={0.62} pb={0.8} pos="50% 40%" zoom={[1.3, 1.4]} />
      <Rotulo r={170.1} texto="SEGUNDO A POLÍCIA" top={300} size={42} />
      <Provas top={420} itens={[[171.6, "TENTOU TOMAR A ARMA"], [174.0, "BALEADO NA PERNA"]]} />
    </Plano>
    <Plano r={[175.8, 179.6]}>
      <Retrato src="pd-x-camera2" r={[175.8, 179.6]} ar={AR_CAM2} w={1040} top={500} credito={CR_SBT} pb={() => 0.6} />
      <Rotulo r={175.8} texto="PRIMEIRA VERSÃO" top={360} size={44} />
      <Faixa r={177.3} texto="“O PADRE DEIXOU O CARRO COMIGO”" top={1060} size={44} />
    </Plano>
    <Plano r={[179.6, 185.3]}>
      <FotoCheia src="pd-x-romulo" r={[179.6, 185.3]} credito={CR_RS} a={0.6} pb={1} pos="50% 70%" zoom={[1.1, 1.2]} />
      <Rotulo r={180.4} texto="JÁ NO HOSPITAL" top={300} size={44} />
      <Carimbo r={184.4} texto="CONFESSOU" y={1060} size={104} />
    </Plano>
    <Plano r={[185.3, 189.9]}>
      <FotoCheia src="pd-x-setiba" r={[185.3, 189.9]} credito={CR_MET} a={0.45} pos="50% 50%" />
      <Rotulo r={185.6} texto="POR CHAMADA DE VÍDEO" top={300} size={44} />
      <Faixa r={188.3} texto="ATÉ UMA COVA RASA" top={1060} size={58} />
    </Plano>
    <Plano r={[189.9, 194.7]}>
      <FotoCheia src="pd-x-carro" r={[189.9, 194.7]} credito={CR_MET} a={0.5} pb={0.6} zoom={[1.2, 1.32]} />
      <Rotulo r={192.3} texto="PERTO DE ONDE O CARRO QUEIMOU" top={300} size={38} />
    </Plano>
    <Plano r={[194.7, 200.9]}>
      <Retrato src="pd-x-padre-camisa" r={[194.7, 200.9]} ar={AR_RET} w={520} top={150} credito={CR_RS} pb={() => 0.7} />
      <Provas top={900} itens={[[195.9, "A IDENTIDADE DO PADRE"], [197.8, "A CHAVE DO CARRO"], [199.3, "COM UM CRUCIFIXO"]]} />
    </Plano>
    <Plano r={[200.9, 205.7]}>
      <FotoCheia src="pd-x-setiba" r={[200.9, 205.7]} credito={CR_MET} a={0.7} pb={1} pos="70% 40%" zoom={[1.3, 1.4]} />
      <Rotulo r={201.6} texto="SEGUNDO A POLÍCIA" top={300} size={42} />
    </Plano>
    <Plano r={[205.7, 212.2]}>
      <FotoCheia src="pd-x-carro" r={[205.7, 212.2]} credito={CR_MET} a={0.65} pb={1} pos="50% 30%" zoom={[1.2, 1.3]} />
      <Provas top={420} itens={[[206.9, "PERÍCIA: CAUSA DA MORTE"], [210.1, "SEM DEPOIMENTO FORMAL"]]} />
    </Plano>
    {/* o que falta */}
    <Plano r={[212.2, 216.5]}>
      <Retrato src="pd-x-camera" r={[212.2, 216.5]} ar={AR_CAM} w={1000} top={560} credito={CR_CAM} pb={() => 0.8} />
      <Rotulo r={212.4} texto="PARA A POLÍCIA" top={400} size={44} />
      <Faixa r={214.8} texto="NÃO FOI POR ACASO" top={1240} size={60} />
    </Plano>
    <Plano r={[216.5, 220.3]}>
      <Retrato src="pd-x-delegacia" r={[216.5, 220.3]} ar={AR_DEL} w={1060} top={760} credito={CR_TVG} zoom={0.15} />
      <Rotulo r={217.4} texto="DELEGADO TARCÍSIO OTONI" top={620} size={42} />
    </Plano>
    <Plano r={[220.3, 224.4]}>
      <Retrato src="pd-x-camera" r={[220.3, 224.4]} ar={AR_CAM} w={1000} top={300} credito={CR_CAM} pb={() => 0.5} zoom={0.15} />
      <Faixa r={220.3} texto="“NÃO FOI UM CRIME" top={1000} size={52} />
      <Faixa r={220.8} texto="DE OPORTUNIDADE”" top={1100} size={52} />
    </Plano>
    <Plano r={[224.4, 229.4]}>
      <FotoCheia src="pd-x-romulo" r={[224.4, 229.4]} credito={CR_RS} a={0.6} pb={1} pos="50% 30%" />
      <Rotulo r={225.0} texto="COMO ELES SE CONHECERAM?" top={300} size={40} />
      <Carimbo r={228.4} texto="SIGILO" y={1000} size={120} />
    </Plano>
    <Plano r={[229.4, 232.6]}>
      <Retrato src="pd-x-pb" r={[229.4, 232.6]} ar={AR_PB} w={1000} top={300} credito={CR_MET} pb={() => 1} />
      <Titulo r={229.5} top={1000} size={110}>3 perguntas</Titulo>
    </Plano>
    <Plano r={[232.6, 237.0]}>
      <FotoCheia src="pd-x-carro" r={[232.6, 237.0]} credito={CR_MET} a={0.65} pb={1} />
      <Provas top={380} itens={[[232.8, "HOMICÍDIO OU LATROCÍNIO?"]]} />
    </Plano>
    <Plano r={[237.0, 240.0]}>
      <FotoCheia src="pd-x-carro" r={[237.0, 240.0]} credito={CR_MET} a={0.65} pb={1} pos="50% 80%" zoom={[1.3, 1.4]} />
      <Provas top={380} itens={[[232.8, "HOMICÍDIO OU LATROCÍNIO?"], [237.3, "QUEM QUEIMOU O CARRO?"], [238.8, "ALGUÉM AJUDOU?"]]} />
    </Plano>
    {/* despedida */}
    <Plano r={[240.0, 244.1]}>
      <FotoCheia src="pd-c-rodsol" r={[240.0, 244.1]} credito={CR_LOC} a={0.5} zoom={[1.05, 1.15]} />
      <Rotulo r={240.2} texto="BISPO AUXILIAR DE VITÓRIA" top={760} size={40} />
      <Faixa r={242.3} texto="DOM ANDERSON FRANKLIN" top={860} size={52} />
      <Rotulo r={242.8} texto="SOBRE O PADRE:" top={980} size={36} />
    </Plano>
    <Plano r={[244.1, 248.8]}>
      <FotoCheia src="pd-padre-paulo-regis" r={[244.1, 248.8]} credito={CR_RS} a={0.45} pos="45% 35%" />
      <Titulo r={245.0} top={940} size={86}>"Um homem íntegro"</Titulo>
      <Rotulo r={246.4} texto="MARCADO PELA LUZ DO EVANGELHO" top={1170} size={36} />
    </Plano>
    <Plano r={[248.8, 252.1]}>
      <Retrato src="pd-x-padre-sorri" r={[248.8, 252.1]} ar={AR_RET} w={600} top={200} credito={CR_RS} />
    </Plano>
  </Reel>
);
