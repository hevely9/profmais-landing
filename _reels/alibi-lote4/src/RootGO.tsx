import React from "react";
import { Composition } from "remotion";
import { Goias, TOTAL_GO } from "./v/goias";
export const RootGO: React.FC = () => <Composition id="Goias" component={Goias} durationInFrames={TOTAL_GO} fps={30} width={1080} height={1920} />;
