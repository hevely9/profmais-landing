import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SANS, q } from "../kit";

// ÁLIBI · vídeos "cabeçalho" estilo Lomotif (formato da Kátia/Thamires): manchete branca no topo,
// ÁREA SEGURA (11/12, print do usuário): no celular o TikTok corta ~100 px de cada lado e a barra de busca cobre o topo;
// texto em x 110–970, caixa a partir de y 250, nada importante abaixo de y 1500 (legenda do post).
// duas fotos reais lado a lado trocando a cada PASSO s, imagem larga embaixo. Sem áudio: a música entra no app.
export type Lomo = { id: string; manchete: string; fotos: string[]; largas: string[]; credito: string; T?: number; passo?: number; pos?: Record<string, string>; inteira?: boolean; unica?: string };

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Foto: React.FC<{ src: string; x: number; t0: number; pos: string; inteira?: boolean }> = ({ src, x, t0, pos, inteira }) => {
  const t = useCurrentFrame() / 30;
  const k = Math.min(1, Math.max(0, (t - t0) / 4));
  const o = t0 === 0 ? 1 : interpolate(t - t0, [0, 0.5], [0, 1], cl);
  return <div style={{ position: "absolute", left: x, top: 600, width: 535, height: 470, overflow: "hidden", background: "#111", opacity: o }}>
    {inteira && <Img src={staticFile(`img/${src}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(22px) brightness(0.55)", transform: "scale(1.2)" }} />}
    <Img src={staticFile(`img/${src}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: inteira ? "contain" : "cover", objectPosition: pos, transform: `scale(${1 + 0.07 * k})` }} />
  </div>;
};

// imagem larga: fundo desfocado + imagem inteira (contain), com zoom lento
const Larga: React.FC<{ src: string; t0: number; d: number; i: number }> = ({ src, t0, d, i }) => {
  const t = useCurrentFrame() / 30;
  const k = Math.min(1, Math.max(0, (t - t0) / d));
  const o = t0 === 0 ? 1 : interpolate(t - t0, [0, 0.6], [0, 1], cl);
  const dx = (i % 2 ? -1 : 1) * 18 * k;
  return <div style={{ position: "absolute", left: 0, top: 1080, width: 1080, height: 420, overflow: "hidden", background: "#111", opacity: o }}>
    <Img src={staticFile(`img/${src}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(24px) brightness(0.5)", transform: "scale(1.2)" }} />
    <Img src={staticFile(`img/${src}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "contain", transform: `scale(${1.02 + 0.08 * k}) translateX(${dx}px)` }} />
  </div>;
};

export const lomoFrames = (c: Lomo) => q(c.T ?? 30);

export const Lomotif: React.FC<{ c: Lomo }> = ({ c }) => {
  const t = useCurrentFrame() / 30;
  const T = c.T ?? 30, P = c.passo ?? 3;
  const nP = Math.ceil(T / P);
  // pares: alterna as fotos de modo que as duas nunca sejam iguais
  const pares = Array.from({ length: nP }, (_, i) => [i * P, c.fotos[(2 * i) % c.fotos.length], c.fotos[(2 * i + 1) % c.fotos.length]] as [number, string, string]);
  const vis = pares.filter((p) => t >= p[0]).slice(-2);
  const DL = T / c.largas.length;
  const larg = c.largas.map((s, i) => [i * DL, s] as [number, string]).filter((p) => t >= p[0]).slice(-2);
  const pos = (s: string) => c.pos?.[s] ?? "50% 25%";
  return <AbsoluteFill style={{ background: "#000" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 250, height: 340, background: "#fff", padding: "22px 110px 0", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 78, height: 78, borderRadius: "50%", overflow: "hidden", flex: "none" }}><Img src={staticFile("img/perfil.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
        <div style={{ lineHeight: 1.1 }}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 36, color: "#000" }}>Álibi · Casos Reais</div>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 28, color: "#666" }}>@alibi.criminal</div>
        </div>
      </div>
      <div style={{ height: 214, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: c.manchete.length > 115 ? 33 : 36, lineHeight: 1.15, color: "#000", textAlign: "center", textTransform: "uppercase" }}>{c.manchete}</div>
      </div>
    </div>
    {c.unica && <div style={{ position: "absolute", left: 0, top: 600, width: 1080, height: 900, overflow: "hidden", background: "#111" }}>
      <Img src={staticFile(`img/${c.unica}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(26px) brightness(0.5)", transform: "scale(1.2)" }} />
      <Img src={staticFile(`img/${c.unica}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "contain" }} />
    </div>}
    {!c.unica && vis.map((p) => <React.Fragment key={p[0]}>
      <Foto src={p[1]} x={0} t0={p[0]} pos={pos(p[1])} inteira={c.inteira} />
      <Foto src={p[2]} x={545} t0={p[0]} pos={pos(p[2])} inteira={c.inteira} />
    </React.Fragment>)}
    {!c.unica && larg.map((p) => <Larga key={p[0]} src={p[1]} t0={p[0]} d={DL} i={Math.round(p[0] / DL)} />)}
  </AbsoluteFill>;
};

export const LOMOS: Lomo[] = [
  {
    id: "Lomo-Padre", T: 66,
    manchete: "🚨 Padre Paulo Régis, de 65 anos, é encontrado mort0 no Espírito Santo; homem que estava no carro com ele confessou, diz a polícia",
    fotos: ["pd-x-padre-sorri", "pd-x-camera", "pd-padre-es", "pd-x-romulo", "pd-x-padre-camisa", "pd-x-elevador", "pd-padre-regis", "pd-x-pb",
      "pd-padre-paulo-regis", "pd-x-setiba", "pd-x-padre-sorri", "pd-x-oculos", "pd-padre-es", "pd-x-core"],
    largas: ["pd-x-camera", "pd-x-camera2", "pd-camera-de-monitoramento-mostra-padre-em-carro-apos-religioso-desaparecer", "pd-x-carro2", "pd-c-rodsol2",
      "pd-carro-queimado-e-o-oculos-do-padre", "pd-x-delegacia", "pd-padre-e-encontrado-morto", "pd-x-carro", "pd-suspeito-preso-indicou-localizacao-de-padre-morto", "pd-x-camera"],
    credito: "",
    pos: { "pd-x-camera": "62% 40%", "pd-x-padre-sorri": "50% 20%", "pd-padre-es": "50% 25%", "pd-padre-paulo-regis": "40% 30%" },
  },
  {
    id: "Lomo-Mercia", T: 66,
    manchete: "🚨 2010: a advogada Mércia Nakashima desaparece em SP; o carro dela é achado dentro de uma represa e o ex-namorado é condenado",
    fotos: ["lm-me-q3", "lm-me-q6", "lm-me-q2", "lm-me-q7", "lm-me-q5", "lm-me-q8", "lm-me-q11", "lm-me-q1", "lm-me-q9", "lm-me-q4", "lm-me-q10", "lm-me-q12"],
    largas: ["lm-me-w1", "lm-me-w2", "lm-me-w4", "lm-me-w1", "lm-me-q11", "lm-me-w2"],
    credito: "",
    pos: { "lm-me-q6": "30% 40%", "lm-me-q1": "45% 60%" },
  },
  {
    id: "Lomo-Angela", T: 66,
    manchete: "🚨 1976: Ângela Diniz, a “Pantera de Minas”, é mort4 pelo namorado em Búzios; no 1º júri, a defesa disse que ele agiu “em defesa da honra”",
    fotos: ["lm-ad-q1", "lm-ad-q8", "lm-ad-q2", "lm-ad-q3", "lm-ad-q6", "lm-ad-q4", "lm-ad-q7", "lm-ad-q5"],
    largas: ["lm-ad-w3", "lm-ad-w1", "lm-ad-q2", "lm-ad-w3", "lm-ad-w1", "lm-ad-q3"],
    credito: "",
  },
  {
    id: "Lomo-DomBruno", T: 66,
    manchete: "🚨 2022: o jornalista Dom Phillips e o indigenista Bruno Pereira desaparecem na Amazônia; 10 dias depois, um pescador confessa o cr1me",
    fotos: ["lm-db-q1", "lm-db-q2", "lm-db-q5", "lm-db-q4", "lm-db-q3", "lm-db-q8", "lm-db-q6", "lm-db-q9", "lm-db-q7", "lm-db-q1"],
    largas: ["lm-db-w4", "lm-db-w5", "lm-db-w1", "lm-db-w7", "lm-db-w6", "lm-db-w4"],
    credito: "",
    pos: { "lm-db-q2": "50% 5%" },
  },
  {
    id: "Lomo-Acioli", T: 66,
    manchete: "🚨 2011: a juíza Patrícia Acioli, que mandava prender policiais, é executada na porta de casa; quem atirou eram policiais militares",
    fotos: ["lm-pa-q4", "lm-pa-q1", "lm-pa-q2", "lm-pa-q7", "lm-pa-q3", "lm-pa-q6", "lm-pa-q9", "lm-pa-q4"],
    largas: ["lm-pa-w1", "lm-pa-w3", "lm-pa-w2", "lm-pa-w1", "lm-pa-w3", "lm-pa-w2"],
    credito: "",
    pos: { "lm-pa-q1": "15% 50%" },
  },
  {
    id: "Lomo-RioBonito", T: 66,
    manchete: "🚨 Prefeito de Rio Bonito (RJ), Marcos Abrahão, de 64 anos, é mort0 a tiros durante uma caminhada; dois dias depois, o suspeito é preso",
    fotos: ["lm-rb-q2", "lm-rb-q4", "lm-rb-q1", "lm-rb-q5", "lm-rb-q8", "lm-rb-q3", "lm-rb-q10", "lm-rb-q6", "lm-rb-q7", "lm-rb-q9", "lm-rb-q4", "lm-rb-q2"],
    largas: ["lm-rb-w4", "lm-rb-w1", "lm-rb-w3", "lm-rb-w2", "lm-rb-w4", "lm-rb-w3"],
    credito: "",
  },
  {
    id: "Lomo-Jajah", T: 66,
    manchete: "🚨 Ex-deputado Jajah Neves é achado mort0 em MT horas depois de fazer denúncias; a arma estava do lado direito do corpo, e ele era canhoto",
    fotos: ["lm-jn-q1", "lm-jn-q3", "lm-jn-q4", "lm-jn-q2", "lm-jn-q5", "lm-jn-q7", "lm-jn-q6", "lm-jn-q1", "lm-jn-q3", "lm-jn-q2"],
    largas: ["lm-jn-w5", "lm-jn-w1", "lm-jn-w2", "lm-jn-w5", "lm-jn-w1", "lm-jn-w2"],
    credito: "",
  },
  {
    id: "Lomo-Gislaina", T: 66, passo: 4,
    manchete: "🚨 Técnica de enfermagem de 52 anos é rendida por um encapuzado na garagem de casa, em SP, e achada mort4 horas depois; uma semana depois, o suspeito é preso",
    fotos: ["lm-gm-q1", "lm-gm-q3", "lm-gm-q5", "lm-gm-q6", "lm-gm-q2", "lm-gm-q3", "lm-gm-q4", "lm-gm-q5", "lm-gm-q3", "lm-gm-q6"],
    largas: ["lm-gm-w2", "lm-gm-w1", "lm-gm-w4", "lm-gm-w3", "lm-gm-w2", "lm-gm-w1"],
    credito: "",
  },
  {
    id: "Lomo-Irmaos", T: 66, passo: 4, inteira: true,
    manchete: "🚨 Irmãos de 21 e 18 anos saíram da Bahia para trabalhar em SP e ajudar a mãe; os dois perderam a vida juntos voltando do trabalho, e um doador anônimo pagou o traslado",
    fotos: ["lm-ir-q1", "lm-ir-q2", "lm-ir-q3", "lm-ir-q4"],
    largas: ["lm-ir-w1", "lm-ir-w2", "lm-ir-w1", "lm-ir-w2", "lm-ir-w1", "lm-ir-w2"],
    credito: "",
    pos: {},
  },
  {
    id: "Lomo-Gabrielle", T: 66, passo: 4, unica: "lm-gb-w1",
    manchete: "🚨 Gabrielle, de 24 anos, gravou um vídeo contando que estava sendo perseguida pelo ex; três dias depois, foi encontrada sem vida dentro de casa, no RJ. O ex-namorado foi preso",
    fotos: ["lm-gb-q1", "lm-gb-q3", "lm-gb-q2", "lm-gb-q4"],
    largas: ["lm-gb-w1", "lm-gb-w2", "lm-gb-w1", "lm-gb-w2", "lm-gb-w1", "lm-gb-w2"],
    credito: "",
    pos: { "lm-gb-q1": "50% 40%", "lm-gb-q2": "50% 45%", "lm-gb-q3": "60% 40%", "lm-gb-q4": "55% 40%" },
  },
  {
    id: "Lomo-Bianca", T: 66, passo: 4,
    manchete: "🚨 Cantora sertaneja Bianca Almeida, de 25 anos, é encontrada desacordada em casa, no interior de SP, e não resiste; dois meses antes, ela tinha perdido a mãe",
    fotos: ["lm-bi-q2", "lm-bi-q4", "lm-bi-q3", "lm-bi-q1", "lm-bi-q4", "lm-bi-q2", "lm-bi-q1", "lm-bi-q3"],
    largas: ["lm-bi-w1", "lm-bi-w2", "lm-bi-w3", "lm-bi-w4", "lm-bi-w1", "lm-bi-w3"],
    credito: "",
    pos: { "lm-bi-q1": "50% 8%", "lm-bi-q2": "50% 20%", "lm-bi-q3": "50% 30%", "lm-bi-q4": "50% 10%" },
  },
];
