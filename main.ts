// VOLT STRIKERS — Lightning Cup — make.fun program/v1 entrypoint.
//
// The grader runs `node /bot/main.ts` (Node 22), no network, with a
// read-only repository at /bot, working directory /, a 10 second wall
// time limit, and an empty writable output directory. This program
// copies the self-contained game (game/) and the screenshots
// (screenshots/) into that output directory, then writes
// /output/dossier.json with buildDossier from the kit's vendored
// library (vendor/makefun-game.ts, copied unchanged from the kit).
// It uses only the Node standard library and makes no network
// requests. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Hand the game in: the whole game/ tree and the screenshots, as
// they stand in the repository, so the output can never drift from
// the files the entry was built from.
mkdirSync(outDir, { recursive: true });
cpSync(join(here, "game"), join(outDir, "game"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), {
    recursive: true,
  });
} else {
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the bytes; the
// other caps refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files in game/ or
// 48 MiB of game files in all, or a path under game/ over 1000
// bytes: game/ counts beside /output's own 1000-entry cap).
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}

if (process.exitCode !== 1) {
  console.log(`VOLT STRIKERS ready: game/, screenshots/ and dossier.json written to ${outDir}`);
}
