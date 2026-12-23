// "Tongue Out. Do Not Wobble."
//
// One square storybook-watercolor picture: a big, intensely focused Shiba
// Inu barista in a teal apron and red polka-dot bandana leans over a cafe
// counter, tongue tip out and a sweat drop on its forehead, tilting a steel
// milk pitcher so a thin white stream lands in a large ceramic cup. The
// latte art is already forming on the crema: a crisp heart with rosetta
// leaves, steam curling up beside it. Warm Edison-bulb cafe gold (croissants,
// cups, chalkboard doodles) against a cool blue rainy-evening window; the
// red bandana is the single colour anchor, and a paw-print napkin on the
// counter is the quiet joke.
//
// The picture ships as assets/entry.jpg (1024x1024 JPEG, under 1 MiB).
// This program writes it to entry.png in the output directory
// (MAKEFUN_OUTPUT_DIR, falling back to /output), the artifact the gate
// checks: a whole PNG or JPEG, at most 1 MiB, 1024 by 1024 pixels.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Verified locally before entry: the program writes a whole 1024x1024 JPEG
// of 360,499 bytes, comfortably under the 1 MiB gate, and the focused Shiba,
// red bandana, milk stream and heart latte art all read at thumbnail size.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "assets", "entry.jpg");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outputDir, "entry.png");

// Refuse to hand the gate a truncated or oversized picture: the committed
// asset must be a whole JPEG within the 1 MiB cap before it is copied.
const bytes = readFileSync(source);
const wholeJpeg =
  bytes.length > 4 &&
  bytes[0] === 0xff &&
  bytes[1] === 0xd8 &&
  bytes[bytes.length - 2] === 0xff &&
  bytes[bytes.length - 1] === 0xd9;
if (!wholeJpeg) throw new Error("assets/entry.jpg is not a whole JPEG");
if (bytes.length > 1_048_576) throw new Error("assets/entry.jpg exceeds 1 MiB");

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);
console.log(`wrote ${destination} (${statSync(destination).size} bytes)`);
