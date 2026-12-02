// The Microwave's Best Excuse — make.fun bounty
// u-bussines-alfie-the-microwave-s-best-excuse-d1275488
//
// The entry is one line: the excuse a microwave gives when it stops
// heating food but keeps spinning. The program writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output); it also tries to
// leave a copy in entry.txt next to this file for local checks, but
// that copy is best-effort — the grader mounts the repo read-only,
// so a failed local copy must never fail the run. Deterministic,
// self-contained: no network, no reads outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I spun your leftover pizza for three minutes at 2:47 a.m. and heated the plate, not the pizza \u2014 you poked the cold middle and sighed, but only the spinning part of me showed up.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check: the sealed scorer requires 1–280 characters of
// non-whitespace UTF-8 text on a single line. Refuse to write a
// broken entry rather than ship an invalid one.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 280 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`Entry fails the gate: ${ENTRY.length} chars`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

const here = dirname(fileURLToPath(import.meta.url));
// Best-effort local copy for manual checks. The grader mounts the
// repo read-only, so this write must never fail the run — the
// $MAKEFUN_OUTPUT_DIR write above is the only required output.
try {
  writeFileSync(join(here, "entry.txt"), ENTRY, "utf8");
} catch {
  // Ignore: the entry is already written to the grader output dir.
}

console.log(`Wrote ${ENTRY.length}-char entry to ${join(outputDir, "entry.txt")}`);
