import React from "react";
import { AbsoluteFill, Easing, Img, staticFile } from "remotion";
import palavras from "../../public/palavras-nj.json";
import { Carimbo, Faixa, MONT, Plano, Reel, Titulo, TituloVivo, lin, mkCtx, useT } from "../kit";
import { Bloco, Card, Divide, Etapas, Fundo, Mold, Nome, Numeros, Relogio, SLOT, Selo, Tarja, VERM } from "./tele";

// ÁLIBI · NIKKO JENKINS (Omaha, Nebraska, EUA, 2013). Gancho sensacionalista pedido pelo usuário, mas só com fatos checados.
// Fontes: Omaha World-Herald, KETV, WOWT, AP (via Corrections1/Washington Times), Wikipédia. Fotos: reproduções da imprensa dos EUA.
// NÃO usar: "lanchonete/hambúrguer", "comer o coração", "430 anos" (versões erradas que circulam no TikTok).
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxNJ = mkCtx({
  caso: "", audio: "nj-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 121.0, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(avisou|matar|soltaram|mortas|omaha|nikko|jenkins|arma|escola|condenado|70|psiquiatra|solto|juan|jorge|mortos|caminhonete|curtis|andrea|kruger|filhos|madrugada|atirou|mortes|liberdade|apófis|serpente|inacreditável|nebraska|milhões|avisado|fingia|acreditou|morte|450|executado)/i,
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.55 }, { src: "whoosh", r: 2.0, vol: 0.45 }, { src: "carimbo", r: 3.3, vol: 0.5 }, { src: "impacto", r: 5.96, vol: 0.5 },
    { src: "impacto", r: 31.0, vol: 0.4 }, { src: "carimbo", r: 40.5, vol: 0.5 }, { src: "impacto", r: 74.56, vol: 0.4 }, { src: "whoosh", r: 84.3, vol: 0.4 },
    { src: "carimbo", r: 106.9, vol: 0.5 }, { src: "carimbo", r: 116.6, vol: 0.5 },
  ],
});
export const FIM_NJ = ctxNJ.FIM_VOZ;

const CR = "Reprodução · imprensa dos EUA (KETV / Omaha World-Herald)";
const Cr: React.FC = () => <div style={{ position: "absolute", right: 110, top: 1290, fontFamily: "Inter", fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{CR}</div>;
const AR: Record<string, number> = { "nj-grito": 641 / 448, "nj-tribunal": 621 / 348, "nj-ficha": 524 / 428, "nj-vitimas": 715 / 390, "nj-v-curtis": 272 / 360, "nj-v-jorge": 272 / 360, "nj-v-juan": 272 / 360, "nj-v-andrea": 272 / 360 };
const M: React.FC<{ s: string; r: [number, number]; pos?: string; z?: [number, number]; pb?: number; maxH?: number }> = ({ s, pos = "50% 30%", ...p }) => <><Mold src={s} ar={AR[s]} pos={pos} {...p} /><Cr /></>;
const Fu: React.FC<{ s: string; r: [number, number]; a?: number }> = ({ s, r, a = 0.62 }) => <><Fundo src={s} r={r} a={a} pos="50% 30%" pb={0.2} /><Cr /></>;

// flash branco + vinheta vermelha pulsando (gancho)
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
// duas vítimas lado a lado, com nome
const Duo: React.FC<{ a: [string, string, number]; b: [string, string, number] }> = ({ a, b }) => {
  const { t, o } = useT();
  const caixa = ([src, nome, rr]: [string, string, number], left: number) => {
    const k = lin(t, o(rr), o(rr) + 0.4, Easing.out(Easing.cubic));
    return <div style={{ position: "absolute", left, top: 380, width: 400, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
      <div style={{ width: 400, height: 530, overflow: "hidden", outline: "3px solid #fff", boxShadow: "0 20px 60px rgba(0,0,0,0.8)" }}>
        <Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%", transform: `scale(${1.02 + 0.05 * lin(t, o(rr), o(rr) + 6)})` }} /></div>
      <div style={{ marginTop: 10, textAlign: "center" }}><span style={{ background: "#fff", color: "#111", fontFamily: MONT, fontWeight: 800, fontSize: 32, padding: "4px 16px", borderLeft: `8px solid ${VERM}` }}>{nome}</span></div>
    </div>;
  };
  return <>{caixa(a, 120)}{caixa(b, 560)}</>;
};

const F = "Fontes: Omaha World-Herald, KETV, WOWT, Associated Press";
const blocos: Bloco[] = [
  { r: 0.0, sec: "CASO REAL · OMAHA, EUA", txt: "Ele avisou que ia matar e foi solto mesmo assim", fonte: F },
  { r: 12.9, sec: "QUEM É", txt: "Nikko Jenkins: preso aos 16 por roubos à mão armada", fonte: F },
  { r: 41.4, sec: "AGOSTO DE 2013", txt: "Quatro pessoas mortas em 22 dias de liberdade", fonte: F },
  { r: 78.3, sec: "DEPOIS DA PRISÃO", txt: "Ele culpou um deus egípcio e processou o estado", fonte: F },
  { r: 103.5, sec: "A SENTENÇA", txt: "Pena de morte em 2017; ele segue no corredor da morte", fonte: F },
];

export const Nikko: React.FC = () => (
  <Reel ctx={ctxNJ}>
    {/* 1 · GANCHO */}
    <Plano r={[0, 2.0]} forte>
      <M s="nj-grito" r={[0, 2.0]} z={[1.3, 1.08]} pos="60% 25%" />
      <TituloVivo top={985} size={60} destaque="MATAR" linhas={[[["ELE", 0.05], ["AVISOU", 0.3], ["QUE", 0.92], ["IA", 1.0], ["MATAR", 1.18]]]} />
    </Plano>
    <Plano r={[2.0, 4.3]} forte>
      <M s="nj-ficha" r={[2.0, 4.3]} z={[1.15, 1.0]} />
      <Carimbo r={3.25} texto="SOLTO" y={1030} size={90} rot={-6} />
    </Plano>
    <Plano r={[4.3, 8.1]}>
      <M s="nj-vitimas" r={[4.3, 8.1]} z={[1.0, 1.08]} pos="50% 50%" />
      <Numeros itens={[{ r: 4.32, v: 22, rot: "DIAS DEPOIS" }, { r: 5.96, v: 4, rot: "MORTOS" }]} />
    </Plano>
    <Vermelho r={[0, 8.1]} />
    <Flash em={[0, 1.18, 2.0, 3.25, 5.96]} />

    <Plano r={[8.1, 12.9]}>
      <Fu s="nj-tribunal" r={[8.1, 12.9]} a={0.6} />
      <Card r={8.3} texto="ACONTECEU DE VERDADE" top={560} size={50} />
      <Card r={9.8} texto="OMAHA · NEBRASKA · EUA" size={46} />
    </Plano>
    <Plano r={[12.9, 15.2]}>
      <M s="nj-ficha" r={[12.9, 15.2]} z={[1.0, 1.08]} />
      <Nome r={13.0} nome="NIKKO JENKINS" cargo="26 anos em 2013" />
    </Plano>

    {/* 2 · QUEM ELE ERA */}
    <Plano r={[15.2, 21.0]}>
      <Fu s="nj-grito" r={[15.2, 21.0]} a={0.66} />
      <Etapas top={440} itens={[{ r: 15.3, t: "7 ANOS", s: "arma carregada na escola" }, { r: 18.85, t: "16 ANOS", s: "18 anos de prisão" }, { r: 24.6, t: "NA CADEIA", s: "mais de 70 infrações" }]} />
    </Plano>
    <Plano r={[21.0, 27.4]} soco={false}>
      <Fu s="nj-tribunal" r={[21.0, 27.4]} a={0.66} />
      <Etapas top={440} itens={[{ r: 15.3, t: "7 ANOS", s: "arma carregada na escola" }, { r: 18.85, t: "16 ANOS", s: "18 anos de prisão" }, { r: 24.6, t: "NA CADEIA", s: "mais de 70 infrações" }]} />
    </Plano>
    <Plano r={[27.4, 31.0]}>
      <M s="nj-ficha" r={[27.4, 31.0]} z={[1.0, 1.1]} pb={0.4} />
      <Card r={27.6} texto="2011 · PSIQUIATRA DA PRISÃO" size={42} />
    </Plano>
    <Plano r={[31.0, 33.5]} forte>
      <Fu s="nj-grito" r={[31.0, 33.5]} a={0.6} />
      <Titulo r={31.1} top={600} size={76}>“Planos de matar pessoas.”</Titulo>
    </Plano>

    {/* 3 · A SOLTURA */}
    <Plano r={[33.5, 40.1]}>
      <Fu s="nj-tribunal" r={[33.5, 40.1]} a={0.66} />
      <Card r={34.7} texto="30 DE JULHO DE 2013" top={560} size={60} />
      <Card r={37.9} texto="10 ANOS E MEIO DE UMA PENA DE 18" size={40} />
    </Plano>
    <Plano r={[40.1, 41.4]} forte>
      <M s="nj-ficha" r={[40.1, 41.4]} z={[1.12, 1.0]} />
      <Carimbo r={40.3} texto="SOLTO" y={1030} size={96} rot={-6} />
    </Plano>

    {/* 4 · OS 22 DIAS */}
    <Plano r={[41.4, 43.9]}>
      <Fu s="nj-vitimas" r={[41.4, 43.9]} a={0.7} />
      <Numeros itens={[{ r: 41.45, v: 12, rot: "DIAS DEPOIS" }]} top={680} size={150} />
    </Plano>
    <Plano r={[43.9, 48.8]}>
      <AbsoluteFill style={{ background: "#0b0b0d" }} />
      <Duo a={["nj-v-juan", "JUAN URIBE-PENA", 44.0]} b={["nj-v-jorge", "JORGE CAJIGA-RUIZ", 44.5]} />
      <Card r={45.4} texto="ATRAÍDOS PARA UM ENCONTRO" size={42} />
      <Cr />
    </Plano>
    <Plano r={[48.8, 54.7]} soco={false}>
      <AbsoluteFill style={{ background: "#0b0b0d" }} />
      <Duo a={["nj-v-juan", "JUAN URIBE-PENA", 44.0]} b={["nj-v-jorge", "JORGE CAJIGA-RUIZ", 44.5]} />
      <Card r={49.3} texto="11/08 · ACHADOS NUMA CAMINHONETE" size={40} />
      <Cr />
    </Plano>
    <Plano r={[54.7, 60.8]}>
      <M s="nj-v-curtis" r={[54.7, 60.8]} z={[1.0, 1.08]} />
      <Nome r={57.1} nome="CURTIS BRADFORD" cargo="19/08 · conheceu Nikko na prisão" />
    </Plano>
    <Plano r={[60.8, 66.4]}>
      <M s="nj-v-andrea" r={[60.8, 66.4]} z={[1.0, 1.08]} />
      <Nome r={63.4} nome="ANDREA KRUGER" cargo="21/08 · mãe de 3 filhos" />
    </Plano>
    <Plano r={[66.4, 69.7]}>
      <Fu s="nj-vitimas" r={[66.4, 69.7]} a={0.72} />
      <Relogio r={66.5} de="00:00" ate="02:15" ateR={68.3} sub="VOLTANDO DO TRABALHO" />
    </Plano>
    <Plano r={[69.7, 74.5]}>
      <Fu s="nj-ficha" r={[69.7, 74.5]} a={0.7} />
      <Etapas top={460} itens={[{ r: 69.8, t: "TIROU ELA DO CARRO" }, { r: 71.4, t: "4 TIROS" }, { r: 73.0, t: "FUGIU COM O CARRO DELA" }]} />
    </Plano>
    <Plano r={[74.5, 78.3]} forte>
      <M s="nj-vitimas" r={[74.5, 78.3]} z={[1.0, 1.06]} pos="50% 50%" />
      <Numeros itens={[{ r: 74.56, v: 4, rot: "MORTES" }, { r: 76.3, v: 22, rot: "DIAS SOLTO" }]} />
    </Plano>

    {/* 5 · DEPOIS DA PRISÃO */}
    <Plano r={[78.3, 82.4]}>
      <M s="nj-grito" r={[78.3, 82.4]} z={[1.0, 1.1]} pos="60% 25%" />
      <Card r={80.0} texto="MATOU “POR ORDEM DE APÓFIS”" size={42} />
    </Plano>
    <Plano r={[82.4, 84.3]}>
      <Fu s="nj-ficha" r={[82.4, 84.3]} a={0.66} />
      <Titulo r={82.45} top={600} size={76}>Um deus serpente do Egito.</Titulo>
    </Plano>
    <Plano r={[84.3, 87.9]} forte>
      <Fu s="nj-tribunal" r={[84.3, 87.9]} a={0.66} />
      <Titulo r={84.4} top={580} size={70}>E aí ele fez uma coisa inacreditável…</Titulo>
    </Plano>
    <Plano r={[87.9, 93.2]}>
      <M s="nj-tribunal" r={[87.9, 93.2]} z={[1.0, 1.1]} />
      <Card r={88.0} texto="PROCESSOU O ESTADO DE NEBRASKA" size={40} />
      <Faixa r={90.2} texto="US$ 24,5 MILHÕES" top={720} size={70} />
    </Plano>
    <Plano r={[93.2, 97.1]} forte>
      <Fu s="nj-ficha" r={[93.2, 97.1]} a={0.66} />
      <Titulo r={93.25} top={520} size={76}>O motivo?</Titulo>
      <Faixa r={94.1} texto="TER SIDO SOLTO" top={760} size={80} />
    </Plano>
    <Plano r={[97.1, 103.5]}>
      <Fu s="nj-grito" r={[97.1, 103.5]} a={0.68} />
      <Divide a={{ r: 97.3, tit: "UM PSIQUIATRA", txt: "ele fingia a loucura" }} b={{ r: 101.9, tit: "OUTRO", txt: "acreditou nele" }} />
    </Plano>

    {/* 6 · A SENTENÇA */}
    <Plano r={[103.5, 106.8]}>
      <M s="nj-tribunal" r={[103.5, 106.8]} z={[1.0, 1.1]} pb={0.3} />
      <Card r={103.6} texto="2017 · TRÊS JUÍZES" size={44} />
    </Plano>
    <Plano r={[106.8, 108.6]} forte>
      <Fu s="nj-tribunal" r={[106.8, 108.6]} a={0.72} />
      <Carimbo r={106.85} texto="PENA DE MORTE" y={700} size={88} rot={-6} />
    </Plano>
    <Plano r={[108.6, 112.5]}>
      <Fu s="nj-grito" r={[108.6, 112.5]} a={0.7} />
      <Numeros itens={[{ r: 108.6, v: 4, rot: "PENAS DE MORTE" }, { r: 109.95, v: 450, rot: "ANOS DE PRISÃO" }]} top={680} size={130} />
    </Plano>
    <Plano r={[112.5, 116.4]}>
      <M s="nj-ficha" r={[112.5, 116.4]} z={[1.0, 1.1]} />
      <Card r={113.5} texto="CORREDOR DA MORTE · NEBRASKA" size={42} />
    </Plano>
    <Plano r={[116.4, 118.3]} forte>
      <Fu s="nj-ficha" r={[116.4, 118.3]} a={0.7} />
      <Carimbo r={116.55} texto="NUNCA EXECUTADO" y={700} size={84} rot={-6} />
    </Plano>
    <Plano r={[118.3, 122.0]}>
      <M s="nj-tribunal" r={[118.3, 122.0]} z={[1.0, 1.08]} />
    </Plano>

    <Tarja blocos={blocos} fim={ctxNJ.FIM_VOZ} />
    <Selo fim={ctxNJ.FIM_VOZ} />
  </Reel>
);
