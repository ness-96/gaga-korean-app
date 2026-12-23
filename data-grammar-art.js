// Gaga Korean v1.0 — Curated Grammar Illustration Loader (JPG/WebP assets in images/grammar/)
// Only renders an illustration when a verified 1:1 image asset exists (zero mismatched boxes, zero emojis).
(function () {
  const AVAILABLE = new Set([
    "b1_l2_0.jpg",
    "b1_l5_0.jpg",
    "b1_l8_1.jpg"
  ]);

  window.GAGA_GRAMMAR_ART = {
    AVAILABLE,
    getHtml(lessonId, grammarIdx, altText) {
      const file = `${lessonId}_${grammarIdx}.jpg`;
      if (!AVAILABLE.has(file)) return "";
      const safeAlt = String(altText || "").replace(/"/g, "&quot;");
      return `<img class="g-art-img" src="images/grammar/${file}" alt="${safeAlt}" loading="lazy" onerror="this.closest('.g-art-frame').style.display='none'" />`;
    }
  };
})();
