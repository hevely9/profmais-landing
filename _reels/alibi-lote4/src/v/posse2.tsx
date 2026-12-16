import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import palavras from "../../public/palavras-go.json";
import { Carimbo, Faixa, Plano, Reel, TituloVivo, lin, mkCtx, useT } from "../kit";
import { Bloco, Card, Cita, Etapas, Mold, Nome, Numeros, Selo, Tarja } from "./tele";

// ÁLIBI · POSSE (GO), 12–16/12/2026 — Wemisley Pablo Soares Marcolino, 26, estudante de Agronomia (IF Goiano), morto em casa.
// Janaína Vieira Alves, 32, ex-namorada: SUSPEITA (se entregou em 16/12, preventiva). Sempre "suspeita".
// O vídeo do ataque gravado por vizinhos NÃO é usado. Vídeos do Mixkit = "imagem ilustrativa".
// Fontes: Metrópoles, g1/TV Anhanguera (via reproduções), O Popular, Portal 6, Blog Antônio Carlos, Mix Vale.
type Ws = { words: { text: string; start: number; end: number }[] };

export const ctxGO = mkCtx({
  caso: "", audio: "go-voz", words: (palavras as Ws).words, lead: 0, fimVozRaw: 157.7, final: "alibi", proximo: "NO PERFIL", cta: ["", ""], semHud: true,
  chave: /^(tcc|sábado|morto|polícia|posse|goiás|wemisley|agronomia|janaína|ciúme|terminar|fim|delegacia|socos|derrubado|14|discutir|embora|irmão|sair|faca|gravaram|15|facadas|desapareceu|anhanguera|luto|16|entregou|silêncio|preventiva|formosa)/i,
  sfx: [
    { src: "impacto", r: 0.0, vol: 0.55 }, { src: "whoosh", r: 3.08, vol: 0.4 }, { src: "impacto", r: 7.76, vol: 0.5 },
    { src: "whoosh", r: 51.26, vol: 0.4 }, { src: "impacto", r: 82.26, vol: 0.4 }, { src: "impacto", r: 104.58, vol: 0.5 },
    { src: "whoosh", r: 127.98, vol: 0.4 }, { src: "carimbo", r: 143.8, vol: 0.55 },
  ],
});

const WM = "Foto: reprodução · Metrópoles", IL = "Imagem ilustrativa · Mixkit";
const Cr: React.FC<{ t: string }> = ({ t }) => <div style={{ position: "absolute", right: 110, top: 1290, fontFamily: "Inter", fontWeight: 600, fontSize: 17, color: "rgba(236,231,220,0.6)", textShadow: "0 1px 4px #000" }}>{t}</div>;
const AR: Record<string, number> = { "go-wem": 1270 / 1706, "go-jan": 1270 / 1090, "go-mapa": 1280 / 1255 };
const CRS: Record<string, string> = { "go-wem": WM, "go-jan": WM, "go-mapa": "Mapa: Wikimedia Commons (adaptado)" };

// foto inteira na moldura (abaixo dos cartões de cima: 420–960)
const M: React.FC<{ s: string; r: [number, number]; z?: [number, number]; pb?: number }> = ({ s, z = [1.0, 1.02], ...p }) => <><Mold src={s} ar={AR[s]} pos="50% 50%" z={z} top={420} maxH={540} {...p} /><Cr t={CRS[s]} /></>;
// foto pequena no alto (330–620), textos de 650 para baixo
const Fu: React.FC<{ s: string; r: [number, number] }> = ({ s, r }) => <><Mold src={s} r={r} ar={AR[s]} pos="50% 50%" z={[1.0, 1.02]} top={330} maxH={290} /><Cr t={CRS[s]} /></>;

// vídeo ilustrativo inteiro numa moldura, fundo desfocado do próprio vídeo
const V: React.FC<{ v: string; r: [number, number]; top?: number; maxH?: number; de?: number }> = ({ v, r, top = 420, maxH = 540, de = 0 }) => {
  const { o } = useT();
  const from = Math.round(o(r[0]) * 30), dur = Math.max(1, Math.round((o(r[1]) - o(r[0])) * 30));
  let w = 1000, h = w / (16 / 9);
  if (h > maxH) { h = maxH; w = h * (16 / 9); }
  const src = staticFile(`vid/go-${v}.mp4`);
  return <>
    <Sequence from={from} durationInFrames={dur} layout="none">
      <AbsoluteFill><OffthreadVideo src={src} muted startFrom={Math.round(de * 30)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(36px) brightness(0.4)", transform: "scale(1.3)" }} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.85) 100%)" }} />
      <div style={{ position: "absolute", left: (1080 - w) / 2, top: top + (maxH - h) / 2, width: w, height: h, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.85)", outline: "3px solid rgba(255,255,255,0.85)" }}>
        <OffthreadVideo src={src} muted startFrom={Math.round(de * 30)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
    </Sequence>
    <Cr t={IL} />
  </>;
};
const Vu: React.FC<{ v: string; r: [number, number]; de?: number }> = (p) => <V {...p} top={330} maxH={290} />;

const Flash: React.FC<{ em: number[] }> = ({ em }) => {
  const { t, o } = useT();
  const v = Math.max(0, ...em.map((r) => { const d = t - o(r); return d >= 0 && d < 0.25 ? 1 - d / 0.25 : 0; }));
  return v > 0 ? <AbsoluteFill style={{ background: `rgba(255,255,255,${0.7 * v})` }} /> : null;
};
const Vermelho: React.FC<{ r: [number, number] }> = ({ r }) => {
  const { t, o } = useT();
  if (t < o(r[0]) || t >= o(r[1])) return null;
  const p = 0.3 + 0.22 * Math.abs(Math.sin(t * 5));
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(195,22,28,${p}) 100%)` }} />;
};

// boletim de ocorrência (representação do relato divulgado pela imprensa), linhas entram com a voz
const BO: React.FC<{ r: number; linhas: [number, string][] }> = ({ r, linhas }) => {
  const { t, o } = useT();
  const k = lin(t, o(r), o(r) + 0.4, Easing.out(Easing.cubic));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 120, right: 120, top: 650, background: "#f3efe4", padding: "22px 30px 26px", boxShadow: "0 20px 50px rgba(0,0,0,0.7)", opacity: k, transform: `translateY(${(1 - k) * 30}px) rotate(-1deg)` }}>
    <div style={{ fontFamily: "Courier New, monospace", fontWeight: 700, fontSize: 30, color: "#111", letterSpacing: "0.06em", borderBottom: "3px solid #111", paddingBottom: 8 }}>BOLETIM DE OCORRÊNCIA · 28/11</div>
    <div style={{ fontFamily: "Courier New, monospace", fontSize: 20, color: "#555", marginTop: 6 }}>relato da vítima, segundo a imprensa</div>
    {linhas.map(([lr, tx], i) => {
      const kk = lin(t, o(lr), o(lr) + 0.35);
      return <div key={i} style={{ marginTop: 14, fontFamily: "Courier New, monospace", fontWeight: 700, fontSize: 31, color: "#111", opacity: kk }}>— {tx}</div>;
    })}
  </div>;
};

const F = "Fontes: Polícia Civil de GO, Metrópoles, g1/TV Anhanguera, O Popular";
const blocos: Bloco[] = [
  { r: 0.0, sec: "CASO REAL · POSSE (GO)", txt: "Estudante de 26 anos é morto em casa", fonte: F },
  { r: 14.8, sec: "QUEM ERA ELE", txt: "Wemisley ia apresentar o TCC de Agronomia", fonte: F },
  { r: 31.18, sec: "O NAMORO", txt: "Segundo a família, ela não aceitava o fim", fonte: F },
  { r: 51.26, sec: "O BOLETIM", txt: "Duas semanas antes, ele denunciou agressão", fonte: F },
  { r: 64.24, sec: "12 DE DEZEMBRO", txt: "Ela foi até a casa dele, em Posse", fonte: F },
  { r: 106.28, sec: "A FUGA", txt: "A suspeita ficou quatro dias foragida", fonte: F },
  { r: 127.98, sec: "O CASO HOJE", txt: "Ela se entregou e teve a prisão decretada", fonte: F },
];

export const Posse2: React.FC = () => (
  <Reel ctx={ctxGO}>
    {/* GANCHO */}
    <Plano r={[0, 3.08]} forte>
      <M s="go-wem" r={[0, 3.08]} z={[1.03, 1.0]} />
      <TituloVivo top={985} size={62} destaque="TCC" linhas={[[["ELE", 0.0], ["IA", 0.26], ["APRESENTAR", 0.54], ["O", 1.12], ["TCC", 1.34]]]} />
    </Plano>
    <Plano r={[3.08, 6.02]} forte>
      <V v="28321" r={[3.08, 6.02]} de={2} />
      <TituloVivo top={985} size={66} destaque="MORTO" linhas={[[["NO", 3.08], ["SÁBADO,", 3.28], ["FOI", 4.06], ["MORTO", 4.24]]]} />
      <Card r={4.4} texto="DENTRO DE CASA" top={330} size={44} />
    </Plano>
    <Plano r={[6.02, 9.54]} forte>
      <V v="4727" r={[6.02, 9.54]} />
      <Card r={6.3} texto="DUAS SEMANAS ANTES" top={330} size={44} />
      <Faixa r={7.76} texto="ELE JÁ TINHA IDO À POLÍCIA" top={985} size={56} />
    </Plano>
    <Vermelho r={[0, 9.54]} />
    <Flash em={[0, 3.08, 6.02]} />

    {/* CONTEXTO */}
    <Plano r={[9.54, 14.8]}>
      <M s="go-mapa" r={[9.54, 14.8]} z={[1.0, 1.03]} />
      <Card r={9.6} texto="ISSO ACONTECEU DE VERDADE" top={330} size={44} />
      <Card r={12.4} texto="POSSE · NORDESTE DE GOIÁS" size={46} />
    </Plano>

    {/* QUEM ERA ELE */}
    <Plano r={[14.8, 18.6]}>
      <M s="go-wem" r={[14.8, 18.6]} />
      <Nome r={15.9} nome="WEMISLEY PABLO SOARES MARCOLINO" cargo="26 anos" />
    </Plano>
    <Plano r={[18.6, 22.46]}>
      <V v="10158" r={[18.6, 22.46]} />
      <Card r={19.0} texto="ESTUDANTE DE AGRONOMIA" top={330} size={44} />
      <Card r={20.4} texto="INSTITUTO FEDERAL GOIANO · POSSE" size={38} />
    </Plano>
    <Plano r={[22.46, 25.5]}>
      <V v="21589" r={[22.46, 25.5]} />
      <Card r={23.3} texto="ONDE JÁ TINHA FEITO UM CURSO TÉCNICO" size={36} />
    </Plano>
    <Plano r={[25.5, 31.18]}>
      <Vu v="28321" r={[25.5, 31.18]} de={8} />
      <Card r={25.5} texto="SEGUNDO A MÃE" top={660} size={40} />
      <Card r={26.9} texto="ELE TRABALHAVA" top={760} size={44} />
      <Faixa r={28.9} texto="LIBERADO PARA APRESENTAR O TCC" top={870} size={46} />
    </Plano>

    {/* O NAMORO */}
    <Plano r={[31.18, 36.62]}>
      <M s="go-jan" r={[31.18, 36.62]} />
      <Card r={32.3} texto="UMA VIZINHA" top={330} size={44} />
      <Nome r={33.4} nome="JANAÍNA VIEIRA ALVES" cargo="32 anos · suspeita" />
    </Plano>
    <Plano r={[36.62, 44.18]}>
      <Fu s="go-jan" r={[36.62, 44.18]} />
      <Etapas top={650} H={110} itens={[{ r: 36.7, t: "RELAÇÃO CONTURBADA", s: "segundo a polícia" }, { r: 39.8, t: "BRIGAS FREQUENTES", s: "entre os dois" }, { r: 42.4, t: "MUITO CIÚME", s: "segundo a mãe dele" }]} />
    </Plano>
    <Plano r={[44.18, 51.26]}>
      <Fu s="go-wem" r={[44.18, 51.26]} />
      <Card r={44.5} texto="ELE DECIDIU TERMINAR" top={660} size={44} />
      <Card r={46.4} texto="SEGUNDO A FAMÍLIA" top={770} size={38} />
      <Faixa r={47.6} texto="ELA NÃO ACEITAVA O FIM" top={870} size={54} />
    </Plano>

    {/* O BOLETIM */}
    <Plano r={[51.26, 54.78]}>
      <V v="4727" r={[51.26, 54.78]} de={5} />
      <Card r={51.4} texto="28 DE NOVEMBRO" top={330} size={48} />
      <Faixa r={53.1} texto="ELE FOI À DELEGACIA" top={985} size={60} />
    </Plano>
    <Plano r={[54.78, 64.24]}>
      <Fu s="go-wem" r={[54.78, 64.24]} />
      <BO r={54.9} linhas={[[57.36, "Terminei o relacionamento"], [59.5, "Ela não aceita a separação"], [61.5, "Levei socos e fui derrubado"]]} />
    </Plano>

    {/* 12 DE DEZEMBRO */}
    <Plano r={[64.24, 68.3]}>
      <Vu v="17764" r={[64.24, 68.3]} de={4} />
      <Numeros itens={[{ r: 64.24, v: 14, rot: "DIAS DEPOIS" }]} top={650} size={170} />
      <Card r={66.0} texto="SÁBADO · 12 DE DEZEMBRO" top={930} size={44} />
    </Plano>
    <Plano r={[68.3, 71.6]}>
      <M s="go-mapa" r={[68.3, 71.6]} />
      <Card r={68.3} texto="ELA FOI ATÉ A CASA DELE" top={330} size={42} />
      <Card r={69.9} texto="SETOR MORADA DO SOL · POSSE" size={42} />
    </Plano>
    <Plano r={[71.6, 77.36]}>
      <Fu s="go-jan" r={[71.6, 77.36]} />
      <Card r={71.7} texto="OS DOIS VOLTARAM A DISCUTIR" top={670} size={42} />
      <Card r={73.9} texto="SEGUNDO OS INVESTIGADORES" top={780} size={36} />
      <Faixa r={75.3} texto="ELA SE RECUSOU A IR EMBORA" top={880} size={50} />
    </Plano>
    <Plano r={[77.36, 81.82]}>
      <Fu s="go-wem" r={[77.36, 81.82]} />
      <Card r={77.4} texto="POUCO ANTES" top={670} size={44} />
      <Card r={80.1} texto="O IRMÃO CHAMOU ELE PARA SAIR" top={780} size={40} />
    </Plano>
    <Plano r={[81.82, 86.9]} forte>
      <M s="go-wem" r={[81.82, 86.9]} pb={0.3} />
      <Card r={83.1} texto="TINHA RECEIO DE DEIXÁ-LA SOZINHA NA CASA" top={330} size={32} />
      <Faixa r={82.26} texto="ELE NÃO FOI" top={985} size={66} />
    </Plano>

    {/* O CRIME (sem imagens do ataque) */}
    <Plano r={[86.9, 94.32]}>
      <Fu s="go-jan" r={[86.9, 94.32]} />
      <Card r={86.9} texto="TESTEMUNHAS" top={660} size={44} />
      <Card r={88.5} texto="VIRAM A MULHER GOLPEAR WEMISLEY" top={760} size={38} />
      <Card r={92.5} texto="E FUGIR A PÉ" top={860} size={44} />
    </Plano>
    <Plano r={[94.32, 100.4]}>
      <Vu v="24165" r={[94.32, 100.4]} />
      <Card r={94.4} texto="VIZINHOS GRAVARAM O ATAQUE" top={670} size={42} />
      <Card r={97.2} texto="AS IMAGENS ESTÃO NO INQUÉRITO" top={780} size={38} />
    </Plano>
    <Plano r={[100.4, 106.28]} forte>
      <M s="go-wem" r={[100.4, 106.28]} pb={0.6} />
      <Card r={102.6} texto="SEGUNDO A POLÍCIA CIENTÍFICA" top={330} size={36} />
      <Faixa r={104.58} texto="15 FACADAS" top={985} size={80} />
    </Plano>
    <Vermelho r={[100.4, 106.28]} />
    <Flash em={[104.58]} />

    {/* A FUGA E A DESPEDIDA */}
    <Plano r={[106.28, 110.26]}>
      <M s="go-jan" r={[106.28, 110.26]} />
      <Card r={106.4} texto="PRINCIPAL SUSPEITA" top={330} size={44} />
      <Faixa r={108.4} texto="DESAPARECEU" top={985} size={66} />
    </Plano>
    <Plano r={[110.26, 114.4]}>
      <V v="24165" r={[110.26, 114.4]} de={10} />
      <Card r={110.3} texto="A POLÍCIA PROCURAVA POR ELA" top={330} size={40} />
      <Card r={112.8} texto="A FAMÍLIA SE DESPEDIA" size={46} />
    </Plano>
    <Plano r={[114.4, 122.08]}>
      <Fu s="go-wem" r={[114.4, 122.08]} />
      <Card r={114.4} texto="A MÃE, MARCELA, À TV ANHANGUERA" top={660} size={36} />
      <Cita r={117.76} texto="Infelizmente, meu filho não vai poder apresentar o TCC na quarta-feira." quem="MARCELA, MÃE DE WEMISLEY" top={760} size={44} />
    </Plano>
    <Plano r={[122.08, 127.98]}>
      <V v="21589" r={[122.08, 127.98]} de={8} />
      <Card r={122.3} texto="INSTITUTO FEDERAL GOIANO" top={330} size={42} />
      <Card r={124.4} texto="NOTA DE LUTO" size={50} />
    </Plano>

    {/* A PRISÃO */}
    <Plano r={[127.98, 131.78]}>
      <V v="17764" r={[127.98, 131.78]} de={14} />
      <Card r={128.1} texto="QUARTA-FEIRA · 16/12" top={330} size={46} />
      <Faixa r={130.2} texto="O DIA DA APRESENTAÇÃO" top={985} size={56} />
    </Plano>
    <Plano r={[131.78, 135.64]}>
      <M s="go-jan" r={[131.78, 135.64]} />
      <Card r={132.2} texto="ELA SE ENTREGOU" top={330} size={46} />
      <Card r={133.9} texto="ACOMPANHADA DE UM ADVOGADO" size={40} />
    </Plano>
    <Plano r={[135.64, 140.66]}>
      <Fu s="go-jan" r={[135.64, 140.66]} />
      <Card r={135.7} texto="SEGUNDO A POLÍCIA" top={670} size={42} />
      <Faixa r={137.4} texto="NÃO HÁ DÚVIDA: É ELA NO VÍDEO" top={780} size={46} />
    </Plano>
    <Plano r={[140.66, 143.22]}>
      <Fu s="go-jan" r={[140.66, 143.22]} />
      <Card r={140.7} texto="NO INTERROGATÓRIO" top={700} size={44} />
      <Faixa r={141.4} texto="FICOU EM SILÊNCIO" top={810} size={60} />
    </Plano>
    <Plano r={[143.22, 148.94]}>
      <M s="go-jan" r={[143.22, 148.94]} pb={0.3} />
      <Card r={146.5} texto="PRESÍDIO FEMININO DE FORMOSA" top={330} size={38} />
      <Carimbo r={143.8} texto="PRISÃO PREVENTIVA" y={1035} size={70} rot={-4} />
    </Plano>
    <Plano r={[148.94, 157.7]}>
      <M s="go-wem" r={[148.94, 157.7]} z={[1.0, 1.04]} />
      <Card r={149.1} texto="A DEFESA DELA NÃO FOI LOCALIZADA" top={330} size={36} />
      <Card r={151.6} texto="O CASO SEGUE COM A POLÍCIA CIVIL DE GOIÁS" size={34} />
    </Plano>

    <Tarja blocos={blocos} fim={ctxGO.FIM_VOZ} />
    <Selo fim={ctxGO.FIM_VOZ} />
  </Reel>
);
