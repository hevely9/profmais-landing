import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { Araceli, ctxAR } from "./v/araceli";
// entrada isolada: caso Araceli
export const RootAR: React.FC = () => <>
  <Composition id="Araceli" component={Araceli} durationInFrames={ctxAR.TOTAL} fps={FPS} width={1080} height={1920} />
</>;
