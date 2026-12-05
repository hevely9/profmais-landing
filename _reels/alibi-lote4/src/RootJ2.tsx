import React from "react";
import { Composition } from "remotion";
import { FPS } from "./kit";
import { Janaina2, ctxJ2 } from "./v/janaina2";
// entrada isolada (os outros casos dependem de mídias que não estão neste container)
export const RootJ2: React.FC = () => <Composition id="Janaina-Narrado" component={Janaina2} durationInFrames={ctxJ2.TOTAL} fps={FPS} width={1080} height={1920} />;
