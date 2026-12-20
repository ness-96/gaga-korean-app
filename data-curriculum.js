// Gaga Korean v1.0 — Master Curriculum Architecture (NIKL Standard 1~6 + Foundation)
window.GAGA_CURRICULUM = {
  stages: [
    {
      id: "foundation",
      badge: { ru: "Этап 0 · База", uk: "Етап 0 · База", en: "Stage 0 · Foundation", ko: "기초 · 발음" },
      title: { ru: "Хангыль и AI-тренажёр произношения", uk: "Хангиль та AI-тренажер вимови", en: "Hangul & AI Pronunciation Coach", ko: "기초 한글 & AI 발음 코치" },
      desc: {
        ru: "8 гласных с анализом формант (F1/F2), дифтонги, согласные (ㄱ/ㄲ/ㅋ), патчим и правила ассимиляции.",
        uk: "8 голосних з аналізом формант (F1/F2), дифтонги, приголосні (ㄱ/ㄲ/ㅋ), патчим і правила асиміляції.",
        en: "8 vowels with F1/F2 formant coaching, diphthongs, 3-way consonants, batchim, and sound-change rules.",
        ko: "포먼트(F1/F2) 기반 단모음 8개 코치, 이중모음, 자음 3중 대립, 받침, 필수 음운 변동."
      },
      targetWords: 120,
      modules: [
        { id: "f1", titleKo: "0-1. 단모음 8개 (AI 포먼트 코치)", sub: { ru: "ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ · Анализ микрофоном", uk: "ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ · Аналіз мікрофоном", en: "8 Vowels · Live Formant Coach", ko: "ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ · 실시간 발음 분석" }, status: "external", url: "https://ness-96.github.io/gaga-korean/vowels/" },
        { id: "f2", titleKo: "0-2. 이중모음 11개", sub: { ru: "ㅑ ㅕ ㅛ ㅠ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ", uk: "ㅑ ㅕ ㅛ ㅠ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ", en: "11 Compound Vowels", ko: "입 모양 변화로 익히는 이중모음" }, status: "soon" },
        { id: "f3", titleKo: "0-3. 자음 3중 대립 (평음·경음·격음)", sub: { ru: "ㄱ/ㄲ/ㅋ · ㄷ/ㄸ/ㅌ · ㅂ/ㅃ/ㅍ · ㅈ/ㅉ/ㅊ", uk: "ㄱ/ㄲ/ㅋ · ㄷ/ㄸ/ㅌ · ㅂ/ㅃ/ㅍ · ㅈ/ㅉ/ㅊ", en: "Plain / Tense / Aspirated Consonants", ko: "슬라브어권 취약 자음 집중 훈련" }, status: "soon" },
        { id: "f4", titleKo: "0-4. 받침 7대표음", sub: { ru: "ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ + чтение слогов", uk: "ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ + читання складів", en: "7 Final Consonant Sounds", ko: "받침 미파음 발음과 글자 조합" }, status: "soon" },
        { id: "f5", titleKo: "0-5. 필수 음운 변동", sub: { ru: "Связывание, назализация, озвончение", uk: "Зв'язування, назалізація, асиміляція", en: "Liaison, Nasalization & Tensification", ko: "연음·비음화·경음화·격음화 핵심" }, status: "soon" }
      ]
    },
    {
      id: "beginner",
      badge: { ru: "Этап 1 · 1–2 уровень", uk: "Етап 1 · 1–2 рівень", en: "Stage 1 · Levels 1–2", ko: "초급 · 1~2급" },
      title: { ru: "Начальный уровень (Повседневная жизнь)", uk: "Початковий рівень (Повсякденне життя)", en: "Beginner (Daily Survival & Basics)", ko: "초급 1~2 (일상 생존 · 기본 소통)" },
      desc: {
        ru: "710 базовых слов по стандарту НИКЯ (NIKL 1–2): знакомство, еда, покупки, транспорт, здоровье и планы.",
        uk: "710 базових слів за стандартом NIKL 1–2: знайомство, їжа, покупки, транспорт, здоров'я та плани.",
        en: "710 NIKL-standard words across 24 original lessons: introductions, food, shopping, transit, and daily life.",
        ko: "국립국어원 1~2급 표준 어휘 710단어 · 24개 자체 단원(자기소개~일상·여행·취미)."
      },
      targetWords: 710,
      liveLessons: 2,
      totalLessons: 24
    },
    {
      id: "intermediate",
      badge: { ru: "Этап 2 · 3–4 уровень", uk: "Етап 2 · 3–4 рівень", en: "Stage 2 · Levels 3–4", ko: "중급 · 3~4급" },
      title: { ru: "Средний уровень (Общество и нюансы)", uk: "Середній рівень (Суспільство та нюанси)", en: "Intermediate (Social Life & Nuance)", ko: "중급 1~2 (사회생활 · 유의어 뉘앙스)" },
      desc: {
        ru: "820 слов (NIKL 3–4): работа, отношения, психология, экология, СМИ и сравнение похожих слов.",
        uk: "820 слів (NIKL 3–4): робота, стосунки, психологія, екологія, медіа та порівняння схожих слів.",
        en: "820 NIKL-standard words (Levels 3–4): career, relationships, media, environment, and synonym nuance.",
        ko: "국립국어원 3~4급 표준 어휘 820단어 · 직장·관계·사회·관용어 및 뉘앙스 비교."
      },
      targetWords: 820,
      liveLessons: 0,
      totalLessons: 24,
      roadmap: [
        "3급 1과. 한국 생활 적응기", "3급 2과. 대인관계와 소통", "3급 3과. 성격과 습관", "3급 4과. 건강 관리와 스트레스",
        "3급 5과. 소비 습관과 경제", "3급 6과. 주거 환경과 이웃", "4급 1과. 취업과 커리어", "4급 2과. 업무와 회의·협상",
        "4급 5과. 환경 문제와 기후", "4급 6과. 과학과 AI·기술"
      ]
    },
    {
      id: "advanced",
      badge: { ru: "Этап 3 · 5–6 уровень", uk: "Етап 3 · 5–6 рівень", en: "Stage 3 · Levels 5–6", ko: "고급 · 5~6급" },
      title: { ru: "Продвинутый уровень (Новости и академия)", uk: "Просунутий рівень (Новини та академія)", en: "Advanced (Current Affairs & Academic)", ko: "고급 1~2 (시사 · 학술 · 사자성어)" },
      desc: {
        ru: "780 слов (NIKL 5–6): экономика, право, философия, медиаграмотность, идиомы ханча и эссе.",
        uk: "780 слів (NIKL 5–6): економіка, право, філософія, медіаграмотність, ідіоми ханча та есе.",
        en: "780 NIKL-standard words (Levels 5–6): economy, law, philosophy, Hanja roots, idioms, and formal writing.",
        ko: "국립국어원 5~6급 표준 어휘 780단어 · 시사·경제·철학·한자어 어근 및 논설 표현."
      },
      targetWords: 780,
      liveLessons: 0,
      totalLessons: 20,
      roadmap: [
        "5급 1과. 사회 갈등과 합의", "5급 2과. 경제 지표와 산업", "5급 4과. 저출산·고령화 사회",
        "5급 6과. 언론과 정보 리터러시", "6급 1과. 국제 관계와 외교", "6급 3과. 철학과 가치관",
        "6급 7과. 첨단 기술과 노동의 미래", "6급 9과. 한자성어·고급 관용 표현"
      ]
    }
  ]
};
