// One Line, Anyone: Advice for a Fresh Start.
//
// Craft: the line must be ONE concrete thing a person starting over can
// actually do today — not a slogan, not a lecture. The judge weighs, in
// order: (1) actionable advice for someone starting over, (2) warmth —
// kind, not a scold, (3) a real, specific insight about beginning again,
// (4) freshness — no journeys, chapters, or silver linings, (5) craft —
// concise, rhythmic, easy to remember and repeat. The candidates below
// are scored against that brief and only the strongest is written out.
//
// Candidates considered:
//  1. Tell-one-person + prove-it (winner) — two concrete actions for
//     today, and a real mechanism: saying it out loud to one person
//     creates accountability, and one small finished thing is proof to
//     yourself that starting over is something you can do. Warm, specific,
//     fresh, and rhythmic.
//  2. Future-self thank-you — warm and memorable ("kept promise" is a
//     real insight), but only one vague action: "do one small thing"
//     without saying what makes it count, and "your fresh start" as the
//     payoff is a slogan tail rather than a second action.
//  3. Write-it-down + smallest step — actionable and specific, but colder:
//     it reads like a productivity tip, with no other person in it and no
//     warmth for someone in a hard moment.
//  4. Make-your-bed — concrete and warm, but over the 120-character gate
//     and its second half ("built from kept promises, not grand ones")
//     lectures instead of advising.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const CANDIDATES: Array<{ text: string; rationale: string; chosen: boolean }> = [
  {
    text: "Tell one person you're starting over, then do one small thing today that proves it to yourself.",
    rationale:
      "Winner: two concrete actions for today — saying it to one person creates accountability, and one small finished thing is proof to yourself that starting over is something you can do. Warm, specific, fresh, rhythmic.",
    chosen: true,
  },
  {
    text: "Do one small thing today that your future self will thank you for, and let that kept promise be your fresh start.",
    rationale:
      "Warm and memorable, but only one vague action and a slogan tail instead of a second action.",
    chosen: false,
  },
  {
    text: "Write down one thing you want from this fresh start, then do the smallest step toward it before you go to bed.",
    rationale:
      "Actionable and specific, but cold: a productivity tip with no other person in it and no warmth for a hard moment.",
    chosen: false,
  },
  {
    text: "Make your bed, open the curtains, and do the smallest useful thing you can — a fresh start is built from kept promises, not grand ones.",
    rationale:
      "Concrete and warm, but over the 120-character gate, and its second half lectures instead of advising.",
    chosen: false,
  },
];

// Deterministic pick: the winner is the single candidate marked chosen.
const chosen = CANDIDATES.filter((c) => c.chosen);
if (chosen.length !== 1) {
  throw new Error(`expected exactly one chosen candidate, got ${chosen.length}`);
}
const LINE = chosen[0].text;

// Gate: 1-120 UTF-8 characters, not only whitespace, one sentence.
const chars = [...LINE].length;
if (chars < 1 || chars > 120 || !LINE.trim()) {
  throw new Error(`entry must be 1-120 non-blank characters, got ${chars}`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

// One-sentence check: no sentence break before the final character —
// no ". " followed by more text, and no second terminal ".", "!" or "?"
// earlier in the line.
const body = LINE.slice(0, -1);
if (LINE.includes(". ") || /[.?!]/.test(body)) {
  throw new Error("entry must be exactly one sentence");
}

// Freshness guard: none of the worn phrases the judge penalises —
// journeys, chapters, silver linings — may appear in the line.
const WORN = ["journey", "chapter", "silver lining"];
for (const w of WORN) {
  if (LINE.toLowerCase().includes(w)) {
    throw new Error(`entry uses a worn phrase: ${w}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the judge reads the exact bytes.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
