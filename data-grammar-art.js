// Gaga Korean v1.0 — Curated Grammar Illustration Loader (JPG assets in images/grammar/)
// Only renders an illustration when a verified 1:1 image asset exists (zero mismatched boxes, zero emojis).
(function () {
  const AVAILABLE = new Set([
    "b1_l1_0.jpg",
    "b1_l1_2.jpg",
    "b1_l2_0.jpg",
    "b1_l2_1.jpg",
    "b1_l2_2.jpg",
    "b1_l3_0.jpg",
    "b1_l3_1.jpg",
    "b1_l3_3.jpg",
    "b1_l4_1.jpg",
    "b1_l4_2.jpg",
    "b1_l5_0.jpg",
    "b1_l5_2.jpg",
    "b1_l5_3.jpg",
    "b1_l6_0.jpg",
    "b1_l6_1.jpg",
    "b1_l6_2.jpg",
    "b1_l6_3.jpg",
    "b1_l7_0.jpg",
    "b1_l7_2.jpg",
    "b1_l8_0.jpg",
    "b1_l8_1.jpg",
    "b1_l8_3.jpg",
    "b1_l9_0.jpg",
    "b1_l9_1.jpg",
    "b1_l10_0.jpg"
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
