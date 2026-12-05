import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { CAB_FRAMES, CapaKT, Katia, KatiaCab, ctxKT } from "./v/katia";
// entrada isolada do caso Kátia
export const RootKT: React.FC = () => <>
  <Composition id="Katia" component={Katia} durationInFrames={ctxKT.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Katia-Cab" component={KatiaCab} durationInFrames={CAB_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="Capa-KT" component={CapaKT} durationInFrames={1} fps={FPS} width={1080} height={1920} />
</>;
