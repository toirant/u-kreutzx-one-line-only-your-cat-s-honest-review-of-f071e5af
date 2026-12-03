// One Line Only: Your Cat's Honest Review of You
//
// The entry is a single line of text, at most 120 characters, written as
// the honest review a cat would give its human. The program writes that
// one line to <output>/entry.txt and nothing else.
//
// The review has to cover the whole shared-house brief in one breath:
// the food service, the closed doors, the laptop that is now a bed, and
// the 3am zoomies policy. The line below folds all four into a review
// verdict: every complaint is a line item, and the twist is that the cat
// still gives five stars — the rent it charges is the zoomies themselves.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The gate counts characters, so the review must stay within 1-120.
const MAX_CHARS = 120;

// Each clause is one item from the cat's brief, in the order a reviewer
// would list them: the food, the doors, the laptop, the zoomies, then
// the verdict that turns the complaints into the joke.
const CLAUSES = [
  "Food's late",
  "the door's shut",
  'my bed is your laptop',
  'my 3am zoomies are the rent',
];

const VERDICT = 'five stars, would tolerate again.';

// Joining the clauses with commas keeps the line tight: the setup is the
// list of grievances and the punchline is the five-star verdict that
// follows them. The em dash is the hinge between complaint and verdict.
function buildReview(): string {
  return `${CLAUSES.join(', ')} — ${VERDICT}`;
}

function main(): void {
  const review = buildReview();

  if (review.length === 0 || review.length > MAX_CHARS) {
    throw new Error(`review must be 1-120 characters, got ${review.length}`);
  }
  if (review.trim() !== review || /\n/.test(review)) {
    throw new Error('review must be a single non-blank line');
  }

  // MAKEFUN_OUTPUT_DIR is /output inside the grader; fall back to it
  // directly so the program also works when run without the env var.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), review, 'utf8');
}

main();
