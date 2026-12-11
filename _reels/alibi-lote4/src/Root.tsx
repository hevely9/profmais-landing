import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { CapaBusca, CapaCoringa, CapaSerie } from "./capaSerie";
import { Slide } from "./carrossel";
import { carrosseis2 } from "./car2-dados";
import { carrosselAndreas } from "./car-andreas";
import { Parte1, Parte2, Parte3, ctx1, ctx2, ctx3 } from "./v/riggs";
import { Natalee, ctxN } from "./v/natalee";
import { Suzane, ctxS } from "./v/suzane";
import { Karen, ctxK } from "./v/karen";
import { Criciuma, ctxC } from "./v/criciuma";
import { Gardner, ctxG } from "./v/gardner";
import { McKellar, ctxM } from "./v/mckellar";
import { Megan, ctxMe } from "./v/megan";
import { CapaKuka, Kuka, ctxKu } from "./v/kuka";
import { Antuerpia, CapaAntu, ctxAn } from "./v/antuerpia";
import { CorteGloria, GLORIA_TOTAL } from "./v/corte-gloria";
import { CapaDp30, CorteGloria2, GLORIA2_TOTAL } from "./v/corte-gloria2";
import { Janaina, JANAINA_TOTAL } from "./v/janaina";
import { Janaina2, ctxJ2 } from "./v/janaina2";
import { CapaSob, SobInvestigacao, SOB_TOTAL } from "./v/sobinv";
import { EditEliza, ELIZA_TOTAL } from "./v/eliza";
import { MOLDURAS, LACO } from "./molduras";
import { Adesivo1, Adesivo2, Adesivo3 } from "./adesivos";
import { Maddie, MADDIE_TOTAL } from "./v/maddie";
import { FundoPerfil } from "./fundoPerfil";
import { AudioReal, VersaoFato, VoceResolveria } from "./series";
import { FundoCena, FundoLanterna } from "./fundoPerfil2";
import { Elize, ELIZE_TOTAL } from "./v/elize";
import { CapaSuz, Suz031, Suz032, SuzEditA, SuzEditB, SuzEditC, SUZ031_TOTAL, SUZ032_TOTAL, SUZEA_TOTAL, SUZEB_TOTAL, SUZEC_TOTAL } from "./v/suz";
import { CapaSob2, SobInvestigacao2, SOB2_TOTAL } from "./v/sobinv2";
import { Eloa, ctxEl } from "./v/eloa";
import { Trianon, ctxTri } from "./v/trianon";
import { Mangione, ctxMg } from "./v/mangione";
import { D4vd, ctxDv } from "./v/d4vd";
import { Susan, ctxSs } from "./v/susan";
import { Morin, ctxMo } from "./v/morin";
import { Buffalo, ctxBb } from "./v/buffalo";
import { Palmas, ctxPm } from "./v/palmas";
import { CriativoV1, CV1_TOTAL } from "./ads/criativoV1";
import { CriativoV2, CV2_TOTAL } from "./ads/criativoV2";
import { StoryTela, ST_TOTAL } from "./ads/storyTela";
import { UgcC1, U1_TOTAL_A, U1_TOTAL_B } from "./ads/ugcC1";

const comp = (id: string, c: React.FC, total: number) => <Composition id={id} component={c} durationInFrames={total} fps={FPS} width={1080} height={1920} />;
const capaC = (id: string, props: React.ComponentProps<typeof CapaCoringa>) => <Composition id={id} component={CapaCoringa as React.FC<any>} defaultProps={props} durationInFrames={1} fps={FPS} width={1080} height={1920} />;
const capaB = (id: string, props: React.ComponentProps<typeof CapaBusca>) => <Composition id={id} component={CapaBusca as React.FC<any>} defaultProps={props} durationInFrames={1} fps={FPS} width={1080} height={1920} />;
const slide = (id: string, props: React.ComponentProps<typeof Slide>) => <Composition id={id} component={Slide as React.FC<any>} defaultProps={props} durationInFrames={1} fps={FPS} width={1080} height={1920} />;
const capa = (id: string, props: React.ComponentProps<typeof CapaSerie>) => <Composition id={id} component={CapaSerie as React.FC<any>} defaultProps={props} durationInFrames={1} fps={FPS} width={1080} height={1920} />;
export const Root: React.FC = () => (
  <>
    {comp("Criativo-V1", CriativoV1, CV1_TOTAL)}
    {comp("Criativo-V1-v2", CriativoV2, CV2_TOTAL)}
    <Composition id="Story-Tela" component={StoryTela} durationInFrames={ST_TOTAL} fps={30} width={1080} height={1920} />
      <Composition id="UGC-C1-A" component={UgcC1 as React.FC<any>} defaultProps={{ hook: "A" }} durationInFrames={U1_TOTAL_A} fps={FPS} width={1080} height={1920} />
    <Composition id="UGC-C1-B" component={UgcC1 as React.FC<any>} defaultProps={{ hook: "B" }} durationInFrames={U1_TOTAL_B} fps={FPS} width={1080} height={1920} />
    {comp("015-P1", Parte1, ctx1.TOTAL)}
    {comp("015-P2", Parte2, ctx2.TOTAL)}
    {comp("015-P3", Parte3, ctx3.TOTAL)}
    {comp("016-Natalee", Natalee, ctxN.TOTAL)}
    {comp("018-Suzane", Suzane, ctxS.TOTAL)}
    {comp("018-Karen", Karen, ctxK.TOTAL)}
    {comp("019-Criciuma", Criciuma, ctxC.TOTAL)}
    {comp("020-Gardner", Gardner, ctxG.TOTAL)}
    {comp("021-McKellar", McKellar, ctxM.TOTAL)}
    {comp("026-Megan", Megan, ctxMe.TOTAL)}
    {comp("027-Kukaracha", Kuka, ctxKu.TOTAL)}
    {comp("028-Antuerpia", Antuerpia, ctxAn.TOTAL)}
    {comp("052-Eloa", Eloa, ctxEl.TOTAL)}
    {comp("053-Trianon", Trianon, ctxTri.TOTAL)}
    {comp("054-Mangione", Mangione, ctxMg.TOTAL)}
    {comp("Janaina-Narrado", Janaina2, ctxJ2.TOTAL)}
    {comp("D4vd", D4vd, ctxDv.TOTAL)}
    {comp("Susan", Susan, ctxSs.TOTAL)}
    {comp("Morin", Morin, ctxMo.TOTAL)}
    {comp("Buffalo", Buffalo, ctxBb.TOTAL)}
    {comp("Palmas", Palmas, ctxPm.TOTAL)}
    <Composition id="029-Gloria" component={CorteGloria} durationInFrames={GLORIA_TOTAL} fps={FPS} width={1080} height={1920} />
    <Composition id="030-Gloria2" component={CorteGloria2} durationInFrames={GLORIA2_TOTAL} fps={FPS} width={1080} height={1920} />
    <Composition id="Janaina" component={Janaina} durationInFrames={JANAINA_TOTAL} fps={FPS} width={1080} height={1920} />
    {comp("031-Suzane-irmao", Suz031, SUZ031_TOTAL)}
    {comp("032-Suzane-versao", Suz032, SUZ032_TOTAL)}
    {comp("Edit-Suz-A", SuzEditA, SUZEA_TOTAL)}
    {comp("Edit-Suz-B", SuzEditB, SUZEB_TOTAL)}
    {comp("Edit-Suz-C", SuzEditC, SUZEC_TOTAL)}
    {comp("Edit-Eliza", EditEliza, ELIZA_TOTAL)}
    <Composition id="Elize" component={Elize} durationInFrames={ELIZE_TOTAL} fps={FPS} width={1080} height={1920} />
    <Composition id="Fundo-Perfil" component={FundoPerfil as React.FC<any>} defaultProps={{ texto: true }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Fundo-Cena" component={FundoCena} durationInFrames={1} fps={FPS} width={1920} height={1080} />
    <Composition id="Fundo-Lanterna" component={FundoLanterna} durationInFrames={1} fps={FPS} width={1920} height={1080} />
    <Composition id="Serie-AudioReal" component={AudioReal as React.FC<any>} durationInFrames={300} fps={FPS} width={1080} height={1920} />
    <Composition id="Serie-VersaoFato" component={VersaoFato as React.FC<any>} durationInFrames={300} fps={FPS} width={1080} height={1920} />
    <Composition id="Serie-VoceResolveria" component={VoceResolveria as React.FC<any>} durationInFrames={300} fps={FPS} width={1080} height={1920} />
    <Composition id="Maddie" component={Maddie} durationInFrames={MADDIE_TOTAL} fps={FPS} width={1080} height={1920} />
    <Composition id="Adesivo-1" component={Adesivo1} durationInFrames={1} fps={FPS} width={1000} height={520} />
    <Composition id="Adesivo-2" component={Adesivo2} durationInFrames={1} fps={FPS} width={1000} height={640} />
    <Composition id="Adesivo-3" component={Adesivo3} durationInFrames={1} fps={FPS} width={700} height={700} />
    <Composition id="Moldura-Dossie-verde" component={MOLDURAS.Dossie as React.FC<any>} defaultProps={{ modo: "verde" }} durationInFrames={LACO} fps={FPS} width={1080} height={1920} />
    <Composition id="Moldura-Dossie-png" component={MOLDURAS.Dossie as React.FC<any>} defaultProps={{ modo: "png" }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Moldura-Dossie-previa" component={MOLDURAS.Dossie as React.FC<any>} defaultProps={{ modo: "previa" }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Moldura-Fita-verde" component={MOLDURAS.Fita as React.FC<any>} defaultProps={{ modo: "verde" }} durationInFrames={LACO} fps={FPS} width={1080} height={1920} />
    <Composition id="Moldura-Fita-png" component={MOLDURAS.Fita as React.FC<any>} defaultProps={{ modo: "png" }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Moldura-Fita-previa" component={MOLDURAS.Fita as React.FC<any>} defaultProps={{ modo: "previa" }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Moldura-Cinema-verde" component={MOLDURAS.Cinema as React.FC<any>} defaultProps={{ modo: "verde" }} durationInFrames={LACO} fps={FPS} width={1080} height={1920} />
    <Composition id="Moldura-Cinema-png" component={MOLDURAS.Cinema as React.FC<any>} defaultProps={{ modo: "png" }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Moldura-Cinema-previa" component={MOLDURAS.Cinema as React.FC<any>} defaultProps={{ modo: "previa" }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Capa-Janaina" component={CapaSuz as React.FC<any>} defaultProps={{ img: "jan/f3", pos: "50% 14%", l1: "O ÚLTIMO REGISTRO DE JANAÍNA", l2: "ELA NUNCA MAIS VOLTOU", sub: "Terapeuta ocupacional · Valença (BA)" }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Capa-Eliza" component={CapaSuz as React.FC<any>} defaultProps={{ img: "eliza-capa", pos: "50% 30%", l1: "ELA AVISOU.", l2: "NINGUÉM OUVIU.", sub: "Eliza Samudio, 25 anos." }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Capa-031" component={CapaSuz as React.FC<any>} defaultProps={{ img: "s-netflix-suzane", pos: "50% 22%", l1: "ELA FALA DO IRMÃO", l2: "“NÃO ERA PRA TER SIDO ASSIM”", sub: "Suzane von Richthofen, 2026.", n: "Nº 031" }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Capa-032" component={CapaSuz as React.FC<any>} defaultProps={{ img: "c2-suz-hoje", pos: "50% 30%", l1: "“NÃO FUI EU QUE FIZ”", l2: "O QUE AS PROVAS DIZEM", sub: "A versão de Suzane, 24 anos depois.", n: "Nº 032" }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Capa-Edit-A" component={CapaSuz as React.FC<any>} defaultProps={{ img: "s-suzane-escoltada", pos: "50% 40%", l1: "“NADA A DECLARAR”", l2: "UMA PESSOA MUITO FRIA", sub: "A pergunta que ela não respondeu." }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Capa-Edit-B" component={CapaSuz as React.FC<any>} defaultProps={{ img: "c2-suz-grade", pos: "50% 30%", l1: "“ELA SEDUZIU O PROMOTOR”", l2: "SUZANE NA PRISÃO", sub: "O que diz quem conviveu com ela." }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Capa-Edit-C" component={CapaSuz as React.FC<any>} defaultProps={{ img: "c2-suz-daniel", pos: "50% 40%", l1: "ELE MATOU OS PAIS DELA", l2: "A SUZANE DE ANTIGAMENTE", sub: "Daniel Cravinhos, 2002." }} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Capa-030" component={CapaDp30} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Capa-028-Antuerpia" component={CapaAntu} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Capa-027-Kukaracha" component={CapaKuka} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    {comp("Publi-SobInvestigacao", SobInvestigacao, SOB_TOTAL)}
    <Composition id="Capa-Publi-Sob" component={CapaSob} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    {comp("Publi-Sob-2", SobInvestigacao2, SOB2_TOTAL)}
    <Composition id="Capa-Publi-Sob-2" component={CapaSob2} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    {capaB("Capa-052-Eloa", { caso: "Nº 052", topo: "el-netflix", posTopo: "12% 62%", img: "c2-eloa", pos: "55% 0%", selo: ["ÁUDIO REAL", "CASO ELOÁ"], linhas: [{ t: "NÃO ERA", size: 120 }, { t: "A POLÍCIA", destaque: true, size: 120 }] })}
    {capaB("Capa-026", { caso: "Nº 026", topo: "mm-megan", posTopo: "50% 30%", img: "mm-josh", pos: "35% 50%", selo: ["EUA · 2006", "CASO REAL"], linhas: [{ t: "O NAMORADO", size: 116 }, { t: "DA INTERNET", size: 104 }, { t: "NUNCA EXISTIU", destaque: true, size: 96 }] })}
    {capaB("Capa-025", { caso: "Nº 025", topo: "mk-casal", posTopo: "50% 35%", img: "mk-gemeos", pos: "50% 30%", selo: ["ESCÓCIA", "CASO REAL"], linhas: [{ t: "O NAMORADO", size: 110 }, { t: "DO TINDER", size: 110 }, { t: "ERA UM ASSASSINO", destaque: true, size: 76 }] })}
    {carrosseis2()}
    {carrosselAndreas()}
    {slide("Car-Antuerpia-1", { img: "an-cofre", faixa: 330, tapa: [862, 100, 190, 80, "NETFLIX · 2025"], n: 1, total: 4, etiqueta: "ANTUÉRPIA · BÉLGICA · 2003", credito: "Reprodução · Netflix, “Stolen: Heist of the Century” (2025)", linhas: [{ t: "Ladrões esvaziaram o", size: 66 }, { t: "cofre mais protegido", size: 66 }, { t: "da capital mundial", size: 66 }, { t: "dos diamantes:", size: 66 }, { t: "US$ 100 MILHÕES", destaque: true, size: 84 }], sub: "em pedras, ouro e joias." })}
    {slide("Car-Antuerpia-2", { img: "an-entrada", faixa: 330, tapa: [862, 100, 190, 80, "NETFLIX · 2025"], n: 2, total: 4, etiqueta: "FEVEREIRO · 2003", credito: "Reprodução · Netflix, “Stolen: Heist of the Century” (2025)", linhas: [{ t: "Ninguém percebeu nada.", size: 64 }, { t: "Só descobriram na", size: 64 }, { t: "SEGUNDA-FEIRA", destaque: true, size: 80 }, { t: "quando abriram o cofre.", size: 64 }], sub: "Nada foi recuperado até hoje." })}
    {slide("Car-Antuerpia-3", { img: "an-lider", faixa: 330, tapa: [862, 100, 190, 80, "NETFLIX · 2025"], n: 3, total: 4, etiqueta: "O LÍDER", credito: "Reprodução · Netflix, “Stolen: Heist of the Century” (2025)", linhas: [{ t: "O líder era um", size: 70 }, { t: "italiano que fingia", size: 70 }, { t: "ser comerciante", size: 70 }, { t: "DE DIAMANTES", destaque: true, size: 78 }], sub: "Tinha sala no próprio prédio." })}
    {slide("Car-Antuerpia-4", { img: "an-fuga", faixa: 330, tapa: [862, 100, 190, 80, "NETFLIX · 2025"], n: 4, total: 4, etiqueta: "A FUGA", credito: "Reprodução · Netflix, “Stolen: Heist of the Century” (2025)", linhas: [{ t: "Era o roubo perfeito.", size: 64 }, { t: "Até que jogaram um", size: 64 }, { t: "SACO DE LIXO", destaque: true, size: 76 }, { t: "no meio do mato.", size: 64 }], final: { pergunta: "Quer saber o que tinha dentro?", palavra: "LIXO", resto: "que a história completa vai pro perfil." } })}
    {slide("Car-Grito-1", { img: "gr-grito", pos: "50% 30%", n: 1, total: 4, etiqueta: "OSLO · 1994", credito: "Reprodução · Munch, “O Grito” (1893), Galeria Nacional, Oslo · domínio público", linhas: [{ t: "Levaram o quadro", size: 84 }, { t: "mais famoso", size: 84 }, { t: "da Noruega em", size: 84 }, { t: "50 SEGUNDOS", destaque: true, size: 96 }] })}
    {slide("Car-Grito-2", { img: "gr-sala", pos: "50% 45%", n: 2, total: 4, etiqueta: "12/02/1994", credito: "Reprodução · “O Grito” na Galeria Nacional de Oslo", linhas: [{ t: "Era o dia da", size: 80 }, { t: "abertura das", size: 80 }, { t: "OLIMPÍADAS", destaque: true, size: 92 }], sub: "O país inteiro estava olhando pra TV." })}
    {slide("Car-Grito-3", { img: "gr-museu", pos: "50% 50%", n: 3, total: 4, etiqueta: "GALERIA NACIONAL", credito: "Reprodução · Galeria Nacional, Oslo", linhas: [{ t: "Dois homens", size: 82 }, { t: "encostaram uma", size: 82 }, { t: "ESCADA", destaque: true, size: 96 }, { t: "no museu.", size: 82 }], sub: "Quebraram a janela e arrancaram O Grito da parede." })}
    {slide("Car-Grito-4", { img: "gr-grito", pos: "52% 32%", zoom: 1.9, cinza: true, n: 4, total: 4, etiqueta: "O BILHETE", credito: "Reprodução · Munch, “O Grito” (1893), Galeria Nacional, Oslo · domínio público", linhas: [{ t: "No lugar,", size: 84 }, { t: "deixaram um", size: 84 }, { t: "BILHETE.", destaque: true, size: 100 }], final: { pergunta: "Quer saber o que estava escrito?", palavra: "BILHETE", resto: "que a história completa vai pro perfil." } })}
    {slide("Car-Janaina-1", { img: "jan-foto", n: 1, total: 4, etiqueta: "VALENÇA (BA) · 27/11", credito: "Reprodução · Balanço Geral BA (Record TV)", linhas: [{ t: "Ela entrou num", size: 84 }, { t: "carro branco.", size: 84 }, { t: "E NUNCA MAIS VOLTOU", destaque: true, size: 64 }], sub: "Janaína, terapeuta ocupacional." })}
    {slide("Car-Janaina-2", { img: "jan-valenca", pos: "50% 62%", n: 2, total: 4, etiqueta: "A CARONA", credito: "Valença (BA) · Foto: Swell73 / Wikimedia Commons · CC BY 4.0", linhas: [{ t: "A carona veio", size: 84 }, { t: "de uma", size: 84 }, { t: "“AMIGA”", destaque: true, size: 100 }], sub: "Uma mulher que ela mal conhecia ofereceu levar ela até a cidade vizinha." })}
    {slide("Car-Janaina-3", { img: "jan-dupla", n: 3, total: 4, etiqueta: "A INVESTIGAÇÃO", credito: "Reprodução · Balanço Geral BA (Record TV)", linhas: [{ t: "R$ 50 MIL", destaque: true, size: 110 }, { t: "pra armar uma", size: 80 }, { t: "emboscada.", size: 80 }], sub: "É o que a polícia suspeita. O ex-marido dela foi preso." })}
    {slide("Car-Janaina-4", { img: "jan-foto4", cinza: true, n: 4, total: 4, etiqueta: "A PERGUNTA", credito: "Reprodução · Balanço Geral BA (Record TV)", linhas: [{ t: "Mas quem pagou", size: 80 }, { t: "os R$ 50 MIL?", destaque: true, size: 90 }], final: { pergunta: "Quer saber o que a polícia já descobriu?", palavra: "VERDADE", resto: "que a história completa vai pro perfil." } })}
    {capaB("Capa-020-Gardner", { caso: "Nº 020", topo: "g-moldura3", posTopo: "50% 35%", img: "g-concert", pos: "50% 45%", selo: ["BOSTON · 1990", "CASO REAL"], linhas: [{ t: "US$ 500 MILHÕES", size: 104 }, { t: "EM 81", size: 120 }, { t: "MINUTOS", destaque: true, size: 124 }] })}
    {capaB("Capa-019-Criciuma", { caso: "Nº 019", topo: "cr-fuzil-carro", posTopo: "55% 25%", img: "cr-refens-capa", pos: "50% 30%", selo: ["CRICIÚMA (SC)", "IMAGENS REAIS"], linhas: [{ t: "30 HOMENS", size: 124 }, { t: "TOMARAM UMA", size: 100 }, { t: "CIDADE", destaque: true, size: 124 }] })}
    {capaB("Capa-018-Karen-A", { caso: "Nº 018", topo: "k-netflix-karen", posTopo: "50% 40%", img: "k-john-farda", pos: "50% 10%", selo: ["A SÉRIE DA", "NETFLIX"], linhas: [{ t: "KAREN READ", size: 128 }, { t: "CULPADA OU", size: 96 }, { t: "ARMAÇÃO?", destaque: true, size: 104 }] })}
    {capaB("Capa-018-Karen-B", { caso: "Nº 018", topo: "k-john-farda", posTopo: "50% 6%", img: "k-netflix-karen", pos: "50% 40%", selo: ["NOVA SÉRIE", "NETFLIX"], linhas: [{ t: "A HISTÓRIA REAL", size: 96 }, { t: "KAREN READ", destaque: true, size: 120 }] })}
    {capaC("Capa-D4vd", { caso: "", tag: "d4vd · CELESTE RIVAS", seloTop: 1590, coringa: "dv-oculos", posTopo: "50% 30%", img: "dv-corte", pos: "30% 50%", linhas: [{ t: "O QUE HAVIA" }, { t: "NO TESLA", destaque: true }, { t: "DO CANTOR" }] })}
    {capaC("Capa-Susan", { caso: "", tag: "SUSAN SMITH", seloTop: 1590, coringa: "ss-choro94", posTopo: "40% 30%", img: "ss-presa", pos: "50% 30%", linhas: [{ t: "ELA MENTIU" }, { t: "POR 9 DIAS", destaque: true }, { t: "NA TV" }] })}
    {capaC("Capa-Morin", { caso: "", tag: "MARGY PALM · FEAR NOT", seloTop: 1590, coringa: "mo-margy2", posTopo: "50% 25%", img: "mo-ficha", pos: "50% 30%", linhas: [{ t: "ELA FALOU" }, { t: "DE DEUS COM" }, { t: "O ASSASSINO", destaque: true }] })}
    {capaC("Capa-Buffalo", { caso: "", tag: "O SILÊNCIO DOS INOCENTES", seloTop: 1590, coringa: "bb-bill", posTopo: "50% 30%", img: "bb-gein", pos: "50% 40%", linhas: [{ t: "O BUFFALO BILL" }, { t: "EXISTIU" }, { t: "3 VEZES", destaque: true }] })}
    {capaC("Capa-Palmas", { caso: "", tag: "PALMAS (TO) · INVESTIGAÇÃO", seloTop: 1590, coringa: "pm-perd24", posTopo: "50% 30%", img: "pm-orig16", pos: "50% 40%", linhas: [{ t: "ELA PEDIU" }, { t: "PERDÃO" }, { t: "DEPOIS DISSO", destaque: true }] })}
    {capaC("Capa-018-Karen", { caso: "Nº 018", tag: null, seloTop: 1590, coringa: "k-casal", posTopo: "50% 0%", img: "k-karen-tribunal", pos: "40% 35%", linhas: [{ t: "MATOU" }, { t: "OU FOI" }, { t: "ARMAÇÃO?", destaque: true }] })}
    {capaC("Capa-018", { caso: "Nº 018", tag: null, seloTop: 1590, coringa: "s-casal", posTopo: "40% 25%", img: "s-netflix-suzane", pos: "50% 25%", linhas: [{ t: "O QUE A" }, { t: "NETFLIX", destaque: true }, { t: "NÃO MOSTROU" }] })}
    {capaC("Capa-016", { caso: "Nº 016", tag: null, seloTop: 1590, coringa: "n-natalee-yb", posTopo: "50% 20%", img: "n-joran-2023", pos: "50% 25%", linhas: [{ t: "ELE COBROU" }, { t: "US$ 25 MIL", destaque: true }, { t: "PELO CORPO" }] })}
    {capa("Capa-015-P1", { parte: "PARTE 1", img: "r-chantay-ng", pos: "50% 25%", linhas: [{ t: "O ASSASSINO" }, { t: "FOI AO VELÓRIO", destaque: true }], sub: "Chantay · Texas, 2016" })}
    {capa("Capa-015-P2", { parte: "PARTE 2", img: "r-snap-hunt", pos: "35% 35%", linhas: [{ t: "O DNA" }, { t: "DESENHOU", destaque: true }, { t: "O ROSTO" }], sub: "e alguém reconheceu" })}
    {capa("Capa-015-P3", { parte: "PARTE 3", img: "r-ryan-church", pos: "50% 18%", linhas: [{ t: "CONFESSOU" }, { t: "NA IGREJA", destaque: true }], sub: "na frente de todo mundo" })}
    {capaC("CapaC-015-P1", { parte: "PARTE 1", coringa: "cor-p1", img: "r-chantay-ng", pos: "50% 20%", linhas: [{ t: "O ASSASSINO" }, { t: "FOI AO VELÓRIO", destaque: true }] })}
    {capaC("CapaC-015-P2", { caso: "Nº 017", parte: "PARTE 2", coringa: "cor-p2", img: "r-snap-hunt", pos: "35% 25%", linhas: [{ t: "O DNA" }, { t: "DESENHOU", destaque: true }, { t: "O ROSTO" }] })}
    {capaC("CapaC-015-P3", { parte: "PARTE 3", coringa: "cor-p3", img: "r-ryan-church", pos: "50% 12%", linhas: [{ t: "CONFESSOU" }, { t: "NA IGREJA", destaque: true }] })}
  </>
);
