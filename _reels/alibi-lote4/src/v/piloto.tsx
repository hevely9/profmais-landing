import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { MONT, SANS, SERIF, q } from "../kit";

// ÁLIBI · PILOTO "O NARRADOR" (formato apresentador): o narrador no estúdio, e as imagens
// entram no tempo da fala (na frente do peito ou em tela cheia). Voz provisória (TTS local).
const T = 35.5;
export const PL_FRAMES = q(T);
const VERM = "#E0353F", OSSO = "#ECE7DC";

const W: [string, number, number][] = [
  ["Ela", 0, .4], ["só", .4, .56], ["aceitou", .56, .88], ["uma", .88, 1], ["corrida.", 1, 1.44],
  ["Kátia", 2.44, 2.66], ["Aparecida", 2.66, 3.12], ["tinha", 3.12, 3.44], ["36", 3.44, 4.08], ["anos.", 4.08, 4.58],
  ["Era", 5.7, 5.94], ["motorista", 5.94, 6.42], ["de", 6.42, 6.54], ["aplicativo", 6.54, 7.04], ["em", 7.04, 7.2], ["Cáceres,", 7.2, 7.72], ["no", 7.72, 7.86], ["Mato", 7.86, 8.08], ["Grosso.", 8.08, 8.66],
  ["Numa", 9.42, 9.7], ["segunda-feira", 9.7, 10.34], ["à", 10.34, 10.5], ["tarde,", 10.5, 10.76], ["ela", 11.04, 11.2], ["aceitou", 11.2, 11.5], ["uma", 11.5, 11.64], ["corrida.", 11.64, 12.16],
  ["O", 13.14, 13.26], ["passageiro", 13.26, 13.68], ["pediu", 13.68, 13.96], ["duas", 13.96, 14.16], ["paradas.", 14.16, 14.66],
  ["A", 15.74, 15.9], ["segunda", 15.9, 16.16], ["era", 16.16, 16.38], ["a", 16.38, 16.46], ["casa", 16.46, 16.64], ["dele.", 16.64, 16.94],
  ["E", 17.86, 18.08], ["a", 18.08, 18.18], ["Kátia", 18.18, 18.46], ["nunca", 18.46, 18.62], ["mais", 18.62, 18.94], ["voltou.", 18.94, 19.38],
  ["Foram", 20.26, 20.56], ["as", 20.56, 20.7], ["colegas", 20.7, 21.08], ["dela", 21.08, 21.32], ["que", 21.32, 21.5], ["encontraram", 21.5, 22.04], ["o", 22.04, 22.1], ["carro,", 22.1, 22.38], ["abandonado", 22.62, 23.08], ["a", 23.08, 23.18], ["duas", 23.18, 23.4], ["quadras", 23.4, 23.88], ["dali.", 23.88, 24.18],
  ["E", 24.98, 25.34], ["o", 25.34, 25.38], ["que", 25.38, 25.48], ["a", 25.48, 25.54], ["polícia", 25.54, 25.78], ["descobriu", 25.78, 26.32], ["naquela", 26.32, 26.6], ["casa...", 26.6, 27.1], ["é", 27.1, 27.12], ["a", 27.12, 27.14], ["história", 27.14, 27.44], ["de", 27.44, 27.6], ["hoje.", 27.6, 27.9],
];
const CHAVE = /^(corrida|kátia|36|motorista|aplicativo|cáceres|passageiro|paradas|casa|voltou|colegas|carro|abandonado|polícia|hoje)/i;
// legenda em blocos de até 3 palavras, quebrando no fim de frase
type Bloco = { a: number; b: number; ws: [string, number, number][] };
const mkBlocos = (W: [string, number, number][]) => {
  const blocos: Bloco[] = [];
  let cur: [string, number, number][] = [];
  W.forEach((w, i) => {
    cur.push(w);
    const fim = /[.,]$/.test(w[0]) || cur.length === 3 || i === W.length - 1;
    if (fim) { blocos.push({ a: cur[0][1], b: cur[cur.length - 1][2], ws: cur }); cur = []; }
  });
  return blocos;
};
const BLOCOS = mkBlocos(W);

const useS = () => useCurrentFrame() / 30;

// planos do narrador (cortes secos com zoom diferente, como na referência)
const planos: [number, number, number][] = [[0, 1.18, 0], [2.3, 1.0, 1], [9.3, 1.14, 0], [12.9, 1.0, 1], [15.6, 1.24, 0], [20.1, 1.02, 1], [24.8, 1.1, 0]];
const Narrador: React.FC = () => {
  const t = useS();
  const p = [...planos].reverse().find((x) => t >= x[0])!;
  const z = p[1] * (1 + 0.012 * (t - p[0]));
  return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
    <Img src={staticFile("img/pl-cena.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z})`, transformOrigin: "52% 36%" }} />
  </AbsoluteFill>;
};

// foto "polaroid" que entra na frente do peito
const Pop: React.FC<{ r: [number, number]; src: string; nome: string; w?: number; h?: number; rot?: number; carimbo?: [number, string] }> = ({ r, src, nome, w = 520, h = 560, rot = -3, carimbo }) => {
  const t = useS();
  if (t < r[0] || t > r[1]) return null;
  const k = interpolate(t, [r[0], r[0] + 0.28], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.7)) });
  const sai = interpolate(t, [r[1] - 0.18, r[1]], [1, 0], { extrapolateLeft: "clamp" });
  const zi = 1 + 0.04 * (t - r[0]) / (r[1] - r[0]);
  const ck = carimbo ? interpolate(t, [carimbo[0], carimbo[0] + 0.18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return <div style={{ position: "absolute", left: 540 - w / 2 - 14, top: 760, width: w + 28, background: OSSO, padding: "14px 14px 0", boxShadow: "0 40px 90px rgba(0,0,0,.9)", transform: `translateY(${(1 - k) * 160}px) rotate(${rot}deg) scale(${(0.7 + 0.3 * k) * sai})`, opacity: Math.min(1, k * 2) * sai }}>
    <div style={{ width: w, height: h, overflow: "hidden" }}><Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%", transform: `scale(${zi})` }} /></div>
    <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 32, color: "#111", textAlign: "center", padding: "14px 0 18px", textTransform: "uppercase" }}>{nome}</div>
    {carimbo && ck > 0 && <div style={{ position: "absolute", left: 40, top: h * 0.55, padding: "6px 22px", border: `7px solid ${VERM}`, color: VERM, fontFamily: "Courier", fontWeight: 700, fontSize: 64, letterSpacing: ".08em", transform: `rotate(-12deg) scale(${2.2 - 1.2 * ck})`, opacity: ck, background: "rgba(236,231,220,.15)" }}>{carimbo[1]}</div>}
  </div>;
};

// cartão de texto (fato curto) na frente do peito
const Cartao: React.FC<{ r: [number, number]; l1: string; l2: string }> = ({ r, l1, l2 }) => {
  const t = useS();
  if (t < r[0] || t > r[1]) return null;
  const k = interpolate(t, [r[0], r[0] + 0.25], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.6)) });
  return <div style={{ position: "absolute", left: 0, right: 0, top: 900, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>
    <div style={{ background: "rgba(11,11,12,.88)", border: `3px solid ${VERM}`, padding: "26px 44px", textAlign: "center", boxShadow: "0 30px 70px #000" }}>
      <div style={{ fontFamily: "Courier", fontWeight: 700, fontSize: 34, letterSpacing: ".2em", color: "rgba(236,231,220,.75)" }}>{l1}</div>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 76, color: OSSO, marginTop: 8 }}>{l2}</div>
    </div>
  </div>;
};

// imagem em tela cheia (momento forte)
const Cheia: React.FC<{ r: [number, number]; src: string; tag: string; cinza?: boolean }> = ({ r, src, tag, cinza }) => {
  const t = useS();
  if (t < r[0] || t > r[1]) return null;
  const k = (t - r[0]) / (r[1] - r[0]);
  const g = cinza ? interpolate(t, [r[0] + 0.6, r[1] - 0.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0.1;
  return <AbsoluteFill style={{ background: "#000" }}>
    <Img src={staticFile(`img/${src}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(30px) brightness(.4)", transform: "scale(1.2)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, height: 1080, overflow: "hidden" }}>
      <Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%", transform: `scale(${1.02 + 0.08 * k})`, filter: `grayscale(${g})` }} />
    </div>
    <div style={{ position: "absolute", left: 60, top: 1300, fontFamily: MONT, fontWeight: 800, fontSize: 36, background: VERM, color: "#fff", padding: "10px 20px" }}>{tag}</div>
  </AbsoluteFill>;
};

const Legenda: React.FC<{ blocos: Bloco[] }> = ({ blocos }) => {
  const t = useS();
  const b = blocos.find((x) => t >= x.a - 0.05 && t <= x.b + 0.35);
  if (!b) return null;
  return <div style={{ position: "absolute", left: 70, right: 170, top: 1440, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1.12, color: "#fff", textShadow: "0 4px 18px #000, 0 0 3px #000" }}>
    {b.ws.map((w, i) => <span key={i} style={{ color: CHAVE.test(w[0]) ? VERM : "#fff", opacity: t >= w[1] - 0.04 ? 1 : 0.45 }}>{w[0]}{i < b.ws.length - 1 ? " " : ""}</span>)}
  </div>;
};

const Fim: React.FC = () => {
  const t = useS();
  if (t < 28.4) return null;
  const k = interpolate(t, [28.4, 29.1], [0, 1], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: `rgba(5,5,6,${0.92 * k})`, alignItems: "center", justifyContent: "center", opacity: k }}>
    <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 150, letterSpacing: ".14em", color: OSSO }}>ÁLIBI</div>
    <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 40, color: VERM, letterSpacing: ".12em", marginTop: 10 }}>O NARRADOR</div>
    <BoasVindas />
  </AbsoluteFill>;
};

const BoasVindas: React.FC = () => {
  const t = useS();
  const k = interpolate(t, [30.6, 31.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const k2 = interpolate(t, [31.6, 32.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ position: "absolute", left: 80, right: 80, top: 1180, textAlign: "center", opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>
    <div style={{ fontFamily: "Courier", fontWeight: 700, fontSize: 32, letterSpacing: ".2em", color: "rgba(236,231,220,.7)" }}>BEM-VINDO AO TIME</div>
    <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 92, color: OSSO, marginTop: 18, lineHeight: 1.05 }}>Iderlindo Lopes</div>
    <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 40, color: "rgba(236,231,220,.8)", marginTop: 40, opacity: k2 }}>com carinho, Cauê & Claude</div>
  </div>;
};

const sfx: [string, number, number][] = [["whoosh", 2.3, .35], ["whoosh", 5.6, .35], ["tique", 9.4, .4], ["whoosh", 13.05, .35], ["tique", 15.7, .4], ["impacto", 17.8, .55], ["whoosh", 20.2, .35], ["carimbo", 22.62, .6], ["impacto", 28.4, .5], ["carimbo", 30.6, .35]];

export type PilotoProps = { voz?: string; palavras?: [string, number, number][]; rotulo?: string };
export const Piloto: React.FC<PilotoProps> = ({ voz = "audio/pl-voz.mp3", palavras, rotulo = "● PILOTO · VOZ PROVISÓRIA" }) => <AbsoluteFill style={{ background: "#000" }}>
  <Narrador />
  <Pop r={[2.4, 5.55]} src="kt-katia2" nome="Kátia Aparecida, 36 anos" />
  <Cheia r={[5.6, 9.3]} src="kt-selfie" tag="MOTORISTA DE APLICATIVO · CÁCERES (MT)" />
  <Cartao r={[9.4, 12.8]} l1="SEGUNDA-FEIRA, 30 DE NOVEMBRO" l2="15:00 · UMA CORRIDA" />
  <Pop r={[13.05, 15.55]} src="kt-renato3" nome="O passageiro" w={560} h={420} rot={2.5} />
  <Cartao r={[15.7, 17.75]} l1="SEGUNDA PARADA" l2="A CASA DELE" />
  <Cheia r={[17.8, 20.1]} src="kt-katia" tag="KÁTIA NUNCA MAIS VOLTOU" cinza />
  <Pop r={[20.2, 24.7]} src="kt-carro" nome="O carro dela" w={600} h={470} rot={-2} carimbo={[22.62, "ABANDONADO"]} />
  <Legenda blocos={palavras ? mkBlocos(palavras) : BLOCOS} />
  <div style={{ position: "absolute", top: 90, left: 60, fontFamily: "Courier", fontWeight: 700, fontSize: 26, letterSpacing: ".18em", color: "rgba(236,231,220,.7)" }}>{rotulo}</div>
  <div style={{ position: "absolute", top: 86, right: 60, fontFamily: SERIF, fontWeight: 900, fontSize: 40, letterSpacing: ".14em", color: OSSO }}>ÁLIBI</div>
  <Fim />
  <Audio src={staticFile(voz)} />
  <Audio src={staticFile("audio/kt-trilha-mix.mp3")} volume={0.16} />
  {sfx.map(([s, r, v], i) => <Sequence key={i} from={q(r)} durationInFrames={q(2.5)}><Audio src={staticFile(`audio/${s}.mp3`)} volume={v} /></Sequence>)}
</AbsoluteFill>;
