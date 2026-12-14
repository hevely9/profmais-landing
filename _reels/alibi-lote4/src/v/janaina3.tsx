import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, Sequence, staticFile } from "remotion";
import palavras from "../../public/palavras-jan3.json";
import { Faixa, Plano, Reel, Titulo, TituloVivo, lin, mkCtx, q, useT } from "../kit";
import { Bloco, Card, Divide, Etapas, Fundo, Mold, Nome, Numeros, Rebobina, SLOT, Selo, Tarja } from "./tele";

// ÁLIBI · JANAÍNA (atualização, coletiva de 10/12/2026). Formato telejornal (aprovado nos casos dos EUA).
// Voz: James (ElevenLabs) na abertura e no fecho; no meio, trechos reais da coletiva do delegado Walberes Braga.
// O áudio é uma faixa só (narração + coletiva) montada fora do Remotion; os tempos abaixo são dessa faixa.
// Nomes dos investigados só aparecem na fala do delegado (legenda); tarjas e cartões usam a função de cada um.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxJ3 = mkCtx({
  caso: "", audio: "jan3-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 216.5, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(seis|presas|janaína|amiga|planejou|levou|executou|delegado|27|branco|taperoá|discussão|13|restaurante|gravou|morte|amiga|bruno|caio|ex-companheiro|doméstica|controle|motivações|mandantes|gênero|função|execução|elo|primo|encenação|assalto|carro|vídeo|contradições|prisão|feminicídio|ninguém|33|filho|justiça)/i,
  sfx: [],
});
export const FIM_J3 = ctxJ3.FIM_VOZ;

const CR_COL = "Reprodução · coletiva da Polícia Civil (via Livre Notícias)";
const CR_CAM = "Reprodução · câmera de segurança (imprensa)";
const CR_FAM = "Reprodução · redes sociais / imprensa";
const Cr: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 110, top: 1262, fontFamily: "Inter", fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;

// vídeo real numa caixa, com ele mesmo desfocado ao fundo. r0 = quando o clipe começa na linha do tempo.
// passo: troca de enquadramento a cada N s (corte de câmera, como em telejornal)
const VBox: React.FC<{ src: string; r0: number; from?: number; ar: number; maxH?: number; top?: number; passo?: number; foco?: string; credito?: string }> =
  ({ src, r0, from = 0, ar, maxH = 600, top = 360, passo = 0, foco = "50% 35%", credito }) => {
  const { t } = useT();
  let w = 1000, h = w / ar;
  if (h > maxH) { h = maxH; w = h * ar; }
  const y = top + (maxH - h) / 2;
  const n = passo ? Math.floor(Math.max(0, t - r0) / passo) : 0;
  const z = (passo ? (n % 2 ? 1.16 : 1.0) : 1.0) + 0.04 * ((t - r0) % (passo || 99)) / (passo || 99);
  const file = staticFile(`v/${src}.mp4`);
  return <>
    <Sequence from={q(r0)} layout="none">
      <AbsoluteFill><OffthreadVideo src={file} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(0.38) saturate(0.8)", transform: "scale(1.35)" }} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.85) 100%)" }} />
      <div style={{ position: "absolute", left: (1080 - w) / 2, top: y, width: w, height: h, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.85)", outline: "3px solid rgba(255,255,255,0.85)" }}>
        <OffthreadVideo src={file} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z})`, transformOrigin: foco }} />
      </div>
    </Sequence>
    {credito && <Cr t={credito} />}
  </>;
};
// delegado: caixa maior (até y 1100), cortes de enquadramento a cada 5 s
const Del: React.FC<{ d: number; r0: number }> = ({ d, r0 }) => <VBox src={`j3-d${d}`} r0={r0} ar={1080 / 810} maxH={740} passo={5} foco="50% 30%" credito={CR_COL} />;
const AR: Record<string, number> = { "j2-f1": 1000 / 940, "j2-f2": 1000 / 940, "j2-f3": 1000 / 940, "j2-f4": 1000 / 940, "j2-f5": 1000 / 940, "j2-f6": 1000 / 940, "j2-cam": 1080 / 706 };
const M: React.FC<{ s: string; r: [number, number]; pos?: string; z?: [number, number]; pb?: number }> = ({ s, ...p }) => <><Mold src={s} ar={AR[s]} pos="50% 25%" {...p} /><Cr t={CR_FAM} /></>;

// duas caixas ligadas por uma linha vermelha que se desenha
const Liga: React.FC<{ a: { r: number; t: string }; meio: { r: number; t: string }; b: { r: number; t: string } }> = ({ a, meio, b }) => {
  const { t } = useT();
  const ka = lin(t, a.r, a.r + 0.35, Easing.out(Easing.cubic)), kb = lin(t, b.r, b.r + 0.35, Easing.out(Easing.cubic));
  const kl = lin(t, meio.r, meio.r + 0.6, Easing.inOut(Easing.cubic));
  const caixa = (txt: string, k: number, top: number) => <div style={{ position: "absolute", left: 160, right: 160, top, opacity: k, transform: `translateY(${(1 - k) * 30}px)`, background: "rgba(10,10,11,0.88)", border: "3px solid #fff",
    padding: "26px 20px", textAlign: "center", fontFamily: "Mont", fontWeight: 800, fontSize: 46, color: "#fff", lineHeight: 1.1 }}>{txt}</div>;
  return <>
    {caixa(a.t, ka, 420)}
    <div style={{ position: "absolute", left: 537, top: 560, width: 6, height: 200 * kl, background: "#C3161C" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 625, textAlign: "center", opacity: lin(t, meio.r + 0.3, meio.r + 0.6) }}>
      <span style={{ background: "#C3161C", color: "#fff", fontFamily: "Mont", fontWeight: 800, fontSize: 32, padding: "6px 18px", letterSpacing: "0.08em" }}>{meio.t}</span></div>
    {caixa(b.t, kb, 760)}
  </>;
};

const blocos: Bloco[] = [
  { r: 0.0, sec: "CASO REAL · VALENÇA (BA)", txt: "Polícia apresenta seis presos pela morte da terapeuta Janaína", fonte: "Reprodução · coletiva da Polícia Civil · Fontes: Polícia Civil BA, Livre Notícias, LFTV" },
  { r: 21.45, sec: "RELEMBRE O CASO", txt: "Janaína saiu de um hotel em Valença e entrou num carro branco", fonte: "Reprodução · câmera de segurança / redes sociais (imprensa)" },
  { r: 41.2, sec: "O QUE DIZ O DELEGADO", txt: "Para a polícia, tudo começou numa discussão em 13 de novembro", fonte: "Coletiva da Polícia Civil da Bahia em Valença, 10/12 (via Livre Notícias)" },
  { r: 100.45, sec: "O HISTÓRICO", txt: "Polícia cita violência doméstica atribuída ao ex-companheiro", fonte: "Coletiva da Polícia Civil da Bahia em Valença, 10/12 (via Livre Notícias)" },
  { r: 118.4, sec: "A TRAMA", txt: "Segundo a polícia, cada investigado teve uma função no crime", fonte: "Coletiva da Polícia Civil da Bahia em Valença, 10/12 (via Livre Notícias)" },
  { r: 177.5, sec: "O PLANO", txt: "Polícia diz que grupo simulou assalto e trocou de carro no caminho", fonte: "Fontes: Polícia Civil BA (coletiva), Livre Notícias, LFTV" },
  { r: 187.0, sec: "A PRIMEIRA PRISÃO", txt: "Vídeo do ex-companheiro nas redes tinha contradições, diz a polícia", fonte: "Fontes: Polícia Civil BA (coletiva), Livre Notícias" },
  { r: 202.0, sec: "ONDE O CASO ESTÁ", txt: "Seis investigados presos; ninguém foi julgado até agora", fonte: "Investigação em andamento · todos são suspeitos até decisão da Justiça" },
];

export const Janaina3: React.FC = () => (
  <Reel3>
    {/* 1 · GANCHO */}
    <Plano r={[0, 2.2]} forte>
      <Del d={4} r0={0} />
      <TituloVivo top={985} size={78} destaque="SEIS" linhas={[[["SEIS", 0.0], ["PESSOAS", 0.36], ["PRESAS", 0.9]]]} />
    </Plano>
    <Plano r={[2.2, 7.1]}>
      <Del d={5} r0={2.2} />
      <Card r={2.4} texto="COLETIVA · 10 DE DEZEMBRO" size={42} />
    </Plano>
    <Plano r={[7.1, 9.5]}>
      <M s="j2-f1" r={[7.1, 9.5]} z={[1.0, 1.1]} />
      <Card r={7.2} texto="JANAÍNA · TERAPEUTA OCUPACIONAL" size={40} />
    </Plano>
    <Plano r={[9.5, 12.8]}>
      <VBox src="j2-cctv" r0={9.5} ar={1080 / 1152} credito={CR_CAM} />
      <Faixa r={10.9} texto="NUNCA MAIS VOLTOU" top={SLOT} size={54} />
    </Plano>
    <Plano r={[12.8, 18.6]}>
      <Fundo src="j2-cam" r={[12.8, 18.6]} a={0.78} />
      <Etapas top={470} itens={[{ r: 15.08, t: "QUEM PLANEJOU" }, { r: 16.26, t: "QUEM LEVOU" }, { r: 17.42, t: "QUEM EXECUTOU" }]} />
    </Plano>
    <Plano r={[18.6, 21.45]}>
      <Del d={2} r0={18.6} />
      <Nome r={18.9} nome="WALBERES BRAGA" cargo="Delegado · coordenador da 5ª Coorpin" />
    </Plano>

    {/* 2 · RELEMBRE */}
    <Plano r={[21.45, 25.7]}>
      <VBox src="j2-rua" r0={21.45} from={2} ar={1080 / 706} credito={CR_CAM} />
      <Card r={23.7} texto="27 DE NOVEMBRO · NOITE" size={42} />
    </Plano>
    <Plano r={[25.7, 30.1]}>
      <VBox src="j2-cctv" r0={25.7} ar={1080 / 1152} credito={CR_CAM} />
      <Faixa r={28.4} texto="ENTROU NUM CARRO BRANCO" top={SLOT} size={50} />
    </Plano>
    <Plano r={[30.1, 35.3]}>
      <Fundo src="jan-valenca" r={[30.1, 35.3]} a={0.55} pb={0.3} />
      <Numeros top={560} size={170} itens={[{ r: 30.2, v: 4, rot: "DIAS DEPOIS" }]} />
      <Card r={32.0} texto="ZONA RURAL DE TAPEROÁ (BA)" size={42} />
    </Plano>
    <Plano r={[35.3, 37.6]}>
      <M s="j2-f2" r={[35.3, 37.6]} z={[1.0, 1.1]} />
      <Card r={35.4} texto="SEGUNDO O DELEGADO" size={42} />
    </Plano>
    <Plano r={[37.6, 41.2]}>
      <Fundo src="j2-f2" r={[37.6, 41.2]} a={0.75} />
      <Rebobina r={37.6} de={27} ate={13} fmt={(n) => `${n}/11`} sub="A DISCUSSÃO" />
    </Plano>

    {/* 3 · O DELEGADO: a discussão */}
    <Plano r={[41.2, 46.0]}><Del d={1} r0={41.2} /><Nome r={41.4} nome="WALBERES BRAGA" cargo="Delegado · Polícia Civil da Bahia" /></Plano>
    <Plano r={[46.0, 54.6]} soco={false}><Del d={1} r0={41.2} /><Card r={46.1} texto="13 DE NOVEMBRO" size={44} /></Plano>
    <Plano r={[54.6, 63.0]} soco={false}><Del d={1} r0={41.2} /><Card r={54.8} texto="NUM RESTAURANTE" size={44} /></Plano>
    <Plano r={[63.0, 73.5]} soco={false}><Del d={1} r0={41.2} /><Card r={65.0} texto="ELA QUIS IR EMBORA" size={44} /></Plano>
    <Plano r={[73.5, 77.6]} soco={false}><Del d={1} r0={41.2} /><Card r={73.7} texto="ELA GRAVOU A DISCUSSÃO" size={42} /></Plano>
    <Plano r={[77.6, 79.75]}><Del d={1} r0={41.2} /><Faixa r={77.7} texto="JURADA DE MORTE" top={SLOT} size={58} /></Plano>

    {/* 4 · a ligação entre os dois */}
    <Plano r={[79.75, 86.9]}><Del d={2} r0={79.75} /><Card r={80.0} texto="ELA CONTOU A UMA AMIGA" size={42} /></Plano>
    <Plano r={[86.9, 94.3]}>
      <Fundo src="j2-f3" r={[86.9, 94.3]} a={0.8} />
      <Liga a={{ r: 86.95, t: "O HOMEM DA DISCUSSÃO" }} meio={{ r: 87.3, t: "AMIGOS" }} b={{ r: 88.1, t: "O EX-COMPANHEIRO" }} />
      <Card r={90.2} texto="ELA TINHA MEDO DOS DOIS" size={40} />
    </Plano>
    <Plano r={[94.3, 100.45]}><Del d={2} r0={79.75} /><Card r={94.5} texto="A POLÍCIA LIGOU OS DOIS" size={42} /></Plano>

    {/* 5 · histórico */}
    <Plano r={[100.45, 108.8]}><Del d={3} r0={100.45} /><Card r={102.8} texto="VIOLÊNCIA DOMÉSTICA" size={46} /></Plano>
    <Plano r={[108.8, 118.4]}>
      <Fundo src="j2-f4" r={[108.8, 118.4]} a={0.8} />
      <Etapas top={470} itens={[{ r: 114.4, t: "AMEAÇA" }, { r: 115.2, t: "CONSTRANGIMENTO" }, { r: 116.05, t: "CONTROLE" }]} />
      <Card r={109.2} texto="UMA RELAÇÃO ABUSIVA, DIZ A POLÍCIA" size={36} />
    </Plano>

    {/* 6 · a trama */}
    <Plano r={[118.4, 124.1]}>
      <Fundo src="j2-f5" r={[118.4, 124.1]} a={0.8} />
      <Divide a={{ r: 118.6, tit: "MOTIVO 1", txt: "Vingança pela discussão" }} b={{ r: 118.95, tit: "MOTIVO 2", txt: "Violência doméstica" }} />
      <Card r={121.6} texto="OUTRAS PESSOAS ENTRARAM" size={40} />
    </Plano>
    <Plano r={[124.1, 131.0]}><Del d={4} r0={124.1} /><Card r={127.6} texto="DOIS MANDANTES, DIZ A POLÍCIA" size={40} /></Plano>
    <Plano r={[131.0, 138.8]} soco={false}><Del d={4} r0={124.1} /><Card r={134.2} texto="OS OUTROS ADERIRAM" size={44} /></Plano>
    <Plano r={[138.8, 145.8]}><Del d={5} r0={138.8} /><Card r={140.2} texto="CADA UM COM UMA FUNÇÃO" size={42} /></Plano>
    <Plano r={[145.8, 158.1]} soco={false}><Del d={5} r0={138.8} /><Card r={146.2} texto="2 APONTADOS NA EXECUÇÃO" size={42} /></Plano>
    <Plano r={[158.1, 168.0]}><Del d={6} r0={158.1} /><Card r={158.4} texto="O INTERMEDIÁRIO" size={46} /></Plano>
    <Plano r={[168.0, 177.5]}>
      <Fundo src="j2-f6" r={[168.0, 177.5]} a={0.84} />
      <Etapas top={420} itens={[
        { r: 168.2, t: "2 MANDANTES", s: "o ex e o homem da discussão" },
        { r: 170.0, t: "1 ELO", s: "primo do homem da discussão" },
        { r: 172.0, t: "2 NA EXECUÇÃO", s: "segundo a polícia" },
        { r: 174.0, t: "1 MULHER NA CARONA", s: "presa em 2 de dezembro" },
      ]} />
      <Faixa r={175.2} texto="6 PRESOS" top={SLOT + 10} size={54} />
    </Plano>

    {/* 7 · o plano e a primeira prisão */}
    <Plano r={[177.5, 181.3]}>
      <VBox src="j2-tras" r0={177.5} from={3} ar={1080 / 706} credito={CR_CAM} />
      <Card r={178.7} texto="UMA ENCENAÇÃO" size={46} />
    </Plano>
    <Plano r={[181.3, 186.9]}>
      <VBox src="j2-rua" r0={181.3} from={8} ar={1080 / 706} credito={CR_CAM} />
      <Card r={181.5} texto="ASSALTO SIMULADO E TROCA DE CARRO" size={34} />
    </Plano>
    <Plano r={[186.9, 191.0]}>
      <Fundo src="j2-cam" r={[186.9, 191.0]} a={0.75} />
      <Titulo r={187.3} top={560} size={74}>Quem ajudou a polícia?</Titulo>
    </Plano>
    <Plano r={[191.0, 196.9]}>
      <Del d={3} r0={191.0} />
      <Card r={191.1} texto="O PRÓPRIO EX-COMPANHEIRO" size={40} />
    </Plano>
    <Plano r={[196.9, 202.0]}>
      <Fundo src="j2-f2" r={[196.9, 202.0]} a={0.82} />
      <Etapas top={470} itens={[{ r: 197.15, t: "CONTRADIÇÕES" }, { r: 199.2, t: "PEDIDO DE PRISÃO" }, { r: 200.2, t: "JUSTIÇA ACEITOU" }]} />
    </Plano>

    {/* 8 · fecho */}
    <Plano r={[202.0, 204.8]}><M s="j2-f1" r={[202.0, 204.8]} z={[1.0, 1.1]} /><Card r={202.1} texto="INVESTIGADO COMO FEMINICÍDIO" size={38} /></Plano>
    <Plano r={[204.8, 207.0]}><M s="j2-f3" r={[204.8, 207.0]} z={[1.08, 1.0]} /><Card r={204.9} texto="NINGUÉM FOI JULGADO AINDA" size={40} /></Plano>
    <Plano r={[207.0, 210.7]}><M s="j2-f5" r={[207.0, 210.7]} z={[1.0, 1.1]} /><Numeros top={965} itens={[{ r: 207.8, v: 33, rot: "ANOS" }]} size={96} /></Plano>
    <Plano r={[210.7, 213.6]}><M s="j2-f6" r={[210.7, 213.6]} z={[1.0, 1.08]} /><Titulo r={210.9} top={SLOT} size={58}>A família espera justiça.</Titulo></Plano>
    <Plano r={[213.6, 216.9]}><M s="j2-f4" r={[213.6, 216.9]} z={[1.0, 1.08]} pb={0.4} /></Plano>
    <Tarja blocos={blocos} fim={FIM_J3} />
    <Selo fim={FIM_J3} />
  </Reel3>
);

const Reel3: React.FC<{ children: React.ReactNode }> = ({ children }) => <Reel ctx={ctxJ3}>{children}</Reel>;
