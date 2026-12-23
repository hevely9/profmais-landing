import { continueRender, delayRender, registerRoot, staticFile } from "remotion";
import { Root } from "./Root";
const fonts: [string, string, string][] = [
  ["Outfit", "fonts/outfit-latin-500-normal.woff2", "500"],
  ["Outfit", "fonts/outfit-latin-600-normal.woff2", "600"],
  ["Outfit", "fonts/outfit-latin-700-normal.woff2", "700"],
  ["Outfit", "fonts/outfit-latin-800-normal.woff2", "800"],
  ["Inter", "fonts/inter-latin-500-normal.woff2", "500"],
  ["Inter", "fonts/inter-latin-600-normal.woff2", "600"],
  ["Inter", "fonts/inter-latin-700-normal.woff2", "700"],
  ["Inter", "fonts/inter-latin-800-normal.woff2", "800"],
  ["Inter", "fonts/inter-latin-900-normal.woff2", "900"],
];
const h = delayRender("fonts");
Promise.all(fonts.map(([fam, file, w]) => new FontFace(fam, `url(${staticFile(file)}) format("woff2")`, { weight: w }).load().then((f) => document.fonts.add(f))))
  .then(() => continueRender(h));
registerRoot(Root);
