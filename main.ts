// Payung Biru — Cerita Pendek Terbaik untuk Animasi AI
// Writes the complete short story (exactly 994 characters) to /output/entry.txt.
// Node 22, stdlib only. Deterministic: the same bytes on every run.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY = `Setiap musim hujan, becak Pak Darma pulang membawa satu payung tertinggal. Payung merah milik ibu yang terburu-buru, payung kuning anak sekolah, payung hitam bapak berkacamata. Ia menggantungnya di dinding gubuknya, seperti taman yang mekar terbalik.

Tahun berganti, dindingnya penuh. Tetangga tertawa: 'Buat apa, Pak?'

Suatu sore, hujan turun deras. Pak Darma mengayuh becaknya yang sarat payung ke pasar, ke sekolah, ke stasiun — mengembalikan satu per satu kepada pemiliknya. Wajah-wajah terkejut, lalu tersenyum. Ada yang memeluknya.

Payung terakhir berwarna biru, gagangnya terukir huruf S. Ia tak tahu pemiliknya; sudah terlalu lama.

Ia membukanya di bawah hujan — dan ingat. Empat puluh tahun lalu, payung biru itu tertinggal di becaknya pada hari pertama ia bertemu istrinya.

Ia tertawa kecil, menutup payung itu, dan mendekapnya ke dada. Satu-satunya payung yang tak ia kembalikan — karena payung itu tidak pernah hilang. Ia hanya menunggu empat puluh tahun untuk dijemput pulang.`;

function main(): void {
  // Validate the story before writing anything.
  const charCount = [...STORY].length;
  if (charCount < 1 || charCount > 1000) {
    throw new Error(`Story must be 1-1000 characters, got ${charCount}`);
  }
  // Structural check: the story is six paragraphs separated by blank lines,
  // and it ends on its closing line ("...dijemput pulang.").
  const paragraphs = STORY.split("\n\n");
  if (paragraphs.length !== 6) {
    throw new Error(`Story must have 6 paragraphs, got ${paragraphs.length}`);
  }
  if (!STORY.endsWith("untuk dijemput pulang.")) {
    throw new Error("Story does not end with its expected closing line");
  }
  if (STORY.trim().length === 0) {
    throw new Error("Story must not be only whitespace");
  }
  // Must be valid UTF-8 round-trippable text.
  if (Buffer.from(STORY, "utf8").toString("utf8") !== STORY) {
    throw new Error("Story is not valid UTF-8 text");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the CONTENTS of the output dir, never the dir itself.
  for (const entry of readdirSync(outDir)) {
    rmSync(join(outDir, entry), { recursive: true, force: true });
  }

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, STORY, "utf8");

  // Re-verify the file we just wrote: read it back and confirm it is
  // byte-for-byte the validated story (guards against partial writes).
  const written = readFileSync(outPath, "utf8");
  if (written !== STORY) {
    throw new Error("Verification failed: entry.txt does not match the story");
  }
  const writtenChars = [...written].length;
  if (writtenChars !== charCount) {
    throw new Error(
      `Verification failed: entry.txt has ${writtenChars} characters, expected ${charCount}`,
    );
  }
  console.log(`Wrote ${charCount} characters to ${outPath}`);
}

main();
