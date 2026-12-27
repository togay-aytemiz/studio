import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { toolTitles } from '../shared/toolIndex.mjs';

const firstDay = '2026-12-28';
const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Istanbul' });
const isDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;

function listKeys() {
  // A different site could also return a valid empty list.
  const root = new URL('../', import.meta.url);
  const site = JSON.parse(readFileSync(new URL('.netlify/state.json', root), 'utf8'));
  if (site.siteId !== '0cbefffa-af93-4c56-b28c-0ab8f98d7367') throw new Error();
  // Netlify CLI uses store.list() without pagination mode, collecting every page.
  const json = execFileSync('netlify', ['blobs:list', 'agens-tools-v1', '--json'], {
    cwd: root, encoding: 'utf8', timeout: 90000, maxBuffer: 64 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe']
  });
  const { blobs, directories } = JSON.parse(json);
  if (!Array.isArray(blobs) || !Array.isArray(directories) || directories.length) throw new Error();
  return new Set(blobs.map(blob => blob.key));
}

const [start, end] = process.argv.slice(2);
if (process.argv.length !== 4 || !isDate(start) || !isDate(end) || start > end || end < firstDay || start > today) {
  console.error('Geçerli bir dönem girin. Ölçüm 28 Aralık 2026 tarihinde başladı. Örnek kullanım\nnode scripts/tool-report.mjs 2026-12-27 2027-01-02');
  process.exit(1);
}

const counts = () => ({ visit: 0, click: 0, lead: 0 });
const rows = new Map(Object.keys(toolTitles).map(slug => [slug, counts()]));
const total = counts();
try {
  for (const key of listKeys()) {
    const [day, slug, event, id, ...extra] = key.split('/');
    if (!isDate(day) || !id || extra.length || !rows.has(slug) || !Object.hasOwn(total, event)) throw new Error();
    if (day < start || day < firstDay || day > end || day > today) continue;
    rows.get(slug)[event]++;
    total[event]++;
  }
} catch {
  console.error('Araç verileri okunamadı. Netlify CLI oturumunu, Agens Studio site bağlantısını ve kayıt biçimini kontrol edin. Bu dönem için sayı vermeyin.');
  process.exit(1);
}

function printRow(title, { visit, click, lead }) {
  const rate = visit ? (lead / visit).toLocaleString('tr-TR', { style: 'percent', maximumFractionDigits: 2 }) : '—';
  console.log(`| ${title} | ${visit} | ${click} | ${lead} | ${rate} |`);
}

console.log(`Agens Studio · ${start < firstDay ? firstDay : start} – ${end > today ? today : end} · Türkiye saati\n`);
console.log('| Araç | Ziyaret | Teklif tıklaması | Başarılı talep | Talep / ziyaret |');
console.log('|---|---:|---:|---:|---:|');
for (const [slug, values] of rows) printRow(toolTitles[slug], values);
printRow('Toplam', total);
console.log('\nZiyaret ve teklif tıklaması aynı sekmede araç başına günde bir kez sayılır. Bir kişi birden fazla aracı kullanabilir. Talep sayısı başarılı form gönderimlerini gösterir.');
if (start <= firstDay) console.log('Ölçüm 28 Aralık 2026 günü başladı. İlk gün kısmi, önceki günlerde ölçüm yok.');
if (end >= today) console.log('Bugünün verileri henüz tamamlanmadı.');
if (!total.visit && !total.click && !total.lead) console.log('Bu dönem için ölçüm kaydı bulunmadı. Trafiğin sıfır olduğu doğrulanamaz.');
