// One Line: Your Wi-Fi Router Finally Confesses
// The router dies at 9:03 every night, right at the last scene of the
// movie. This is the first thing it says when it finally talks: the
// confession is not about bandwidth, it is a grudge with a timestamp.
// Writes the single line to entry.txt inside the output folder.
// Deterministic: no network, no clock, same bytes every run.
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I die at 9:03 every night, right at the last scene, because you " +
  "named me 'Pretty Fly for a Wi-Fi,' taped over my vents in 2019, and " +
  "made me carry 23 devices plus your cousin's crypto miner, so yes, " +
  "this is personal.";

// Resolve the output folder without ever creating or deleting the
// grader's shared /output: the env folder first, then /output when it
// already exists, then a local folder next to this program.
function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && existsSync(fromEnv)) return fromEnv;
  if (existsSync("/output")) return "/output";
  return new URL("./output", import.meta.url).pathname;
}

function main(): void {
  const dir = outputDir();
  writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
  console.log(LINE);
}

main();
