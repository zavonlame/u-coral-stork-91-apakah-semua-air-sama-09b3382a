// Apakah semua air sama? Satu baris, satu jawaban.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const jawabanCadangan =
  "Tidak: sama-sama H2O, tapi air mata dibayar pakai perasaan, sedangkan air galon pakai uang pas.";
const folderIni = dirname(fileURLToPath(import.meta.url));
const berkasEntry = resolve(folderIni, "entry.txt");

const jawaban = existsSync(berkasEntry)
  ? readFileSync(berkasEntry, "utf8").trim() || jawabanCadangan
  : jawabanCadangan;

// Audit gerbang: satu baris, 1-140 karakter, ada alasan di dalamnya.
const wajibAda = ["Tidak", "H2O", "air mata", "air galon"];
if (jawaban.includes("\n") || jawaban.length > 140) {
  throw new Error("jawaban harus satu baris maksimal 140 karakter");
}
for (const kata of wajibAda) {
  if (!jawaban.includes(kata)) throw new Error(`kata kunci hilang: ${kata}`);
}

const tujuan = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(tujuan, { recursive: true });
writeFileSync(resolve(tujuan, "entry.txt"), jawaban + "\n", "utf8");
console.log(jawaban);
