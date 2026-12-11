import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { LOMOS, Lomotif, lomoFrames } from "./v/lomotif";
// entrada isolada: vídeos estilo Lomotif (sem áudio)
export const RootLM: React.FC = () => <>
  {LOMOS.map((c) => <Composition key={c.id} id={c.id} component={() => <Lomotif c={c} />} durationInFrames={lomoFrames(c)} fps={FPS} width={1080} height={1920} />)}
</>;
