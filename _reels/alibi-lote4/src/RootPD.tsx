import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { Padre, ctxPD } from "./v/padre";
import { CapaPD } from "./v/capaPadre";
// entrada isolada: caso padre Paulo Régis
export const RootPD: React.FC = () => <>
  <Composition id="Padre" component={Padre} durationInFrames={ctxPD.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="Capa-PD" component={CapaPD} durationInFrames={1} fps={FPS} width={1080} height={1920} />
</>;
