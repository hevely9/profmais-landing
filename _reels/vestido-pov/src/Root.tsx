import { Composition } from "remotion";
import { Pov1, Pov2, Pov3, Pov4 } from "./Pov";
export const Root = () => (
  <>
    {[Pov1, Pov2, Pov3, Pov4].map((C, i) => (
      <Composition key={i} id={`Pov${i + 1}`} component={C} durationInFrames={192} fps={24} width={1080} height={1920} />
    ))}
  </>
);
