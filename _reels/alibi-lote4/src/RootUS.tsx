import React from "react";
import { Composition, Still } from "remotion";
import { FPS } from "./kit";
import { FortHood, ctxFH } from "./v/fortHood";
import { CraigBell, ctxCB } from "./v/craigBell";
import { CapaUS } from "./v/capaUS";
import { Janaina3, ctxJ3 } from "./v/janaina3";
import { Lancini, ctxJL } from "./v/lancini";
import { AnaSophia, ctxAS } from "./v/anaSophia";
import { Priscila, ctxPB } from "./v/priscila";
import { BoaVista, ctxBV } from "./v/boavista";
import { Danilo, ctxDN } from "./v/danilo";
import { Nikko, ctxNJ } from "./v/nikko";
import { Ceasa, ctxCE } from "./v/ceasa";
import { Torre, TOTAL_TR } from "./v/torre";
import { Kremer, TOTAL_KR } from "./v/kremer";
import { Posse, TOTAL_GO } from "./v/posse";
import { Incendio, ctxIC } from "./v/incendio";
import { Olinda, ctxOL } from "./v/olinda";
import { Posse2, ctxGO } from "./v/posse2";
import { OlindaNoticia, TOTAL_OLN } from "./v/olinda-noticia";
import { STORIES, Story } from "./v/stories";
import { Nilza, ctxNI } from "./v/nilza";
import { Davi, ctxDV } from "./v/davi";
import { Gazolla, TOTAL_GZ } from "./v/gazolla";
import { CarTele } from "./v/cartele";
import { Sandy, TOTAL_SH } from "./v/sandy";
// entrada isolada: casos dos EUA (Fort Hood e Craig Bell), formato telejornal
const fh = { img: "us-fh-army1", pos: "50% 20%", topo: "17 ANOS DEPOIS", linha: "O atirador de Fort Hood foi fuzilado no mesmo lugar do ataque." };
const cb = { img: "us-cb-bell4", pos: "50% 20%", topo: "DE FOLGA", linha: "O chefe de polícia flagrou ladrões na porta de casa." };
const j3 = { img: "j2-f1", pos: "50% 22%", topo: "SEIS PRESOS", linha: "A polícia diz que a morte da Janaína foi planejada por um grupo." };
const bv = { img: "bv-risoleide", pos: "50% 25%", topo: "ELA TINHA MEDIDA PROTETIVA", linha: "Mulher e irmão mortos a facão em Boa Vista (RR)." };
const cbv = (id: string, p: React.ComponentProps<typeof CarTele>) => <Composition id={id} component={CarTele as React.FC<any>} defaultProps={p} durationInFrames={1} fps={FPS} width={1080} height={1920} />;
const G1 = "Reprodução · g1 RR / arquivo pessoal";
const pb = { img: "pb-vitorufc", pos: "50% 15%", topo: "22 ANOS SEM RESPOSTA", linha: "A irmã de Vitor Belfort saiu para almoçar e sumiu." };
const jl = { img: "jl-capa", pos: "50% 30%", topo: "NO LUGAR DA FILHA", linha: "Condenada a 30 anos, ela saiu da prisão com a roupa da filha de 15." };
export const RootUS: React.FC = () => <>
  <Composition id="FortHood" component={FortHood} durationInFrames={ctxFH.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="CraigBell" component={CraigBell} durationInFrames={ctxCB.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Janaina3" component={Janaina3} durationInFrames={ctxJ3.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Capa-J3" component={CapaUS} defaultProps={j3} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="Capa34-J3" component={CapaUS} defaultProps={{ ...j3, h: 1440 }} durationInFrames={1} fps={FPS} width={1080} height={1440} />
  <Composition id="Capa-FH" component={CapaUS} defaultProps={fh} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="Capa-CB" component={CapaUS} defaultProps={cb} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="Capa34-FH" component={CapaUS} defaultProps={{ ...fh, h: 1440 }} durationInFrames={1} fps={FPS} width={1080} height={1440} />
  <Composition id="Capa34-CB" component={CapaUS} defaultProps={{ ...cb, h: 1440 }} durationInFrames={1} fps={FPS} width={1080} height={1440} />
  <Composition id="AnaSophia" component={AnaSophia} durationInFrames={ctxAS.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Lancini" component={Lancini} durationInFrames={ctxJL.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Capa-JL" component={CapaUS} defaultProps={jl} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="Capa34-JL" component={CapaUS} defaultProps={{ ...jl, h: 1440 }} durationInFrames={1} fps={FPS} width={1080} height={1440} />
  {cbv("Car-BV-1", { img: "bv-risoleide", ar: 2600 / 2001, pos: "50% 30%", n: 1, total: 4, hora: "SÁB 12/12 · BOA VISTA (RR)", sec: "URGENTE · RORAIMA", credito: "Reprodução · g1 RR", size: 78, linhas: [{ t: "Ela tinha" }, { t: "MEDIDA PROTETIVA", d: true }, { t: "contra o ex." }], sub: "Risoleide da Silva Alho, 32 anos." })}
  {cbv("Car-BV-2", { img: "bv-suspeito", ar: 1632 / 1974, pos: "50% 30%", n: 2, total: 4, hora: "O SUSPEITO · 31 ANOS", sec: "O EX-COMPANHEIRO", credito: G1, linhas: [{ t: "Ele usava" }, { t: "TORNOZELEIRA", d: true }, { t: "eletrônica." }], sub: "E já cumpria pena por outros crimes, segundo a SESP." })}
  {cbv("Car-BV-3", { img: "bv-facao", ar: 1000 / 756, n: 3, total: 4, hora: "SÁB · 10H15", sec: "DISTRITO INDUSTRIAL", credito: G1, linhas: [{ t: "Pulou o muro" }, { t: "COM UM FACÃO", d: true }, { t: "e invadiu a casa." }], sub: "Risoleide estava com o irmão, Luiz Carlos, 34." })}
  {cbv("Car-BV-4", { img: "bv-preso", ar: 1632 / 1974, pos: "50% 25%", n: 4, total: 4, hora: "PRESO NA MESMA NOITE", sec: "A VIRADA", credito: G1, size: 76, linhas: [{ t: "Mas o primeiro" }, { t: "a ser atacado" }, { t: "NÃO ERA ELA.", d: true }], final: { pergunta: "Quer saber por quê?", palavra: "RORAIMA", resto: "que a reportagem completa vai pro perfil." } })}
  {cbv("Car-LV-1", { img: "lv-apolo", ar: 1280 / 938, n: 1, total: 4, hora: "DOM 19/10/2025 · 9H30", sec: "LOUVRE · PARIS", credito: "Foto: Wilfredor · Wikimedia Commons (CC0)", size: 74, linhas: [{ t: "Roubaram as joias" }, { t: "da coroa francesa em" }, { t: "7 MINUTOS", d: true }], sub: "Numa manhã de domingo, com o museu aberto." })}
  {cbv("Car-LV-2", { img: "lv-elevador", ar: 1280 / 1707, n: 2, total: 4, hora: "CAIS DO RIO SENA", sec: "A ENTRADA", credito: "Foto: HaT59 · Wikimedia Commons (CC0)", size: 78, linhas: [{ t: "Subiram até a janela" }, { t: "num ELEVADOR", d: true }, { t: "DE MUDANÇA", d: true }], sub: "Vestidos de operários, cortaram o vidro com uma serra de disco." })}
  {cbv("Car-LV-3", { img: "lv-brincos", ar: 880 / 1260, n: 3, total: 4, hora: "GALERIA DE APOLO", sec: "O QUE LEVARAM", credito: "Foto: Shonagon · Wikimedia Commons (CC0)", size: 80, linhas: [{ t: "8 joias avaliadas em" }, { t: "€ 88 MILHÕES", d: true }], sub: "Entre elas, estes brincos de esmeralda da imperatriz Maria Luísa." })}
  {cbv("Car-LV-4", { img: "lv-apolo2", ar: 1240 / 1036, n: 4, total: 4, hora: "A FUGA", sec: "O DESFECHO", credito: "Foto: Wilfredor · Wikimedia Commons (CC0)", size: 76, linhas: [{ t: "Na fuga, eles" }, { t: "deixaram cair" }, { t: "A COROA DA", d: true }, { t: "IMPERATRIZ.", d: true }], sub: "Ela foi achada danificada perto do museu. As outras 7 joias ainda não foram recuperadas.", fim: "Segue o Álibi pra mais casos reais." })}
  <Composition id="BoaVista" component={BoaVista} durationInFrames={ctxBV.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Danilo" component={Danilo} durationInFrames={ctxDN.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Nikko" component={Nikko} durationInFrames={ctxNJ.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Ceasa" component={Ceasa} durationInFrames={ctxCE.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Torre" component={Torre} durationInFrames={TOTAL_TR} fps={FPS} width={1080} height={1920} />
  <Composition id="Kremer" component={Kremer} durationInFrames={TOTAL_KR} fps={FPS} width={1080} height={1920} />
  <Composition id="Posse" component={Posse} durationInFrames={TOTAL_GO} fps={FPS} width={1080} height={1920} />
  <Composition id="Incendio" component={Incendio} durationInFrames={ctxIC.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="PosseNarrado" component={Posse2} durationInFrames={ctxGO.TOTAL} fps={FPS} width={1080} height={1920} />
  {Object.entries(STORIES).map(([id, p]) => <Still key={id} id={id} component={Story} defaultProps={p} width={1080} height={1920} />)}
  <Composition id="Nilza" component={Nilza} durationInFrames={ctxNI.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Davi" component={Davi} durationInFrames={ctxDV.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Gazolla" component={Gazolla} durationInFrames={TOTAL_GZ} fps={FPS} width={1080} height={1920} />
  <Composition id="Sandy" component={Sandy} durationInFrames={TOTAL_SH} fps={FPS} width={1080} height={1920} />
  <Composition id="OlindaNoticia" component={OlindaNoticia} durationInFrames={TOTAL_OLN} fps={FPS} width={1080} height={1920} />
  <Composition id="Olinda" component={Olinda} durationInFrames={ctxOL.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Capa-BV" component={CapaUS} defaultProps={bv} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="Capa34-BV" component={CapaUS} defaultProps={{ ...bv, h: 1440 }} durationInFrames={1} fps={FPS} width={1080} height={1440} />
  <Composition id="Priscila" component={Priscila} durationInFrames={ctxPB.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Capa-PB" component={CapaUS} defaultProps={pb} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="Capa34-PB" component={CapaUS} defaultProps={{ ...pb, h: 1440 }} durationInFrames={1} fps={FPS} width={1080} height={1440} />
</>;
