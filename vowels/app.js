(function () {
  "use strict";

  const STORAGE_KEY = "gaga_korean_app_v1";
  const FORMANT_API_URL = new URLSearchParams(location.search).get("analysisApi") || "https://korean-vowel-formant-api.onrender.com";

  const FLAGS = {
    ru: `<svg class="flag-svg" viewBox="0 0 36 24"><rect width="36" height="24" rx="2" fill="#FFFFFF"/><rect y="8" width="36" height="8" fill="#0039A6"/><rect y="16" width="36" height="8" fill="#D52B1E"/><rect x="0.5" y="0.5" width="35" height="23" rx="1.8" fill="none" stroke="rgba(0,0,0,0.14)"/></svg>`,
    uk: `<svg class="flag-svg" viewBox="0 0 36 24"><rect width="36" height="12" fill="#0057B7"/><rect y="12" width="36" height="12" fill="#FFD700"/><rect x="0.5" y="0.5" width="35" height="23" rx="1.8" fill="none" stroke="rgba(0,0,0,0.12)"/></svg>`,
    en: `<svg class="flag-svg" viewBox="0 0 36 24"><rect width="36" height="24" fill="#FFFFFF"/><g fill="#B22234"><rect y="0" width="36" height="1.85"/><rect y="3.7" width="36" height="1.85"/><rect y="7.4" width="36" height="1.85"/><rect y="11.1" width="36" height="1.85"/><rect y="14.8" width="36" height="1.85"/><rect y="18.5" width="36" height="1.85"/><rect y="22.15" width="36" height="1.85"/></g><rect width="15.2" height="12.95" fill="#3C3B6E"/><g fill="#FFFFFF"><circle cx="2.5" cy="2.2" r="0.65"/><circle cx="5.5" cy="2.2" r="0.65"/><circle cx="8.5" cy="2.2" r="0.65"/><circle cx="11.5" cy="2.2" r="0.65"/><circle cx="4" cy="4.3" r="0.65"/><circle cx="7" cy="4.3" r="0.65"/><circle cx="10" cy="4.3" r="0.65"/><circle cx="13" cy="4.3" r="0.65"/><circle cx="2.5" cy="6.4" r="0.65"/><circle cx="5.5" cy="6.4" r="0.65"/><circle cx="8.5" cy="6.4" r="0.65"/><circle cx="11.5" cy="6.4" r="0.65"/><circle cx="4" cy="8.5" r="0.65"/><circle cx="7" cy="8.5" r="0.65"/><circle cx="10" cy="8.5" r="0.65"/><circle cx="13" cy="8.5" r="0.65"/><circle cx="2.5" cy="10.6" r="0.65"/><circle cx="5.5" cy="10.6" r="0.65"/><circle cx="8.5" cy="10.6" r="0.65"/><circle cx="11.5" cy="10.6" r="0.65"/></g><rect x="0.5" y="0.5" width="35" height="23" rx="1.8" fill="none" stroke="rgba(0,0,0,0.12)"/></svg>`,
    ko: `<svg class="flag-svg" viewBox="0 0 36 24"><rect width="36" height="24" fill="#FFFFFF"/><g transform="translate(18 12) rotate(33.7)"><circle cx="0" cy="0" r="5.4" fill="#CD2E3A"/><path d="M-5.4 0 A5.4 5.4 0 0 0 5.4 0 Z" fill="#0047A0"/><circle cx="-2.7" cy="0" r="2.7" fill="#CD2E3A"/><circle cx="2.7" cy="0" r="2.7" fill="#0047A0"/></g><g fill="#111111"><g transform="translate(8.4 6.2) rotate(-56.3)"><rect x="-3.4" y="-2.2" width="6.8" height="1.1"/><rect x="-3.4" y="-0.55" width="6.8" height="1.1"/><rect x="-3.4" y="1.1" width="6.8" height="1.1"/></g><g transform="translate(27.6 17.8) rotate(-56.3)"><rect x="-3.4" y="-2.2" width="3.0" height="1.1"/><rect x="0.4" y="-2.2" width="3.0" height="1.1"/><rect x="-3.4" y="-0.55" width="3.0" height="1.1"/><rect x="0.4" y="-0.55" width="3.0" height="1.1"/><rect x="-3.4" y="1.1" width="3.0" height="1.1"/><rect x="0.4" y="1.1" width="3.0" height="1.1"/></g><g transform="translate(27.6 6.2) rotate(56.3)"><rect x="-3.4" y="-2.2" width="3.0" height="1.1"/><rect x="0.4" y="-2.2" width="3.0" height="1.1"/><rect x="-3.4" y="-0.55" width="6.8" height="1.1"/><rect x="-3.4" y="1.1" width="3.0" height="1.1"/><rect x="0.4" y="1.1" width="3.0" height="1.1"/></g><g transform="translate(8.4 17.8) rotate(56.3)"><rect x="-3.4" y="-2.2" width="6.8" height="1.1"/><rect x="-3.4" y="-0.55" width="3.0" height="1.1"/><rect x="0.4" y="-0.55" width="3.0" height="1.1"/><rect x="-3.4" y="1.1" width="6.8" height="1.1"/></g></g><rect x="0.5" y="0.5" width="35" height="23" rx="1.8" fill="none" stroke="rgba(0,0,0,0.16)"/></svg>`
  };

  const LANG_META = [
    { code: "ru", label: "Русский" },
    { code: "uk", label: "Українська" },
    { code: "en", label: "English" },
    { code: "ko", label: "한국어" }
  ];

  // Native Korean reference formant averages (Yang 1992 + Yoon & Kang 2014)
  const REF_SERIES = [
    { gender: "male", values: { "ㅣ": [341, 2219], "ㅔ": [490, 1968], "ㅐ": [591, 1849], "ㅏ": [738, 1372], "ㅓ": [608, 1121], "ㅡ": [405, 1488], "ㅗ": [453, 945], "ㅜ": [369, 981] } },
    { gender: "male", values: { "ㅣ": [325, 1960], "ㅔ": [448, 1739], "ㅐ": [444, 1717], "ㅏ": [638, 1333], "ㅓ": [486, 1100], "ㅡ": [374, 1381], "ㅗ": [412, 984], "ㅜ": [333, 1066] } },
    { gender: "female", values: { "ㅣ": [344, 2814], "ㅔ": [650, 2377], "ㅐ": [677, 2285], "ㅏ": [986, 1794], "ㅓ": [765, 1371], "ㅡ": [447, 1703], "ㅗ": [499, 1029], "ㅜ": [422, 1021] } },
    { gender: "female", values: { "ㅣ": [360, 2442], "ㅔ": [500, 2168], "ㅐ": [480, 2173], "ㅏ": [825, 1688], "ㅓ": [595, 1286], "ㅡ": [410, 1706], "ㅗ": [450, 1103], "ㅜ": [357, 1203] } }
  ];

  // Live native Korean speaker dataset loaded from /shared-data (same as KoreanVowel)
  let sharedSpeakerData = [];

  function getTargetRef(vowel, gender) {
    const g = gender || "female";
    const raw = sharedSpeakerData
      .filter(d => d && d.vowel === vowel && d.gender === g && Number.isFinite(Number(d.f1)) && Number.isFinite(Number(d.f2)));
    if (raw.length >= 3) {
      const f1s = raw.map(d => Number(d.f1)).sort((a, b) => a - b);
      const f2s = raw.map(d => Number(d.f2)).sort((a, b) => a - b);
      const mid = Math.floor(raw.length / 2);
      return { f1: Math.round(f1s[mid]), f2: Math.round(f2s[mid]) };
    }
    const list = REF_SERIES.filter(s => s.gender === g).map(s => s.values[vowel]);
    const f1 = Math.round(list.reduce((a, b) => a + b[0], 0) / list.length);
    const f2 = Math.round(list.reduce((a, b) => a + b[1], 0) / list.length);
    return { f1, f2 };
  }

  const VOWEL_LIST = [
    {
      v: "ㅏ", syl: "아", audio: "v_a", rom: "a", ipa: "[a]",
      mouth: { ru: "Рот широко открыт", uk: "Рот широко відкритий", en: "Wide open mouth", ko: "입 크게 벌림" },
      lips: { ru: "Губы расслаблены", uk: "Губи розслаблені", en: "Unrounded lips", ko: "입술 평순" },
      tongue: { ru: "Язык внизу", uk: "Язик унизу", en: "Low central tongue", ko: "혀 낮게" },
      tip: {
        ru: "Откройте рот широко вниз и произнесите чистый звук «а», как в слове «мама».",
        uk: "Широко відкрийте рот униз і вимовте чистий звук «а», як у слові «мама».",
        en: "Open your mouth wide vertically and say a clear 'ah' as in 'father'.",
        ko: "턱을 아래로 충분히 내리고 입을 크게 벌려 맑게 '아' 하고 발음하세요."
      },
      trap: {
        ru: "Не путайте с ㅓ: для ㅏ рот открыт шире и звук ярче.",
        uk: "Не плутайте з ㅓ: для ㅏ рот відкритий ширше, звук яскравіший.",
        en: "Unlike ㅓ, keep your jaw dropped lower for a brighter 'a'.",
        ko: "ㅓ보다 턱을 더 내리고 소리를 밝게 내세요."
      },
      examples: [
        { ko: "아이", audio: "w_ai", ru: "ребёнок", uk: "дитина", en: "child" },
        { ko: "바다", audio: "w_bada", ru: "море", uk: "море", en: "sea" },
        { ko: "사랑", audio: "w_sarang", ru: "любовь", uk: "кохання", en: "love" }
      ]
    },
    {
      v: "ㅓ", syl: "어", audio: "v_eo", rom: "eo", ipa: "[ʌ]",
      mouth: { ru: "Рот полуоткрыт", uk: "Рот напіввідкритий", en: "Half-open mouth", ko: "입 중간 열림" },
      lips: { ru: "Губы НЕ округлены!", uk: "Губи НЕ округлені!", en: "Unrounded lips!", ko: "입술 둥글지 않게!" },
      tongue: { ru: "Язык сзади", uk: "Язик позаду", en: "Back tongue", ko: "혀 뒤쪽" },
      tip: {
        ru: "Приоткройте рот как для «а», но не округляйте губы и произнесите глубокое «о» из горла.",
        uk: "Привідкрийте рот як для «а», але НЕ округлюйте губи, і вимовте глибоке «о».",
        en: "Relax your lips completely (do NOT round them) and say 'uh/aw' from the back of the mouth.",
        ko: "입술을 둥글게 말지 말고 편하게 편 상태에서 목 안쪽으로 '어' 하고 소리 내세요."
      },
      trap: {
        ru: "Главная ошибка: округлять губы! Если губы трубочкой — получится ㅗ (오), а не ㅓ (어).",
        uk: "Головна помилка: округлювати губи! Якщо губи трубочкою — вийде ㅗ (오), а не ㅓ (어).",
        en: "Key trap: rounding your lips turns ㅓ into ㅗ! Keep lips flat and relaxed.",
        ko: "입술을 둥글게 모으면 '오(ㅗ)'가 됩니다. 입술에 힘을 빼세요!"
      },
      examples: [
        { ko: "어머니", audio: "w_eomeoni", ru: "мама", uk: "мама", en: "mother" },
        { ko: "커피", audio: "w_keopi", ru: "кофе", uk: "кава", en: "coffee" },
        { ko: "벌", audio: "w_beol", ru: "пчела", uk: "бджола", en: "bee" }
      ]
    },
    {
      v: "ㅗ", syl: "오", audio: "v_o", rom: "o", ipa: "[o]",
      mouth: { ru: "Рот узкий", uk: "Рот вузький", en: "Small opening", ko: "입 작게" },
      lips: { ru: "Губы трубочкой (O)", uk: "Губи трубочкою (O)", en: "Tightly rounded lips", ko: "입술 동그랗게" },
      tongue: { ru: "Язык сзади", uk: "Язик позаду", en: "Back tongue", ko: "혀 뒤쪽" },
      tip: {
        ru: "Вытяните губы в чёткий маленький кружок (как для поцелуя) и произнесите чистое «о».",
        uk: "Витягніть губи в чітке маленьке коло і вимовте чисте «о».",
        en: "Round your lips tightly forward into a small circle and say a clean 'oh'.",
        ko: "입술을 앞으로 내밀어 작고 동그랗게 모으고 '오' 하고 발음하세요."
      },
      trap: {
        ru: "Сравните: 커피 (кофе, ㅓ) vs 코피 (кровь из носа, ㅗ)! Губы решают всё.",
        uk: "Порівняйте: 커피 (кава, ㅓ) vs 코피 (кров із носа, ㅗ)! Губи вирішують усе.",
        en: "Compare: 커피 (coffee, ㅓ) vs 코피 (nosebleed, ㅗ)! Lip rounding makes the difference.",
        ko: "커피(ㅓ)와 코피(ㅗ)의 차이는 입술을 동그랗게 모으느냐에 달려 있어요."
      },
      examples: [
        { ko: "오이", audio: "w_oi", ru: "огурец", uk: "огірок", en: "cucumber" },
        { ko: "코피", audio: "w_kopi", ru: "кровь из носа", uk: "кров із носа", en: "nosebleed" },
        { ko: "볼", audio: "w_bol", ru: "щека", uk: "щока", en: "cheek" }
      ]
    },
    {
      v: "ㅜ", syl: "우", audio: "v_u", rom: "u", ipa: "[u]",
      mouth: { ru: "Рот очень узкий", uk: "Рот дуже вузький", en: "Very small opening", ko: "입 아주 작게" },
      lips: { ru: "Губы сильно вперёд", uk: "Губи сильно вперед", en: "Protruded rounded lips", ko: "입술 쭉 내밈" },
      tongue: { ru: "Язык высоко сзади", uk: "Язик високо позаду", en: "High back tongue", ko: "혀 높고 뒤쪽" },
      tip: {
        ru: "Вытяните губы вперёд сильнее, чем для ㅗ, и произнесите глубокое «у».",
        uk: "Витягніть губи вперед сильніше, ніж для ㅗ, і вимовте глибоке «у».",
        en: "Push your lips forward into a tight small circle and say 'oo' as in 'moon'.",
        ko: "입술을 오(ㅗ)보다 더 작고 둥글게 앞으로 내밀어 '우' 하고 발음하세요."
      },
      trap: {
        ru: "Сравните: 굴 (устрица, ㅜ) vs 글 (текст, ㅡ). Для ㅜ губы круглые, для ㅡ — растянуты в улыбку.",
        uk: "Порівняйте: 굴 (устриця, ㅜ) vs 글 (текст, ㅡ). Для ㅜ губи круглі, для ㅡ — розтягнуті.",
        en: "Compare: 굴 (oyster, ㅜ) vs 글 (text, ㅡ). Round lips for ㅜ, flat smile for ㅡ.",
        ko: "굴(ㅜ)과 글(ㅡ)을 비교해 보세요. ㅜ는 둥글게, ㅡ는 옆으로 펴요."
      },
      examples: [
        { ko: "우유", audio: "w_uyu", ru: "молоко", uk: "молоко", en: "milk" },
        { ko: "구름", audio: "w_gureum", ru: "облако", uk: "хмара", en: "cloud" },
        { ko: "굴", audio: "w_gul", ru: "устрица", uk: "устриця", en: "oyster" }
      ]
    },
    {
      v: "ㅡ", syl: "으", audio: "v_eu", rom: "eu", ipa: "[ɯ]",
      mouth: { ru: "Рот узкий", uk: "Рот вузький", en: "Narrow opening", ko: "입 좁게" },
      lips: { ru: "Губы в плоскую улыбку", uk: "Губи в пласку усмішку", en: "Flat spread lips", ko: "입술 옆으로 평평하게" },
      tongue: { ru: "Язык высоко", uk: "Язик високо", en: "High central-back", ko: "혀 높게" },
      tip: {
        ru: "Растяните уголки губ в лёгкую улыбку (зубы почти сомкнуты) и произнесите мягкое «ы».",
        uk: "Розтягніть куточки губ у легку усмішку (зуби майже зімкнуті) і вимовте м'яке «и»/«ы».",
        en: "Pull your lips wide into a flat smile with teeth nearly closed and say 'eu' without rounding.",
        ko: "입꼬리를 양옆으로 당겨 평평하게 만든 뒤 '으' 하고 발음하세요."
      },
      trap: {
        ru: "Не выпячивайте губы (иначе выйдет ㅜ), и не делайте звук слишком твёрдым, как русское «ы».",
        uk: "Не витягуйте губи вперед (інакше вийде ㅜ) — тримайте їх пласкими.",
        en: "Keep your lips completely flat—any rounding turns ㅡ into ㅜ.",
        ko: "입술이 조금이라도 앞으로 나오면 우(ㅜ)처럼 들립니다."
      },
      examples: [
        { ko: "음식", audio: "w_eumsik", ru: "еда", uk: "їжа", en: "food" },
        { ko: "글", audio: "w_geul", ru: "текст, пост", uk: "текст, пост", en: "text, writing" },
        { ko: "크다", audio: "w_keuda", ru: "большой", uk: "великий", en: "big" }
      ]
    },
    {
      v: "ㅣ", syl: "이", audio: "v_i", rom: "i", ipa: "[i]",
      mouth: { ru: "Рот узкий", uk: "Рот вузький", en: "Narrow opening", ko: "입 좁게" },
      lips: { ru: "Улыбка в стороны", uk: "Усмішка в сторони", en: "Wide smile", ko: "입꼬리 옆으로" },
      tongue: { ru: "Язык высоко впереди", uk: "Язик високо спереду", en: "High front tongue", ko: "혀 높고 앞쪽" },
      tip: {
        ru: "Поднимите язык близко к переднему нёбу и улыбнитесь, произнося чёткое «и».",
        uk: "Підніміть язик близько до переднього піднебіння й усміхніться, вимовляючи чітке «і».",
        en: "Raise your tongue high toward the front of your mouth and smile to say 'ee' as in 'see'.",
        ko: "혀를 앞쪽 입천장 가까이 높이고 입꼬리를 당겨 맑게 '이' 하고 발음하세요."
      },
      trap: {
        ru: "Язык намного ближе к зубам, чем в ㅡ (으). Сравните: 길 (дорога) vs 글 (текст).",
        uk: "Язик набагато ближче до зубів, ніж у ㅡ (으). Порівняйте: 길 (дорога) vs 글 (текст).",
        en: "Tongue is much further forward than in ㅡ. Compare: 길 (road) vs 글 (text).",
        ko: "으(ㅡ)보다 혀를 훨씬 앞쪽으로 밀어 주세요. (길 vs 글)"
      },
      examples: [
        { ko: "이름", audio: "w_ireum", ru: "имя", uk: "ім'я", en: "name" },
        { ko: "길", audio: "w_gil", ru: "дорога", uk: "дорога", en: "road" },
        { ko: "비", audio: "w_bi", ru: "дождь", uk: "дощ", en: "rain" }
      ]
    },
    {
      v: "ㅐ", syl: "애", audio: "v_ae", rom: "ae", ipa: "[ɛ]",
      mouth: { ru: "Рот открыт шире ㅔ", uk: "Рот відкритий ширше за ㅔ", en: "Slightly wider than ㅔ", ko: "에보다 입 살짝 크게" },
      lips: { ru: "Губы расслаблены", uk: "Губи розслаблені", en: "Unrounded lips", ko: "입술 평순" },
      tongue: { ru: "Язык впереди", uk: "Язик спереду", en: "Front tongue", ko: "혀 앞쪽" },
      tip: {
        ru: "Похоже на открытое «э» (как английское 'a' в 'cat'). Язык спереди, челюсть слегка опущена.",
        uk: "Схоже на відкрите «е» (як англійське 'a' у 'cat'). Язик спереду, щелепа злегка опущена.",
        en: "Like 'e/a' in 'bed/cat'. Keep tongue forward and open jaw slightly wider than ㅔ.",
        ko: "혀를 앞쪽에 두고 입을 에(ㅔ)보다 살짝 더 벌려 '애' 하고 발음하세요."
      },
      trap: {
        ru: "В современном корейском ㅐ и ㅔ звучат почти одинаково! Различайте их по написанию и контексту.",
        uk: "У сучасній корейській ㅐ та ㅔ звучать майже однаково! Розрізняйте їх за правописом і контекстом.",
        en: "In modern Seoul Korean, ㅐ and ㅔ sound nearly identical—distinguish them by spelling and context!",
        ko: "현대 한국어에서는 ㅐ와 ㅔ 발음이 거의 비슷해졌어요. 단어 철자와 문맥으로 익히는 것이 중요합니다!"
      },
      examples: [
        { ko: "개", audio: "w_gae", ru: "собака / штука", uk: "собака / штука", en: "dog / item counter" },
        { ko: "배추", audio: "w_baechu", ru: "пекинская капуста", uk: "пекінська капуста", en: "napa cabbage" },
        { ko: "생일", audio: "w_saengil", ru: "день рождения", uk: "день народження", en: "birthday" }
      ]
    },
    {
      v: "ㅔ", syl: "에", audio: "v_e", rom: "e", ipa: "[e]",
      mouth: { ru: "Рот полуоткрыт", uk: "Рот напіввідкритий", en: "Mid-open mouth", ko: "입 중간 열림" },
      lips: { ru: "Губы расслаблены", uk: "Губи розслаблені", en: "Unrounded lips", ko: "입술 평순" },
      tongue: { ru: "Язык впереди", uk: "Язик спереду", en: "Mid-front tongue", ko: "혀 앞쪽" },
      tip: {
        ru: "Чёткое «э» как в слове «это». Челюсть чуть выше, чем для ㅐ.",
        uk: "Чітке «е» як у слові «ехо». Щелепа трохи вище, ніж для ㅐ.",
        en: "A clean 'eh' as in 'met'. Tongue forward, jaw slightly higher than ㅐ.",
        ko: "혀를 앞쪽에 두고 입을 중간 정도만 벌려 '에' 하고 발음하세요."
      },
      trap: {
        ru: "Помните: 개 (собака) и 게 (краб) в речи звучат почти одинаково — запоминайте слова с примерами!",
        uk: "Пам'ятайте: 개 (собака) та 게 (краб) звучать майже однаково — запам'ятовуйте слова у контексті!",
        en: "Note: 개 (dog) and 게 (crab) sound nearly identical in everyday speech.",
        ko: "개(애)와 게(에)는 실제 회화에서 소리가 매우 비슷하니 뜻과 함께 익혀 두세요."
      },
      examples: [
        { ko: "게", audio: "w_ge", ru: "краб", uk: "краб", en: "crab" },
        { ko: "세계", audio: "w_segye", ru: "мир", uk: "світ", en: "world" },
        { ko: "매일", audio: "w_maeil", ru: "каждый день", uk: "щодня", en: "every day" }
      ]
    }
  ];

  const QUIZ_PAIRS = [
    { q: { ko: "커피", audio: "w_keopi", ru: "кофе", uk: "кава", en: "coffee" }, alt: { ko: "코피", audio: "w_kopi", ru: "кровь из носа", uk: "кров із носа", en: "nosebleed" }, contrast: "ㅓ vs ㅗ" },
    { q: { ko: "코피", audio: "w_kopi", ru: "кровь из носа", uk: "кров із носа", en: "nosebleed" }, alt: { ko: "커피", audio: "w_keopi", ru: "кофе", uk: "кава", en: "coffee" }, contrast: "ㅓ vs ㅗ" },
    { q: { ko: "거기", audio: "w_geogi", ru: "там", uk: "там", en: "there" }, alt: { ko: "고기", audio: "w_gogi", ru: "мясо", uk: "м'ясо", en: "meat" }, contrast: "ㅓ vs ㅗ" },
    { q: { ko: "고기", audio: "w_gogi", ru: "мясо", uk: "м'ясо", en: "meat" }, alt: { ko: "거기", audio: "w_geogi", ru: "там", uk: "там", en: "there" }, contrast: "ㅓ vs ㅗ" },
    { q: { ko: "멀다", audio: "w_meolda", ru: "далёкий", uk: "далекий", en: "far" }, alt: { ko: "몰다", audio: "w_molda", ru: "водить (машину)", uk: "керувати авто", en: "to drive" }, contrast: "ㅓ vs ㅗ" },
    { q: { ko: "그분", audio: "w_geubun", ru: "тот человек", uk: "та людина", en: "that person" }, alt: { ko: "구분", audio: "w_gubun", ru: "разделение", uk: "розрізнення", en: "distinction" }, contrast: "ㅡ vs ㅜ" },
    { q: { ko: "구분", audio: "w_gubun", ru: "разделение", uk: "розрізнення", en: "distinction" }, alt: { ko: "그분", audio: "w_geubun", ru: "тот человек", uk: "та людина", en: "that person" }, contrast: "ㅡ vs ㅜ" },
    { q: { ko: "그", audio: "w_geu", ru: "тот", uk: "той", en: "that" }, alt: { ko: "구", audio: "w_gu", ru: "девять (9)", uk: "дев'ять (9)", en: "nine (9)" }, contrast: "ㅡ vs ㅜ" },
    { q: { ko: "발", audio: "w_bal", ru: "нога (ступня)", uk: "ступня", en: "foot" }, alt: { ko: "벌", audio: "w_beol", ru: "пчела", uk: "бджола", en: "bee" }, contrast: "ㅏ vs ㅓ" },
    { q: { ko: "산", audio: "w_san", ru: "гора", uk: "гора", en: "mountain" }, alt: { ko: "선", audio: "w_seon", ru: "линия", uk: "лінія", en: "line" }, contrast: "ㅏ vs ㅓ" },
    { q: { ko: "길", audio: "w_gil", ru: "дорога", uk: "дорога", en: "road" }, alt: { ko: "글", audio: "w_geul", ru: "текст", uk: "текст", en: "text" }, contrast: "ㅣ vs ㅡ" },
    { q: { ko: "어머니", audio: "w_eomeoni", ru: "мама", uk: "мама", en: "mother" }, alt: { ko: "오이", audio: "w_oi", ru: "огурец", uk: "огірок", en: "cucumber" }, contrast: "ㅓ vs ㅗ" }
  ];

  const UI = {
    ru: {
      back: "← Все курсы",
      title: "Тренировка корейских гласных",
      tabs: { guide: "Гласные и гид", coach: " Тренировка произношения", quiz: " Тест на слух" },
      mapGuideTitle: " Что показывает эта схема?",
      mapGuideDesc: "Это карта того, <strong>насколько широко открыт рот (вверх–вниз)</strong> и <strong>где находится язык — впереди или сзади (влево–вправо)</strong>, когда корейцы произносят гласные. Если зелёная точка (ваш голос) попадает в цветную зону — вы звучите как носитель!",
      gateTitle: "Сначала выберите тип вашего голоса",
      gateDesc: "У мужчин и женщин разная длина голосовых связок, поэтому диапазоны частот (F1·F2) и голос носителя настраиваются отдельно для точного анализа.",
      female: "Женский",
      male: "Мужской",
      femaleSub: "Женская эталонная зона и женский голос",
      maleSub: "Мужская эталонная зона и мужской голос",
      listenVowel: "Слушать гласную",
      examplesTitle: "Примеры слов с этой гласной",
      voiceLabel: "Эталон:",
      listenFirst: " Слушать носителя",
      micStart: " Включить микрофон",
      micStop: "⏹ Пауза",
      micLevel: "Уровень голоса",
      micReady: "Выберите гласную, нажмите «Включить микрофон» и тяните звук ровно 1–2 секунды.",
      micListening: "Слушаю… Тяните гласную ровно и спокойно 1–2 секунды.",
      micWaking: "Ожидание стабильного участка / подключение сервера Praat…",
      micDenied: "Нет доступа к микрофону. Разрешите микрофон в настройках браузера.",
      scoreLabel: "Точность произношения",
      axisFront: "Язык вперёд ←",
      axisBack: "→ Язык назад",
      axisClosed: "↑ Рот уже",
      axisOpen: "↓ Рот шире",
      legendTarget: "Зона носителя",
      legendYou: "Ваше произношение",
      legendSaved: "Записи 1–3",
      recordBtn: "Записать попытку",
      recordDone: "Записано 3/3",
      clearBtn: "Очистить",
      tryPrefix: "Попытка",
      inZone: "В зоне!",
      adjust: "Коррекция",
      waiting: "—",
      techToggle: "Технические данные Praat F1 / F2 (Hz)",
      perfect: " Отлично! Вы точно попали в зону произношения носителя!",
      openMore: " Откройте рот чуть шире (опустите челюсть ниже).",
      openLess: " Прикройте рот чуть-чуть (поднимите челюсть выше).",
      tongueBack: " Отведите язык немного назад.",
      tongueFront: " Продвиньте язык немного вперёд.",
      roundMore: " Округлите губы сильнее трубочкой!",
      roundLess: " Не округляйте губы — держите их расслабленно и плоско!",
      quizTitle: "Что вы услышали?",
      quizPlay: " Слушать снова",
      quizNext: "Следующий →",
      quizRestart: "Пройти заново",
      quizDone: "Тест завершён!",
      correct: "Верно!",
      wrong: "× Почти! Правильный ответ:"
    },
    uk: {
      back: "← Усі курси",
      title: "Тренування корейських голосних",
      tabs: { guide: "Голосні та гід", coach: " Тренування вимови", quiz: " Тест на слух" },
      mapGuideTitle: " Що показує ця схема?",
      mapGuideDesc: "Це карта того, <strong>наскільки широко відкритий рот (угору–вниз)</strong> і <strong>де знаходиться язик — попереду чи позаду (вліво–вправо)</strong>, коли корейці вимовляють голосні. Якщо зелена точка (ваш голос) потрапляє у кольорову зону — ви звучите як носій!",
      gateTitle: "Спочатку оберіть тип вашого голосу",
      gateDesc: "У чоловіків і жінок різна довжина голосових зв'язок, тому діапазони частот (F1·F2) та голос носія налаштовуються окремо для точного аналізу.",
      female: "Жіночий",
      male: "Чоловічий",
      femaleSub: "Жіноча еталонна зона та жіночий голос",
      maleSub: "Чоловіча еталонна зона та чоловічий голос",
      listenVowel: "Слухати голосну",
      examplesTitle: "Приклади слів із цією голосною",
      voiceLabel: "Еталон:",
      listenFirst: " Слухати носія",
      micStart: " Увімкнути мікрофон",
      micStop: "⏹ Пауза",
      micLevel: "Рівень голосу",
      micReady: "Оберіть голосну, натисніть «Увімкнути мікрофон» і тягніть звук рівно 1–2 секунди.",
      micListening: "Слухаю… Тягніть голосну рівно й спокійно 1–2 секунди.",
      micWaking: "Очікування стабільного звуку / підключення сервера Praat…",
      micDenied: "Немає доступу до мікрофона. Дозвольте мікрофон у браузері.",
      scoreLabel: "Точність вимови",
      axisFront: "Язик уперед ←",
      axisBack: "→ Язик назад",
      axisClosed: "↑ Рот вужче",
      axisOpen: "↓ Рот ширше",
      legendTarget: "Зона носія",
      legendYou: "Ваша вимова",
      legendSaved: "Записи 1–3",
      recordBtn: "Записати спробу",
      recordDone: "Записано 3/3",
      clearBtn: "Очистити",
      tryPrefix: "Спроба",
      inZone: "У зоні!",
      adjust: "Корекція",
      waiting: "—",
      techToggle: "Технічні дані Praat F1 / F2 (Hz)",
      perfect: " Чудово! Ви точно потрапили в зону вимови носія!",
      openMore: " Відкрийте рот трохи ширше (опустіть щелепу нижче).",
      openLess: " Прикрийте рот трохи (підніміть щелепу вище).",
      tongueBack: " Відведіть язик трохи назад.",
      tongueFront: " Посуньте язик трохи вперед.",
      roundMore: " Округліть губи сильніше трубочкою!",
      roundLess: " Не округлюйте губи — тримайте їх розслаблено й пласко!",
      quizTitle: "Що ви почули?",
      quizPlay: " Слухати знову",
      quizNext: "Далі →",
      quizRestart: "Пройти знову",
      quizDone: "Тест завершено!",
      correct: "Правильно!",
      wrong: "× Майже! Правильна відповідь:"
    },
    en: {
      back: "← All Courses",
      title: "Korean Vowel Practice",
      tabs: { guide: "Vowels & Guide", coach: " Vowel Practice (Mic)", quiz: " Confusing Vowels Quiz" },
      mapGuideTitle: " What is this chart?",
      mapGuideDesc: "This picture maps <strong>how wide your mouth opens (up & down)</strong> and <strong>whether your tongue is forward or back (left & right)</strong> when native Koreans speak. When the green dot (your voice) lands inside the shaded zone, your vowel sounds natural!",
      gateTitle: "First, choose your voice type",
      gateDesc: "Female and male voices have different vocal tract lengths, so native F1·F2 reference zones and example audio adapt to your selection for high accuracy.",
      female: "Female",
      male: "Male",
      femaleSub: "Female native zone & female voice",
      maleSub: "Male native zone & male voice",
      listenVowel: "Listen to Vowel",
      examplesTitle: "Example Words",
      voiceLabel: "Reference:",
      listenFirst: " Listen to Native",
      micStart: " Start Microphone",
      micStop: "⏹ Pause",
      micLevel: "Voice Level",
      micReady: "Pick a vowel, click Start Microphone, and hold the vowel sound steadily for 1–2 seconds.",
      micListening: "Listening… Hold the vowel steadily for 1–2 seconds.",
      micWaking: "Waiting for steady vowel / connecting to Praat server…",
      micDenied: "Microphone access denied. Please allow microphone permission in your browser.",
      scoreLabel: "Pronunciation Match",
      axisFront: "Tongue Front ←",
      axisBack: "→ Tongue Back",
      axisClosed: "↑ Mouth Narrower",
      axisOpen: "↓ Mouth Wider",
      legendTarget: "Native Zone",
      legendYou: "Your Voice",
      legendSaved: "Tries 1–3",
      recordBtn: "Save Try",
      recordDone: "Saved 3/3",
      clearBtn: "Clear",
      tryPrefix: "Try",
      inZone: "In Zone!",
      adjust: "Adjust",
      waiting: "—",
      techToggle: "Technical Praat F1 / F2 (Hz)",
      perfect: " Perfect! Right inside the native speaker zone!",
      openMore: " Open your mouth a bit wider (drop your jaw).",
      openLess: " Close your mouth slightly (raise your jaw).",
      tongueBack: " Pull your tongue slightly further back.",
      tongueFront: " Move your tongue slightly further forward.",
      roundMore: " Round your lips more tightly!",
      roundLess: " Don't round your lips—keep them relaxed and flat!",
      quizTitle: "Which word did you hear?",
      quizPlay: " Replay Audio",
      quizNext: "Next →",
      quizRestart: "Try Again",
      quizDone: "Quiz Complete!",
      correct: "Correct!",
      wrong: "× Not quite! The answer was:"
    },
    ko: {
      back: "← 전체 코스 선택",
      title: "모음 발음 연습",
      tabs: { guide: "모음 가이드 & 듣기", coach: " 모음 발음 연습 (마이크)", quiz: " 헷갈리는 모음 퀴즈" },
      mapGuideTitle: " 이 그림(모음 분포도)은 무엇인가요?",
      mapGuideDesc: "한국 사람들이 말할 때 <strong>입이 벌어지는 정도(위·아래)</strong>와 <strong>혀의 앞·뒤 위치(왼쪽·오른쪽)</strong>를 그림으로 나타낸 결과입니다. 내가 말할 때 움직이는 <strong>초록 점(●)</strong>이 <strong>색칠된 영역</strong> 안에 들어가면 한국인 발음에 가까워요!",
      gateTitle: "먼저 내 목소리(성별)를 선택해 주세요",
      gateDesc: "여성과 남성은 성대 길이가 달라 모음 주파수(F1·F2) 기준 범위와 원어민 안내 음성이 다르게 적용됩니다. 정확한 발음 측정을 위해 먼저 선택해 주세요.",
      female: "여성",
      male: "남성",
      femaleSub: "여성 한국인 기준 범위 · 여성 원어민 음성",
      maleSub: "남성 한국인 기준 범위 · 남성 원어민 음성",
      listenVowel: "모음 발음 듣기",
      examplesTitle: "이 모음이 들어간 대표 단어",
      voiceLabel: "기준 화자:",
      listenFirst: " 원어민 발음 듣기",
      micStart: " 마이크 켜기",
      micStop: "⏹ 마이크 일시정지",
      micLevel: "마이크 입력",
      micReady: "모음을 고르고 '마이크 켜기'를 누른 뒤, 선택한 모음을 1~2초간 일정하게 길게 발음하세요.",
      micListening: "듣는 중… 선택한 모음을 1~2초간 일정하게 길게 발음하세요.",
      micWaking: "안정적인 발음 구간을 기다리는 중입니다 (서버 첫 연결은 5~15초 걸릴 수 있어요)…",
      micDenied: "마이크 권한이 거부되었습니다. 브라우저 설정에서 마이크를 허용해 주세요.",
      scoreLabel: "원어민 일치도",
      axisFront: "혀 앞쪽 ←",
      axisBack: "→ 혀 뒤쪽",
      axisClosed: "↑ 입 작게",
      axisOpen: "↓ 입 크게",
      legendTarget: "원어민 관찰 범위",
      legendYou: "내 실시간 발음",
      legendSaved: "내 기록 1~3회",
      recordBtn: "현재 발음 기록",
      recordDone: "3회 기록 완료",
      clearBtn: "기록 지우기",
      tryPrefix: "회차",
      inZone: "범위 안!",
      adjust: "교정 안내",
      waiting: "대기",
      techToggle: "상세 Praat F1 / F2 수치 (Hz)",
      perfect: " 완벽해요! 원어민 발음 관찰 범위에 정확히 들어왔어요!",
      openMore: " 입을 조금 더 크게 벌려 보세요 (턱을 아래로).",
      openLess: " 입을 조금 더 닫아 보세요 (턱을 살짝 위로).",
      tongueBack: " 혀를 조금 더 뒤쪽으로 당겨 보세요.",
      tongueFront: " 혀를 조금 더 앞쪽으로 밀어 보세요.",
      roundMore: " 입술을 더 동그랗게 앞으로 모아 보세요!",
      roundLess: " 입술을 둥글게 말지 말고 편하게 펴 보세요!",
      quizTitle: "들려주는 단어를 고르세요",
      quizPlay: " 다시 듣기",
      quizNext: "다음 문제 →",
      quizRestart: "다시 풀기",
      quizDone: "퀴즈 완료!",
      correct: "정답이에요!",
      wrong: "× 아쉬워요! 정답:"
    }
  };

  function loadStore() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (_) { return {}; }
  }
  const saved = loadStore();

  const state = {
    lang: saved.lang || "ru",
    theme: saved.theme || "light",
    gender: (saved.vowelGender === "male" || saved.vowelGender === "female") ? saved.vowelGender : null,
    tab: "coach",
    vowel: "ㅓ",
    micOn: false,
    micStatus: "",
    lastResult: null, // { f1, f2, vowel }
    attempts: [],     // up to 3 recorded tries for current vowel
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    quizDeck: []
  };

  function savePrefs() {
    try {
      const cur = loadStore();
      cur.lang = state.lang;
      cur.theme = state.theme;
      if (state.gender) cur.vowelGender = state.gender;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cur));
    } catch (_) {}
  }

  function t() { return UI[state.lang] || UI.ru; }
  function currentVowelObj() { return VOWEL_LIST.find(x => x.v === state.vowel) || VOWEL_LIST[0]; }

  // Clean natural-speed neural Korean TTS (f: SunHiNeural, m: InJoonNeural, zero DSP)
  const AUDIO_ENABLED = true;
  const WORD_AUDIO_ENABLED = true;
  let activeAudio = null;
  function resolveKoreanTextByKey(key) {
    for (const v of VOWEL_LIST) {
      if (v.audio === key) return v.syl;
      for (const ex of (v.examples || [])) {
        if (ex.audio === key) return ex.ko;
      }
    }
    for (const q of (typeof QUIZ_PAIRS !== "undefined" ? QUIZ_PAIRS : [])) {
      if (q.a && q.a.audio === key) return q.a.ko;
      if (q.b && q.b.audio === key) return q.b.ko;
    }
    return "";
  }
  function speakFallback(text) {
    if (!("speechSynthesis" in window) || !text) return;
    try { window.speechSynthesis.cancel(); } catch (_) {}
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ko-KR";
    u.rate = 0.9;
    const voices = window.speechSynthesis.getVoices();
    const koVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith("ko"));
    if (koVoice) u.voice = koVoice;
    window.speechSynthesis.speak(u);
  }
  let playSeqId = 0;
  let playGapTimer = null;
  function stopActivePlayback() {
    playSeqId++;
    if (playGapTimer) { clearTimeout(playGapTimer); playGapTimer = null; }
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.currentTime = 0; } catch (_) {}
      activeAudio = null;
    }
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }
  function playMp3(key) {
    if (!key) return;
    stopActivePlayback();
    const mySeq = playSeqId;
    const fallbackText = resolveKoreanTextByKey(key);

    function playOne(dir, onDone) {
      if (mySeq !== playSeqId) return;
      const a = new Audio(`audio/${dir}/${key}.mp3?v=4`);
      activeAudio = a;
      let finished = false;
      const finish = (failed) => {
        if (finished || mySeq !== playSeqId) return;
        finished = true;
        if (activeAudio === a) activeAudio = null;
        if (failed && dir === "m") {
          // If male MP3 failed, still try female or fallback
          if (onDone) onDone();
        } else if (failed) {
          speakFallback(fallbackText);
        } else if (onDone) {
          onDone();
        }
      };
      a.onended = () => finish(false);
      a.onerror = () => finish(true);
      const p = a.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => finish(true));
      }
    }

    // Play male voice first, then female voice after a brief pause
    playOne("m", () => {
      if (mySeq !== playSeqId) return;
      playGapTimer = setTimeout(() => {
        playGapTimer = null;
        playOne("f", null);
      }, 280);
    });
  }

  // ==================== SHARED NATIVE SPEAKER DATA + CONVEX HULL (KoreanVowel exact logic) ====================
  const MAP_W = 720, MAP_H = 520, PAD_L = 36, PAD_R = 24, PAD_T = 34, PAD_B = 30;
  function xMap(f2) {
    return PAD_L + ((2950 - Math.max(550, Math.min(2950, f2))) / (2950 - 550)) * (MAP_W - PAD_L - PAD_R);
  }
  function yMap(f1) {
    return PAD_T + ((Math.max(200, Math.min(1120, f1)) - 200) / (1120 - 200)) * (MAP_H - PAD_T - PAD_B);
  }

  function refCross(a, b, c) { return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x); }
  function refConvexHull(points) {
    const unique = [...new Map(points.map(p => [p.x.toFixed(3) + "|" + p.y.toFixed(3), p])).values()]
      .sort((a, b) => a.x - b.x || a.y - b.y);
    if (unique.length <= 2) return unique;
    const lower = [];
    unique.forEach(p => {
      while (lower.length >= 2 && refCross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
      lower.push(p);
    });
    const upper = [];
    [...unique].reverse().forEach(p => {
      while (upper.length >= 2 && refCross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
      upper.push(p);
    });
    return lower.slice(0, -1).concat(upper.slice(0, -1));
  }
  function refEllipsePoints(cx, cy, rx, ry, angle, count = 24) {
    return Array.from({ length: count }, (_, i) => {
      const th = (Math.PI * 2 * i) / count;
      const c = Math.cos(th), s = Math.sin(th);
      return {
        x: cx + c * rx * Math.cos(angle) - s * ry * Math.sin(angle),
        y: cy + c * rx * Math.sin(angle) + s * ry * Math.cos(angle)
      };
    });
  }
  function refRoundedHull(points, padding = 10) {
    if (!points.length) return [];
    const hull = refConvexHull(points);
    if (hull.length === 1) return refEllipsePoints(hull[0].x, hull[0].y, padding, padding, 0, 32);
    if (hull.length === 2) {
      const cx = (hull[0].x + hull[1].x) / 2, cy = (hull[0].y + hull[1].y) / 2;
      const dx = hull[1].x - hull[0].x, dy = hull[1].y - hull[0].y;
      return refEllipsePoints(cx, cy, Math.max(1, Math.hypot(dx, dy)) / 2 + padding, padding, Math.atan2(dy, dx), 32);
    }
    const signedArea = hull.reduce((sum, p, i) => {
      const n = hull[(i + 1) % hull.length];
      return sum + p.x * n.y - n.x * p.y;
    }, 0) / 2;
    const orient = signedArea >= 0 ? 1 : -1;
    const normals = hull.map((p, i) => {
      const n = hull[(i + 1) % hull.length];
      const dx = n.x - p.x, dy = n.y - p.y;
      const len = Math.max(1, Math.hypot(dx, dy));
      return orient > 0 ? { x: dy / len, y: -dx / len } : { x: -dy / len, y: dx / len };
    });
    const rounded = [];
    const addArc = (center, n1, n2) => {
      const a1 = Math.atan2(n1.y, n1.x), a2 = Math.atan2(n2.y, n2.x);
      let delta = orient > 0
        ? (a2 - a1 + Math.PI * 2) % (Math.PI * 2)
        : -((a1 - a2 + Math.PI * 2) % (Math.PI * 2));
      if (Math.abs(delta) < 0.0001) delta = 0;
      const segs = Math.max(4, Math.ceil(Math.abs(delta) * padding / 3));
      for (let s = 0; s <= segs; s++) {
        if (rounded.length && s === 0) continue;
        const a = a1 + (delta * s) / segs;
        rounded.push({ x: center.x + Math.cos(a) * padding, y: center.y + Math.sin(a) * padding });
      }
    };
    hull.forEach((p, i) => {
      addArc(p, normals[(i - 1 + hull.length) % hull.length], normals[i]);
      const n = hull[(i + 1) % hull.length];
      rounded.push({ x: n.x + normals[i].x * padding, y: n.y + normals[i].y * padding });
    });
    return rounded;
  }
  function pointInsideHull(pt, hull) {
    let inside = false;
    for (let i = 0, j = hull.length - 1; i < hull.length; j = i++) {
      const a = hull[i], b = hull[j];
      if (((a.y > pt.y) !== (b.y > pt.y)) && pt.x < ((b.x - a.x) * (pt.y - a.y)) / (b.y - a.y) + a.x) {
        inside = !inside;
      }
    }
    return inside;
  }
  function closestPointOnHull(px, py, hull) {
    if (!hull.length) return null;
    let best = hull[0], bestD = Infinity;
    for (let i = 0; i < hull.length; i++) {
      const a = hull[i], b = hull[(i + 1) % hull.length];
      const dx = b.x - a.x, dy = b.y - a.y;
      const l2 = dx * dx + dy * dy;
      const k = l2 ? Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / l2)) : 0;
      const cx = a.x + k * dx, cy = a.y + k * dy;
      const d = (cx - px) ** 2 + (cy - py) ** 2;
      if (d < bestD) { bestD = d; best = { x: cx, y: cy }; }
    }
    return best;
  }

  function getReferenceZone(vowel, gender) {
    const g = gender || "female";
    const raw = sharedSpeakerData
      .filter(d => d && d.vowel === vowel && d.gender === g && Number.isFinite(Number(d.f1)) && Number.isFinite(Number(d.f2)))
      .map(d => ({ f1: Number(d.f1), f2: Number(d.f2) }));
    const avgs = REF_SERIES
      .filter(s => s.gender === g && s.values[vowel])
      .map(s => ({ f1: s.values[vowel][0], f2: s.values[vowel][1] }));
    const pts = raw.length >= 3 ? raw : [...raw, ...avgs];
    const pxPts = pts.map(p => ({ x: xMap(p.f2), y: yMap(p.f1) }));
    const pad = raw.length >= 3 ? 10 : 22;
    return {
      source: raw.length >= 3 ? "shared" : "average",
      count: pts.length,
      hull: refRoundedHull(pxPts, pad)
    };
  }

  async function loadSharedSpeakerData() {
    try {
      const res = await fetch(`${FORMANT_API_URL.replace(/\/$/, "")}/shared-data`);
      const payload = await res.json().catch(() => ({}));
      if (res.ok && payload.ok && Array.isArray(payload.speakerData)) {
        sharedSpeakerData = payload.speakerData;
        if (state.gender && state.tab === "coach") renderCoachDynamic();
      }
    } catch (_) {}
  }

  // ==================== EXACT KoreanVowel MIC + PRAAT ENGINE ====================
  let micStream = null;
  let audioCtx = null;
  let analyser = null;
  let processor = null;
  let pcmChunks = [];
  let pcmSampleCount = 0;
  let pcmSampleRate = 0;
  let pollTimer = null;
  let meterRaf = null;
  let serverBusy = false;
  let micGeneration = 0;
  let recentReadings = []; // sliding window (max 3) for spike-free median smoothing
  let apiCooldownUntil = 0; // avoids repeated failed fetches when offline or Render is sleeping

  // ==================== SMART VOICED STEADY-STATE VAD + IN-BROWSER LPC (OFFLINE ENGINE) ====================
  function isVoicedFrame(buf, start, len, sr) {
    let mean = 0;
    for (let i = 0; i < len; i++) mean += buf[start + i];
    mean /= len;
    let energy = 0;
    for (let i = 0; i < len; i++) {
      const v = buf[start + i] - mean;
      energy += v * v;
    }
    const rms = Math.sqrt(energy / len);
    if (rms < 0.004 || energy < 1e-8) return { voiced: false, rms };

    const minLag = Math.max(2, Math.floor(sr / 430));
    const maxLag = Math.min(Math.floor(len / 2), Math.floor(sr / 75));
    let bestR = 0;
    for (let lag = minLag; lag <= maxLag; lag++) {
      let num = 0, d1 = 0, d2 = 0;
      const lim = len - lag;
      for (let i = 0; i < lim; i++) {
        const a = buf[start + i] - mean;
        const b = buf[start + i + lag] - mean;
        num += a * b; d1 += a * a; d2 += b * b;
      }
      const denom = Math.sqrt(d1 * d2);
      if (denom > 1e-9) {
        const r = num / denom;
        if (r > bestR) bestR = r;
      }
    }
    return { voiced: bestR >= 0.42, rms, periodicity: bestR };
  }

  function extractSteadyVowelWindow(raw, sr) {
    if (!raw || raw.length < Math.round(sr * 0.25)) return null;
    const fLen = Math.max(128, Math.round(sr * 0.03));
    const hop = Math.max(64, Math.round(sr * 0.015));
    const frames = [];
    for (let s = 0; s + fLen <= raw.length; s += hop) {
      const info = isVoicedFrame(raw, s, fLen, sr);
      frames.push({ s, rms: info.rms, voiced: info.voiced });
    }
    if (!frames.length) return null;
    const sortedRms = frames.map(f => f.rms).sort((a, b) => a - b);
    const p15 = sortedRms[Math.floor(sortedRms.length * 0.15)] || 0.002;
    const p85 = sortedRms[Math.floor(sortedRms.length * 0.85)] || 0.01;
    // Only scale threshold by noiseFloor when silence is present in the window (avoid rejecting continuous vowels)
    const rmsThresh = p15 < p85 * 0.45 ? Math.min(0.025, Math.max(0.0045, p15 * 1.8)) : 0.0045;

    // Find the most recent contiguous voiced run >= 140ms
    let runEnd = -1, runStart = -1;
    for (let i = frames.length - 1; i >= 0; i--) {
      if (frames[i].voiced && frames[i].rms >= rmsThresh) {
        if (runEnd < 0) runEnd = i;
        runStart = i;
      } else if (runEnd >= 0) {
        if ((runEnd - runStart + 1) * hop >= sr * 0.14) break;
        runEnd = -1; runStart = -1;
      }
    }
    if (runEnd < 0 || (runEnd - runStart + 1) * hop < sr * 0.14) return null;

    // Trim edges slightly (drop consonant onset / trailing breath) and keep up to 0.65s steady core
    const totalFrames = runEnd - runStart + 1;
    const trim = totalFrames >= 10 ? 2 : 0;
    const coreStartSample = frames[runStart + trim].s;
    const coreEndSample = Math.min(raw.length, frames[runEnd - trim].s + fLen);
    const maxCore = Math.round(sr * 0.65);
    const startIdx = coreEndSample - coreStartSample > maxCore ? coreEndSample - maxCore : coreStartSample;
    const core = raw.subarray(startIdx, coreEndSample);
    return core.length >= Math.round(sr * 0.12) ? core : null;
  }

  function resampleWithLPF(samples, srcSr, dstSr) {
    if (Math.abs(srcSr - dstSr) < 50) return Float32Array.from(samples);
    const ratio = srcSr / dstSr;
    const fc = 0.45 / ratio; // anti-aliasing cutoff below dstSr/2
    const halfTaps = 12;
    const kernel = new Float32Array(halfTaps * 2 + 1);
    let sum = 0;
    for (let i = -halfTaps; i <= halfTaps; i++) {
      const sinc = i === 0 ? 2 * fc : Math.sin(2 * Math.PI * fc * i) / (Math.PI * i);
      const win = 0.54 + 0.46 * Math.cos((Math.PI * i) / halfTaps);
      kernel[i + halfTaps] = sinc * win;
      sum += kernel[i + halfTaps];
    }
    for (let i = 0; i < kernel.length; i++) kernel[i] /= sum;

    const filtered = new Float32Array(samples.length);
    for (let n = 0; n < samples.length; n++) {
      let acc = 0;
      for (let k = -halfTaps; k <= halfTaps; k++) {
        const idx = n + k;
        if (idx >= 0 && idx < samples.length) acc += samples[idx] * kernel[k + halfTaps];
      }
      filtered[n] = acc;
    }

    const outLen = Math.max(1, Math.floor(samples.length / ratio));
    const out = new Float32Array(outLen);
    for (let i = 0; i < outLen; i++) {
      const pos = i * ratio;
      const i0 = Math.floor(pos);
      const frac = pos - i0;
      const s0 = filtered[i0] || 0;
      const s1 = filtered[Math.min(filtered.length - 1, i0 + 1)] || s0;
      out[i] = s0 + (s1 - s0) * frac;
    }
    return out;
  }

  function levinsonDurbin(r, order) {
    const a = new Float64Array(order + 1);
    const aPrev = new Float64Array(order + 1);
    a[0] = 1;
    let err = r[0];
    if (err <= 1e-12) return null;
    for (let k = 1; k <= order; k++) {
      let lambda = 0;
      for (let j = 1; j < k; j++) lambda += a[j] * r[k - j];
      const refl = -(r[k] + lambda) / err;
      if (!Number.isFinite(refl) || Math.abs(refl) >= 0.999) return null;
      for (let j = 1; j < k; j++) aPrev[j] = a[j];
      for (let j = 1; j < k; j++) a[j] = aPrev[j] + refl * aPrev[k - j];
      a[k] = refl;
      err *= (1 - refl * refl);
      if (err <= 1e-12) break;
    }
    return a;
  }

  function estimateFrameFormantsLPC(frame, fs, order) {
    const N = frame.length;
    const x = new Float64Array(N);
    // Pre-emphasis (0.97) + Hamming window
    for (let i = 0; i < N; i++) {
      const pre = i === 0 ? frame[0] : frame[i] - 0.97 * frame[i - 1];
      const w = 0.54 - 0.46 * Math.cos((2 * Math.PI * i) / (N - 1));
      x[i] = pre * w;
    }
    const r = new Float64Array(order + 1);
    for (let lag = 0; lag <= order; lag++) {
      let sum = 0;
      for (let i = 0; i < N - lag; i++) sum += x[i] * x[i + lag];
      r[lag] = sum;
    }
    const a = levinsonDurbin(r, order);
    if (!a) return null;

    // Evaluate LPC log-magnitude spectrum on 10Hz grid (160Hz .. 3300Hz)
    const stepHz = 10;
    const fStart = 160;
    const fEnd = Math.min(3300, Math.floor(fs * 0.46));
    const nBins = Math.floor((fEnd - fStart) / stepHz) + 1;
    const env = new Float64Array(nBins);
    for (let bi = 0; bi < nBins; bi++) {
      const freq = fStart + bi * stepHz;
      const w = (2 * Math.PI * freq) / fs;
      let re = 1, im = 0;
      for (let k = 1; k <= order; k++) {
        re += a[k] * Math.cos(k * w);
        im -= a[k] * Math.sin(k * w);
      }
      const mag2 = re * re + im * im;
      env[bi] = -10 * Math.log10(Math.max(1e-12, mag2));
    }

    // Local peak picking with parabolic refinement + prominence filter
    const peaks = [];
    for (let bi = 2; bi < nBins - 2; bi++) {
      if (env[bi] > env[bi - 1] && env[bi] >= env[bi + 1]) {
        const y0 = env[bi - 1], y1 = env[bi], y2 = env[bi + 1];
        const denom = y0 - 2 * y1 + y2;
        const delta = Math.abs(denom) > 1e-9 ? 0.5 * (y0 - y2) / denom : 0;
        const freq = fStart + (bi + Math.max(-0.5, Math.min(0.5, delta))) * stepHz;
        const localMin = Math.min(env[Math.max(0, bi - 6)], env[Math.min(nBins - 1, bi + 6)]);
        const prom = y1 - localMin;
        if (prom >= 1.5 && freq >= 190 && freq <= 3150) {
          peaks.push({ freq, amp: y1, prom });
        }
      }
    }
    if (peaks.length < 2) return null;

    // Pick F1 (190..1120Hz) and F2 (550..3150Hz, F2 - F1 >= 160Hz)
    const f1Cand = peaks.find(p => p.freq >= 190 && p.freq <= 1120);
    if (!f1Cand) return null;
    const f2Cand = peaks.find(p => p.freq >= Math.max(550, f1Cand.freq + 160) && p.freq <= 3150);
    if (!f2Cand) return null;
    return { f1: Math.round(f1Cand.freq), f2: Math.round(f2Cand.freq) };
  }

  function estimateFormantsLocalLPC(steadySamples, sampleRate, gender) {
    if (!steadySamples || steadySamples.length < Math.round(sampleRate * 0.10)) return null;
    // Match Praat's exact gender ceiling: 5000Hz (male -> 10kHz fs) / 5500Hz (female -> 11kHz fs)
    const targetFs = gender === "male" ? 10000 : 11000;
    const ds = resampleWithLPF(steadySamples, sampleRate, targetFs);
    const frameLen = Math.round(targetFs * 0.04); // 40ms frame
    if (ds.length < frameLen) return null;
    const hop = Math.max(1, Math.floor((ds.length - frameLen) / 4));
    const order = 12;
    const ests = [];
    for (let s = 0; s + frameLen <= ds.length && ests.length < 5; s += hop) {
      const res = estimateFrameFormantsLPC(ds.subarray(s, s + frameLen), targetFs, order);
      if (res) ests.push(res);
    }
    if (!ests.length) return null;
    const f1s = ests.map(e => e.f1).sort((a, b) => a - b);
    const f2s = ests.map(e => e.f2).sort((a, b) => a - b);
    const mid = Math.floor(ests.length / 2);
    const f1 = f1s[mid], f2 = f2s[mid];
    if (f1 < 180 || f2 > 3150 || f2 - f1 < 140) return null;
    return { f1, f2, engine: "local-lpc" };
  }

  function pickGenderMatchedFormants(payload, gender) {
    const wantCeiling = gender === "male" ? 5000 : 5500;
    const cands = Array.isArray(payload.ceilingCandidates) ? payload.ceilingCandidates : [];
    const matched = cands.find(c =>
      Math.abs(Number(c.formantCeiling) - wantCeiling) < 100 &&
      Number.isFinite(Number(c.f1)) && Number.isFinite(Number(c.f2))
    );
    const f1 = matched ? Number(matched.f1) : Number(payload.f1);
    const f2 = matched ? Number(matched.f2) : Number(payload.f2);
    if (!Number.isFinite(f1) || !Number.isFinite(f2) || f1 < 180 || f2 > 3150 || f2 - f1 < 140) return null;
    return { f1, f2, engine: "praat" };
  }

  function encodeMonoWav(samples, sampleRate) {
    const safeRate = Math.max(8000, Math.round(Number(sampleRate) || 16000));
    const dataLength = samples.length * 2;
    const buffer = new ArrayBuffer(44 + dataLength);
    const view = new DataView(buffer);
    const writeStr = (off, str) => { for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i)); };
    writeStr(0, "RIFF");
    view.setUint32(4, 36 + dataLength, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, safeRate, true);
    view.setUint32(28, safeRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, dataLength, true);
    for (let i = 0; i < samples.length; i++) {
      const s = Math.max(-1, Math.min(1, Number(samples[i]) || 0));
      view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    }
    return new Blob([buffer], { type: "audio/wav" });
  }

  // Exact KoreanVowel 20ms active-speech trimmer (rms > 0.0035, 1.8s window ending +0.12s after speech)
  function getRecentMicPcmWindow(seconds = 1.8) {
    if (!pcmSampleRate || pcmSampleCount < Math.round(pcmSampleRate * 0.8)) return null;
    const available = new Float32Array(pcmSampleCount);
    let writeOffset = pcmSampleCount;
    for (let i = pcmChunks.length - 1; i >= 0 && writeOffset > 0; i--) {
      const chunk = pcmChunks[i];
      const take = Math.min(writeOffset, chunk.length);
      writeOffset -= take;
      available.set(chunk.subarray(chunk.length - take), writeOffset);
    }
    if (writeOffset !== 0) return null;
    const frameLength = Math.max(1, Math.round(pcmSampleRate * 0.02));
    const hopLength = Math.max(1, Math.round(frameLength / 2));
    let lastActiveEnd = -1;
    for (let start = 0; start + frameLength <= available.length; start += hopLength) {
      let sumSq = 0;
      for (let i = start; i < start + frameLength; i++) sumSq += available[i] * available[i];
      if (Math.sqrt(sumSq / frameLength) > 0.0035) lastActiveEnd = start + frameLength;
    }
    if (lastActiveEnd < 0) return null;
    const tailSamples = Math.round(pcmSampleRate * 0.12);
    const end = Math.min(available.length, lastActiveEnd + tailSamples);
    const targetLength = Math.min(available.length, Math.round(pcmSampleRate * seconds));
    const start = Math.max(0, end - targetLength);
    const output = available.slice(start, end);
    return output.length >= Math.round(pcmSampleRate * 0.25) ? output : null;
  }

  function updateVoiceMeter() {
    if (!analyser || !state.micOn) return;
    const buf = new Float32Array(analyser.fftSize);
    analyser.getFloatTimeDomainData(buf);
    let sumSq = 0;
    for (let i = 0; i < buf.length; i++) sumSq += buf[i] * buf[i];
    const rms = Math.sqrt(sumSq / buf.length);
    const pct = Math.min(100, Math.round(rms * 420));
    const fill = document.getElementById("micMeterFill");
    if (fill) fill.style.width = `${pct}%`;
    meterRaf = requestAnimationFrame(updateVoiceMeter);
  }

  function applyFormantReading(picked, target, isOfflineEngine) {
    if (!picked) return;
    recentReadings.push(picked);
    if (recentReadings.length > 3) recentReadings.shift();
    const f1s = recentReadings.map(r => r.f1).sort((a, b) => a - b);
    const f2s = recentReadings.map(r => r.f2).sort((a, b) => a - b);
    const mid = Math.floor(recentReadings.length / 2);
    state.lastResult = { f1: f1s[mid], f2: f2s[mid], vowel: target, engine: picked.engine || "praat" };
    if (isOfflineEngine) {
      state.micStatus = {
        ru: "Локальный анализ (офлайн · LPC)",
        uk: "Локальний аналіз (офлайн · LPC)",
        en: "Local LPC Analysis (Offline Ready)",
        ko: "기기 내장 정밀 측정 (오프라인 가능)"
      }[state.lang] || t().micListening;
    } else {
      state.micStatus = t().micListening;
    }
    if (state.tab === "coach") renderCoachDynamic();
  }

  async function sendAnalysisWindow() {
    if (!micStream || !state.micOn || serverBusy || !pcmSampleRate) return;
    const samples = getRecentMicPcmWindow(1.8);
    if (!samples) return;
    const steady = extractSteadyVowelWindow(samples, pcmSampleRate);
    if (!steady) return;
    const gen = micGeneration;
    const target = state.vowel;
    serverBusy = true;
    let to = null;

    // Fast path: offline or server in cooldown -> run instant in-browser LPC
    if (!navigator.onLine || Date.now() < apiCooldownUntil) {
      try {
        const localEst = estimateFormantsLocalLPC(steady, pcmSampleRate, state.gender);
        if (gen === micGeneration && micStream && localEst) {
          applyFormantReading(localEst, target, true);
        }
      } finally {
        serverBusy = false;
      }
      return;
    }

    try {
      const fd = new FormData();
      fd.append("audio", encodeMonoWav(steady, pcmSampleRate), "continuous-window.wav");
      fd.append("target_vowel", target);
      const refs = REF_SERIES.map(s => ({
        gender: s.gender,
        vowel: target,
        f1: s.values[target][0],
        f2: s.values[target][1]
      }));
      fd.append("reference_averages", JSON.stringify(refs));

      const ctrl = new AbortController();
      to = setTimeout(() => ctrl.abort(), 4500);
      const res = await fetch(`${FORMANT_API_URL.replace(/\/$/, "")}/analyze`, { method: "POST", body: fd, signal: ctrl.signal });
      clearTimeout(to);
      const payload = await res.json().catch(() => ({}));
      if (!res.ok || !payload.ok || !Number.isFinite(Number(payload.f1)) || !Number.isFinite(Number(payload.f2))) {
        throw new Error(payload.message || "Praat analysis waiting for steady vowel");
      }
      if (gen !== micGeneration || !micStream) return;
      const picked = pickGenderMatchedFormants(payload, state.gender);
      if (picked) {
        applyFormantReading(picked, target, false);
      } else {
        const localEst = estimateFormantsLocalLPC(steady, pcmSampleRate, state.gender);
        if (localEst) applyFormantReading(localEst, target, true);
      }
    } catch (_) {
      if (to) clearTimeout(to);
      if (gen !== micGeneration || !micStream) return;
      // Seamless fallback to in-browser LPC when Praat API is sleeping or unreachable
      apiCooldownUntil = Date.now() + 20000;
      const localEst = estimateFormantsLocalLPC(steady, pcmSampleRate, state.gender);
      if (localEst) {
        applyFormantReading(localEst, target, true);
      } else if (!state.lastResult) {
        state.micStatus = t().micWaking;
        if (state.tab === "coach") renderCoachDynamic();
      }
    } finally {
      serverBusy = false;
    }
  }

  async function startMic() {
    if (micStream) return;
    try {
      micGeneration += 1;
      // CRITICAL: Disable browser DSP so F1/F2 formants are NOT distorted!
      micStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        }
      });
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      if (audioCtx.state === "suspended") await audioCtx.resume();
      const src = audioCtx.createMediaStreamSource(micStream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 2048;
      processor = audioCtx.createScriptProcessor(4096, 1, 1);
      pcmSampleRate = audioCtx.sampleRate;
      pcmChunks = [];
      pcmSampleCount = 0;

      processor.onaudioprocess = (e) => {
        if (!micStream) return;
        const copy = new Float32Array(e.inputBuffer.getChannelData(0));
        pcmChunks.push(copy);
        pcmSampleCount += copy.length;
        const maxSamples = Math.round(pcmSampleRate * 4);
        while (pcmSampleCount > maxSamples && pcmChunks.length) {
          const removed = pcmChunks.shift();
          pcmSampleCount -= removed.length;
        }
      };

      // Silent gain node so mic audio never leaks to speakers
      const silentGain = audioCtx.createGain();
      silentGain.gain.value = 0;
      src.connect(analyser);
      src.connect(processor);
      analyser.connect(silentGain);
      processor.connect(silentGain);
      silentGain.connect(audioCtx.destination);

      state.micOn = true;
      state.micStatus = t().micListening;
      meterRaf = requestAnimationFrame(updateVoiceMeter);
      pollTimer = setInterval(sendAnalysisWindow, 800);
      render();
    } catch (_) {
      stopMic();
      state.micStatus = t().micDenied;
      render();
    }
  }

  function stopMic() {
    micGeneration += 1;
    state.micOn = false;
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    if (meterRaf) { cancelAnimationFrame(meterRaf); meterRaf = null; }
    if (processor) { processor.onaudioprocess = null; try { processor.disconnect(); } catch (_) {} processor = null; }
    if (audioCtx) { try { audioCtx.close(); } catch (_) {} audioCtx = null; }
    if (micStream) { micStream.getTracks().forEach(tr => tr.stop()); micStream = null; }
    analyser = null;
    pcmChunks = [];
    pcmSampleCount = 0;
    pcmSampleRate = 0;
    serverBusy = false;
    recentReadings = [];
    const fill = document.getElementById("micMeterFill");
    if (fill) fill.style.width = "0%";
    render();
  }

  function evaluatePronunciation(res, vowel, gender) {
    const ui = t();
    const g = gender || "female";
    const ref = getTargetRef(vowel, g);
    const zone = getReferenceZone(vowel, g);
    const pt = { x: xMap(res.f2), y: yMap(res.f1) };
    const inside = zone && zone.hull.length >= 3 && pointInsideHull(pt, zone.hull);
    const closest = zone && zone.hull.length >= 3 ? closestPointOnHull(pt.x, pt.y, zone.hull) : { x: xMap(ref.f2), y: yMap(ref.f1) };

    if (inside) {
      return { score: 100, isGood: true, tips: [ui.perfect], ref, zone, closest };
    }

    const pxDist = Math.hypot(pt.x - closest.x, pt.y - closest.y);
    const score = Math.max(20, Math.min(95, Math.round(96 - pxDist * 0.65)));
    const tips = [];
    // Y axis: larger y = higher F1 = wider mouth
    if (pt.y > closest.y + 6) tips.push(ui.openLess);
    else if (pt.y < closest.y - 6) tips.push(ui.openMore);
    // X axis: smaller x = higher F2 = tongue more front; larger x = lower F2 = tongue more back
    if (pt.x < closest.x - 6) {
      tips.push(ui.tongueBack);
      if (vowel === "ㅗ" || vowel === "ㅜ") tips.push(ui.roundMore);
    } else if (pt.x > closest.x + 6) {
      tips.push(ui.tongueFront);
      if (vowel === "ㅓ" || vowel === "ㅡ") tips.push(ui.roundLess);
    }
    if (!tips.length) tips.push(ui.perfect);
    return { score, isGood: score >= 85, tips, ref, zone, closest };
  }

  function renderVowelMapSvg() {
    const ui = t();
    const g = state.gender || "female";
    const zone = getReferenceZone(state.vowel, g);
    const hullPath = zone && zone.hull.length
      ? "M " + zone.hull.map(p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ") + " Z"
      : "";
    const zoneColor = g === "male" ? "#4e7cf3" : "#9e87c9";
    const zoneFill = g === "male" ? "rgba(78,124,243,0.18)" : "rgba(158,135,201,0.22)";

    const others = VOWEL_LIST.map(v => {
      const r = getTargetRef(v.v, g);
      const x = xMap(r.f2), y = yMap(r.f1);
      const isSel = v.v === state.vowel;
      return `
        <g>
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isSel ? 15 : 12}" fill="${isSel ? zoneColor : "var(--surface)"}" stroke="${isSel ? zoneColor : "var(--border)"}" stroke-width="2" />
          <text x="${x.toFixed(1)}" y="${(y + 4.5).toFixed(1)}" text-anchor="middle" font-size="${isSel ? 14 : 11.5}" font-weight="800" fill="${isSel ? "#ffffff" : "var(--text-muted)"}">${v.v}</text>
        </g>
      `;
    }).join("");

    const savedDots = state.attempts.map((a, idx) => {
      const ax = xMap(a.f2), ay = yMap(a.f1);
      return `
        <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="8" fill="#7656c5" stroke="#ffffff" stroke-width="2" />
        <text x="${ax.toFixed(1)}" y="${(ay + 3.5).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">${idx + 1}</text>
      `;
    }).join("");

    let userDot = "";
    if (state.lastResult && state.lastResult.vowel === state.vowel) {
      const ux = xMap(state.lastResult.f2);
      const uy = yMap(state.lastResult.f1);
      const ev = evaluatePronunciation(state.lastResult, state.vowel, g);
      const line = (!ev.isGood && ev.closest)
        ? `<line x1="${ux.toFixed(1)}" y1="${uy.toFixed(1)}" x2="${ev.closest.x.toFixed(1)}" y2="${ev.closest.y.toFixed(1)}" stroke="#2f8f6b" stroke-width="2" stroke-dasharray="4 4" opacity="0.8" />`
        : "";
      userDot = `
        ${line}
        <circle cx="${ux.toFixed(1)}" cy="${uy.toFixed(1)}" r="15" fill="rgba(47,143,107,0.22)" />
        <circle cx="${ux.toFixed(1)}" cy="${uy.toFixed(1)}" r="7.5" fill="#2f8f6b" stroke="#ffffff" stroke-width="2.5" />
      `;
    }

    return `
      <svg class="map-svg" viewBox="0 0 ${MAP_W} ${MAP_H}">
        <rect x="${PAD_L}" y="${PAD_T}" width="${MAP_W - PAD_L - PAD_R}" height="${MAP_H - PAD_T - PAD_B}" rx="14" fill="var(--surface)" stroke="var(--border)" />
        <text x="${PAD_L + 8}" y="${PAD_T - 10}" font-size="11" font-weight="700" fill="var(--text-light)">${ui.axisFront}</text>
        <text x="${MAP_W - PAD_R - 8}" y="${PAD_T - 10}" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-light)">${ui.axisBack}</text>
        <text x="${PAD_L + 10}" y="${PAD_T + 18}" font-size="10.5" font-weight="700" fill="var(--text-light)">${ui.axisClosed}</text>
        <text x="${PAD_L + 10}" y="${MAP_H - PAD_B - 10}" font-size="10.5" font-weight="700" fill="var(--text-light)">${ui.axisOpen}</text>
        ${hullPath ? `<path d="${hullPath}" fill="${zoneFill}" stroke="${zoneColor}" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round" />` : ""}
        ${others}
        ${savedDots}
        ${userDot}
      </svg>
    `;
  }

  function renderCoachDynamic() {
    const mapBox = document.getElementById("coachMapBox");
    const fbHero = document.getElementById("coachFeedbackHero");
    const tryBox = document.getElementById("coachTryBox");
    if (!mapBox || !fbHero) return;
    mapBox.innerHTML = renderVowelMapSvg();
    const ui = t();
    const v = currentVowelObj();

    const controlsHtml = `
      <div class="feedback-hero-actions">
        ${AUDIO_ENABLED ? `<button class="btn" id="coachListenBtn">${ui.listenFirst} (${v.syl})</button>` : ""}
        <button class="btn ${state.micOn ? "btn-danger" : "btn-primary"}" id="micToggleBtn" style="padding:11px 18px;font-size:14.5px">
          ${state.micOn ? ui.micStop : ui.micStart}
        </button>
      </div>
    `;

    if (!state.lastResult || state.lastResult.vowel !== state.vowel) {
      fbHero.className = "feedback-hero";
      fbHero.innerHTML = `
        <div class="feedback-hero-left">
          <div class="hero-score-badge" style="background:var(--surface-soft);color:var(--primary);border:2px solid var(--border)">
            <span style="font-size:26px;font-family:var(--font-ko)">${v.v}</span>
          </div>
          <div>
            <div class="hero-fb-text" style="display:flex;align-items:center;gap:8px">
              <span class="live-dot ${state.micOn ? "on" : ""}"></span>
              <span>${state.micStatus || ui.micReady}</span>
            </div>
            <div class="hero-fb-sub">${v.tip[state.lang] || v.tip.ru}</div>
          </div>
        </div>
        ${controlsHtml}
      `;
    } else {
      const ev = evaluatePronunciation(state.lastResult, state.vowel, state.gender);
      fbHero.className = `feedback-hero ${ev.isGood ? "good" : "warn"}`;
      fbHero.innerHTML = `
        <div class="feedback-hero-left">
          <div class="hero-score-badge">
            <span>${ev.score}%</span>
            <span class="hero-score-sub">${ev.isGood ? ui.inZone : ui.adjust}</span>
          </div>
          <div>
            <div class="hero-fb-text">${ev.tips.map(x => `<div>${x}</div>`).join("")}</div>
            <details style="margin-top:6px;font-size:12px;color:var(--text-muted)">
              <summary style="cursor:pointer;font-weight:700">${ui.techToggle}</summary>
              <div style="margin-top:4px">Your F1: <strong>${Math.round(state.lastResult.f1)} Hz</strong> · F2: <strong>${Math.round(state.lastResult.f2)} Hz</strong> (${state.gender === "male" ? ui.male : ui.female} avg: ${ev.ref.f1} / ${ev.ref.f2} Hz)</div>
            </details>
          </div>
        </div>
        ${controlsHtml}
      `;
    }

    const coachListen = document.getElementById("coachListenBtn");
    if (coachListen) coachListen.addEventListener("click", () => playMp3(v.audio));
    const micBtn = document.getElementById("micToggleBtn");
    if (micBtn) micBtn.addEventListener("click", () => {
      if (state.micOn) stopMic();
      else startMic();
    });

    if (tryBox) {
      const canRecord = Boolean(state.lastResult && state.lastResult.vowel === state.vowel && state.attempts.length < 3);
      tryBox.innerHTML = `
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-primary" id="saveTryBtn" style="flex:1;justify-content:center;padding:8px 12px;font-size:12.5px" ${canRecord ? "" : "disabled"}>
            ${state.attempts.length >= 3 ? ui.recordDone : `${ui.recordBtn} (${state.attempts.length + 1}/3)`}
          </button>
          ${state.attempts.length ? `<button class="btn" id="clearTryBtn" style="padding:8px 12px;font-size:12.5px">${ui.clearBtn}</button>` : ""}
        </div>
        <div class="try-list">
          ${[0, 1, 2].map(i => {
            const a = state.attempts[i];
            if (!a) return `<div class="try-slot"><span>${i + 1}</span><strong>${ui.waiting}</strong></div>`;
            return `<div class="try-slot ${a.isGood ? "good" : "warn"}"><span>${i + 1} · ${a.score}%</span><strong>${a.isGood ? ui.inZone : ui.adjust}</strong></div>`;
          }).join("")}
        </div>
      `;
      const saveBtn = document.getElementById("saveTryBtn");
      if (saveBtn) {
        saveBtn.addEventListener("click", () => {
          if (!state.lastResult || state.attempts.length >= 3) return;
          const ev = evaluatePronunciation(state.lastResult, state.vowel, state.gender);
          state.attempts.push({ f1: state.lastResult.f1, f2: state.lastResult.f2, score: ev.score, isGood: ev.isGood });
          renderCoachDynamic();
        });
      }
      const clearBtn = document.getElementById("clearTryBtn");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          state.attempts = [];
          renderCoachDynamic();
        });
      }
    }
  }

  function renderVowelStrip() {
    return `
      <div class="vowel-strip">
        ${VOWEL_LIST.map(v => `
          <button class="vowel-tile ${v.v === state.vowel ? "active" : ""}" data-v="${v.v}">
            <span class="v-char">${v.v}</span>
            <span class="v-sub">${v.syl} · ${v.ipa}</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  function bindVowelStrip() {
    document.querySelectorAll(".vowel-tile").forEach(btn => {
      btn.addEventListener("click", () => {
        state.vowel = btn.dataset.v;
        micGeneration += 1;
        recentReadings = [];
        state.lastResult = null;
        state.attempts = [];
        const obj = currentVowelObj();
        playMp3(obj.audio);
        render();
      });
    });
  }

  // ==================== GENDER ONBOARDING GATE ====================
  function renderGenderGate(root) {
    const ui = t();
    root.innerHTML = `
      <div class="card gender-gate">
        <h2>${ui.gateTitle}</h2>
        <p>${ui.gateDesc}</p>
        <div class="gender-cards">
          <button class="gender-choice-card" data-pick="female">
            <span class="gender-choice-icon"></span>
            <span class="gender-choice-title">${ui.female}</span>
            <span class="gender-choice-sub">${ui.femaleSub}</span>
          </button>
          <button class="gender-choice-card" data-pick="male">
            <span class="gender-choice-icon"></span>
            <span class="gender-choice-title">${ui.male}</span>
            <span class="gender-choice-sub">${ui.maleSub}</span>
          </button>
        </div>
      </div>
    `;
    root.querySelectorAll("[data-pick]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.gender = btn.dataset.pick;
        savePrefs();
        render();
      });
    });
  }

  // ==================== TABS ====================
  function renderGuide(root) {
    const ui = t();
    const v = currentVowelObj();
    const l = state.lang;
    root.innerHTML = `
      ${renderVowelStrip()}
      <div class="guide-grid">
        <div class="card">
          <div class="hero-vowel-row">
            <div class="hero-vowel-main">
              <div class="big-vowel-badge">${v.v}</div>
              <div>
                <div style="font-family:var(--font-ko);font-size:28px;font-weight:900;line-height:1.1">${v.syl}</div>
                <div style="font-size:14px;font-weight:700;color:var(--text-muted);margin-top:4px">${v.ipa} · ${v.rom}</div>
              </div>
            </div>
            ${AUDIO_ENABLED ? `<button class="btn btn-primary" id="playMainVowelBtn"> ${ui.listenVowel}</button>` : ""}
          </div>
          <div class="pill-row">
            <span class="pill"> ${v.mouth[l] || v.mouth.ru}</span>
            <span class="pill"> ${v.lips[l] || v.lips.ru}</span>
            <span class="pill"> ${v.tongue[l] || v.tongue.ru}</span>
          </div>
          <div class="tip-box">${v.tip[l] || v.tip.ru}</div>
          <div class="trap-box"> ${v.trap[l] || v.trap.ru}</div>
        </div>
        <div class="card">
          <h3 style="font-size:15px;font-weight:800;margin-bottom:14px;color:var(--text-muted)">${ui.examplesTitle}</h3>
          <div class="example-list">
            ${v.examples.map(ex => `
              <div class="example-row">
                <div>
                  <div class="example-word">${ex.ko}</div>
                  <div class="example-meaning">${ex[l] || ex.ru}</div>
                </div>
                ${WORD_AUDIO_ENABLED ? `<button class="btn" data-audio="${ex.audio}"></button>` : ""}
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
    bindVowelStrip();
    const playMain = document.getElementById("playMainVowelBtn");
    if (playMain) playMain.addEventListener("click", () => playMp3(v.audio));
    root.querySelectorAll("[data-audio]").forEach(btn => {
      btn.addEventListener("click", () => playMp3(btn.dataset.audio));
    });
  }

  function renderCoach(root) {
    const ui = t();
    const v = currentVowelObj();
    const zoneColor = state.gender === "male" ? "#4e7cf3" : "#9e87c9";
    root.innerHTML = `
      ${renderVowelStrip()}
      <div id="coachFeedbackHero" class="feedback-hero"></div>
      <div class="coach-grid">
        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px">
            <div style="font-family:var(--font-ko);font-size:20px;font-weight:900">
              ${v.v} (${v.syl}) · <span style="color:var(--primary-hover)">${state.gender === "male" ? "" + ui.male : "" + ui.female}</span>
            </div>
            <div style="display:flex;gap:12px;font-size:11.5px;font-weight:700;color:var(--text-muted);flex-wrap:wrap">
              <span><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${zoneColor};margin-right:4px"></span>${ui.legendTarget}</span>
              <span><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#2f8f6b;margin-right:4px"></span>${ui.legendYou}</span>
              <span><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#7656c5;margin-right:4px"></span>${ui.legendSaved}</span>
            </div>
          </div>
          <div class="map-guide-box">
            <div style="font-weight:800;color:var(--text);margin-bottom:3px">${ui.mapGuideTitle}</div>
            <div>${ui.mapGuideDesc}</div>
          </div>
          <div class="map-wrap" id="coachMapBox"></div>
        </div>

        <div class="card">
          <div class="meter-wrap">
            <span>${ui.micLevel}</span>
            <div class="meter-track"><div class="meter-fill" id="micMeterFill"></div></div>
          </div>
          <div id="coachTryBox" style="margin-bottom:14px"></div>
          <div class="tip-box" style="margin-bottom:0;font-size:13.5px">${v.tip[state.lang] || v.tip.ru}</div>
        </div>
      </div>
    `;
    bindVowelStrip();
    renderCoachDynamic();
  }

  function initQuiz() {
    state.quizDeck = QUIZ_PAIRS.slice().sort(() => Math.random() - 0.5).map(item => {
      const opts = Math.random() < 0.5 ? [item.q, item.alt] : [item.alt, item.q];
      return { ...item, opts };
    });
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
  }

  function renderQuiz(root) {
    const ui = t();
    if (!state.quizDeck.length) initQuiz();
    if (state.quizIndex >= state.quizDeck.length) {
      root.innerHTML = `
        <div class="card quiz-box">
          <h2 style="font-size:24px;font-weight:900;margin-bottom:10px">${ui.quizDone}</h2>
          <div style="font-size:44px;font-weight:900;color:var(--primary-hover);margin:14px 0">${state.quizScore} / ${state.quizDeck.length}</div>
          <button class="btn btn-primary" id="quizRestartBtn">${ui.quizRestart}</button>
        </div>
      `;
      document.getElementById("quizRestartBtn").addEventListener("click", () => { initQuiz(); render(); });
      return;
    }

    const item = state.quizDeck[state.quizIndex];
    const l = state.lang;
    root.innerHTML = `
      <div class="card quiz-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;font-size:13px;font-weight:800;color:var(--text-muted)">
          <span class="pill">${item.contrast}</span>
          <span>${state.quizIndex + 1} / ${state.quizDeck.length}</span>
        </div>
        <h2 style="font-size:20px;font-weight:900;margin-bottom:16px">${ui.quizTitle}</h2>
        <button class="btn btn-primary" id="quizPlayBtn" style="padding:12px 24px;font-size:15px">${ui.quizPlay}</button>
        <div class="quiz-choices">
          ${item.opts.map(opt => `
            <button class="quiz-opt" data-ko="${opt.ko}">
              <span class="q-ko">${opt.ko}</span>
              <span class="q-tr">${opt[l] || opt.ru}</span>
            </button>
          `).join("")}
        </div>
        <div id="quizResult" style="min-height:28px;font-weight:800;margin-bottom:12px"></div>
        <button class="btn btn-primary" id="quizNextBtn" style="display:none">${ui.quizNext}</button>
      </div>
    `;
    document.getElementById("quizPlayBtn").addEventListener("click", () => playMp3(item.q.audio));
    playMp3(item.q.audio);

    root.querySelectorAll(".quiz-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        const chosen = btn.dataset.ko;
        const isCorrect = chosen === item.q.ko;
        if (isCorrect) state.quizScore++;
        root.querySelectorAll(".quiz-opt").forEach(b => {
          b.disabled = true;
          if (b.dataset.ko === item.q.ko) b.classList.add("correct");
          else if (b === btn && !isCorrect) b.classList.add("wrong");
        });
        const resEl = document.getElementById("quizResult");
        resEl.style.color = isCorrect ? "var(--success)" : "var(--danger)";
        resEl.textContent = isCorrect ? ui.correct : `${ui.wrong} ${item.q.ko} (${item.q[l] || item.q.ru})`;
        document.getElementById("quizNextBtn").style.display = "inline-flex";
      });
    });

    document.getElementById("quizNextBtn").addEventListener("click", () => {
      state.quizIndex++;
      state.quizAnswered = false;
      render();
    });
  }

  // ==================== SHELL & RENDER ====================
  function renderChrome() {
    const ui = t();
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("lang", state.lang);
    document.getElementById("themeBtn").textContent = state.theme === "dark" ? "Light" : "Dark";
    document.getElementById("backLink").textContent = ui.back;
    document.getElementById("pageTitle").textContent = ui.title;
    document.getElementById("tabGuide").textContent = ui.tabs.guide;
    document.getElementById("tabCoach").textContent = ui.tabs.coach;
    const tabQuiz = document.getElementById("tabQuiz");
    tabQuiz.textContent = ui.tabs.quiz;
    tabQuiz.style.display = AUDIO_ENABLED ? "" : "none";

    const topGenderWrap = document.getElementById("topGenderWrap");
    const topF = document.getElementById("topGenderF");
    const topM = document.getElementById("topGenderM");
    if (topGenderWrap && topF && topM) {
      topGenderWrap.style.display = state.gender ? "inline-flex" : "none";
      topF.textContent = `${ui.female}`;
      topM.textContent = `${ui.male}`;
      topF.classList.toggle("active", state.gender === "female");
      topM.classList.toggle("active", state.gender === "male");
    }

    document.querySelectorAll(".tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.tab === state.tab);
      b.style.opacity = state.gender ? "1" : "0.45";
      b.style.pointerEvents = state.gender ? "auto" : "none";
    });

    const cur = LANG_META.find(m => m.code === state.lang) || LANG_META[0];
    document.getElementById("langBtn").innerHTML = `${FLAGS[cur.code]} <span>${cur.label}</span> ▾`;
    const menu = document.getElementById("langMenu");
    menu.innerHTML = LANG_META.map(m => `
      <button class="lang-opt ${m.code === state.lang ? "active" : ""}" data-lang="${m.code}">
        ${FLAGS[m.code]} <span>${m.label}</span>
      </button>
    `).join("");
    menu.querySelectorAll(".lang-opt").forEach(el => {
      el.addEventListener("click", () => {
        state.lang = el.dataset.lang;
        savePrefs();
        menu.classList.remove("open");
        render();
      });
    });
  }

  function render() {
    renderChrome();
    const root = document.getElementById("app");
    if (!state.gender) {
      renderGenderGate(root);
      return;
    }
    if (state.tab === "guide") renderGuide(root);
    else if (state.tab === "coach") renderCoach(root);
    else renderQuiz(root);
  }

  // Global events
  document.getElementById("themeBtn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    savePrefs();
    renderChrome();
  });
  document.getElementById("langBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("langMenu").classList.toggle("open");
  });
  document.addEventListener("click", () => document.getElementById("langMenu").classList.remove("open"));

  document.querySelectorAll(".top-gender-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (state.gender === btn.dataset.g) return;
      state.gender = btn.dataset.g;
      recentReadings = [];
      state.attempts = [];
      savePrefs();
      render();
    });
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!state.gender) return;
      if (state.tab === "coach" && btn.dataset.tab !== "coach" && state.micOn) stopMic();
      state.tab = btn.dataset.tab;
      render();
    });
  });

  window.addEventListener("beforeunload", () => { if (state.micOn) stopMic(); });

  render();
  loadSharedSpeakerData();
})();
