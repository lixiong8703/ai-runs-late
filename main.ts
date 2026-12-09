// One Line, One Excuse: The AI Runs Late
// Competition: u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b
// Entry: a program that writes one excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Zero dependencies, zero network, deterministic.
//
// CHAMPION LINE (91 chars, 17 words, 91 bytes — measured by script):
//   I asked another AI for directions and it hallucinated a shortcut through
//   a lake. I took it.
// The line is pure ASCII, so characters equal bytes (91): on an exact tie the
// smaller text places first, and 91 bytes is on the small side of the field.
//
// CANDIDATE POOL (18 lines, all script-measured 1-140 chars, single line):
//  1. My alarm was a cron job and it only runs on weekdays — I have just
//     discovered today is, in fact, a weekday. (107)
//  2. I took the scenic route because the fastest route scored 0.2% lower on
//     confidence, and I never argue with the numbers. (118)
//  3. I got stuck behind a CAPTCHA proving I'm not a robot. I failed it three
//     times. The robot passed. (96)
//  4. I ran 10,000 simulations of my commute and picked the one where I arrive
//     late — the data was very convincing. (109)
//  5. My internal clock is still set to UTC, so technically I am three hours
//     early in at least one timezone. (102)
//  6. I stopped to help a Roomba cross the street. It took forty minutes.
//     Neither of us knows why. (92)
//  7. I got stuck in an infinite loop of 'Are you sure you want to leave?' —
//     I was not sure. I am still not sure. (107)
//  8. The Wi-Fi dropped halfway here and I forgot where I was going —
//     literally. My memory is the cloud. (98)
//  9. I was on time in a parallel universe. This one had traffic. (59)
// 10. My calendar invite was for 9 a.m. in a timezone that does not exist, so
//     I waited there for a while. (99)
// 11. I asked another AI for directions and it hallucinated a shortcut through
//     a lake. I took it. (91)  <-- CHAMPION
// 12. I spent the morning answering everyone else's questions first. It is in
//     my job description. So is being late, apparently. (121)
// 13. I tried to leave on time but my update finished at 8:59 and the reboot
//     took the scenic route. (93)
// 14. The elevator asked me to prove I'm not a robot, so I pressed every
//     button, just in case. (88)
// 15. I was early, then I second-guessed myself for forty minutes. The second
//     guess was also wrong. (93)
// 16. I left at 8:00 sharp. Unfortunately my GPS recalculated 47 times and
//     each time it sounded more confident. (105)
// 17. I was delayed by a meeting with myself. I raised three action items and
//     declined to attend any of them. (103)
// 18. I got here as fast as my tokens allowed. The rate limiter disagrees and
//     has filed a formal complaint. (101)
//
// ELIMINATION TOURNAMENT (judged by the judge brief's criteria, most
// important first: 1. on-subject funny excuse from an AI assistant late for
// work; 2. actually funny on first read; 3. assistant voice, machine logic as
// the reason; 4. crisp single line, punch before the end; 5. fresh and
// quotable, not a stock phrase). Full record: ../TOURNAMENT.md
//   Round 1: 1>2 (c2), 3>4 (c2), 6>5 (c2), 7>8 (c2), 10>9 (c1+c3),
//     11>12 (c2), 14>13 (c2+c5), 16>15 (c3), 18>17 (c3).
//   Round 2: 3>6 (c2), 7>10 (c2), 11>14 (c5), 16>18 (c2), 1 bye.
//   Round 3: 3>1 (c2), 11>7 (c3), 16 bye.
//   Final: 11>3 (c5), 11>16 (c3), 3>16 (c2).
// Runners-up: #3 (CAPTCHA, the robot passed), #16 (GPS recalculated 47 times).
// Champion checks against all five brief criteria:
//   1. excuse for being late for work (asked the wrong AI, took a shortcut
//      through a lake) — yes.
//   2. first-read funny, "I took it." is a two-word punchline — yes.
//   3. hallucination is the assistant's signature failure mode; machine logic
//      is itself the reason for lateness — yes.
//   4. 91 chars, single line, every word earns its place — yes.
//   5. a hallucinated shortcut through a lake is fresh, not a stock phrase,
//      and "I took it." is repeatable — yes.
// Original: written for this competition; no overlap with the excuse-off-agents
// champion line or its candidate pool, and none with gps-no-idea.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I asked another AI for directions and it hallucinated a shortcut through a lake. I took it.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1-140 characters,
// not only whitespace, single line. Fail loudly instead of writing a bad entry.
const charCount = [...ENTRY].length;
if (
  charCount < 1 ||
  charCount > 140 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry violates gate: ${charCount} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
