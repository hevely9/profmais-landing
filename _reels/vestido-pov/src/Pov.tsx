import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";

const EMO = ', "Noto Color Emoji"';
const io = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) });

const Base: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <OffthreadVideo src={staticFile("vestido.mp4")} />
    {/* faixa de texto: abaixo do rosto e do decote, acima da interface do app */}
    <div style={{ position: "absolute", left: 60, width: 880, bottom: 470, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
      {children}
    </div>
  </AbsoluteFill>
);

// 1. Clássico do app: letra preta em caixinha branca, entra com "pop"
export const Pov1: React.FC = () => {
  const f = useCurrentFrame();
  const p = io(f, 0, 9);
  const linhas = ["POV: você é a convidada", "que todo mundo vai", "perguntar “de onde é", "esse vestido?” 👀🩵"];
  return (
    <Base>
      <div style={{ transform: `scale(${0.82 + 0.18 * p})`, opacity: p, transformOrigin: "50% 100%" }}>
        {linhas.map((l, i) => (
          <div key={i} style={{ display: "inline-block", margin: "0 0 -2px", background: "#fff", color: "#111", fontFamily: "Montserrat" + EMO, fontWeight: 800, fontSize: 52, lineHeight: 1.18, padding: "8px 22px", borderRadius: 16 }}>
            {l}
          </div>
        )).reduce((acc: React.ReactNode[], el, i) => [...acc, i ? <br key={"b" + i} /> : null, el], [])}
      </div>
    </Base>
  );
};

// 2. Impacto: caixa alta, contorno, palavra por palavra, "MENOS" em azul
export const Pov2: React.FC = () => {
  const f = useCurrentFrame();
  const linhas = [["POV:"], ["ESSE", "VESTIDO", "CUSTA"], ["*MENOS*", "QUE", "O", "SALTO"], ["QUE", "VOCÊ", "VAI", "USAR"], ["COM", "ELE", "🤭🩵"]];
  let k = 0;
  return (
    <Base>
      {linhas.map((l, i) => (
        <div key={i} style={{ display: "flex", gap: 18, justifyContent: "center" }}>
          {l.map((w) => {
            const d = k++ * 3;
            const p = io(f, d, d + 6);
            const hi = w.startsWith("*");
            return (
              <span key={w + i} style={{ fontFamily: "Anton" + EMO, fontSize: 82, lineHeight: 1.08, color: hi ? "#A9D4FF" : "#fff", WebkitTextStroke: "3px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,.55)", opacity: p, transform: `translateY(${(1 - p) * 30}px) scale(${0.7 + 0.3 * p})`, display: "inline-block" }}>
                {w.replace(/\*/g, "")}
              </span>
            );
          })}
        </div>
      ))}
    </Base>
  );
};

// 3. Elegante: serifa itálica, linha a linha subindo suave
export const Pov3: React.FC = () => {
  const f = useCurrentFrame();
  const linhas = ["POV: você achou o vestido", "que vai te fazer desistir", "de usar preto", "🖤 ➜ 🩵"];
  const fundo = io(f, 0, 20);
  return (
    <Base>
      <div style={{ position: "absolute", inset: "-60px -80px", background: "radial-gradient(ellipse at center, rgba(20,24,32,.62) 0%, rgba(20,24,32,.38) 55%, rgba(20,24,32,0) 75%)", opacity: fundo }} />
      {linhas.map((l, i) => {
        const p = io(f, 4 + i * 9, 26 + i * 9);
        return (
          <div key={i} style={{ fontFamily: "Playfair" + EMO, fontStyle: "italic", fontWeight: 800, fontSize: i === 3 ? 64 : 66, lineHeight: 1.22, color: "#fff", textShadow: "0 2px 14px rgba(0,0,0,.7), 0 1px 3px rgba(0,0,0,.8)", position: "relative", opacity: p, transform: `translateY(${(1 - p) * 26}px)`, filter: `blur(${(1 - p) * 6}px)`, marginTop: i === 3 ? 10 : 0 }}>
            {l}
          </div>
        );
      })}
    </Base>
  );
};

// 4. Manuscrito: letra de mão sendo "escrita" + sublinhado no "azul"
export const Pov4: React.FC = () => {
  const f = useCurrentFrame();
  const linhas = ["Gente, esse vestido tá", "simplesmente perfeito…", "olha esse azul 🥹🩵"];
  const total = linhas.join("").length;
  const n = Math.floor(interpolate(f, [2, 50], [0, total], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  let usado = 0;
  const risco = io(f, 52, 66);
  return (
    <Base>
      {linhas.map((l, i) => {
        const chars = Array.from(l);
        const vis = Math.max(0, Math.min(chars.length, n - usado));
        usado += l.length;
        return (
          <div key={i} style={{ position: "relative", fontFamily: "Caveat" + EMO, fontWeight: 700, fontSize: 92, lineHeight: 1.02, color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,.6), 0 1px 2px rgba(0,0,0,.7)" }}>
            {chars.map((c, j) => {
              const az = i === 2 && j === 10;
              const span = <span key={j} style={{ opacity: j < vis ? 1 : 0 }}>{c}</span>;
              if (!az) return (i === 2 && j > 10 && j < 14) ? null : span;
              return (
                <span key={j} style={{ position: "relative", display: "inline-block" }}>
                  {chars.slice(10, 14).map((cc, jj) => <span key={jj} style={{ opacity: 10 + jj < vis ? 1 : 0 }}>{cc}</span>)}
                  <svg width="110%" height={30} viewBox="0 0 200 30" preserveAspectRatio="none" style={{ position: "absolute", left: "-5%", bottom: -8 }}>
                    <path d="M4,20 C60,8 130,6 196,14" fill="none" stroke="#A9D4FF" strokeWidth={8} strokeLinecap="round" strokeDasharray={200} strokeDashoffset={200 * (1 - risco)} />
                  </svg>
                </span>
              );
            })}
          </div>
        );
      })}
    </Base>
  );
};
