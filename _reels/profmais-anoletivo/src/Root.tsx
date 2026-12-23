import React from "react";
import { Composition } from "remotion";
import { AnoLetivo, DUR } from "./AnoLetivo";
import { AnoLetivo2, DUR2 } from "./AnoLetivo2";
export const Root: React.FC = () => (
  <>
    <Composition id="AnoLetivo" component={AnoLetivo} durationInFrames={DUR} fps={30} width={1080} height={1920} />
    <Composition id="AnoLetivo2" component={AnoLetivo2} durationInFrames={DUR2} fps={30} width={1080} height={1920} />
  </>
);
