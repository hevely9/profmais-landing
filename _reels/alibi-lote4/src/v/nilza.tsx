import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import palavras from "../../public/palavras-ni.json";
import { Faixa, Plano, Reel, mkCtx, useT } from "../kit";
import { Bloco, Card, Nome, Selo, Tarja } from "./tele";

// ÁLIBI · BARRETOS (SP) — Nilza Costa Pingoud, 62, morta em 24/07/2023 pelo ex-empregado Leonardo Silva, 18.
// Leonardo foi CONDENADO (26/01/2026, 31 anos e 6 meses) — pode ser chamado de autor do crime.
// Abre com a entrevista real dele ("Matei, gente"). Sem imagem do corpo; a cova aparece vazia, após a perícia.
// Fontes: Record TV (Domingo Espetacular), Polícia Civil de SP, imprensa regional.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxNI = mkCtx({
  caso: "", audio: "ni-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 195.0, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(matei|vingança|diversão|pouquinho|leonardo|nilza|barretos|sozinha|viúva|depressão|câmeras|chave|frutal|quarto|azedou|dispensou|aceitou|22|muro|amanhecer|asfixia|fugiu|baú|celular|50|moto|grife|cova|sobrinho|semana|polícia|remexida|tudo|preso|série|31|condenado|100|filha)/i,
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.55 }, { src: "whoosh", r: 7.95, vol: 0.4 }, { src: "whoosh", r: 50.98, vol: 0.35 },
    { src: "impacto", r: 103.4, vol: 0.45 }, { src: "whoosh", r: 106.7, vol: 0.4 }, { src: "impacto", r: 151.1, vol: 0.45 },
    { src: "whoosh", r: 160.12, vol: 0.4 }, { src: "carimbo", r: 179.0, vol: 0.5 },
  ],
});

const AR: Record<string, number> = { "ni-rec": 1080 / 1280, "ni-a2": 864 / 624 };
const CR: Record<string, string> = { "ni-rec": "Reprodução · Record TV", "ni-a2": "Reprodução · imprensa / redes sociais" };
const Cr: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 110, top: 1290, fontFamily: "Inter", fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;

// trecho de vídeo inteiro numa moldura (420–960), fundo desfocado do próprio trecho
const V: React.FC<{ v: string; r: [number, number]; de: number; vel?: number; pb?: number }> = ({ v, r, de, vel = 1, pb = 0 }) => {
  const { o } = useT();
  const from = Math.round(o(r[0]) * 30), dur = Math.max(1, Math.round((o(r[1]) - o(r[0])) * 30));
  const ar = AR[v], top = 420, maxH = 540;
  let w = 1000, h = w / ar;
  if (h > maxH) { h = maxH; w = h * ar; }
  const src = staticFile(`vid/${v}.mp4`);
  const f = `grayscale(${pb})`;
  return <>
    <Sequence from={from} durationInFrames={dur} layout="none">
      <AbsoluteFill><OffthreadVideo src={src} muted startFrom={Math.round(de * 30)} playbackRate={vel} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(36px) brightness(0.4) ${f}`, transform: "scale(1.3)" }} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.85) 100%)" }} />
      <div style={{ position: "absolute", left: (1080 - w) / 2, top: top + (maxH - h) / 2, width: w, height: h, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.85)", outline: "3px solid rgba(255,255,255,0.85)" }}>
        <OffthreadVideo src={src} muted startFrom={Math.round(de * 30)} playbackRate={vel} style={{ width: "100%", height: "100%", objectFit: "contain", filter: f }} />
      </div>
    </Sequence>
    <Cr t={CR[v]} />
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

const F = "Fontes: Polícia Civil de SP, Record TV, imprensa regional";
const blocos: Bloco[] = [
  { r: 0.0, sec: "CASO REAL · BARRETOS (SP)", txt: "Jovem confessa ter matado a ex-patroa e ri", fonte: F },
  { r: 21.32, sec: "A VÍTIMA", txt: "Nilza, 62 anos, morava sozinha", fonte: F },
  { r: 50.98, sec: "O EMPREGADO", txt: "Leonardo morou 3 meses na casa dela", fonte: F },
  { r: 84.94, sec: "O CRIME", txt: "Ele voltou a Barretos e invadiu a casa", fonte: F },
  { r: 106.7, sec: "DEPOIS DO CRIME", txt: "Ele ficou na casa e gastou o dinheiro dela", fonte: F },
  { r: 139.56, sec: "A DESCOBERTA", txt: "A vizinha com a chave chamou a polícia", fonte: F },
  { r: 174.62, sec: "O CASO HOJE", txt: "Condenado a 31 anos e 6 meses de prisão", fonte: F },
];

// [início, fim, vídeo, de, vel, pb, card de cima (r, texto) | null, texto de baixo (r, texto, faixa?, size)]
type C = [number, number, string, number, number, number, [number, string] | null, [number, string, boolean, number?] | null, [number, string, string]?];
const CENAS: C[] = [
  [7.95, 11.4, "ni-rec", 28.0, 0.45, 0, null, null, [8.3, "LEONARDO SILVA", "18 anos na época"]],
  [11.4, 17.36, "ni-rec", 0.2, 0.9, 0, [11.5, "ELE CONFESSOU O CRIME"], [14.8, "SEM ARREPENDIMENTO", true, 58]],
  [17.36, 21.32, "ni-rec", 38.0, 0.5, 0, [17.4, "PRA ENTENDER ESSE CASO"], [18.9, "VOLTAMOS ALGUNS MESES", false, 44]],
  [21.32, 24.8, "ni-rec", 21.0, 0.9, 0, [21.4, "A VÍTIMA"], null, [21.8, "NILZA COSTA PINGOUD", "62 anos"]],
  [24.8, 28.4, "ni-rec", 32.5, 0.38, 0, [25.0, "MORAVA SOZINHA"], [26.4, "BARRETOS · INTERIOR DE SP", false, 42]],
  [28.4, 34.3, "ni-rec", 60.6, 0.45, 0, [28.6, "APOSENTADA · DONA DE IMÓVEIS"], [32.3, "VIÚVA DESDE 2019", false, 46]],
  [34.3, 41.38, "ni-rec", 69.5, 0.46, 0, [34.4, "SEGUNDO A FAMÍLIA"], [37.0, "DEPRESSÃO E ISOLAMENTO", true, 52]],
  [41.38, 45.04, "ni-rec", 40.0, 0.95, 0, [41.5, "CERCA NOS MUROS"], [43.0, "CÂMERAS DE SEGURANÇA", false, 46]],
  [45.04, 50.98, "ni-rec", 38.0, 0.55, 0, [45.4, "UMA VIZINHA TINHA A CHAVE"], [49.3, "GUARDA ESSE DETALHE", true, 54]],
  [50.98, 55.0, "ni-rec", 25.0, 0.34, 0, [51.0, "2023"], null],
  [55.0, 59.36, "ni-rec", 29.5, 0.52, 0, [55.1, "VINDO DE MINAS GERAIS"], null, [55.6, "LEONARDO SILVA", "18 anos · de Frutal (MG)"]],
  [59.36, 63.5, "ni-rec", 38.0, 0.5, 0, [59.5, "UM QUARTO NOS FUNDOS"], [61.6, "E UM EMPREGO NA CASA", false, 44]],
  [63.5, 68.26, "ni-rec", 17.5, 0.6, 0, [64.7, "ELE LARGOU O EMPREGO"], [66.1, "PRA TRABALHAR SÓ PRA ELA", false, 42]],
  [68.26, 73.5, "ni-rec", 21.0, 0.58, 0, [68.4, "3 MESES · PARECIAM AMIGOS"], [71.4, "A CONVIVÊNCIA AZEDOU", true, 52]],
  [73.5, 77.42, "ni-rec", 28.0, 0.35, 0, [74.3, "ELA O DISPENSOU"], [75.6, "“NÃO FAZIA O SERVIÇO”", false, 44]],
  [77.42, 81.7, "ni-rec", 29.5, 0.55, 0, [77.6, "SEM EMPREGO E SEM CASA"], [79.8, "VOLTOU PARA MINAS", false, 46]],
  [81.7, 84.94, "ni-rec", 17.5, 0.88, 0, [81.8, "SEGUNDO A INVESTIGAÇÃO"], [82.6, "ELE NUNCA ACEITOU", true, 56]],
  [84.94, 91.06, "ni-rec", 38.0, 0.6, 0, [85.0, "22 DE JULHO DE 2023"], [88.8, "RONDANDO A CASA", false, 46]],
  [91.06, 95.0, "ni-rec", 40.0, 0.35, 0, [91.2, "MADRUGADA DO DIA 24"], [92.9, "PULOU O MURO", true, 60]],
  [95.0, 100.38, "ni-rec", 7.4, 0.36, 0, [95.3, "NO QUARTO DOS FUNDOS"], [97.8, "E ESPEROU AMANHECER", false, 46]],
  [100.38, 106.7, "ni-rec", 36.0, 0.3, 0.7, [100.5, "24 DE JULHO, DE MANHÃ"], [103.4, "MORTA POR ASFIXIA", true, 60]],
  [106.7, 111.5, "ni-rec", 0.2, 1, 0, [106.8, "O QUE ELE FEZ DEPOIS"], [110.0, "ELE NÃO FUGIU", true, 62]],
  [111.5, 114.9, "ni-a2", 23.0, 0.6, 0, [111.6, "O CORPO NUM BAÚ"], [113.0, "E CONTINUOU MORANDO ALI", false, 42]],
  [114.9, 119.06, "ni-rec", 26.5, 0.34, 0, [115.0, "CELULAR E DOCUMENTOS"], [117.0, "E AS CONTAS DE NILZA", false, 44]],
  [119.06, 125.72, "ni-rec", 29.5, 0.36, 0, [119.2, "GASTOU CERCA DE R$ 50 MIL"], [121.9, "MOTO · GRIFE · APARTAMENTO", false, 40]],
  [125.72, 132.28, "ni-a2", 16.0, 0.9, 0, [125.8, "UMA PÁ E CIMENTO"], [129.4, "DIAS CAVANDO UMA COVA", true, 54]],
  [132.28, 135.9, "ni-rec", 38.0, 0.5, 0, [132.3, "AOS VIZINHOS, ELE DIZIA:"], [133.7, "“SOU SOBRINHO DELA”", false, 46]],
  [135.9, 139.56, "ni-rec", 41.5, 0.6, 0, null, [136.1, "QUASE UMA SEMANA SEM NOTÍCIAS", true, 44]],
  [139.56, 145.28, "ni-a2", 5.6, 1, 0, [139.6, "1º DE AGOSTO"], [143.1, "A VIZINHA DA CHAVE", false, 46]],
  [145.28, 152.88, "ni-a2", 11.3, 0.55, 0, [147.6, "A TERRA REMEXIDA"], [151.1, "ALI ESTAVA NILZA", true, 60]],
  [152.88, 156.6, "ni-rec", 41.5, 0.6, 0, [153.0, "AS CÂMERAS DA CASA"], [154.8, "GRAVARAM TUDO", true, 60]],
  [156.6, 160.12, "ni-a2", 23.2, 0.9, 0, null, [156.7, "LEONARDO COM O BAÚ, CAVANDO", false, 38]],
  [160.12, 163.2, "ni-rec", 0.0, 0.5, 0, [160.2, "3 DE AGOSTO · FRUTAL (MG)"], [161.4, "PRESO", true, 70]],
  [163.2, 169.62, "ni-rec", 10.3, 0.6, 0, [163.3, "ESTAVA COM ELE:"], [164.3, "CELULAR, CNH E A MOTO DE NILZA", false, 38]],
  [169.62, 174.62, "ni-rec", 14.0, 0.8, 0, [169.7, "NA DELEGACIA, ELE SORRIU"], [171.9, "“MINHA VIDA É UMA SÉRIE”", true, 46]],
  [174.62, 183.7, "ni-rec", 32.5, 0.38, 0, [174.7, "JANEIRO DE 2026 · JULGAMENTO"], [179.0, "31 ANOS E 6 MESES DE PRISÃO", true, 46]],
  [183.7, 195.27, "ni-rec", 60.6, 0.24, 0, [184.4, "R$ 100 MIL DE INDENIZAÇÃO"], [188.3, "OS BENS VÃO PARA A FILHA DE NILZA", false, 34]],
];

export const Nilza: React.FC = () => (
  <Reel ctx={ctxNI}>
    {/* GANCHO: a entrevista real dele */}
    <Plano r={[0, 7.95]} forte>
      <V v="ni-rec" r={[0, 1.15]} de={3.4} />
      <V v="ni-rec" r={[1.15, 7.95]} de={10.3} />
      <Card r={0.0} texto="“MATEI, GENTE.”" top={330} size={52} />
      <Faixa r={6.4} texto="“NEM UM POUQUINHO”" top={985} size={60} />
    </Plano>
    {CENAS.map(([a, b, v, de, vel, pb, cima, baixo, nome]) => (
      <Plano key={a} r={[a, b]}>
        <V v={v} r={[a, b]} de={de} vel={vel} pb={pb} />
        {cima && <Card r={cima[0]} texto={cima[1]} top={330} size={cima[1].length > 24 ? 36 : 44} />}
        {nome && <Nome r={nome[0]} nome={nome[1]} cargo={nome[2]} />}
        {baixo && (baixo[2] ? <Faixa r={baixo[0]} texto={baixo[1]} top={985} size={baixo[3] ?? 56} /> : <Card r={baixo[0]} texto={baixo[1]} size={baixo[3] ?? 44} />)}
      </Plano>
    ))}
    <Vermelho r={[0, 7.95]} />
    <Vermelho r={[100.38, 106.7]} />
    <Flash em={[0, 1.15, 4.6, 103.4, 151.1]} />
    <Tarja blocos={blocos} fim={ctxNI.FIM_VOZ} />
    <Selo fim={ctxNI.FIM_VOZ} />
  </Reel>
);
