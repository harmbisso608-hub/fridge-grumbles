// What the fridge grumbles when opened again at 2 a.m.
// Single line to /output/entry.txt; gate allows at most 139 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Four openings is the grumble, leftovers hiding behind the milk
// is the picture. Revised after GPT review: its fake-mustache and
// condiment-disguise variants got weirder without getting funnier,
// so the plain hiding image stays.
const line =
  "It's 2 a.m., you've opened me four times, and the leftovers have started hiding behind the milk.";

const limit = 139;
if (line.length < 1 || line.length > limit) {
  throw new Error(`fridge grumble is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("the grumble belongs on a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the grumble we wrote");
}
console.log(`fridge grumble verified: ${line.length}/${limit} chars`);
