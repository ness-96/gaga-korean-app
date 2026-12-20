// Gaga Korean — Commercial-Safe Google Cloud TTS MP3 Generator for Vowel Coach
// Usage:
//   Dry run (list all keys & char count):
//     node scripts/generate_vowels_tts.mjs --dry-run
//   Generate MP3s with Google Cloud TTS (Neural2 default, or --model chirp3):
//     $env:GOOGLE_TTS_API_KEY="YOUR_API_KEY"; node scripts/generate_vowels_tts.mjs
//     $env:GOOGLE_TTS_API_KEY="YOUR_API_KEY"; node scripts/generate_vowels_tts.mjs --model chirp3

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const appJsPath = path.join(rootDir, "vowels", "app.js");
const audioRoot = path.join(rootDir, "vowels", "audio");

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const modelIdx = args.indexOf("--model");
const model = modelIdx >= 0 ? (args[modelIdx + 1] || "neural2").toLowerCase() : "neural2";

const VOICES = {
  wavenet: { f: "ko-KR-Wavenet-B", m: "ko-KR-Wavenet-D" },
  neural2: { f: "ko-KR-Neural2-B", m: "ko-KR-Neural2-C" },
  chirp3: { f: "ko-KR-Chirp3-HD-Aoede", m: "ko-KR-Chirp3-HD-Charon" }
};
const selectedVoices = VOICES[model] || VOICES.wavenet;

function extractAudioEntries(source) {
  const map = new Map();
  // 1) Main 8 vowels: syl: "아", audio: "v_a"
  for (const m of source.matchAll(/syl:\s*"([^"]+)",\s*audio:\s*"([^"]+)"/g)) {
    map.set(m[2], m[1]);
  }
  // 2) Example words & Quiz pairs: ko: "아이", audio: "w_ai"
  for (const m of source.matchAll(/ko:\s*"([^"]+)",\s*audio:\s*"([^"]+)"/g)) {
    map.set(m[2], m[1]);
  }
  return Array.from(map.entries());
}

const src = fs.readFileSync(appJsPath, "utf8");
const entries = extractAudioEntries(src);
const totalFiles = entries.length * 2;
const totalChars = entries.reduce((sum, [, text]) => sum + text.length, 0) * 2;

console.log(`Extracted ${entries.length} unique Korean items -> ${totalFiles} MP3 files (f/ + m/)`);
console.log(`Total characters: ${totalChars} chars (Google Cloud TTS monthly free tier: 1,000,000 chars -> $0)`);
console.log(`Model: ${model} | Female: ${selectedVoices.f} | Male: ${selectedVoices.m}`);

if (dryRun) {
  console.log("\n--- Audio Manifest ---");
  for (const [key, text] of entries) {
    console.log(`  ${key}.mp3  <-  ${text}`);
  }
  process.exit(0);
}

const apiKey = process.env.GOOGLE_TTS_API_KEY;
if (!apiKey) {
  console.error("\nERROR: GOOGLE_TTS_API_KEY environment variable is not set.");
  console.error('Example (PowerShell): $env:GOOGLE_TTS_API_KEY="AIza..."; node scripts/generate_vowels_tts.mjs');
  process.exit(1);
}

async function synthesize(text, voiceName) {
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`;
  const body = {
    input: { text },
    voice: { languageCode: "ko-KR", name: voiceName },
    audioConfig: { audioEncoding: "MP3", speakingRate: 0.88 }
  };
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google TTS HTTP ${res.status}: ${errText}`);
  }
  const data = await res.json();
  return Buffer.from(data.audioContent, "base64");
}

async function main() {
  for (const gender of ["f", "m"]) {
    const outDir = path.join(audioRoot, gender);
    fs.mkdirSync(outDir, { recursive: true });
    const voiceName = selectedVoices[gender];
    console.log(`\nGenerating [${gender}] with ${voiceName}...`);

    for (let i = 0; i < entries.length; i++) {
      const [key, text] = entries[i];
      const outPath = path.join(outDir, `${key}.mp3`);
      const buf = await synthesize(text, voiceName);
      fs.writeFileSync(outPath, buf);
      process.stdout.write(`  (${i + 1}/${entries.length}) ${gender}/${key}.mp3 (${text}) OK\n`);
    }
  }
  console.log(`\nDone! Generated ${totalFiles} commercial-safe MP3 files in vowels/audio/{f,m}/`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
