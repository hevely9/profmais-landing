import React from "react";
import { AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, staticFile } from "remotion";
import palavras from "../../public/palavras-dn.json";
import { C, Carimbo, Faixa, Plano, Reel, SANS, Titulo, TituloVivo, lin, mkCtx, q, useT } from "../kit";
import { Bloco, Card, Divide, Etapas, Fundo, Mold, Nome, Numeros, SLOT, Selo, Tarja } from "./tele";

// ÁLIBI · CASO DANILO (Goiânia, 2020). Modelo: vídeo que viralizou abrindo com o próprio menino falando.
// Abre como a referência: vídeo real do Danilo (voz dele) + trecho da reportagem com o áudio original; depois a narração James. Formato telejornal.
// Fontes: Polícia Civil de GO, TJGO, Mais Goiás, Jornal Opção, O Popular. Hian foi ABSOLVIDO: nunca tratar como culpado.
type Ws = { words: { text: string; start: number; end: number }[] };
const LEAD = 15.41; // abertura: menino falando até o fim da frase (4,16 s) + reportagem com o áudio original (11,3 s), como no vídeo de referência

export const ctxDN = mkCtx({
  caso: "", audio: "dn-voz", words: (palavras as Ws).words, lead: LEAD, fimVozRaw: 105.1, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(danilo|desapareceu|ninguém|condenado|goiânia|leite|microcefalia|avó|chegou|polícia|mata|lamaçal|asfixiado|padrasto|vizinho|hian|confessou|pipa|solto|sozinho|ciúme|pastor|virou|pressionado|absolveu|provas|falsamente|livre|recorreu|absolvição|culpado|2020|2024)/i,
  sfx: [],
});
export const FIM_DN = ctxDN.FIM_VOZ;

const CR_V = "Reprodução · redes sociais / imprensa de Goiás";
const CR_F = "Reprodução · arquivo da família (via imprensa)";
const Cr: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 110, top: 1262, fontFamily: "Inter", fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;

const DUR: Record<string, number> = { "dn-abre": 15.41, "dn-boy2": 7.4, "dn-boy3": 5.6, "dn-iml": 3.6, "dn-noite": 4.2, "dn-mata": 2.5, "dn-pol": 3.2 };
const ARV: Record<string, number> = { "dn-abre": 1, "dn-boy2": 566 / 720, "dn-boy3": 566 / 720 };

// vídeo real numa caixa (ele mesmo desfocado ao fundo). r = início em tempo de narração.
const VBox: React.FC<{ src: string; r: number; from?: number; top?: number; maxH?: number; z?: [number, number]; foco?: string; cr?: string }> =
  ({ src, r, from = 0, top = 360, maxH = 600, z = [1.0, 1.1], foco = "50% 40%", cr = CR_V }) => {
  const { t, o } = useT();
  const ar = ARV[src] ?? 1;
  let w = 1000, h = w / ar;
  if (h > maxH) { h = maxH; w = h * ar; }
  const y = top + (maxH - h) / 2;
  const k = Math.min(1, Math.max(0, (t - o(r)) / (DUR[src] - from)));
  const file = staticFile(`v/${src}.mp4`);
  return <>
    <Sequence from={Math.max(0, q(o(r)))} layout="none">
      <AbsoluteFill><OffthreadVideo src={file} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(0.42) saturate(0.85)", transform: "scale(1.35)" }} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.85) 100%)" }} />
      <div style={{ position: "absolute", left: (1080 - w) / 2, top: y, width: w, height: h, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.85)", outline: "3px solid rgba(255,255,255,0.85)" }}>
        <OffthreadVideo src={file} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z[0] + (z[1] - z[0]) * k})`, transformOrigin: foco }} />
      </div>
    </Sequence>
    <Cr t={cr} />
  </>;
};
// vídeo real em tela cheia, escurecido
const VFundo: React.FC<{ src: string; r: number; from?: number; a?: number }> = ({ src, r, from = 0, a = 0.6 }) => {
  const { t, o } = useT();
  const k = Math.min(1, Math.max(0, (t - o(r)) / 5));
  return <>
    <Sequence from={q(o(r))} layout="none">
      <AbsoluteFill><OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.1 + 0.08 * k})`, filter: "grayscale(0.3)" }} /></AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(6,6,8,${a})` }} />
    </Sequence>
    <Cr t={CR_V} />
  </>;
};
const AR: Record<string, number> = { "dn-foto1": 464 / 570, "dn-foto2": 510 / 468 };
const M: React.FC<{ s: string; r: [number, number]; pos?: string; z?: [number, number]; pb?: number }> = ({ s, pos = "50% 30%", ...p }) => <><Mold src={s} ar={AR[s]} pos={pos} {...p} /><Cr t={CR_F} /></>;
const Fu: React.FC<{ s: string; r: [number, number]; a?: number }> = ({ s, r, a = 0.62 }) => <><Fundo src={s} r={r} a={a} pos="50% 30%" /><Cr t={CR_F} /></>;

// legenda da fala do próprio menino (abertura), mesmo estilo da legenda do kit
const FALA: [number, number, string[]][] = [[0.0, 1.1, ["Eu", "quero", "muito"]], [1.1, 1.8, ["leite,", "muito", "leite"]], [1.8, 2.9, ["pro", "meu", "irmãozinho,"]], [2.9, 4.16, ["que", "tem", "microcefalia."]],
  [4.16, 5.26, ["No", "final", "da", "tarde,"]], [5.26, 6.07, ["vem", "uma", "notícia"]], [6.07, 8.11, ["que", "ninguém", "queria", "acreditar."]], [8.11, 9.87, ["O", "corpo", "de", "um", "menino"]],
  [9.87, 11.27, ["foi", "encontrado."]], [11.27, 13.27, ["Possivelmente", "de", "Danilo"]], [13.27, 14.41, ["de", "Sousa", "Silva,"]], [14.41, 15.41, ["de", "7", "anos."]]];
const FalaMenino: React.FC = () => {
  const { t } = useT();
  const p = FALA.find(([a, b]) => t >= a && t < b);
  if (!p) return null;
  return <div style={{ position: "absolute", left: 70, right: 170, top: 1340, display: "flex", justifyContent: "center", flexWrap: "wrap", columnGap: 16 }}>
    {p[2].map((w, i) => <span key={i} style={{ fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.15, color: /leite|microcefalia|corpo|menino|danilo|encontrado/i.test(w) ? C.verm : C.osso, textShadow: "0 3px 14px rgba(0,0,0,0.95), 0 0 2px #000" }}>{w.replace(/[,]$/, "")}</span>)}
  </div>;
};

const F = "Fontes: Polícia Civil de GO, TJGO, Mais Goiás, Jornal Opção, O Popular";
const blocos: Bloco[] = [
  { r: LEAD + 0.0, sec: "CASO REAL · GOIÂNIA (GO)", txt: "Menino de 7 anos some dias depois de vídeo que viralizou", fonte: F },
  { r: LEAD + 17.5, sec: "O DESAPARECIMENTO · 2020", txt: "Danilo saiu para a casa da avó e não chegou", fonte: F },
  { r: LEAD + 38.4, sec: "A INVESTIGAÇÃO", txt: "Padrasto e vizinho são presos; padrasto é solto depois", fonte: F },
  { r: LEAD + 66.3, sec: "O JÚRI · 2024", txt: "Acusado é absolvido por falta de provas", fonte: "Fontes: TJGO, Mais Goiás, Jornal Opção" },
  { r: LEAD + 96.3, sec: "HOJE", txt: "A morte de Danilo segue sem nenhum culpado", fonte: F },
];

export const Danilo: React.FC = () => (
  <Reel ctx={ctxDN}>
    {/* 0 · O VÍDEO REAL DO MENINO (voz dele) */}
    <Sequence from={0} durationInFrames={q(LEAD)}><Audio src={staticFile("audio/dn-abre.mp3")} volume={0.9} /></Sequence>
    <Plano r={[-LEAD, 0]} forte>
      <VBox src="dn-abre" r={-LEAD} top={480} maxH={780} z={[1.0, 1.08]} />
      <TituloVivo top={318} size={58} destaque="DESAPARECEU" linhas={[[["DIAS", -15.3], ["DEPOIS,", -15.0], ["ESSE", -14.6], ["MENINO", -14.2]], [["DESAPARECEU", -13.5]]]} />
    </Plano>
    <FalaMenino />

    {/* 1 · GANCHO */}
    <Plano r={[0, 3.8]}>
      <VBox src="dn-boy3" r={0} z={[1.0, 1.1]} />
      <Faixa r={2.8} texto="DANILO DESAPARECEU" top={SLOT} size={56} />
    </Plano>
    <Plano r={[3.8, 7.6]} forte>
      <M s="dn-foto1" r={[3.8, 7.6]} z={[1.12, 1.0]} />
      <Carimbo r={5.5} texto="NINGUÉM CONDENADO" y={1030} size={70} rot={-5} />
    </Plano>
    <Plano r={[7.6, 10.5]}>
      <VFundo src="dn-pol" r={7.6} a={0.55} />
      <Card r={8.3} texto="GOIÂNIA · 2020" top={600} size={64} />
      <Card r={9.4} texto="ACONTECEU DE VERDADE" top={SLOT} size={42} />
    </Plano>
    <Plano r={[10.5, 12.5]}>
      <M s="dn-foto2" r={[10.5, 12.5]} z={[1.0, 1.08]} />
      <Nome r={10.6} nome="DANILO DE SOUSA SILVA" cargo="7 anos" />
    </Plano>
    <Plano r={[12.5, 17.5]}>
      <VBox src="dn-boy2" r={12.5} from={2.4} z={[1.0, 1.12]} />
      <Card r={12.9} texto="O VÍDEO QUE VIRALIZOU" size={44} />
    </Plano>

    {/* 2 · O DESAPARECIMENTO */}
    <Plano r={[17.5, 22.9]}>
      <Fu s="dn-foto1" r={[17.5, 22.9]} a={0.62} />
      <Etapas top={440} itens={[{ r: 17.6, t: "21 DE JULHO DE 2020" }, { r: 19.2, t: "SAIU DE CASA", s: "rumo à casa da avó, ali perto" }, { r: 22.9, t: "NUNCA CHEGOU" }, { r: 24.3, t: "A BUSCA", s: "família e polícia" }]} />
    </Plano>
    <Plano r={[22.9, 26.9]} soco={false}>
      <VFundo src="dn-noite" r={22.9} a={0.45} />
      <Etapas top={440} itens={[{ r: 17.6, t: "21 DE JULHO DE 2020" }, { r: 19.2, t: "SAIU DE CASA", s: "rumo à casa da avó, ali perto" }, { r: 22.9, t: "NUNCA CHEGOU" }, { r: 24.3, t: "A BUSCA", s: "família e polícia" }]} />
    </Plano>
    <Plano r={[26.9, 29.4]}>
      <VBox src="dn-mata" r={26.9} z={[1.0, 1.08]} />
      <Card r={27.0} texto="UMA SEMANA DE BUSCAS" size={46} />
    </Plano>
    <Plano r={[29.4, 33.0]}>
      <VBox src="dn-iml" r={29.4} z={[1.0, 1.1]} />
      <Card r={31.3} texto="ÁREA DE MATA · PERTO DE CASA" size={42} />
    </Plano>
    <Plano r={[33.0, 35.4]}>
      <VBox src="dn-pol" r={33.0} z={[1.0, 1.08]} />
      <Card r={33.1} texto="PERTO DE UM LAMAÇAL" size={44} />
    </Plano>
    <Plano r={[35.4, 38.4]}>
      <M s="dn-foto2" r={[35.4, 38.4]} z={[1.08, 1.0]} pb={0.6} />
      <Faixa r={35.6} texto="O LAUDO: ASFIXIA" top={SLOT} size={54} />
    </Plano>

    {/* 3 · A INVESTIGAÇÃO */}
    <Plano r={[38.4, 40.2]}>
      <VFundo src="dn-noite" r={38.4} a={0.6} />
      <Numeros itens={[{ r: 38.5, v: 2, rot: "PRESOS" }]} top={700} size={140} />
    </Plano>
    <Plano r={[40.2, 44.1]}>
      <Fu s="dn-foto1" r={[40.2, 44.1]} a={0.66} />
      <Divide a={{ r: 40.3, tit: "O PADRASTO", txt: "preso" }} b={{ r: 42.0, tit: "O VIZINHO", txt: "Hian Alves, preso" }} />
    </Plano>
    <Plano r={[44.1, 48.4]}>
      <Fu s="dn-foto2" r={[44.1, 48.4]} a={0.64} />
      <Etapas top={440} itens={[{ r: 44.3, t: "A CONFISSÃO", s: "segundo a polícia" }, { r: 47.5, t: "A PIPA", s: "chamou o menino para o mato" }, { r: 50.3, t: "A ACUSAÇÃO", s: "disse que o padrasto participou" }]} />
    </Plano>
    <Plano r={[48.4, 52.1]} soco={false}>
      <VFundo src="dn-noite" r={48.4} a={0.5} />
      <Etapas top={440} itens={[{ r: 44.3, t: "A CONFISSÃO", s: "segundo a polícia" }, { r: 47.5, t: "A PIPA", s: "chamou o menino para o mato" }, { r: 50.3, t: "A ACUSAÇÃO", s: "disse que o padrasto participou" }]} />
    </Plano>
    <Plano r={[52.1, 55.5]} forte>
      <Fu s="dn-foto1" r={[52.1, 55.5]} a={0.6} />
      <Titulo r={52.2} top={560} size={70}>O padrasto?</Titulo>
      <Carimbo r={53.2} texto="DESCARTADO" y={900} size={90} rot={-6} />
    </Plano>
    <Plano r={[55.5, 59.0]}>
      <VBox src="dn-boy2" r={55.5} from={3.8} z={[1.0, 1.1]} />
      <Card r={56.2} texto="“AGIU SOZINHO”, DIZ A POLÍCIA" size={40} />
    </Plano>
    <Plano r={[59.0, 62.6]}>
      <VFundo src="dn-pol" r={59.0} a={0.62} />
      <Titulo r={59.1} top={560} size={70}>O motivo?</Titulo>
      <Faixa r={60.8} texto="CIÚME" top={860} size={96} />
    </Plano>
    <Plano r={[62.6, 66.0]}>
      <VBox src="dn-boy3" r={62.6} from={1.8} z={[1.0, 1.1]} />
      <Card r={62.7} texto="O PASTOR AJUDAVA A FAMÍLIA DO DANILO" size={36} />
    </Plano>

    {/* 4 · O JÚRI */}
    <Plano r={[66.0, 69.4]}>
      <Fu s="dn-foto1" r={[66.0, 69.4]} a={0.7} />
      <Card r={66.4} texto="2024" top={600} size={110} />
      <Card r={67.9} texto="QUATRO ANOS DEPOIS · O JÚRI" size={42} />
    </Plano>
    <Plano r={[69.4, 70.7]} forte>
      <Fu s="dn-foto2" r={[69.4, 70.7]} a={0.6} />
      <Titulo r={69.5} top={640} size={88}>A história virou.</Titulo>
    </Plano>
    <Plano r={[70.7, 74.9]}>
      <VFundo src="dn-noite" r={70.7} a={0.6} />
      <Divide a={{ r: 70.8, tit: "A POLÍCIA", txt: "ele confessou" }} b={{ r: 72.2, tit: "A DEFESA", txt: "confessou sob pressão" }} />
    </Plano>
    <Plano r={[74.9, 80.6]}>
      <Fu s="dn-foto1" r={[74.9, 80.6]} a={0.7} />
      <Card r={75.4} texto="JUNHO DE 2024 · TRIBUNAL DO JÚRI" size={40} />
      <Carimbo r={77.9} texto="ABSOLVIDO" y={700} size={96} rot={-7} />
    </Plano>
    <Plano r={[80.6, 84.8]}>
      <VBox src="dn-boy2" r={80.6} z={[1.0, 1.1]} />
      <Card r={80.8} texto="CONDENADO SÓ POR ACUSAR O PADRASTO" size={36} />
    </Plano>
    <Plano r={[84.8, 86.9]}>
      <Fu s="dn-foto2" r={[84.8, 86.9]} a={0.64} />
      <Numeros itens={[{ r: 85.1, v: 2, rot: "ANOS DE PENA" }]} top={700} size={140} />
    </Plano>
    <Plano r={[86.9, 90.2]}>
      <VFundo src="dn-iml" r={86.9} a={0.66} />
      <Titulo r={87.0} top={520} size={56}>Já estava preso havia</Titulo>
      <Numeros itens={[{ r: 88.1, v: 3, rot: "ANOS" }, { r: 89.0, v: 9, rot: "MESES" }]} top={700} size={140} />
    </Plano>
    <Plano r={[90.2, 92.0]} forte>
      <VFundo src="dn-pol" r={90.2} a={0.55} />
      <Faixa r={90.25} texto="LIVRE NA MESMA HORA" top={SLOT} size={56} />
    </Plano>
    <Plano r={[92.0, 96.2]}>
      <VFundo src="dn-noite" r={92.0} a={0.62} />
      <Divide a={{ r: 92.1, tit: "A PROMOTORIA", txt: "recorreu" }} b={{ r: 93.8, tit: "A JUSTIÇA", txt: "manteve a absolvição" }} />
    </Plano>

    {/* 5 · HOJE */}
    <Plano r={[96.2, 100.9]}>
      <M s="dn-foto1" r={[96.2, 100.9]} z={[1.0, 1.12]} />
      <Card r={96.6} texto="MAIS DE 6 ANOS DEPOIS" size={44} />
    </Plano>
    <Plano r={[100.9, 102.2]} forte>
      <Fu s="dn-foto2" r={[100.9, 102.2]} a={0.7} />
      <Carimbo r={101.1} texto="SEM CULPADO" y={700} size={96} rot={-6} />
    </Plano>
    <Plano r={[102.2, 106.0]}>
      <M s="dn-foto2" r={[102.2, 106.0]} z={[1.0, 1.08]} />
    </Plano>

    <Tarja blocos={blocos} fim={ctxDN.FIM_VOZ} />
    <Selo fim={ctxDN.FIM_VOZ} />
  </Reel>
);
