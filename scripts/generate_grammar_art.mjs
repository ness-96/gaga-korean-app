#!/usr/bin/env node
/**
 * Gaga Korean — Curated Grammar Illustration Batch Generator (Gemini Image / Nano Banana API)
 *
 * Features:
 * - Attaches `images/grammar/b1_l2_0.jpg` as a style reference image to keep 100% consistent pastel flat-vector editorial art style.
 * - Automatically skips existing files in `images/grammar/` (preserves the 15 already generated).
 * - Supports level filtering: `node scripts/generate_grammar_art.mjs b1` (or b2 / i1 / i2 / a1 / a2 / all).
 * - Automatically updates `data-grammar-art.js` with every generated file upon completion.
 *
 * Usage (PowerShell):
 *   $env:GEMINI_API_KEY="YOUR_AI_STUDIO_KEY"
 *   node scripts/generate_grammar_art.mjs b1     # remaining 13 of Beginner 1 first
 *   node scripts/generate_grammar_art.mjs all    # all remaining 69 illustrations
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(APP_ROOT, "images", "grammar");
const REF_IMG_PATH = path.join(OUT_DIR, "b1_l2_0.jpg");
const DATA_ART_PATH = path.join(APP_ROOT, "data-grammar-art.js");

const API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";
const MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image";
const FILTER = (process.argv[2] || "all").toLowerCase();

const STYLE_LOCK =
  "Match the EXACT same art style, warm pastel color palette (soft lavender, mint green, warm coral, cream white), clean smooth flat-vector editorial shapes, soft diffused lighting, and friendly Korean young-adult character design as the attached reference illustration. 16:9 horizontal composition. STRICT RULE: Absolutely NO text, NO Korean or English letters, NO numbers, NO speech bubble words, NO watermarks anywhere in the image.";

const SCENES = [
  // === Beginner 1 (remaining 13) ===
  { id: "b1_l6_1", scene: "Minimalist bright clothing store counter displaying three neatly folded t-shirts in coral-red, cream-white, and soft sky-blue; a smiling shopper's hand happily selecting the blue t-shirt." },
  { id: "b1_l6_2", scene: "Two winter coats hanging side by side on a boutique rack; one has a small mint price tag and the other a noticeably larger coral tag, a smiling shopper looking toward the affordable mint-tagged coat." },
  { id: "b1_l6_3", scene: "A cozy woven market basket on a light-wood table neatly holding four shiny red apples and two glass bottles of fresh orange juice." },
  { id: "b1_l7_0", scene: "Warm nostalgic late-afternoon Seoul park riverside path lined with soft pastel autumn trees; a cheerful young person strolling peacefully along the walkway." },
  { id: "b1_l7_2", scene: "Clean 2-panel side-by-side sequence with a small lavender arrow pointing left-to-right. Left panel: two friends watching a glowing cinema screen with popcorn. Right panel: the same friends happily eating dinner at a warm cozy restaurant." },
  { id: "b1_l8_0", scene: "Clean 2-panel split illustration. Left panel: bright hot summer sun with a young person fanning themselves warmly. Right panel: the same person relaxing happily by a cool turquoise ocean beach." },
  { id: "b1_l8_3", scene: "Clean 2-panel split seasons. Left panel: warm sunny summer room with a mint desk fan blowing a breeze. Right panel: snowy winter street with a young person bundled cozily in a lavender scarf and earmuffs." },
  { id: "b1_l9_0", scene: "A gentle smiling Korean grandmother wearing a light sunhat, watering blooming pastel flowers in a sunny traditional courtyard garden." },
  { id: "b1_l9_1", scene: "A younger brother sitting at a tidy bedroom desk actively writing in an open notebook with a pencil under a warm glowing desk lamp." },
  { id: "b1_l10_0", scene: "A sleek modern Seoul subway train arriving at a bright pastel platform with a friendly commuter stepping aboard." },
  { id: "b1_l10_3", scene: "Clean top-down illustrated neighborhood map showing a soft lavender walking path going straight and turning right toward a tidy blue-accented bank building." },
  { id: "b1_l11_1", scene: "A young office worker sitting behind a tall stack of pastel paper folders at a desk, holding a smartphone with an apologetic expression." },
  { id: "b1_l12_2", scene: "A young person wearing a cozy knit scarf around a sore throat, next to an iced glass of cold water with a subtle coral prohibition circle over the glass." },

  // === Beginner 2 (24) ===
  { id: "b2_l1_0", scene: "A smiling young man sitting on a cozy cream sofa strumming an acoustic guitar with gentle abstract musical note shapes floating in the air." },
  { id: "b2_l1_3", scene: "A cheerful young woman holding a vintage camera at a sunny park meetup with two friendly photography club members holding cameras." },
  { id: "b2_l2_0", scene: "A traveler spreading a colorful illustrated map of Jeju island with palm trees, tangerines, and a miniature toy airplane on a study desk." },
  { id: "b2_l2_3", scene: "Split 2-panel travel choice postcard. Left panel: sunny Jeju beach with volcanic rocks and turquoise sea. Right panel: historic Gyeongju stone pagoda under soft pink cherry blossoms." },
  { id: "b2_l3_0", scene: "A bright spotless modern Korean studio apartment with warm golden sunlight pouring through a large window onto a soft pastel rug." },
  { id: "b2_l3_3", scene: "Stacked cardboard moving boxes in a bright apartment hallway while a young tenant looks at a long winding commute path on a phone screen." },
  { id: "b2_l4_1", scene: "A cheerful young woman carrying a neatly taped brown parcel box walking toward a warm coral-accented Korean post office entrance." },
  { id: "b2_l4_3", scene: "A bright modern bank counter where a customer places a blank pastel ID card on the tray while a welcoming bank clerk holds a mint passbook." },
  { id: "b2_l5_1", scene: "Inside a sunlit clothing boutique fitting room, a smiling shopper trying on a stylish cream trench jacket in front of a tall rounded mirror." },
  { id: "b2_l5_2", scene: "Snowy winter morning by a cozy apartment front door; a young person putting on a puffy pastel winter coat, knit scarf, and warm mittens." },
  { id: "b2_l6_0", scene: "A joyful young student looking at a smartphone screen with celebratory pastel confetti bursts, raising both arms in happy excitement." },
  { id: "b2_l6_1", scene: "A calm young person wearing soft lavender over-ear headphones relaxing in an armchair by a sunny window with eyes gently closed." },
  { id: "b2_l7_0", scene: "Clean 2-panel cooking sequence with a small arrow pointing left-to-right. Left panel: hands washing crisp green vegetables under kitchen sink water. Right panel: chopping vegetables neatly on a wooden cutting board." },
  { id: "b2_l7_2", scene: "A simmering pastel cooking pot on a clean stove with its glass lid firmly closed and gentle steam curling beside a round kitchen timer." },
  { id: "b2_l8_0", scene: "A commuter inside a bright subway car holding an overhead strap with one hand while comfortably reading on a smartphone with the other." },
  { id: "b2_l8_3", scene: "Close-up of a hand holding a smartphone displaying a tiny low red battery icon while the owner looks slightly worried in the soft background." },
  { id: "b2_l9_0", scene: "Two smiling friends arriving at a warm new apartment doorway holding a potted green houseplant and a ribbon-wrapped housewarming gift box." },
  { id: "b2_l9_2", scene: "Cozy wooden desk where hands tie a coral satin ribbon around a small pastel gift box next to a cute birthday cake with a lit candle." },
  { id: "b2_l10_0", scene: "A charming neighborhood Korean coffee shop with a friendly young barista in a mint apron smiling behind a sleek espresso machine." },
  { id: "b2_l10_1", scene: "Clean 2-panel sequence. Left panel: late-night cafe shift wiping the counter under a moonlit window. Right panel: same student yawning sleepily at a morning study desk." },
  { id: "b2_l11_0", scene: "A young person rushing out an apartment front door in a hurry, while a forgotten brown leather wallet sits clearly on the entryway console table behind them." },
  { id: "b2_l11_1", scene: "A spilled coffee cup on a cafe table with a young person bowing politely and apologetically toward a forgiving friend." },
  { id: "b2_l12_0", scene: "A smiling learner resting chin on hand at a desk, with a dreamy pastel cloud above showing themselves chatting happily with Korean friends at a Seoul cafe." },
  { id: "b2_l12_3", scene: "A supportive friend placing an encouraging hand on a learner's shoulder as they study together at a warm sunlit table." },

  // === Intermediate 1 (14) ===
  { id: "i1_l1_1", scene: "Clean 2-panel transformation with arrow. Left panel: a newcomer looking puzzled holding a folded map in a busy Seoul station. Right panel: same person walking confidently with an iced coffee on a sunny Seoul street." },
  { id: "i1_l2_2", scene: "A young woman smiling politely at a cafe table, while a soft translucent thought cloud above her head shows a tiny pastel raincloud representing hidden sadness." },
  { id: "i1_l3_1", scene: "A student sitting down at a tidy desk with an open textbook, immediately resting their head on folded arms drifting into peaceful sleep." },
  { id: "i1_l3_2", scene: "A tired student at a study desk with a glowing warm lamp as soft coral sunrise light peeks through the bedroom window after an all-nighter." },
  { id: "i1_l5_0", scene: "Split 2-panel comparison. Left panel: a dimmed fancy restaurant storefront. Right panel: a bright cozy home kitchen where a person happily cooks a fresh meal in a pan." },
  { id: "i1_l5_2", scene: "Split 2-panel contrast. Left panel: happy shopper tapping a phone on a sofa as a neat parcel arrives. Right panel: same shopper looking puzzled holding an oversized sweater that does not fit." },
  { id: "i1_l6_2", scene: "Cross-section of a 2-floor pastel apartment: upstairs worker operating a vibrating drill, downstairs student covering ears at a desk unable to concentrate." },
  { id: "i1_l7_0", scene: "Colorful abstract musical notes floating from headphones inspiring diverse smiling young learners around a table opening Korean study notebooks." },
  { id: "i1_l8_3", scene: "Split window view. Left panel: gloomy rainy gray street under dark clouds. Right panel: brilliant clear blue sky and warm sunshine over the exact same street." },
  { id: "i1_l10_0", scene: "A pedestrian on a glistening icy winter sidewalk dramatically waving both arms to catch their balance just before slipping." },
  { id: "i1_l10_1", scene: "Modern airport terminal window showing heavy diagonal rain outside while calm travelers sit waiting beside luggage and a muted flight board." },
  { id: "i1_l10_2", scene: "Clean bright office hallway where a red alarm bell rings and calm people immediately walk briskly toward a green-lit emergency exit stairway." },
  { id: "i1_l11_1", scene: "Dark indigo city skyline outside an office window at night, one warm glowing desk lamp illuminating a worker finishing a report beside a coffee mug." },
  { id: "i1_l12_2", scene: "Warm Korean Lunar New Year living room, family members in soft pastel hanbok bowing respectfully beside a low table with a steaming bowl of rice cake soup." },

  // === Intermediate 2 (10) ===
  { id: "i2_l1_0", scene: "A determined young job seeker in neat attire preparing a portfolio binder and practicing confident interview posture in front of a mirror." },
  { id: "i2_l2_1", scene: "Bright modern conference room where three smiling teammates collaborate around a clean whiteboard with organized pastel sticky notes." },
  { id: "i2_l4_1", scene: "Split 2-panel contrast. Left panel: cozy traditional big family dinner table with six smiling relatives. Right panel: peaceful modern studio apartment with one person enjoying a calm solo dinner." },
  { id: "i2_l4_3", scene: "A smiling young person relaxing on a warm cream sofa lovingly cuddling a fluffy golden dog and a curled-up pastel cat." },
  { id: "i2_l5_3", scene: "Clean editorial nature illustration of clear blue Arctic ocean water with gently shrinking white icebergs under a warm golden sun." },
  { id: "i2_l6_1", scene: "Sleek minimalist creative studio where a friendly pastel robotic assistant arm organizes floating visual charts alongside a smiling human designer." },
  { id: "i2_l7_0", scene: "Bright store customer service counter where a shopper politely hands a shopping bag and paper receipt slip to a smiling clerk." },
  { id: "i2_l8_0", scene: "Clean minimalist car interior view showing a driver securely clicking a seatbelt buckle with a subtle reassuring mint glow." },
  { id: "i2_l9_0", scene: "Serene modern white-walled art gallery where two visitors admire a large luminous pastel abstract painting in a wooden frame." },
  { id: "i2_l10_1", scene: "Peaceful Korean hanok village with graceful curved tiled roofs preserved amidst lush soft-green trees and warm stone courtyard walls." },

  // === Advanced 1 & 2 (8 editorial scenes) ===
  { id: "a1_l1_1", scene: "Editorial magazine illustration of a round civic dialogue table where two groups—one holding architectural blueprints and one holding lush green leaves—lean forward to discuss calmly." },
  { id: "a1_l2_1", scene: "Editorial business illustration of a sleek glowing lavender microchip at the base of rising pastel bar columns with minimalist cargo ship silhouettes." },
  { id: "a1_l4_0", scene: "Gentle editorial illustration of a quiet sunlit countryside schoolyard with blooming trees alongside smiling elderly residents strolling peacefully in town." },
  { id: "a1_l6_0", scene: "Editorial illustration of a large crisp magnifying glass inspecting floating news cards, filtering out blurry coral rumors to highlight a clean mint-verified document." },
  { id: "a1_l8_1", scene: "Editorial metaphor of a sleek seesaw coming into harmony: tall city skyscrapers on one side balancing smoothly with vibrant regional towns and a high-speed train on the other." },
  { id: "a1_l9_0", scene: "Architectural editorial illustration blending a graceful curved Korean hanok tiled roof seamlessly with a sleek glass-and-stone modern museum facade." },
  { id: "a2_l6_0", scene: "Clean editorial landscape of slender white wind turbines and pastel solar panels powering a lush green sustainable eco-city under a clear sky." },
  { id: "a2_l8_0", scene: "Panoramic editorial timeline illustration transitioning smoothly left-to-right from a traditional Korean stone gate through steel bridges to a glowing modern Seoul skyline." }
];

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function generateOne(item, refBase64) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(API_KEY)}`;
  const parts = [];
  if (refBase64) {
    parts.push({ inlineData: { mimeType: "image/jpeg", data: refBase64 } });
  }
  parts.push({ text: `${STYLE_LOCK}\n\nScene: ${item.scene}` });

  const body = {
    contents: [{ role: "user", parts }],
    generationConfig: { responseModalities: ["IMAGE"] }
  };

  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (res.status === 429 || res.status === 503) {
      const wait = attempt * 4000;
      console.log(`  [${item.id}] HTTP ${res.status}, retrying in ${wait / 1000}s...`);
      await sleep(wait);
      continue;
    }
    if (!res.ok) {
      const errTxt = await res.text();
      throw new Error(`HTTP ${res.status}: ${errTxt.slice(0, 240)}`);
    }
    const json = await res.json();
    const resParts = json?.candidates?.[0]?.content?.parts || [];
    const imgPart = resParts.find(p => p.inlineData && p.inlineData.data);
    if (!imgPart) throw new Error("No image data returned in response");
    const ext = (imgPart.inlineData.mimeType || "").includes("png") ? "png" : "jpg";
    const outPath = path.join(OUT_DIR, `${item.id}.${ext}`);
    fs.writeFileSync(outPath, Buffer.from(imgPart.inlineData.data, "base64"));
    return `${item.id}.${ext}`;
  }
  throw new Error("Exhausted 3 retries due to rate/capacity limits");
}

function updateDataGrammarArt() {
  const files = fs.readdirSync(OUT_DIR)
    .filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f))
    .sort();
  const mapEntries = files.map(f => {
    const key = f.replace(/\.(jpg|jpeg|png|webp)$/i, "");
    return `    "${key}": "${f}"`;
  }).join(",\n");

  const code = `// Gaga Korean v1.0 — Curated Grammar Illustration Loader (auto-synced)
// Only renders an illustration when a verified 1:1 image asset exists (zero mismatched boxes, zero emojis).
(function () {
  const FILES = {
${mapEntries}
  };

  window.GAGA_GRAMMAR_ART = {
    FILES,
    getHtml(lessonId, grammarIdx, altText) {
      const key = \`\${lessonId}_\${grammarIdx}\`;
      const file = FILES[key];
      if (!file) return "";
      const safeAlt = String(altText || "").replace(/"/g, "&quot;");
      return \`<img class="g-art-img" src="images/grammar/\${file}" alt="\${safeAlt}" loading="lazy" onerror="this.closest('.g-art-frame').style.display='none'" />\`;
    }
  };
})();
`;
  fs.writeFileSync(DATA_ART_PATH, code, "utf8");
  console.log(`\nUpdated data-grammar-art.js with ${files.length} verified illustrations.`);
}

async function main() {
  if (!API_KEY) {
    console.error('ERROR: Set GEMINI_API_KEY first.\nPowerShell: $env:GEMINI_API_KEY="AIza..."');
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const refBase64 = fs.existsSync(REF_IMG_PATH) ? fs.readFileSync(REF_IMG_PATH).toString("base64") : null;
  console.log(`Model: ${MODEL} | Filter: ${FILTER} | Style Reference: ${refBase64 ? "b1_l2_0.jpg attached" : "none"}`);

  const target = SCENES.filter(s => FILTER === "all" || s.id.startsWith(`${FILTER}_`));
  let created = 0, skipped = 0, failed = 0;

  for (const item of target) {
    const existing = ["jpg", "png", "webp"].find(ext => fs.existsSync(path.join(OUT_DIR, `${item.id}.${ext}`)));
    if (existing) {
      skipped++;
      continue;
    }
    try {
      process.stdout.write(`Generating ${item.id}... `);
      const savedFile = await generateOne(item, refBase64);
      console.log(`OK (${savedFile})`);
      created++;
      await sleep(1500);
    } catch (err) {
      console.log(`FAIL (${err.message})`);
      failed++;
    }
  }

  updateDataGrammarArt();
  console.log(`Done! Created: ${created}, Skipped: ${skipped}, Failed: ${failed}`);
}

main().catch(err => { console.error(err); process.exit(1); });
