import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, random, staticFile, useCurrentFrame, Easing } from "remotion";

// Paleta tirada do logo P+ e dos posts do Instagram
const G = "#1E4335"; // verde
const G2 = "#2A5444";
const O = "#CC6D31"; // laranja
const W = "#F5F0E6"; // creme
const HEAD = "Outfit";
const UI = "Inter";

export const DUR2 = 1600; // 53,3 s (narração Manoel)

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const expo = Easing.bezier(0.16, 1, 0.3, 1);
const inout = Easing.bezier(0.65, 0, 0.35, 1);
const io = (f: number, a: number, b: number, from = 0, to = 1, e = expo) => interpolate(f, [a, b], [from, to], { ...clamp, easing: e });

// "texto *laranja*" -> spans
const rich = (t: string, hi = O) =>
  t.split(/(\*[^*]+\*)/).map((p, i) => (p.startsWith("*") ? <span key={i} style={{ color: hi }}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>));

// Linha que sobe por trás de uma máscara (leitura limpa, sem quicar)
const Linha: React.FC<{ t: string; d: number; size: number; color?: string; weight?: number; font?: string; hi?: string; ls?: number }> = ({ t, d, size, color = G, weight = 500, font = HEAD, hi = O, ls = -0.025 }) => {
  const f = useCurrentFrame();
  const p = io(f, d, d + 20);
  return (
    <div style={{ overflow: "hidden", paddingBottom: size * 0.14, marginBottom: -size * 0.06 }}>
      <div style={{ transform: `translateY(${(1 - p) * 115}%)`, fontFamily: font, fontWeight: weight, fontSize: size, lineHeight: 1.04, color, letterSpacing: `${ls}em`, whiteSpace: "nowrap" }}>{rich(t, hi)}</div>
    </div>
  );
};

const Bloco: React.FC<{ linhas: string[]; d: number; size: number; color?: string; gap?: number; weight?: number; font?: string; hi?: string }> = ({ linhas, d, size, gap = 5, ...r }) => (
  <div>{linhas.map((l, i) => <Linha key={i} t={l} d={d + i * gap} size={size} {...r} />)}</div>
);

// Logo P+ (desenhado a partir do arquivo enviado)
const Logo: React.FC<{ h: number; p?: number; color?: string; plus?: string }> = ({ h, p = 1, color = G, plus = O }) => {
  const stem = io(p, 0, 0.45, 0, 1, expo);
  const bowl = io(p, 0.2, 0.7, 0, 1, expo);
  const pl = io(p, 0.45, 1, 0, 1, expo);
  return (
    <svg height={h} viewBox="0 0 466 290" style={{ overflow: "visible", display: "block" }}>
      <rect x={0} y={290 * (1 - stem)} width={70} height={290 * stem} rx={6} fill={color} />
      <g style={{ clipPath: `inset(0 ${100 - bowl * 100}% 0 0)` }}>
        <path fillRule="evenodd" fill={color} d="M60,0 H122 A96.5,96.5 0 0 1 122,193 H60 Z M70,62 H133 A10,10 0 0 1 143,72 V122 A10,10 0 0 1 133,132 H70 Z" />
      </g>
      <g transform={`translate(346 121) rotate(${(1 - pl) * -90}) scale(${pl}) translate(-346 -121)`}>
        <rect x={226} y={86} width={240} height={72} rx={5} fill={plus} />
        <rect x={311} y={0} width={69} height={242} rx={5} fill={plus} />
      </g>
    </svg>
  );
};

const Grao: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.07, mixBlendMode: "multiply", pointerEvents: "none" }}>
      <filter id="g2"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={Math.floor(f / 2) % 10} /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" filter="url(#g2)" />
    </svg>
  );
};

// Faísca (traços laranja dos posts)
const Faisca: React.FC<{ x: number; y: number; on: number; s?: number; rot?: number; color?: string }> = ({ x, y, on, s = 1, rot = 0, color = O }) => {
  const f = useCurrentFrame();
  const p = io(f, on, on + 14);
  const L: [number, number, number, number][] = [[40, 120, 10, 70], [70, 100, 64, 40], [98, 112, 130, 70]];
  return (
    <svg width={150 * s} height={150 * s} viewBox="0 0 150 150" style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, overflow: "visible" }}>
      {L.map(([a, b, c, d], i) => (
        <line key={i} x1={a} y1={b} x2={a + (c - a) * p} y2={b + (d - b) * p} stroke={color} strokeWidth={8} strokeLinecap="round" />
      ))}
    </svg>
  );
};

// Palavra gigante cortada na borda, deslizando devagar
const Gigante: React.FC<{ t: string; top: number; side: "left" | "right"; size?: number; color?: string; d?: number; drift?: number }> = ({ t, top, side, size = 300, color = O, d = 0 }) => {
  const f = useCurrentFrame();
  const enter = io(f, d, d + 26);
  const x = (side === "left" ? 1 : -1) * f * 0.08;
  return (
    <div style={{ position: "absolute", top, [side]: 90, transform: `translate(${x}px, ${(1 - enter) * 80}px)`, opacity: enter, fontFamily: HEAD, fontWeight: 600, fontSize: size, color, letterSpacing: "-0.04em", lineHeight: 0.8, whiteSpace: "nowrap" }}>{t}</div>
  );
};

// Recorte P&B entrando e respirando
const Recorte: React.FC<{ src: string; left: number; bottom: number; width: number; d?: number; push?: number }> = ({ src, left, bottom, width, d = 0, push = 0.05 }) => {
  const f = useCurrentFrame();
  const p = io(f, d, d + 28);
  return (
    <div style={{ position: "absolute", left, bottom, width, transform: `translateY(${(1 - p) * 160}px) scale(${1 + f * (push / 150)})`, transformOrigin: "50% 100%", opacity: Math.min(1, p * 1.6) }}>
      <Img src={staticFile(src)} style={{ width: "100%", display: "block" }} />
    </div>
  );
};

const Arroba: React.FC<{ color?: string; d?: number }> = ({ color = G, d = 20 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: 90, top: 1590, fontFamily: UI, fontWeight: 500, fontSize: 30, color, opacity: 0.8 * io(f, d, d + 16) }}>@profmais.acre</div>;
};

// Transição de papel rasgado com borda laranja
const edge = (y: number, seed: string, amp = 20) => {
  const pts: string[] = [];
  for (let x = 0; x <= 1080; x += 27) pts.push(`${x}px ${y + (random(`${seed}${x}`) - 0.5) * amp * 2}px`);
  return pts;
};
const Rasgo: React.FC<{ children: React.ReactNode; seed: string; dur?: number; rim?: string }> = ({ children, seed, dur = 18, rim = O }) => {
  const f = useCurrentFrame();
  const y = io(f, 0, dur, 1990, -80, inout);
  const poly = (yy: number) => `polygon(${edge(yy, seed).join(",")}, 1080px 2000px, 0px 2000px)`;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: rim, clipPath: poly(y - 22) }} />
      <AbsoluteFill style={{ background: "#fff", clipPath: poly(y - 9) }} />
      <AbsoluteFill style={{ clipPath: poly(y) }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 1. Abertura ----------
const C1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: W }}>
      <Recorte src="img/e1_bw2.png" left={150} bottom={-60} width={820} d={6} />
      <Faisca x={300} y={1010} on={30} rot={-30} />
      <div style={{ position: "absolute", left: 90, top: 300 }}><Logo h={58} p={io(f, 0, 24, 0, 1, Easing.linear)} /></div>
      <div style={{ position: "absolute", left: 90, top: 420 }}>
        <Bloco linhas={["O ano letivo", "*chegou.*"]} d={8} size={104} />
      </div>
      <div style={{ position: "absolute", left: 90, top: 680 }}>
        <Bloco linhas={["E com ele, a pilha", "de planejamento."]} d={50} size={46} font={UI} weight={500} />
      </div>
      <Grao />
    </AbsoluteFill>
  );
};

// ---------- 2. A lista ----------
const tarefas = ["Planos de aula", "Sequências didáticas", "Avaliações", "Atividades"];
const C2: React.FC = () => {
  const f = useCurrentFrame();
  const drift = -f * 0.5;
  return (
    <AbsoluteFill style={{ background: G }}>
      <Gigante t="lista" top={1330} side="left" size={300} color={G2} d={0} />
      <div style={{ position: "absolute", left: 90, top: 300 }}>
        <Bloco linhas={["Tudo pra", "*ontem:*"]} d={10} size={104} color={W} />
      </div>
      <div style={{ position: "absolute", left: 90, top: 680, transform: `translateY(${drift}px)` }}>
        {tarefas.map((t, i) => {
          const d = [16, 47, 88, 122][i];
          const line = io(f, d + 6, d + 26);
          return (
            <div key={t} style={{ marginBottom: 34 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
                <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 30, color: O, opacity: io(f, d, d + 10), width: 46 }}>0{i + 1}</div>
                <Linha t={t} d={d} size={72} color={W} />
              </div>
              <div style={{ height: 3, width: 820 * line, background: "rgba(245,240,230,.22)", marginTop: 8 }} />
            </div>
          );
        })}
      </div>
      <Faisca x={820} y={300} on={40} rot={20} />
      <Grao />
    </AbsoluteFill>
  );
};

// ---------- 3. Domingo, 23h ----------
const C3: React.FC = () => {
  const f = useCurrentFrame();
  const ang = f * 4;
  const ring = io(f, 14, 40);
  return (
    <AbsoluteFill style={{ background: W }}>
      <Gigante t="23h" top={740} side="left" size={300} d={80} />
      <Recorte src="img/e2_bw.png" left={60} bottom={-10} width={960} d={4} />
      <div style={{ position: "absolute", left: 90, top: 300 }}>
        <Bloco linhas={["Domingo,", "*23h.*"]} d={28} size={104} />
      </div>
      <div style={{ position: "absolute", left: 90, top: 560 }}>
        <Bloco linhas={["E o planejamento", "ainda não acabou."]} d={134} size={46} font={UI} weight={500} />
      </div>
      {/* relógio em traço */}
      <svg width={170} height={170} viewBox="0 0 170 170" style={{ position: "absolute", left: 820, top: 300 }}>
        <circle cx={85} cy={85} r={72} fill="none" stroke={G} strokeWidth={8} strokeDasharray={453} strokeDashoffset={453 * (1 - ring)} transform="rotate(-90 85 85)" strokeLinecap="round" />
        <line x1={85} y1={85} x2={85 + Math.sin((ang / 12) * Math.PI / 180) * 34} y2={85 - Math.cos((ang / 12) * Math.PI / 180) * 34} stroke={G} strokeWidth={9} strokeLinecap="round" opacity={ring} />
        <line x1={85} y1={85} x2={85 + Math.sin(ang * Math.PI / 180) * 52} y2={85 - Math.cos(ang * Math.PI / 180) * 52} stroke={O} strokeWidth={7} strokeLinecap="round" opacity={ring} />
      </svg>
      <Grao />
    </AbsoluteFill>
  );
};

// ---------- 4. A frase ----------
const C4: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: G }}>
      <Gigante t="ensinar" top={1340} side="left" size={230} color={G2} d={0} />
      <div style={{ position: "absolute", left: 90, top: 380 }}>
        <Bloco linhas={["Ninguém escolhe essa profissão", "pra viver assim."]} d={18} size={46} color={W} font={UI} weight={500} />
      </div>
      <div style={{ position: "absolute", left: 90, top: 720, transform: `scale(${1 + f * 0.00025})`, transformOrigin: "0 0" }}>
        <Bloco linhas={["Você virou professora", "para *ensinar,*"]} d={91} size={82} color={W} gap={6} />
        <div style={{ height: 40 }} />
        <Bloco linhas={["não para passar", "a noite *planejando.*"]} d={153} size={82} color={W} gap={6} />
      </div>
      <Faisca x={790} y={520} on={20} rot={15} s={1.1} />
      <Grao />
    </AbsoluteFill>
  );
};

// ---------- 5. A virada: P+ ----------
const C5: React.FC = () => {
  const f = useCurrentFrame();
  const sc = 1 + f * 0.0004;
  return (
    <AbsoluteFill style={{ background: W }}>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${sc})` }}>
        <Logo h={250} p={io(f, 18, 56, 0, 1, Easing.linear)} />
      </div>
      <div style={{ position: "absolute", top: 940, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <Bloco linhas={["A Prof+ prepara", "*com você.*"]} d={82} size={84} />
        </div>
      </div>
      <Faisca x={790} y={470} on={40} rot={25} />
      <Grao />
    </AbsoluteFill>
  );
};

// ---------- 6. Sob medida (pastas) ----------
const Pasta: React.FC<{ color: string; label: string; vertical?: boolean; w: number; h: number; logo?: boolean }> = ({ color, label, vertical, w, h, logo }) => (
  <div style={{ position: "relative", width: w, height: h }}>
    {/* folhas saindo da pasta */}
    <div style={{ position: "absolute", left: w * 0.1, top: -h * 0.06, width: w * 0.8, height: h * 0.3, background: "#fff", borderRadius: 10, boxShadow: "0 2px 6px rgba(0,0,0,.1)" }} />
    <div style={{ position: "absolute", left: w * 0.16, top: -h * 0.1, width: w * 0.68, height: h * 0.3, background: "#FBF8F2", borderRadius: 10 }} />
    <div style={{ position: "absolute", inset: 0, background: color, borderRadius: 26, boxShadow: "0 40px 70px rgba(30,67,53,.35), inset 0 2px 0 rgba(255,255,255,.18)", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.1, background: "rgba(0,0,0,.08)" }} />
      {logo && <div style={{ position: "absolute", left: w * 0.12, top: h * 0.2 }}><Logo h={w * 0.17} color={W} plus={W} /></div>}
      <div style={{ position: "absolute", ...(vertical ? { left: "50%", top: "52%", transform: "translate(-50%,-50%) rotate(-90deg)" } : { left: w * 0.12, bottom: h * 0.1 }), fontFamily: HEAD, fontWeight: 500, fontSize: vertical ? w * 0.19 : w * 0.13, color: W, whiteSpace: vertical ? "nowrap" : "normal", lineHeight: 1.05, width: vertical ? "auto" : w * 0.8 }}>{label}</div>
    </div>
  </div>
);
const C6: React.FC = () => {
  const f = useCurrentFrame();
  const rise = (d: number) => io(f, d, d + 30);
  const float = (k: number) => Math.sin((f + k * 30) / 22) * 10;
  return (
    <AbsoluteFill style={{ background: W }}>
      <div style={{ position: "absolute", left: 90, top: 300 }}><Logo h={58} /></div>
      <div style={{ position: "absolute", left: 90, top: 400, display: "flex", alignItems: "baseline", gap: 24 }}>
        <Linha t="Sob" d={22} size={170} weight={700} />
        <Linha t="medida" d={30} size={170} weight={500} color={O} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, height: 700 }}>
        <div style={{ position: "absolute", left: 120, top: 140, transform: `translateY(${(1 - rise(53)) * 900 + float(1)}px) rotate(${-12 * rise(53)}deg)` }}>
          <Pasta color={O} label="Avaliação" vertical w={290} h={480} />
        </div>
        <div style={{ position: "absolute", right: 120, top: 140, transform: `translateY(${(1 - rise(98)) * 900 + float(2)}px) rotate(${12 * rise(98)}deg)` }}>
          <Pasta color={O} label="Atividades" vertical w={290} h={480} />
        </div>
        <div style={{ position: "absolute", left: 540 - 200, top: 40, transform: `translateY(${(1 - rise(14)) * 900 + float(0)}px)` }}>
          <Pasta color={G} label="Sequência didática" logo w={400} h={600} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1490, display: "flex", justifyContent: "center", textAlign: "center" }}>
        <Bloco linhas={["Feito por professores, *não por robô.*"]} d={176} size={44} font={UI} weight={500} />
      </div>
      <Grao />
    </AbsoluteFill>
  );
};

// ---------- 7. Personalização ----------
const tags = [
  { t: "Sua série e turma", x: 90, y: 720 },
  { t: "Seu livro didático", x: 90, y: 850, hi: true },
  { t: "Plano de curso da escola", x: 90, y: 980 },
  { t: "Alunos com NEE", x: 90, y: 1110 },
  { t: "Alinhado à BNCC", x: 90, y: 1240, hi: true },
  { t: "Word editável + PDF", x: 90, y: 1370 },
];
const C7: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: W }}>
      <Gigante t="sua" top={1480} side="right" size={260} d={239} />
      <div style={{ position: "absolute", left: 90, top: 300 }}>
        <Bloco linhas={["Do jeito da", "*sua turma.*"]} d={8} size={104} />
      </div>
      {tags.map((g, i) => {
        const d = [35, 56, 88, 145, 239, 284][i];
        const p = io(f, d, d + 18);
        const float = Math.sin((f + i * 17) / 20) * 4;
        return (
          <div key={g.t} style={{ position: "absolute", left: g.x, top: g.y + float, transform: `translateX(${(1 - p) * -60}px)`, opacity: p, border: `3px solid ${G}`, background: g.hi ? G : "transparent", color: g.hi ? W : G, borderRadius: 60, padding: "16px 32px", fontFamily: UI, fontWeight: 600, fontSize: 46, whiteSpace: "nowrap" }}>
            {g.t}
          </div>
        );
      })}
      <Faisca x={800} y={290} on={30} rot={20} />
      <Grao />
    </AbsoluteFill>
  );
};

// ---------- 8. Assinatura ----------
const C8: React.FC = () => {
  const f = useCurrentFrame();
  const c = io(f, 4, 30);
  const words = ["Educar.", "Transformar.", "Inspirar."];
  return (
    <AbsoluteFill style={{ background: G }}>
      <div style={{ position: "absolute", top: 520, left: 540 - 190, width: 380, height: 380, borderRadius: "50%", background: W, transform: `scale(${0.6 + 0.4 * c})`, opacity: c, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Logo h={150} p={io(f, 10, 40, 0, 1, Easing.linear)} />
      </div>
      <div style={{ position: "absolute", top: 1010, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 22 }}>
        {words.map((w, i) => (
          <Linha key={w} t={i === 1 ? `*${w}*` : w} d={[44, 75, 102][i]} size={56} color={W} />
        ))}
      </div>
      <div style={{ position: "absolute", top: 1120, left: 0, right: 0, textAlign: "center", fontFamily: UI, fontWeight: 500, fontSize: 32, color: W, opacity: 0.75 * io(f, 120, 134) }}>@profmais.acre</div>
      <Grao />
    </AbsoluteFill>
  );
};

const CENAS: [React.FC, number, number][] = [
  [C1, 0, 184],
  [C2, 184, 374],
  [C3, 374, 558],
  [C4, 558, 754],
  [C5, 754, 894],
  [C6, 894, 1130],
  [C7, 1130, 1446],
  [C8, 1446, 1600],
];

// Câmera que respira: zoom e deslize lentos em toda cena
const Cam: React.FC<{ children: React.ReactNode; len: number; k: number }> = ({ children, len, k }) => {
  const f = useCurrentFrame();
  const t = f / len;
  const sc = 1 + 0.025 * t;
  const y = (k % 2 ? -1 : 1) * 18 * t;
  return <AbsoluteFill style={{ transform: `scale(${sc}) translateY(${y}px)`, transformOrigin: "50% 45%" }}>{children}</AbsoluteFill>;
};

export const AnoLetivo2: React.FC = () => (
  <AbsoluteFill style={{ background: W }}>
    <Sequence from={6}><Audio src={staticFile("audio/narracao-manoel.mp3")} /></Sequence>
    {CENAS.map(([C, a, b], i) => (
      <Sequence key={i} from={i ? a - 18 : 0} durationInFrames={b - a + (i ? 18 : 0) + (i < CENAS.length - 1 ? 18 : 0)}>
        {i ? <Rasgo seed={`r${i}`}><Cam len={b - a + 36} k={i}><C /></Cam></Rasgo> : <Cam len={b - a + 18} k={i}><C /></Cam>}
      </Sequence>
    ))}
  </AbsoluteFill>
);
