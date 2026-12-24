import React from "react";
import { AbsoluteFill, random, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";

// Paleta Prof+
const G = "#0E4B3C"; // verde profundo
const G2 = "#1E3A30";
const G3 = "#27493F";
const O = "#E36B1F"; // laranja
const A = "#EFDCA9"; // areia
const W = "#F6F1E3"; // off-white
const HEAD = "Outfit";
const UI = "Inter";

// Cenas (frames, 30 fps)
const S = {
  hook: [0, 150],
  lista: [150, 330],
  noite: [330, 480],
  virada: [480, 570],
  solucao: [570, 810],
  perso: [810, 1000],
  fim: [1000, 1140],
} as const;
export const DUR = 1140; // 38 s

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const io = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], { ...clamp, easing: ease });

const useSp = (delay = 0, damping = 14, mass = 0.7) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, mass } });
};

// Faixa de quartos de círculo (do material da marca)
const Faixa: React.FC<{ y?: number; dir?: 1 | -1; h?: number }> = ({ y = 0, dir = 1, h = 84 }) => {
  const f = useCurrentFrame();
  const off = ((f * 1.6 * dir) % (h * 2) + h * 2) % (h * 2);
  const n = Math.ceil(1080 / h) + 4;
  return (
    <svg width={1080} height={h} style={{ position: "absolute", top: y, left: 0 }}>
      <g transform={`translate(${off - h * 2},0)`}>
        {Array.from({ length: n }).map((_, i) => {
          const x = i * h;
          return i % 2 === 0 ? (
            <path key={i} d={`M${x},${h} L${x},0 A${h},${h} 0 0 1 ${x + h},${h} Z`} fill={O} />
          ) : (
            <path key={i} d={`M${x},0 L${x + h},0 A${h},${h} 0 0 1 ${x},${h} Z`} fill={G} />
          );
        })}
      </g>
    </svg>
  );
};

// Círculos concêntricos do canto (da identidade)
const Arcos: React.FC<{ s?: number; x?: number; y?: number }> = ({ s = 1, x = 1080, y = 1920 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s})` }}>
    {[
      [1180, G2],
      [920, G3],
      [660, G],
    ].map(([d, c], i) => (
      <div key={i} style={{ position: "absolute", width: d as number, height: d as number, borderRadius: "50%", background: c as string, left: -(d as number) / 2, top: -(d as number) / 2 }} />
    ))}
  </div>
);

const Logo: React.FC<{ size: number; light?: boolean }> = ({ size, light }) => (
  <div style={{ display: "flex", alignItems: "center", fontFamily: UI, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: -size * 0.04 }}>
    <span style={{ color: light ? W : G }}>P</span>
    <span style={{ color: O, marginLeft: size * 0.02 }}>+</span>
  </div>
);

// Palavra gigante cortada na borda (como nos posts)
const Gigante: React.FC<{ txt: string; top: number; from: number; color?: string; size?: number; right?: boolean }> = ({ txt, top, from, color = O, size = 420, right }) => {
  const f = useCurrentFrame();
  const x = io(f, from, from + 22, right ? 300 : -300, 0);
  const op = io(f, from, from + 12);
  return (
    <div style={{ position: "absolute", top, [right ? "right" : "left"]: -40, transform: `translateX(${x}px)`, opacity: op, fontFamily: HEAD, fontWeight: 700, fontSize: size, color, letterSpacing: -size * 0.04, lineHeight: 1, whiteSpace: "nowrap" }}>
      {txt}
    </div>
  );
};

// Texto que entra palavra por palavra
const Palavras: React.FC<{ t: string; from: number; size: number; color?: string; hi?: string[]; hiColor?: string; step?: number; align?: "left" | "center"; weight?: number; width?: number }> = ({ t, from, size, color = G, hi = [], hiColor = O, step = 3, align = "left", weight = 700, width = 900 }) => {
  const f = useCurrentFrame();
  const words = t.split(" ");
  return (
    <div style={{ fontFamily: HEAD, fontWeight: weight, fontSize: size, lineHeight: 1.08, color, textAlign: align, width, letterSpacing: -size * 0.015 }}>
      {words.map((w, i) => {
        const d = from + i * step;
        const p = io(f, d, d + 10);
        const clean = w.replace(/[.,…?!:]/g, "");
        return (
          <span key={i} style={{ display: "inline-block", opacity: p, transform: `translateY(${(1 - p) * 40}px)`, color: hi.includes(clean) ? hiColor : undefined, marginRight: size * 0.24 }}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

const Check: React.FC<{ on: number; size?: number; color?: string }> = ({ on, size = 54, color = O }) => {
  const f = useCurrentFrame();
  const p = io(f, on, on + 10);
  const sc = spring({ frame: f - on, fps: 30, config: { damping: 9, mass: 0.5 } });
  return (
    <div style={{ width: size, height: size, borderRadius: 14, border: `5px solid ${G}`, background: p > 0.02 ? color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.8 + 0.2 * sc})`, flexShrink: 0 }}>
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24">
        <path d="M4 12.5l5 5L20 6.5" fill="none" stroke={W} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={26} strokeDashoffset={26 * (1 - p)} />
      </svg>
    </div>
  );
};


// Selo P+ (logo atual: círculo creme, P verde, + laranja)
const Selo: React.FC<{ size: number; ring?: string; spin?: number }> = ({ size, ring = G, spin = 0 }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: W, border: `${size * 0.035}px solid ${ring}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 50px rgba(0,0,0,.25)" }}>
    <div style={{ display: "flex", alignItems: "center", fontFamily: UI, fontWeight: 900, fontSize: size * 0.5, lineHeight: 1, letterSpacing: -size * 0.02, marginTop: -size * 0.03 }}>
      <span style={{ color: G }}>P</span>
      <span style={{ color: O, display: "inline-block", transform: `rotate(${spin}deg)` }}>+</span>
    </div>
  </div>
);

// Granulado global (textura de foto/papel)
const Grao: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.09, mixBlendMode: "multiply", pointerEvents: "none" }}>
      <filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 12} /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" filter="url(#gr)" />
    </svg>
  );
};

// Faísca laranja (traços dos posts)
const Faisca: React.FC<{ x: number; y: number; on: number; s?: number; rot?: number }> = ({ x, y, on, s = 1, rot = 0 }) => {
  const f = useCurrentFrame();
  const p = io(f, on, on + 10);
  return (
    <svg width={160 * s} height={160 * s} viewBox="0 0 160 160" style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)` }}>
      {[[80, 70, 80, 15], [100, 78, 140, 40], [60, 78, 20, 40]].map(([a, b, c, d], i) => (
        <line key={i} x1={a} y1={b} x2={a + (c - a) * p} y2={b + (d - b) * p} stroke={O} strokeWidth={12} strokeLinecap="round" />
      ))}
    </svg>
  );
};

// Cartão de tarefa que "cai" na tela
const Tarefa: React.FC<{ t: string; x: number; y: number; on: number; rot: number; dark?: boolean }> = ({ t, x, y, on, rot, dark }) => {
  const f = useCurrentFrame();
  const sp = spring({ frame: f - on, fps: 30, config: { damping: 11, mass: 0.6 } });
  const float = Math.sin((f + on * 7) / 18) * 8;
  if (f < on) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y + float, transform: `scale(${2 - sp}) rotate(${rot * sp + (1 - sp) * rot * 3}deg)`, opacity: Math.min(1, sp * 2), background: dark ? G : "#fff", color: dark ? W : G, border: `5px solid ${G}`, borderRadius: 22, padding: "20px 30px", fontFamily: UI, fontWeight: 800, fontSize: 44, boxShadow: `10px 10px 0 ${O}`, whiteSpace: "nowrap" }}>
      {t}
    </div>
  );
};

// ---------- CENA 1: o ano letivo chegou ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const pop = spring({ frame: f - 2, fps: 30, config: { damping: 13, mass: 0.9 } });
  const drift = interpolate(f, [0, 150], [1, 1.07]);
  const shake = f > 40 && f < 110 && f % 16 < 5 ? Math.sin(f * 2.3) * 3 : 0;
  const out = io(f, 138, 150);
  return (
    <AbsoluteFill style={{ background: W, transform: `translateY(${-out * 200}px)`, opacity: 1 - out }}>
      <Gigante txt="aulas" top={590} from={0} size={430} />
      <Arcos s={0.7} x={1180} y={-120} />
      <div style={{ position: "absolute", left: 540 - 456, top: 700, width: 912, transform: `translateY(${(1 - pop) * 900}px) scale(${drift}) translateX(${shake}px)`, transformOrigin: "50% 100%" }}>
        <Img src={staticFile("img/e1_bw.png")} style={{ width: "100%" }} />
      </div>
      <Tarefa t="Plano de aula" x={40} y={760} on={30} rot={-8} />
      <Tarefa t="Sequência didática" x={470} y={900} on={46} rot={6} dark />
      <Tarefa t="Avaliações" x={70} y={1120} on={62} rot={5} />
      <Tarefa t="Atividades" x={640} y={1210} on={78} rot={-7} dark />
      <Faisca x={820} y={640} on={20} rot={20} />
      <div style={{ position: "absolute", top: 300, left: 80 }}>
        <Palavras t="O ano letivo chegou." from={4} size={104} step={4} />
        <div style={{ height: 10 }} />
        <Palavras t="E a pilha também." from={30} size={104} color={O} step={4} />
      </div>
      <Grao />
    </AbsoluteFill>
  );
};

// ---------- CENA 2: tudo pra ontem ----------
const itens = ["Plano de aula", "Sequência didática", "Avaliação com gabarito", "Atividades", "Planejamento bimestral", "Slides"];
const Lista: React.FC = () => {
  const f = useCurrentFrame();
  const enter = io(f, 0, 14);
  const stampAt = 118;
  const shake = f > stampAt && f < stampAt + 14 ? Math.sin(f * 2.1) * (stampAt + 14 - f) : 0;
  const stamp = spring({ frame: f - stampAt, fps: 30, config: { damping: 10, mass: 0.6 } });
  const cam = interpolate(f, [0, 180], [1.04, 1]);
  const out = io(f, 168, 180);
  return (
    <AbsoluteFill style={{ background: A, opacity: enter, transform: `translateX(${-out * 1080}px) scale(${cam})` }}>
      {Array.from({ length: 9 }).map((_, i) => {
        const x = random(`x${i}`) * 1000;
        const sp = 2 + random(`s${i}`) * 3;
        const y = ((f * sp + random(`y${i}`) * 2200) % 2300) - 300;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 150, height: 200, background: W, border: `4px solid ${G}22`, borderRadius: 10, transform: `rotate(${f * (i % 2 ? 1.2 : -1) + i * 40}deg)`, opacity: 0.55 }} />;
      })}
      <div style={{ position: "absolute", top: 300, left: 80 }}>
        <Palavras t="Tudo isso" from={4} size={100} />
        <Palavras t="pra ontem." from={12} size={100} color={O} />
      </div>
      <div style={{ position: "absolute", top: 600, left: 100, width: 880, transform: `rotate(${-1.5 + shake * 0.12}deg) translateX(${shake}px)` }}>
        <div style={{ width: 240, height: 64, background: G, borderRadius: 18, margin: "0 auto", position: "relative", zIndex: 2, marginBottom: -32 }} />
        <div style={{ background: "#fff", border: `6px solid ${G}`, borderRadius: 34, padding: "64px 52px 40px", boxShadow: `18px 18px 0 ${G}` }}>
          {itens.map((t, i) => {
            const d = 16 + i * 13;
            const p = spring({ frame: f - d, fps: 30, config: { damping: 12, mass: 0.6 } });
            return (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 28, height: 100, borderBottom: i < itens.length - 1 ? `3px dashed ${A}` : "none", opacity: Math.min(1, p * 1.4), transform: `translateX(${(1 - p) * 300}px)` }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, border: `5px solid ${G}`, flexShrink: 0 }} />
                <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 48, color: G }}>{t}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", top: 1340, right: 130, transform: `rotate(-10deg) scale(${f < stampAt ? 0 : 2.4 - 1.4 * stamp})`, opacity: f < stampAt ? 0 : 1 }}>
        <div style={{ border: `10px solid ${O}`, color: O, fontFamily: UI, fontWeight: 900, fontSize: 66, padding: "8px 28px", borderRadius: 16, background: "rgba(255,255,255,.94)", letterSpacing: 2 }}>PRA ONTEM!</div>
      </div>
      <Grao />
    </AbsoluteFill>
  );
};

// ---------- CENA 3: domingo à noite (foto) ----------
const Noite: React.FC = () => {
  const f = useCurrentFrame();
  const enter = io(f, 0, 16);
  const kb = interpolate(f, [0, 150], [1.22, 1.06]);
  const ang = interpolate(f, [0, 150], [0, 840], clamp);
  const badge = spring({ frame: f - 14, fps: 30, config: { damping: 11 } });
  const out = io(f, 138, 150);
  return (
    <AbsoluteFill style={{ background: G2, transform: `translateX(${(1 - enter) * 1080}px)`, opacity: 1 - out }}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={staticFile("img/e2.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 40%", transform: `scale(${kb})`, filter: "saturate(.85) contrast(1.05)" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(14,40,32,0) 35%, rgba(14,40,32,.93) 68%)" }} />
      <div style={{ position: "absolute", top: 300, right: 80, width: 230, height: 230, borderRadius: "50%", background: W, border: `10px solid ${O}`, transform: `scale(${badge})`, boxShadow: "0 20px 40px rgba(0,0,0,.4)" }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} style={{ position: "absolute", left: 101, top: 6, width: 8, height: 20, borderRadius: 4, background: G, transformOrigin: "4px 99px", transform: `rotate(${i * 30}deg)` }} />
        ))}
        <div style={{ position: "absolute", left: 99, top: 45, width: 12, height: 60, borderRadius: 6, background: G, transformOrigin: "6px 60px", transform: `rotate(${ang / 12 + 330}deg)` }} />
        <div style={{ position: "absolute", left: 101, top: 20, width: 8, height: 85, borderRadius: 4, background: O, transformOrigin: "4px 85px", transform: `rotate(${ang}deg)` }} />
        <div style={{ position: "absolute", left: 91, top: 91, width: 28, height: 28, borderRadius: "50%", background: G }} />
      </div>
      <div style={{ position: "absolute", top: 1120, left: 80, background: O, color: W, fontFamily: UI, fontWeight: 900, fontSize: 46, padding: "10px 26px", borderRadius: 12, letterSpacing: 4, transform: `translateX(${(1 - io(f, 20, 34)) * -600}px)` }}>DOMINGO · 23H</div>
      <div style={{ position: "absolute", top: 1240, left: 80 }}>
        <Palavras t="Você virou professora pra ensinar," from={34} size={84} color={W} hi={["ensinar"]} hiColor={A} step={3} />
        <div style={{ height: 16 }} />
        <Palavras t="não pra passar a noite planejando." from={64} size={84} color={W} hi={["planejando"]} hiColor={O} step={3} />
      </div>
      <Grao />
    </AbsoluteFill>
  );
};

// ---------- CENA 4: a virada (P+) ----------
const Virada: React.FC = () => {
  const f = useCurrentFrame();
  const r = io(f, 0, 20, 0, 2600);
  const r2 = io(f, 6, 26, 0, 2600);
  const logo = spring({ frame: f - 12, fps: 30, config: { damping: 9, mass: 0.6 } });
  const spin = interpolate(f, [12, 40], [-270, 0], { ...clamp, easing: ease });
  const breathe = 1 + Math.sin(f / 10) * 0.015;
  return (
    <AbsoluteFill style={{ background: G2 }}>
      <div style={{ position: "absolute", left: 540 - r / 2, top: 800 - r / 2, width: r, height: r, borderRadius: "50%", background: O }} />
      <div style={{ position: "absolute", left: 540 - r2 / 2, top: 800 - r2 / 2, width: r2, height: r2, borderRadius: "50%", background: W }} />
      <Faixa y={0} />
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${logo * breathe}) rotate(${(1 - logo) * -20}deg)` }}>
        <Selo size={400} spin={spin} />
      </div>
      <div style={{ position: "absolute", top: 1040, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Palavras t="E se alguém preparasse isso com você?" from={26} size={88} align="center" hi={["com", "você?"]} width={900} step={3} />
      </div>
      <Grao />
    </AbsoluteFill>
  );
};

// ---------- CENA 5: os materiais reais ----------
const cards = [
  { img: "img/sequenciadidatica.jpeg", t: "Sequência didática" },
  { img: "img/avaliacao.jpeg", t: "Avaliação com gabarito" },
  { img: "img/planobimestral.jpeg", t: "Planejamento bimestral" },
  { img: "img/slidesparaaula.jpeg", t: "Slides para a aula" },
];
const Solucao: React.FC = () => {
  const f = useCurrentFrame();
  const fan = spring({ frame: f - 14, fps: 30, config: { damping: 13, mass: 0.8 } });
  const step = 40;
  const focus = Math.min(3, Math.max(0, Math.floor((f - 64) / step)));
  const out = io(f, 228, 240);
  return (
    <AbsoluteFill style={{ background: W, transform: `translateY(${-out * 1920}px)` }}>
      <Faixa y={1836} dir={-1} />
      <Arcos s={0.45} x={1180} y={180} />
      <div style={{ position: "absolute", top: 290, left: 80, display: "flex", alignItems: "center", gap: 22, opacity: io(f, 0, 10) }}>
        <Selo size={96} />
        <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 36, color: G, letterSpacing: 1 }}>A Prof+ prepara com você</div>
      </div>
      <div style={{ position: "absolute", top: 420, left: 80 }}>
        <Palavras t="Feito por professores," from={6} size={92} />
        <Palavras t="não por robô." from={18} size={92} color={O} />
      </div>
      <div style={{ position: "absolute", top: 700, left: 0, width: 1080, height: 820 }}>
        {cards.map((c, i) => {
          const base = i - 1.5;
          const isF = f >= 64 && i === focus;
          const t0 = 64 + focus * step;
          const fp = isF ? io(f, t0, t0 + 10) * (focus < 3 ? 1 - io(f, t0 + step - 8, t0 + step) : 1) : 0;
          const bob = Math.sin((f + i * 20) / 16) * 10;
          const rot = base * 9 * fan * (1 - fp);
          const x = base * 175 * fan * (1 - fp);
          const y = Math.abs(base) * 36 * fan * (1 - fp) - fp * 30 + bob * (1 - fp);
          const sc = 0.62 + 0.08 * fan + fp * 0.24;
          return (
            <div key={i} style={{ position: "absolute", left: 240, top: 30, width: 600, height: 600, transform: `translate(${x + (1 - fan) * (i % 2 ? 900 : -900)}px,${y}px) rotate(${rot}deg) scale(${sc})`, zIndex: isF ? 10 : i, borderRadius: 30, overflow: "hidden", border: `6px solid ${G}`, boxShadow: "0 30px 60px rgba(14,75,60,.35)", background: "#fff" }}>
              <Img src={staticFile(c.img)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
            </div>
          );
        })}
      </div>
      {f >= 64 && (
        <div style={{ position: "absolute", top: 1490, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ background: G, color: W, fontFamily: UI, fontWeight: 800, fontSize: 52, padding: "18px 40px", borderRadius: 60, transform: `scale(${spring({ frame: f - 64 - focus * step, fps: 30, config: { damping: 10, mass: 0.5 } })})` }}>
            {cards[focus].t}
          </div>
        </div>
      )}
      <div style={{ position: "absolute", top: 1630, left: 0, right: 0, textAlign: "center", fontFamily: UI, fontWeight: 700, fontSize: 38, color: G, opacity: io(f, 76, 88) }}>
        Word editável + PDF · Alinhado à BNCC
      </div>
      <Grao />
    </AbsoluteFill>
  );
};

// ---------- CENA 6: personalização ----------
const opcoes = ["A sua série e turma", "O seu livro didático", "O plano de curso da escola", "Adaptação para alunos com NEE", "Do jeito que você precisa"];
const Perso: React.FC = () => {
  const f = useCurrentFrame();
  const enter = io(f, 0, 14);
  const card = spring({ frame: f - 6, fps: 30, config: { damping: 13, mass: 0.7 } });
  const tapAt = (i: number) => 34 + i * 20;
  const curY = interpolate(f, opcoes.map((_, i) => tapAt(i) - 8), opcoes.map((_, i) => i * 126), clamp);
  const press = f >= 26 && f < tapAt(4) + 14 ? Math.max(0, 1 - Math.abs(((f - 26) % 20) - 8) / 8) : 0;
  const tilt = Math.sin(f / 22) * 1.2;
  const out = io(f, 178, 190);
  return (
    <AbsoluteFill style={{ background: A, opacity: enter }}>
      <Gigante txt="sua" top={1580} from={2} size={470} right color={O} />
      <div style={{ position: "absolute", top: 300, left: 80 }}>
        <Palavras t="Do jeito da" from={6} size={100} />
        <Palavras t="SUA turma." from={14} size={100} color={O} />
      </div>
      <div style={{ position: "absolute", top: 590, left: 80, width: 920, background: W, borderRadius: 40, border: `6px solid ${G}`, padding: "44px 48px 24px", transform: `translateY(${(1 - card) * 500}px) rotate(${tilt}deg)`, boxShadow: `16px 16px 0 ${G}` }}>
        <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 32, color: O, letterSpacing: 4, marginBottom: 12 }}>PERSONALIZADO PRA VOCÊ</div>
        <div style={{ position: "relative" }}>
          {opcoes.map((t, i) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 26, height: 126, borderTop: i ? `3px solid ${A}` : "none" }}>
              <Check on={tapAt(i)} size={62} />
              <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 45, color: G, opacity: 0.4 + 0.6 * io(f, tapAt(i), tapAt(i) + 8), transform: `translateX(${io(f, tapAt(i), tapAt(i) + 8) * 8}px)` }}>{t}</div>
            </div>
          ))}
          {f >= 24 && f < tapAt(4) + 26 && (
            <div style={{ position: "absolute", left: 31, top: curY + 63, transform: `scale(${1 - press * 0.15})`, opacity: io(f, 24, 30) * (1 - io(f, tapAt(4) + 12, tapAt(4) + 24)) }}>
              <div style={{ position: "absolute", left: -40, top: -40, width: 80, height: 80, borderRadius: "50%", border: `5px solid ${O}`, opacity: press, transform: `scale(${1 + (1 - press) * 0.6})` }} />
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: "rgba(14,75,60,.55)", border: `4px solid ${W}`, marginLeft: -23, marginTop: -23 }} />
            </div>
          )}
        </div>
      </div>
      <Faisca x={860} y={250} on={20} rot={25} s={0.9} />
      <div style={{ position: "absolute", top: 1420, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${spring({ frame: f - 128, fps: 30, config: { damping: 9, mass: 0.6 } })}) rotate(-3deg)` }}>
        <div style={{ background: G, color: W, fontFamily: UI, fontWeight: 800, fontSize: 46, padding: "20px 38px", borderRadius: 24, boxShadow: `10px 10px 0 ${O}`, textAlign: "center", lineHeight: 1.2 }}>
          Sequência didática em <span style={{ color: O }}>até 3 dias</span>
        </div>
      </div>
      <Grao />
    </AbsoluteFill>
  );
};

// ---------- CENA 7: assinatura (sem CTA) ----------
const Fim: React.FC = () => {
  const f = useCurrentFrame();
  const enter = io(f, 0, 12);
  const logo = spring({ frame: f - 4, fps: 30, config: { damping: 10, mass: 0.7 } });
  const spin = interpolate(f, [4, 30], [-180, 0], { ...clamp, easing: ease });
  const breathe = 1 + Math.sin(f / 12) * 0.015;
  const words = ["Educar.", "Transformar.", "Inspirar."];
  return (
    <AbsoluteFill style={{ background: G, transform: `translateY(${(1 - enter) * 1920}px)` }}>
      <Arcos s={0.95} x={1130 - f * 0.3} y={1960} />
      <Faixa y={0} />
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${logo * breathe})` }}>
        <Selo size={360} ring={O} spin={spin} />
      </div>
      <div style={{ position: "absolute", top: 860, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Palavras t="Materiais pedagógicos feitos sob medida." from={18} size={78} color={W} hi={["sob", "medida"]} align="center" width={900} step={3} />
      </div>
      <div style={{ position: "absolute", top: 1150, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26 }}>
        {words.map((w, i) => {
          const p = spring({ frame: f - 50 - i * 8, fps: 30, config: { damping: 11 } });
          return <div key={w} style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: i === 1 ? O : A, transform: `translateY(${(1 - p) * 60}px)`, opacity: p }}>{w}</div>;
        })}
      </div>
      <div style={{ position: "absolute", top: 1300, left: 0, right: 0, textAlign: "center", fontFamily: UI, fontWeight: 700, fontSize: 42, color: W, opacity: 0.85 * io(f, 76, 90) }}>@profmais.acre</div>
      <Grao />
    </AbsoluteFill>
  );
};

export const AnoLetivo: React.FC = () => (
  <AbsoluteFill style={{ background: W }}>
    <Sequence from={S.hook[0]} durationInFrames={S.hook[1] - S.hook[0]}><Hook /></Sequence>
    <Sequence from={S.lista[0]} durationInFrames={S.lista[1] - S.lista[0]}><Lista /></Sequence>
    <Sequence from={S.noite[0]} durationInFrames={S.noite[1] - S.noite[0]}><Noite /></Sequence>
    <Sequence from={S.virada[0]} durationInFrames={S.virada[1] - S.virada[0]}><Virada /></Sequence>
    <Sequence from={S.solucao[0]} durationInFrames={S.solucao[1] - S.solucao[0]}><Solucao /></Sequence>
    <Sequence from={S.perso[0]} durationInFrames={S.perso[1] - S.perso[0] + 14}><Perso /></Sequence>
    <Sequence from={S.fim[0]} durationInFrames={S.fim[1] - S.fim[0]}><Fim /></Sequence>
  </AbsoluteFill>
);
