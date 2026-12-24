import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { DanielAudio, ctxDC } from "./v/danielAudio";
export const RootDC: React.FC = () => (
  <Composition id="DanielAudio" component={DanielAudio} durationInFrames={ctxDC.TOTAL} fps={FPS} width={1080} height={1920} />
);
