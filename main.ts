import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Keep the setup, reversal, and destination readable without changing the text.
const goodNews = "Good news: the printer printed everything perfectly.";
const badNews = "Bad news: it printed next quarter's reports, in Wingdings,";
const kicker = "to an office in Oslo.";
const entry = [goodNews, badNews, kicker].join(" ");

// Count Unicode code points, as required by the entry limit.
const characterCount = Array.from(entry).length;
if (characterCount === 0) throw new Error("Entry must not be empty");
if (/[\r\n]/u.test(entry)) throw new Error("Entry must be a single line");
if (characterCount > 160) throw new Error("Entry exceeds 160 characters");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
