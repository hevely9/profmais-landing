import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { C, SANS, SERIF } from "../kit";

// UGC-IA C1 "Vocês dariam conta?" (Caso 002 Linha 404). Elenco IA (ElevenLabs/Kling) + vídeo real da mesa + tela real do site.
// Voz: Viviane (biblioteca ElevenLabs, eleven_multilingual_v2, configuração padrão, sem mexer no tom).
// Dois arquivos: viv_gancho.mp3 (gancho A) e viv_corpo.mp3 (gancho B + corpo). Duas versões: A (pergunta) e B (42 embarcaram).
export const U1_FPS = 30;
const s = (x: number) => Math.round(x * U1_FPS);

// palavras do gancho A (tempo do arquivo viv_gancho.mp3)
const WG: [string, number][] = [
  ["E", 0], ["se", 0.186], ["você", 0.325], ["e", 0.755], ["seus", 0.813], ["amigos", 1.068], ["tivessem", 1.556], ["que", 2.101], ["resolver", 2.241], ["um", 2.717], ["*assassinato*", 2.844], ["hoje", 3.657], ["à", 3.913], ["noite?", 3.994], ["vocês", 4.516], ["dariam", 4.911], ["*conta?*", 5.341],
];
// palavras de viv_corpo.mp3 (gancho B até 3.87; corpo a partir de 4.0)
const WC: [string, number][] = [
  ["quarenta", 0], ["e", 0.557], ["dois", 0.627], ["passageiros", 0.871], ["embarcaram.", 1.567], ["um", 2.74], ["não", 2.972], ["*acordou.*", 3.181],
  ["esse", 4.11], ["é", 4.447], ["o", 4.528], ["caso", 4.586], ["da", 4.969], ["*linha*", 5.155], ["*404.*", 5.457], ["um", 7.036], ["passageiro", 7.21], ["morto", 7.825], ["na", 8.22], ["poltrona", 8.371], ["*doze.*", 8.905],
  ["aqui", 9.427], ["ninguém", 9.764], ["só", 10.136], ["assiste,", 10.298], ["todo", 10.832], ["mundo", 11.169], ["*investiga.*", 11.424],
  ["*boletim,*", 12.457], ["*laudo,*", 13.375], ["*telemetria*", 13.897], ["do", 14.594], ["ônibus", 14.756], ["e", 15.314], ["*seis*", 15.465], ["suspeitos.", 15.72], ["cada", 16.579], ["um", 17.009], ["com", 17.125], ["um", 17.311], ["*álibi.*", 17.485],
  ["quem", 17.938], ["tá", 18.17], ["*mentindo?*", 18.321], ["*acertou?*", 18.913], ["libera", 19.761], ["a", 20.167], ["*próxima*", 20.237], ["parte.", 20.701],
  ["são", 21.131], ["*três*", 21.374], ["casos,", 21.699], ["acesso", 22.245], ["na", 22.768], ["*hora,*", 22.919], ["e", 23.255], ["dá", 23.383], ["pra", 23.545], ["*imprimir*", 23.685], ["em", 24.068], ["casa.", 24.172],
  ["o", 24.857], ["*link*", 25.02], ["tá", 25.38], ["aqui", 25.508], ["embaixo.", 25.751],
];
const FIM_VOZ = 26.61;
const FIM_GANCHO_A = 6.04;

type Versao = { hook: "A" | "B" };
const CORPO = 4.0; // início do corpo em viv_corpo.mp3
const inicioCorpo = (h: "A" | "B") => (h === "A" ? 6.15 : 0.05 + CORPO); // B toca o arquivo corrido
const total = (h: "A" | "B") => inicioCorpo(h) + (FIM_VOZ - CORPO) + 1.9;
export const U1_TOTAL_A = s(total("A"));
export const U1_TOTAL_B = s(total("B"));

// ---------- planos ----------
const QUENTE = "sepia(0.18) saturate(1.08) brightness(0.9) contrast(1.05)"; // aquece o insert real (luz de dia) pra casar com a noite
const IA = "contrast(1.03) saturate(0.97)";
const Clip: React.FC<{ src: string; from: number; esc?: number; ox?: number; oy?: number; vel?: number; real?: boolean; blur?: number; seed?: number; push?: number }> = ({ src, from, esc = 1, ox = 540, oy = 960, vel = 1, real, blur = 0, seed = 0, push = 0 }) => {
  const f = useCurrentFrame() + seed * 41;
  const fr = useCurrentFrame();
  // balanço de câmera na mão (só nos inserts reais; a IA já vem tremida)
  const dx = real ? 4 * Math.sin(f / 9) + 2.5 * Math.sin(f / 4.1 + 1) : 0;
  const dy = real ? 3.5 * Math.sin(f / 11 + 2) + 2 * Math.sin(f / 5.3) : 0;
  const e = esc * (1 + push * (fr / U1_FPS));
  return (
    <OffthreadVideo src={staticFile(src)} startFrom={s(from)} playbackRate={vel} muted
      style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover", transform: `translate(${dx}px, ${dy}px) scale(${e})`, transformOrigin: `${ox}px ${oy}px`, filter: `${real ? QUENTE : IA}${blur ? ` blur(${blur}px)` : ""}` }} />
  );
};
const MESA = "ads/mesa.mp4", TELA = "ads/tela.mp4";
const AB = "ugc/v_abrindo.mp4", CEL = "ugc/v_celular.mp4", COM = "ugc/v_comemora.mp4", FIC = "ugc/v_ficha.mp4", MAO = "ugc/v_maocabeca.mp4", BT = "ugc/v_bruno.mp4";

// cenas do corpo em tempo-da-voz (viv_corpo.mp3)
const CORPO_CENAS: [number, number, React.ReactNode][] = [
  [4.0, 6.95, <Clip src={MESA} from={0.2} esc={1.3} ox={450} oy={700} real push={0.03} />],
  [6.95, 9.38, <Clip src={MESA} from={7.0} vel={0.5} esc={2.1} ox={600} oy={250} real />],
  [9.38, 10.8, <Clip src={AB} from={2.6} esc={1.22} ox={540} oy={1090} />],
  [10.8, 12.4, <Clip src={FIC} from={0.3} />],
  [12.4, 15.27, <Clip src={MESA} from={2.2} vel={0.9} esc={1.35} ox={300} oy={1000} real blur={2.2} />],
  [15.27, 16.5, <Clip src={MESA} from={0.0} vel={0.7} esc={1.8} ox={1000} oy={120} real />],
  [16.5, 17.9, <Clip src={BT} from={1.5} esc={1.25} ox={540} oy={380} />],
  [17.9, 18.88, <Clip src={CEL} from={1.6} esc={1.22} ox={540} oy={1090} />],
  [18.88, 19.9, <Clip src={TELA} from={5.2} esc={1.5} ox={420} oy={1250} real blur={2.5} />],
  [19.9, 21.1, <Clip src={COM} from={0.6} esc={1.22} ox={540} oy={1090} />],
  [21.1, 23.6, <Clip src={MESA} from={3.0} vel={0.6} esc={1.15} ox={540} oy={900} real blur={3} />],
  [23.6, FIM_VOZ + 1.9, <Clip src={MAO} from={1.9} vel={0.8} blur={4} />],
];
// ganchos em tempo-do-vídeo
const GANCHO_A: [number, number, React.ReactNode][] = [
  [0, 1.5, <Clip src={AB} from={0} esc={1.22} ox={540} oy={1090} />],
  [1.5, 3.6, <Clip src={MESA} from={0.0} esc={1.2} ox={250} oy={700} real push={0.04} />],
  [3.6, 6.15, <Clip src={MAO} from={0} />],
];
const GANCHO_B: [number, number, React.ReactNode][] = [
  [0, 2.75, <Clip src={MESA} from={0.0} esc={1.55} ox={260} oy={820} real push={0.07} />],
  [2.75, 4.05, <Clip src={CEL} from={0.4} esc={1.22} ox={540} oy={1090} />],
];

// ---------- textos ----------
const chips: [number, number, string, number][] = [ // [início voz, fim voz, texto, y]
  [7.83, 9.38, "poltrona 12", 300],
  [12.46, 15.27, "boletim", 260], [13.38, 15.27, "laudo", 350], [13.9, 15.27, "telemetria do ônibus", 440],
  [15.47, 17.0, "6 suspeitos", 300],
];
const Chip: React.FC<{ t: number; de: number; txt: string; y: number }> = ({ t, de, txt, y }) => {
  const k = interpolate(t, [de, de + 0.14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(2)) });
  return <div style={{ position: "absolute", left: 60, top: y, transform: `scale(${0.6 + 0.4 * k})`, transformOrigin: "left center", opacity: k }}>
    <span style={{ background: "#fff", color: "#111", fontFamily: SANS, fontWeight: 800, fontSize: 52, padding: "8px 22px", borderRadius: 14, boxShadow: "0 6px 20px rgba(0,0,0,0.35)" }}>{txt}</span>
  </div>;
};
const Confirmado: React.FC<{ t: number }> = ({ t }) => {
  const k = interpolate(t, [19.05, 19.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (t < 19.05 || t >= 20.6) return null;
  return <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", opacity: k }}>
    <div style={{ transform: `rotate(-6deg) scale(${1.6 - 0.6 * k})`, border: "8px solid #1f9d55", color: "#1f9d55", background: "rgba(255,255,255,0.88)", fontFamily: SANS, fontWeight: 900, fontSize: 84, letterSpacing: "0.06em", padding: "10px 34px", borderRadius: 12 }}>CONFIRMADO ✓</div>
  </div>;
};
const Cartao: React.FC<{ t: number }> = ({ t }) => {
  if (t < 21.1) return null;
  const k = interpolate(t, [21.1, 21.35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const k2 = interpolate(t, [24.86, 25.1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tem = (a: number) => (t >= a ? 1 : 0);
  return <div style={{ position: "absolute", left: 60, width: 820, top: 640, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: k }}>
    <div style={{ background: "#fff", color: "#111", fontFamily: SANS, fontWeight: 800, fontSize: 60, padding: "16px 30px", borderRadius: 18, textAlign: "center", lineHeight: 1.15, boxShadow: "0 10px 30px rgba(0,0,0,0.4)" }}>
      3 casos · R$ 24,99<br /><span style={{ fontSize: 46, color: C.lacre, opacity: tem(22.25) }}>acesso na hora</span>
    </div>
    <div style={{ opacity: k2, fontFamily: SANS, fontWeight: 700, fontSize: 46, color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,0.8)" }}>o link tá aqui embaixo ↓</div>
  </div>;
};
const Selos: React.FC = () => (
  <div style={{ position: "absolute", left: 48, top: 150, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10 }}>
    <span style={{ position: "relative", display: "inline-block", fontFamily: SERIF, fontWeight: 900, fontSize: 38, letterSpacing: "0.14em", color: C.osso, padding: "0 8px", lineHeight: 1, textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}>
      <span style={{ position: "absolute", left: -3, right: -3, top: "42%", bottom: "4%", background: C.lacre, transform: "skewX(-12deg) rotate(-1.5deg)", borderRadius: 3 }} />
      <span style={{ position: "relative" }}>ÁLIBI</span>
    </span>
    <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 24, color: "#fff", background: "rgba(0,0,0,0.55)", padding: "3px 10px", borderRadius: 8 }}>caso fictício</span>
  </div>
);
// legenda: blocos de até 3 palavras, quebra na pontuação; minúscula; altura fixa (~58%), longe da coluna direita
const blocosDe = (W: [string, number][], fim: number) => {
  const out: { a: number; b: number; txt: string[] }[] = [];
  let cur: string[] = [], a = 0;
  W.forEach(([w, t], i) => {
    if (!cur.length) a = t;
    cur.push(w);
    const fimB = /[.,?…]\*?$/.test(w) || cur.length === 3 || i === W.length - 1 || W[i + 1][1] - t > 0.6;
    if (fimB) { out.push({ a, b: W[i + 1]?.[1] ?? fim, txt: cur }); cur = []; }
  });
  return out;
};
// lista de blocos em tempo-do-vídeo para cada versão
const legendas = (h: "A" | "B") => {
  const off = inicioCorpo(h) - CORPO;
  const corpo = blocosDe(WC.filter(([, t]) => t >= CORPO), FIM_VOZ).map((x) => ({ ...x, a: x.a + off, b: x.b + off }));
  const gancho = h === "A" ? blocosDe(WG, FIM_GANCHO_A) : blocosDe(WC.filter(([, t]) => t < CORPO), CORPO).map((x) => ({ ...x, a: x.a + 0.05, b: x.b + 0.05 }));
  return [...gancho, ...corpo];
};
const LEG = { A: legendas("A"), B: legendas("B") };
const Legenda: React.FC<{ t: number; h: "A" | "B" }> = ({ t, h }) => {
  const lista = LEG[h];
  const i = lista.findIndex((x, k) => t >= x.a - 0.05 && t < (lista[k + 1] ? lista[k + 1].a - 0.05 : x.b + 0.3));
  if (i < 0) return null;
  return <div style={{ position: "absolute", left: 60, width: 820, top: 1110, textAlign: "center" }}>
    <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 66, lineHeight: 1.15, color: "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 4px 14px rgba(0,0,0,0.6)" }}>
      {lista[i].txt.map((w, k) => { const kw = w.startsWith("*"); return <span key={k} style={{ color: kw ? "#FFD43B" : "#fff" }}>{(k ? " " : "") + w.replace(/\*/g, "").toLowerCase()}</span>; })}
    </span>
  </div>;
};

export const UgcC1: React.FC<Versao> = ({ hook }) => {
  const f = useCurrentFrame();
  const t = f / U1_FPS;
  const off = inicioCorpo(hook) - CORPO; // tempo-da-voz do corpo -> vídeo
  const tv = t - off; // tempo-da-voz equivalente no corpo
  const G = hook === "A" ? GANCHO_A : GANCHO_B;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {G.map(([a, b, el], i) => <Sequence key={"g" + i} from={s(a)} durationInFrames={s(b) - s(a)}><AbsoluteFill style={{ overflow: "hidden" }}>{el}</AbsoluteFill></Sequence>)}
      {CORPO_CENAS.map(([a, b, el], i) => <Sequence key={"c" + i} from={s(a + off)} durationInFrames={s(b + off) - s(a + off)}><AbsoluteFill style={{ overflow: "hidden" }}>{el}</AbsoluteFill></Sequence>)}
      {t >= inicioCorpo(hook) && chips.filter(([a, b]) => tv >= a && tv < b).map(([a, , txt, y]) => <Chip key={txt} t={tv} de={a} txt={txt} y={y} />)}
      {t >= inicioCorpo(hook) && <><Confirmado t={tv} /><Cartao t={tv} /></>}
      <Selos />
      <Legenda t={t} h={hook} />
      {hook === "A" ? <>
        <Audio src={staticFile("ugc/viv_gancho.mp3")} />
        <Sequence from={s(inicioCorpo("A"))}><Audio src={staticFile("ugc/viv_corpo.mp3")} startFrom={s(CORPO)} /></Sequence>
      </> : <Sequence from={s(0.05)}><Audio src={staticFile("ugc/viv_corpo.mp3")} /></Sequence>}
      <Audio src={staticFile("ugc/amb_sala.mp3")} volume={0.22} loop />
    </AbsoluteFill>
  );
};
