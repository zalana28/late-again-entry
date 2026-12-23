// Late Again — one excuse, 160 characters at most.
//
// Draft candidates I tried, and what killed each one:
//  1. "Sorry I'm late — I left on time, then my car recognised the
//     route and staged a small, very reasonable intervention."
//     -> the car-as-therapist idea is fresh, but the sentence explains
//        itself for too long before it gets funny, and it only works
//        for people who drive.
//  2. "I'm not late; I arrived exactly when my confidence that this
//     was a Zoom link expired in the parking lot."
//     -> I like the denial opening, but "Zoom link" dates the joke
//        and the parking-lot ending needs a second read to land.
//  3. "Sorry I'm late; I waved back at a stranger, realised it wasn't
//     for me, and had to wait for my dignity to catch the next bus."
//     -> dignity catching a bus is a good image, yet it stacks two
//        transport metaphors on a line that is already about travel,
//        so the embarrassment gets diluted.
//  4. "I was on time until I waved at someone who wasn't waving at
//     me and had to move cities briefly."
//     -> "move cities briefly" made me laugh, but it is cartoon
//        logic; the smaller, more believable overreaction is funnier
//        because everyone has actually considered doing it.
//
// Why the final line wins:
//  - It starts with the plain apology everyone expects, then swerves
//    into a humiliation so specific it has to be true. That swerve
//    is the laugh.
//  - "waving past me" is the precise wording of the disaster: not
//    ignored, not rejected — just not the intended recipient, which
//    is somehow worse.
//  - Walking around the block "until we were strangers again" gives
//    the excuse a whole little quest with a goal, and the goal is
//    absurdly modest. He is not fixing anything; he is waiting for
//    anonymity to respawn.
//  - It reads well out loud in one breath, which matters for an
//    excuse: it has to sound like something a person would actually
//    confess at a doorway.
// Edit pass: swapped an earlier "walk around the building" for
// "walk around the block" — a block is the unit everyone pictures,
// and it quietly implies he passed his own destination and kept
// going, which is the most honest part of the excuse.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Sorry I'm late — I waved at someone who was waving past me, so I had to walk around the block until we were strangers again.";

function check(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

function main(): void {
  check(LINE);
  const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, LINE + "\n", "utf8");
  console.log(LINE);
  console.log(`(${LINE.length} characters)`);
}

main();
