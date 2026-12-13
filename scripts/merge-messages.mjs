// Gabungkan messages-patch/{id,en}.json ke messages/{id,en}.json.
// Aturan: kunci baru ditambahkan; kunci yang sudah ada TIDAK ditimpa (dilaporkan sebagai konflik),
// kecuali dijalankan dengan --overwrite. Default: --dry-run (hanya laporan, tidak menulis file).
// Pemakaian:
//   node scripts/merge-messages.mjs            -> laporan saja
//   node scripts/merge-messages.mjs --write    -> tulis kunci baru
//   node scripts/merge-messages.mjs --write --overwrite  -> tulis + timpa konflik
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const WRITE = process.argv.includes('--write');
const OVERWRITE = process.argv.includes('--overwrite');
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

function merge(target, patch, path, report) {
  for (const [k, v] of Object.entries(patch)) {
    const p = path ? `${path}.${k}` : k;
    if (!(k in target)) {
      target[k] = v;
      report.added.push(p);
    } else if (isObj(target[k]) && isObj(v)) {
      merge(target[k], v, p, report);
    } else if (JSON.stringify(target[k]) !== JSON.stringify(v)) {
      report.conflicts.push(p);
      if (OVERWRITE) target[k] = v;
    }
  }
}

for (const locale of ['id', 'en']) {
  const msgPath = join(root, 'messages', `${locale}.json`);
  const patchPath = join(root, 'messages-patch', `${locale}.json`);
  if (!existsSync(msgPath) || !existsSync(patchPath)) {
    console.error(`✗ File tidak ditemukan: ${!existsSync(msgPath) ? msgPath : patchPath}`);
    process.exit(1);
  }
  const msg = JSON.parse(readFileSync(msgPath, 'utf8'));
  const patch = JSON.parse(readFileSync(patchPath, 'utf8'));
  const report = { added: [], conflicts: [] };
  merge(msg, patch, '', report);
  console.log(`\n[${locale}] kunci baru: ${report.added.length}, konflik: ${report.conflicts.length}`);
  for (const c of report.conflicts) console.log(`  ⚠ konflik ${OVERWRITE ? '(DITIMPA)' : '(dibiarkan)'}: ${c}`);
  if (WRITE) {
    writeFileSync(msgPath, JSON.stringify(msg, null, 2) + '\n');
    console.log(`  ✓ ditulis: messages/${locale}.json`);
  }
}
if (!WRITE) console.log('\n(dry-run) Tidak ada file yang diubah. Tambahkan --write untuk menulis.');
