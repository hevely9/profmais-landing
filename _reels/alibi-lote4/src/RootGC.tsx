import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { CapaGC, Gercino, ctxGC } from "./v/gercino";
// entrada isolada (os outros casos dependem de mídias que não estão neste container)
export const RootGC: React.FC = () => <><Composition id="Gercino" component={Gercino} durationInFrames={ctxGC.TOTAL} fps={FPS} width={1080} height={1920} /><Composition id="Capa-GC" component={CapaGC} durationInFrames={1} fps={FPS} width={1080} height={1920} /></>;
