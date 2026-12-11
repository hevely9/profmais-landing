import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { TH_FRAMES, ThamiresCab } from "./v/thamires";
// entrada isolada do cabeçalho Thamires
export const RootTH: React.FC = () => <>
  <Composition id="Thamires-Cab" component={ThamiresCab} durationInFrames={TH_FRAMES} fps={FPS} width={1080} height={1920} />
</>;
