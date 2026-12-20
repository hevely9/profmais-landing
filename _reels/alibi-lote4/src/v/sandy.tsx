import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SANS } from "../kit";

// ÁLIBI · SANDY HOOK (Newtown, EUA, 14/12/2012) — homenagem em vídeo, sem narração, texto com tempo de leitura.
// Só fatos com fonte (AP/CBS, NBC, NPR, Forward, KSL, Fox, CBS-Malloy, NPR-Richman). Boatos do carrossel de referência foram cortados.
const FPS = 30;
const s = (x: number) => Math.round(x * FPS);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

type Cena = { img: string; t?: string; b: string; ar: number; hook?: boolean };
const C: Cena[] = [
  { img: "anjos", ar: 1080 / 521, hook: true, t: "eram crianças. só crianças.", b: "Sandy Hook, EUA · 14 de dezembro de 2012. Essas são as histórias de quem não saiu daquela escola." },
  { img: "porta", ar: 622 / 1080, b: "O atirador entrou atirando no vidro ao lado da porta trancada. Em menos de 5 minutos, foram 154 disparos." },
  { img: "jesse", ar: 1080 / 600, t: "Jesse Lewis, 6 anos", b: "Viu a professora ser baleada e gritou pros colegas correrem. Vários conseguiram escapar. Jesse não." },
  { img: "jesse2", ar: 1080 / 722, t: "Jesse Lewis", b: "Naquela manhã, ele escreveu “I love you” no vidro congelado do carro da mãe." },
  { img: "soto", ar: 1080 / 645, t: "Vicki Soto, 27 anos, professora", b: "Ficou entre os alunos e o atirador. Segundo relatos, escondeu crianças e disse a ele que a turma estava no ginásio." },
  { img: "dylan", ar: 1080 / 485, t: "Dylan Hockley, 6 anos", b: "Foi encontrado nos braços da professora Anne Marie Murphy. Ela tentou protegê-lo até o fim." },
  { img: "noah", ar: 1080 / 600, t: "Noah Pozner, 6 anos", b: "Era o mais novo das vítimas. A irmã gêmea, Arielle, estava em outra sala e sobreviveu." },
  { img: "ana", ar: 1080 / 600, t: "Ana Grace, 6 anos", b: "O irmão, Isaiah, de 9 anos, estava em outra sala e sobreviveu. Anos depois, escreveu: “em menos de 10 minutos, eu virei filho único”." },
  { img: "emilie", ar: 1080 / 658, t: "Emilie Parker, 6 anos", b: "Aprendia português com o pai. A última conversa dos dois, naquela manhã, foi em português." },
  { img: "emilie2", ar: 1080 / 476, t: "Emilie Parker", b: "Adorava fazer desenhos e cartões. Pouco antes, fez um cartão pro avô e colocou no caixão dele. Hoje os dois estão enterrados lado a lado." },
  { img: "grace", ar: 1080 / 613, t: "Grace McDonnell, 7 anos", b: "Queria ser pintora. Uma obra dela ficou no escritório particular de Obama, na Casa Branca." },
  { img: "catherine", ar: 1080 / 777, t: "Catherine Hubbard, 6 anos", b: "Amava animais. Hoje existe um santuário de animais com o nome dela." },
  { img: "jessica", ar: 1080 / 593, t: "Jessica Rekos, 6 anos", b: "Amava cavalos. Ganhou uma fita azul na única competição que disputou." },
  { img: "josephine", ar: 1080 / 600, t: "Josephine Gay", b: "Tinha feito 7 anos três dias antes." },
  { img: "bombeiros", ar: 1080 / 626, b: "Os pais esperaram horas num quartel de bombeiros. Foi o governador quem contou: quem ainda não tinha reencontrado o filho, não ia mais reencontrar." },
  { img: "jeremy", ar: 1080 / 600, t: "Jeremy Richman, pai da Avielle", b: "Dedicou a vida a uma fundação em nome da filha. Em 2019, ele morreu. A esposa disse que ele não resistiu à dor da perda." },
];
// tempo de leitura: ~14 caracteres/s + 2,5 s de folga, mínimo 5,5 s
const dur = (c: Cena) => Math.max(5.5, 2.5 + ((c.t || "").length + c.b.length) / 14);
const HOOK = 6.5;
const INI: number[] = [];
let acc = HOOK;
for (const c of C) { INI.push(acc); acc += dur(c); }
const FIM_INI = acc;
const FIM_DUR = 7;
export const TOTAL_SH = s(FIM_INI + FIM_DUR);
const altura = (ar: number) => (ar >= 1 ? Math.min(860, Math.round(980 / ar)) : 860);
const topo = (ar: number) => Math.max(260, Math.round((1920 - (altura(ar) + 420)) / 2 - 80));


// GANCHO: a foto mais conhecida do caso (Shannon Hicks/Newtown Bee, 10h09) + o fato concreto.
const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const soco = interpolate(f, [0, s(0.35)], [1.3, 1], cl) * interpolate(f, [s(0.35), s(HOOK)], [1, 1.06], cl);
  const o2 = interpolate(f, [s(1.4), s(1.8)], [0, 1], cl);
  const y2 = interpolate(f, [s(1.4), s(1.8)], [18, 0], cl);
  const fo = interpolate(f, [s(HOOK) - s(0.5), s(HOOK)], [1, 0], cl);
  return (
    <AbsoluteFill style={{ background: "#000", opacity: fo }}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={staticFile("img/sh-fila.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(0.3)", transform: "scale(1.25)" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 330, left: 70, right: 70, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 64, color: "#fff", lineHeight: 1.15, textShadow: "0 3px 10px rgba(0,0,0,.8)" }}>Essa foto foi tirada às 10h09.</div>
      <div style={{ position: "absolute", top: 540, left: 0, width: 1080, height: 463, overflow: "hidden" }}>
        <Img src={staticFile("img/sh-fila.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${soco})` }} />
      </div>
      <div style={{ position: "absolute", top: 1075, left: 80, right: 80, textAlign: "center", opacity: o2, transform: `translateY(${y2}px)`, fontFamily: SANS, fontWeight: 800, fontSize: 58, color: "#fff", lineHeight: 1.2, textShadow: "0 3px 10px rgba(0,0,0,.8)" }}>
        Lá dentro, <span style={{ color: "#F3D38A" }}>20 crianças e 6 adultos</span> já estavam mortos.
      </div>
    </AbsoluteFill>
  );
};

const Foto: React.FC<{ img: string; ar: number; d: number }> = ({ img, ar, d }) => {
  const f = useCurrentFrame();
  const W = ar >= 1 ? 980 : Math.round(860 * ar);
  const H = ar >= 1 ? Math.min(860, Math.round(980 / ar)) : 860;
  const z = interpolate(f, [0, s(d)], [1.0, 1.08], cl);
  return (
    <>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={staticFile(`img/sh-${img}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(0.32)", transform: "scale(1.25)" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", top: topo(ar), left: (1080 - W) / 2, width: W, height: H, overflow: "hidden", borderRadius: 18, boxShadow: "0 10px 40px rgba(0,0,0,.6)" }}>
        <Img src={staticFile(`img/sh-${img}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z})` }} />
      </div>
    </>
  );
};

const Texto: React.FC<{ c: Cena; top: number }> = ({ c, top }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [s(0.3), s(0.8)], [0, 1], cl);
  const y = interpolate(f, [s(0.3), s(0.8)], [14, 0], cl);
  return (
    <div style={{ position: "absolute", top, left: 80, right: 80, textAlign: "center", opacity: o, transform: `translateY(${y}px)` }}>
      {c.t && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: c.hook ? 66 : 50, color: c.hook ? "#fff" : "#F3D38A", marginBottom: 18, lineHeight: 1.15 }}>{c.t}</div>}
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 45, color: "#fff", lineHeight: 1.32, textShadow: "0 2px 8px rgba(0,0,0,.7)" }}>{c.b}</div>
    </div>
  );
};

const CenaV: React.FC<{ c: Cena; d: number; first: boolean }> = ({ c, d, first }) => {
  const f = useCurrentFrame();
  const o = Math.min(first ? 1 : interpolate(f, [0, s(0.5)], [0, 1], cl), interpolate(f, [s(d) - s(0.5), s(d)], [1, 0], cl));
  return (
    <AbsoluteFill style={{ opacity: o, background: "#000" }}>
      <Foto img={c.img} ar={c.ar} d={d} />
      <Texto c={c} top={topo(c.ar) + altura(c.ar) + 50} />
    </AbsoluteFill>
  );
};

const Fim: React.FC = () => {
  const f = useCurrentFrame();
  const o1 = interpolate(f, [0, s(0.8)], [0, 1], cl);
  const o2 = interpolate(f, [s(3.2), s(4)], [0, 1], cl);
  const fo = interpolate(f, [s(FIM_DUR) - s(0.6), s(FIM_DUR)], [1, 0], cl);
  return (
    <AbsoluteFill style={{ background: "#000", opacity: Math.min(o1, fo) }}>
      <Foto img="anjos" ar={1080 / 521} d={FIM_DUR} />
      <div style={{ position: "absolute", top: topo(1080 / 521) + altura(1080 / 521) + 60, left: 80, right: 80, textAlign: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 60, color: "#fff", lineHeight: 1.2 }}>20 crianças. 6 educadores.</div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 46, color: "#fff", lineHeight: 1.32, marginTop: 20 }}>14 anos depois, Newtown ainda lembra cada nome.</div>
        <div style={{ opacity: o2, marginTop: 70, fontFamily: SANS, fontWeight: 800, fontSize: 40, color: "#F3D38A", letterSpacing: 1 }}>PRÓXIMO CASO NO PERFIL · SEGUE O ÁLIBI</div>
      </div>
    </AbsoluteFill>
  );
};

export const Sandy: React.FC = () => {
  const f = useCurrentFrame();
  const vol = interpolate(f, [0, s(1), TOTAL_SH - s(2.5), TOTAL_SH], [0.35, 0.55, 0.55, 0], cl);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("audio/sh-piano.mp3")} volume={vol} />
      <Audio src={staticFile("audio/impacto.mp3")} volume={0.5} />
      <Sequence from={0} durationInFrames={s(HOOK)}><Gancho /></Sequence>
      {C.map((c, i) => (
        <Sequence key={i} from={s(INI[i])} durationInFrames={s(dur(c))}>
          <CenaV c={c} d={dur(c)} first={false} />
        </Sequence>
      ))}
      <Sequence from={s(FIM_INI)} durationInFrames={s(FIM_DUR)}>
        <Fim />
      </Sequence>
    </AbsoluteFill>
  );
};
