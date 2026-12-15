import React from "react";
import { AbsoluteFill } from "remotion";
import palavras from "../../public/palavras-ce.json";
import { Carimbo, Faixa, Plano, Reel, Titulo, TituloVivo, mkCtx, useT } from "../kit";
import { Bloco, Card, Divide, Etapas, Fundo, Mold, Nome, Numeros, Relogio, Selo, Tarja } from "./tele";

// ÁLIBI · MONSTRO DA CEASA (Belém/PA, 2006–2007; Curuçá/PA, nov. 2026).
// Fatos: condenado a 104 anos (18/11/2008); regime aberto desde 27/06/2023; domiciliar sem tornozeleira desde 21/12/2023.
// Nov/2026: moradores de Curuçá denunciaram, PM foi ao sítio, ele saiu de madrugada. NÃO é foragido (pena transferida p/ Curuçá).
// NÃO usar: "foragido", fotos das vítimas (menores), detalhe gráfico.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxCE = mkCtx({
  caso: "", audio: "ce-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 80.2, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(monstro|ceasa|ruas|curuçá|pará|sítio|pm|madrugada|foragido|104|andré|barbosa|aberto|15|tornozeleira|belém|2006|14|lan|janeiro|março|três|mata|assassino|virada|quarto|fugir|celular|boa|buscas|confessou|2007|2008|hoje)/i,
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.55 }, { src: "impacto", r: 2.64, vol: 0.5 }, { src: "whoosh", r: 3.4, vol: 0.4 },
    { src: "carimbo", r: 17.3, vol: 0.5 }, { src: "impacto", r: 18.96, vol: 0.45 }, { src: "carimbo", r: 28.8, vol: 0.5 },
    { src: "whoosh", r: 29.5, vol: 0.45 }, { src: "impacto", r: 51.98, vol: 0.45 }, { src: "impacto", r: 59.64, vol: 0.45 },
    { src: "carimbo", r: 70.0, vol: 0.5 }, { src: "impacto", r: 73.3, vol: 0.45 }, { src: "impacto", r: 75.2, vol: 0.5 },
  ],
});

const CR = "Reprodução · imprensa do Pará";
const Cr: React.FC = () => <div style={{ position: "absolute", right: 110, top: 1290, fontFamily: "Inter", fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{CR}</div>;
const AR: Record<string, number> = { "ce-preso": 1094 / 522, "ce-rosto": 552 / 1330, "ce-mata": 576 / 245, "ce-juri": 300 / 390, "ce-retrato": 520 / 720 };
const M: React.FC<{ s: string; r: [number, number]; pos?: string; z?: [number, number]; pb?: number; maxH?: number }> = ({ s, pos = "50% 30%", ...p }) => <><Mold src={s} ar={AR[s]} pos={pos} {...p} /><Cr /></>;
const Fu: React.FC<{ s: string; r: [number, number]; a?: number }> = ({ s, r, a = 0.5 }) => <><Fundo src={s} r={r} a={a} pos="50% 30%" pb={0.2} /><Cr /></>;

const Flash: React.FC<{ em: number[] }> = ({ em }) => {
  const { t, o } = useT();
  const v = Math.max(0, ...em.map((r) => { const d = t - o(r); return d >= 0 && d < 0.25 ? 1 - d / 0.25 : 0; }));
  if (v <= 0) return null;
  return <AbsoluteFill style={{ background: `rgba(255,255,255,${0.75 * v})` }} />;
};
const Vermelho: React.FC<{ r: [number, number] }> = ({ r }) => {
  const { t, o } = useT();
  if (t < o(r[0]) || t >= o(r[1])) return null;
  const p = 0.35 + 0.25 * Math.abs(Math.sin(t * 5));
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(195,22,28,${p}) 100%)` }} />;
};

const F = "Fontes: Diário do Pará, O Liberal, DOL, Seap-PA";
const blocos: Bloco[] = [
  { r: 0.0, sec: "CASO REAL · PARÁ", txt: "Condenado a 104 anos, ele está fora da prisão", fonte: F },
  { r: 16.4, sec: "POR QUE ELE ESTÁ SOLTO", txt: "Regime aberto desde 2023, em casa e sem tornozeleira", fonte: F },
  { r: 29.5, sec: "QUEM É", txt: "Três adolescentes mortos em Belém, entre 2006 e 2007", fonte: F },
  { r: 52.8, sec: "A VIRADA", txt: "Um quarto garoto fugiu e o celular ficou para trás", fonte: F },
  { r: 68.0, sec: "A PENA", txt: "Condenado em 2008 a 104 anos de prisão", fonte: F },
];
const ET1 = [{ r: 35.2, t: "DEZ · 2006", s: "menino de 14 anos some" }, { r: 39.6, t: "JAN · 2007", s: "outro menino" }, { r: 41.3, t: "MAR · 2007", s: "mais um" }];

export const Ceasa: React.FC = () => (
  <Reel ctx={ctxCE}>
    {/* 1 · GANCHO */}
    <Plano r={[0, 1.4]} forte>
      <M s="ce-preso" r={[0, 1.4]} z={[1.3, 1.1]} />
      <TituloVivo top={580} size={78} destaque="RUAS" linhas={[[["O", 0.0], ["MONSTRO", 0.18]], [["DA", 0.64], ["CEASA", 0.92]], [["DE", 1.78], ["VOLTA", 2.08], ["ÀS", 2.38], ["RUAS", 2.64]]]} />
    </Plano>
    <Plano r={[1.4, 3.4]} forte>
      <M s="ce-retrato" r={[1.4, 3.4]} z={[1.25, 1.05]} />
      <TituloVivo top={580} size={78} destaque="RUAS" linhas={[[["O", 0.0], ["MONSTRO", 0.18]], [["DA", 0.64], ["CEASA", 0.92]], [["DE", 1.78], ["VOLTA", 2.08], ["ÀS", 2.38], ["RUAS", 2.64]]]} />
    </Plano>
    <Vermelho r={[0, 3.4]} />
    <Flash em={[0, 1.4, 2.64]} />

    {/* 2 · CURUÇÁ */}
    <Plano r={[3.4, 7.3]}>
      <Fu s="ce-retrato" r={[3.4, 7.3]} a={0.52} />
      <Card r={3.5} texto="NOVEMBRO DE 2026" top={560} size={58} />
      <Card r={5.0} texto="CURUÇÁ · INTERIOR DO PARÁ" size={44} />
    </Plano>
    <Plano r={[7.3, 11.7]}>
      <M s="ce-rosto" r={[7.3, 11.7]} z={[1.0, 1.1]} pos="50% 20%" />
      <Card r={7.5} texto="TRABALHAVA NUM SÍTIO HÁ 3 ANOS" size={40} />
    </Plano>
    <Plano r={[11.7, 13.3]} forte>
      <M s="ce-preso" r={[11.7, 13.3]} z={[1.12, 1.0]} />
      <Card r={11.8} texto="A PM FOI ATÉ LÁ" size={48} />
    </Plano>
    <Plano r={[13.3, 16.4]}>
      <Fu s="ce-mata" r={[13.3, 16.4]} a={0.6} />
      <Relogio r={13.4} de="00:00" ate="04:30" ateR={15.6} sub="SAIU ANTES DA POLÍCIA CHEGAR" />
    </Plano>

    {/* 3 · POR QUE ESTÁ SOLTO */}
    <Plano r={[16.4, 18.2]} forte>
      <Fu s="ce-juri" r={[16.4, 18.2]} a={0.52} />
      <Titulo r={16.45} top={520} size={74}>Mas ele não é foragido.</Titulo>
    </Plano>
    <Plano r={[18.2, 20.4]}>
      <Fu s="ce-preso" r={[18.2, 20.4]} a={0.52} />
      <Numeros itens={[{ r: 18.96, v: 104, rot: "ANOS DE PENA" }]} top={640} size={170} />
    </Plano>
    <Plano r={[20.4, 24.0]}>
      <M s="ce-juri" r={[20.4, 24.0]} z={[1.0, 1.08]} />
      <Nome r={20.5} nome="ANDRÉ BARBOSA" cargo="o “Monstro da Ceasa”" />
      <Card r={21.65} texto="REGIME ABERTO · 2023" top={330} size={46} />
    </Plano>
    <Plano r={[24.0, 26.5]}>
      <Fu s="ce-retrato" r={[24.0, 26.5]} a={0.52} />
      <Numeros itens={[{ r: 25.08, v: 15, rot: "ANOS PRESO" }]} top={640} size={170} />
    </Plano>
    <Plano r={[26.5, 29.5]}>
      <Fu s="ce-rosto" r={[26.5, 29.5]} a={0.52} />
      <Card r={26.6} texto="CUMPRE A PENA EM CASA" top={520} size={50} />
      <Carimbo r={28.75} texto="SEM TORNOZELEIRA" y={820} size={80} rot={-6} />
    </Plano>

    {/* 4 · QUEM É */}
    <Plano r={[29.5, 32.4]} forte>
      <Fu s="ce-preso" r={[29.5, 32.4]} a={0.52} />
      <Titulo r={29.6} top={560} size={78}>Mas quem é o Monstro da Ceasa?</Titulo>
    </Plano>
    <Plano r={[32.4, 35.1]}>
      <Fu s="ce-mata" r={[32.4, 35.1]} a={0.55} />
      <Card r={32.5} texto="BELÉM · DEZEMBRO DE 2006" top={600} size={52} />
    </Plano>
    <Plano r={[35.1, 39.4]}>
      <Fu s="ce-mata" r={[35.1, 39.4]} a={0.52} />
      <Etapas top={440} itens={ET1} />
      <Card r={37.6} texto="FOI A UMA LAN HOUSE E NÃO VOLTOU" size={38} />
    </Plano>
    <Plano r={[39.4, 42.9]} soco={false}>
      <Fu s="ce-retrato" r={[39.4, 42.9]} a={0.52} />
      <Etapas top={440} itens={ET1} />
    </Plano>
    <Plano r={[42.9, 46.2]}>
      <Fu s="ce-mata" r={[42.9, 46.2]} a={0.52} />
      <Etapas top={460} itens={[{ r: 43.0, t: "MESMA ESCOLA" }, { r: 45.5, t: "MESMA LAN HOUSE" }]} />
    </Plano>
    <Plano r={[46.2, 49.8]}>
      <M s="ce-mata" r={[46.2, 49.8]} z={[1.0, 1.12]} pos="30% 50%" />
      <Faixa r={48.6} texto="MATA DA CEASA" top={1010} size={72} />
    </Plano>
    <Plano r={[49.8, 52.8]} forte>
      <Fu s="ce-preso" r={[49.8, 52.8]} a={0.52} />
      <Titulo r={49.9} top={520} size={70}>A polícia percebeu:</Titulo>
      <Faixa r={51.2} texto="O MESMO ASSASSINO" top={760} size={74} />
    </Plano>

    {/* 5 · A VIRADA */}
    <Plano r={[52.8, 56.0]}>
      <Fu s="ce-mata" r={[52.8, 56.0]} a={0.52} />
      <Card r={52.9} texto="A VIRADA" top={520} size={64} />
      <Card r={54.6} texto="ELE TENTOU ATACAR UM 4º GAROTO" size={40} />
    </Plano>
    <Plano r={[56.0, 60.4]}>
      <Fu s="ce-retrato" r={[56.0, 60.4]} a={0.52} />
      <Etapas top={460} itens={[{ r: 56.7, t: "O MENINO FUGIU" }, { r: 58.7, t: "O AGRESSOR DEIXOU CAIR" }, { r: 59.64, t: "O CELULAR" }]} />
    </Plano>
    <Plano r={[60.4, 62.6]} forte>
      <M s="ce-preso" r={[60.4, 62.6]} z={[1.15, 1.02]} />
      <Card r={60.5} texto="O DONO DO CELULAR" top={330} size={46} />
      <Nome r={61.42} nome="ANDRÉ BARBOSA" cargo="preso em 2007" />
    </Plano>
    <Plano r={[62.6, 68.0]}>
      <Fu s="ce-rosto" r={[62.6, 68.0]} a={0.52} />
      <Divide a={{ r: 62.75, tit: "NO BAIRRO", txt: "visto como “pessoa boa”" }} b={{ r: 65.6, tit: "NAS BUSCAS", txt: "ajudou a procurar os meninos" }} />
    </Plano>

    {/* 6 · A PENA */}
    <Plano r={[68.0, 70.9]}>
      <M s="ce-preso" r={[68.0, 70.9]} z={[1.0, 1.1]} />
      <Card r={68.1} texto="PRESO EM 2007" top={330} size={50} />
      <Carimbo r={70.0} texto="CONFESSOU" y={1040} size={84} rot={-6} />
    </Plano>
    <Plano r={[70.9, 75.1]}>
      <Fu s="ce-juri" r={[70.9, 75.1]} a={0.52} />
      <Card r={71.0} texto="JÚRI · 2008" top={460} size={52} />
      <Numeros itens={[{ r: 73.3, v: 104, rot: "ANOS DE PRISÃO" }]} top={700} size={170} />
    </Plano>
    <Plano r={[75.1, 77.2]} forte>
      <M s="ce-retrato" r={[75.1, 77.2]} z={[1.2, 1.05]} />
      <Faixa r={75.2} texto="HOJE, ELE ESTÁ NAS RUAS" top={1010} size={62} />
    </Plano>
    <Vermelho r={[75.1, 77.2]} />
    <Flash em={[75.2]} />
    <Plano r={[77.2, 81.0]}>
      <M s="ce-preso" r={[77.2, 81.0]} z={[1.0, 1.08]} />
    </Plano>

    <Tarja blocos={blocos} fim={ctxCE.FIM_VOZ} />
    <Selo fim={ctxCE.FIM_VOZ} />
  </Reel>
);
