import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";
import palavras from "../../public/palavras-ic.json";
import { Carimbo, Faixa, Plano, Reel, TituloVivo, lin, mkCtx, useT } from "../kit";
import { Card, Etapas, Mold, Nome, Numeros, Selo } from "./tele";

// ÁLIBI · INCÊNDIO DO WILTON PAES DE ALMEIDA (SP, 01/05/2018) · parte 1, com o apresentador (vídeo do usuário, 15/12).
// O apresentador fica de base; as fotos reais cobrem a fala. Entre 32 e 41 s o rosto dele muda (bigode) no vídeo gerado: fica coberto por imagens.
// Fotos: Wikimedia Commons (CC BY) + miniaturas de reportagens (recortadas sem letreiro).
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxIC = mkCtx({
  caso: "", audio: "ic-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 49.6, final: "parte2", continua: ["PARTE 2", "o resgate pela corda", "no perfil · segue o Álibi"], cta: ["", ""], semHud: true,
  chave: /^(24|andares|fogo|paulo|abaixo|vivo|gente|madrugada|2018|paissandu|wilton|almeida|vidro|tombado|união|abandonado|vazio|100|famílias|5º|curto|circuito|gato|semáforo|madeira|subiu|bombeiros|pessoas)/i,
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.55 }, { src: "carimbo", r: 6.0, vol: 0.5 }, { src: "whoosh", r: 7.2, vol: 0.4 }, { src: "whoosh", r: 10.4, vol: 0.35 },
    { src: "impacto", r: 29.0, vol: 0.4 }, { src: "impacto", r: 34.7, vol: 0.4 }, { src: "impacto", r: 44.7, vol: 0.45 },
  ],
});

const Cr: React.FC<{ t?: string }> = ({ t = "Fotos: Wikimedia Commons (CC BY)" }) => <div style={{ position: "absolute", right: 110, top: 1290, fontFamily: "Inter", fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;
const TV = "Reprodução · TV";
const AR: Record<string, number> = { "ic-fogo": 800 / 720, "ic-predio2": 1280 / 1530, "ic-predio3": 1280 / 1130, "ic-abandon": 1, "ic-w10": 1280 / 1706, "ic-w11": 4 / 3, "ic-w12": 4 / 3, "ic-w13": 4 / 3, "ic-w15": 4 / 3, "ic-w16": 4 / 3 };
const WM = "Fotos: Wikimedia Commons (CC BY)", UN = "Foto: Unsplash";
// foto sempre INTEIRA na moldura (nada fora do enquadramento); zoom bem leve
const M: React.FC<{ s: string; r: [number, number]; z?: [number, number]; cr?: string; top?: number; maxH?: number }> = ({ s, cr = WM, z = [1.0, 1.04], ...p }) => <><Mold src={s} ar={AR[s]} pos="50% 50%" z={z} {...p} /><Cr t={cr} /></>;

// apresentador de base, com "punch-in" nas frases fortes
const ZOOM: [number, number, number][] = [[7.2, 10.4, 1.16], [17.0, 20.1, 1.06], [26.6, 30.3, 1.14]];
const Apresentador: React.FC = () => {
  const { t } = useT();
  const z = ZOOM.find(([a, b]) => t >= a && t < b);
  const s = z ? 1 + (z[2] - 1) * (0.55 + 0.45 * lin(t, z[0], z[1])) : 1;
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "50% 32%" }}>
    <OffthreadVideo src={staticFile("vid/ic-apres.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </AbsoluteFill>;
};
const Flash: React.FC<{ em: number[] }> = ({ em }) => {
  const { t } = useT();
  const v = Math.max(0, ...em.map((r) => { const d = t - r; return d >= 0 && d < 0.22 ? 1 - d / 0.22 : 0; }));
  return v > 0 ? <AbsoluteFill style={{ background: `rgba(255,255,255,${0.7 * v})` }} /> : null;
};
const Brasa: React.FC<{ r: [number, number] }> = ({ r }) => {
  const { t } = useT();
  if (t < r[0] || t >= r[1]) return null;
  const p = 0.3 + 0.2 * Math.abs(Math.sin(t * 4));
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(210,70,10,${p}) 100%)` }} />;
};
const ET_PR = [{ r: 21.3, t: "ANOS 60", s: "prédio de vidro" }, { r: 22.4, t: "TOMBADO", s: "patrimônio histórico" }, { r: 24.6, t: "DA UNIÃO", s: "propriedade federal" }, { r: 25.4, t: "ABANDONADO", s: "havia anos" }];
const ET_GATO = [{ r: 37.2, t: "UM “GATO”", s: "ligação de luz irregular" }, { r: 39.4, t: "NUM SEMÁFORO", s: "de onde vinha a energia" }];

export const Incendio: React.FC = () => (
  <Reel ctx={ctxIC}>
    <Apresentador />

    {/* GANCHO */}
    <Plano r={[0, 2.0]} forte>
      <M s="ic-fogo" r={[0, 2.0]} z={[1.06, 1.0]} cr={TV} />
      <TituloVivo top={700} size={110} destaque="ANDARES" linhas={[[["24", 0.98]], [["ANDARES", 1.5]]]} />
    </Plano>
    <Plano r={[2.0, 4.3]}>
      <M s="ic-predio2" r={[2.0, 4.3]} top={330} maxH={630} cr={UN} />
      <Card r={2.9} texto="CENTRO DE SÃO PAULO" top={990} size={46} />
    </Plano>
    <Plano r={[4.3, 7.2]} forte>
      <M s="ic-w12" r={[4.3, 7.2]} />
      <Faixa r={4.6} texto="MENOS DE 1H30" top={620} size={78} />
      <Carimbo r={6.0} texto="VEIO ABAIXO" y={1070} size={92} rot={-6} />
    </Plano>
    <Brasa r={[0, 7.2]} />
    <Flash em={[0, 1.5, 4.3, 6.0]} />

    {/* AO VIVO (apresentador) */}
    <Plano r={[7.2, 10.4]} soco={false}>
      <Faixa r={7.4} texto="AO VIVO, NA TV" top={1080} size={60} />
    </Plano>

    {/* QUANDO E ONDE */}
    <Plano r={[10.4, 14.0]}>
      <M s="ic-w16" r={[10.4, 14.0]} />
      <Card r={10.6} texto="MADRUGADA" size={54} />
      <Card r={11.3} texto="1º DE MAIO DE 2018" top={1075} size={50} />
    </Plano>
    <Plano r={[14.0, 17.0]}>
      <M s="ic-w15" r={[14.0, 17.0]} />
      <Card r={14.2} texto="LARGO DO PAISSANDU" size={54} />
      <Card r={15.4} texto="CENTRO DE SÃO PAULO" top={1075} size={44} />
    </Plano>
    <Plano r={[17.0, 20.1]} soco={false}>
      <Nome r={17.3} nome="EDIFÍCIO WILTON PAES DE ALMEIDA" cargo="24 andares · centro de SP" />
    </Plano>

    {/* O PRÉDIO */}
    <Plano r={[20.1, 23.4]}>
      <M s="ic-predio3" r={[20.1, 23.4]} top={330} maxH={370} cr={UN} />
      <Etapas top={730} itens={ET_PR} />
    </Plano>
    <Plano r={[23.4, 26.6]} soco={false}>
      <M s="ic-abandon" r={[23.4, 26.6]} top={330} maxH={370} />
      <Etapas top={730} itens={ET_PR} />
    </Plano>
    <Plano r={[26.6, 30.3]} soco={false}>
      <Faixa r={26.8} texto="ELE NÃO ESTAVA VAZIO" top={1040} size={56} />
      <Numeros itens={[{ r: 29.0, v: 100, rot: "+ DE 100 FAMÍLIAS MORAVAM ALI" }]} top={1150} size={120} />
    </Plano>

    {/* O FOGO */}
    <Plano r={[30.3, 32.6]}>
      <M s="ic-fogo" r={[30.3, 32.6]} cr={TV} />
      <Card r={31.4} texto="COMEÇOU NO 5º ANDAR" size={46} />
    </Plano>
    <Plano r={[32.6, 35.6]} forte>
      <M s="ic-fogo" r={[32.6, 35.6]} z={[1.04, 1.08]} cr={TV} />
      <Card r={32.8} texto="HIPÓTESE DA POLÍCIA" top={330} size={46} />
      <Faixa r={34.7} texto="CURTO-CIRCUITO" top={780} size={80} />
    </Plano>
    <Plano r={[35.6, 40.4]}>
      <M s="ic-w10" r={[35.6, 40.4]} top={330} maxH={630} />
      <Etapas top={985} itens={ET_GATO} />
    </Plano>
    <Plano r={[40.4, 43.8]}>
      <M s="ic-w13" r={[40.4, 43.8]} />
      <Card r={41.0} texto="PAREDES INTERNAS" size={50} />
      <Faixa r={42.0} texto="DIVISÓRIAS DE MADEIRA" top={1070} size={66} />
    </Plano>
    <Plano r={[43.8, 46.2]} forte>
      <M s="ic-fogo" r={[43.8, 46.2]} z={[1.08, 1.0]} cr={TV} />
      <Faixa r={44.7} texto="ANDAR POR ANDAR" top={760} size={80} />
    </Plano>
    <Brasa r={[43.8, 46.2]} />
    <Flash em={[44.7]} />
    <Plano r={[46.2, 51.0]}>
      <M s="ic-w11" r={[46.2, 51.0]} />
      <Card r={46.5} texto="OS BOMBEIROS CHEGARAM EM MINUTOS" size={38} />
    </Plano>

    <Selo fim={ctxIC.FIM_VOZ} />
  </Reel>
);
