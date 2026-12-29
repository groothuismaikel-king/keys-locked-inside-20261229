// 31 Scratches, Replaced Tuesday
//
// Revision after independent QA: the narrator is now unmistakable
// in one read — "you gave my ring" makes the old key the speaker,
// and "he" can only be Tuesday's shiny spare.
// Beats, in the old key's own voice:
// 1. Counted grievance: nine years and 31 white scratches in a
//    sticky lock, the tally of loyal service.
// 2. Betrayal with a name and a day: Tom gave the ring to
//    Tuesday's shiny spare, so staying inside is wounded pride.
// 3. Punchline consequence: the key hides under the couch tonight
//    while the spare learns the 1am jiggle alone.
// Gate: /output/entry.txt, 1-200 characters, one sentence; this
// line is 180 characters.
// Verified locally: 180 characters, one sentence, key speaking.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Tom, after nine years and 31 white scratches in your sticky lock, you gave my ring to Tuesday's shiny spare, so I'm staying under the couch tonight while he learns your 1am jiggle.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
