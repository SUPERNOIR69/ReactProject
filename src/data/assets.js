// Bundled images, addressable by a stable key ("asset:<key>").
// Saved content stores the key, not the hashed build URL, so it survives rebuilds.
import { safeImageSrc } from "../lib/url";
import pushup from "../photo/pushup.png";
import pullup from "../photo/pullup.png";
import handstand from "../photo/handstand.png";
import planche from "../photo/planche.png";
import dips from "../photo/dips.png";
import aus from "../photo/aus.png";
import pike from "../photo/pike.png";
import tuck from "../photo/tuck.png";
import mu from "../photo/mu.png";
import fl from "../photo/fl.png";
import hf from "../photo/hf.png";
import lsit from "../photo/lsit.png";

export const ASSETS = { pushup, pullup, handstand, planche, dips, aus, pike, tuck, mu, fl, hf, lsit };

/** Turns "asset:pushup" into the bundled URL; other values must be safe URLs / data URIs. */
export function resolveImage(src) {
  if (!src) return "";
  if (src.startsWith("asset:")) return ASSETS[src.slice(6)] ?? "";
  return safeImageSrc(src);
}
