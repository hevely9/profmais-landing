import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile } from "remotion";
import palavras from "../../public/palavras-dv.json";
import { Faixa, Plano, Reel, mkCtx, useT } from "../kit";
import { Bloco, Card, Nome, Selo, Tarja } from "./tele";

// ÁLIBI · RIBEIRÃO PRETO (SP) — Davi Ferreira Storti, 18, SUSPEITO (preso em flagrante, indiciado, NÃO condenado).
// Vítima: namorada de 17 anos (menor) — nenhuma imagem, nome ou foto dela.
// Gancho: perguntas reais dos repórteres na saída da delegacia. Fontes: Polícia Civil/PM de SP, imprensa regional.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxDV = mkCtx({
  caso: "", audio: "dv-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 83.95, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(arrepende|antes|davi|faca|17|ribeirão|celular|traição|couro|mãe|samu|consciente|fugiu|pai|polícia|ciúmes|agredida|denunciado|feminicídio|preso)/i,
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.5 }, { src: "whoosh", r: 6.45, vol: 0.4 }, { src: "whoosh", r: 22.95, vol: 0.35 },
    { src: "impacto", r: 41.3, vol: 0.45 }, { src: "whoosh", r: 57.1, vol: 0.4 }, { src: "carimbo", r: 77.0, vol: 0.5 },
  ],
});

const AR: Record<string, number> = { "dv-walk": 572 / 800, "dv-rosto": 572 / 800 };
const CR: Record<string, string> = { "dv-walk": "Reprodução · imprensa / redes sociais", "dv-rosto": "Reprodução · imprensa / redes sociais" };
const Cr: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 110, top: 1290, fontFamily: "Inter", fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;

// vídeo (ou a foto do rosto) inteiro numa moldura (420–960), fundo desfocado
const V: React.FC<{ v: string; r: [number, number]; de?: number; vel?: number; pb?: number }> = ({ v, r, de = 0, vel = 1, pb = 0 }) => {
  const { t, o } = useT();
  const from = Math.round(o(r[0]) * 30), dur = Math.max(1, Math.round((o(r[1]) - o(r[0])) * 30));
  const ar = AR[v] ?? 16 / 9, top = 420, maxH = 540;
  let w = 1000, h = w / ar;
  if (h > maxH) { h = maxH; w = h * ar; }
  const foto = v === "dv-rosto";
  const f = `grayscale(${pb})`;
  const z = foto ? interpolate(t, [o(r[0]), o(r[1])], [1.0, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const media = (st: React.CSSProperties) => foto
    ? <Img src={staticFile("img/dv-rosto.jpg")} style={st} />
    : <OffthreadVideo src={staticFile(`vid/${v}.mp4`)} muted startFrom={Math.round(de * 30)} playbackRate={vel} style={st} />;
  return <>
    <Sequence from={from} durationInFrames={dur} layout="none">
      <AbsoluteFill>{media({ width: "100%", height: "100%", objectFit: "cover", filter: `blur(36px) brightness(0.4) ${f}`, transform: "scale(1.3)" })}</AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.85) 100%)" }} />
      <div style={{ position: "absolute", left: (1080 - w) / 2, top: top + (maxH - h) / 2, width: w, height: h, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.85)", outline: "3px solid rgba(255,255,255,0.85)" }}>
        {media({ width: "100%", height: "100%", objectFit: "contain", filter: f, transform: `scale(${z})`, transformOrigin: "50% 35%" })}
      </div>
    </Sequence>
    <Cr t={CR[v] ?? "Imagem ilustrativa"} />
  </>;
};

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

const F = "Fontes: Polícia Civil e Polícia Militar de SP, imprensa regional";
const blocos: Bloco[] = [
  { r: 0.0, sec: "CASO REAL · RIBEIRÃO PRETO (SP)", txt: "Jovem suspeito de atacar a namorada de 17", fonte: F },
  { r: 22.95, sec: "O CRIME", txt: "Ataque com faca depois de uma discussão", fonte: F },
  { r: 46.1, sec: "O SOCORRO", txt: "A mãe dele ouviu e chamou o Samu", fonte: F },
  { r: 57.1, sec: "A PRISÃO", txt: "Preso ao voltar para casa", fonte: F },
  { r: 75.5, sec: "O CASO HOJE", txt: "Indiciado por tentativa de feminicídio", fonte: F },
];

// [início, fim, vídeo, de, vel, pb, card de cima (r, texto) | null, texto de baixo (r, texto, faixa?, size)]
type C = [number, number, string, number, number, number, [number, string] | null, [number, string, boolean, number?] | null, [number, string, string]?];
const CENAS: C[] = [
  [6.45, 9.3, "dv-rosto", 0, 1, 0, [6.5, "ELE NÃO RESPONDEU"], null],
  [9.3, 13.4, "dv-walk", 3.0, 0.7, 0, null, null, [9.4, "DAVI FERREIRA STORTI", "18 anos · ajudante de pintor"]],
  [13.4, 18.5, "dv-rosto", 0, 1, 0, [13.5, "SUSPEITO DE ATACAR"], [15.3, "A NAMORADA, DE 17 ANOS", true, 50]],
  [18.5, 22.95, "dv-walk", 5.0, 0.6, 0, [18.6, "ISSO ACONTECEU DE VERDADE"], [20.3, "RIBEIRÃO PRETO · INTERIOR DE SP", false, 38]],
  [22.95, 29.9, "dv-4727", 0.5, 1, 0, [23.0, "SEGUNDO A POLÍCIA"], [26.9, "JARDIM SALGADO FILHO · ZONA NORTE", false, 36]],
  [29.9, 37.6, "dv-1711", 0.0, 1, 0, [30.0, "QUARTA-FEIRA, 16 DE DEZEMBRO"], [34.2, "MENSAGENS NO CELULAR DELA", true, 46]],
  [37.6, 43.4, "dv-rosto", 0, 1, 0.6, [37.7, "VEIO A DISCUSSÃO"], [41.3, "ATAQUE COM FACA", true, 60]],
  [43.4, 46.1, "dv-walk", 9.0, 0.8, 0.6, null, [43.5, "PARTE DO COURO CABELUDO ARRANCADA", true, 40]],
  [46.1, 51.35, "dv-26834", 2.0, 1, 0, [46.2, "QUEM OUVIU OS GRITOS"], [48.2, "A MÃE DELE", true, 60]],
  [51.35, 57.1, "dv-46365", 0.0, 1, 0, [51.5, "LEVADA CONSCIENTE"], [53.5, "SANTA CASA → HOSPITAL DAS CLÍNICAS", false, 34]],
  [57.1, 60.6, "dv-walk", 6.0, 0.6, 0, [57.2, "DAVI FUGIU"], [58.2, "FICOU HORAS SUMIDO", false, 44]],
  [60.6, 65.2, "dv-walk", 3.5, 0.6, 0, [60.7, "O PAI LIGOU PRA ELE"], [63.6, "A POLÍCIA ESPERAVA", true, 56]],
  [65.2, 70.0, "dv-rosto", 0, 1, 0, [65.3, "NA DELEGACIA"], [67.4, "ADMITIU E ALEGOU CIÚMES", true, 48]],
  [70.0, 75.5, "dv-38500", 2.0, 1, 0, [70.1, "A JOVEM CONTOU À POLÍCIA"], [72.3, "JÁ TINHA SIDO AGREDIDA", true, 50]],
  [75.5, 81.2, "dv-walk", 7.5, 0.7, 0, [75.6, "INDICIADO POR"], [77.0, "TENTATIVA DE FEMINICÍDIO", true, 50]],
  [81.2, 84.31, "dv-4915", 3.0, 1, 0, [81.3, "VIOLÊNCIA CONTRA A MULHER"], [81.6, "DENUNCIE · LIGUE 180", true, 54]],
];

export const Davi: React.FC = () => (
  <Reel ctx={ctxDV}>
    {/* GANCHO: perguntas reais dos repórteres */}
    <Plano r={[0, 6.45]} forte>
      <V v="dv-walk" r={[0, 3.0]} de={0.0} />
      <V v="dv-walk" r={[3.0, 6.45]} de={8.5} />
      <Card r={0.0} texto="“VOCÊ SE ARREPENDE DISSO?”" top={330} size={44} />
      <Faixa r={4.4} texto="“ISSO JÁ ACONTECEU ANTES?”" top={985} size={48} />
    </Plano>
    {CENAS.map(([a, b, v, de, vel, pb, cima, baixo, nome]) => (
      <Plano key={a} r={[a, b]}>
        <V v={v} r={[a, b]} de={de} vel={vel} pb={pb} />
        {cima && <Card r={cima[0]} texto={cima[1]} top={330} size={cima[1].length > 24 ? 36 : 44} />}
        {nome && <Nome r={nome[0]} nome={nome[1]} cargo={nome[2]} />}
        {baixo && (baixo[2] ? <Faixa r={baixo[0]} texto={baixo[1]} top={985} size={baixo[3] ?? 56} /> : <Card r={baixo[0]} texto={baixo[1]} size={baixo[3] ?? 44} />)}
      </Plano>
    ))}
    <Vermelho r={[0, 6.45]} />
    <Vermelho r={[37.6, 46.1]} />
    <Flash em={[0, 3.0, 41.3]} />
    <Tarja blocos={blocos} fim={ctxDV.FIM_VOZ} />
    <Selo fim={ctxDV.FIM_VOZ} />
  </Reel>
);
