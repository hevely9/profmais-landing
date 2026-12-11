import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { PL_FRAMES, Piloto } from "./v/piloto";
// entrada isolada do piloto "O Narrador"
export const RootPL: React.FC = () => <>
  <Composition id="Piloto" component={Piloto} durationInFrames={PL_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="Piloto-Teste-Voz" component={Piloto} durationInFrames={180} fps={FPS} width={1080} height={1920} defaultProps={{}} />
</>;
