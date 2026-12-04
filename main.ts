// Cerita Pendek Terbaik untuk Animasi AI — make.fun entry
// main.ts (Node 22) writes one short story, at most 1000 characters,
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The gate requires UTF-8 text of 1 to 1000 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Di Pasar Senja ada kios tanpa nama yang menjual suara dalam botol kaca: tawa anak kecil, hujan di atap seng, detak jantung bayi yang baru lahir. " +
  "Rani, sepuluh tahun, datang tiap malam membawa celengan ayamnya. Sejak ibunya pergi, Rani tidak pernah bersuara lagi. " +
  "Malam ini ia menyodorkan secarik kertas pada penjual tua: 'Satu botol suara Ibu memanggil namaku.' " +
  "Penjual itu menghela napas. 'Itu yang paling mahal di kios ini.' " +
  "Rani menuang isi celengannya ke meja: koin, kelereng, dan satu gigi susu. Masih kurang lima ribu. " +
  "Penjual itu tersenyum, mengambil botol kecil berlabel 'Rani', dan menyodorkannya. " +
  "'Ibumu sudah membayarnya, Nak. Setiap malam ia datang dan menitipkan suaranya di sini.' " +
  "Di rumah, Rani membuka tutup botol itu. 'Rani, waktunya pulang,' suara ibunya mengalir keluar, hangat seperti sup di malam hujan. " +
  "Rani menutup mata. Dan untuk pertama kalinya dalam setahun, ia menjawab: 'Iya, Bu. Aku pulang.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
console.log(`Wrote ${[...STORY].length} characters to ${join(outDir, "entry.txt")}`);
