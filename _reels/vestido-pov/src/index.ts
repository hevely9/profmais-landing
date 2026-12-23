import { registerRoot, staticFile } from "remotion";
import { Root } from "./Root";
const fonts: [string, string, string, string][] = [
  ["Montserrat", "montserrat-latin-800-normal.woff2", "800", "normal"],
  ["Anton", "anton-latin-400-normal.woff2", "400", "normal"],
  ["Playfair", "playfair-display-latin-800-italic.woff2", "800", "italic"],
  ["Caveat", "caveat-latin-700-normal.woff2", "700", "normal"],
];
for (const [fam, file, weight, style] of fonts) {
  const ff = new FontFace(fam, `url(${staticFile("fonts/" + file)})`, { weight, style });
  ff.load().then((f) => document.fonts.add(f));
}
registerRoot(Root);
