import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { C, SANS, SERIF } from "../kit";

// UGC-IA C1 "Vocês dariam conta?" (Caso 002 Linha 404). Elenco IA (ElevenLabs/Kling) + vídeo real da mesa + tela real do site.
// Voz: Fernando Nowvaro (eleven_flash_v2_5). Duas versões de gancho: A (pergunta) e B (42 embarcaram).
export const U1_FPS = 30;
const s = (x: number) => Math.round(x * U1_FPS);

// palavras da narração (tempo do arquivo c1_voz.mp3, ElevenLabs)
const W: [string, number][] = [
  ["E", 0], ["se", 0.139], ["você", 0.255], ["e", 0.72], ["seus", 0.801], ["amigos", 1.01], ["tivessem", 1.37], ["que", 1.753], ["resolver", 1.858], ["um", 2.264], ["*assassinato*", 2.357], ["hoje", 3.007], ["à", 3.332], ["noite?", 3.46], ["cês", 4.319], ["dariam", 4.574], ["*conta?*", 4.876],
  ["quarenta", 5.816], ["e", 6.211], ["dois", 6.281], ["embarcaram.", 6.757], ["um", 7.744], ["não", 8.127], ["*acordou.*", 8.347],
  ["esse", 9.334], ["é", 9.555], ["o", 9.636], ["caso", 9.682], ["da", 9.961], ["*linha*", 10.089], ["*404.*", 10.402], ["um", 11.981], ["passageiro", 12.144], ["morto", 12.655], ["na", 12.991], ["poltrona", 13.096], ["*doze.*", 13.525],
  ["aqui", 14.21], ["ninguém", 14.477], ["assiste.", 14.756], ["todo", 15.545], ["mundo", 15.824], ["*investiga.*", 16.184],
  ["*boletim,*", 17.38], ["*laudo,*", 18.39], ["*telemetria*", 19.168], ["do", 19.713], ["ônibus…", 19.841], ["e", 20.793], ["*seis*", 20.944], ["suspeitos.", 21.153], ["cada", 22.163], ["um", 22.488], ["com", 22.813], ["um", 23.15], ["*álibi.*", 23.417],
  ["e", 24.531], ["você", 24.891], ["ouve", 25.24], ["o", 25.402], ["*depoimento*", 25.46], ["deles.", 25.901], ["*acertou?*", 26.714], ["libera", 27.945], ["a", 28.421], ["*próxima*", 28.49], ["parte.", 28.862],
  ["são", 29.872], ["*três*", 30.151], ["casos.", 30.499], ["acesso", 31.404], ["na", 31.915], ["*hora,*", 32.02], ["e", 32.589], ["dá", 32.716], ["pra", 32.832], ["*imprimir*", 32.949], ["em", 33.668], ["casa.", 33.866], ["você", 34.504], ["*resolveria?*", 34.783],
];
const FIM_VOZ = 35.6;

type Versao = { hook: "A" | "B" };
// mapeamento tempo-da-voz -> tempo-do-vídeo
const gancho = { A: { de: 0, ate: 5.45, em: 0 }, B: { de: 5.72, ate: 9.05, em: 0.05 } };
const CORPO = 9.25;
const inicioCorpo = (h: "A" | "B") => (h === "A" ? 5.55 : 3.45);
const total = (h: "A" | "B") => inicioCorpo(h) + (FIM_VOZ - CORPO) + 1.9;
export const U1_TOTAL_A = s(total("A"));
export const U1_TOTAL_B = s(total("B"));
const vt = (h: "A" | "B", a: number) => (a < CORPO ? a - gancho[h].de + gancho[h].em : a - CORPO + inicioCorpo(h));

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

// cenas do corpo em tempo-da-voz
const CORPO_CENAS: [number, number, React.ReactNode][] = [
  [9.25, 11.9, <Clip src={MESA} from={0.2} esc={1.3} ox={450} oy={700} real push={0.03} />],
  [11.9, 14.15, <Clip src={MESA} from={7.0} vel={0.5} esc={2.1} ox={600} oy={250} real />],
  [14.15, 15.45, <Clip src={AB} from={2.6} esc={1.22} ox={540} oy={1090} />],
  [15.45, 17.25, <Clip src={FIC} from={0.3} />],
  [17.25, 20.65, <Clip src={MESA} from={2.2} vel={0.9} esc={1.35} ox={300} oy={1000} real blur={2.2} />],
  [20.65, 22.1, <Clip src={MESA} from={0.0} vel={0.7} esc={1.8} ox={1000} oy={120} real />],
  [22.1, 24.4, <Clip src={BT} from={1.5} esc={1.25} ox={540} oy={380} />],
  [24.4, 25.45, <Clip src={TELA} from={0.2} esc={1.7} ox={380} oy={640} real />],
  [25.45, 26.6, <Clip src={CEL} from={1.6} esc={1.22} ox={540} oy={1090} />],
  [26.6, 27.9, <Clip src={TELA} from={5.2} esc={1.5} ox={420} oy={1250} real blur={2.5} />],
  [27.9, 29.85, <Clip src={COM} from={0.6} esc={1.22} ox={540} oy={1090} />],
  [29.85, 32.4, <Clip src={MESA} from={3.0} vel={0.6} esc={1.15} ox={540} oy={900} real blur={3} />],
  [32.4, FIM_VOZ + 1.9, <Clip src={MAO} from={1.9} vel={0.8} blur={4} />],
];
const GANCHO_A: [number, number, React.ReactNode][] = [
  [0, 1.6, <Clip src={AB} from={0} esc={1.22} ox={540} oy={1090} />],
  [1.6, 3.1, <Clip src={MESA} from={0.0} esc={1.2} ox={250} oy={700} real push={0.04} />],
  [3.1, 5.55, <Clip src={MAO} from={0} />],
];
const GANCHO_B: [number, number, React.ReactNode][] = [
  [0, 1.95, <Clip src={MESA} from={0.0} esc={1.55} ox={260} oy={820} real push={0.07} />],
  [1.95, 3.45, <Clip src={CEL} from={0.4} esc={1.22} ox={540} oy={1090} />],
];

// ---------- textos ----------
const chips: [number, number, string, number][] = [ // [início voz, fim voz, texto, y]
  [12.5, 14.15, "poltrona 12", 300],
  [17.38, 20.65, "boletim", 260], [18.39, 20.65, "laudo", 350], [19.17, 20.65, "telemetria do ônibus", 440],
  [20.9, 22.6, "6 suspeitos", 300],
];
const Chip: React.FC<{ t: number; de: number; txt: string; y: number }> = ({ t, de, txt, y }) => {
  const k = interpolate(t, [de, de + 0.14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(2)) });
  return <div style={{ position: "absolute", left: 60, top: y, transform: `scale(${0.6 + 0.4 * k})`, transformOrigin: "left center", opacity: k }}>
    <span style={{ background: "#fff", color: "#111", fontFamily: SANS, fontWeight: 800, fontSize: 52, padding: "8px 22px", borderRadius: 14, boxShadow: "0 6px 20px rgba(0,0,0,0.35)" }}>{txt}</span>
  </div>;
};
const Confirmado: React.FC<{ t: number }> = ({ t }) => {
  const k = interpolate(t, [27.3, 27.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (t < 27.3 || t >= 28.85) return null;
  return <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", opacity: k }}>
    <div style={{ transform: `rotate(-6deg) scale(${1.6 - 0.6 * k})`, border: "8px solid #1f9d55", color: "#1f9d55", background: "rgba(255,255,255,0.88)", fontFamily: SANS, fontWeight: 900, fontSize: 84, letterSpacing: "0.06em", padding: "10px 34px", borderRadius: 12 }}>CONFIRMADO ✓</div>
  </div>;
};
const Onda: React.FC<{ t: number }> = ({ t }) => { // forma de onda sobre a tela real enquanto "toca" o áudio
  if (t < 24.4 || t >= 25.45) return null;
  const f = Math.round(t * U1_FPS);
  return <div style={{ position: "absolute", left: 140, right: 140, top: 820, height: 120, display: "flex", alignItems: "center", gap: 8, justifyContent: "center", background: "rgba(10,10,11,0.72)", borderRadius: 60 }}>
    <span style={{ color: "#fff", fontSize: 54, marginRight: 14 }}>▶</span>
    {Array.from({ length: 22 }, (_, i) => <div key={i} style={{ width: 12, borderRadius: 6, background: "#fff", height: 18 + 62 * Math.abs(Math.sin(f / 3 + i * 1.7) * Math.sin(i * 0.9 + f / 7)) }} />)}
  </div>;
};
const Cartao: React.FC<{ t: number }> = ({ t }) => {
  if (t < 29.85) return null;
  const k = interpolate(t, [29.85, 30.1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const k2 = interpolate(t, [34.4, 34.65], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tem = (a: number) => (t >= a ? 1 : 0);
  return <div style={{ position: "absolute", left: 60, width: 820, top: 640, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: k }}>
    <div style={{ background: "#fff", color: "#111", fontFamily: SANS, fontWeight: 800, fontSize: 60, padding: "16px 30px", borderRadius: 18, textAlign: "center", lineHeight: 1.15, boxShadow: "0 10px 30px rgba(0,0,0,0.4)" }}>
      3 casos · R$ 24,99<br /><span style={{ fontSize: 46, color: C.lacre, opacity: tem(31.4) }}>acesso na hora</span>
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
const blocos = (() => {
  const out: { a: number; txt: string[] }[] = [];
  let cur: string[] = [], a = 0;
  W.forEach(([w, t], i) => {
    if (!cur.length) a = t;
    cur.push(w);
    const fim = /[.,?…]\*?$/.test(w) || cur.length === 3 || i === W.length - 1 || W[i + 1][1] - t > 0.6;
    if (fim) { out.push({ a, txt: cur }); cur = []; }
  });
  return out;
})();
const Legenda: React.FC<{ t: number; h: "A" | "B" }> = ({ t, h }) => {
  const v = (b: { a: number }) => b.a < CORPO ? (b.a >= gancho[h].de && b.a < gancho[h].ate) : true;
  const lista = blocos.filter(v);
  const i = lista.findIndex((b, k) => t >= vt(h, b.a) - 0.05 && t < (lista[k + 1] ? vt(h, lista[k + 1].a) - 0.05 : vt(h, FIM_VOZ)));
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
      {t >= inicioCorpo(hook) && <><Onda t={tv} /><Confirmado t={tv} /><Cartao t={tv} /></>}
      <Selos />
      <Legenda t={t} h={hook} />
      <Sequence from={s(gancho[hook].em)} durationInFrames={s(gancho[hook].ate - gancho[hook].de)}>
        <Audio src={staticFile("ugc/c1_voz.mp3")} startFrom={s(gancho[hook].de)} />
      </Sequence>
      <Sequence from={s(inicioCorpo(hook))}>
        <Audio src={staticFile("ugc/c1_voz.mp3")} startFrom={s(CORPO)} />
      </Sequence>
      <Audio src={staticFile("ugc/amb_sala.mp3")} volume={0.22} loop />
    </AbsoluteFill>
  );
};
