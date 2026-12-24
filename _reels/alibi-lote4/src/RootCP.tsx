import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { Campinas, ctxCP } from "./v/campinas";
export const RootCP: React.FC = () => (
  <Composition id="Campinas" component={Campinas} durationInFrames={ctxCP.TOTAL} fps={FPS} width={1080} height={1920} />
);
