// main.ts — HomeLedger's hand-in program.
// Copies app/ and screenshots/ into the output directory and writes
// /output/dossier.json with buildDossier from vendor/makefun-frontend.ts.
// Node 22 standard library only; no network, no installs.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { buildDossier } from "./vendor/makefun-frontend.ts";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Start from a clean output directory so a stale file can never leak in.
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

// Hand in the site itself and its screenshots, exactly as they are.
cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });
cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });

// The dossier is built from the repository's own files, capped at 160 KiB
// of text, and written as the exact bytes buildDossier returns.
// Keeping the bytes untouched matters: the gate rebuilds the dossier
// itself and compares the two byte for byte.
const dossier = await buildDossier(root, { text_max_bytes: 163840 });
writeFileSync(join(outDir, "dossier.json"), dossier);
