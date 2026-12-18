import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SANS } from "../kit";

// ÁLIBI · CASO DANIELLA PEREZ — formato notícia SEM narração: entrevista de Raul Gazolla (viúvo) ao The Noite (SBT, 2022).
// Fala COMPLETA (pedido do usuário). Paula foi condenada pelo júri em 05/1997 e saiu em condicional em 1999; usa o nome de casada (noticiado pela imprensa).
// Fatos: Guilherme de Pádua e Paula Thomaz foram CONDENADOS por homicídio qualificado. Guilherme dizia que foi ela; ela nega.
const FPS = 30;
const s = (x: number) => Math.round(x * FPS);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ENT = 83.8;
export const TOTAL_GZ = s(104);

const H1 = "🚨 Viúvo de Daniella Perez revela o novo nome de Paula Thomaz, condenada pela morte da atriz";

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
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.15, color: "#000", textAlign: "center", textTransform: "uppercase" }}>{txt}</div>
    </div>
  </div>
);

const AREA: React.CSSProperties = { position: "absolute", left: 0, top: 600, width: 1080, height: 900, overflow: "hidden", background: "#111" };
const BOXT = 630, BOXH = 510, BOXW = 900;
const AR: Record<string, number> = { "dp-raul": 1080 / 522, "dp-casal": 666 / 660, "dp30/f150": 16 / 9, "dp30/f157": 16 / 9, "dp30/f161": 16 / 9 };

const Midia: React.FC<{ src: string; d: number; video?: { de: number; som?: boolean }; tag?: string }> = ({ src, d, video, tag }) => {
  const f = useCurrentFrame();
  const k = Math.min(1, f / (d * FPS));
  const ar = AR[src];
  let w = BOXW, h = w / ar;
  if (h > BOXH) { h = BOXH; w = h * ar; }
  const el = (st: React.CSSProperties, som = false) => video
    ? <OffthreadVideo src={staticFile(`vid/${src}.mp4`)} startFrom={Math.round(video.de * FPS)} muted={!(som && video.som)} style={st} />
    : <Img src={staticFile(`img/${src}.jpg`)} style={st} />;
  const top = BOXT - 600 + (BOXH - h) / 2;
  return <div style={AREA}>
    {el({ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(30px) brightness(0.45)", transform: "scale(1.25)" })}
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: h, outline: "3px solid #fff", boxShadow: "0 24px 60px rgba(0,0,0,0.8)", overflow: "hidden" }}>
      <div style={{ width: "100%", height: "100%", transform: `scale(${video ? 1 : 1.0 + 0.06 * k})` }}>{el({ width: "100%", height: "100%", objectFit: "contain", display: "block" }, true)}</div>
    </div>
    {tag && <div style={{ position: "absolute", left: (1080 - w) / 2, top: top - 26, background: "#d71920", color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 26, padding: "6px 14px", letterSpacing: "0.04em" }}>{tag}</div>}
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

const FALAS: [number, string][] = [
  [0.6, "“Como ele é um psicopata que gosta de aparecer, todo mundo sabe onde ele está…”"],
  [6.35, "“…mas ela não.”"],
  [8.6, "“Ela casou novamente. E se você ver o documentário…”"],
  [13.1, "“…você vai ver o demônio no julgamento, disfarçada de anjinho.”"],
  [20.3, "“Com aquela voz: ‘eu não, eu gosto de passear no shopping’.”"],
  [24.6, "“Como todo psicopata: ‘não fiz nada, não estava lá’.”"],
  [28.55, "“Então eu vou deixar claro pra algumas pessoas que acham que estão convivendo…”"],
  [33.3, "“…com a moça chamada Paula Nogueira Peixoto.”"],
  [36.2, "“Porque ela trocou o nome. Era Paula Thomaz, agora é Paula Nogueira Peixoto.”"],
  [41.0, "“Casou com um rapaz, teve dois filhos com ele, uma menina e um menino…”"],
  [47.9, "“…que acha que ela é inocente, que ela não tem culpa de nada.”"],
  [51.95, "“Então, só pra vocês saberem: essa moça que vocês acham que é inocente…”"],
  [58.0, "“…é o demônio.”"],
  [60.0, "“E, meu parceiro, vou te dizer uma coisa: você que casou com ela…”"],
  [64.4, "“…não dorme errado não, porque tu não vai acordar.”"],
  [68.9, "“Entendeu? É isso. É simples assim.”"],
  [74.8, "“Infelizmente a gente tem que conviver com a fragilidade das nossas leis…”"],
  [79.75, "“…com esses vermes, esses assassinos, soltos por aí.”"],
];
const Falas: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let i = -1; FALAS.forEach(([r], j) => { if (t >= r) i = j; });
  if (i < 0) return null;
  const [r, txt] = FALAS[i];
  const k = interpolate(t, [r, r + 0.2], [0, 1], cl);
  return <div style={{ position: "absolute", left: 110, right: 110, top: 1160 }}>
    <div style={{ display: "inline-block", background: "#d71920", color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 26, padding: "6px 14px", letterSpacing: "0.06em" }}>RAUL GAZOLLA, VIÚVO DE DANIELLA</div>
    <div style={{ marginTop: 8, background: "rgba(0,0,0,0.85)", padding: "14px 22px", fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.2, color: "#fff", opacity: k }}>{txt}</div>
  </div>;
};

const SBT = "Reprodução · The Noite (SBT) · entrevista de 2022", FOT = "Fotos: reprodução · arquivo de família / TV";
// imagens por cima da fala (o áudio da entrevista continua)
const VIS: [number, number, string, string | undefined][] = [
  [0, 6.35, "dp-casal", "GUILHERME DE PÁDUA COM DANIELLA, NA NOVELA"],
  [6.35, 74.8, "dp-raul", undefined],
  [74.8, 79.75, "dp30/f150", "DANIELLA PEREZ, 22 ANOS"],
  [79.75, ENT, "dp-raul", undefined],
];
// depois da entrevista: contexto
const FIM: [number, number, string, string, string, string][] = [
  [ENT, 89.3, "dp-casal", "Daniella Perez foi morta em 28/12/1992, no Rio", "Tinha 22 anos e fazia a novela “De Corpo e Alma” com Guilherme", FOT],
  [89.3, 95.3, "dp30/f157", "Os dois foram condenados pelo júri em 1997", "Guilherme dizia que quem atacou foi Paula. Ela sempre negou", FOT],
  [95.3, 100.3, "dp30/f150", "Em 1999, os dois saíram em liberdade condicional", "Guilherme morreu em 2022. Paula se formou em Direito e casou de novo", FOT],
  [100.3, 104.0, "dp30/f161", "Próximo caso no perfil", "Segue o Álibi", FOT],
];

export const Gazolla: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const mus = interpolate(t, [0, 1, ENT - 0.5, ENT + 0.5, 102.5, 104], [0.05, 0.06, 0.06, 0.2, 0.2, 0], cl);
  return <AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("audio/kt-trilha-mix.mp3")} volume={() => mus} />
    <Sequence from={0} durationInFrames={s(ENT)}><Audio src={staticFile("vid/dp-raul.mp4")} /></Sequence>
    {VIS.map(([a, b, src, tag]) => (
      <Sequence key={a} from={s(a)} durationInFrames={s(b) - s(a)}>
        <Midia src={src} d={b - a} video={src === "dp-raul" ? { de: a } : undefined} tag={tag} />
        <Credito t={src === "dp-raul" ? SBT : FOT} />
      </Sequence>
    ))}
    <Sequence from={0} durationInFrames={s(ENT)}><Falas /></Sequence>
    {FIM.map(([a, b, src, i1, i2, cr]) => (
      <Sequence key={a} from={s(a)} durationInFrames={s(b) - s(a)}>
        <Midia src={src} d={b - a} tag={src === "dp-casal" ? "DANIELLA E GUILHERME NA NOVELA" : undefined} /><Info a={i1} b={i2} bEm={0.8} /><Credito t={cr} />
      </Sequence>
    ))}
    <Cab txt={H1} />
  </AbsoluteFill>;
};
