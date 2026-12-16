import React from "react";
import { AbsoluteFill } from "remotion";
import palavras from "../../public/palavras-ol.json";
import { Carimbo, Faixa, Plano, Reel, TituloVivo, mkCtx, useT } from "../kit";
import { Bloco, Card, Cita, Etapas, Fundo, Mold, Nome, Numeros, Onda, Selo, Tarja } from "./tele";

// ÁLIBI · OLINDA (PE), 12/12/2026 — Viviane Ferreira, 18 anos, morta numa padaria em Águas Compridas.
// Amaury Galdino de Oliveira, 34, irmão: PRESO SUSPEITO (15/12, mata da Mirueira, Paulista). Sempre "suspeito".
// Tentativa de estupro/ameaças = relato dela nos áudios. Falsa vaga = suspeita da família. Sem o momento do tiro.
// Fontes: Polícia Civil de PE (via Metrópoles), Terra, SBT/TV Jornal.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxOL = mkCtx({
  caso: "", audio: "ol-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 132.8, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(18|padaria|emprego|irmão|olinda|viviane|amaury|tia|pandemia|guarda|16|medo|áudios|ameaçada|estupro|quarto|boca|perdão|aceitou|compridas|falsa|câmeras|correndo|espingarda|restauração|fugiu|três|foragido|cela|enterrada|mirueira|paulista|apaixonei|feminicídio|preso|arma|encontro)/i,
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.55 }, { src: "whoosh", r: 2.2, vol: 0.4 }, { src: "impacto", r: 7.0, vol: 0.55 },
    { src: "whoosh", r: 33.8, vol: 0.4 }, { src: "impacto", r: 41.6, vol: 0.4 }, { src: "carimbo", r: 60.6, vol: 0.5 },
    { src: "whoosh", r: 72.4, vol: 0.4 }, { src: "impacto", r: 77.3, vol: 0.4 }, { src: "impacto", r: 86.8, vol: 0.45 },
    { src: "whoosh", r: 102.1, vol: 0.4 }, { src: "impacto", r: 113.0, vol: 0.55 }, { src: "carimbo", r: 117.5, vol: 0.55 },
  ],
});

const TV = "Reprodução · SBT / TV Jornal";
const Cr: React.FC<{ t?: string }> = ({ t = TV }) => <div style={{ position: "absolute", right: 110, top: 1290, fontFamily: "Inter", fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;
const CRS: Record<string, string> = { "ol-viv": "Foto: reprodução · redes sociais", "ol-mapa": "Mapa: Wikimedia Commons", "ol-bairro": "Águas Compridas · reprodução YouTube" };
const AR: Record<string, number> = { "ol-viv": 458 / 800, "ol-amaury": 670 / 490, "ol-cam": 1280 / 365, "ol-bairro": 1280 / 255, "ol-viatura": 1, "ol-mapa": 1280 / 1255 };
const M: React.FC<{ s: string; r: [number, number]; z?: [number, number]; pb?: number }> = ({ s, z = [1.0, 1.02], ...p }) => <><Mold src={s} ar={AR[s]} pos="50% 50%" z={z} {...p} /><Cr t={CRS[s]} /></>;
const Fu: React.FC<{ s: string; r: [number, number]; a?: number }> = ({ s, r }) => <><Mold src={s} r={r} ar={AR[s]} pos="50% 50%" z={[1.0, 1.02]} top={330} maxH={290} /><Cr t={CRS[s]} /></>;

const Flash: React.FC<{ em: number[] }> = ({ em }) => {
  const { t, o } = useT();
  const v = Math.max(0, ...em.map((r) => { const d = t - o(r); return d >= 0 && d < 0.25 ? 1 - d / 0.25 : 0; }));
  return v > 0 ? <AbsoluteFill style={{ background: `rgba(255,255,255,${0.7 * v})` }} /> : null;
};
const Vermelho: React.FC<{ r: [number, number] }> = ({ r }) => {
  const { t, o } = useT();
  if (t < o(r[0]) || t >= o(r[1])) return null;
  const p = 0.3 + 0.22 * Math.abs(Math.sin(t * 5));
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(195,22,28,${p}) 100%)` }} />;
};

const F = "Fontes: Polícia Civil de PE, Metrópoles, Terra, SBT";
const blocos: Bloco[] = [
  { r: 0.0, sec: "CASO REAL · OLINDA (PE)", txt: "Jovem de 18 anos é morta dentro de uma padaria", fonte: F },
  { r: 15.6, sec: "QUEM ERA ELA", txt: "Viviane ficou sob a guarda do irmão após a morte da tia", fonte: F },
  { r: 33.8, sec: "OS ÁUDIOS", txt: "Antes de morrer, ela relatou ameaças à família", fonte: F },
  { r: 61.6, sec: "A PADARIA", txt: "Sábado à noite, no bairro de Águas Compridas", fonte: F },
  { r: 85.1, sec: "A FUGA", txt: "O irmão, suspeito do crime, ficou três dias foragido", fonte: F },
  { r: 102.1, sec: "A PRISÃO", txt: "Preso numa mata em Paulista, ele falou com repórteres", fonte: F },
  { r: 116.0, sec: "O CASO HOJE", txt: "Polícia Civil investiga o crime como feminicídio", fonte: F },
];
const ET = [{ r: 18.6, t: "CRIADOS POR UMA TIA", s: "Viviane e o irmão" }, { r: 20.8, t: "A TIA MORRE", s: "durante a pandemia" }, { r: 24.9, t: "GUARDA DO IRMÃO", s: "ela ainda era menor" }, { r: 28.9, t: "MORAM JUNTOS", s: "na mesma casa" }];

export const Olinda: React.FC = () => (
  <Reel ctx={ctxOL}>
    {/* GANCHO */}
    <Plano r={[0, 2.2]} forte>
      <M s="ol-viv" r={[0, 2.2]} z={[1.04, 1.0]} />
      <TituloVivo top={985} size={84} destaque="18" linhas={[[["ELA", 0.0], ["TINHA", 0.28], ["18", 0.52], ["ANOS", 1.02]]]} />
    </Plano>
    <Plano r={[2.2, 5.0]} forte>
      <M s="ol-cam" r={[2.2, 5.0]} z={[1.04, 1.0]} />
      <TituloVivo top={985} size={78} destaque="PADARIA" linhas={[[["NUMA", 2.06], ["PADARIA", 2.26]]]} />
      <Card r={3.3} texto="ATRÁS DE UM EMPREGO" top={330} size={44} />
    </Plano>
    <Plano r={[5.0, 8.0]} forte>
      <M s="ol-amaury" r={[5.0, 8.0]} z={[1.04, 1.0]} />
      <Faixa r={6.8} texto="O PRÓPRIO IRMÃO" top={985} size={70} />
    </Plano>
    <Vermelho r={[0, 8.0]} />
    <Flash em={[0, 2.2, 5.0, 7.0]} />

    {/* CONTEXTO */}
    <Plano r={[8.0, 10.9]}>
      <M s="ol-mapa" r={[8.0, 10.9]} />
      <Card r={8.1} texto="ISSO ACONTECEU DE VERDADE" size={46} />
    </Plano>
    <Plano r={[10.9, 13.1]}>
      <M s="ol-bairro" r={[10.9, 13.1]} />
      <Card r={10.95} texto="12/12 · OLINDA, PERNAMBUCO" size={44} />
    </Plano>
    <Plano r={[13.1, 15.6]}>
      <M s="ol-viv" r={[13.1, 15.6]} />
      <Nome r={14.0} nome="VIVIANE FERREIRA" cargo="18 anos" />
    </Plano>

    {/* QUEM ERA ELA */}
    <Plano r={[15.6, 19.4]}>
      <Fu s="ol-viv" r={[15.6, 19.4]} a={0.6} />
      <Etapas top={650} H={100} itens={ET} />
    </Plano>
    <Plano r={[19.4, 24.3]} soco={false}>
      <Fu s="ol-bairro" r={[19.4, 24.3]} a={0.6} />
      <Etapas top={650} H={100} itens={ET} />
    </Plano>
    <Plano r={[24.3, 27.7]}>
      <Fu s="ol-amaury" r={[24.3, 27.7]} a={0.6} />
      <Etapas top={650} H={100} itens={ET} />
    </Plano>
    <Plano r={[27.7, 30.1]} soco={false}>
      <Fu s="ol-viv" r={[27.7, 30.1]} a={0.6} />
      <Etapas top={650} H={100} itens={ET} />
    </Plano>
    <Plano r={[30.1, 33.8]} forte>
      <M s="ol-amaury" r={[30.1, 33.8]} pb={0.5} />
      <Card r={30.7} texto="SEGUNDO A FAMÍLIA" top={330} size={40} />
      <Faixa r={32.0} texto="A CONVIVÊNCIA VIROU MEDO" top={985} size={56} />
    </Plano>

    {/* OS ÁUDIOS */}
    <Plano r={[33.8, 37.5]}>
      <Fu s="ol-viv" r={[33.8, 37.5]} a={0.72} />
      <Onda r={33.9} rotulo="ÁUDIOS ENVIADOS À FAMÍLIA" top={650} alto={130} />
    </Plano>
    <Plano r={[37.5, 43.1]} soco={false}>
      <Fu s="ol-viv" r={[37.5, 43.1]} a={0.72} />
      <Onda r={37.5} rotulo="O QUE ELA CONTOU" top={650} alto={130} />
      <Card r={41.6} texto="UMA TENTATIVA DE ESTUPRO" top={890} size={40} />
      <Card r={39.2} texto="AMEAÇAS DO IRMÃO" size={44} />
    </Plano>
    <Plano r={[43.1, 49.0]}>
      <Fu s="ol-amaury" r={[43.1, 49.0]} a={0.68} />
      <Card r={43.2} texto="O RELATO DELA" top={650} size={40} />
      <Card r={44.0} texto="EMPURRADA PARA UM QUARTO" top={750} size={42} />
      <Card r={45.9} texto="A BOCA TAMPADA" top={850} size={46} />
      <Card r={47.4} texto="PARA OS VIZINHOS NÃO OUVIREM" top={950} size={38} />
    </Plano>
    <Plano r={[49.0, 55.4]}>
      <M s="ol-amaury" r={[49.0, 55.4]} z={[1.0, 1.03]} />
      <Card r={49.3} texto="EM MENSAGENS, SEGUNDO A IMPRENSA" top={330} size={34} />
      <Card r={51.9} texto="ADMITIU DESEJAR A IRMÃ" size={44} />
    </Plano>
    <Plano r={[55.4, 59.1]}>
      <M s="ol-viv" r={[55.4, 59.1]} z={[1.0, 1.03]} />
      <Card r={55.4} texto="E PEDIU PERDÃO" top={330} size={44} />
      <Card r={56.2} texto="AOS 18, ELA SAIU DE CASA" size={44} />
    </Plano>
    <Plano r={[59.1, 61.6]} forte>
      <Fu s="ol-amaury" r={[59.1, 61.6]} a={0.6} />
      <Carimbo r={60.6} texto="ELE NÃO ACEITOU" y={820} size={84} rot={-6} />
    </Plano>

    {/* A PADARIA */}
    <Plano r={[61.6, 66.0]}>
      <M s="ol-bairro" r={[61.6, 66.0]} z={[1.0, 1.03]} />
      <Card r={61.7} texto="SÁBADO À NOITE" top={330} size={46} />
      <Card r={64.9} texto="BAIRRO DE ÁGUAS COMPRIDAS" size={42} />
    </Plano>
    <Plano r={[66.0, 72.4]}>
      <Fu s="ol-cam" r={[66.0, 72.4]} a={0.4} />
      <Card r={66.2} texto="SUSPEITA DA FAMÍLIA" top={660} size={44} />
      <Faixa r={68.6} texto="FALSA PROPOSTA DE EMPREGO" top={770} size={54} />
      <Card r={70.6} texto="A POLÍCIA AINDA INVESTIGA" top={890} size={42} />
    </Plano>
    <Plano r={[72.4, 76.0]} forte>
      <M s="ol-cam" r={[72.4, 76.0]} z={[1.0, 1.03]} />
      <Card r={72.6} texto="CÂMERA DE SEGURANÇA" top={330} size={42} />
      <Card r={73.9} texto="ELA CORRE DENTRO DA PADARIA" size={40} />
    </Plano>
    <Plano r={[76.0, 78.6]} forte>
      <Fu s="ol-cam" r={[76.0, 78.6]} a={0.78} />
      <Faixa r={76.4} texto="TIRO DE ESPINGARDA" top={760} size={66} />
    </Plano>
    <Plano r={[78.6, 83.7]}>
      <Fu s="ol-bairro" r={[78.6, 83.7]} a={0.3} />
      <Card r={78.8} texto="SAMU" top={660} size={50} />
      <Card r={80.0} texto="HOSPITAL DA RESTAURAÇÃO · RECIFE" top={760} size={38} />
      <Faixa r={82.4} texto="ELA NÃO RESISTIU" top={860} size={60} />
    </Plano>

    {/* A FUGA */}
    <Plano r={[83.7, 86.7]} forte>
      <M s="ol-amaury" r={[83.7, 86.7]} pb={0.6} />
      <Faixa r={83.9} texto="O SUSPEITO FUGIU" top={985} size={60} />
    </Plano>
    <Plano r={[86.7, 91.3]}>
      <Fu s="ol-amaury" r={[86.7, 91.3]} a={0.6} />
      <Numeros itens={[{ r: 86.8, v: 3, rot: "DIAS FORAGIDO" }]} top={650} size={170} />
      <Nome r={87.2} nome="AMAURY GALDINO DE OLIVEIRA" cargo="34 anos · suspeito" />
    </Plano>
    <Plano r={[91.3, 95.0]}>
      <Fu s="ol-cam" r={[91.3, 95.0]} a={0.35} />
      <Card r={91.4} texto="NAS REDES SOCIAIS" top={680} size={48} />
      <Card r={93.0} texto="SEGUNDO A IMPRENSA" top={790} size={38} />
    </Plano>
    <Plano r={[95.0, 98.7]}>
      <Fu s="ol-amaury" r={[95.0, 98.7]} a={0.62} />
      <Card r={95.1} texto="SÓ SE ENTREGARIA COM" top={670} size={44} />
      <Faixa r={97.0} texto="CELA ESPECIAL" top={780} size={80} />
    </Plano>
    <Plano r={[98.7, 102.1]}>
      <M s="ol-viv" r={[98.7, 102.1]} pb={0.4} />
      <Card r={99.4} texto="ENTERRADA NO DOMINGO" size={44} />
    </Plano>

    {/* A PRISÃO */}
    <Plano r={[102.1, 105.0]}>
      <Fu s="ol-bairro" r={[102.1, 105.0]} a={0.3} />
      <Card r={102.2} texto="TERÇA-FEIRA · 15/12" top={670} size={48} />
      <Faixa r={103.5} texto="SUSPEITO ENCONTRADO" top={780} size={60} />
    </Plano>
    <Plano r={[105.0, 108.4]}>
      <M s="ol-amaury" r={[105.0, 108.4]} />
      <Card r={105.1} texto="ÁREA DE MATA" top={330} size={46} />
      <Card r={106.8} texto="MIRUEIRA · PAULISTA (PE)" size={44} />
    </Plano>
    <Plano r={[108.4, 112.9]}>
      <Fu s="ol-amaury" r={[108.4, 112.9]} a={0.65} />
      <Card r={108.5} texto="OS REPÓRTERES PERGUNTARAM" top={660} size={42} />
      <Faixa r={110.0} texto="POR QUÊ?" top={770} size={110} />
    </Plano>
    <Plano r={[112.9, 116.0]} forte>
      <M s="ol-amaury" r={[112.9, 116.0]} z={[1.0, 1.03]} />
      <Cita r={113.0} texto="Me apaixonei por ela." quem="AMAURY, AO SER PRESO" size={62} />
    </Plano>
    <Vermelho r={[112.9, 116.0]} />
    <Flash em={[113.0]} />

    {/* DESFECHO */}
    <Plano r={[116.0, 118.7]} forte>
      <Fu s="ol-cam" r={[116.0, 118.7]} a={0.35} />
      <Card r={116.1} texto="POLÍCIA CIVIL DE PERNAMBUCO" top={680} size={42} />
      <Carimbo r={117.5} texto="FEMINICÍDIO" y={850} size={100} rot={-6} />
    </Plano>
    <Plano r={[118.7, 123.3]}>
      <M s="ol-amaury" r={[118.7, 123.3]} pb={0.5} />
      <Card r={119.9} texto="DELEGACIA DE HOMICÍDIOS DE OLINDA" top={330} size={34} />
      <Faixa r={121.7} texto="SEGUE PRESO" top={985} size={60} />
    </Plano>
    <Plano r={[123.3, 125.9]}>
      <Fu s="ol-cam" r={[123.3, 125.9]} a={0.35} />
      <Card r={123.4} texto="A ARMA NÃO FOI ENCONTRADA" top={760} size={46} />
    </Plano>
    <Plano r={[125.9, 132.8]}>
      <M s="ol-viv" r={[125.9, 132.8]} z={[1.0, 1.03]} />
      <Card r={126.0} texto="A PERGUNTA QUE FICA" top={330} size={42} />
      <Faixa r={127.5} texto="QUEM MARCOU O ENCONTRO?" top={985} size={54} />
    </Plano>

    <Tarja blocos={blocos} fim={ctxOL.FIM_VOZ} />
    <Selo fim={ctxOL.FIM_VOZ} />
  </Reel>
);
