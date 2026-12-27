import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { Raissa, ctxRA } from "./v/raissa";
import { CapaRA } from "./v/capaRA";
export const RootRA: React.FC = () => (
  <>
  <Composition id="Raissa" component={Raissa} durationInFrames={ctxRA.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="CapaRA" component={CapaRA} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
