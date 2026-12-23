// Gaga Korean v1.0 — Master Curriculum Architecture (NIKL Standard 1~6 + Foundation)
window.GAGA_CURRICULUM = {
  stages: [
    {
      id: "foundation",
      badge: { ru: "Этап 0 · База", uk: "Етап 0 · База", en: "Stage 0 · Foundation", ko: "0단계 · 기초" },
      title: { ru: "Базовый", uk: "Базовий", en: "Foundation", ko: "기초" },
      desc: {
        ru: "«Я только начинаю учить корейский!» Подойдёт тем, кто хочет с нуля научиться читать и писать на хангыле и поставить чистое произношение.",
        uk: "«Я лише починаю вчити корейську!» Підійде тим, хто хоче з нуля навчитися читати й писати хангилем та поставити чисту вимову.",
        en: "\"Korean is completely new to me!\" Ideal if you want to learn Hangul reading, writing, and core pronunciation from scratch.",
        ko: "“한국어가 처음이에요!” 한글 자음·모음 읽기와 쓰기, 기본 발음부터 차근차근 시작하고 싶은 분께 추천해요."
      },
      targetWords: 120,
      modules: [
        { id: "f1", titleKo: "0-1. 단모음 8개 (모음 발음 연습)", sub: { ru: "ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ · Анализ микрофоном", uk: "ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ · Аналіз мікрофоном", en: "8 Vowels · Live Vowel Practice", ko: "ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ · 실시간 발음 연습" }, status: "live", url: "vowels/index.html" },
        { id: "f2", titleKo: "0-2. 기본 자음 14개", sub: { ru: "ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ", uk: "ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ", en: "14 Basic Consonants", ko: "기본 자음과 글자 조합" }, status: "live" },
        { id: "f3", titleKo: "0-3. 쌍자음 & 이중모음", sub: { ru: "ㄲ ㄸ ㅃ ㅆ ㅉ · ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ", uk: "ㄲ ㄸ ㅃ ㅆ ㅉ · ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ", en: "Tense Consonants & Diphthongs", ko: "쌍자음 5개와 이중모음 9개" }, status: "live" },
        { id: "f4", titleKo: "0-4. 받침 (16) & 겹받침 (11)", sub: { ru: "ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ + двойной патчим", uk: "ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ + подвійний патчим", en: "Single & Double Final Consonants", ko: "받침 대표음과 겹받침 읽기" }, status: "live" },
        { id: "f5", titleKo: "0-5. 기초 음운 변동", sub: { ru: "Связывание, назализация, усиление, придыхание", uk: "Зв'язування, назалізація, підсилення, придих", en: "Liaison, Nasalization, Tensification & Aspiration", ko: "연음·비음화·경음화·격음화 핵심" }, status: "live" }
      ]
    },
    {
      id: "beginner",
      badge: { ru: "Этап 1 · Начальный", uk: "Етап 1 · Початковий", en: "Stage 1 · Beginner", ko: "1단계 · 초급" },
      title: { ru: "Начальный", uk: "Початковий", en: "Beginner", ko: "초급" },
      desc: {
        ru: "«Я уже умею читать хангыль!» Подойдёт тем, кто хочет уверенно общаться в повседневной жизни: знакомство, кафе, покупки и транспорт.",
        uk: "«Я вже вмію читати хангиль!» Підійде тим, хто хоче впевнено спілкуватися в повсякденному житті: знайомство, кафе, покупки й транспорт.",
        en: "\"I can read Hangul!\" Ideal if you want to handle everyday conversations like introductions, ordering food, shopping, and getting around.",
        ko: "“한글을 읽을 줄 알아요!” 자기소개, 식당 주문, 쇼핑, 길 찾기 등 일상에서 바로 쓰는 기본 회화를 익히고 싶은 분께 추천해요."
      },
      targetWords: 558,
      liveLessons: 24,
      totalLessons: 24
    },
    {
      id: "intermediate",
      badge: { ru: "Этап 2 · Средний", uk: "Етап 2 · Середній", en: "Stage 2 · Intermediate", ko: "2단계 · 중급" },
      title: { ru: "Средний", uk: "Середній", en: "Intermediate", ko: "중급" },
      desc: {
        ru: "«Я уже немного говорю по-корейски!» Подойдёт тем, кто хочет свободно обсуждать работу, отношения, эмоции и понимать тонкие нюансы.",
        uk: "«Я вже трохи розмовляю корейською!» Підійде тим, хто хоче вільно обговорювати роботу, стосунки, емоції та розуміти тонкі нюанси.",
        en: "\"I can already talk a little in Korean!\" Ideal if you want to discuss work, relationships, feelings, and subtle grammar nuances naturally.",
        ko: "“한국어로 이야기를 조금 할 줄 알아요!” 직장·인간관계·감정 표현과 비슷한 문법의 미묘한 차이를 자연스럽게 말하고 싶은 분께 추천해요."
      },
      targetWords: 531,
      liveLessons: 24,
      totalLessons: 24
    },
    {
      id: "advanced",
      badge: { ru: "Этап 3 · Продвинутый", uk: "Етап 3 · Просунутий", en: "Stage 3 · Advanced", ko: "3단계 · 고급" },
      title: { ru: "Продвинутый", uk: "Просунутий", en: "Advanced", ko: "고급" },
      desc: {
        ru: "«Я свободно общаюсь на повседневные темы!» Подойдёт тем, кто хочет понимать новости, экономику, идиомы и говорить на академическом уровне.",
        uk: "«Я вільно спілкуюся на повсякденні теми!» Підійде тим, хто хоче розуміти новини, економіку, ідіоми та говорити на академічному рівні.",
        en: "\"I'm comfortable with daily Korean!\" Ideal if you want to master news, society, economy, idioms, and formal discussions like a native.",
        ko: "“한국어로 일상 대화는 편하게 할 수 있어요!” 뉴스·시사·경제·한자성어와 논리적인 발표까지 깊이 있게 익히고 싶은 분께 추천해요."
      },
      targetWords: 440,
      liveLessons: 20,
      totalLessons: 20
    }
  ]
};
