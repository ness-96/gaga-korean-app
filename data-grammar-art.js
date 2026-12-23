// Gaga Korean v1.0 — Curated Grammar Illustration Loader (PNG/WebP assets in images/grammar/)
// Only renders an illustration when a verified 1:1 image asset exists (zero mismatched boxes, zero emojis).
(function () {
  // Exact list of generated 1:1 illustration files inside `images/grammar/` (add filenames as generated)
  const AVAILABLE = new Set([
    // e.g. "b1_l2_0.png", "b1_l8_1.png"
  ]);

  window.GAGA_GRAMMAR_ART = {
    AVAILABLE,
    getHtml(lessonId, grammarIdx, altText) {
      const file = `${lessonId}_${grammarIdx}.png`;
      if (!AVAILABLE.has(file)) return "";
      const safeAlt = String(altText || "").replace(/"/g, "&quot;");
      return `<img class="g-art-img" src="images/grammar/${file}" alt="${safeAlt}" loading="lazy" onerror="this.closest('.g-art-frame').style.display='none'" />`;
    }
  };
})();
