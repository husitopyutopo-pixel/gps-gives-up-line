// Gate: /output/entry.txt must be UTF-8 text, 1 to 200 characters, not only whitespace.
// The line below is a single line, well inside that gate, and contains no trailing newline in the file.
// Determinism: the text is one fixed string literal; no input, network, clock, or randomness is used.
// Every run therefore writes byte-identical output to /output/entry.txt.
// Voice: the wording stays in navigation-device phrasing, a distance first, then the handover.
// The turn is the device quitting for a listener who listens, which blames the driver holding it.
// Where the GPS Finally Gives Up: the device speaks, in its own flat voice,
// at the moment it stops helping and hands the driver over to a human.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "In 200 metres, pull over and ask a human. I have just taken a job giving directions to someone who actually listens.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
