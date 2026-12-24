import { registerRoot, staticFile } from "remotion";
import { Root } from "./Root";
const ff = new FontFace("TikTokSans", `url(${staticFile("fonts/tiktok-sans-latin-600-normal.woff2")})`, { weight: "600" });
ff.load().then((f) => document.fonts.add(f));
registerRoot(Root);
