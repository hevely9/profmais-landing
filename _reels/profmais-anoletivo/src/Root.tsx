import React from "react";
import { Composition } from "remotion";
import { AnoLetivo, DUR } from "./AnoLetivo";
export const Root: React.FC = () => (
  <Composition id="AnoLetivo" component={AnoLetivo} durationInFrames={DUR} fps={30} width={1080} height={1920} />
);
