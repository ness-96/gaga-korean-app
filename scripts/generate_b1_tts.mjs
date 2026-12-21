// Gaga Korean v1.0 — Google Cloud TTS MP3 Generator for Beginner 1 (Words + Examples + Readings)
// Usage: $env:GOOGLE_TTS_API_KEY="AIza..."; node scripts/generate_b1_tts.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const audioDir = path.join(rootDir, "audio");
fs.mkdirSync(audioDir, { recursive: true });

const apiKey = process.env.GOOGLE_TTS_API_KEY;
if (!apiKey) {
  console.error("ERROR: GOOGLE_TTS_API_KEY is not set.");
  process.exit(1);
}

// Load Beginner 1 lessons
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(rootDir, "data-beginner1.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(rootDir, "data-beginner1-part2.js"), "utf8"), ctx);

const jobs = [];
for (const lesson of (ctx.window.GAGA_BEGINNER1 || [])) {
  for (const w of (lesson.words || [])) {
    jobs.push({ id: w.id, text: w.word, rate: 0.90 });
    if (w.ex) jobs.push({ id: `${w.id}_ex`, text: w.ex, rate: 0.92 });
  }
  if (lesson.reading && lesson.reading.lines) {
    lesson.reading.lines.forEach((ln, idx) => {
      jobs.push({ id: `rd_${lesson.id}_${idx}`, text: ln.ko, rate: 0.90 });
    });
  }
}

const totalChars = jobs.reduce((s, j) => s + j.text.length, 0);
console.log(`Total jobs: ${jobs.length} MP3 files | Total chars: ${totalChars} (Free tier 1,000,000/mo -> $0)`);

async function synth(text, rate) {
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      input: { text },
      voice: { languageCode: "ko-KR", name: "ko-KR-Neural2-A" },
      audioConfig: { audioEncoding: "MP3", speakingRate: rate }
    })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return Buffer.from(data.audioContent, "base64");
}

async function main() {
  let created = 0, skipped = 0;
  // Concurrency 6 for fast generation
  let cursor = 0;
  async function worker() {
    while (cursor < jobs.length) {
      const i = cursor++;
      const job = jobs[i];
      const outPath = path.join(audioDir, `${job.id}.mp3`);
      if (fs.existsSync(outPath) && fs.statSync(outPath).size > 1000) {
        skipped++;
        continue;
      }
      const buf = await synth(job.text, job.rate);
      fs.writeFileSync(outPath, buf);
      created++;
      if (created % 30 === 0 || created + skipped === jobs.length) {
        console.log(`Progress: ${created + skipped}/${jobs.length} (created=${created}, skipped=${skipped})`);
      }
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  console.log(`Done! Created ${created}, skipped ${skipped}, total ${jobs.length} MP3s in audio/`);
}

main().catch(err => { console.error(err); process.exit(1); });
