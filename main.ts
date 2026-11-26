import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One line in the voice of a smug self-checkout machine.
// Beat 1: the scale of the shop (forty-seven items, one trolley).
// The closing word is the punch: the machine has seen this cooking before.
// Beat 2: the shopper, labelled an optimist. Beat 3: one judged object
// (a fire extinguisher) and the sting it earns about their own cooking.
const ENTRY =
  "Forty-seven items, one trolley, one optimist \u2014 and a fire extinguisher. I see you have met your own cooking. Again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
chmodSync("/output/entry.txt", 0o644);
