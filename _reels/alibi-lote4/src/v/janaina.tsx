import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, COURIER, MONT, SANS, SERIF, clamp } from "../kit";

// ÁLIBI — homenagem a Janaína de Argolo de Jesus (Valença/BA, nov–dez 2026). SEM ÁUDIO: o usuário escolhe a música.
// Formato do corte da Daniella Perez: marca + título por parte da história + quadro 1080×800 + texto embaixo.
// Abre com a câmera de segurança (ela entrando no carro) → corte seco com clarão → vida dela (vídeo e fotos do perfil dela)
// → o que aconteceu (manchetes reais) → investigação (só o que a polícia informou) → memória + chamada do perfil.
// Nada gráfico: sem corpo, perícia ou local do crime.
export const JANAINA_TOTAL = Math.round(76.5 * 30);
const BAND_TOP = 590, BAND_H = 800;
const useS = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };
const XF = 0.5; // fusão entre planos

type Plano =
  | { de: number; ate: number; k: "cctv" }
  | { de: number; ate: number; k: "tk"; from: number; pos?: string }
  | { de: number; ate: number; k: "img"; src: string; pos?: string; dir?: 0 | 1; cinza?: boolean; contain?: boolean }
  | { de: number; ate: number; k: "jornal"; veiculo: string; data: string; titulo: string; fundo: string };

const PLANOS: Plano[] = [
  { de: 0, ate: 6.45, k: "cctv" },
  { de: 6.45, ate: 10.5, k: "img", src: "f3", pos: "50% 16%", dir: 0 },
  { de: 10.5, ate: 14.5, k: "tk", from: 2, pos: "50% 26%" },
  { de: 14.5, ate: 18.5, k: "img", src: "f1", pos: "50% 17%", dir: 1 },
  { de: 18.5, ate: 22.5, k: "tk", from: 32, pos: "50% 30%" },
  { de: 22.5, ate: 26.5, k: "img", src: "f2", pos: "50% 30%", dir: 0 },
  { de: 26.5, ate: 30.5, k: "tk", from: 66, pos: "50% 52%" },
  { de: 30.5, ate: 34.5, k: "img", src: "bg", contain: true, dir: 1 },
  { de: 34.5, ate: 39, k: "img", src: "cctv-fim", pos: "50% 50%", dir: 0, cinza: true },
  { de: 39, ate: 43.5, k: "jornal", veiculo: "METRÓPOLES", data: "DEZ/2026", titulo: "Polícia investiga participação de amiga em emboscada contra terapeuta morta", fundo: "f3" },
  { de: 43.5, ate: 48, k: "tk", from: 40, pos: "50% 30%" },
  { de: 48, ate: 52, k: "img", src: "f1", pos: "50% 22%", dir: 0, cinza: true },
  { de: 52, ate: 56.5, k: "jornal", veiculo: "METRÓPOLES", data: "DEZ/2026", titulo: "Moradora do DF teria recebido R$ 50 mil para armar emboscada contra terapeuta", fundo: "f1" },
  { de: 56.5, ate: 61, k: "jornal", veiculo: "ARATU ON", data: "DEZ/2026", titulo: "Suspeita de atrair terapeuta Janaína para emboscada se apresenta à polícia na Bahia", fundo: "f2" },
  { de: 61, ate: 65, k: "tk", from: 56, pos: "50% 30%" },
  { de: 65, ate: 69.5, k: "tk", from: 72, pos: "50% 52%" },
  { de: 69.5, ate: 73, k: "img", src: "f2", pos: "50% 26%", dir: 1 },
  { de: 73, ate: 76.5, k: "img", src: "f3", pos: "50% 14%", dir: 0 },
];

const Jornal: React.FC<{ veiculo: string; data: string; titulo: string; t: number; de: number }> = ({ veiculo, data, titulo, t, de }) => {
  const k = interpolate(t, [de + 0.15, de + 0.75], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <div style={{ position: "absolute", left: 70, right: 70, top: 150, transform: `translateY(${(1 - k) * 60}px) rotate(${-1.5 + k * 0.5}deg)`, opacity: k, background: "#F2EDE1", padding: "30px 38px 38px", boxShadow: "0 30px 70px rgba(0,0,0,0.75)" }}>
    <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "3px solid #1A1714", paddingBottom: 12, fontFamily: COURIER, fontWeight: 700, fontSize: 30, color: "#1A1714", letterSpacing: "0.08em" }}><span>{veiculo}</span><span>{data}</span></div>
    <div style={{ marginTop: 22, fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 56, lineHeight: 1.14, color: "#141210" }}>{titulo}</div>
  </div>;
};

const Quadro: React.FC = () => {
  const t = useS();
  return <>{PLANOS.map((p, i) => {
    if (t < p.de - XF || t > p.ate + XF) return null;
    const corteSeco = i === 1; // depois da câmera: clarão, sem fusão
    const ini = i === 0 ? -1 : corteSeco ? p.de - 0.01 : p.de - XF;
    const fimA = i === 0 ? p.ate : p.ate + XF;
    const op = interpolate(t, [ini, p.de, p.ate - 0.001, fimA], [0, 1, 1, i === PLANOS.length - 1 ? 1 : 0], clamp);
    const prog = interpolate(t, [p.de - XF, p.ate + XF], [0, 1], clamp);
    let el: React.ReactNode = null;
    if (p.k === "cctv") {
      el = <OffthreadVideo src={staticFile("v/jan-cctv.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 55%", filter: "contrast(1.05)" }} />;
    } else if (p.k === "tk") {
      el = <Sequence from={Math.max(0, Math.round((p.de - XF) * 30))} layout="none">
        <OffthreadVideo src={staticFile("v/jan-tk.mp4")} startFrom={Math.round((p.from - (p.de < XF ? 0 : XF)) * 30)} muted style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: p.pos ?? "50% 30%", transform: `scale(${1.02 + prog * 0.05})`, filter: "saturate(0.9) contrast(1.03)" }} />
      </Sequence>;
    } else if (p.k === "img") {
      const z = p.dir ? 1.12 - prog * 0.08 : 1.04 + prog * 0.08;
      const f = `${p.cinza ? "grayscale(0.85) " : "saturate(0.92) "}contrast(1.04)`;
      el = p.contain ? <>
        <Img src={staticFile(`img/jan/${p.src}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(34px) brightness(0.45)", transform: "scale(1.2)" }} />
        <Img src={staticFile(`img/jan/${p.src}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "contain", transform: `scale(${z})`, filter: f }} />
      </> : <Img src={staticFile(`img/jan/${p.src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: p.pos ?? "50% 30%", transform: `scale(${z})`, transformOrigin: p.pos ?? "50% 30%", filter: f }} />;
    } else {
      el = <>
        <Img src={staticFile(`img/jan/${p.fundo}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%", filter: "blur(14px) brightness(0.4) grayscale(0.7)", transform: `scale(${1.1 + prog * 0.05})` }} />
        <Jornal veiculo={p.veiculo} data={p.data} titulo={p.titulo} t={t} de={p.de} />
      </>;
    }
    return <div key={i} style={{ position: "absolute", inset: 0, opacity: op, overflow: "hidden" }}>{el}</div>;
  })}</>;
};

// etiqueta da câmera (REC piscando + hora) só na abertura
const Rec: React.FC = () => {
  const t = useS();
  if (t > 6.45) return null;
  return <div style={{ position: "absolute", left: 24, top: 20, display: "flex", alignItems: "center", gap: 10, background: "rgba(10,10,11,0.6)", padding: "6px 14px" }}>
    <div style={{ width: 16, height: 16, borderRadius: 8, background: "#E0353F", opacity: Math.floor(t * 2) % 2 ? 0.25 : 1 }} />
    <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 26, color: "#fff", letterSpacing: "0.08em" }}>CÂMERA DE SEGURANÇA · 27/11</div>
  </div>;
};

// título da parte da história
const TITULOS: [number, number, string, string][] = [
  [0, 6.45, "O ÚLTIMO REGISTRO", "VALENÇA (BA) · 27 DE NOVEMBRO"],
  [6.45, 34.5, "QUEM ERA JANAÍNA", "TERAPEUTA OCUPACIONAL"],
  [34.5, 52, "O QUE ACONTECEU", "27 DE NOVEMBRO A 1º DE DEZEMBRO"],
  [52, 65, "A INVESTIGAÇÃO", "O QUE A POLÍCIA INFORMOU ATÉ AGORA"],
  [65, 76.5, "JANAÍNA", "A MEMÓRIA DE JANAÍNA"],
];
const Titulos: React.FC = () => {
  const t = useS();
  return <>{TITULOS.map(([de, ate, l1, l2], i) => {
    if (t < de - 0.4 || t > ate + 0.4) return null;
    const op = interpolate(t, [de - (i ? 0.25 : 0), de + (i ? 0.25 : 0.4), ate - 0.25, ate + 0.25], [0, 1, 1, i === TITULOS.length - 1 ? 1 : 0], clamp);
    const y = interpolate(t, [de - 0.25, de + 0.35], [18, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
    return <div key={i} style={{ position: "absolute", left: 60, right: 60, top: 440, opacity: op, transform: `translateY(${y}px)` }}>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: C.osso, textShadow: "0 4px 18px rgba(0,0,0,0.9)" }}>{l1}</div>
      <div style={{ display: "inline-block", marginTop: 10, background: C.lacre, padding: "2px 14px", fontFamily: MONT, fontWeight: 800, fontSize: 38, color: C.osso }}>{l2}</div>
    </div>;
  })}</>;
};

// frases curtas embaixo do quadro (sem narração); [de, ate, texto, palavra em destaque]
const FRASES: [number, number, string, string?][] = [
  [0.3, 3.1, "Essa é a última imagem de Janaína.", "Janaína"],
  [3.2, 6.3, "Ela entrou no banco de trás de um carro branco.", "carro branco"],
  [6.7, 10.2, "E nunca mais voltou pra casa.", "nunca mais"],
  [10.7, 14.2, "Janaína de Argolo de Jesus.", "Janaína"],
  [14.7, 18.2, "Terapeuta ocupacional.", ""],
  [18.7, 22.2, "O trabalho dela era cuidar de outras pessoas.", "cuidar"],
  [22.7, 26.2, "Ela tinha uma vida inteira pela frente.", "vida inteira"],
  [30.8, 34.2, "Valença, Bahia. Ali ela foi vista pela última vez.", "última vez"],
  [34.8, 38.7, "Uma mulher que ela mal conhecia ofereceu a carona.", "carona"],
  [39.3, 43.2, "Dias depois, Janaína foi encontrada sem vida.", "sem vida"],
  [43.8, 47.7, "A polícia investiga o caso como feminicídio.", "feminicídio"],
  [48.3, 51.8, "Ela tinha se separado do ex‑companheiro dois meses antes.", "ex‑companheiro"],
  [52.3, 56.2, "O ex‑companheiro foi preso.", "preso"],
  [56.8, 60.7, "A suspeita é que a carona foi uma emboscada paga.", "emboscada"],
  [61.3, 64.8, "Ninguém foi julgado até agora.", "julgado"],
];
const Frases: React.FC = () => {
  const t = useS();
  const f = FRASES.find(([de, ate]) => t >= de - 0.3 && t <= ate + 0.3);
  if (!f) return null;
  const [de, ate, txt, chave] = f;
  const k = interpolate(t, [de - 0.3, de + 0.15, ate - 0.1, ate + 0.3], [0, 1, 1, 0], clamp);
  const partes = chave ? txt.split(chave) : [txt];
  return <div style={{ position: "absolute", left: 70, right: 70, top: BAND_TOP + BAND_H + 44, textAlign: "center", opacity: k, transform: `translateY(${(1 - k) * 10}px)`, fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.2, color: "#fff", textShadow: "0 3px 14px rgba(0,0,0,0.95)" }}>
    {partes[0]}{chave ? <span style={{ color: "#FF4D57" }}>{chave}</span> : null}{partes[1] ?? ""}
  </div>;
};

const Final: React.FC = () => {
  const t = useS();
  const ent = (de: number, ate: number) => interpolate(t, [de, de + 0.5, ate - 0.4, ate], [0, 1, 1, ate >= 76.5 ? 1 : 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const a = ent(65.3, 69.4), b = ent(69.7, 72.9), c = ent(73.1, 76.5);
  const box: React.CSSProperties = { position: "absolute", left: 60, right: 60, top: BAND_TOP + BAND_H + 36, textAlign: "center" };
  return <>
    {a > 0 && <div style={{ ...box, opacity: a, transform: `translateY(${(1 - a) * 16}px)` }}>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 58, color: C.osso, textShadow: "0 4px 18px #000" }}>JANAÍNA DE ARGOLO DE JESUS</div>
      <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 38, color: C.fita, marginTop: 8, letterSpacing: "0.1em" }}>TERAPEUTA OCUPACIONAL</div>
    </div>}
    {b > 0 && <div style={{ ...box, opacity: b }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.25, color: "#fff", textShadow: "0 3px 14px #000" }}>Que a <span style={{ color: "#FF4D57" }}>justiça</span> seja feita.</div>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.3, color: "rgba(255,255,255,0.85)", marginTop: 12, textShadow: "0 3px 14px #000" }}>O caso segue com a Polícia Civil da Bahia.</div>
    </div>}
    {c > 0 && <div style={{ ...box, opacity: c }}>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 50, lineHeight: 1.2, color: C.osso, textShadow: "0 4px 18px #000" }}>Próximo caso no perfil.</div>
      <div style={{ display: "inline-block", marginTop: 14, background: C.lacre, padding: "6px 22px", fontFamily: MONT, fontWeight: 800, fontSize: 50, color: "#fff" }}>Segue o Álibi.</div>
    </div>}
  </>;
};

// clarão no corte seco depois da câmera
const Clarao: React.FC = () => {
  const t = useS();
  const k = interpolate(t, [6.38, 6.45, 6.9], [0, 0.9, 0], clamp);
  return k > 0 ? <AbsoluteFill style={{ background: "#fff", opacity: k }} /> : null;
};

export const Janaina: React.FC = () => {
  const t = useS();
  const tit = interpolate(t, [0, 0.4], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const vinheta = "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)";
  return <AbsoluteFill style={{ background: "#0A0A0B", overflow: "hidden" }}>
    <AbsoluteFill style={{ filter: "blur(44px) brightness(0.28) saturate(0.7)", transform: "scale(1.25)" }}><Quadro /></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,10,11,0.6) 0%, rgba(10,10,11,0.1) 30%, rgba(10,10,11,0.1) 70%, rgba(10,10,11,0.65) 100%)" }} />
    <div style={{ position: "absolute", left: 0, top: BAND_TOP, width: 1080, height: BAND_H, overflow: "hidden", borderTop: "3px solid rgba(236,231,220,0.85)", borderBottom: "3px solid rgba(236,231,220,0.85)", boxShadow: "0 30px 80px rgba(0,0,0,0.8)", background: "#000" }}>
      <Quadro />
      <AbsoluteFill style={{ background: vinheta }} />
      <Rec />
    </div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 370, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: tit }}>
      <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 40, letterSpacing: "0.14em", color: C.osso }}>ÁLIBI</div>
      <div style={{ padding: "5px 14px", background: C.lacre, fontFamily: MONT, fontWeight: 800, fontSize: 26, color: C.osso, letterSpacing: "0.06em" }}>CASO REAL</div>
    </div>
    <Titulos />
    <Frases />
    <Final />
    <Clarao />
    <div style={{ position: "absolute", left: 60, right: 60, top: 1700, fontFamily: SANS, fontWeight: 600, fontSize: 19, color: "rgba(236,231,220,0.6)" }}>Reprodução · câmera de segurança · redes sociais de Janaína · Record TV Bahia · Metrópoles · Aratu On</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 1735, fontFamily: COURIER, fontWeight: 700, fontSize: 24, color: "rgba(236,231,220,0.55)", letterSpacing: "0.08em" }}>toda história tem um álibi.</div>
  </AbsoluteFill>;
};
