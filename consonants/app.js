(function () {
  "use strict";

  const STORE_KEY = "gaga_korean_app_v1";
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); } catch (_) {}

  const I18N = {
    ru: {
      pageTitle: "Тренировка смычных (VOT · Тон)",
      introTitle: "Тройной контраст корейских смычных (VOT · Тон · Артикуляция)",
      introDesc: "Корейские смычные (가/까/카) различаются двумя параметрами: длительностью придыхания после взрыва (VOT, по горизонтали) и высотой тона гласного (F0, по вертикали). Красная зона слева внизу предупреждает о русской звонкости [g/d/b].",
      artCardTitle: "Положение языка, губ и поток воздуха",
      chartCardTitle: "Карта смычных (VOT × Относительный тон)",
      listen: "▶ Слушать",
      animPlay: "▶ Показать движение",
      phases: ["1. Смычка (закрыть)", "2. Взрыв и воздух"],
      gH1Title: "Тип фонации (H1 − H2)", gH1L: "Сжатый (경음)", gH1R: "Придыхат. (평음)",
      gAspTitle: "Сила выдоха (ВЧ энергия)", gAspL: "Слабая (경음)", gAspR: "Сильная (격음)",
      threeRank: (v, p, h) => `Контраст 3 звуков → VOT ${v ? "○" : "×"} · Тон ${p ? "○" : "×"} · Напряжение ${h ? "○" : "×"}`,
      calBtn: "Калибровка тона ('아~')",
      recOne: "● Сказать слог (1.5с)",
      recThree: "● 3 подряд (가→까→카)",
      clear: "Сбросить",
      modeSyl: "Слоги (가/까/카)",
      modeWord: "Слова (공/꽁/콩)",
      calAuto: "База F0: авто",
      calSet: (hz) => `База F0: ${Math.round(hz)} Гц`,
      waveTitle: "Волновая форма (Взрыв · VOT · Гласный)",
      readyTitle: "Нажмите кнопку микрофона и произнесите слог",
      readyBody: "Совет: для лучшей точности сначала нажмите «Калибровка тона» (скажите «아~» 1 секунду) или выберите «3 подряд».",
      calPrompt: "Скажите ровно «아~~~» в течение 1.2 секунды...",
      recOnePrompt: (s) => `Чётко произнесите «${s}»...`,
      recThreePrompt: (a, b, c) => `Произнесите с паузами: «${a}» ... «${b}» ... «${c}» (4 сек)...`,
      noMic: "Нет доступа к микрофону. Разрешите микрофон в браузере.",
      noSound: "Звук слишком тихий. Поднесите микрофон ближе и повторите.",
      threeFail: "Не удалось выделить 3 отдельных слога. Делайте короткую паузу (0.4с) между слогами.",
      threeDone: "Все 3 слога измерены! Посмотрите, как 3 точки образуют треугольник на карте.",
      types: { lax: "Простой (평음)", tense: "Напряжённый (경음)", asp: "Придыхательный (격음)" },
      lbls: { lips: "Губы", alv: "Альвеолы", velum: "Мягк. нёбо", tongue: "Язык", vocal: "Связки", open: "Открытие рта", sideView: "Вид сбоку (разрез)", frontView: "Вид спереди (губы)" },
      cuePlace: "Язык / губы", cueAir: "Воздух (VOT)", cuePitch: "Связки и тон",
      fb: {
        ok: "Отлично! Попадание в целевую зону!",
        preVoice: "Внимание: русская звонкость [g/d/b]! Связки зазвучали до взрыва — расслабьте горло и выпустите чуть больше воздуха.",
        laxTooHigh: "Тон слишком высокий — звучит как придыхательный! Опустите голос ниже.",
        laxTooShort: "Слишком короткий VOT — звучит как напряжённый! Добавьте мягкий выдох и опустите тон.",
        tenseTooLong: "Слишком много воздуха (длинный VOT) — звучит как придыхательный! Задержите дыхание и взрывайте резко.",
        tenseTooLow: "Тон слишком низкий — напрягите горло и поднимите тон выше.",
        aspTooShort: "Недостаточно придыхания! Выпустите сильную струю воздуха (как будто задуваете свечу).",
        aspTooLow: "Тон слишком низкий — произнесите выше и энергичнее."
      },
      legend: { lax: "평음 (средн. VOT · низк. тон)", tense: "경음 (коротк. VOT · высок. тон)", asp: "격음 (длин. VOT · высок. тон)", ruWarn: "Зона русской звонкости [g/d/b]" }
    },
    uk: {
      pageTitle: "Тренування проривних (VOT · Тон)",
      introTitle: "Потрійний контраст корейських проривних (VOT · Тон · Артикуляція)",
      introDesc: "Корейські проривні (가/까/카) розрізняються двома ознаками: тривалістю придиху після вибуху (VOT, горизонталь) і висотою тону голосного (F0, вертикаль). Червона зона ліворуч внизу попереджає про дзвінку вимову [g/d/b].",
      artCardTitle: "Положення язика, губ і потік повітря",
      chartCardTitle: "Карта проривних (VOT × Відносний тон)",
      listen: "▶ Слухати",
      animPlay: "▶ Показати рух",
      phases: ["1. Змичка (закрити)", "2. Вибух і повітря"],
      gH1Title: "Тип фонації (H1 − H2)", gH1L: "Стислий (경음)", gH1R: "Придих. (평음)",
      gAspTitle: "Сила видиху (ВЧ енергія)", gAspL: "Слабка (경음)", gAspR: "Сильна (격음)",
      threeRank: (v, p, h) => `Контраст 3 звуків → VOT ${v ? "○" : "×"} · Тон ${p ? "○" : "×"} · Напруження ${h ? "○" : "×"}`,
      calBtn: "Калібрування тону ('아~')",
      recOne: "● Сказати склад (1.5с)",
      recThree: "● 3 поспіль (가→까→카)",
      clear: "Скинути",
      modeSyl: "Склади (가/까/카)",
      modeWord: "Слова (공/꽁/콩)",
      calAuto: "База F0: авто",
      calSet: (hz) => `База F0: ${Math.round(hz)} Гц`,
      waveTitle: "Хвильова форма (Вибух · VOT · Голосний)",
      readyTitle: "Натисніть кнопку мікрофона та вимовте склад",
      readyBody: "Порада: спочатку натисніть «Калібрування тону» (вимовте «아~» 1 секунду) або оберіть «3 поспіль».",
      calPrompt: "Вимовте рівно «아~~~» протягом 1.2 секунди...",
      recOnePrompt: (s) => `Чітко вимовте «${s}»...`,
      recThreePrompt: (a, b, c) => `Вимовте з паузами: «${a}» ... «${b}» ... «${c}» (4 сек)...`,
      noMic: "Немає доступу до мікрофона. Дозвольте мікрофон у браузері.",
      noSound: "Звук занадто тихий. Піднесіть мікрофон ближче і повторіть.",
      threeFail: "Не вдалося виділити 3 окремі склади. Робіть коротку паузу (0.4с) між складами.",
      threeDone: "Усі 3 склади виміряно! Подивіться, як 3 точки утворюють трикутник на карті.",
      types: { lax: "Простий (평음)", tense: "Напружений (경음)", asp: "Придиховий (격음)" },
      lbls: { lips: "Губи", alv: "Альвеоли", velum: "М'яке піднебіння", tongue: "Язик", vocal: "Зв'язки", open: "Відкриття рота", sideView: "Вигляд збоку (розріз)", frontView: "Вигляд спереду (губи)" },
      cuePlace: "Язик / губи", cueAir: "Повітря (VOT)", cuePitch: "Зв'язки і тон",
      fb: {
        ok: "Чудово! Влучення в цільову зону!",
        preVoice: "Увага: дзвінка вимова [g/d/b]! Зв'язки зазвучали до вибуху — розслабте горло й випустіть більше повітря.",
        laxTooHigh: "Тон занадто високий — звучить як придиховий! Опустіть голос нижче.",
        laxTooShort: "Занадто короткий VOT — звучить як напружений! Додайте м'який видих і опустіть тон.",
        tenseTooLong: "Забагато повітря (довгий VOT) — звучить як придиховий! Затримайте дихання й вибухайте коротко.",
        tenseTooLow: "Тон занадто низький — напружте горло й підніміть тон вище.",
        aspTooShort: "Недостатньо придиху! Випустіть сильний струмінь повітря.",
        aspTooLow: "Тон занадто низький — вимовте вище й енергійніше."
      },
      legend: { lax: "평음 (серед. VOT · низьк. тон)", tense: "경음 (коротк. VOT · вис. тон)", asp: "격음 (довг. VOT · вис. тон)", ruWarn: "Зона дзвінкої вимови [g/d/b]" }
    },
    en: {
      pageTitle: "Plosive Consonant Lab (VOT · Pitch)",
      introTitle: "Korean 3-Way Plosive Contrast (VOT · Pitch · Articulation)",
      introDesc: "Korean stops (가/까/카) are distinguished by two cues: breath burst duration after release (VOT, horizontal) and vowel pitch (F0, vertical). The red zone on the bottom-left flags voiced [g/d/b] transfer.",
      artCardTitle: "Mouth Opening, Tongue Position & Airflow",
      chartCardTitle: "Plosive Distribution Map (VOT × Relative Pitch)",
      listen: "▶ Listen",
      animPlay: "▶ Play Motion",
      phases: ["1. Closure", "2. Burst & Airflow"],
      gH1Title: "Voice Quality (H1 − H2)", gH1L: "Pressed (Tense)", gH1R: "Breathy (Lax)",
      gAspTitle: "Breath Strength (HF Energy)", gAspL: "Weak (Tense)", gAspR: "Strong (Asp.)",
      threeRank: (v, p, h) => `3-Way Contrast → VOT ${v ? "○" : "×"} · Pitch ${p ? "○" : "×"} · Tension ${h ? "○" : "×"}`,
      calBtn: "Calibrate Pitch ('아~')",
      recOne: "● Speak Syllable (1.5s)",
      recThree: "● Compare 3 in a Row",
      clear: "Clear",
      modeSyl: "Syllables (가/까/카)",
      modeWord: "Words (공/꽁/콩)",
      calAuto: "Baseline F0: Auto",
      calSet: (hz) => `Baseline F0: ${Math.round(hz)} Hz`,
      waveTitle: "Waveform (Burst · VOT · Vowel)",
      readyTitle: "Press the mic button and speak clearly",
      readyBody: "Tip: Calibrate your personal pitch first ('아~' for 1 sec) or use 'Compare 3 in a Row' for automatic pitch scaling.",
      calPrompt: "Say a steady '아~~~' for 1.2 seconds...",
      recOnePrompt: (s) => `Clearly pronounce '${s}'...`,
      recThreePrompt: (a, b, c) => `Speak with short pauses: '${a}' ... '${b}' ... '${c}' (4s)...`,
      noMic: "Microphone access denied. Please allow mic permission in your browser.",
      noSound: "Audio was too quiet. Move closer to the mic and try again.",
      threeFail: "Could not detect 3 separate syllables. Leave a brief 0.4s pause between each syllable.",
      threeDone: "All 3 syllables measured! Check how the 3 dots separate into a triangle.",
      types: { lax: "Lax (평음)", tense: "Tense (경음)", asp: "Aspirated (격음)" },
      lbls: { lips: "Lips", alv: "Alveolar Ridge", velum: "Soft Palate", tongue: "Tongue", vocal: "Vocal Folds", open: "Jaw Opening", sideView: "Side Cross-Section", frontView: "Front Mouth View" },
      cuePlace: "Tongue / Lips", cueAir: "Airflow (VOT)", cuePitch: "Vocal Folds & Pitch",
      fb: {
        ok: "Great! Right inside the target zone!",
        preVoice: "Voiced [g/d/b] detected! Your vocal folds vibrated before release — relax your throat and add a soft puff of air.",
        laxTooHigh: "Pitch is too high — it sounds aspirated! Lower your voice pitch for lax stops.",
        laxTooShort: "VOT is too short — it sounds tense! Release a gentler breath and lower your pitch.",
        tenseTooLong: "Too much air (long VOT) — it sounds aspirated! Hold breath tightly and release sharply.",
        tenseTooLow: "Pitch is too low — tense your throat slightly and start on a higher pitch.",
        aspTooShort: "Not enough aspiration! Release a strong burst of air right after opening.",
        aspTooLow: "Pitch is too low — start higher with a crisp burst of air."
      },
      legend: { lax: "Lax (mid VOT · low pitch)", tense: "Tense (short VOT · high pitch)", asp: "Aspirated (long VOT · high pitch)", ruWarn: "Voiced [g/d/b] transfer zone" }
    },
    ko: {
      pageTitle: "파열음·파찰음 발음 연습 (VOT · 피치)",
      introTitle: "한국어 파열음·파찰음 3중 대립 연습 (기식성 VOT · 피치 · 입 모양)",
      introDesc: "한국어 파열음(가/까/카)은 파열 후 숨이 나오는 시간(VOT, 가로축)과 뒤 모음의 음높이(상대 피치, 세로축) 두 가지로 구별됩니다. 왼쪽 아래 빨간 구역은 러시아어식 유성음 [g/d/b] 습관이 나올 때 경고로 표시됩니다.",
      artCardTitle: "입 모양 개구도 · 혀 위치 · 숨 세기",
      chartCardTitle: "파열음 발음 분포도 (VOT × 상대 피치)",
      listen: "▶ 듣기",
      animPlay: "▶ 움직임 보기",
      phases: ["1. 폐쇄 (막기)", "2. 파열 · 숨 (터뜨리기)"],
      gH1Title: "발성 긴장도 (H1 − H2)", gH1L: "죔소리 (경음)", gH1R: "숨소리 (평음)",
      gAspTitle: "고주파 숨 세기 (기식성)", gAspL: "약함 (경음)", gAspR: "강함 (격음)",
      threeRank: (v, p, h) => `3중 대립 상대 판정 → VOT ${v ? "○" : "×"} · 피치 ${p ? "○" : "×"} · 긴장도(H1-H2) ${h ? "○" : "×"}`,
      calBtn: "기준 피치 맞추기 ('아~')",
      recOne: "● 선택 글자 말하기 (1.5초)",
      recThree: "● 3개 연속 비교 (가→까→카)",
      clear: "초기화",
      modeSyl: "기본 음절 (가/까/카)",
      modeWord: "실전 단어 (공/꽁/콩)",
      calAuto: "기준 F0: 자동",
      calSet: (hz) => `기준 F0: ${Math.round(hz)} Hz`,
      waveTitle: "파형 분석 (파열 · 기식 VOT · 모음)",
      readyTitle: "마이크 버튼을 눌러 발음해 보세요",
      readyBody: "팁: 먼저 '기준 피치 맞추기'로 내 목소리 높이를 맞추거나, '3개 연속 비교'를 누르면 남녀 목소리 차이 없이 자동으로 비교됩니다.",
      calPrompt: "편안한 목소리로 '아~~~' 하고 1.2초간 말해 주세요...",
      recOnePrompt: (s) => `지금 '${s}'를 또렷하게 말해 보세요...`,
      recThreePrompt: (a, b, c) => `짧게 쉬면서 순서대로 말하세요: '${a}' ... '${b}' ... '${c}' (4초)...`,
      noMic: "마이크 권한이 필요합니다. 브라우저에서 마이크를 허용해 주세요.",
      noSound: "소리가 너무 작게 녹음되었습니다. 마이크 가까이에서 다시 말해 보세요.",
      threeFail: "3개 음절이 뚜렷하게 나뉘지 않았습니다. 각 글자 사이에 0.4초씩 쉬며 다시 말해 보세요.",
      threeDone: "3개 모두 측정 완료! 분포도 위에 세 점이 삼각형으로 벌어졌는지 확인해 보세요.",
      types: { lax: "평음 (예사소리)", tense: "경음 (된소리)", asp: "격음 (거센소리)" },
      lbls: { lips: "입술", alv: "윗잇몸(치조)", velum: "연구개", tongue: "혀", vocal: "성대", open: "입 벌림(개구도)", sideView: "측면 단면도 (혀·조음점)", frontView: "정면 입 모양 (입술 변화)" },
      cuePlace: "혀·입술 위치", cueAir: "숨(기식성 VOT)", cuePitch: "성대 · 음높이",
      fb: {
        ok: "정확해요! 목표 구역 안에 아주 잘 들어왔습니다!",
        preVoice: "유성음 [g/d/b] 주의! 터지기 전에 성대가 먼저 울렸어요. 목의 울림을 빼고 부드럽게 숨을 내보내세요.",
        laxTooHigh: "음이 너무 높아서 격음처럼 들려요. 목소리를 편안하게 낮춰 보세요.",
        laxTooShort: "숨(VOT)이 너무 짧아서 경음처럼 들려요. 힘을 빼고 숨을 조금 더 내보내며 음을 낮추세요.",
        tenseTooLong: "숨이 너무 길어서 격음처럼 들려요. 숨을 꽉 참고 짧고 단단하게 터뜨리세요.",
        tenseTooLow: "음이 너무 낮아요. 목에 살짝 힘을 주고 높은 음에서 시작해 보세요.",
        aspTooShort: "거센 숨(기식성)이 부족해요! 입 앞의 종이가 날릴 정도로 숨을 강하게 내보내세요.",
        aspTooLow: "음이 너무 낮아요. 높은 음에서 강한 숨과 함께 터뜨려 보세요."
      },
      legend: { lax: "평음 (중간 VOT · 낮은 음)", tense: "경음 (짧은 VOT · 높은 음)", asp: "격음 (긴 VOT · 높은 음)", ruWarn: "러시아어 유성음 주의 [g/d/b]" }
    }
  };

  const SERIES = [
    {
      id: "velar",
      label: "ㄱ · ㄲ · ㅋ",
      place: "velar",
      syls: [
        { type: "lax", ch: "가", ipa: "[ka]", word: "공", wordIpa: "[koŋ]" },
        { type: "tense", ch: "까", ipa: "[k͈a]", word: "꽁", wordIpa: "[k͈oŋ]" },
        { type: "asp", ch: "카", ipa: "[kʰa]", word: "콩", wordIpa: "[kʰoŋ]" }
      ],
      placeDesc: {
        ru: "Задняя часть языка поднимается и плотно касается мягкого нёба (연구개).",
        uk: "Задня частина язика піднімається й щільно торкається м'якого піднебіння (연구개).",
        en: "The back of the tongue rises to press tightly against the soft palate (velum).",
        ko: "혀의 뒤쪽(후설)을 들어 올려 입천장 뒤쪽(연구개)에 붙였다가 뗍니다."
      }
    },
    {
      id: "alveolar",
      label: "ㄷ · ㄸ · ㅌ",
      place: "alveolar",
      syls: [
        { type: "lax", ch: "다", ipa: "[ta]", word: "달", wordIpa: "[tal]" },
        { type: "tense", ch: "따", ipa: "[t͈a]", word: "딸", wordIpa: "[t͈al]" },
        { type: "asp", ch: "타", ipa: "[tʰa]", word: "탈", wordIpa: "[tʰal]" }
      ],
      placeDesc: {
        ru: "Кончик языка прижимается к альвеолам (бугорку сразу за верхними зубами).",
        uk: "Кінчик язика притискається до альвеол (горбка одразу за верхніми зубами).",
        en: "The tongue tip presses firmly against the alveolar ridge right behind the upper teeth.",
        ko: "혀끝을 윗니 바로 뒤 잇몸(치조)에 대고 막았다가 떼며 소리를 냅니다."
      }
    },
    {
      id: "bilabial",
      label: "ㅂ · ㅃ · ㅍ",
      place: "bilabial",
      syls: [
        { type: "lax", ch: "바", ipa: "[pa]", word: "불", wordIpa: "[pul]" },
        { type: "tense", ch: "빠", ipa: "[p͈a]", word: "뿔", wordIpa: "[p͈ul]" },
        { type: "asp", ch: "파", ipa: "[pʰa]", word: "풀", wordIpa: "[pʰul]" }
      ],
      placeDesc: {
        ru: "Обе губы плотно смыкаются, полностью перекрывая воздух, затем раскрываются.",
        uk: "Обидві губи щільно змикаються, повністю перекриваючи повітря, потім розкриваються.",
        en: "Both lips press tightly shut to block airflow, then burst open into the vowel.",
        ko: "위·아래 두 입술을 완전히 닫아 공기를 막았다가 터뜨리며 입을 벌립니다."
      }
    },
    {
      id: "palatal",
      label: "ㅈ · ㅉ · ㅊ",
      place: "palatal",
      isAffricate: true,
      syls: [
        { type: "lax", ch: "자", ipa: "[tɕa]", word: "잠", wordIpa: "[tɕam]" },
        { type: "tense", ch: "짜", ipa: "[t͈ɕa]", word: "짬", wordIpa: "[t͈ɕam]" },
        { type: "asp", ch: "차", ipa: "[tɕʰa]", word: "참", wordIpa: "[tɕʰam]" }
      ],
      placeDesc: {
        ru: "Передняя спинка языка (혓날) прижимается к твёрдому нёбу (경구개) и раскрывается с трением.",
        uk: "Передня спинка язика (혓날) притискається до твердого піднебіння (경구개) й розкривається з тертям.",
        en: "The tongue blade presses against the hard palate (alveolo-palatal) and releases with brief friction.",
        ko: "혓날(앞쪽 혀등)을 윗잇몸 뒤 딱딱한 입천장(경구개)에 붙였다가 마찰을 일으키며 뗍니다."
      }
    }
  ];

  const TYPE_CUES = {
    lax: {
      air: { ru: "Умеренный мягкий выдох (VOT 45–80 мс)", uk: "Помірний м'який видих (VOT 45–80 мс)", en: "Moderate gentle breath (VOT 45–80 ms)", ko: "부드럽고 적당한 숨 (VOT 45~80ms)" },
      pitch: { ru: "Связки расслаблены → НИЗКИЙ тон (-3 ~ -0.5 ст)", uk: "Зв'язки розслаблені → НИЗЬКИЙ тон (-3 ~ -0.5 ст)", en: "Vocal folds relaxed → LOW pitch (-3 to -0.5 st)", ko: "성대 이완 → 낮은 음높이 (-3 ~ -0.5 반음)" }
    },
    tense: {
      air: { ru: "Почти без выдоха, резкий старт (VOT 8–25 мс)", uk: "Майже без видиху, різкий старт (VOT 8–25 мс)", en: "Almost no breath burst, crisp start (VOT 8–25 ms)", ko: "숨이 거의 없이 짧고 단단하게 터짐 (VOT 8~25ms)" },
      pitch: { ru: "Горло напряжено → ВЫСОКИЙ тон (+1.5 ~ +5 ст)", uk: "Горло напружене → ВИСОКИЙ тон (+1.5 ~ +5 ст)", en: "Throat & vocal folds tense → HIGH pitch (+1.5 to +5 st)", ko: "성대·목구멍 긴장 → 높은 음높이 (+1.5 ~ +5 반음)" }
    },
    asp: {
      air: { ru: "Сильная струя воздуха (VOT 70–120 мс)", uk: "Сильний струмінь повітря (VOT 70–120 мс)", en: "Strong puff of air (VOT 70–120 ms)", ko: "종이가 흔들릴 정도의 강한 숨 (VOT 70~120ms)" },
      pitch: { ru: "Широкое раскрытие связок → ВЫСОКИЙ тон (+1.5 ~ +5.5 ст)", uk: "Широке розкриття зв'язок → ВИСОКИЙ тон (+1.5 ~ +5.5 ст)", en: "Wide glottal opening → HIGH pitch (+1.5 to +5.5 st)", ko: "성대가 크게 열림 → 높은 음높이 (+1.5 ~ +5.5 반음)" }
    }
  };

  // Target zones in (VOT ms, Relative Semitone) — slightly longer release/frication for affricates (ㅈ/ㅉ/ㅊ)
  const STOP_ZONES = {
    lax: { votMin: 35, votMax: 85, stMin: -4.5, stMax: -0.2, color: "#248a63", fill: "rgba(36, 138, 99, 0.14)" },
    tense: { votMin: 5, votMax: 28, stMin: 0.8, stMax: 5.5, color: "#d97706", fill: "rgba(217, 119, 6, 0.15)" },
    asp: { votMin: 65, votMax: 125, stMin: 0.8, stMax: 6.0, color: "#7c5cbf", fill: "rgba(124, 92, 191, 0.16)" }
  };
  const AFFR_ZONES = {
    lax: { votMin: 48, votMax: 98, stMin: -4.5, stMax: -0.2, color: "#248a63", fill: "rgba(36, 138, 99, 0.14)" },
    tense: { votMin: 18, votMax: 48, stMin: 0.8, stMax: 5.5, color: "#d97706", fill: "rgba(217, 119, 6, 0.15)" },
    asp: { votMin: 78, votMax: 135, stMin: 0.8, stMax: 6.0, color: "#7c5cbf", fill: "rgba(124, 92, 191, 0.16)" }
  };
  function curZones() { return curSeries().isAffricate ? AFFR_ZONES : STOP_ZONES; }

  const state = {
    lang: saved.lang || "ru",
    theme: saved.theme || "light",
    seriesIdx: 0,
    sylIdx: 0, // 0=lax, 1=tense, 2=asp
    wordMode: false,
    phase: 0, // 0=closure, 1=release, 2=vowel
    f0Ref: null, // calibrated baseline Hz
    points: { lax: null, tense: null, asp: null },
    lastWave: null,
    recording: false,
    animTimer: null
  };

  function T() { return I18N[state.lang] || I18N.ru; }
  function curSeries() { return SERIES[state.seriesIdx]; }
  function curSyl() { return curSeries().syls[state.sylIdx]; }
  function curText(s) { return state.wordMode ? s.word : s.ch; }
  function curIpa(s) { return state.wordMode ? s.wordIpa : s.ipa; }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("themeBtn").textContent = state.theme === "dark" ? "LIGHT" : "DARK";
    renderVocalTract();
    drawChart();
    if (state.lastWave) drawWave(state.lastWave);
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ko-KR";
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
  }

  // ==================== INTERACTIVE SAGITTAL VOCAL TRACT SVG (TEXTBOOK LINE-ART) ====================
  function renderVocalTract() {
    const place = curSeries().place;
    const type = curSyl().type;
    const ph = state.phase; // 0=closure, 1=release, 2=vowel(ㅏ open)
    const lb = T().lbls;
    const isDark = state.theme === "dark";
    const lineCol = isDark ? "#e2deee" : "#3a3a3e";
    const mutedCol = isDark ? "#9f99b3" : "#7c778a";
    const bgCol = isDark ? "#1a1824" : "#ffffff";
    const tongueFill = isDark ? "rgba(239, 138, 148, 0.16)" : "rgba(239, 138, 148, 0.13)";

    // Jaw vertical shift (jawDy):
    // 0 = neutral open (matching reference), -34 = lips shut (bilabial closure), +4 = release burst
    const jawDy = (place === "bilabial" && ph === 0) ? -34 : (ph === 1 ? 4 : -4);

    // Exact palate landmarks:
    // Upper lip bottom: (76, 192), Upper tooth bottom: (94, 212)
    // Alveolar ridge: (118, 192), Hard palate/Velum: (206, 200), Velum tip: (256, 226)
    // Lower tooth top: (96, 238 + jawDy), Tongue front base: (106, 246 + jawDy)
    const ty = 246 + jawDy;
    let tongueLine = "";
    let tongueArea = "";
    let contactHighlight = "";

    if (place === "velar") {
      // ㄱ/ㄲ/ㅋ: back of tongue rises cleanly to touch velum at (210, 200)
      const peakY = ph === 0 ? 201 : 222;
      tongueLine = `M 108 ${ty} C 138 ${ty + 2}, 168 ${peakY + 18}, 210 ${peakY} C 238 ${peakY - 4}, 256 ${peakY + 28}, 266 ${ty + 26}`;
      tongueArea = `${tongueLine} L 258 ${ty + 34} C 216 ${ty + 18}, 156 ${ty + 18}, 118 ${ty + 14} Z`;
      if (ph === 0) {
        contactHighlight = `
          <circle cx="210" cy="200" r="6.5" fill="#e5484d" opacity="0.92"/>
          <circle cx="210" cy="200" r="12.5" fill="none" stroke="#e5484d" stroke-width="2" stroke-dasharray="3 2.5"/>
        `;
      }
    } else if (place === "alveolar") {
      // ㄷ/ㄸ/ㅌ: tongue tip lifts cleanly to touch alveolar ridge at (118, 193)
      const tipY = ph === 0 ? 194 : 218;
      tongueLine = `M 114 ${tipY} C 132 ${tipY + 4}, 154 ${ty - 10}, 204 ${ty - 8} C 240 ${ty - 8}, 256 ${ty + 10}, 266 ${ty + 26}`;
      tongueArea = `${tongueLine} L 258 ${ty + 34} C 216 ${ty + 18}, 156 ${ty + 18}, 118 ${ty + 14} Z`;
      if (ph === 0) {
        contactHighlight = `
          <circle cx="118" cy="193" r="6.5" fill="#e5484d" opacity="0.92"/>
          <circle cx="118" cy="193" r="12.5" fill="none" stroke="#e5484d" stroke-width="2" stroke-dasharray="3 2.5"/>
        `;
      }
    } else if (place === "palatal") {
      // ㅈ/ㅉ/ㅊ: tongue blade rises cleanly against the hard palate at (154, 198)
      const bladeY = ph === 0 ? 199 : 218;
      tongueLine = `M 108 ${ty - 4} C 126 ${bladeY + 12}, 144 ${bladeY - 4}, 166 ${bladeY} C 204 ${bladeY + 10}, 248 ${ty + 4}, 266 ${ty + 26}`;
      tongueArea = `${tongueLine} L 258 ${ty + 34} C 216 ${ty + 18}, 156 ${ty + 18}, 118 ${ty + 14} Z`;
      if (ph === 0) {
        contactHighlight = `
          <circle cx="154" cy="198" r="6.5" fill="#e5484d" opacity="0.92"/>
          <circle cx="154" cy="198" r="12.5" fill="none" stroke="#e5484d" stroke-width="2" stroke-dasharray="3 2.5"/>
        `;
      }
    } else {
      // ㅂ/ㅃ/ㅍ: both lips shut cleanly in front, tongue neutral
      tongueLine = `M 108 ${ty} C 144 ${ty - 2}, 186 ${ty - 14}, 220 ${ty - 10} C 244 ${ty - 6}, 258 ${ty + 10}, 266 ${ty + 26}`;
      tongueArea = `${tongueLine} L 258 ${ty + 34} C 216 ${ty + 18}, 156 ${ty + 18}, 118 ${ty + 14} Z`;
      if (ph === 0) {
        contactHighlight = `
          <circle cx="74" cy="198" r="6.5" fill="#e5484d" opacity="0.92"/>
          <circle cx="74" cy="198" r="12.5" fill="none" stroke="#e5484d" stroke-width="2" stroke-dasharray="3 2.5"/>
        `;
      }
    }

    // Sweeping airflow arrow (matching the clean curved red arrow in the reference image!)
    let airflowSvg = "";
    if (ph === 1 || ph === 2) {
      if (type === "asp") {
        // Strong aspiration: bold long red curved arrow sweeping from pharynx out past the lips
        airflowSvg = `
          <g fill="none" stroke="#e5484d" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 266 246 C 248 218, 232 200, 210 200 C 168 200, 122 214, 14 256" stroke-width="4.2"/>
            <path d="M 24 240 L 12 257 L 32 260" stroke-width="4.2"/>
          </g>
        `;
      } else if (type === "lax") {
        // Moderate gentle breath
        airflowSvg = `
          <g fill="none" stroke="#248a63" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 266 246 C 248 220, 232 202, 210 202 C 170 202, 128 216, 48 242" stroke-width="3.2" stroke-dasharray="7 4"/>
            <path d="M 59 229 L 46 243 L 64 246" stroke-width="3.2"/>
          </g>
        `;
      } else {
        // Tense: very short crisp amber arrow stopping right at the teeth/lips
        airflowSvg = `
          <g fill="none" stroke="#d97706" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 262 246 C 246 222, 230 204, 210 204 C 174 204, 140 212, 92 226" stroke-width="2.8"/>
            <path d="M 103 216 L 90 227 L 106 230" stroke-width="2.8"/>
          </g>
        `;
      }
    }

    // Mouth opening (개구도) caliper between upper lip (y=192) and lower lip (y=244 + jawDy)
    const upperLipY = 192;
    const lowerLipY = 244 + jawDy;
    const gap = Math.max(0, lowerLipY - upperLipY);
    const gapLbl = gap > 58 ? "WIDE" : gap > 28 ? "MID" : "SHUT";

    const vfColor = type === "lax" ? "#248a63" : (type === "tense" ? "#d97706" : "#7c5cbf");
    const vfText = type === "lax" ? "LOW" : (type === "tense" ? "TENSE · HIGH" : "OPEN · HIGH");

    // ==================== REFINED FRONT MOUTH VIEW SVG (3D ANATOMICAL PROPORTIONS) ====================
    const isShut = (place === "bilabial" && ph === 0);
    const isNarrow = (place === "palatal" && ph === 0);
    const isRelease = (ph === 1);
    const mw = isNarrow ? 44 : (isShut ? 40 : (isRelease ? 40 : 39)); // realistic mouth width relative to jaw
    const openH = isShut ? 0 : (isNarrow ? 8 : (isRelease ? 26 : 14));
    const cy = 136;
    const lipFill = isDark ? "rgba(232, 134, 148, 0.24)" : "rgba(232, 134, 148, 0.22)";
    const lipHi = isDark ? "rgba(255, 255, 255, 0.14)" : "rgba(255, 255, 255, 0.58)";
    const cavityFill = isDark ? "#241b2b" : "#3b232c";
    const toothFill = "#ffffff";
    const chinDrop = isShut ? -4 : (isRelease ? 8 : 1);
    const jawY = 148 + Math.round(chinDrop * 0.4); // jaw corners right at mouth/lower-lip level
    const chinY = 208 + chinDrop;

    const tenseMarks = (type === "tense") ? `
      <g stroke="#d97706" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.85">
        <path d="M ${120 - mw - 11} ${cy - 6} Q ${120 - mw - 6} ${cy}, ${120 - mw - 11} ${cy + 6}"/>
        <path d="M ${120 + mw + 11} ${cy - 6} Q ${120 + mw + 6} ${cy}, ${120 + mw + 11} ${cy + 6}"/>
      </g>
    ` : "";

    let frontAir = "";
    if (isRelease) {
      if (type === "asp") {
        frontAir = `
          <g fill="none" stroke="#e5484d" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 98 180 Q 120 190, 142 180" stroke-width="2.5" opacity="0.85"/>
            <path d="M 88 193 Q 120 206, 152 193" stroke-width="2.1" stroke-dasharray="5 4" opacity="0.7"/>
            <path d="M 120 166 L 120 206" stroke-width="2.7"/>
            <path d="M 114 198 L 120 207 L 126 198" stroke-width="2.7"/>
          </g>
        `;
      } else if (type === "lax") {
        frontAir = `
          <g fill="none" stroke="#248a63" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 3.5">
            <path d="M 120 168 L 120 194" stroke-width="2.3"/>
            <path d="M 114 187 L 120 195 L 126 187" stroke-width="2.3" stroke-dasharray="none"/>
          </g>
        `;
      } else {
        frontAir = `
          <g fill="none" stroke="#d97706" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 120 168 L 120 182" stroke-width="2.3"/>
            <path d="M 115 176 L 120 183 L 125 176" stroke-width="2.3"/>
          </g>
        `;
      }
    }

    let mouthGroup = "";
    if (isShut) {
      mouthGroup = `
        <path d="M ${120 - mw} ${cy} C ${120 - 26} ${cy - 8}, ${120 - 14} ${cy - 13}, ${120 - 7} ${cy - 10} C ${120 - 2} ${cy - 8}, 120 ${cy - 7}, 120 ${cy - 7} C 120 ${cy - 7}, ${120 + 2} ${cy - 8}, ${120 + 7} ${cy - 10} C ${120 + 14} ${cy - 13}, ${120 + 26} ${cy - 8}, ${120 + mw} ${cy} C ${120 + 18} ${cy + 2}, ${120 - 18} ${cy + 2}, ${120 - mw} ${cy} Z" fill="${lipFill}" stroke="${lineCol}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M ${120 - mw} ${cy} C ${120 - 18} ${cy + 2}, ${120 + 18} ${cy + 2}, ${120 + mw} ${cy} C ${120 + 27} ${cy + 13}, ${120 + 14} ${cy + 16}, 120 ${cy + 16} C ${120 - 14} ${cy + 16}, ${120 - 27} ${cy + 13}, ${120 - mw} ${cy} Z" fill="${lipFill}" stroke="${lineCol}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M 108 ${cy + 8} Q 120 ${cy + 11}, 132 ${cy + 8}" fill="none" stroke="${lipHi}" stroke-width="2" stroke-linecap="round"/>
        <path d="M ${120 - mw + 2} ${cy} Q 120 ${cy + 1.5}, ${120 + mw - 2} ${cy}" fill="none" stroke="#e5484d" stroke-width="2.6" stroke-linecap="round"/>
      `;
    } else {
      const topIn = cy - openH * 0.45;
      const botIn = cy + openH * 0.55;
      const toothH = Math.min(10, Math.max(4.5, openH * 0.42));

      const upperTeeth = `
        <path d="M ${120 - 25} ${topIn + 1} Q 120 ${topIn - 1}, ${120 + 25} ${topIn + 1} L ${120 + 22} ${topIn + toothH} Q 120 ${topIn + toothH + 1.5}, ${120 - 22} ${topIn + toothH} Z" fill="${toothFill}" stroke="${lineCol}" stroke-width="1.1"/>
        <g stroke="${lineCol}" stroke-width="0.8" opacity="0.42">
          <line x1="120" y1="${topIn + 1}" x2="120" y2="${topIn + toothH + 1}"/>
          <line x1="110" y1="${topIn + 1}" x2="110" y2="${topIn + toothH}"/>
          <line x1="130" y1="${topIn + 1}" x2="130" y2="${topIn + toothH}"/>
        </g>
      `;
      const lowerTeeth = (openH >= 8) ? `
        <path d="M ${120 - 19} ${botIn - 1} Q 120 ${botIn + 1}, ${120 + 19} ${botIn - 1} L ${120 + 17} ${botIn - 4.5} Q 120 ${botIn - 5.5}, ${120 - 17} ${botIn - 4.5} Z" fill="${toothFill}" stroke="${lineCol}" stroke-width="0.95" opacity="0.9"/>
      ` : "";

      let innerTongue = "";
      if (place === "alveolar" && ph === 0) {
        innerTongue = `
          <path d="M 98 ${botIn - 2} C 104 ${topIn + 6}, 136 ${topIn + 6}, 142 ${botIn - 2} Z" fill="#ef8a94" stroke="#b94c5b" stroke-width="1.4"/>
          <path d="M 108 ${topIn + 8} Q 120 ${topIn + 5}, 132 ${topIn + 8}" fill="none" stroke="#e5484d" stroke-width="2" stroke-linecap="round"/>
        `;
      } else if (place === "velar" && ph === 0) {
        innerTongue = `
          <ellipse cx="120" cy="${cy + 2}" rx="19" ry="${Math.max(4.5, openH * 0.35)}" fill="#d97580" stroke="#9e3e4c" stroke-width="1.2"/>
          <path d="M 109 ${cy - 1} Q 120 ${cy - 5}, 131 ${cy - 1}" fill="none" stroke="#e5484d" stroke-width="1.8" stroke-dasharray="3 2" stroke-linecap="round"/>
        `;
      } else if (place === "palatal" && ph === 0) {
        innerTongue = `<path d="M 100 ${botIn - 1} Q 120 ${topIn + 5}, 140 ${botIn - 1} Z" fill="#ef8a94" opacity="0.9"/>`;
      } else {
        innerTongue = `
          <path d="M 97 ${botIn} C 104 ${botIn - 11}, 136 ${botIn - 11}, 143 ${botIn} Z" fill="#ef8a94" stroke="#b94c5b" stroke-width="1.2"/>
        `;
      }

      mouthGroup = `
        <path d="M ${120 - mw + 2} ${cy} C ${120 - 20} ${topIn - 2}, ${120 + 20} ${topIn - 2}, ${120 + mw - 2} ${cy} C ${120 + 20} ${botIn + 3}, ${120 - 20} ${botIn + 3}, ${120 - mw + 2} ${cy} Z" fill="${cavityFill}"/>
        ${innerTongue}
        ${upperTeeth}
        ${lowerTeeth}
        <path d="M ${120 - mw} ${cy} C ${120 - 26} ${topIn - 7}, ${120 - 14} ${topIn - 13}, ${120 - 7} ${topIn - 10} C ${120 - 2} ${topIn - 8}, 120 ${topIn - 7}, 120 ${topIn - 7} C 120 ${topIn - 7}, ${120 + 2} ${topIn - 8}, ${120 + 7} ${topIn - 10} C ${120 + 14} ${topIn - 13}, ${120 + 26} ${topIn - 7}, ${120 + mw} ${cy} C ${120 + 20} ${topIn}, ${120 - 20} ${topIn}, ${120 - mw} ${cy} Z" fill="${lipFill}" stroke="${lineCol}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M ${120 - mw} ${cy} C ${120 - 20} ${botIn}, ${120 + 20} ${botIn}, ${120 + mw} ${cy} C ${120 + 28} ${botIn + 12}, ${120 + 14} ${botIn + 16}, 120 ${botIn + 16} C ${120 - 14} ${botIn + 16}, ${120 - 28} ${botIn + 12}, ${120 - mw} ${cy} Z" fill="${lipFill}" stroke="${lineCol}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M 108 ${botIn + 8} Q 120 ${botIn + 11}, 132 ${botIn + 8}" fill="none" stroke="${lipHi}" stroke-width="2" stroke-linecap="round"/>
      `;
    }

    const skinShade = isDark ? "rgba(180, 170, 210, 0.11)" : "rgba(105, 88, 80, 0.085)";
    const neckShade = isDark ? "rgba(180, 170, 210, 0.18)" : "rgba(90, 75, 68, 0.14)";
    const underShadow = isDark ? "rgba(0, 0, 0, 0.25)" : "rgba(60, 48, 42, 0.10)";

    const frontSvg = `
      <svg class="tract-svg" viewBox="0 0 240 264" style="max-height:265px;" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="faceSideGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="${skinShade}"/>
            <stop offset="26%" stop-color="rgba(0,0,0,0)"/>
            <stop offset="74%" stop-color="rgba(0,0,0,0)"/>
            <stop offset="100%" stop-color="${skinShade}"/>
          </linearGradient>
          <linearGradient id="neckShadowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${neckShade}"/>
            <stop offset="60%" stop-color="${skinShade}"/>
            <stop offset="100%" stop-color="rgba(0,0,0,0)"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="240" height="264" rx="14" fill="${bgCol}" />

        <!-- Realistic Wide Neck under Jaw Corners -->
        <path d="M 56 ${jawY + 10} C 58 192, 58 216, 54 236 L 186 236 C 182 216, 182 192, 184 ${jawY + 10} Z" fill="url(#neckShadowGrad)"/>
        <g fill="none" stroke="${lineCol}" stroke-width="2" stroke-linecap="round" opacity="0.52">
          <path d="M 57 ${jawY + 12} C 58 194, 58 214, 54 234"/>
          <path d="M 183 ${jawY + 12} C 182 194, 182 214, 186 234"/>
        </g>

        <!-- Ears framing upper cheeks (matching reference proportions) -->
        <g fill="${skinShade}" stroke="${lineCol}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" opacity="0.62">
          <path d="M 33 24 C 20 26, 18 54, 26 76 C 30 88, 36 94, 42 90"/>
          <path d="M 207 24 C 220 26, 222 54, 214 76 C 210 88, 204 94, 198 90"/>
          <path d="M 28 42 C 25 54, 28 68, 34 74" fill="none" stroke-width="1.4" opacity="0.7"/>
          <path d="M 212 42 C 215 54, 212 68, 206 74" fill="none" stroke-width="1.4" opacity="0.7"/>
        </g>

        <!-- 3D Lower Face Silhouette: Wide Cheek -> Crisp Jaw Angle (x=46/194) -> Diagonal V-Taper -> Sculpted Chin -->
        <path d="M 33 18 C 36 62, 40 108, 46 ${jawY} C 64 ${jawY + 26}, 92 ${chinY - 6}, 108 ${chinY} C 116 ${chinY + 2.5}, 124 ${chinY + 2.5}, 132 ${chinY} C 148 ${chinY - 6}, 176 ${jawY + 26}, 194 ${jawY} C 200 108, 204 62, 207 18 Z" fill="url(#faceSideGrad)"/>
        <!-- Subtle under-nose & under-lip 3D cast shadows -->
        <ellipse cx="120" cy="100" rx="18" ry="5" fill="${underShadow}"/>
        <ellipse cx="120" cy="${cy + openH * 0.55 + 22}" rx="18" ry="4.5" fill="${underShadow}"/>

        <g fill="none" stroke="${lineCol}" stroke-linecap="round" stroke-linejoin="round">
          <!-- Main sculpted jawline (exact angular jaw corner + diagonal taper to chin) -->
          <path d="M 33 18 C 36 62, 40 108, 46 ${jawY} C 64 ${jawY + 26}, 92 ${chinY - 6}, 108 ${chinY} C 116 ${chinY + 2.5}, 124 ${chinY + 2.5}, 132 ${chinY} C 148 ${chinY - 6}, 176 ${jawY + 26}, 194 ${jawY} C 200 108, 204 62, 207 18" stroke-width="2.5" opacity="0.78"/>
          <!-- Sculpted Nose (bridge, wings, tip, nostrils) -->
          <path d="M 109 22 C 108 46, 105 64, 99 74" stroke-width="1.8" opacity="0.45"/>
          <path d="M 131 22 C 132 46, 135 64, 141 74" stroke-width="1.8" opacity="0.45"/>
          <path d="M 98 73 C 89 77, 89 89, 98 92" stroke-width="2.2" opacity="0.72"/>
          <path d="M 142 73 C 151 77, 151 89, 142 92" stroke-width="2.2" opacity="0.72"/>
          <path d="M 102 91 C 108 96, 114 98, 120 98 C 126 98, 132 96, 138 91" stroke-width="2.4" opacity="0.82"/>
          <path d="M 103 90 Q 108 87, 113 91" stroke-width="2" opacity="0.72"/>
          <path d="M 137 90 Q 132 87, 127 91" stroke-width="2" opacity="0.72"/>
          <!-- Philtrum subtle groove -->
          <path d="M 114 102 C 114 109, 113 114, 111 118" stroke-width="1.4" opacity="0.34"/>
          <path d="M 126 102 C 126 109, 127 114, 129 118" stroke-width="1.4" opacity="0.34"/>
          <!-- Mentolabial fold -->
          <path d="M 106 ${cy + openH * 0.55 + 22} Q 120 ${cy + openH * 0.55 + 25}, 134 ${cy + openH * 0.55 + 22}" stroke-width="1.5" opacity="0.4"/>
        </g>

        <!-- Sculpted Mouth -->
        ${mouthGroup}
        ${tenseMarks}
        ${frontAir}

        <!-- Status caption -->
        <text x="120" y="254" text-anchor="middle" font-size="11.5" font-weight="800" fill="${isShut ? '#e5484d' : '#7c5cbf'}">${isShut ? "LIPS CLOSED (입술 폐쇄)" : isRelease ? "OPEN · RELEASE (파열)" : isNarrow ? "NARROW (좁힘)" : "SLIGHTLY OPEN"}</text>
      </svg>
    `;

    document.getElementById("tractWrap").innerHTML = `
      <div class="tract-pane">
        <div class="tract-pane-lbl">${lb.sideView}</div>
        <svg class="tract-svg" viewBox="0 0 320 330" style="max-height:270px;" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="320" height="330" rx="14" fill="${bgCol}" />
          <!-- Upper Face Profile -->
          <g fill="none" stroke="${lineCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 102 24 C 92 52, 82 72, 84 88 C 86 99, 78 110, 62 128 C 48 144, 42 152, 50 160 C 57 166, 70 165, 76 172 C 80 177, 74 184, 67 190 C 63 194, 70 199, 80 200 C 87 201, 91 204, 92 208"/>
            <path d="M 65 161 C 72 159, 80 161, 84 166" stroke-width="2.4"/>
            <path d="M 94 148 C 104 152, 104 166, 90 170" stroke-width="2.2"/>
            <path d="M 67 190 C 78 188, 86 194, 95 204" stroke-width="1.8" opacity="0.6"/>
            <path d="M 92 208 C 89 216, 94 221, 100 221 C 106 221, 107 215, 105 208 C 103 200, 110 192, 122 192 C 134 192, 146 202, 174 202 C 198 202, 218 199, 234 206 C 246 211, 254 220, 258 232"/>
          </g>
          <!-- Lower Jaw Group -->
          <g transform="translate(0, ${jawDy})" fill="none" stroke="${lineCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 106 244 C 104 234, 95 234, 91 242 C 87 250, 86 254, 77 259 C 69 264, 70 270, 78 275 C 85 279, 80 288, 79 296 C 78 309, 96 315, 124 312 C 166 308, 214 302, 244 307 C 254 309, 260 315, 264 322"/>
            <path d="M 106 244 C 109 260, 120 268, 148 268 C 188 268, 230 268, 260 284" stroke-width="2.6"/>
          </g>
          <!-- Dynamic Tongue -->
          <path d="${tongueArea}" fill="${tongueFill}" stroke="none"/>
          <path d="${tongueLine}" fill="none" stroke="${lineCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          ${contactHighlight}
          ${airflowSvg}
          <!-- Mouth Opening Caliper -->
          <g stroke="#7c5cbf" stroke-width="1.8" stroke-linecap="round">
            <line x1="38" y1="${upperLipY}" x2="38" y2="${lowerLipY + 12}"/>
            <line x1="33" y1="${upperLipY}" x2="43" y2="${upperLipY}"/>
            <line x1="33" y1="${lowerLipY + 12}" x2="43" y2="${lowerLipY + 12}"/>
          </g>
          <text x="6" y="${Math.round((upperLipY + lowerLipY + 12) / 2) + 4}" font-size="10" font-weight="800" fill="#7c5cbf">${gapLbl}</text>
          <!-- Labels -->
          <text x="110" y="182" font-size="10.5" font-weight="700" fill="${mutedCol}">${lb.alv}</text>
          <text x="196" y="188" font-size="10.5" font-weight="700" fill="${mutedCol}">${lb.velum}</text>
          <text x="166" y="${262 + Math.round(jawDy * 0.6)}" font-size="11" font-weight="800" fill="#c94f5d">${lb.tongue}</text>
          <!-- Vocal Folds Pill -->
          <rect x="192" y="14" width="118" height="34" rx="9" fill="${isDark ? '#23212c' : '#f8f6fc'}" stroke="${vfColor}" stroke-width="1.8"/>
          <path d="M 202 31 Q 208 ${type === 'tense' ? '26' : '24'}, 214 31 T 226 31" fill="none" stroke="${vfColor}" stroke-width="2.4" stroke-linecap="round"/>
          <text x="232" y="28" font-size="9.5" font-weight="800" fill="${vfColor}">${lb.vocal}</text>
          <text x="232" y="40" font-size="9.5" font-weight="800" fill="${lineCol}">${vfText}</text>
        </svg>
      </div>
      <div class="tract-pane">
        <div class="tract-pane-lbl">${lb.frontView}</div>
        ${frontSvg}
      </div>
    `;
  }

  function renderUI() {
    const t = T();
    const ser = curSeries();
    const syl = curSyl();
    document.getElementById("pageTitle").textContent = t.pageTitle;
    document.getElementById("introTitle").textContent = t.introTitle;
    document.getElementById("introDesc").textContent = t.introDesc;
    document.getElementById("artCardTitle").textContent = t.artCardTitle;
    document.getElementById("chartCardTitle").textContent = t.chartCardTitle;
    document.getElementById("listenBtn").textContent = t.listen;
    document.getElementById("animPhaseBtn").textContent = t.animPlay;
    document.getElementById("calBtn").textContent = t.calBtn;
    document.getElementById("recOneBtn").textContent = t.recOne;
    document.getElementById("recThreeBtn").textContent = t.recThree.replace("가→까→카", ser.syls.map(curText).join("→"));
    document.getElementById("clearPtsBtn").textContent = t.clear;
    document.getElementById("waveTitle").textContent = t.waveTitle;
    document.getElementById("gH1Title").textContent = t.gH1Title;
    document.getElementById("gH1L").textContent = t.gH1L;
    document.getElementById("gH1R").textContent = t.gH1R;
    document.getElementById("gAspTitle").textContent = t.gAspTitle;
    document.getElementById("gAspL").textContent = t.gAspL;
    document.getElementById("gAspR").textContent = t.gAspR;
    document.getElementById("calBadge").textContent = state.f0Ref ? t.calSet(state.f0Ref) : t.calAuto;
    document.getElementById("langSel").value = state.lang;

    // Series chips
    document.getElementById("seriesChips").innerHTML = SERIES.map((s, i) =>
      `<button class="chip ${i === state.seriesIdx ? "active" : ""}" data-ser="${i}">${s.label}</button>`
    ).join("");
    document.querySelectorAll("[data-ser]").forEach(b => {
      b.onclick = () => {
        state.seriesIdx = Number(b.dataset.ser);
        state.points = { lax: null, tense: null, asp: null };
        renderUI();
      };
    });

    // Mode chips (syllables vs real words)
    document.getElementById("wordModeChips").innerHTML = `
      <button class="chip ${!state.wordMode ? "active" : ""}" id="modeSylBtn">${t.modeSyl}</button>
      <button class="chip ${state.wordMode ? "active" : ""}" id="modeWordBtn">${t.modeWord}</button>
    `;
    document.getElementById("modeSylBtn").onclick = () => { state.wordMode = false; renderUI(); };
    document.getElementById("modeWordBtn").onclick = () => { state.wordMode = true; renderUI(); };

    // Syllable 3-way picker
    document.getElementById("sylPicker").innerHTML = ser.syls.map((s, i) => `
      <button class="syl-btn ${s.type} ${i === state.sylIdx ? "active" : ""}" data-syl="${i}">
        <span class="big">${curText(s)}</span>
        <span class="ipa">${curIpa(s)}</span>
        <span class="lbl">${t.types[s.type]}</span>
      </button>
    `).join("");
    document.querySelectorAll("[data-syl]").forEach(b => {
      b.onclick = () => { state.sylIdx = Number(b.dataset.syl); renderUI(); };
    });

    // Phase buttons
    document.getElementById("phaseBtns").innerHTML = t.phases.map((p, i) =>
      `<button class="phase-btn ${i === state.phase ? "active" : ""}" data-ph="${i}">${p}</button>`
    ).join("");
    document.querySelectorAll("[data-ph]").forEach(b => {
      b.onclick = () => { state.phase = Number(b.dataset.ph); renderUI(); };
    });

    // Cues
    const tc = TYPE_CUES[syl.type];
    document.getElementById("cueGrid").innerHTML = `
      <div class="cue-item"><strong>${t.cuePlace}</strong>${ser.placeDesc[state.lang] || ser.placeDesc.ko}</div>
      <div class="cue-item"><strong>${t.cueAir}</strong>${tc.air[state.lang] || tc.air.ko}</div>
      <div class="cue-item"><strong>${t.cuePitch}</strong>${tc.pitch[state.lang] || tc.pitch.ko}</div>
    `;

    // Legend
    document.getElementById("legendRow").innerHTML = `
      <span><span class="leg-dot" style="background:#248a63"></span>${t.legend.lax}</span>
      <span><span class="leg-dot" style="background:#d97706"></span>${t.legend.tense}</span>
      <span><span class="leg-dot" style="background:#7c5cbf"></span>${t.legend.asp}</span>
      <span><span class="leg-dot" style="background:#d1495b"></span>${t.legend.ruWarn}</span>
    `;

    renderVocalTract();
    drawChart();
  }

  function setFeedback(kind, title, body, metrics) {
    const box = document.getElementById("feedbackBox");
    box.className = "feedback-box" + (kind ? " " + kind : "");
    document.getElementById("fbTitle").textContent = title;
    document.getElementById("fbBody").textContent = body || "";
    document.getElementById("fbMetrics").innerHTML = (metrics || []).map(m => `<span class="metric-pill">${m}</span>`).join("");
  }

  // ==================== 2D VOT × RELATIVE PITCH CHART ====================
  function drawChart() {
    const canvas = document.getElementById("votChart");
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const isDark = state.theme === "dark";
    const pad = { l: 58, r: 24, t: 26, b: 48 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;

    const votMin = -20, votMax = 135;
    const stMin = -6, stMax = 7;
    const xOf = (v) => pad.l + ((Math.max(votMin, Math.min(votMax, v)) - votMin) / (votMax - votMin)) * pw;
    const yOf = (s) => pad.t + ((stMax - Math.max(stMin, Math.min(stMax, s))) / (stMax - stMin)) * ph;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = isDark ? "#1a1824" : "#fcfbff";
    ctx.fillRect(0, 0, W, H);

    // Grid lines
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.08)" : "rgba(40,30,70,0.08)";
    ctx.lineWidth = 1;
    for (let v = -20; v <= 120; v += 20) {
      const x = xOf(v);
      ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, H - pad.b); ctx.stroke();
    }
    for (let s = -6; s <= 6; s += 2) {
      const y = yOf(s);
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
    }

    // Zero axes (VOT=0ms and Pitch=0st)
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.28)" : "rgba(40,30,70,0.28)";
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(xOf(0), pad.t); ctx.lineTo(xOf(0), H - pad.b); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(pad.l, yOf(0)); ctx.lineTo(W - pad.r, yOf(0)); ctx.stroke();
    ctx.setLineDash([]);

    // Russian voiced [g/d/b] warning zone (VOT -20..5, st -5..0)
    const wx1 = xOf(-18), wx2 = xOf(5), wy1 = yOf(0), wy2 = yOf(-5.2);
    ctx.fillStyle = "rgba(209, 73, 91, 0.12)";
    ctx.strokeStyle = "#d1495b";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 4]);
    ctx.fillRect(wx1, wy1, wx2 - wx1, wy2 - wy1);
    ctx.strokeRect(wx1, wy1, wx2 - wx1, wy2 - wy1);
    ctx.setLineDash([]);
    ctx.fillStyle = "#d1495b";
    ctx.font = "700 11px Montserrat, 'Noto Sans KR', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("[g/d/b]", (wx1 + wx2) / 2, (wy1 + wy2) / 2 + 4);

    // 3 Target Ellipses
    const ser = curSeries();
    const Z = curZones();
    ser.syls.forEach((s) => {
      const z = Z[s.type];
      const cx = xOf((z.votMin + z.votMax) / 2);
      const cy = yOf((z.stMin + z.stMax) / 2);
      const rx = (xOf(z.votMax) - xOf(z.votMin)) / 2;
      const ry = (yOf(z.stMin) - yOf(z.stMax)) / 2;

      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = z.fill;
      ctx.fill();
      ctx.strokeStyle = z.color;
      ctx.lineWidth = s.type === curSyl().type ? 2.6 : 1.5;
      ctx.stroke();

      ctx.fillStyle = z.color;
      ctx.font = "800 17px 'Noto Sans KR', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(curText(s), cx, cy + 6);
    });

    // Connect recorded 3 points with a contrast triangle!
    const pts = ["lax", "tense", "asp"].map(k => state.points[k] ? { k, ...state.points[k] } : null).filter(Boolean);
    if (pts.length >= 2) {
      ctx.beginPath();
      pts.forEach((p, idx) => {
        const x = xOf(p.vot), y = yOf(p.st);
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      if (pts.length === 3) ctx.closePath();
      ctx.strokeStyle = isDark ? "rgba(255,255,255,0.45)" : "rgba(60,40,120,0.45)";
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw recorded user dots
    ser.syls.forEach((s) => {
      const p = state.points[s.type];
      if (!p) return;
      const z = Z[s.type];
      const x = xOf(p.vot), y = yOf(p.st);
      ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2);
      ctx.fillStyle = z.color; ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 12px 'Noto Sans KR', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(curText(s), x, y + 4);
    });

    // Axis ticks & labels
    ctx.fillStyle = isDark ? "#c4bfd2" : "#524e5c";
    ctx.font = "600 11px Montserrat, sans-serif";
    ctx.textAlign = "center";
    for (let v = -20; v <= 120; v += 20) {
      ctx.fillText(`${v}ms`, xOf(v), H - pad.b + 18);
    }
    ctx.font = "700 12px 'Noto Sans KR', sans-serif";
    ctx.fillText("VOT (ms)  →", pad.l + pw / 2, H - 10);

    ctx.textAlign = "right";
    ctx.font = "600 11px Montserrat, sans-serif";
    for (let s = -6; s <= 6; s += 2) {
      ctx.fillText(`${s > 0 ? "+" : ""}${s}st`, pad.l - 8, yOf(s) + 4);
    }
    ctx.save();
    ctx.translate(16, pad.t + ph / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = "center";
    ctx.font = "700 12px 'Noto Sans KR', sans-serif";
    ctx.fillText("Pitch (ΔSemitone)  →", 0, 0);
    ctx.restore();
  }

  function drawWave(info) {
    const canvas = document.getElementById("waveCanvas");
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const isDark = state.theme === "dark";
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = isDark ? "#1a1824" : "#fcfbff";
    ctx.fillRect(0, 0, W, H);

    const { seg, burstIdx, voiceIdx, sr } = info;
    if (!seg || !seg.length) return;
    const xOf = (i) => (i / seg.length) * W;

    // Highlight VOT band
    if (burstIdx >= 0 && voiceIdx > burstIdx) {
      ctx.fillStyle = "rgba(217, 119, 6, 0.22)";
      ctx.fillRect(xOf(burstIdx), 0, Math.max(2, xOf(voiceIdx) - xOf(burstIdx)), H);
    }
    // Highlight Vowel F0 window (first 80ms)
    if (voiceIdx >= 0) {
      const vwEnd = Math.min(seg.length, voiceIdx + Math.round(sr * 0.08));
      ctx.fillStyle = "rgba(124, 92, 191, 0.18)";
      ctx.fillRect(xOf(voiceIdx), 0, xOf(vwEnd) - xOf(voiceIdx), H);
    }

    // Draw waveform
    let peak = 0.001;
    for (let i = 0; i < seg.length; i++) { const a = Math.abs(seg[i]); if (a > peak) peak = a; }
    ctx.strokeStyle = isDark ? "#c4bfd2" : "#3a3548";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    const step = Math.max(1, Math.floor(seg.length / W));
    for (let x = 0; x < W; x++) {
      const i = Math.min(seg.length - 1, Math.floor((x / W) * seg.length));
      let maxV = 0;
      for (let j = i; j < Math.min(seg.length, i + step); j++) {
        if (Math.abs(seg[j]) > Math.abs(maxV)) maxV = seg[j];
      }
      const y = H / 2 - (maxV / peak) * (H * 0.42);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Burst & Voice Onset markers
    if (burstIdx >= 0) {
      ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(xOf(burstIdx), 0); ctx.lineTo(xOf(burstIdx), H); ctx.stroke();
    }
    if (voiceIdx >= 0) {
      ctx.strokeStyle = "#7c5cbf"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(xOf(voiceIdx), 0); ctx.lineTo(xOf(voiceIdx), H); ctx.stroke();
    }
  }

  // ==================== RAW PCM CAPTURE & YIN / VOT DSP ====================
  async function captureRawPCM(durationMs) {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
    });
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const sr = ctx.sampleRate;
    const src = ctx.createMediaStreamSource(stream);
    const proc = ctx.createScriptProcessor(2048, 1, 1);
    const chunks = [];
    proc.onaudioprocess = (e) => {
      chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)));
    };
    src.connect(proc);
    proc.connect(ctx.destination);

    await new Promise(r => setTimeout(r, durationMs));
    proc.disconnect();
    src.disconnect();
    stream.getTracks().forEach(tr => tr.stop());
    await ctx.close();

    const total = chunks.reduce((a, c) => a + c.length, 0);
    const out = new Float32Array(total);
    let off = 0;
    for (const c of chunks) { out.set(c, off); off += c.length; }
    return { samples: out, sr };
  }

  function yinPitch(frame, sr) {
    const N = frame.length;
    const minLag = Math.max(20, Math.floor(sr / 420));
    const maxLag = Math.min(Math.floor(N / 2), Math.floor(sr / 75));
    const diff = new Float32Array(maxLag + 1);
    for (let tau = 1; tau <= maxLag; tau++) {
      let s = 0;
      for (let i = 0; i < N - maxLag; i++) {
        const d = frame[i] - frame[i + tau];
        s += d * d;
      }
      diff[tau] = s;
    }
    let running = 0;
    const cmnd = new Float32Array(maxLag + 1);
    cmnd[0] = 1;
    for (let tau = 1; tau <= maxLag; tau++) {
      running += diff[tau];
      cmnd[tau] = running > 0 ? (diff[tau] * tau) / running : 1;
    }
    let bestTau = -1;
    for (let tau = minLag; tau <= maxLag; tau++) {
      if (cmnd[tau] < 0.22) {
        while (tau + 1 <= maxLag && cmnd[tau + 1] < cmnd[tau]) tau++;
        bestTau = tau;
        break;
      }
    }
    if (bestTau < 0) {
      let minV = 1;
      for (let tau = minLag; tau <= maxLag; tau++) {
        if (cmnd[tau] < minV) { minV = cmnd[tau]; bestTau = tau; }
      }
      if (minV > 0.36) return { f0: 0, conf: 0 };
    }
    // Parabolic interpolation
    let refined = bestTau;
    if (bestTau > minLag && bestTau < maxLag) {
      const s0 = cmnd[bestTau - 1], s1 = cmnd[bestTau], s2 = cmnd[bestTau + 1];
      const den = 2 * (2 * s1 - s2 - s0);
      if (Math.abs(den) > 1e-6) refined = bestTau + (s2 - s0) / den;
    }
    return { f0: sr / refined, conf: 1 - cmnd[bestTau] };
  }

  function median(arr) {
    if (!arr.length) return 0;
    const a = arr.slice().sort((x, y) => x - y);
    const m = Math.floor(a.length / 2);
    return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
  }

  function extractBaselineF0(samples, sr) {
    const win = Math.round(sr * 0.032);
    const hop = Math.round(sr * 0.012);
    const f0s = [];
    for (let i = 0; i + win < samples.length; i += hop) {
      const fr = samples.subarray(i, i + win);
      let rms = 0;
      for (let j = 0; j < fr.length; j++) rms += fr[j] * fr[j];
      rms = Math.sqrt(rms / fr.length);
      if (rms < 0.015) continue;
      const res = yinPitch(fr, sr);
      if (res.f0 >= 75 && res.f0 <= 400 && res.conf > 0.72) f0s.push(res.f0);
    }
    return median(f0s);
  }

  function harmonicAmp(frame, sr, freq) {
    // Hann-windowed single-frequency DFT magnitude (Goertzel-equivalent) at exact harmonic freq
    const N = frame.length;
    let re = 0, im = 0;
    const w0 = (2 * Math.PI * freq) / sr;
    for (let i = 0; i < N; i++) {
      const win = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (N - 1)));
      const v = frame[i] * win;
      re += v * Math.cos(w0 * i);
      im -= v * Math.sin(w0 * i);
    }
    return Math.sqrt(re * re + im * im) / N;
  }

  function updateGauges(h1h2, aspPct) {
    if (h1h2 === null || h1h2 === undefined) {
      document.getElementById("gH1Val").textContent = "—";
      document.getElementById("gH1Thumb").style.left = "50%";
    } else {
      document.getElementById("gH1Val").textContent = `${h1h2 >= 0 ? "+" : ""}${h1h2.toFixed(1)} dB`;
      // Map -4 dB (pressed/tense, left 0%) .. +10 dB (breathy/lax, right 100%)
      const pct = Math.max(4, Math.min(96, ((h1h2 + 4) / 14) * 100));
      document.getElementById("gH1Thumb").style.left = `${pct.toFixed(1)}%`;
    }
    if (aspPct === null || aspPct === undefined) {
      document.getElementById("gAspVal").textContent = "—";
      document.getElementById("gAspThumb").style.left = "50%";
    } else {
      document.getElementById("gAspVal").textContent = `${Math.round(aspPct)}%`;
      const pct = Math.max(4, Math.min(96, aspPct));
      document.getElementById("gAspThumb").style.left = `${pct.toFixed(1)}%`;
    }
  }

  function analyzePlosiveSegment(samples, sr) {
    // High-pass emphasis for burst & aspiration detection (>1.5kHz)
    const hp = new Float32Array(samples.length);
    for (let i = 1; i < samples.length; i++) hp[i] = samples[i] - 0.94 * samples[i - 1];

    const hop = Math.round(sr * 0.002); // 2ms hop
    const win = Math.round(sr * 0.006); // 6ms window
    const nFrames = Math.floor((samples.length - win) / hop);
    if (nFrames < 20) return null;

    const rmsArr = new Float32Array(nFrames);
    const hpArr = new Float32Array(nFrames);
    let maxRms = 0, maxHp = 0;
    for (let f = 0; f < nFrames; f++) {
      const s0 = f * hop;
      let r = 0, h = 0;
      for (let j = 0; j < win; j++) {
        r += samples[s0 + j] * samples[s0 + j];
        h += hp[s0 + j] * hp[s0 + j];
      }
      rmsArr[f] = Math.sqrt(r / win);
      hpArr[f] = Math.sqrt(h / win);
      if (rmsArr[f] > maxRms) maxRms = rmsArr[f];
      if (hpArr[f] > maxHp) maxHp = hpArr[f];
    }
    if (maxRms < 0.014) return null;

    // Noise floor from quietest 25% of frames
    const sortedHp = Array.from(hpArr).sort((a, b) => a - b);
    const nfHp = Math.max(0.0015, sortedHp[Math.floor(sortedHp.length * 0.25)]);

    // Find vowel peak
    let peakF = 0;
    for (let f = 0; f < nFrames; f++) if (rmsArr[f] > rmsArr[peakF]) peakF = f;

    // 1. Accurate Voice Onset: walk backwards from vowel peak until periodicity or low-freq energy drops
    const yinWin = Math.round(sr * 0.022);
    let voiceF = peakF;
    const minVoiceSearch = Math.max(0, peakF - 90);
    for (let f = peakF; f >= minVoiceSearch; f--) {
      if (rmsArr[f] < maxRms * 0.12) break;
      const idx = f * hop;
      if (idx + yinWin >= samples.length) continue;
      const res = yinPitch(samples.subarray(idx, idx + yinWin), sr);
      if (res.f0 >= 75 && res.f0 <= 420 && res.conf > 0.58) {
        voiceF = f;
      } else if (peakF - f > 6) {
        break;
      }
    }

    // 2. Accurate Burst Onset: walk backwards from voiceF (max 135ms), stopping at any >=18ms silence valley
    const maxBackF = Math.max(0, voiceF - 68);
    let contiguousStart = voiceF;
    let silentRun = 0;
    let burstPeakF = voiceF;
    let burstPeakVal = 0;
    const silentTh = Math.max(nfHp * 2.2, maxHp * 0.035);
    for (let f = voiceF - 1; f >= maxBackF; f--) {
      if (hpArr[f] > burstPeakVal) { burstPeakVal = hpArr[f]; burstPeakF = f; }
      if (hpArr[f] < silentTh) {
        silentRun++;
        if (silentRun >= 9) break; // 18ms silence gap -> ignore earlier noise/lip smacks!
      } else {
        silentRun = 0;
        contiguousStart = f;
      }
    }
    let burstF = contiguousStart;
    if (burstPeakVal > silentTh * 1.5) {
      const edgeTh = Math.max(silentTh, burstPeakVal * 0.22);
      for (let f = burstPeakF; f >= contiguousStart; f--) {
        if (hpArr[f] >= edgeTh) burstF = f;
        else break;
      }
    }

    // Check pre-voicing (Russian voiced [g/d/b] before burst)
    let preVoiced = false;
    if (burstF >= 8) {
      const preIdx = Math.max(0, (burstF - 10) * hop);
      if (preIdx + yinWin < samples.length) {
        const pr = yinPitch(samples.subarray(preIdx, preIdx + yinWin), sr);
        if (pr.f0 >= 75 && pr.f0 <= 360 && pr.conf > 0.72 && rmsArr[burstF - 6] > maxRms * 0.08) {
          preVoiced = true;
        }
      }
    }

    let votMs = (voiceF - burstF) * 2;
    if (preVoiced && votMs < 14) votMs = -12;

    // 3. Vowel F0 (first 16-90ms after voice onset)
    const f0List = [];
    for (let ms = 14; ms <= 90; ms += 10) {
      const idx = voiceF * hop + Math.round((ms / 1000) * sr);
      if (idx + yinWin >= samples.length) break;
      const res = yinPitch(samples.subarray(idx, idx + yinWin), sr);
      if (res.f0 >= 75 && res.f0 <= 420 && res.conf > 0.65) f0List.push(res.f0);
    }
    const f0 = median(f0List);
    if (!f0) return null;

    // 4. Voice Quality: H1 - H2 (dB) on 38ms vowel onset window (breathy lax vs pressed tense)
    const hWinLen = Math.round(sr * 0.038);
    const hStart = Math.min(samples.length - hWinLen - 1, voiceF * hop + Math.round(sr * 0.015));
    let h1h2 = 2.0;
    if (hStart >= 0 && hStart + hWinLen < samples.length) {
      const hFrame = samples.subarray(hStart, hStart + hWinLen);
      const a1 = harmonicAmp(hFrame, sr, f0);
      const a2 = harmonicAmp(hFrame, sr, f0 * 2);
      h1h2 = Math.max(-8, Math.min(14, 20 * Math.log10((a1 + 1e-6) / (a2 + 1e-6))));
    }

    // 5. High-frequency aspiration energy integral during [burstF..voiceF] normalized by vowel RMS
    let hfSum = 0;
    for (let f = burstF; f < voiceF; f++) hfSum += hpArr[f];
    const aspNorm = (hfSum / Math.max(0.02, maxRms)) * 6.5; // scaled 0..100%
    const aspPct = Math.max(0, Math.min(100, aspNorm));

    // Trimmed waveform for visualization
    const segStart = Math.max(0, burstF * hop - Math.round(sr * 0.03));
    const segEnd = Math.min(samples.length, voiceF * hop + Math.round(sr * 0.16));
    const seg = samples.subarray(segStart, segEnd);

    return {
      vot: votMs,
      f0,
      h1h2,
      aspPct,
      preVoiced,
      wave: {
        seg,
        burstIdx: burstF * hop - segStart,
        voiceIdx: voiceF * hop - segStart,
        sr
      }
    };
  }

  function evaluateFeedback(type, vot, st, h1h2, aspPct) {
    const t = T();
    const z = curZones()[type];
    const inVot = vot >= z.votMin && vot <= z.votMax;
    const inSt = st >= z.stMin && st <= z.stMax;

    // 4D tolerance: allow strong secondary acoustic cues (H1-H2 & HF aspiration) to confirm borderline VOT!
    const laxStrong = (st <= 0.1) && (vot >= 24) && (h1h2 >= 2.2);
    const tenseStrong = (st >= 0.4) && (vot <= (curSeries().isAffricate ? 52 : 34)) && (h1h2 <= 2.2 || aspPct < 32);
    const aspStrong = (st >= 0.5) && (vot >= 55) && (aspPct >= 38);

    if (vot < 5 && st < 0.5) return { kind: "bad", msg: t.fb.preVoice };
    if ((inVot && inSt) || (type === "lax" && laxStrong) || (type === "tense" && tenseStrong) || (type === "asp" && aspStrong)) {
      return { kind: "ok", msg: t.fb.ok };
    }
    if (type === "lax") {
      if (st > z.stMax) return { kind: "warn", msg: t.fb.laxTooHigh };
      if (vot < z.votMin) return { kind: "warn", msg: t.fb.laxTooShort };
      return { kind: "warn", msg: t.fb.laxTooHigh };
    }
    if (type === "tense") {
      if (vot > z.votMax || aspPct > 55) return { kind: "warn", msg: t.fb.tenseTooLong };
      return { kind: "warn", msg: t.fb.tenseTooLow };
    }
    if (vot < z.votMin && aspPct < 35) return { kind: "warn", msg: t.fb.aspTooShort };
    return { kind: "warn", msg: t.fb.aspTooLow };
  }

  function splitThreeIslands(samples, sr) {
    const hop = Math.round(sr * 0.01); // 10ms
    const n = Math.floor(samples.length / hop);
    const env = new Float32Array(n);
    let maxE = 0;
    for (let i = 0; i < n; i++) {
      let s = 0;
      for (let j = 0; j < hop; j++) s += samples[i * hop + j] * samples[i * hop + j];
      env[i] = Math.sqrt(s / hop);
      if (env[i] > maxE) maxE = env[i];
    }
    if (maxE < 0.015) return [];
    const th = maxE * 0.14;
    const islands = [];
    let start = -1;
    for (let i = 0; i < n; i++) {
      if (env[i] >= th && start < 0) start = i;
      else if (env[i] < th && start >= 0) {
        if (i - start >= 6) islands.push([start, i]);
        start = -1;
      }
    }
    if (start >= 0 && n - start >= 6) islands.push([start, n]);
    // Merge islands closer than 120ms
    const merged = [];
    for (const isl of islands) {
      if (merged.length && isl[0] - merged[merged.length - 1][1] < 12) {
        merged[merged.length - 1][1] = isl[1];
      } else {
        merged.push(isl);
      }
    }
    if (merged.length < 3) return [];
    // Keep top 3 loudest islands in chronological order
    const scored = merged.map(isl => {
      let pk = 0;
      for (let i = isl[0]; i < isl[1]; i++) if (env[i] > pk) pk = env[i];
      return { isl, pk };
    }).sort((a, b) => b.pk - a.pk).slice(0, 3).sort((a, b) => a.isl[0] - b.isl[0]);

    return scored.map(({ isl }) => {
      const a = Math.max(0, (isl[0] - 8) * hop);
      const b = Math.min(samples.length, (isl[1] + 8) * hop);
      return samples.subarray(a, b);
    });
  }

  function setBusy(busy, activeBtnId) {
    state.recording = busy;
    ["calBtn", "recOneBtn", "recThreeBtn"].forEach(id => {
      const el = document.getElementById(id);
      el.disabled = busy;
      el.classList.toggle("recording", busy && id === activeBtnId);
    });
  }

  // ==================== EVENTS ====================
  document.getElementById("themeBtn").onclick = () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
  };
  document.getElementById("langSel").onchange = (e) => {
    state.lang = e.target.value;
    renderUI();
  };
  document.getElementById("listenBtn").onclick = () => speak(curText(curSyl()));
  document.getElementById("animPhaseBtn").onclick = () => {
    if (state.animTimer) clearTimeout(state.animTimer);
    state.phase = 0;
    renderUI();
    state.animTimer = setTimeout(() => {
      state.phase = 1;
      renderUI();
      state.animTimer = null;
    }, 700);
  };
  document.getElementById("clearPtsBtn").onclick = () => {
    state.points = { lax: null, tense: null, asp: null };
    state.lastWave = null;
    updateGauges(null, null);
    drawChart();
    const wc = document.getElementById("waveCanvas");
    wc.getContext("2d").clearRect(0, 0, wc.width, wc.height);
    setFeedback("", T().readyTitle, T().readyBody, []);
  };

  document.getElementById("calBtn").onclick = async () => {
    if (state.recording) return;
    setBusy(true, "calBtn");
    setFeedback("warn", T().calPrompt, "", []);
    try {
      const { samples, sr } = await captureRawPCM(1300);
      const f0 = extractBaselineF0(samples, sr);
      if (!f0) {
        setFeedback("bad", T().noSound, "", []);
      } else {
        state.f0Ref = f0;
        document.getElementById("calBadge").textContent = T().calSet(f0);
        setFeedback("ok", T().calSet(f0), T().readyBody, [`F0 = ${Math.round(f0)} Hz`]);
      }
    } catch (_) {
      setFeedback("bad", T().noMic, "", []);
    } finally {
      setBusy(false);
    }
  };

  document.getElementById("recOneBtn").onclick = async () => {
    if (state.recording) return;
    const syl = curSyl();
    setBusy(true, "recOneBtn");
    setFeedback("warn", T().recOnePrompt(curText(syl)), "", []);
    try {
      const { samples, sr } = await captureRawPCM(1500);
      const res = analyzePlosiveSegment(samples, sr);
      if (!res) {
        setFeedback("bad", T().noSound, "", []);
      } else {
        const ref = state.f0Ref || (res.f0 > 175 ? 210 : 125);
        const st = 12 * Math.log2(res.f0 / ref);
        state.points[syl.type] = { vot: res.vot, st, f0: res.f0, h1h2: res.h1h2, aspPct: res.aspPct };
        state.lastWave = res.wave;
        updateGauges(res.h1h2, res.aspPct);
        drawChart();
        drawWave(res.wave);
        const fb = evaluateFeedback(syl.type, res.vot, st, res.h1h2, res.aspPct);
        setFeedback(fb.kind, `${curText(syl)} · ${fb.msg}`, "", [
          `VOT: ${Math.round(res.vot)} ms`,
          `ΔPitch: ${st >= 0 ? "+" : ""}${st.toFixed(1)} st`,
          `H1-H2: ${res.h1h2 >= 0 ? "+" : ""}${res.h1h2.toFixed(1)} dB`,
          `Breath: ${Math.round(res.aspPct)}%`
        ]);
      }
    } catch (_) {
      setFeedback("bad", T().noMic, "", []);
    } finally {
      setBusy(false);
    }
  };

  document.getElementById("recThreeBtn").onclick = async () => {
    if (state.recording) return;
    const ser = curSeries();
    const names = ser.syls.map(curText);
    setBusy(true, "recThreeBtn");
    setFeedback("warn", T().recThreePrompt(names[0], names[1], names[2]), "", []);
    try {
      const { samples, sr } = await captureRawPCM(4200);
      const segs = splitThreeIslands(samples, sr);
      if (segs.length < 3) {
        setFeedback("bad", T().threeFail, "", []);
      } else {
        const raw = segs.map(seg => analyzePlosiveSegment(seg, sr));
        if (raw.some(r => !r)) {
          setFeedback("bad", T().threeFail, "", []);
        } else {
          // Automatic baseline = geometric mean F0 of the 3 syllables!
          const autoRef = Math.cbrt(raw[0].f0 * raw[1].f0 * raw[2].f0);
          state.f0Ref = autoRef;
          document.getElementById("calBadge").textContent = T().calSet(autoRef);
          const metrics = [];
          ser.syls.forEach((s, i) => {
            const st = 12 * Math.log2(raw[i].f0 / autoRef);
            state.points[s.type] = { vot: raw[i].vot, st, f0: raw[i].f0, h1h2: raw[i].h1h2, aspPct: raw[i].aspPct };
            metrics.push(`${curText(s)}: ${Math.round(raw[i].vot)}ms / ${st >= 0 ? "+" : ""}${st.toFixed(1)}st`);
          });
          // Relative 3-way check: VOT(tense < asp), Pitch(lax < tense & asp), H1-H2(tense < lax)
          const votOk = raw[1].vot < raw[2].vot - 10;
          const pitchOk = raw[0].f0 < raw[1].f0 && raw[0].f0 < raw[2].f0;
          const h1Ok = raw[1].h1h2 < raw[0].h1h2;
          const passed = [votOk, pitchOk, h1Ok].filter(Boolean).length;
          updateGauges(raw[2].h1h2, raw[2].aspPct);
          state.lastWave = raw[2].wave;
          drawChart();
          drawWave(raw[2].wave);
          setFeedback(passed >= 2 ? "ok" : "warn", T().threeDone, T().threeRank(votOk, pitchOk, h1Ok), metrics);
        }
      }
    } catch (_) {
      setFeedback("bad", T().noMic, "", []);
    } finally {
      setBusy(false);
    }
  };

  applyTheme();
  renderUI();
  setFeedback("", T().readyTitle, T().readyBody, []);
})();
