import React from "react";
import { AbsoluteFill, Easing, Img, staticFile } from "remotion";
import palavras from "../../public/palavras-dc.json";
import { C, COURIER, Cabec, Carimbo, Clip, Contador, Faixa, Fita, Grande, Linha, MONT, Papel, Plano, Reel, Rotulo, SANS, SOMBRA, Titulo, lin, mkCtx, useT } from "../kit";

// ÁLIBI · CASO DANIEL CORRÊA (São José dos Pinhais-PR, 27/10/2018).
// Abre com o ÁUDIO REAL que Daniel mandou a um amigo na manhã do crime (tocador estilo WhatsApp + foto dele),
// depois a narração do James. Imagens: reproduções de reportagens (RFTV, Record), sem logos. Sem imagem do corpo,
// sem detalhe gráfico; a acusação de estupro é dita como versão de Edison, com a resposta do delegado.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxDC = mkCtx({
  caso: "", audio: "dc-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 167.8, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  semLegenda: [[0, 15.55]],
  chave: /^(daniel|morto|24|botafogo|paulo|joelho|bento|18|allana|cristiana|edison|riqueza|quarto|selfies|áudio|porta-malas|mata|celular|shopping|versão|portão|testemunha|confessou|estupro|2024|42|absolvida|absolvidos|filha|pensão)/i,
  sfx: [{ src: "carimbo", r: 23.3 }, { src: "carimbo", r: 121.4 }, { src: "carimbo", r: 125.6 }],
});

const CR = "Reprodução · RFTV / Record";
const Cr: React.FC<{ t?: string }> = ({ t = CR }) => <div style={{ position: "absolute", right: 120, top: 1262, fontFamily: SANS, fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;

// foto emoldurada sobre ela mesma desfocada
const Foto: React.FC<{ src: string; r: [number, number]; w?: number; h?: number; top?: number; pos?: string; z?: [number, number]; rot?: number }> =
  ({ src, r, w = 760, h = 1000, top = 300, pos = "50% 35%", z = [1.0, 1.1], rot = 0 }) => {
  const { t } = useT();
  const k = lin(t, r[0], r[1], Easing.linear);
  const file = staticFile(`img/${src}.jpg`);
  return <>
    <AbsoluteFill><Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.35) saturate(0.8)", transform: "scale(1.3)" }} /></AbsoluteFill>
    <div style={{ position: "absolute", left: (1080 - w) / 2, top, width: w, height: h, overflow: "hidden", transform: `rotate(${rot}deg)`, border: "10px solid #D9D2C0", boxSizing: "border-box", boxShadow: "0 30px 90px rgba(0,0,0,0.9)" }}>
      <Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${z[0] + (z[1] - z[0]) * k})` }} />
    </div>
    <Cr />
  </>;
};
// vídeo de reportagem em caixa (para recortes quadrados), com ele desfocado ao fundo
const Caixa: React.FC<{ src: string; r0: number; dur: number; from?: number; ar?: number; top?: number }> = ({ src, r0, dur, from = 0, ar = 1080 / 920, top = 330 }) => {
  const w = 1000, h = w / ar;
  return <>
    <Clip src={src} r0={r0} from={from} dur={dur} a={0.65} zoom={[1.3, 1.36]} />
    <div style={{ position: "absolute", left: 40, top, width: w, height: h, overflow: "hidden", outline: "3px solid rgba(255,255,255,0.85)", boxShadow: "0 30px 80px rgba(0,0,0,0.85)" }}>
      <Clip src={src} r0={r0} from={from} dur={dur} a={0} zoom={[1.0, 1.06]} />
    </div>
    <Cr />
  </>;
};

// ── GANCHO: o áudio real, num tocador de mensagem de voz ──
const FALAS: [number, number, string][] = [
  [0.3, 2.4, "Moleque, eu juro pra você que eu não tô muito bêbado."],
  [2.4, 3.6, "É que a situação é desesperadora!"],
  [3.6, 8.85, "Eu não sei como é essa casa que eu vim parar aqui, mas parece que a casa tem, sei lá…"],
  [8.85, 10.14, "uma *coroa* dormindo."],
  [10.14, 11.8, "Outra tem uma *novinha* dormindo."],
  [11.8, 13.7, "O namorado da *novinha* eu não sei onde tá."],
  [13.7, 15.6, "O *marido da coroa* eu não sei onde tá."],
];
const DUR_AUDIO = 15.12;
const Tocador: React.FC<{ fim?: number; fixo?: number; top?: number }> = ({ fim = DUR_AUDIO, fixo, top = 1010 }) => {
  const { t } = useT();
  const p = fixo ?? Math.min(1, Math.max(0, t / fim));
  const seg = Math.floor((fixo !== undefined ? 0 : Math.min(t, fim)));
  const barras = 38;
  return <div style={{ position: "absolute", left: 90, right: 90, top, display: "flex", justifyContent: "flex-end" }}>
    <div style={{ width: 860, background: "#005C4B", borderRadius: "28px 8px 28px 28px", padding: "22px 26px 14px", boxShadow: "0 18px 50px rgba(0,0,0,0.6)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 92, height: 92, borderRadius: "50%", overflow: "hidden", flexShrink: 0, border: "3px solid #25D366" }}><Img src={staticFile("img/dc-sp.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }} /></div>
        <div style={{ width: 0, height: 0, borderTop: "26px solid transparent", borderBottom: "26px solid transparent", borderLeft: `40px solid #E9EDEF`, opacity: fixo !== undefined ? 1 : 0, position: "absolute" }} />
        <div style={{ fontSize: 54, color: "#E9EDEF", width: 44, textAlign: "center", fontFamily: SANS, fontWeight: 800 }}>{fixo !== undefined ? "▶" : "❚❚"}</div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 5, height: 80, position: "relative" }}>
          {Array.from({ length: barras }).map((_, i) => {
            const base = 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6));
            const tocada = i / barras < p;
            const vivo = tocada && i / barras > p - 0.05 ? 1 + 0.4 * Math.sin(t * 30 + i) : 1;
            return <div key={i} style={{ flex: 1, height: `${Math.min(100, base * 70 * vivo)}%`, borderRadius: 4, background: tocada ? "#53BDEB" : "rgba(233,237,239,0.45)" }} />;
          })}
          <div style={{ position: "absolute", left: `${p * 100}%`, top: "50%", width: 24, height: 24, marginLeft: -12, marginTop: -12, borderRadius: "50%", background: "#53BDEB" }} />
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, paddingLeft: 114, fontFamily: SANS, fontWeight: 600, fontSize: 26, color: "rgba(233,237,239,0.75)" }}>
        <span>0:{String(fixo !== undefined ? 15 : seg).padStart(2, "0")}</span><span>08:31 ✓✓</span>
      </div>
    </div>
  </div>;
};
const Gancho: React.FC = () => {
  const { t } = useT();
  const fala = FALAS.find(([a, b]) => t >= a && t < b);
  const kz = lin(t, 0, DUR_AUDIO, Easing.linear);
  return <>
    <AbsoluteFill style={{ background: "#0B141A" }} />
    {/* fundo: a própria foto, bem escura */}
    <AbsoluteFill style={{ opacity: 0.35 }}><Img src={staticFile("img/dc-sp.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(30px)" }} /></AbsoluteFill>
    {/* selo do topo */}
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", gap: 16, alignItems: "center" }}>
      <div style={{ background: C.lacre, color: C.osso, fontFamily: MONT, fontWeight: 800, fontSize: 40, padding: "6px 20px", letterSpacing: "0.04em" }}><span style={{ opacity: Math.floor(t * 2) % 2 ? 1 : 0.35 }}>●</span> ÁUDIO REAL</div>
      <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 30, color: C.osso, textShadow: SOMBRA }}>27 · 10 · 2018</div>
    </div>
    {/* foto do Daniel */}
    <div style={{ position: "absolute", left: 300, top: 390, width: 480, height: 590, overflow: "hidden", border: "8px solid #D9D2C0", boxShadow: "0 30px 80px rgba(0,0,0,0.9)", transform: "rotate(-2deg)" }}>
      <Img src={staticFile("img/dc-sp.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", transform: `scale(${1 + 0.08 * kz})` }} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 940, textAlign: "center" }}>
      <span style={{ background: C.preto, color: C.osso, fontFamily: MONT, fontWeight: 800, fontSize: 38, padding: "6px 18px" }}>DANIEL, JOGADOR DO SÃO BENTO</span>
    </div>
    <Tocador />
    {/* transcrição do áudio */}
    {fala && <div style={{ position: "absolute", left: 80, right: 170, top: 1330, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.2, color: C.osso, textShadow: "0 3px 14px rgba(0,0,0,0.95), 0 0 2px #000" }}>
      “{fala[2].split("*").map((s, i) => <span key={i} style={{ color: i % 2 ? C.verm : C.osso }}>{s}</span>)}”
    </div>}
    <Cr t="Áudio divulgado pela imprensa · Reprodução" />
  </>;
};

const Nome: React.FC<{ r: number; nome: string; cargo: string; top?: number }> = ({ r, nome, cargo, top = 1060 }) => {
  const { t } = useT();
  const k = lin(t, r - 0.05, r + 0.3, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 70, top, transform: `translateX(${(1 - k) * -60}px)`, opacity: k }}>
    <div style={{ background: C.lacre, color: C.osso, fontFamily: MONT, fontWeight: 800, fontSize: 50, padding: "8px 22px", display: "inline-block" }}>{nome}</div>
    <div style={{ background: "rgba(10,10,11,0.85)", color: C.osso, fontFamily: COURIER, fontWeight: 700, fontSize: 30, padding: "6px 22px", display: "table", marginTop: 4 }}>{cargo}</div>
  </div>;
};

export const DanielAudio: React.FC = () => (
  <Reel ctx={ctxDC}>
    <Plano r={[0, 15.6]} forte><Gancho /></Plano>

    {/* quem era Daniel */}
    <Plano r={[15.6, 19.2]}><Clip src="dc-bota" r0={15.6} dur={3.6} a={0.3} /><Rotulo r={16.4} texto="MANHÃ DE 27 DE OUTUBRO DE 2018" top={360} /><Cr /></Plano>
    <Plano r={[19.2, 24.9]}><Foto src="dc-rosto" r={[19.2, 24.9]} w={820} h={760} top={330} pos="60% 40%" />
      <Titulo r={21.7} top={1120} size={64}>POUCAS HORAS DEPOIS…</Titulo>
      <Carimbo r={23.3} texto="MORTO" y={1000} size={96} /></Plano>
    <Plano r={[24.9, 28.5]}><Foto src="dc-sp" r={[24.9, 28.5]} w={600} h={780} top={290} />
      <Nome r={25.0} nome="DANIEL CORRÊA FREITAS" cargo="24 anos · Juiz de Fora (MG)" top={1100} /></Plano>
    <Plano r={[28.5, 31.8]}><Clip src="dc-gol" r0={28.5} dur={3.3} a={0.3} /><Rotulo r={30.5} texto="BASE DO CRUZEIRO" top={360} /><Cr /></Plano>
    <Plano r={[31.8, 34.3]}><Clip src="dc-spfc" r0={31.8} dur={2.5} a={0.25} /><Faixa r={32.1} texto="BOTAFOGO" top={380} /><Faixa r={33.1} texto="SÃO PAULO" top={490} /><Cr /></Plano>
    <Plano r={[34.3, 37.3]}><Clip src="dc-chuteira" r0={34.3} dur={3} a={0.4} /><Titulo r={34.8} top={420} size={80}>LESÃO NO JOELHO</Titulo><Cr /></Plano>
    <Plano r={[37.3, 39.3]}><Clip src="dc-sbento" r0={37.3} dur={2} a={0.3} /><Faixa r={38.3} texto="SÃO BENTO · SOROCABA" top={380} size={56} /><Cr /></Plano>
    <Plano r={[39.3, 42.1]}><Foto src="dc-sp" r={[39.3, 42.1]} w={640} h={860} top={300} z={[1.12, 1.22]} pos="50% 25%" /><Titulo r={40.6} top={1110} size={62}>PAI DE UMA MENINA</Titulo></Plano>

    {/* a festa e a família */}
    <Plano r={[42.1, 45.0]}><Clip src="dc-festa" r0={42.1} dur={2.9} a={0.3} /><Titulo r={42.8} top={380} size={70}>26 DE OUTUBRO</Titulo><Contador r={44.0} ate={44.6} valor={18} sufixo=" ANOS" top={500} size={120} /><Cr /></Plano>
    <Plano r={[45.0, 48.0]}><Clip src="dc-allana3" r0={45.0} from={3} dur={3} a={0.2} /><Nome r={46.4} nome="ALLANA BRITTES" cargo="a aniversariante" /><Cr /></Plano>
    <Plano r={[48.0, 50.0]}><Clip src="dc-predio" r0={48.0} dur={2} a={0.35} /><Rotulo r={48.1} texto="CASA NOTURNA · CURITIBA" top={360} /><Cr /></Plano>
    <Plano r={[50.0, 53.6]}><Clip src="dc-curitiba" r0={50.0} dur={3.6} a={0.35} /><Titulo r={50.4} top={380} size={72}>DE MADRUGADA</Titulo><Rotulo r={51.8} texto="SÃO JOSÉ DOS PINHAIS · PR" top={500} /><Cr /></Plano>
    <Plano r={[53.6, 55.3]}><Caixa src="dc-corredor" r0={53.6} from={3} dur={1.7} /><Rotulo r={53.65} texto="A CASA DOS BRITTES" top={1150} /></Plano>
    <Plano r={[55.3, 58.6]}><Clip src="dc-cris" r0={55.3} dur={3.3} a={0.2} /><Nome r={57.0} nome="CRISTIANA BRITTES" cargo="a mãe" /><Cr /></Plano>
    <Plano r={[58.6, 63.5]}><Clip src="dc-ed1" r0={58.6} dur={4.9} a={0.2} /><Nome r={58.7} nome="EDISON BRITTES JÚNIOR" cargo="o pai · “Juninho Riqueza”" /><Cr /></Plano>

    {/* o quarto */}
    <Plano r={[63.5, 67.2]}><Caixa src="dc-casa" r0={63.5} dur={3.7} /><Rotulo r={63.6} texto="DANIEL BEBEU MUITO" top={1150} /><Rotulo r={65.4} texto="CRISTIANA FOI DORMIR" top={1200} cor={C.verm} /></Plano>
    <Plano r={[67.2, 70.5]}><Caixa src="dc-quarto" r0={67.2} dur={3.3} /><Faixa r={68.9} texto="O QUARTO DO CASAL" top={1150} size={60} /></Plano>
    <Plano r={[70.5, 75.0]}><Foto src="dc-selfie" r={[70.5, 75.0]} w={500} h={840} top={300} pos="50% 50%" rot={2} /><Rotulo r={73.6} texto="A SELFIE ENVIADA AOS AMIGOS" top={1180} /></Plano>
    <Plano r={[75.0, 79.7]}><Foto src="dc-zap" r={[75.0, 79.7]} w={600} h={830} top={300} z={[1.0, 1.25]} pos="40% 75%" /><Rotulo r={76.1} texto="AS MENSAGENS" top={1170} /></Plano>
    <Plano r={[79.7, 83.3]}><AbsoluteFill style={{ background: "#0B141A" }} /><Titulo r={79.8} top={560} size={64}>O ÁUDIO DO COMEÇO</Titulo><Tocador fixo={1} top={760} /><Rotulo r={80.2} texto="gravado nessa mesma manhã" top={1010} /></Plano>

    {/* o crime (sem detalhe gráfico) */}
    <Plano r={[83.3, 86.3]}><Caixa src="dc-porta" r0={83.3} dur={3} /><Titulo r={83.4} top={1150} size={64}>MINUTOS DEPOIS</Titulo></Plano>
    <Plano r={[86.3, 88.2]}><Caixa src="dc-casa" r0={86.3} from={6} dur={1.9} /><Rotulo r={86.3} texto="EDISON ENTRA NO QUARTO" top={1150} cor={C.verm} /></Plano>
    <Plano r={[88.2, 92.0]}><Clip src="dc-crischora" r0={88.2} dur={3.8} a={0.35} /><Rotulo r={88.3} texto="SEGUNDO A ACUSAÇÃO" top={360} /><Titulo r={89.8} top={430} size={70}>ESPANCADO NO QUARTO</Titulo><Cr /></Plano>
    <Plano r={[92.0, 95.8]}><Caixa src="dc-corredor" r0={92.0} from={1.5} dur={3.8} /><Titulo r={94.1} top={1150} size={62}>NO PORTA-MALAS DO CARRO</Titulo></Plano>
    <Plano r={[95.8, 98.8]}><Clip src="dc-mata" r0={95.8} dur={3} a={0.45} /><Rotulo r={97.2} texto="ÁREA DE MATA · SÃO JOSÉ DOS PINHAIS" top={380} /><Cr /></Plano>
    <Plano r={[98.8, 101.3]}><Clip src="dc-mata2" r0={98.8} dur={2.5} a={0.55} /><Fita r={99.2} y={760} rot={-6} /><Cr /></Plano>

    {/* a versão combinada */}
    <Plano r={[101.3, 104.0]}><Foto src="dc-rosto" r={[101.3, 104.0]} w={760} h={700} top={330} pos="60% 40%" /><Titulo r={102.4} top={1100} size={58}>A MÃE PERGUNTOU PELO FILHO</Titulo></Plano>
    <Plano r={[104.0, 111.0]}><Clip src="dc-allana3" r0={104.0} dur={7} a={0.3} /><Rotulo r={104.6} texto="A MENSAGEM FOI PRA ALLANA" top={360} /><Faixa r={108.0} texto="“ELE FOI EMBORA”" top={440} size={66} /><Cr /></Plano>
    <Plano r={[111.0, 115.8]}><Clip src="dc-curitiba" r0={111.0} dur={3.9} a={0.6} />
      <div style={{ position: "absolute", left: 60, top: 330, fontFamily: COURIER, fontWeight: 700, fontSize: 30, color: "#7CFFA8", textShadow: "0 1px 4px #000" }}>● CÂMERA · SHOPPING · 29/10/2018</div>
      <Titulo r={111.3} top={600} size={76}>A FAMÍLIA REUNIDA</Titulo><Rotulo r={114.2} texto="COM CONVIDADOS DA FESTA" top={720} /></Plano>
    <Plano r={[115.8, 124.4]}><Clip src="dc-curitiba-lento" r0={115.8} dur={8.6} a={0.7} />
      <Papel top={330} h={620} rot={-1.5}><Cabec sup="VERSÃO COMBINADA" titulo="O que iam contar" size={58} /><Linha r={117.6} texto="Daniel saiu sozinho," size={44} /><Linha r={119.6} texto="pelo portão." size={44} /></Papel>
      <Carimbo r={121.4} texto="DESMORONOU" y={820} size={84} />
      <Titulo r={122.6} top={1060} size={56}>UMA TESTEMUNHA FOI À POLÍCIA</Titulo></Plano>

    {/* confissão e júri */}
    <Plano r={[124.4, 127.6]}><Clip src="dc-ed2" r0={124.4} dur={3.2} a={0.3} /><Carimbo r={125.6} texto="CONFESSOU" y={420} size={88} /><Cr /></Plano>
    <Plano r={[127.6, 131.3]}><Clip src="dc-ed1" r0={127.6} from={2} dur={3.7} a={0.35} /><Rotulo r={127.7} texto="A VERSÃO DE EDISON:" top={360} /><Titulo r={129.3} top={420} size={60}>“TENTATIVA DE ESTUPRO”</Titulo><Cr /></Plano>
    <Plano r={[131.3, 135.4]}><Clip src="dc-justica" r0={131.3} dur={4.1} a={0.55} /><Rotulo r={131.4} texto="O DELEGADO DO CASO:" top={560} /><Titulo r={133.1} top={630} size={68}>SEM SINAL DE ESTUPRO</Titulo><Cr /></Plano>
    <Plano r={[135.4, 137.4]}><Clip src="dc-plenario" r0={135.4} dur={2} a={0.35} /><Titulo r={135.6} top={380} size={76}>JÚRI · MARÇO DE 2024</Titulo><Cr /></Plano>
    <Plano r={[137.4, 142.4]}><Clip src="dc-edjuri" r0={137.4} dur={5} a={0.3} /><Contador r={140.5} ate={141.2} valor={42} sufixo=" ANOS" top={380} size={150} cor={C.verm} /><Rotulo r={140.6} texto="EDISON BRITTES · CONDENADO" top={560} /><Cr /></Plano>
    <Plano r={[142.4, 145.6]}><Clip src="dc-crisjuri" r0={142.4} dur={3.2} a={0.3} /><Nome r={143.6} nome="CRISTIANA" cargo="absolvida do homicídio" /><Cr /></Plano>
    <Plano r={[145.6, 149.5]}><Clip src="dc-allana3" r0={145.6} from={2} dur={3.9} a={0.3} /><Nome r={146.1} nome="ALLANA" cargo="fraude processual e corrupção de menores" /><Cr /></Plano>
    <Plano r={[149.5, 155.5]}><Clip src="dc-justica" r0={149.5} dur={6} a={0.6} /><Rotulo r={150.4} texto="NO RECURSO:" top={600} /><Faixa r={153.6} texto="PUNIÇÃO EXTINTA" top={680} size={70} /><Rotulo r={154.0} texto="o prazo já tinha passado" top={800} /><Cr /></Plano>
    <Plano r={[155.5, 158.0]}><Clip src="dc-rapazes" r0={155.5} dur={2.5} a={0.3} /><Rotulo r={155.6} texto="OS OUTROS RÉUS" top={380} /><Faixa r={156.5} texto="ABSOLVIDOS" top={440} size={64} /><Cr /></Plano>

    {/* fim */}
    <Plano r={[158.0, 164.8]}><Foto src="dc-sp" r={[158.0, 164.8]} w={640} h={860} top={300} z={[1.0, 1.15]} pos="50% 25%" />
      <Grande r={158.3} top={1160} size={60}>Daniel deixou uma filha.</Grande></Plano>
    <Plano r={[164.8, 170]}><Foto src="dc-rosto" r={[164.8, 168.5]} w={760} h={700} top={330} pos="60% 40%" /><Titulo r={164.8} top={1100} size={58}>PRÓXIMO CASO NO PERFIL</Titulo></Plano>
  </Reel>
);
