// Museum of the Year 3000 — museum label for an ordinary object from today.
// The label is assembled from its catalogue fields and written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Label = {
  object: string;
  era: string;
  note: string;
  footnote: string;
};

const label: Label = {
  object: "Group chat",
  era: "c. 2023",
  note: "Forty-seven humans typed at once in this room and no one listened.",
  footnote: "Scholars still cannot tell who left first, or why.",
};

function render(l: Label): string {
  const head = `${l.object}, ${l.era}.`;
  return [head, l.note, l.footnote].join(" ");
}

function gate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`label must be 1-200 chars, got ${trimmed.length}`);
  }
  if (/\s\s/.test(trimmed) || trimmed.includes("http")) {
    throw new Error("label must be one clean line with no links");
  }
}

const text = render(label);
gate(text);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
