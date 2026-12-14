import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile } from "remotion";
import palavras from "../../public/palavras-eloa.json";
import { C, COURIER, Carimbo, Contador, ELITE, Faixa, MONT, Plano, Reel, Rotulo, SANS, SERIF, SOMBRA, Titulo, TituloVivo, clamp, lin, mkCtx, q, useT } from "../kit";

// ÁLIBI · CASO ELOÁ (Santo André, out/2008) — formato "Áudio real": narração (James) + 8 s do áudio da ligação
// ao vivo da TV com o sequestrador (RedeTV!, 2008). Foco nela e nos erros da operação; nada gráfico.
// Montagem da voz: /tmp/.../build/monta.py (parte 1 → áudio real → parte 2). Tempos abaixo = tempo bruto da faixa "eloa".
// Imagens: TV Justiça (julgamento 2012, CC BY 3.0 via Wikimedia Commons), cobertura de TV de 2008 e arquivo da família
// (reproduções), miniatura do trailer da Netflix "Caso Eloá: Refém ao Vivo" (2025).
// Fatos: Wikipedia (Caso Eloá), CNN Brasil, Diário do Nordeste (promotor), O Liberal, Exame, O Povo (2026).
type Ws = { words: { text: string; start: number; end: number }[] };
const LIND = 42.28, REAL1 = 48.33; // trecho real do Lindemberg (a voz da apresentadora abre o vídeo, 0–2,3 s)

export const ctxEl = mkCtx({
  caso: "Nº 052", audio: "eloa", words: (palavras as Ws).words, lead: 0.15, fimVozRaw: 89.81, final: "alibi", proximo: "NO PERFIL", cta: ["", ""],
  chave: /^(telefone|polícia|tv|netflix|eloá|lindemberg|armado|nayara|ocupada|rendição|erro|refém|porta|15|98|39|órgãos|vivo)/i,
  semLegenda: [[-1, 2.45], [LIND - 0.1, REAL1 + 0.3]],
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.5 }, { src: "whoosh", r: 2.4, vol: 0.3 }, { src: "whoosh", r: 5.4, vol: 0.3 }, { src: "impacto", r: 5.45, vol: 0.35 }, { src: "whoosh", r: 8.35, vol: 0.3 }, { src: "carimbo", r: 11.77, vol: 0.45 }, { src: "whoosh", r: 12.5, vol: 0.3 }, { src: "carimbo", r: 15.77, vol: 0.4 }, { src: "whoosh", r: 19.57, vol: 0.25 }, { src: "whoosh", r: 24.57, vol: 0.25 }, { src: "carimbo", r: 28.67, vol: 0.45 }, { src: "tique", r: 31.27, vol: 0.4 }, { src: "tique", r: 31.47, vol: 0.4 }, { src: "telefone", r: 37.97, vol: 0.4 }, { src: "impacto", r: 40.82, vol: 0.4 }, { src: "carimbo", r: 52.43, vol: 0.45 }, { src: "carimbo", r: 58.23, vol: 0.45 }, { src: "tique", r: 62.93, vol: 0.35 }, { src: "carimbo", r: 66.43, vol: 0.45 }, { src: "subida", r: 67.83, vol: 0.4 }, { src: "impacto", r: 71.93, vol: 0.6 }, { src: "whoosh", r: 73.53, vol: 0.25 }, { src: "whoosh", r: 81.6, vol: 0.25 }, { src: "carimbo", r: 85.9, vol: 0.45 }
  ],
});

const CR_TVJ = "Reprodução · TV Justiça (2012) · CC BY 3.0";
const CR_TV = "Reprodução · cobertura de TV (2008)";
const CR_LIG = "Reprodução · RedeTV!, “A Tarde é Sua” (2008)";
const CR_FAM = "Reprodução · arquivo da família / imprensa";
const CR_NF = "Reprodução · Netflix, “Caso Eloá: Refém ao Vivo” (2025)";
const Cred: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 34, top: 1262, fontFamily: SANS, fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;

// ── vídeo de arquivo (horizontal) emoldurado sobre fundo desfocado dele mesmo: nítido, sem esticar ──
const Tela: React.FC<{ src: string; r: [number, number]; from?: number; top?: number; h?: number; credito: string; zoom?: [number, number]; pos?: string; pb?: boolean; ar?: number }> =
  ({ src, r, from = 0, top = 420, h = 760, credito, zoom = [1.02, 1.12], pos = "50% 50%", pb = false, ar }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[1]), Easing.linear);
  const w = 1000, hh = ar ? w / ar : h;
  const filtro = pb ? "grayscale(0.9) contrast(1.1)" : "contrast(1.05) saturate(0.9)";
  return <Sequence from={q(o(r[0]))} layout="none">
    <AbsoluteFill><OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(34px) grayscale(0.6) brightness(0.35)", transform: "scale(1.2)" }} /></AbsoluteFill>
    <div style={{ position: "absolute", left: 40, top, width: w, height: hh, overflow: "hidden", border: "8px solid #D9D2C0", boxSizing: "border-box", boxShadow: "0 30px 90px rgba(0,0,0,0.9)", background: "#111" }}>
      <OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, filter: filtro, transform: `scale(${zoom[0] + (zoom[1] - zoom[0]) * k})` }} />
    </div>
    <Cred t={credito} />
  </Sequence>;
};
// vídeo em tela cheia (só no gancho, curto)
const Cheio: React.FC<{ src: string; r: [number, number]; from?: number; pos?: string; zoom?: [number, number]; a?: number }> = ({ src, r, from = 0, pos = "50% 50%", zoom = [1.1, 1.2], a = 0.3 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[1]), Easing.linear);
  return <Sequence from={q(Math.max(0, o(r[0])))} layout="none">
    <AbsoluteFill style={{ transform: `scale(${zoom[0] + (zoom[1] - zoom[0]) * k})` }}>
      <OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} muted style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos }} />
    </AbsoluteFill>
    <AbsoluteFill style={{ background: `rgba(10,10,11,${a})` }} />
  </Sequence>;
};
// foto em tela cheia
const FotoCheia: React.FC<{ src: string; r: [number, number]; credito: string; pos?: string; zoom?: [number, number]; a?: number; pb?: number }> = ({ src, r, credito, pos = "50% 50%", zoom = [1.05, 1.18], a = 0.3, pb = 0 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[1]), Easing.linear);
  return <>
    <AbsoluteFill><Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom[0] + (zoom[1] - zoom[0]) * k})`, filter: `grayscale(${pb}) contrast(1.06)` }} /></AbsoluteFill>
    <AbsoluteFill style={{ background: `rgba(10,10,11,${a})` }} />
    <Cred t={credito} />
  </>;
};
// foto emoldurada (proporção da própria imagem) sobre fundo desfocado
const Retrato: React.FC<{ src: string; r: [number, number]; credito: string; top?: number; w?: number; ar: number; pos?: string; pb?: (t: number) => number; rot?: number }> = ({ src, r, credito, top = 360, w = 900, ar, pos = "50% 40%", pb, rot = 0 }) => {
  const { t, o } = useT();
  const k = lin(t, o(r[0]), o(r[1]), Easing.linear);
  const g = pb ? pb(t) : 0;
  const file = staticFile(`img/${src}.jpg`);
  return <>
    <AbsoluteFill><Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) grayscale(0.6) brightness(0.35)", transform: "scale(1.25)" }} /></AbsoluteFill>
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: w / ar, overflow: "hidden", border: "10px solid #D9D2C0", boxSizing: "border-box", boxShadow: "0 30px 90px rgba(0,0,0,0.9)", transform: `rotate(${rot}deg)` }}>
      <Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${1.0 + 0.08 * k})`, filter: `grayscale(${g}) contrast(1.06)` }} />
    </div>
    <Cred t={credito} />
  </>;
};
const Flash: React.FC<{ r: number }> = ({ r }) => {
  const { t, o } = useT();
  const k = 1 - lin(t, o(r), o(r) + 0.18, Easing.out(Easing.quad));
  if (t < o(r) || k <= 0) return null;
  return <AbsoluteFill style={{ background: "#fff", opacity: 0.7 * k }} />;
};
const Tremor: React.FC<{ r: number; children: React.ReactNode; forca?: number }> = ({ r, children, forca = 14 }) => {
  const { t, o } = useT();
  const k = t < o(r) ? 0 : 1 - lin(t, o(r), o(r) + 0.5);
  return <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 70) * forca * k}px, ${Math.cos(t * 55) * forca * k}px)` }}>{children}</AbsoluteFill>;
};
// selo "AO VIVO" piscando, estilo TV
const AoVivo: React.FC<{ r: number; top?: number; left?: number }> = ({ r, top = 450, left = 70 }) => {
  const { t, o } = useT();
  if (t < o(r)) return null;
  const on = Math.floor(t * 2.2) % 2 === 0;
  return <div style={{ position: "absolute", left, top, display: "flex", alignItems: "center", gap: 12, padding: "8px 18px", background: C.lacre, fontFamily: MONT, fontWeight: 800, fontSize: 34, color: "#fff", letterSpacing: "0.1em", boxShadow: "0 8px 24px rgba(0,0,0,0.6)" }}>
    <span style={{ width: 18, height: 18, borderRadius: 9, background: "#fff", opacity: on ? 1 : 0.25 }} />AO VIVO
  </div>;
};

// parede de TVs: o mesmo sequestro em todos os canais
const ParedeTV: React.FC<{ r: [number, number] }> = ({ r }) => {
  const { t, o } = useT();
  const srcs = ["el-janela", "el-predio", "el-aceno", "el-janela2", "el-ligacao", "el-janela", "el-predio", "el-janela2", "el-aceno"];
  const froms = [0, 0.5, 0.3, 4.5, 3, 2.5, 0.5, 0, 0.5];
  return <Sequence from={q(o(r[0]))} layout="none">
    <AbsoluteFill style={{ background: "#0A0A0B" }} />
    <div style={{ position: "absolute", left: 40, top: 370, width: 1000, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
      {srcs.map((s, i) => {
        const k = lin(t, o(r[0]) + i * 0.09, o(r[0]) + i * 0.09 + 0.25, Easing.out(Easing.back(1.5)));
        return <div key={i} style={{ height: 250, border: "6px solid #222", borderRadius: 14, overflow: "hidden", background: "#000", opacity: k, transform: `scale(${0.7 + 0.3 * k})`, boxShadow: "0 0 30px rgba(120,170,220,0.15)" }}>
          <OffthreadVideo src={staticFile(`v/${s}.mp4`)} startFrom={q(froms[i])} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.1) saturate(0.85)" }} />
        </div>;
      })}
    </div>
    <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 2px, transparent 2px 5px)" }} />
  </Sequence>;
};

// os 4 reféns: os dois meninos são soltos, ficam Eloá e Nayara
const Refens: React.FC<{ r: number; solta: number }> = ({ r, solta }) => {
  const { t, o } = useT();
  const nomes = ["COLEGA", "COLEGA", "ELOÁ", "NAYARA"];
  return <div style={{ position: "absolute", left: 70, right: 70, top: 470, display: "flex", justifyContent: "space-between" }}>
    {nomes.map((n, i) => {
      const k = lin(t, o(r) + i * 0.15, o(r) + i * 0.15 + 0.35, Easing.out(Easing.back(1.6)));
      const livre = i < 2 ? lin(t, o(solta) + i * 0.2, o(solta) + i * 0.2 + 0.4) : 0;
      return <div key={i} style={{ width: 210, textAlign: "center", opacity: k * (1 - 0.55 * livre), transform: `scale(${0.7 + 0.3 * k}) translateY(${livre * -40}px)` }}>
        <svg width="210" height="260" viewBox="0 0 210 260">
          <circle cx="105" cy="70" r="52" fill={i >= 2 ? C.osso : "#9C978E"} />
          <path d="M 20 250 Q 20 140 105 140 Q 190 140 190 250 Z" fill={i >= 2 ? C.osso : "#9C978E"} />
        </svg>
        <div style={{ marginTop: 10, fontFamily: MONT, fontWeight: 800, fontSize: 36, color: i >= 2 ? C.osso : C.ossoE, textShadow: SOMBRA }}>{n}</div>
        {livre > 0.5 && <div style={{ marginTop: 8, display: "inline-block", padding: "2px 12px", border: `3px solid #5FB36A`, fontFamily: COURIER, fontWeight: 700, fontSize: 28, color: "#7FD38A" }}>SOLTO</div>}
        {i >= 2 && t > o(solta) + 0.6 && <div style={{ marginTop: 8, display: "inline-block", padding: "2px 12px", background: C.lacre, fontFamily: COURIER, fontWeight: 700, fontSize: 28, color: "#fff" }}>REFÉM</div>}
      </div>;
    })}
  </div>;
};

// linha da negociação: POLÍCIA ── X ── APARTAMENTO ── TV
const Linha: React.FC<{ r: number; ocupa: number }> = ({ r, ocupa }) => {
  const { t, o } = useT();
  const k1 = lin(t, o(r), o(r) + 0.8), k2 = lin(t, o(ocupa) - 0.6, o(ocupa) + 0.2);
  const pisca = Math.floor(t * 3) % 2 === 0;
  const No: React.FC<{ x: number; y: number; txt: string; cor: string; vis: number }> = ({ x, y, txt, cor, vis }) =>
    <div style={{ position: "absolute", left: x - 150, top: y - 45, width: 300, textAlign: "center", padding: "18px 0", border: `4px solid ${cor}`, background: "rgba(10,10,11,0.85)", fontFamily: MONT, fontWeight: 800, fontSize: 40, color: cor, opacity: vis }}>{txt}</div>;
  return <AbsoluteFill>
    <svg width="1080" height="1920" style={{ position: "absolute" }}>
      <line x1="540" y1="420" x2="540" y2={420 + 330 * k1} stroke={k2 > 0.5 ? (pisca ? C.verm : "#5A1015") : "#7FD38A"} strokeWidth="10" strokeDasharray="26 16" />
      <line x1="540" y1="850" x2={540 + 0 * k2} y2={850 + 300 * k2} stroke="#E0B84F" strokeWidth="10" />
    </svg>
    <No x={540} y={420} txt="POLÍCIA" cor="#9CC4E8" vis={1} />
    <No x={540} y={850} txt="APARTAMENTO" cor={C.osso} vis={k1} />
    <No x={540} y={1150} txt="PROGRAMA DE TV" cor="#E0B84F" vis={k2} />
    {k2 > 0.5 && <div style={{ position: "absolute", left: 640, top: 590, padding: "6px 18px", background: pisca ? C.lacre : "transparent", border: `3px solid ${C.verm}`, fontFamily: COURIER, fontWeight: 700, fontSize: 40, color: "#fff" }}>LINHA OCUPADA</div>}
  </AbsoluteFill>;
};

// semana do sequestro, dia a dia
const Semana: React.FC<{ r: number; marcas: { r: number; dia: number; txt: string }[] }> = ({ r, marcas }) => {
  const { t, o } = useT();
  const dias = ["SEG 13", "TER 14", "QUA 15", "QUI 16", "SEX 17"];
  const k = lin(t, o(r), o(r) + 0.5, Easing.out(Easing.cubic));
  return <div style={{ position: "absolute", left: 60, right: 60, top: 470, opacity: k }}>
    <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 32, letterSpacing: "0.2em", color: C.fita, textAlign: "center" }}>OUTUBRO DE 2008</div>
    <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
      {dias.map((d, i) => {
        const at = marcas.filter((m) => m.dia === i && t >= o(m.r));
        return <div key={i} style={{ flex: 1, textAlign: "center" }}>
          <div style={{ padding: "16px 0", background: at.length ? C.lacre : "rgba(236,231,220,0.12)", border: `2px solid ${at.length ? C.verm : "rgba(236,231,220,0.3)"}`, fontFamily: MONT, fontWeight: 800, fontSize: 32, color: C.osso }}>{d}</div>
        </div>;
      })}
    </div>
    {marcas.map((m, i) => {
      const mk = lin(t, o(m.r) - 0.05, o(m.r) + 0.35, Easing.out(Easing.back(1.5)));
      if (mk <= 0) return null;
      return <div key={i} style={{ position: "absolute", left: m.dia * 192 - (m.dia > 2 ? 140 : 0), top: 170 + i * 120, width: 400, padding: "12px 18px", background: "rgba(10,10,11,0.9)", borderLeft: `8px solid ${C.verm}`, fontFamily: SANS, fontWeight: 800, fontSize: 36, color: C.osso, opacity: Math.min(1, mk * 1.4), transform: `translateY(${(1 - mk) * 20}px)` }}>{m.txt}</div>;
    })}
  </div>;
};

// ÁUDIO REAL: vídeo da TV + onda + quem fala + legenda própria
const FALAS: { quem: string; ini: number; src0: number; txt: [string, number][] }[] = [
  { quem: "APRESENTADORA, AO VIVO:", ini: 0, src0: 15.6, txt: [["Vamos", 15.68], ["terminar", 15.88], ["com", 16.2], ["isso", 16.52], ["numa", 16.68], ["boa,", 16.84], ["Lindemberg?", 17.28]] },
  { quem: "LINDEMBERG, AO TELEFONE:", ini: LIND, src0: 26.95, txt: [["Liberei", 27.02], ["uma,", 27.56], ["depois", 28.68], ["de", 28.86], ["um", 29.08], ["tempo", 29.18], ["liberei", 29.44], ["outra,", 29.9], ["e", 30.82], ["no", 31.52], ["outro", 31.62], ["dia", 31.74], ["liberei", 31.96], ["mais", 32.38], ["uma.", 32.58]] },
];
const AudioRealCena: React.FC = () => {
  const { t, o } = useT();
  const fala = FALAS[1];
  const ativo = t >= o(LIND) && t < o(REAL1);
  const barras = Array.from({ length: 44 }, (_, i) => { const v = Math.abs(Math.sin(i * 1.7 + t * 10) * Math.cos(i * 0.6 - t * 5.4)); return 10 + (ativo ? v * 100 : 4) * (0.5 + 0.5 * Math.sin((i / 44) * Math.PI)); });
  const on = Math.floor(t * 2) % 2 === 0;
  return <AbsoluteFill>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 0%, #2A2420 0%, ${C.preto} 60%)` }} />
    <div style={{ position: "absolute", left: 60, right: 60, top: 250, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 16px", border: `3px solid ${C.verm}`, fontFamily: MONT, fontWeight: 800, fontSize: 30, letterSpacing: "0.12em", color: C.verm }}>
        <span style={{ width: 16, height: 16, borderRadius: 8, background: C.verm, opacity: on ? 1 : 0.2 }} />ÁUDIO REAL</div>
      <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 26, color: C.ossoE, letterSpacing: "0.1em" }}>REDETV! · OUT/2008</div>
    </div>
    {/* trecho da TV: 920×712 do arquivo; cobre a marca do reenvio com a etiqueta */}
    <div style={{ position: "absolute", left: 80, top: 330, width: 920, height: 600, overflow: "hidden", border: "6px solid #2A2A2A", borderRadius: 10, boxShadow: "0 20px 60px rgba(0,0,0,0.8)" }}>
      <Sequence from={q(o(LIND))} layout="none"><OffthreadVideo src={staticFile("v/el-ligacao.mp4")} startFrom={q(13.95)} muted style={{ position: "absolute", left: 0, top: -112, width: 920, height: 712 }} /></Sequence>
      <div style={{ position: "absolute", left: 0, top: 360, width: 340, height: 90, background: "rgba(10,10,11,0.95)", display: "flex", alignItems: "center", paddingLeft: 18, fontFamily: COURIER, fontWeight: 700, fontSize: 24, color: C.osso }}>ÁLIBI · ARQUIVO</div>
    </div>
    <div style={{ position: "absolute", left: 80, top: 940, fontFamily: SANS, fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)" }}>{CR_LIG}</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 990, height: 120, display: "flex", alignItems: "center", gap: 6 }}>
      {barras.map((h, i) => <div key={i} style={{ flex: 1, height: h, borderRadius: 4, background: i < 18 ? C.verm : "rgba(236,231,220,0.55)" }} />)}
    </div>
    <div style={{ position: "absolute", left: 60, right: 170, top: 1140 }}>
      <div style={{ display: "inline-block", background: fala === FALAS[1] ? C.verm : "#4A4038", padding: "4px 14px", fontFamily: MONT, fontWeight: 800, fontSize: 28, letterSpacing: "0.08em", color: "#fff" }}>{fala.quem}</div>
    </div>
    <div style={{ position: "absolute", left: 60, right: 170, top: 1215, display: "flex", flexWrap: "wrap", columnGap: 14 }}>
      {fala.txt.map(([w, s], i) => {
        const at = o(fala.ini + (s - fala.src0));
        return <span key={i} style={{ fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.18, color: t >= at - 0.03 ? "#fff" : "rgba(236,231,220,0.28)", textShadow: "0 3px 14px #000" }}>{i === 0 ? "“" : ""}{w}{i === fala.txt.length - 1 ? "”" : ""}</span>;
      })}
    </div>
  </AbsoluteFill>;
};
// abertura: a fala real da apresentadora, palavra a palavra, com a etiqueta do que é
const Abertura: React.FC = () => {
  const { t, o } = useT();
  const f = FALAS[0];
  const on = Math.floor(t * 2) % 2 === 0;
  return <>
    <div style={{ position: "absolute", left: 60, right: 60, top: 250, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 16px", border: `3px solid ${C.verm}`, background: "rgba(10,10,11,0.7)", fontFamily: MONT, fontWeight: 800, fontSize: 30, letterSpacing: "0.12em", color: C.verm }}>
        <span style={{ width: 16, height: 16, borderRadius: 8, background: C.verm, opacity: on ? 1 : 0.2 }} />ÁUDIO REAL</div>
      <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 28, color: C.osso, letterSpacing: "0.1em", textShadow: SOMBRA }}>TV · OUTUBRO DE 2008</div>
    </div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 18 }}>
      {f.txt.map(([w, s], i) => {
        const at = o(f.ini + (s - f.src0));
        const k = lin(t, Math.max(0, at - 0.06), Math.max(0, at - 0.06) + 0.2, Easing.out(Easing.back(1.8)));
        return <span key={i} style={{ fontFamily: MONT, fontWeight: 800, fontSize: 74, lineHeight: 1.12, color: w.startsWith("Lindemberg") ? C.verm : C.osso, opacity: Math.max(0.25, Math.min(1, k * 1.4)), display: "inline-block", textShadow: SOMBRA }}>{i === 0 ? "“" : ""}{w}{i === f.txt.length - 1 ? "”" : ""}</span>;
      })}
    </div>
  </>;
};
// pena: 98 anos riscado → 39
const Pena: React.FC<{ r: number; cai: number }> = ({ r, cai }) => {
  const { t, o } = useT();
  const k = lin(t, o(cai), o(cai) + 0.4, Easing.out(Easing.cubic));
  return <>
    <Contador r={r} ate={r + 0.8} valor={98} sufixo=" ANOS" top={420} size={140} />
    {k > 0 && <svg width="1080" height="1920" style={{ position: "absolute", left: 0, top: 0 }}><line x1="150" y1="500" x2={150 + 780 * k} y2={470} stroke={C.verm} strokeWidth="14" strokeLinecap="round" /></svg>}
    {k > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", opacity: k }}>
      <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 36, color: C.fita, letterSpacing: "0.14em" }}>A PENA CAIU PARA</div>
      <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 170, color: C.osso, textShadow: SOMBRA, lineHeight: 1.05 }}>39 ANOS</div>
    </div>}
  </>;
};

export const Eloa: React.FC = () => (
  <Reel ctx={ctxEl}>
    {/* ═══ GANCHO v2 (0–15,7 s): ÁUDIO REAL da apresentadora no quadro 0 → quem é → o sequestrador → a refém → Netflix ═══ */}
    <Plano r={[-0.2, 2.45]} forte>
      <Tela src="el-ligacao" r={[-0.2, 2.45]} from={2.6} top={610} h={700} credito={CR_LIG} zoom={[1.0, 1.05]} />
      <AoVivo r={0} top={640} left={70} />
      <Abertura />
    </Plano>
    <Plano r={[2.45, 5.45]}><ParedeTV r={[2.45, 5.45]} /><AoVivo r={2.5} top={1190} left={380} />
      <TituloVivo top={270} size={54} destaque="TV" linhas={[[["UMA", 3.77], ["APRESENTADORA", 3.89], ["DE", 4.57], ["TV", 4.73]]]} /></Plano>
    <Plano r={[5.45, 8.4]}>
      <Tremor r={5.45}><Retrato src="c2-lindemberg" r={[5.45, 8.4]} credito="Reprodução · imprensa (Lindemberg Alves, 2012)" top={260} w={760} ar={1080 / 1082} pos="30% 30%" rot={1} /></Tremor>
      <TituloVivo top={1040} size={64} destaque="SEQUESTRADOR" linhas={[[["AO", 5.53], ["VIVO,", 5.85], ["COM", 6.97], ["UM", 7.09]], [["SEQUESTRADOR", 7.21]]]} />
    </Plano>
    <Plano r={[8.4, 12.55]}>
      <Cheio src="el-janela" r={[8.4, 12.55]} from={0.3} pos="70% 50%" zoom={[1.15, 1.3]} a={0.3} /><Cred t={CR_TV} />
      <Rotulo r={8.45} texto="DO OUTRO LADO DA LINHA" top={300} size={44} cor={C.fita} />
      <Faixa r={10.1} texto="UMA MENINA DE 15 ANOS" top={380} size={64} />
      <Carimbo r={11.77} texto="REFÉM" x={540} y={1060} rot={-8} size={110} />
    </Plano>
    <Plano r={[12.55, 15.7]}>
      <FotoCheia src="el-netflix" r={[12.55, 15.7]} credito={CR_NF} pos="20% 58%" zoom={[1.15, 1.3]} a={0.4} />
      <Rotulo r={12.6} texto="ESSA HISTÓRIA VIROU DOCUMENTÁRIO" top={330} size={40} cor={C.fita} />
      <Titulo r={14.8} top={400} size={92}>NA NETFLIX</Titulo>
      <Rotulo r={13.6} texto="“Caso Eloá: Refém ao Vivo” (2025)" top={1120} size={40} />
    </Plano>
    <Flash r={2.45} /><Flash r={5.45} /><Flash r={8.4} /><Flash r={12.55} />

    {/* ═══ CONTEXTO ═══ */}
    <Plano r={[15.7, 19.62]}>
      <Tela src="el-janela2" r={[15.72, 19.62]} from={4.2} top={600} h={620} credito={CR_TVJ} zoom={[1.05, 1.15]} />
      <Faixa r={15.77} texto="ISSO ACONTECEU DE VERDADE" top={280} size={52} />
      <Titulo r={15.87} top={380} size={78}>SANTO ANDRÉ (SP)</Titulo>
      <Rotulo r={17.67} texto="13 DE OUTUBRO DE 2008 · 13h30" top={490} size={40} cor={C.fita} />
    </Plano>
    <Plano r={[19.62, 24.62]}>
      <Retrato src="c2-eloa" r={[19.62, 24.62]} credito={CR_FAM} top={300} w={940} ar={1080 / 718} pos="50% 40%" rot={-1} />
      <Titulo r={19.67} top={960} size={80}>ELOÁ PIMENTEL</Titulo>
      <Rotulo r={20.97} texto="15 ANOS · ESTUDANTE" top={1060} size={44} cor={C.fita} />
      <Rotulo r={22.17} texto="fazia trabalho da escola com 3 colegas" top={1140} size={36} />
    </Plano>
    <Plano r={[24.62, 30.27]}>
      <Retrato src="c2-lindemberg" r={[24.62, 30.27]} credito="Reprodução · imprensa (Lindemberg Alves, 2012)" top={260} w={800} ar={1080 / 1082} pos="30% 30%" rot={1} />
      <Faixa r={25.17} texto="O EX-NAMORADO" top={1060} size={56} />
      <Rotulo r={26.17} texto="LINDEMBERG ALVES · 22 ANOS" top={1160} size={40} />
      <Carimbo r={28.67} texto="ARMADO" x={760} y={420} rot={-10} size={84} />
    </Plano>
    <Plano r={[30.27, 34.77]}>
      <Cheio src="el-janela" r={[30.27, 34.77]} from={0.5} pos="70% 50%" zoom={[1.1, 1.18]} a={0.78} />
      <Rotulo r={30.32} texto="NO APARTAMENTO" top={330} size={46} cor={C.fita} />
      <Refens r={30.37} solta={31.27} />
    </Plano>
    <Plano r={[34.77, 37.92]}>
      <Tela src="el-janela2" r={[34.77, 37.92]} from={0.2} top={420} h={720} credito={CR_TVJ} zoom={[1.0, 1.1]} pb />
      <AoVivo r={34.87} top={450} left={80} />
      <Titulo r={35.17} top={250} size={70}>ELE ASSISTIA A TUDO</Titulo>
      <Rotulo r={36.67} texto="pela TV, de dentro do apartamento" top={1160} size={38} />
    </Plano>
    <Plano r={[37.92, 42.17]}>
      <Tremor r={37.97} forca={10}><Tela src="el-ligacao" r={[37.92, 42.17]} from={3.0} top={480} h={720} credito={CR_LIG} zoom={[1.0, 1.08]} /></Tremor>
      <Titulo r={38.02} top={260} size={70}>UMA APRESENTADORA</Titulo>
      <Rotulo r={39.27} texto="conseguiu falar com ele" top={350} size={44} cor={C.fita} />
      <Carimbo r={40.82} texto="AO VIVO" x={540} y={830} rot={-8} size={110} />
    </Plano>
    <Flash r={40.82} />

    {/* ═══ ÁUDIO REAL: a voz do Lindemberg (42,3–48,3 s) ═══ */}
    <Plano r={[42.17, 48.68]} soco={false}><AudioRealCena /></Plano>

    {/* ═══ OS ERROS ═══ */}
    <Plano r={[48.68, 53.33]}>
      <Cheio src="el-predio" r={[48.68, 53.33]} from={0} zoom={[1.1, 1.15]} a={0.82} />
      <Linha r={48.73} ocupa={52.43} />
      <Carimbo r={52.43} texto="ERRO Nº 1" x={280} y={680} rot={-10} size={64} />
    </Plano>
    <Plano r={[53.33, 58.18]}>
      <Cheio src="el-predio" r={[53.33, 58.18]} from={1.5} zoom={[1.15, 1.2]} a={0.75} />
      <div style={{ position: "absolute", left: 80, right: 80, top: 360, padding: "44px 50px", background: C.papel, transform: "rotate(-1deg)", boxShadow: "0 30px 80px rgba(0,0,0,0.8)" }}>
        <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 30, letterSpacing: "0.14em", color: C.tinta, opacity: 0.75 }}>SEGUNDO UM PROMOTOR DO CASO</div>
        <div style={{ height: 3, background: C.tinta, opacity: 0.5, margin: "16px 0 26px" }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 64, lineHeight: 1.18, color: C.tinta }}>a ligação atrapalhou um acordo de rendição.</div>
      </div>
      <Rotulo r={55.33} texto="o promotor não citou nomes" top={1000} size={34} />
    </Plano>
    <Plano r={[58.18, 67.73]}>
      <Cheio src="el-janela2" r={[58.18, 67.73]} from={0.0} zoom={[1.1, 1.2]} a={0.8} />
      <Carimbo r={58.23} texto="ERRO Nº 2" x={540} y={300} rot={-6} size={84} />
      <Semana r={58.53} marcas={[{ r: 59.93, dia: 1, txt: "Nayara é libertada" }, { r: 62.53, dia: 3, txt: "a polícia deixa ela voltar" }, { r: 66.43, dia: 3, txt: "refém de novo" }]} />
    </Plano>
    <Flash r={58.23} />
    <Plano r={[67.73, 71.88]}>
      <Tela src="el-janela2" r={[67.73, 71.88]} from={6.5} top={560} h={640} credito={CR_TVJ} zoom={[1.05, 1.2]} pb />
      <Contador r={67.93} ate={69.43} valor={100} prefixo="+" sufixo=" HORAS" top={300} size={130} cor={C.osso} />
      <Rotulo r={69.83} texto="a polícia disse ter ouvido um tiro" top={460} size={40} cor={C.fita} />
    </Plano>
    <Plano r={[71.88, 73.58]}><Tremor r={71.93} forca={22}><Tela src="el-escada" r={[71.88, 73.58]} from={0.2} top={420} h={760} credito={CR_TV} zoom={[1.05, 1.15]} /></Tremor>
      <Titulo r={71.93} top={250} size={84}>A PORTA EXPLODE</Titulo></Plano>
    <Flash r={71.93} />
    <Plano r={[73.58, 75.03]}><Tela src="el-prisao" r={[73.58, 75.03]} from={0.1} top={420} h={760} credito={CR_TV} zoom={[1.05, 1.12]} />
      <Titulo r={73.63} top={250} size={84}>LINDEMBERG ATIROU</Titulo></Plano>
    <Plano r={[75.03, 78.08]}>
      <Cheio src="el-predio" r={[75.03, 78.08]} from={2.0} zoom={[1.15, 1.25]} a={0.7} />
      <Titulo r={75.08} top={420} size={80}>NAYARA FOI FERIDA</Titulo>
      <Faixa r={76.93} texto="E SOBREVIVEU" top={540} size={64} />
    </Plano>
    <Plano r={[78.08, 81.65]}>
      <Retrato src="c2-eloa" r={[78.08, 81.65]} credito={CR_FAM} top={300} w={940} ar={1080 / 718} pos="50% 40%" pb={(t) => interpolate(t, [78.53, 80.43], [0, 0.85], clamp)} />
      <Titulo r={78.18} top={960} size={84}>ELOÁ, NÃO.</Titulo>
      <Rotulo r={79.43} texto="ELA TINHA 15 ANOS" top={1060} size={44} cor={C.fita} />
    </Plano>
    <Plano r={[81.65, 87.1]}>
      <FotoCheia src="el-juri" r={[81.65, 87.1]} credito={CR_TVJ} zoom={[1.15, 1.3]} a={0.5} />
      <Rotulo r={81.7} texto="LINDEMBERG FOI CONDENADO A" top={300} size={42} cor={C.fita} />
      <Pena r={83.3} cai={85} />
      <Rotulo r={86.1} texto="júri em 2012 · pena reduzida depois pelo TJ-SP" top={1080} size={34} />
    </Plano>
    <Plano r={[87.1, 90.6]}>
      <FotoCheia src="el-netflix" r={[87.1, 90.6]} credito={CR_NF} pos="20% 55%" zoom={[1.2, 1.3]} a={0.55} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: ELITE, fontSize: 52, color: C.osso, textShadow: SOMBRA }}>em memória de Eloá Pimentel</div>
    </Plano>
  </Reel>
);
