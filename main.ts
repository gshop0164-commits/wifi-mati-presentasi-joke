// The One-Sentence Office Joke-Off — variant C
// Writes exactly one original office-life joke (one sentence, under 200
// characters) about the Wi-Fi dying mid-presentation to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "WiFi mati tepat saat saya presentasi, jadi saya menjelaskan grafik dengan gerakan tangan sampai bos bertanya apakah itu bagian dari demo interaktif.";

// The gate requires 1-199 characters of non-blank UTF-8 text; fail loudly
// instead of writing an entry the judge would never see.
if (JOKE.length < 1 || JOKE.length > 199 || JOKE.trim().length === 0) {
  throw new Error(`Joke must be 1-199 characters, got ${JOKE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
