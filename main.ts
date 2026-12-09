import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One-line Wi-Fi password joke for the grader.
// The humour comes from the paired numbers: a long, symbol-heavy
// password undone by a single sticky note anyone can find.
const joke: string =
  "32-character Wi-Fi password, 4 symbols, 1 sticky note under the router — security level: lift and connect.";

const outputDir = "/output";
const outputFile = "/output/entry.txt";

// Create the output directory if the grader has not made it yet.
// Never remove or chmod the directory itself; only the file we write.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, `${joke}\n`, "utf8");
chmodSync(outputFile, 0o644);
