import React from "react";
import palavras from "../../public/palavras-bv.json";
import { Carimbo, Faixa, Plano, Reel, Titulo, TituloVivo, mkCtx } from "../kit";
import { Bloco, Card, Etapas, Fundo, Mold, Nome, Relogio, SLOT, Selo, Tarja } from "./tele";

// ÁLIBI · BOA VISTA (RR), 12/12/2026: mulher e irmão mortos a facão; ela tinha medida protetiva. Formato reportagem.
// Fontes: g1 RR (12 e 13/12), Folha BV, SESP-RR. Áudio: narração James (pausas comprimidas, sem acelerar).
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxBV = mkCtx({
  caso: "", audio: "bv-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 93.2, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  semLegenda: [],
  chave: /^(facão|medida|protetiva|suspeito|risoleide|luiz|testemunha|muro|namorado|irmão|morreram|faca|urgência|tornozeleira|pena|fugiu|mata|encontrou|preso|homicídio|violência|180|190|aylton)/i,
  sfx: [],
});
export const FIM_BV = ctxBV.FIM_VOZ;

const CR_G1 = "Reprodução · g1 RR";
const CR_AP = "Reprodução · g1 RR / arquivo pessoal";
const CR_CIV = "Foto: Wikimedia Commons (CC0)";
const CR_ORLA = "Foto: Ricardo Mesquita/PMBV · Wikimedia Commons (CC BY-SA 4.0)";
const Cr: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 110, top: 1262, fontFamily: "Inter", fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;

const AR: Record<string, number> = { "bv-risoleide": 2600 / 2001, "bv-suspeito": 1632 / 1974, "bv-preso": 1632 / 1974, "bv-facao": 1000 / 756, "bv-civico": 1920 / 1440, "bv-orla": 1280 / 792 };
const CR: Record<string, string> = { "bv-risoleide": CR_G1, "bv-suspeito": CR_AP, "bv-preso": CR_AP, "bv-facao": CR_AP, "bv-civico": CR_CIV, "bv-orla": CR_ORLA };
const M: React.FC<{ s: string; r: [number, number]; pos?: string; z?: [number, number]; pb?: number }> = ({ s, pos = "50% 35%", ...p }) => <><Mold src={s} ar={AR[s]} pos={pos} {...p} /><Cr t={CR[s]} /></>;
const Fu: React.FC<{ s: string; r: [number, number]; a?: number; pos?: string }> = ({ s, r, a = 0.62, pos }) => <><Fundo src={s} r={r} a={a} pos={pos} /><Cr t={CR[s]} /></>;

const F = "Fontes: g1 RR, Folha BV, SESP-RR";
const blocos: Bloco[] = [
  { r: 0.0, sec: "URGENTE · BOA VISTA (RR)", txt: "Mulher e irmão são mortos a golpes de facão dentro de casa", fonte: F },
  { r: 18.8, sec: "AS VÍTIMAS", txt: "Risoleide da Silva Alho, 32, e o irmão Luiz Carlos, 34", fonte: F },
  { r: 46.3, sec: "UM MÊS ANTES", txt: "Ela denunciou o ex e conseguiu medida protetiva", fonte: "Fontes: Folha BV, g1 RR" },
  { r: 62.9, sec: "FUGA E PRISÃO", txt: "Suspeito é preso na mesma noite, na casa de parentes", fonte: F },
  { r: 79.5, sec: "INVESTIGAÇÃO", txt: "Caso investigado como homicídio em contexto de violência doméstica", fonte: "Fonte: Polícia Civil de Roraima (via g1 RR)" },
];

export const BoaVista: React.FC = () => (
  <Reel ctx={ctxBV}>
    {/* 1 · GANCHO */}
    <Plano r={[0, 3.86]} forte>
      <M s="bv-risoleide" r={[0, 3.86]} z={[1.15, 1.02]} pos="50% 30%" />
      <TituloVivo top={800} size={64} destaque="FACÃO" linhas={[[["MULHER", 0.2], ["E", 0.7], ["IRMÃO", 1.1]], [["MORTOS", 2.0], ["A", 2.5], ["FACÃO", 3.2]]]} />
    </Plano>
    <Plano r={[3.86, 6.7]}>
      <M s="bv-orla" r={[3.86, 6.7]} z={[1.0, 1.12]} />
      <Card r={5.1} texto="BOA VISTA · RORAIMA" size={50} />
    </Plano>
    <Plano r={[6.7, 9.4]}>
      <M s="bv-suspeito" r={[6.7, 9.4]} z={[1.0, 1.1]} pos="50% 30%" />
      <Nome r={6.9} nome="O SUSPEITO" cargo="ex-companheiro dela" />
    </Plano>
    <Plano r={[9.4, 12.36]} forte>
      <Fu s="bv-risoleide" r={[9.4, 12.36]} a={0.58} pos="50% 30%" />
      <Carimbo r={10.6} texto="MEDIDA PROTETIVA" y={720} size={84} rot={-6} />
    </Plano>

    {/* 2 · O CRIME */}
    <Plano r={[12.36, 18.8]}>
      <Fu s="bv-civico" r={[12.36, 18.8]} a={0.62} />
      <Relogio r={12.4} de="09:30" ate="10:15" ateR={15.9} sub="SÁBADO, 12/12" />
      <Card r={17.2} texto="BAIRRO DISTRITO INDUSTRIAL" size={42} />
    </Plano>
    <Plano r={[18.8, 22.9]}>
      <M s="bv-risoleide" r={[18.8, 22.9]} z={[1.0, 1.1]} pos="50% 30%" />
      <Nome r={19.0} nome="RISOLEIDE DA SILVA ALHO" cargo="32 anos" />
    </Plano>
    <Plano r={[22.9, 25.1]}>
      <Fu s="bv-orla" r={[22.9, 25.1]} a={0.6} />
      <Card r={23.0} texto="O IRMÃO · LUIZ CARLOS, 34" size={46} />
    </Plano>
    <Plano r={[25.1, 28.5]}>
      <Fu s="bv-civico" r={[25.1, 28.5]} a={0.64} />
      <Titulo r={25.3} top={600} size={84}>Segundo uma testemunha…</Titulo>
    </Plano>
    <Plano r={[28.5, 31.6]}>
      <M s="bv-suspeito" r={[28.5, 31.6]} z={[1.0, 1.12]} pos="50% 30%" />
      <Nome r={28.6} nome="AYLTON DE SOUSA MARTINS" cargo="31 anos · suspeito" />
    </Plano>
    <Plano r={[31.6, 34.4]}>
      <M s="bv-facao" r={[31.6, 34.4]} z={[1.05, 1.18]} />
      <Card r={31.8} texto="PULOU O MURO COM UM FACÃO" size={42} />
    </Plano>
    <Plano r={[34.4, 43.1]}>
      <Fu s="bv-civico" r={[34.4, 43.1]} a={0.7} />
      <Etapas top={440} itens={[{ r: 34.6, t: "ATACOU LUIZ CARLOS", s: "achou que era o novo namorado" }, { r: 39.7, t: "DESCOBRIU: ERA O IRMÃO" }, { r: 42.0, t: "ATACOU RISOLEIDE" }]} />
    </Plano>
    <Plano r={[43.1, 46.3]} forte>
      <Fu s="bv-orla" r={[43.1, 46.3]} a={0.62} />
      <Titulo r={43.3} top={600} size={88}>Os dois morreram em casa.</Titulo>
    </Plano>

    {/* 3 · A MEDIDA PROTETIVA */}
    <Plano r={[46.3, 51.5]}>
      <Fu s="bv-orla" r={[46.3, 51.5]} a={0.7} />
      <Etapas top={440} itens={[{ r: 46.4, t: "UM MÊS ANTES", s: "ela vai à polícia" }, { r: 49.5, t: "AMEAÇA COM FACA", s: "denúncia contra o ex" }]} />
    </Plano>
    <Plano r={[51.5, 55.4]}>
      <M s="bv-risoleide" r={[51.5, 55.4]} z={[1.08, 1.0]} pos="50% 30%" />
      <Faixa r={53.2} texto="MEDIDA PROTETIVA DE URGÊNCIA" top={SLOT} size={46} />
    </Plano>
    <Plano r={[55.4, 58.3]}>
      <M s="bv-suspeito" r={[55.4, 58.3]} z={[1.1, 1.0]} pos="50% 30%" />
      <Faixa r={56.3} texto="TORNOZELEIRA ELETRÔNICA" top={SLOT} size={50} />
    </Plano>
    <Plano r={[58.3, 62.9]}>
      <Fu s="bv-preso" r={[58.3, 62.9]} a={0.6} pos="50% 30%" />
      <Card r={58.4} texto="SECRETARIA DE SEGURANÇA" size={42} top={560} />
      <Carimbo r={60.5} texto="JÁ CUMPRIA PENA" y={820} size={80} rot={-5} />
    </Plano>

    {/* 4 · FUGA E PRISÃO */}
    <Plano r={[62.9, 68.6]}>
      <M s="bv-facao" r={[62.9, 68.6]} z={[1.0, 1.12]} />
      <Card r={65.1} texto="FACÃO JOGADO NA MATA · NOVA CIDADE" size={34} />
    </Plano>
    <Plano r={[68.6, 72.8]}>
      <Fu s="bv-facao" r={[68.6, 72.8]} a={0.55} />
      <Carimbo r={69.3} texto="FACÃO ENCONTRADO" y={700} size={80} rot={-6} />
    </Plano>
    <Plano r={[72.8, 78.6]}>
      <M s="bv-preso" r={[72.8, 78.6]} z={[1.0, 1.12]} pos="50% 30%" />
      <Card r={73.0} texto="NA CASA DE PARENTES" size={44} />
    </Plano>
    <Plano r={[78.6, 84.3]} forte>
      <Fu s="bv-preso" r={[78.6, 84.3]} a={0.58} pos="50% 30%" />
      <Carimbo r={78.9} texto="PRESO" y={640} size={120} rot={-6} />
      <Card r={81.1} texto="HOMICÍDIO · VIOLÊNCIA DOMÉSTICA" size={38} />
    </Plano>

    {/* 5 · SERVIÇO + FIM */}
    <Plano r={[84.3, 90.4]}>
      <Fu s="bv-orla" r={[84.3, 90.4]} a={0.62} />
      <Titulo r={84.4} top={560} size={88}>Está em perigo?</Titulo>
      <Faixa r={87.6} texto="LIGUE 180 OU 190" top={SLOT} size={60} />
    </Plano>
    <Plano r={[90.4, 93.8]}>
      <M s="bv-civico" r={[90.4, 93.8]} z={[1.0, 1.1]} />
    </Plano>
    <Tarja blocos={blocos} fim={FIM_BV} />
    <Selo fim={FIM_BV} />
  </Reel>
);
