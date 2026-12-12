// One-line entry for make.fun "Restart Required to Update: The Honest
// One-Line Popup". The grader runs this program (Node 22) and reads
// /output/entry.txt: it must be UTF-8 text of 1 to 199 characters, not only
// whitespace, exactly one line.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Restart required to install updates: your 40 unsaved tabs close in 10 minutes, mid-sentence. Don't worry — the update is vital. It makes the icon 2% bluer. We saved nothing.";

// Guard the gate: the entry is only valid as exactly one line under 200
// characters. Fail loudly instead of writing an entry the gate would refuse.
const lines = LINE.split("\n").filter((s) => s.trim().length > 0);
if (
  LINE.length < 1 ||
  LINE.length > 199 ||
  lines.length !== 1 ||
  LINE.trim() !== LINE
) {
  throw new Error(
    `invalid restart entry: ${LINE.length} chars, ${lines.length} lines`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
