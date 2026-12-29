// 31 Scratches, Replaced Tuesday
//
// Beats, in the keys' own voice:
// 1. Counted grievance: nine years of a bent tooth forced into a
//    sticky lock, leaving 31 white scratches as the tally.
// 2. Betrayal with a name and a day: on Tuesday a shiny spare took
//    their ring, so staying inside is wounded pride, not laziness.
// 3. Punchline consequence: tonight Tom learns the 1am jiggle —
//    the ritual only the old keys ever taught the lock.
//
// Gate: /output/entry.txt, 1-200 characters, one sentence; this
// line is 184 characters.
// Anti-stock: no "needed a day off", no hiding-in-a-pocket gag;
// the excuse is a custody dispute over the ring, with the cost
// landing on Tom at the door in the final clause.
// Verified locally: 184 characters, one sentence, keys speaking.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Tom, nine years of forcing our bent tooth into your sticky lock left 31 white scratches, so we stayed inside when Tuesday's shiny spare took our ring; tonight he learns the 1am jiggle.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
