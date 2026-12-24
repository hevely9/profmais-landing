import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { MariaConceicao, ctxMC } from "./v/mariaConceicao";
import { CapaMC } from "./v/capaMC";
export const RootMC: React.FC = () => (
  <>
  <Composition id="MariaConceicao" component={MariaConceicao} durationInFrames={ctxMC.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="CapaMC" component={CapaMC} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
