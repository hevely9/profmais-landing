import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { Patricia, ctxPA } from "./v/patricia";
import { CapaPA } from "./v/capaPA";
export const RootPA: React.FC = () => (
  <>
  <Composition id="Patricia" component={Patricia} durationInFrames={ctxPA.TOTAL} fps={FPS} width={1080} height={1920} />
  <Composition id="CapaPA" component={CapaPA} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
