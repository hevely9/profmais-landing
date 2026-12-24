import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SANS } from "../kit";

// ÁLIBI · OLINDA (PE) — formato notícia com narração (James) + câmeras de segurança + entrevista do suspeito.
// Câmeras: só a perseguição (corta antes de qualquer disparo). Amaury é sempre "suspeito".
// Fontes: Polícia Civil de PE (via Metrópoles), TV Jornal/SBT, Paraíba Mix.
const FPS = 30;
const s = (x: number) => Math.round(x * FPS);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const V1_FIM = 58.85, ENT = 59.1, ENT_DUR = 16.0, V2 = 75.4, V2_DE = 58.85;
export const TOTAL_OLN = s(84);

const H1 = "🚨 Câmera flagra jovem de 18 anos correndo do irmão armado dentro de padaria em Olinda (PE)";
const H2 = "🕯️ Preso suspeito de matar a própria irmã numa padaria em Olinda diz: “Me apaixonei por ela”";

const Cab: React.FC<{ txt: string }> = ({ txt }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 250, height: 340, background: "#fff", padding: "22px 110px 0", boxSizing: "border-box" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <div style={{ width: 78, height: 78, borderRadius: "50%", overflow: "hidden", flex: "none" }}><Img src={staticFile("img/perfil.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
      <div style={{ lineHeight: 1.1 }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 36, color: "#000" }}>Álibi · Casos Reais</div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 28, color: "#666" }}>@alibi.criminal</div>
      </div>
    </div>
    <div style={{ height: 214, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: "#000", textAlign: "center", textTransform: "uppercase" }}>{txt}</div>
    </div>
  </div>
);

const AREA: React.CSSProperties = { position: "absolute", left: 0, top: 600, width: 1080, height: 900, overflow: "hidden", background: "#111" };
const BOXT = 630, BOXH = 510, BOXW = 900;
const AR: Record<string, number> = { "ol-cctv": 720 / 476, "ol-entrev": 1, "ol-viv": 458 / 800, "ol-amaury": 670 / 490, "ol-mapa": 1280 / 1255 };

// mídia inteira numa moldura (contain) sobre fundo desfocado
const Midia: React.FC<{ src: string; d: number; video?: { de: number; vel?: number; som?: boolean } }> = ({ src, d, video }) => {
  const f = useCurrentFrame();
  const k = Math.min(1, f / (d * FPS));
  const o = 1;
  const ar = AR[src];
  let w = BOXW, h = w / ar;
  if (h > BOXH) { h = BOXH; w = h * ar; }
  const el = (st: React.CSSProperties, som = false) => video
    ? <OffthreadVideo src={staticFile(`vid/${src}.mp4`)} startFrom={Math.round(video.de * FPS)} playbackRate={video.vel ?? 1} muted={!(som && video.som)} style={st} />
    : <Img src={staticFile(`img/${src}.jpg`)} style={st} />;
  return <div style={{ ...AREA, opacity: o }}>
    {el({ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(30px) brightness(0.45)", transform: "scale(1.25)" })}
    <div style={{ position: "absolute", left: (1080 - w) / 2, top: BOXT - 600 + (BOXH - h) / 2, width: w, height: h, outline: "3px solid #fff", boxShadow: "0 24px 60px rgba(0,0,0,0.8)", overflow: "hidden", transform: `scale(${video ? 1 : 0.97 + 0.05 * k})` }}>
      {el({ width: "100%", height: "100%", objectFit: "contain", display: "block" }, true)}
    </div>
  </div>;
};

const Info: React.FC<{ a: string; b?: string; bEm?: number }> = ({ a, b, bEm = 1.0 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [2, 12], [0, 1], cl);
  const kb = interpolate(f, [bEm * FPS, bEm * FPS + 10], [0, 1], cl);
  return <div style={{ position: "absolute", left: 110, right: 110, top: 1160, opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>
    <div style={{ background: "#fff", borderLeft: "10px solid #d71920", padding: "16px 22px", fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.15, color: "#000", textTransform: "uppercase" }}>{a}</div>
    {b && <div style={{ marginTop: 10, background: "rgba(0,0,0,0.82)", padding: "12px 22px", fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.2, color: "#fff", opacity: kb }}>{b}</div>}
  </div>;
};
const Credito: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 110, top: 1470, fontFamily: SANS, fontWeight: 600, fontSize: 20, color: "rgba(255,255,255,0.6)" }}>{t}</div>;

// legenda da entrevista: quem fala + frase (fica até a próxima)
const FALAS: [number, string, string][] = [
  [0.2, "AMAURY", "“Só tenho uma coisa pra falar: se eu soubesse que a vida ia ser assim, eu queria nunca ter nascido.”"],
  [5.6, "REPÓRTER", "Por que você fez isso com ela?"],
  [7.6, "REPÓRTER", "Você abusava da sua irmã?"],
  [9.2, "AMAURY", "“Nunca abusei dela.”"],
  [11.0, "REPÓRTER", "Por que você fez isso com ela? Tem algum motivo?"],
  [14.6, "AMAURY", "“Me apaixonei por ela.”"],
];
const Falas: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  let i = -1; FALAS.forEach(([r], j) => { if (t >= r) i = j; });
  if (i < 0) return null;
  const [r, quem, txt] = FALAS[i];
  const k = interpolate(t, [r, r + 0.2], [0, 1], cl);
  const am = quem === "AMAURY";
  return <div style={{ position: "absolute", left: 110, right: 110, top: 1160, opacity: k }}>
    <div style={{ display: "inline-block", background: am ? "#d71920" : "#fff", color: am ? "#fff" : "#000", fontFamily: SANS, fontWeight: 800, fontSize: 26, padding: "6px 14px", letterSpacing: "0.06em" }}>{am ? "AMAURY, SUSPEITO" : "REPÓRTER"}</div>
    <div style={{ marginTop: 8, background: "rgba(0,0,0,0.85)", padding: "14px 22px", fontFamily: SANS, fontWeight: am ? 800 : 600, fontSize: am ? 42 : 34, lineHeight: 1.2, color: "#fff" }}>{txt}</div>
  </div>;
};

const CAM = "Reprodução · câmeras de segurança", ENTR = "Reprodução · TV Jornal / SBT";
// [início, fim, mídia, vídeo?, info A, info B, crédito]
type Cena = [number, number, string, { de: number; vel?: number } | null, string, string | undefined, string];
const C: Cena[] = [
  [0, 6.46, "ol-cctv", { de: 0.3, vel: 0.65 }, "Ela corre pela própria vida", "Quem vem atrás dela é o irmão", CAM],
  [6.46, 10.8, "ol-cctv", { de: 0.3 }, "Viviane Ferreira, 18 anos", "Padaria em Olinda (PE), sábado (12)", CAM],
  [10.8, 13.34, "ol-cctv", { de: 12.2 }, "Funcionários e clientes correm", undefined, CAM],
  [13.34, 20.06, "ol-cctv", { de: 1.6, vel: 0.4 }, "Logo atrás: o irmão, de 34 anos", "Com uma espingarda calibre 12 na mão", CAM],
  [20.06, 30.96, "ol-cctv", { de: 23.9, vel: 0.5 }, "Do lado de fora, ele aponta a arma", "Segundo relatos à imprensa local, a arma teria falhado", CAM],
  [30.96, 39.9, "ol-cctv", { de: 15.6, vel: 0.5 }, "Ele não para de correr atrás dela", "Ela tenta achar uma porta para se trancar", CAM],
  [39.9, 43.62, "ol-viv", null, "Não deu tempo", "Viviane foi morta dentro da padaria", "Foto: reprodução · redes sociais"],
  [43.62, 46.84, "ol-amaury", null, "Amaury Galdino de Oliveira, 34 anos", "Suspeito, ficou três dias foragido", ENTR],
  [46.84, 51.64, "ol-mapa", null, "Preso na terça-feira (15)", "Numa mata em Paulista, região metropolitana do Recife", "Mapa: Wikimedia Commons"],
  [51.64, 55.4, "ol-amaury", null, "Na saída, os repórteres perguntaram", "Por que ele fez aquilo com a própria irmã?", ENTR],
  [55.4, ENT, "ol-entrev", { de: 4.0 }, "A resposta dele:", undefined, ENTR],
];

export const OlindaNoticia: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const mus = interpolate(t, [0, 1, ENT - 0.4, ENT, ENT + ENT_DUR, V2, 82.5, 84], [0.14, 0.2, 0.2, 0, 0, 0.18, 0.18, 0], cl);
  return <AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("audio/kt-trilha-mix.mp3")} volume={() => mus} />
    <Sequence from={0} durationInFrames={s(V1_FIM)}><Audio src={staticFile("audio/oln-voz.mp3")} /></Sequence>
    <Sequence from={s(V2)}><Audio src={staticFile("audio/oln-voz.mp3")} startFrom={s(V2_DE)} /></Sequence>

    {C.map(([a, b, src, vid, i1, i2, cr]) => (
      <Sequence key={a} from={s(a)} durationInFrames={s(b) - s(a)}>
        <Midia src={src} d={b - a} video={vid ?? undefined} /><Info a={i1} b={i2} /><Credito t={cr} />
      </Sequence>
    ))}
    <Sequence from={s(ENT)} durationInFrames={s(ENT_DUR)}>
      <Midia src="ol-entrev" d={ENT_DUR} video={{ de: 0, som: true }} /><Falas /><Credito t={ENTR} />
    </Sequence>
    <Sequence from={s(ENT + ENT_DUR)} durationInFrames={s(79.3 - ENT - ENT_DUR)}>
      <Midia src="ol-viv" d={79.3 - ENT - ENT_DUR} /><Info a="Polícia Civil investiga como feminicídio" b="Viviane Ferreira, 18 anos" /><Credito t="Foto: reprodução · redes sociais" />
    </Sequence>
    <Sequence from={s(79.3)} durationInFrames={s(84 - 79.3)}>
      <Midia src="ol-cctv" d={84 - 79.3} video={{ de: 0.3, vel: 0.8 }} /><Info a="Próximo caso no perfil" b="Segue o Álibi" bEm={0.5} /><Credito t={CAM} />
    </Sequence>

    <Sequence from={0} durationInFrames={s(51.64)}><Cab txt={H1} /></Sequence>
    <Sequence from={s(51.64)}><Cab txt={H2} /></Sequence>
  </AbsoluteFill>;
};
