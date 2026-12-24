import React from "react";
import palavras from "../../public/palavras-us-fh.json";
import { Carimbo, Faixa, Plano, Reel, Rotulo, Titulo, TituloVivo, mkCtx } from "../kit";
import { Bloco, Card, Cita, Divide, Email, Fundo, Marca, Mold, Nome, Numeros, Rebobina, Relogio, SLOT, SLOT2, Selo, Tarja } from "./tele";

// ÁLIBI · FORT HOOD (execução de Nidal Hasan, 5/12/2026). Formato telejornal. Voz: James (ElevenLabs).
// Sem imagem da execução, da cadeira, de corpos ou sangue. Imagens: reprodução de reportagens (miniaturas recortadas, sem logos).
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxFH = mkCtx({
  caso: "", audio: "us-fh-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 207.3, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(dezembro|17|13|capuz|voluntários|palavra|mesmo|2009|hood|álibi|virgínia|psiquiatra|major|afeganistão|angustiado|guerra|fogo|velez|iraque|10|munley|todd|paralisado|mortos|32|detalhe|al-qaeda|fbi|pesquisa|sozinho|lado|morte|cadeira|trump|fuzilamento|hegseth|vivo|desistiu|suprema|55|1945|56|silêncio|justiça|símbolo|fim|não)/i,
  sfx: [],
});
export const FIM_FH = ctxFH.FIM_VOZ;

const blocos: Bloco[] = [
  { r: 0.0, sec: "CASO REAL · TEXAS, EUA", txt: "Atirador de Fort Hood é fuzilado 17 anos depois do ataque", fonte: "Reprodução · Exército dos EUA / imprensa · Fontes: Military Times, Al Jazeera" },
  { r: 26.5, sec: "A VOLTA NO TEMPO", txt: "Ataque em base militar no Texas deixou 13 mortos em 2009", fonte: "Reprodução · imprensa (arquivo 2009)" },
  { r: 39.4, sec: "ÁLIBI", txt: "Casos reais, com base no que a polícia e a imprensa apuraram", fonte: "" },
  { r: 47.9, sec: "QUEM ERA NIDAL HASAN", txt: "Major e psiquiatra do Exército, estava prestes a ir para o Afeganistão", fonte: "Reprodução · Exército dos EUA · Fontes: Al Jazeera, Wikipedia" },
  { r: 71.8, sec: "5 DE NOVEMBRO DE 2009", txt: "Major abre fogo em centro onde soldados faziam exames antes da guerra", fonte: "Reprodução · imprensa (arquivo 2009) · Fontes: NBC Chicago, AP" },
  { r: 92.4, sec: "DEZ MINUTOS", txt: "Policiais da base enfrentam o atirador; ataque deixa 13 mortos e 32 feridos", fonte: "Reprodução · imprensa (arquivo) · Fontes: Al Jazeera, Wikipedia" },
  { r: 117.1, sec: "OS E-MAILS", txt: "Hasan trocou mensagens com pregador que depois virou líder da Al-Qaeda", fonte: "Fontes: Wikipedia (verbete Nidal Hasan)" },
  { r: 134.2, sec: "O JULGAMENTO", txt: "Em 2013, Hasan se defende sozinho e é condenado à pena de morte", fonte: "Reprodução · ilustração de tribunal (2013) · Fontes: Wikipedia, Military Times" },
  { r: 147.1, sec: "A EXECUÇÃO", txt: "Trump aprova fuzilamento; Suprema Corte nega os últimos pedidos", fonte: "Reprodução · imprensa · Fontes: Military Times, Al Jazeera" },
  { r: 186.1, sec: "O QUE FICA", txt: "Hasan morreu aos 56 anos, em silêncio, 17 anos depois do ataque", fonte: "Reprodução · imprensa · Fontes: Al Jazeera" },
];

const AR: Record<string, number> = { "us-fh-2013": 2.17, "us-fh-2013b": 1.93, "us-fh-amb": 2.37, "us-fh-army1": 0.6, "us-fh-army2": 1.17, "us-fh-army3": 1.02, "us-fh-corps": 1.66, "us-fh-families": 2.12,
  "us-fh-gate": 2.22, "us-fh-gate2": 1.62, "us-fh-hegseth": 1.42, "us-fh-hegseth2": 2.67, "us-fh-lawyers": 1.78, "us-fh-mem1": 1.7, "us-fh-mem2": 1.78, "us-fh-mug1": 1.19, "us-fh-mug2": 1.78,
  "us-fh-munley": 1.38, "us-fh-names": 1.32, "us-fh-plaque": 1.25, "us-fh-sketch": 2.38, "us-fh-sketch2": 3.24, "us-fh-stone": 2.4, "us-fh-todd": 1.43, "us-fh-trump": 0.81 };
const M: React.FC<{ s: string; r: [number, number]; pos?: string; z?: [number, number]; dx?: number; pb?: number; escuro?: number }> = ({ s, ...p }) => <Mold src={`us-fh-${s}`} ar={AR[`us-fh-${s}`]} {...p} />;
const F: React.FC<{ s: string; r: [number, number]; a?: number; pos?: string }> = ({ s, ...p }) => <Fundo src={`us-fh-${s}`} {...p} />;

export const FortHood: React.FC = () => (
  <Reel ctx={ctxFH}>
    {/* 1 · GANCHO */}
    <Plano r={[0.0, 2.0]} forte>
      <M s="army2" r={[0.0, 2.0]} z={[1.05, 1.15]} escuro={0.15} />
      <TituloVivo top={985} size={56} destaque="5" linhas={[[["SÁBADO,", 0.2], ["5", 0.9], ["DE", 1.05], ["DEZEMBRO", 1.2]]]} />
    </Plano>
    <Plano r={[2.0, 4.1]}>
      <F s="gate" r={[2.0, 4.1]} a={0.7} />
      <Relogio r={2.05} de="13:14" ate="13:17" ateR={3.0} sub="UMA E DEZESSETE DA TARDE" />
    </Plano>
    <Plano r={[4.1, 8.3]}>
      <M s="mug1" r={[4.1, 8.3]} pb={0.5} z={[1.0, 1.12]} />
      <Faixa r={6.4} texto="MORTE CONFIRMADA ÀS 13H17" top={SLOT} size={48} />
    </Plano>
    <Plano r={[8.3, 11.4]}>
      <M s="corps" r={[8.3, 11.4]} pb={0.6} z={[1.1, 1.0]} />
      <Card r={8.6} texto="AMARRADO A UMA CADEIRA, COM CAPUZ" size={38} />
    </Plano>
    <Plano r={[11.4, 15.2]}>
      <M s="gate" r={[11.4, 15.2]} pb={0.4} dx={60} />
      <Faixa r={12.6} texto="UM PELOTÃO DE VOLUNTÁRIOS" top={SLOT} size={50} />
    </Plano>
    <Plano r={[15.2, 18.1]}>
      <M s="mug2" r={[15.2, 18.1]} pb={1} z={[1.0, 1.15]} />
      <Titulo r={16.0} top={SLOT} size={70}>Nenhuma palavra.</Titulo>
    </Plano>
    <Plano r={[18.1, 22.3]}>
      <M s="gate2" r={[18.1, 22.3]} z={[1.0, 1.1]} />
      <Faixa r={19.6} texto="NO MESMO LUGAR DO ATAQUE" top={SLOT} size={50} />
    </Plano>
    <Plano r={[22.3, 26.5]}>
      <M s="names" r={[22.3, 26.5]} pb={0.3} z={[1.0, 1.12]} />
      <Numeros top={965} itens={[{ r: 22.4, v: 17, rot: "ANOS ANTES" }, { r: 25.4, v: 13, rot: "PESSOAS MORTAS" }]} size={96} />
    </Plano>

    {/* 2 · A VOLTA NO TEMPO */}
    <Plano r={[26.5, 30.7]}>
      <F s="amb" r={[26.5, 30.7]} a={0.6} />
      <Rebobina r={26.6} de={2026} ate={2009} fmt={(n) => String(n)} sub="5 DE NOVEMBRO DE 2009" />
    </Plano>
    <Plano r={[30.7, 35.9]}>
      <M s="amb" r={[30.7, 35.9]} dx={80} />
      <Card r={31.4} texto="2009 · BASE MILITAR NO TEXAS" size={42} />
    </Plano>
    <Plano r={[35.9, 39.4]}>
      <M s="gate2" r={[35.9, 39.4]} z={[1.15, 1.0]} />
      <Titulo r={35.96} top={SLOT - 10} size={84}>Fort Hood</Titulo>
      <Rotulo r={36.6} texto="TEXAS · ESTADOS UNIDOS" top={SLOT2 + 40} size={30} />
    </Plano>

    {/* 3 · APRESENTAÇÃO (única entrada grande da marca) */}
    <Plano r={[39.4, 43.6]}>
      <F s="corps" r={[39.4, 43.6]} a={0.8} />
      <Marca r={39.6} />
    </Plano>
    <Plano r={[43.6, 47.9]}>
      <M s="lawyers" r={[43.6, 47.9]} pb={0.3} dx={50} />
      <Card r={43.8} texto="POLÍCIA · IMPRENSA · TRIBUNAIS" size={40} />
    </Plano>

    {/* 4 · QUEM ERA NIDAL HASAN */}
    <Plano r={[47.9, 52.8]}>
      <M s="army1" r={[47.9, 52.8]} z={[1.0, 1.1]} pos="50% 30%" />
      <Nome r={48.2} nome="NIDAL MALIK HASAN" cargo="nasceu na Virgínia · filho de imigrantes palestinos" />
    </Plano>
    <Plano r={[52.8, 58.3]}>
      <M s="army3" r={[52.8, 58.3]} z={[1.0, 1.12]} />
      <Faixa r={55.0} texto="PSIQUIATRA DO EXÉRCITO" top={SLOT} size={50} />
    </Plano>
    <Plano r={[58.3, 63.0]}>
      <M s="army2" r={[58.3, 63.0]} z={[1.12, 1.0]} />
      <Card r={58.6} texto="2009 · PROMOVIDO A MAJOR" size={44} />
      <Rotulo r={61.4} texto="TRANSFERIDO PARA FORT HOOD" top={SLOT2 + 50} size={30} />
    </Plano>
    <Plano r={[63.0, 64.8]}>
      <M s="corps" r={[63.0, 64.8]} pb={0.7} z={[1.0, 1.1]} />
      <Titulo r={63.1} top={SLOT} size={62}>Só que havia um problema.</Titulo>
    </Plano>
    <Plano r={[64.8, 67.9]}>
      <M s="gate" r={[64.8, 67.9]} pb={0.5} dx={-60} />
      <Faixa r={66.2} texto="DESTINO: AFEGANISTÃO" top={SLOT} size={54} />
    </Plano>
    <Plano r={[67.9, 71.8]}>
      <M s="army1" r={[67.9, 71.8]} pb={0.7} z={[1.15, 1.3]} pos="50% 20%" />
      <Rotulo r={68.0} texto="SEGUNDO PARENTES" top={SLOT} size={32} />
      <Faixa r={70.4} texto="ANGUSTIADO" top={SLOT2} size={52} />
    </Plano>

    {/* 5 · CINCO DE NOVEMBRO */}
    <Plano r={[71.8, 76.4]}>
      <F s="amb" r={[71.8, 76.4]} a={0.72} pos="30% 50%" />
      <Relogio r={74.3} de="13:24" ate="13:30" ateR={75.4} sub="5 DE NOVEMBRO DE 2009" />
    </Plano>
    <Plano r={[76.4, 80.8]}>
      <M s="amb" r={[76.4, 80.8]} z={[1.1, 1.0]} />
      <Card r={78.4} texto="EXAMES ANTES DE IR PARA A GUERRA" size={38} />
    </Plano>
    <Plano r={[80.8, 83.9]}>
      <M s="amb" r={[80.8, 83.9]} pb={1} escuro={0.45} z={[1.2, 1.3]} />
      <Titulo r={82.4} top={SLOT} size={66}>E ali, abriu fogo.</Titulo>
    </Plano>
    <Plano r={[83.9, 88.1]}>
      <M s="mem1" r={[83.9, 88.1]} dx={70} />
      <Nome r={84.4} nome="FRANCHESKA VELEZ" cargo="soldado · 21 anos" />
    </Plano>
    <Plano r={[88.1, 92.4]}>
      <M s="mem2" r={[88.1, 92.4]} z={[1.0, 1.12]} pos="30% 50%" />
      <Faixa r={88.6} texto="TINHA VOLTADO DO IRAQUE" top={SLOT} size={46} />
      <Rotulo r={90.6} texto="GRÁVIDA DE TRÊS MESES" top={SLOT2 + 40} size={32} />
    </Plano>

    {/* 6 · DEZ MINUTOS */}
    <Plano r={[92.4, 96.6]}>
      <F s="corps" r={[92.4, 96.6]} a={0.72} />
      <Relogio r={93.0} de="00:00" ate="00:10" ateR={95.4} sub="CERCA DE 10 MINUTOS DE ATAQUE" />
    </Plano>
    <Plano r={[96.6, 101.2]}>
      <M s="amb" r={[96.6, 101.2]} dx={-70} pos="70% 50%" />
      <Faixa r={97.4} texto="DOIS POLICIAIS DA BASE" top={SLOT} size={50} />
    </Plano>
    <Plano r={[101.2, 104.0]}>
      <M s="munley" r={[101.2, 104.0]} z={[1.0, 1.1]} />
      <Nome r={101.3} nome="KIMBERLY MUNLEY" cargo="policial da base · ferida na perna" />
    </Plano>
    <Plano r={[104.0, 109.6]}>
      <M s="todd" r={[104.0, 109.6]} z={[1.0, 1.12]} />
      <Nome r={104.1} nome="MARK TODD" cargo="policial da base · algemou o atirador" />
    </Plano>
    <Plano r={[109.6, 112.8]}>
      <M s="2013" r={[109.6, 112.8]} z={[1.0, 1.1]} />
      <Faixa r={110.2} texto="PARALISADO DO PEITO PARA BAIXO" top={SLOT} size={42} />
    </Plano>
    <Plano r={[112.8, 117.1]}>
      <M s="plaque" r={[112.8, 117.1]} z={[1.0, 1.12]} />
      <Numeros top={965} itens={[{ r: 113.8, v: 13, rot: "MORTOS" }, { r: 115.2, v: 32, rot: "FERIDOS" }]} size={96} />
    </Plano>

    {/* 7 · OS E-MAILS */}
    <Plano r={[117.1, 120.8]}>
      <M s="army3" r={[117.1, 120.8]} pb={0.8} z={[1.1, 1.0]} />
      <Titulo r={117.3} top={SLOT} size={60}>E havia mais um detalhe.</Titulo>
    </Plano>
    <Plano r={[120.8, 125.9]}>
      <F s="corps" r={[120.8, 125.9]} a={0.78} />
      <Email r={120.9} ano="QUASE 1 ANO ANTES" linhas={[[121.9, "Um pregador radical"], [124.6, "…depois líder da Al-Qaeda"]]} />
    </Plano>
    <Plano r={[125.9, 129.5]}>
      <F s="gate" r={[125.9, 129.5]} a={0.78} />
      <Email r={125.9} ano="FBI" linhas={[[126.2, "O FBI analisou as mensagens"]]} />
    </Plano>
    <Plano r={[129.5, 134.2]}>
      <F s="gate2" r={[129.5, 134.2]} a={0.78} />
      <Email r={129.5} ano="CONCLUSÃO" linhas={[[129.6, "“Parte de uma pesquisa”"]]} />
      <Carimbo r={133.0} texto="ARQUIVADO" y={SLOT + 30} size={70} />
    </Plano>

    {/* 8 · O JULGAMENTO */}
    <Plano r={[134.2, 139.4]}>
      <M s="sketch" r={[134.2, 139.4]} dx={60} />
      <Rotulo r={134.3} texto="2013 · TRIBUNAL MILITAR" top={SLOT} size={32} />
      <Faixa r={137.6} texto="SE DEFENDEU SOZINHO" top={SLOT2} size={50} />
    </Plano>
    <Plano r={[139.4, 143.6]}>
      <M s="sketch2" r={[139.4, 143.6]} dx={-80} />
      <Cita r={140.6} texto="Disse que tinha mudado de lado" size={48} />
    </Plano>
    <Plano r={[143.6, 147.1]}>
      <M s="2013b" r={[143.6, 147.1]} pb={0.8} z={[1.0, 1.1]} />
      <Carimbo r={145.4} texto="PENA DE MORTE" y={SLOT + 50} size={66} />
    </Plano>

    {/* 9 · A EXECUÇÃO */}
    <Plano r={[147.1, 150.8]}>
      <M s="mug1" r={[147.1, 150.8]} pb={1} z={[1.2, 1.05]} />
      <Card r={148.9} texto="DE VOLTA À CADEIRA DO COMEÇO" size={40} />
    </Plano>
    <Plano r={[150.8, 154.4]}>
      <M s="lawyers" r={[150.8, 154.4]} z={[1.0, 1.1]} />
      <Faixa r={151.0} texto="ANOS DE RECURSOS" top={SLOT} size={50} />
      <Rotulo r={153.0} texto="OUTUBRO DE 2026" top={SLOT2 + 50} size={30} />
    </Plano>
    <Plano r={[154.4, 158.6]}>
      <M s="trump" r={[154.4, 158.6]} z={[1.0, 1.1]} pos="50% 30%" />
      <Nome r={154.5} nome="DONALD TRUMP" cargo="aprovou a execução por fuzilamento" />
    </Plano>
    <Plano r={[158.6, 164.2]}>
      <M s="hegseth" r={[158.6, 164.2]} z={[1.0, 1.12]} pos="50% 30%" />
      <Nome r={158.7} nome="PETE HEGSETH" cargo="secretário de Defesa" />
    </Plano>
    <Plano r={[164.2, 167.2]}>
      <M s="hegseth2" r={[164.2, 167.2]} z={[1.0, 1.1]} />
      <Faixa r={164.3} texto="TRANSMISSÃO AO VIVO?" top={SLOT} size={50} />
    </Plano>
    <Plano r={[167.2, 169.0]}>
      <M s="trump" r={[167.2, 169.0]} pb={0.8} z={[1.15, 1.25]} pos="50% 25%" />
      <Carimbo r={167.5} texto="CANCELADA" y={SLOT + 50} size={72} />
    </Plano>
    <Plano r={[169.0, 173.8]}>
      <M s="lawyers" r={[169.0, 173.8]} dx={-60} pos="30% 50%" />
      <Card r={170.4} texto="A DEFESA CONSEGUIU ADIAR" size={44} />
    </Plano>
    <Plano r={[173.8, 177.4]}>
      <M s="2013b" r={[173.8, 177.4]} pb={0.9} z={[1.1, 1.0]} />
      <Faixa r={174.2} texto="SUPREMA CORTE: PEDIDOS NEGADOS" top={SLOT} size={42} />
    </Plano>
    <Plano r={[177.4, 182.2]}>
      <M s="families" r={[177.4, 182.2]} z={[1.0, 1.1]} />
      <Numeros top={965} itens={[{ r: 177.5, v: 55, rot: "VÍTIMAS E PARENTES ASSISTIRAM" }]} size={96} />
    </Plano>
    <Plano r={[182.2, 186.1]}>
      <M s="stone" r={[182.2, 186.1]} dx={60} />
      <Faixa r={182.5} texto="1º FUZILAMENTO DO EXÉRCITO DESDE 1945" top={SLOT} size={36} />
    </Plano>

    {/* 10 · O QUE FICA */}
    <Plano r={[186.1, 190.3]}>
      <M s="mug2" r={[186.1, 190.3]} pb={1} z={[1.0, 1.12]} />
      <Numeros top={965} itens={[{ r: 187.2, v: 56, rot: "ANOS · EM SILÊNCIO" }]} size={96} />
    </Plano>
    <Plano r={[190.3, 194.4]}>
      <F s="gate" r={[190.3, 194.4]} a={0.8} />
      <Divide a={{ r: 190.4, tit: "QUEM DEFENDEU", txt: "Foi justiça" }} b={{ r: 193.0, tit: "OS CRÍTICOS", txt: "Risco de virar símbolo" }} />
    </Plano>
    <Plano r={[194.4, 198.3]}>
      <F s="corps" r={[194.4, 198.3]} a={0.8} />
      <Divide a={{ r: 190.4, tit: "QUEM DEFENDEU", txt: "Foi justiça" }} b={{ r: 193.0, tit: "OS CRÍTICOS", txt: "Risco de virar símbolo" }} />
    </Plano>
    <Plano r={[198.3, 202.2]}>
      <M s="mem1" r={[198.3, 202.2]} z={[1.0, 1.12]} />
      <Faixa r={198.4} texto="17 ANOS DEPOIS" top={SLOT} size={54} />
      <Rotulo r={200.0} texto="O PROCESSO CHEGOU AO FIM" top={SLOT2 + 50} size={30} />
    </Plano>
    <Plano r={[202.2, 207.7]}>
      <M s="names" r={[202.2, 207.7]} z={[1.05, 1.18]} />
      <Titulo r={202.3} top={SLOT} size={60}>A dor das famílias, não.</Titulo>
    </Plano>
    <Tarja blocos={blocos} fim={FIM_FH} />
    <Selo fim={FIM_FH} />
  </Reel>
);
