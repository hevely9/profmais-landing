import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SANS, q } from "../kit";

// ÁLIBI · cabeçalho Thamires Nogueira (Fortaleza/CE, 5/12/2026). Formato do cabeçalho da Kátia:
// manchete branca no topo + fotos reais dela + vídeo do desfile. Sem áudio (a música entra no app).
// Só imagens confirmadas dela (fotos do post, faixa "Miss Fortaleza 2026", desfile no Miss Supranational Ceará).
const T = 80;
export const TH_FRAMES = q(T);
// 20 pares (troca a cada 4 s): fotos dela (f1–f4) alternando com quadros do desfile (f5, r1–r10)
const fotos = ["th-f1", "th-f2", "th-f3", "th-f4"];
const palco = ["th-f5", "th-r1", "th-r2", "th-r3", "th-r4", "th-r5", "th-r6", "th-r7", "th-r8", "th-r9", "th-r10"];
const pares: [number, string, string][] = Array.from({ length: 20 }, (_, i) => {
  const f = fotos[i % 4], r = palco[i % palco.length];
  return [i * 4, i % 2 ? r : f, i % 2 ? fotos[(i + 2) % 4] : r];
});
// faixa de vídeo: [início no vídeo final, arquivo, segundo dentro do arquivo]
const faixa: [number, string, number][] = [
  [0, "th-desfile", 0], [6, "th-desfile", 12], [12, "th-desfile", 20], [18, "th-amarelo", 2], [24, "th-desfile", 30],
  [30, "th-desfile2", 4], [36, "th-desfile", 38], [42, "th-desfile2", 14], [48, "th-desfile", 44], [54, "th-amarelo", 6],
  [60, "th-desfile2", 24], [66, "th-desfile", 26], [72, "th-desfile2", 34],
];

const Foto: React.FC<{ src: string; x: number; t0: number }> = ({ src, x, t0 }) => {
  const t = useCurrentFrame() / 30;
  const k = Math.min(1, (t - t0) / 4);
  const o = interpolate(t - t0, [0, 0.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ position: "absolute", left: x, top: 480, width: 535, height: 540, overflow: "hidden", background: "#111", opacity: t0 === 0 ? 1 : o }}>
    <Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%", transform: `scale(${1 + 0.07 * k})` }} />
  </div>;
};

export const ThamiresCab: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const fotos = pares.filter((p) => t >= p[0]).slice(-2);
  return <AbsoluteFill style={{ background: "#000" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 200, height: 270, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 36px", boxSizing: "border-box" }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 47, lineHeight: 1.16, color: "#000", textAlign: "center", textTransform: "uppercase" }}>
        🚨 Brasil: Candidata ao Miss Ceará, Thamires Nogueira é encontrada mort4 em apartamento em Fortaleza.
      </div>
    </div>
    {fotos.map((p) => <React.Fragment key={p[0]}>
      <Foto src={p[1]} x={0} t0={p[0]} />
      <Foto src={p[2]} x={545} t0={p[0]} />
    </React.Fragment>)}
    {faixa.map(([r, src, from], i) => {
      const fim = i + 1 < faixa.length ? faixa[i + 1][0] : T;
      return <Sequence key={i} from={q(r)} durationInFrames={q(fim - r)} layout="none">
        <div style={{ position: "absolute", left: 0, top: 1030, width: 1080, height: 540, overflow: "hidden", background: "#111" }}>
          <OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} muted style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(22px) brightness(0.55)", transform: "scale(1.2)" }} />
          <OffthreadVideo src={staticFile(`v/${src}.mp4`)} startFrom={q(from)} muted style={{ position: "absolute", left: (1080 - 362) / 2, top: 0, width: 362, height: 540, objectFit: "cover", boxShadow: "0 0 40px rgba(0,0,0,0.8)" }} />
        </div>
      </Sequence>;
    })}
    <div style={{ position: "absolute", left: 30, top: 1584, fontFamily: SANS, fontWeight: 600, fontSize: 22, color: "rgba(255,255,255,0.55)" }}>Imagens: reprodução · redes sociais e imprensa do CE</div>
  </AbsoluteFill>;
};
