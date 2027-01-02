(function () {
  "use strict";

  const STORE_KEY = "gaga_korean_app_v1";
  const FLAGS = {
    ru: `<svg class="flag-svg" viewBox="0 0 36 24"><rect width="36" height="24" rx="2" fill="#FFFFFF"/><rect y="8" width="36" height="8" fill="#0039A6"/><rect y="16" width="36" height="8" fill="#D52B1E"/><rect x="0.5" y="0.5" width="35" height="23" rx="1.8" fill="none" stroke="rgba(0,0,0,0.14)"/></svg>`,
    uk: `<svg class="flag-svg" viewBox="0 0 36 24"><rect width="36" height="12" fill="#0057B7"/><rect y="12" width="36" height="12" fill="#FFD700"/><rect x="0.5" y="0.5" width="35" height="23" rx="1.8" fill="none" stroke="rgba(0,0,0,0.12)"/></svg>`,
    en: `<svg class="flag-svg" viewBox="0 0 36 24"><rect width="36" height="24" fill="#FFFFFF"/><g fill="#B22234"><rect y="0" width="36" height="1.85"/><rect y="3.7" width="36" height="1.85"/><rect y="7.4" width="36" height="1.85"/><rect y="11.1" width="36" height="1.85"/><rect y="14.8" width="36" height="1.85"/><rect y="18.5" width="36" height="1.85"/><rect y="22.15" width="36" height="1.85"/></g><rect width="15.2" height="12.95" fill="#3C3B6E"/><g fill="#FFFFFF"><circle cx="2.5" cy="2.2" r="0.65"/><circle cx="5.5" cy="2.2" r="0.65"/><circle cx="8.5" cy="2.2" r="0.65"/><circle cx="11.5" cy="2.2" r="0.65"/><circle cx="4" cy="4.3" r="0.65"/><circle cx="7" cy="4.3" r="0.65"/><circle cx="10" cy="4.3" r="0.65"/><circle cx="13" cy="4.3" r="0.65"/><circle cx="2.5" cy="6.4" r="0.65"/><circle cx="5.5" cy="6.4" r="0.65"/><circle cx="8.5" cy="6.4" r="0.65"/><circle cx="11.5" cy="6.4" r="0.65"/><circle cx="4" cy="8.5" r="0.65"/><circle cx="7" cy="8.5" r="0.65"/><circle cx="10" cy="8.5" r="0.65"/><circle cx="13" cy="8.5" r="0.65"/><circle cx="2.5" cy="10.6" r="0.65"/><circle cx="5.5" cy="10.6" r="0.65"/><circle cx="8.5" cy="10.6" r="0.65"/><circle cx="11.5" cy="10.6" r="0.65"/></g><rect x="0.5" y="0.5" width="35" height="23" rx="1.8" fill="none" stroke="rgba(0,0,0,0.12)"/></svg>`,
    ko: `<svg class="flag-svg" viewBox="0 0 36 24"><rect width="36" height="24" fill="#FFFFFF"/><g transform="translate(18 12) rotate(33.7)"><circle cx="0" cy="0" r="5.4" fill="#CD2E3A"/><path d="M-5.4 0 A5.4 5.4 0 0 0 5.4 0 Z" fill="#0047A0"/><circle cx="-2.7" cy="0" r="2.7" fill="#CD2E3A"/><circle cx="2.7" cy="0" r="2.7" fill="#0047A0"/></g><g fill="#111111"><g transform="translate(8.4 6.2) rotate(-56.3)"><rect x="-3.4" y="-2.2" width="6.8" height="1.1"/><rect x="-3.4" y="-0.55" width="6.8" height="1.1"/><rect x="-3.4" y="1.1" width="6.8" height="1.1"/></g><g transform="translate(27.6 17.8) rotate(-56.3)"><rect x="-3.4" y="-2.2" width="3.0" height="1.1"/><rect x="0.4" y="-2.2" width="3.0" height="1.1"/><rect x="-3.4" y="-0.55" width="3.0" height="1.1"/><rect x="0.4" y="-0.55" width="3.0" height="1.1"/><rect x="-3.4" y="1.1" width="3.0" height="1.1"/><rect x="0.4" y="1.1" width="3.0" height="1.1"/></g><g transform="translate(27.6 6.2) rotate(56.3)"><rect x="-3.4" y="-2.2" width="3.0" height="1.1"/><rect x="0.4" y="-2.2" width="3.0" height="1.1"/><rect x="-3.4" y="-0.55" width="6.8" height="1.1"/><rect x="-3.4" y="1.1" width="3.0" height="1.1"/><rect x="0.4" y="1.1" width="3.0" height="1.1"/></g><g transform="translate(8.4 17.8) rotate(56.3)"><rect x="-3.4" y="-2.2" width="6.8" height="1.1"/><rect x="-3.4" y="-0.55" width="3.0" height="1.1"/><rect x="0.4" y="-0.55" width="3.0" height="1.1"/><rect x="-3.4" y="1.1" width="6.8" height="1.1"/></g></g><rect x="0.5" y="0.5" width="35" height="23" rx="1.8" fill="none" stroke="rgba(0,0,0,0.16)"/></svg>`
  };
  const UI = {
    ru: {
      navHome: "Главная", navCourses: "Курсы", navWeakness: "Слабые места", navMedia: "Чтение", navCulture: "Культура", navReview: "Повтор",
      heroEyebrow: "GAGA KOREAN · v1.0", heroTitle: "Корейский шаг за шагом", heroDesc: "От фонетики с AI до мифов, культуры и 6-го уровня по стандарту NIKL.",
      dailyGoal: "Цель на сегодня", wordsDone: "слов", stagesTitle: "4 этапа обучения", immersionTitle: "Чтение и культура",
      open: "Открыть →", soon: "Скоро", grammar: "Грамматика урока", dialogueTab: "Диалог", wordsTab: "Словарь", grammarTab: "Грамматика", fcTab: "Карточки", practiceTab: "Практика (5)", readingTab: "Чтение",
      gStudyTab: "Конспект", gPracticeTab: "Тренажёр", gStartBtn: "Начать практику →", gFormLbl: "Форма и присоединение",
      gModeCloze: "1. Пропуск", gModeConj: "2. Спряжение", gModeError: "3. Найди ошибку", gModeDial: "4. Мини-диалог", gModeProduce: "5. Сборка·Письмо",
      gClozeHint: "Выберите правильную форму грамматики для пропуска:",
      gConjHint: "Соедините основу с грамматикой по правилам патчима и гармонии гласных:",
      gErrorHint: "В этом предложении есть грамматическая ошибка. Выберите верный вариант:",
      gDialHint: "Послушайте реплику A и выберите естественный ответ B:",
      gBadLbl: "Неестественная фраза", gFixLbl: "Выберите исправление",
      gQuizHint: "Прочитайте или послушайте пример и выберите подходящую грамматику:",
      gBuildHint: "Соберите корейское предложение, используя указанную грамматику:",
      gWriteHint: "Составьте своё предложение с каждой грамматикой урока (сохраняется автоматически):",
      gDoneTitle: "Практика грамматики завершена! ", gScore: "Результат", gRetry: "Пройти ещё раз",
      resumeTitle: "Продолжить обучение", resumeBtn: "Продолжить →",
      ltTitle: "1-минутный тест уровня", ltSub: "Узнайте, с какого уровня лучше начать", ltBtn: "Пройти →",
      hideMeaning: "Скрыть перевод", showMeaning: "Показать перевод", autoPlayVocab: "▶ Слушать всё", stopAuto: "■ Стоп",
      searchPh: "Поиск среди 1 529 слов и 272 грамматик...", searchEmpty: "Введите слово или грамматику (KR / RU / UK / EN)", searchNoHit: "Ничего не найдено",
      compareTitle: "Не путайте", readingHlHint: "Оранжевым выделены слова этого урока.",
      wTitle: "Корейский — от первой буквы до свободной речи",
      wSub: "Авторский курс NIKL 1–6 · Тренировка произношения · Визуальная грамматика · Мифы и культура",
      wPill1: "Хангыль и произношение", wPill2: "1 529 слов · 272 грамматики", wPill3: "Мифы · Сказки · Культура",
      wStart: "Начать обучение →", wTest: "Определить мой уровень (1 мин)", wResume: "Продолжить с прошлого урока",
      pmMatch: "Пары", pmCloze: "Пропуск", pmScramble: "Порядок слов", pmDict: "Диктант", pmWrite: "Свои фразы",
      check: "Проверить", next: "Далее →", reset: "Сбросить", hint: "Подсказка",
      matchHint: "Соедините корейские слова с переводом.", matchDone: "Отлично! Все пары найдены!",
      clozeHint: "Выберите слово, подходящее по смыслу в примере.", scrambleHint: "Соберите корейское предложение в правильном порядке.",
      dictHint: "Послушайте слово и введите его на хангыле.", dictPh: "Введите слово на корейском...",
      writeHint: "Напишите своё предложение с каждым словом (сохраняется автоматически).", writePh: "Ваше предложение на корейском...", refEx: "Пример", savedNote: "Сохранено",
      wrongSrs: "Неверно — добавлено в SRS для повторения!", correctMsg: "Верно! ",
      hgCardsTab: "Буквы", hgTraceTab: "Пропись", hgBuilderTab: "Сборка слогов", hgQuizTab: "Тест на слух", hgBuilderTitle: "Интерактивный конструктор слогов",
      hgMissionTitle: "Миссия: услышьте и соберите слог", hgMissionPlay: "Слушать цель", hgMissionHint: "Соберите услышанный слог кнопками выше и нажмите «Проверить».",
      hgAnimBtn: "▶ Порядок штрихов", hgClearBtn: "Очистить", hgGuideBtn: "Подсказка",
      hgCons: "Согласная (초성)", hgVow: "Гласная (중성)", hgFin: "Одиночный патчим (단일 받침)", hgFinDouble: "Двойной патчим (겹받침)", hgAiBtn: "Тренировка гласных →",
      hgQuizPrompt: "Послушайте звук и выберите правильную букву/слог:",
      playAll: "▶ Слушать синхронно", stop: "■ Стоп", toggleTr: "Перевод", clickHint: "Нажмите на любое слово для перевода или на строку для прослушивания.",
      saveSrs: "+ В повтор", savedSrs: "В повторе", quizTitle: "Проверка понимания",
      srsEmpty: "Нет слов для повторения! Сохраняйте слова из уроков или чтения.", srsTitle: "Умное повторение (SRS)",
      again: "Снова", good: "Хорошо", easy: "Легко", flipHint: "Нажмите на карточку, чтобы перевернуть",
      allMedia: "Все", readerOnly: "Книги и мифы", podOnly: "Подкасты", cultureTitle: "Культура Кореи", keywords: "Ключевые слова",
      wkTitle: "Изучение слабых мест по языку", wkSub: "31 урок для русскоязычных (Начальный · Средний · Продвинутый)",
      wkBadge: "ПО ЯЗЫКУ", wkAllTiers: "Все уровни", wkBeg: "Начальный", wkInt: "Средний", wkAdv: "Продвинутый",
      wkAllTracks: "Все темы", wkTrPhon: "Фонетика", wkTrGram: "Грамматика", wkTrVocab: "Лексика·Кальки", wkTrPrag: "Прагматика",
      wkDone: "Пройдено", wkStep1: "1. Попробуйте сначала сами!", wkStep2: "2. Почему это путают?",
      wkStep3: "3. Сравните на слух (нажмите для прослушивания)", wkStep4: "4. Проверка на практике",
      wkNextUnit: "Следующий модуль →", wkOpenVowel: "Открыть тренажёр гласных →", wkOpenCons: "Открыть тренажёр согласных →", wkUnitDone: "Модуль пройден!"
    },
    uk: {
      navHome: "Головна", navCourses: "Курси", navWeakness: "За мовою", navMedia: "Читання", navCulture: "Культура", navReview: "Повтор",
      heroEyebrow: "GAGA KOREAN · v1.0", heroTitle: "Корейська крок за кроком", heroDesc: "Від фонетики з AI до міфів, культури та 6-го рівня за стандартом NIKL.",
      dailyGoal: "Ціль на сьогодні", wordsDone: "слів", stagesTitle: "4 етапи навчання", immersionTitle: "Читання та культура",
      open: "Відкрити →", soon: "Скоро", grammar: "Граматика уроку", dialogueTab: "Діалог", wordsTab: "Словник", grammarTab: "Граматика", fcTab: "Картки", practiceTab: "Практика (5)", readingTab: "Читання",
      gStudyTab: "Конспект", gPracticeTab: "Тренажер", gStartBtn: "Почати практику →", gFormLbl: "Форма та приєднання",
      gModeCloze: "1. Пропуск", gModeConj: "2. Відмінювання", gModeError: "3. Знайди помилку", gModeDial: "4. Міні-діалог", gModeProduce: "5. Збірка·Письмо",
      gClozeHint: "Оберіть правильну форму граматики для пропуску:",
      gConjHint: "Поєднайте основу з граматикою за правилами патчиму та гармонії голосних:",
      gErrorHint: "У цьому реченні є граматична помилка. Оберіть правильний варіант:",
      gDialHint: "Послухайте репліку A і оберіть природну відповідь B:",
      gBadLbl: "Неприродна фраза", gFixLbl: "Оберіть виправлення",
      gQuizHint: "Прочитайте або послухайте приклад і оберіть відповідну граматику:",
      gBuildHint: "Зберіть корейське речення, використовуючи вказану граматику:",
      gWriteHint: "Складіть власне речення з кожною граматикою уроку (зберігається автоматично):",
      gDoneTitle: "Практику граматики завершено! ", gScore: "Результат", gRetry: "Пройти ще раз",
      resumeTitle: "Продовжити навчання", resumeBtn: "Продовжити →",
      ltTitle: "1-хвилинний тест рівня", ltSub: "Дізнайтеся, з якого рівня краще почати", ltBtn: "Пройти →",
      hideMeaning: "Сховати переклад", showMeaning: "Показати переклад", autoPlayVocab: "▶ Слухати все", stopAuto: "■ Стоп",
      searchPh: "Пошук серед 1 529 слів і 272 граматик...", searchEmpty: "Введіть слово або граматику (KR / RU / UK / EN)", searchNoHit: "Нічого не знайдено",
      compareTitle: "Не плутайте", readingHlHint: "Помаранчевим виділено слова цього уроку.",
      wTitle: "Корейська — від першої літери до вільної розмови",
      wSub: "Авторський курс NIKL 1–6 · Тренування вимови · Візуальна граматика · Міфи та культура",
      wPill1: "Хангиль і вимова", wPill2: "1 529 слів · 272 граматики", wPill3: "Міфи · Казки · Культура",
      wStart: "Почати навчання →", wTest: "Визначити мій рівень (1 хв)", wResume: "Продовжити з минулого уроку",
      pmMatch: "Пари", pmCloze: "Пропуск", pmScramble: "Порядок слів", pmDict: "Диктант", pmWrite: "Свої фрази",
      check: "Перевірити", next: "Далі →", reset: "Скинути", hint: "Підказка",
      matchHint: "З'єднайте корейські слова з перекладом.", matchDone: "Чудово! Усі пари знайдено!",
      clozeHint: "Оберіть слово, яке підходить за змістом у прикладі.", scrambleHint: "Зберіть корейське речення у правильному порядку.",
      dictHint: "Послухайте слово та введіть його хангилем.", dictPh: "Введіть слово корейською...",
      writeHint: "Напишіть власне речення з кожним словом (зберігається автоматично).", writePh: "Ваше речення корейською...", refEx: "Приклад", savedNote: "Збережено",
      wrongSrs: "Невірно — додано до SRS для повторення!", correctMsg: "Вірно! ",
      hgCardsTab: "Літери", hgTraceTab: "Пропис", hgBuilderTab: "Складання", hgQuizTab: "Тест на слух", hgBuilderTitle: "Інтерактивний конструктор складів",
      hgMissionTitle: "Місія: почуйте та складіть склад", hgMissionPlay: "Слухати ціль", hgMissionHint: "Складіть почутий склад кнопками вище та натисніть «Перевірити».",
      hgAnimBtn: "▶ Порядок штрихів", hgClearBtn: "Очистити", hgGuideBtn: "Підказка",
      hgCons: "Приголосний (초성)", hgVow: "Голосний (중성)", hgFin: "Одиночний патчим (단일 받침)", hgFinDouble: "Подвійний патчим (겹받침)", hgAiBtn: "Тренування голосних →",
      hgQuizPrompt: "Послухайте звук і оберіть правильну літеру/склад:",
      playAll: "▶ Слухати синхронно", stop: "■ Стоп", toggleTr: "Переклад", clickHint: "Натисніть на будь-яке слово для перекладу або на рядок для прослуховування.",
      saveSrs: "+ У повтор", savedSrs: "У повторі", quizTitle: "Перевірка розуміння",
      srsEmpty: "Немає слів для повторення! Зберігайте слова з уроків або читання.", srsTitle: "Розумне повторення (SRS)",
      again: "Знову", good: "Добре", easy: "Легко", flipHint: "Натисніть на картку, щоб перевернути",
      allMedia: "Усі", readerOnly: "Книги та міфи", podOnly: "Подкасти", cultureTitle: "Культура Кореї", keywords: "Ключові слова",
      wkTitle: "Вивчення слабких місць за мовою", wkSub: "31 урок для російськомовних (Початковий · Середній · Просунутий)",
      wkBadge: "ЗА МОВОЮ", wkAllTiers: "Усі рівні", wkBeg: "Початковий", wkInt: "Середній", wkAdv: "Просунутий",
      wkAllTracks: "Усі теми", wkTrPhon: "Фонетика", wkTrGram: "Граматика", wkTrVocab: "Лексика·Кальки", wkTrPrag: "Прагматика",
      wkDone: "Пройдено", wkStep1: "1. Спробуйте спочатку самі!", wkStep2: "2. Чому це плутають?",
      wkStep3: "3. Порівняйте на слух (натисніть, щоб послухати)", wkStep4: "4. Перевірка на практиці",
      wkNextUnit: "Наступний модуль →", wkOpenVowel: "Відкрити тренажер голосних →", wkOpenCons: "Відкрити тренажер приголосних →", wkUnitDone: "Модуль пройдено!"
    },
    en: {
      navHome: "Home", navCourses: "Courses", navWeakness: "By Language", navMedia: "Reading", navCulture: "Culture", navReview: "Review",
      heroEyebrow: "GAGA KOREAN · v1.0", heroTitle: "Master Korean, Step by Step", heroDesc: "From AI pronunciation coaching to Korean myths, culture, and NIKL Levels 1–6.",
      dailyGoal: "Today's Goal", wordsDone: "words", stagesTitle: "4 Learning Stages", immersionTitle: "Reading & Culture",
      open: "Open →", soon: "Coming Soon", grammar: "Lesson Grammar", dialogueTab: "Dialogue", wordsTab: "Vocabulary", grammarTab: "Grammar", fcTab: "Flashcards", practiceTab: "Practice (5)", readingTab: "Reading",
      gStudyTab: "Grammar Notes", gPracticeTab: "Grammar Practice", gStartBtn: "Start Practice →", gFormLbl: "Form & Conjugation",
      gModeCloze: "1. Cloze Fill", gModeConj: "2. Conjugation", gModeError: "3. Fix Error", gModeDial: "4. Mini-Dialogue", gModeProduce: "5. Build & Write",
      gClozeHint: "Choose the right conjugated grammar form for the blank:",
      gConjHint: "Combine the stem and grammar pattern (watch batchim & vowel harmony):",
      gErrorHint: "Spot the grammar mistake in this sentence and pick the correct version:",
      gDialHint: "Listen to Speaker A and choose the most natural reply for Speaker B:",
      gBadLbl: "Awkward Sentence", gFixLbl: "Pick the Correction",
      gQuizHint: "Read or listen to the sentence and choose the matching grammar pattern:",
      gBuildHint: "Assemble the Korean sentence using the target grammar pattern:",
      gWriteHint: "Write your own Korean sentence for each grammar pattern (auto-saved):",
      gDoneTitle: "Grammar Practice Complete! ", gScore: "Score", gRetry: "Try Again",
      resumeTitle: "Continue Learning", resumeBtn: "Resume →",
      ltTitle: "1-Min Level Test", ltSub: "Find your ideal starting level in 10 quick questions", ltBtn: "Start →",
      hideMeaning: "Hide Meanings", showMeaning: "Show Meanings", autoPlayVocab: "▶ Auto-Play All", stopAuto: "■ Stop",
      searchPh: "Search 1,529 words & 272 grammar patterns...", searchEmpty: "Type any word or grammar (KR / EN / RU / UK)", searchNoHit: "No matches found",
      compareTitle: "Compare & Don't Confuse", readingHlHint: "Highlighted words are from this lesson's vocabulary.",
      wTitle: "Korean — from your first letter to fluent conversation",
      wSub: "Original NIKL Levels 1–6 · Live Vowel Practice · Visual Grammar · Myths & Culture",
      wPill1: "Hangul & Pronunciation", wPill2: "1,529 Words · 272 Grammar", wPill3: "Myths · Folktales · Culture",
      wStart: "Get Started →", wTest: "Find My Level (1-Min Test)", wResume: "Continue where you left off",
      pmMatch: "Speed Match", pmCloze: "Fill Blank", pmScramble: "Sentence Order", pmDict: "Dictation", pmWrite: "Writing",
      check: "Check", next: "Next →", reset: "Reset", hint: "Hint",
      matchHint: "Match each Korean word with its meaning.", matchDone: "Great job! All pairs matched!",
      clozeHint: "Choose the word that fits the example sentence.", scrambleHint: "Tap the Korean chunks in the right order.",
      dictHint: "Listen to the word and type it in Hangul.", dictPh: "Type the Korean word...",
      writeHint: "Write your own sentence with each word (auto-saved).", writePh: "Write your Korean sentence...", refEx: "Reference", savedNote: "Saved",
      wrongSrs: "Missed — added to your SRS review queue!", correctMsg: "Correct! ",
      hgCardsTab: "Letters", hgTraceTab: "Trace & Write", hgBuilderTab: "Build Syllables", hgQuizTab: "Sound Quiz", hgBuilderTitle: "Interactive Syllable Builder",
      hgMissionTitle: "Mission: Listen & Assemble", hgMissionPlay: "Play Target", hgMissionHint: "Build the syllable you hear using the keys above, then click Check.",
      hgAnimBtn: "▶ Animate Strokes", hgClearBtn: "Clear", hgGuideBtn: "Guide",
      hgCons: "Consonant (초성)", hgVow: "Vowel (중성)", hgFin: "Single Batchim (단일 받침)", hgFinDouble: "Double Batchim (겹받침)", hgAiBtn: "Open Vowel Practice →",
      hgQuizPrompt: "Listen and pick the matching Hangul character:",
      playAll: "▶ Play Sync Audio", stop: "■ Stop", toggleTr: "Translation", clickHint: "Tap any word for instant meaning, or tap a line to listen.",
      saveSrs: "+ Save to SRS", savedSrs: "Saved", quizTitle: "Comprehension Check",
      srsEmpty: "No words due for review! Save words from lessons or stories.", srsTitle: "Smart Review (SRS)",
      again: "Again", good: "Good", easy: "Easy", flipHint: "Tap card to flip",
      allMedia: "All", readerOnly: "Myths & Tales", podOnly: "Podcasts", cultureTitle: "Korean Culture", keywords: "Key Expressions",
      wkTitle: "Language-Specific Weakness Study", wkSub: "31 targeted units for Russian speakers (Beginner · Intermediate · Advanced)",
      wkBadge: "BY LANGUAGE", wkAllTiers: "All Levels", wkBeg: "Beginner", wkInt: "Intermediate", wkAdv: "Advanced",
      wkAllTracks: "All Areas", wkTrPhon: "Phonology", wkTrGram: "Grammar", wkTrVocab: "Vocab & Calques", wkTrPrag: "Pragmatics",
      wkDone: "Completed", wkStep1: "1. Try It Yourself First!", wkStep2: "2. Why Is This Confusing?",
      wkStep3: "3. Listen & Compare (tap any row)", wkStep4: "4. Quick Practice Quiz",
      wkNextUnit: "Next Clinic Unit →", wkOpenVowel: "Open Vowel Practice Lab →", wkOpenCons: "Open Consonant Practice Lab →", wkUnitDone: "Clinic Unit Completed!"
    },
    ko: {
      navHome: "홈", navCourses: "커리큘럼", navWeakness: "언어별 약점", navMedia: "읽기", navCulture: "문화", navReview: "SRS 복습",
      heroEyebrow: "GAGA KOREAN · v1.0", heroTitle: "기초 발음부터 고급·문화까지", heroDesc: "국립국어원 1~6급 표준 자체 커리큘럼 + 신화·민담·문화 읽기 올인원.",
      dailyGoal: "오늘의 학습 목표", wordsDone: "단어", stagesTitle: "4단계 정규 커리큘럼", immersionTitle: "읽기 · 한국 문화",
      open: "학습하기 →", soon: "준비 중", grammar: "단원 핵심 문법", dialogueTab: "대화", wordsTab: "단어장", grammarTab: "문법", fcTab: "플래시카드", practiceTab: "연습 5종", readingTab: "읽기 과제",
      gStudyTab: "문법 노트", gPracticeTab: "문법 연습", gStartBtn: "문법 연습 시작 →", gFormLbl: "접속 · 활용 규칙",
      gModeCloze: "1. 문맥 빈칸", gModeConj: "2. 활용 변형", gModeError: "3. 오류 고치기", gModeDial: "4. 2턴 대화", gModeProduce: "5. 조립·쓰기",
      gClozeHint: "문맥에 맞게 빈칸에 들어갈 정확한 문법 활용형을 고르세요:",
      gConjHint: "어간과 문법을 받침·모음조화·불규칙 규칙에 맞게 결합해 보세요:",
      gErrorHint: "외국인 학습자가 자주 틀리는 어색한 문장입니다. 바르게 고친 문장을 고르세요:",
      gDialHint: "A의 말을 듣고, 단원 문법을 사용한 가장 자연스러운 B의 대답을 고르세요:",
      gBadLbl: "어색한 문장", gFixLbl: "바르게 고친 문장 선택",
      gQuizHint: "예문을 읽거나 듣고, 어떤 문법이 쓰였는지 골라 보세요:",
      gBuildHint: "제시된 문법을 활용해 한국어 문장을 올바른 순서로 조립해 보세요:",
      gWriteHint: "각 문법을 사용해 나만의 한국어 문장을 직접 써 보세요 (자동 저장):",
      gDoneTitle: "문법 연습 완료! ", gScore: "정답률", gRetry: "다시 풀기",
      resumeTitle: "이어서 학습하기", resumeBtn: "계속하기 →",
      ltTitle: "1분 레벨 테스트", ltSub: "10문항으로 나에게 딱 맞는 시작 급수 찾기", ltBtn: "테스트 →",
      hideMeaning: "뜻 가리기", showMeaning: "뜻 보기", autoPlayVocab: "▶ 전체 연속 듣기", stopAuto: "■ 정지",
      searchPh: "1,529단어 · 272문법 통합 검색...", searchEmpty: "한국어·러시아어·우크라이나어·영어로 검색해 보세요", searchNoHit: "검색 결과가 없습니다",
      compareTitle: "헷갈리는 문법 비교", readingHlHint: "주황색 밑줄은 이번 단원에서 배운 핵심 단어입니다.",
      wTitle: "한국어, 첫 글자부터 자연스러운 대화까지",
      wSub: "국립국어원 1~6급 자체 커리큘럼 · 모음 발음 연습 · 그림 문법 · 신화·민담 & 한국 문화",
      wPill1: "한글 · 발음 연습", wPill2: "1,529단어 · 272문법", wPill3: "신화 · 민담 · 한국 문화",
      wStart: "지금 바로 시작하기 →", wTest: "내 수준 찾기 (1분 레벨 테스트)", wResume: "이전 학습 이어서 하기",
      pmMatch: "스피드 매칭", pmCloze: "예문 빈칸", pmScramble: "문장 배열", pmDict: "받아쓰기", pmWrite: "한 줄 쓰기",
      check: "정답 확인", next: "다음 →", reset: "다시", hint: "힌트",
      matchHint: "왼쪽 한국어 단어와 오른쪽 뜻을 빠르게 연결하세요.", matchDone: "완료! 모든 짝을 맞혔어요!",
      clozeHint: "예문 빈칸에 문맥상 가장 알맞은 단어를 고르세요.", scrambleHint: "섞인 어절을 순서대로 눌러 한국어 문장을 완성하세요.",
      dictHint: "발음을 듣고 한글로 정확하게 받아 써 보세요.", dictPh: "한국어 단어를 입력하세요...",
      writeHint: "배운 단어를 사용해 직접 나만의 문장을 써 보세요. (자동 저장)", writePh: "한국어 문장을 작성해 보세요...", refEx: "참고 예문", savedNote: "저장됨",
      wrongSrs: "오답 — SRS 복습함에 자동 추가되었어요!", correctMsg: "정답이에요! ",
      hgCardsTab: "글자 익히기", hgTraceTab: "따라 쓰기", hgBuilderTab: "글자 조합", hgQuizTab: "듣기 퀴즈", hgBuilderTitle: "단계별 한글 글자 조합기",
      hgMissionTitle: "미션: 소리 듣고 글자 조립하기", hgMissionPlay: "목표 소리 듣기", hgMissionHint: "소리를 듣고 위 자판으로 글자를 만든 뒤 '정답 확인'을 누르세요.",
      hgAnimBtn: "▶ 획순 보기", hgClearBtn: "지우기", hgGuideBtn: "가이드",
      hgCons: "초성 (자음)", hgVow: "중성 (모음)", hgFin: "종성 · 단일 받침", hgFinDouble: "종성 · 겹받침", hgAiBtn: "모음 발음 연습 열기 →",
      hgQuizPrompt: "소리를 듣고 알맞은 한글 글자를 고르세요:",
      playAll: "▶ 싱크 재생", stop: "■ 정지", toggleTr: "번역 보기", clickHint: "본문 속 단어를 클릭하면 뜻이 뜨고, 문장을 누르면 해당 구간을 들을 수 있어요.",
      saveSrs: "+ 복습함 저장", savedSrs: "저장됨", quizTitle: "내용 이해 퀴즈",
      srsEmpty: "복습할 단어가 없습니다! 단어장이나 책읽기에서 단어를 저장해 보세요.", srsTitle: "망각곡선 복습 (SRS)",
      again: "다시", good: "보통", easy: "쉬움", flipHint: "카드를 눌러 뜻 확인하기",
      allMedia: "전체", readerOnly: "신화·민담", podOnly: "팟캐스트", cultureTitle: "한국 문화 허브", keywords: "핵심 표현",
      wkTitle: "언어별 약점 공부", wkSub: "러시아어권 학습자 맞춤 31단원 (초급 · 중급 · 고급)",
      wkBadge: "언어별 약점 공부", wkAllTiers: "전체 급수", wkBeg: "초급", wkInt: "중급", wkAdv: "고급",
      wkAllTracks: "전체 영역", wkTrPhon: "발음·음운", wkTrGram: "문법·통사", wkTrVocab: "어휘·직역", wkTrPrag: "화용·대화",
      wkDone: "완료", wkStep1: "1. 먼저 직접 느껴보기!", wkStep2: "2. 왜 헷갈릴까요?",
      wkStep3: "3. 소리·표현 비교하기 (눌러서 듣기)", wkStep4: "4. 실전 확인 퀴즈",
      wkNextUnit: "다음 단원 →", wkOpenVowel: "모음 발음 연습실 열기 →", wkOpenCons: "자음 발음 연습실 열기 →", wkUnitDone: "단원 완료!"
    }
  };

  // Minimal geometric custom SVG icons (100% original, zero emoji copyright risk)
  const CUSTOM_SVG = {
    person: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M8 7h8M8 11h6"/></svg>`,
    work: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg>`,
    cup: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z"/><path d="M17 10h2a2 2 0 0 1 0 4h-2"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-7-4.5-9-8.5A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9 5.5C19 15.5 12 20 12 20z"/></svg>`
  };

  function loadStore() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); } catch (_) { return {}; }
  }
  const saved = loadStore();
  const todayStr = new Date().toISOString().slice(0, 10);

  const state = {
    showWelcome: window.location.hash !== "#foundation" && window.location.hash !== "#home",
    lang: saved.lang || "ru",
    theme: saved.theme || "light",
    rate: saved.rate || 1.0,
    nav: window.location.hash === "#foundation" ? "courses" : "home", // home | courses | media | culture | review
    subView: window.location.hash === "#foundation" ? { type: "stage", id: "foundation" } : null, // null | { type: 'stage', id } | { type: 'lesson', id } | { type: 'mediaItem', id } | { type: 'cultureItem', id }
    activeStageId: "beginner",
    subLevel: { beginner: 1, intermediate: 1, advanced: 1 },
    lessonTab: "dialogue",
    grammarView: "study", // legacy
    grammarMode: "cloze",
    grammarLessonId: null,
    grammarSelIdx: 0,
    grammarDone: {},
    gIdx: 0,
    gState: {},
    mediaFilter: "all",
    showTrans: false,
    playingMediaId: null,
    activeLineIdx: -1,
    mediaPage: 0,
    streak: saved.streak || 1,
    todayCount: saved.lastDate === todayStr ? (saved.todayCount || 0) : 0,
    mastered: new Set(saved.mastered || []),
    srs: saved.srs || {}, // { wordKey: { word, ru, uk, en, ko, ex, due, box } }
    writing: saved.writing || {},
    lastLesson: saved.lastLesson || null, // { id, level, titleKo, tab }
    lastRead: saved.lastRead || null, // { kind: "book"|"culture", id, titleKo, level, art, pageIdx }
    onboarded: Boolean(saved.onboarded),
    dailyGoal: saved.dailyGoal || 10,
    userStartStage: saved.userStartStage || "foundation",
    mistakes: Array.isArray(saved.mistakes) ? saved.mistakes : [], // [{ id, source, prompt, opts, ans, speak }]
    reviewTab: "srs", // srs | mistakes
    mistakePicked: null,
    obStep: 0,
    obWantTest: false,
    readerSplit: saved.readerSplit !== undefined ? Boolean(saved.readerSplit) : true, // Beelinguapp split-view default ON for non-KO
    shadowLoop: false,
    lessonProgress: saved.lessonProgress || {}, // { [lessonId]: { words, grammar, practice, reading } }
    fontScale: saved.fontScale || 1,
    hideMeaning: false,
    autoVocabRunning: false,
    autoVocabIdx: -1,
    ltIdx: 0,
    ltScore: 0,
    ltAnswers: [],
    ltReviewOpen: false,
    practiceMode: "match", // match | cloze | scramble | dict | write
    hgTab: "cards", // cards | trace | builder | quiz
    hgPartIdx: 0,
    hgTraceChar: null,
    hgShowGuide: true,
    hgBuilder: { cho: 0, jung: 0, jong: 0 },
    hgTraceSyl: { cho: 0, jung: 0, jong: 21 }, // default: 강 (ㄱ + ㅏ + ㅇ)
    hgMissionIdx: 0,
    hgMissionStatus: null,
    pIdx: 0,
    pState: {},
    fcIdx: 0,
    fcFlipped: false,
    weaknessL1: "ru",
    weaknessTier: "all",
    weaknessTrack: "all",
    weaknessDone: saved.weaknessDone || {},
    wkQuizState: {},
    wkStep: 0,
    wkDetailOpen: false,
    wkQIdx: 0,
    wkDiagPlace: "bilabial", // velar | alveolar | bilabial | palatal
    wkDiagType: "lax", // lax | tense | asp
    wkDiagPhase: 0, // 0=shut/block, 1=release
    hgVowelDiag: "ㅏ", // ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ
    mediaViewMode: "grid", // grid | carousel
    dlgRoleMask: "none", // none | A | B
    culQuizMode: false,
    culQuizAns: {},
    culTextPeek: false
  };

  function saveStore() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        lang: state.lang,
        theme: state.theme,
        rate: state.rate,
        streak: state.streak,
        lastDate: todayStr,
        todayCount: state.todayCount,
        mastered: Array.from(state.mastered),
        srs: state.srs,
        writing: state.writing,
        lastLesson: state.lastLesson,
        lastRead: state.lastRead,
        onboarded: state.onboarded,
        dailyGoal: state.dailyGoal,
        userStartStage: state.userStartStage,
        mistakes: state.mistakes,
        readerSplit: state.readerSplit,
        lessonProgress: state.lessonProgress,
        fontScale: state.fontScale,
        weaknessDone: state.weaknessDone
      }));
    } catch (_) {}
  }

  function t() { return UI[state.lang] || UI.ru; }
  function L(obj) { return obj ? (obj[state.lang] || obj.ru || obj.ko || "") : ""; }
  function locListen() {
    return { ru: "Слушать", uk: "Слухати", en: "Listen", ko: "듣기" }[state.lang] || "듣기";
  }
  function locPrev() {
    return { ru: "← Назад", uk: "← Назад", en: "← Prev", ko: "← 이전" }[state.lang] || "← 이전";
  }
  function fmtWordCnt(n) {
    const num = Number(n) || 0;
    if (state.lang === "ko") return `${num}단어`;
    if (state.lang === "en") return `${num} ${num === 1 ? "word" : "words"}`;
    const mod10 = num % 10, mod100 = num % 100;
    if (state.lang === "ru") {
      if (mod10 === 1 && mod100 !== 11) return `${num} слово`;
      if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${num} слова`;
      return `${num} слов`;
    }
    if (state.lang === "uk") {
      if (mod10 === 1 && mod100 !== 11) return `${num} слово`;
      if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${num} слова`;
      return `${num} слів`;
    }
    return `${num}`;
  }
  function locLevel(lv) {
    const map = {
      "기초": { ru: "Базовый", uk: "Базовий", en: "Foundation", ko: "기초" },
      "초급": { ru: "Начальный", uk: "Початковий", en: "Beginner", ko: "초급" },
      "중급": { ru: "Средний", uk: "Середній", en: "Intermediate", ko: "중급" },
      "고급": { ru: "Продвинутый", uk: "Просунутий", en: "Advanced", ko: "고급" },
      "초급 1": { ru: "Начальный 1", uk: "Початковий 1", en: "Beginner 1", ko: "초급 1" },
      "초급 2": { ru: "Начальный 2", uk: "Початковий 2", en: "Beginner 2", ko: "초급 2" },
      "중급 1": { ru: "Средний 1", uk: "Середній 1", en: "Intermediate 1", ko: "중급 1" },
      "중급 2": { ru: "Средний 2", uk: "Середній 2", en: "Intermediate 2", ko: "중급 2" },
      "고급 1": { ru: "Продвинутый 1", uk: "Просунутий 1", en: "Advanced 1", ko: "고급 1" },
      "고급 2": { ru: "Продвинутый 2", uk: "Просунутий 2", en: "Advanced 2", ko: "고급 2" }
    };
    return map[lv] ? L(map[lv]) : (lv || "");
  }
  function locPos(pos) {
    if (!pos || state.lang === "ko") return pos || "";
    const map = {
      "명사": { ru: "сущ.", uk: "ім.", en: "noun" },
      "동사": { ru: "глаг.", uk: "дієсл.", en: "verb" },
      "형용사": { ru: "прил.", uk: "прикм.", en: "adj." },
      "부사": { ru: "нареч.", uk: "присл.", en: "adv." },
      "대명사": { ru: "мест.", uk: "займ.", en: "pron." },
      "조사": { ru: "частица", uk: "частка", en: "particle" },
      "표현": { ru: "выражение", uk: "вираз", en: "phrase" },
      "관형사": { ru: "опред.", uk: "означ.", en: "det." },
      "수사": { ru: "числ.", uk: "числ.", en: "num." },
      "감탄사": { ru: "межд.", uk: "вигук", en: "interj." },
      "접속사": { ru: "союз", uk: "сполучн.", en: "conj." }
    };
    return map[pos] ? (map[pos][state.lang] || map[pos].en) : pos;
  }
  function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  const SUB_LEVEL_META = {
    beginner: {
      1: {
        label: { ru: "Начальный 1 (ур. 1)", uk: "Початковий 1 (рів. 1)", en: "Beginner 1 (Lv. 1)", ko: "초급 1 (1급)" },
        desc: { ru: "Знакомство, семья, время, кафе, покупки, транспорт и хобби.", uk: "Знайомство, сім'я, час, кафе, покупки, транспорт і хобі.", en: "Introductions, family, time, cafes, shopping, transit & hobbies.", ko: "자기소개 · 가족 · 시간 · 식당 · 쇼핑 · 교통 · 취미" },
        range: "1~12과", get: () => window.GAGA_BEGINNER1 || []
      },
      2: {
        label: { ru: "Начальный 2 (ур. 2)", uk: "Початковий 2 (рів. 2)", en: "Beginner 2 (Lv. 2)", ko: "초급 2 (2급)" },
        desc: { ru: "Встречи, банк, больница, бронирование, путешествия и планы.", uk: "Зустрічі, банк, лікарня, бронювання, подорожі та плани.", en: "Appointments, banking, clinics, bookings, travel & plans.", ko: "약속 · 은행 · 병원 · 예약 · 여행 · 계획 · 한국 문화" },
        range: "1~12과", get: () => window.GAGA_BEGINNER2 || []
      }
    },
    intermediate: {
      1: {
        label: { ru: "Средний 1 (ур. 3)", uk: "Середній 1 (рів. 3)", en: "Intermediate 1 (Lv. 3)", ko: "중급 1 (3급)" },
        desc: { ru: "Адаптация в Корее, отношения, характер, здоровье, жильё и этикет.", uk: "Адаптація в Кореї, стосунки, характер, здоров'я, житло та етикет.", en: "Life in Korea, relationships, personality, health, housing & etiquette.", ko: "한국 생활 · 대인관계 · 성격 · 건강 · 소비 · 주거 · 예절" },
        range: "1~12과", get: () => window.GAGA_INTERMEDIATE1 || []
      },
      2: {
        label: { ru: "Средний 2 (ур. 4)", uk: "Середній 2 (рів. 4)", en: "Intermediate 2 (Lv. 4)", ko: "중급 2 (4급)" },
        desc: { ru: "Карьера, переговоры, соцсети, экология, ИИ, идиомы и нюансы.", uk: "Кар'єра, переговори, соцмережі, екологія, ШІ, ідіоми та нюанси.", en: "Career, meetings, media, environment, AI, idioms & nuance.", ko: "취업 · 회의·협상 · 미디어 · 환경 · AI · 관용 표현 · 뉘앙스" },
        range: "1~12과", get: () => window.GAGA_INTERMEDIATE2 || []
      }
    },
    advanced: {
      1: {
        label: { ru: "Продвинутый 1 (ур. 5)", uk: "Просунутий 1 (рів. 5)", en: "Advanced 1 (Lv. 5)", ko: "고급 1 (5급)" },
        desc: { ru: "Общество, экономика, политика, демография, СМИ, биоэтика и литература.", uk: "Суспільство, економіка, політика, демографія, ЗМІ, біоетика та література.", en: "Society, economy, politics, demographics, media, bioethics & literature.", ko: "사회 갈등 · 경제 · 정치 · 저출산·고령화 · 언론 · 문학·비평" },
        range: "1~10과", get: () => window.GAGA_ADVANCED1 || []
      },
      2: {
        label: { ru: "Продвинутый 2 (ур. 6)", uk: "Просунутий 2 (рів. 6)", en: "Advanced 2 (Lv. 6)", ko: "고급 2 (6급)" },
        desc: { ru: "Дипломатия, мировая торговля, философия, право, климат, ханча и наука.", uk: "Дипломатія, світова торгівля, філософія, право, клімат, ханча та наука.", en: "Diplomacy, global trade, philosophy, law, climate, idioms & academia.", ko: "국제 관계 · 글로벌 무역 · 철학 · 법치 · 기후 · 한자성어 · 학술" },
        range: "1~10과", get: () => window.GAGA_ADVANCED2 || []
      }
    }
  };

  const PICK_LEVEL_TEXT = {
    ru: "Выберите уровень для начала обучения",
    uk: "Оберіть рівень для початку навчання",
    en: "Choose a level to start studying",
    ko: "학습할 급수를 선택하세요"
  };

  function getCourseLessons(stageId, subNum) {
    const meta = SUB_LEVEL_META[stageId];
    return meta && meta[subNum] ? meta[subNum].get() : [];
  }

  function allCurriculumLessons() {
    return [
      ...(window.GAGA_BEGINNER1 || []),
      ...(window.GAGA_BEGINNER2 || []),
      ...(window.GAGA_INTERMEDIATE1 || []),
      ...(window.GAGA_INTERMEDIATE2 || []),
      ...(window.GAGA_ADVANCED1 || []),
      ...(window.GAGA_ADVANCED2 || [])
    ];
  }

  function findStageForLesson(lessonId) {
    for (const stageId of ["beginner", "intermediate", "advanced"]) {
      for (const sub of [1, 2]) {
        if (getCourseLessons(stageId, sub).some(l => l.id === lessonId)) {
          state.activeStageId = stageId;
          state.subLevel[stageId] = sub;
          return { stageId, sub };
        }
      }
    }
    return { stageId: state.activeStageId || "beginner", sub: 1 };
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2000);
  }

  function closeAppModal() {
    const m = document.getElementById("appDialogModal");
    if (m) m.classList.add("hidden");
  }

  function closeReadingLightbox() {
    const lb = document.getElementById("readingLightbox");
    if (lb) lb.classList.add("hidden");
    closeImgLightbox();
  }

  function openImgLightbox(src, cap) {
    const lb = document.getElementById("imgLightbox");
    const img = document.getElementById("imgLbSrc");
    const capEl = document.getElementById("imgLbCap");
    if (!lb || !img) return;
    img.src = src;
    img.alt = cap || "";
    if (capEl) capEl.textContent = cap || "";
    lb.classList.remove("hidden");
  }

  function closeImgLightbox() {
    const lb = document.getElementById("imgLightbox");
    if (lb) lb.classList.add("hidden");
  }

  function showAppModal({ kind, title, msg, buttons }) {
    const m = document.getElementById("appDialogModal");
    const card = document.getElementById("appDialogCard");
    if (!m || !card) return;
    const icoSvg = kind === "ok"
      ? `<svg class="ui-ico" style="width:26px;height:26px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3l2.6 5.4L20.5 9.3l-4.2 4.1 1 5.9L12 16.5l-5.3 2.8 1-5.9-4.2-4.1 5.9-.9z"/></svg>`
      : `<svg class="ui-ico" style="width:26px;height:26px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg>`;
    card.innerHTML = `
      <div class="app-modal-ico ${kind || ""}">${icoSvg}</div>
      <h3 class="app-modal-title">${esc(title)}</h3>
      <p class="app-modal-msg">${esc(msg)}</p>
      <div class="app-modal-actions">
        ${buttons.map((b, i) => `<button type="button" class="btn ${b.primary ? "primary" : ""}" data-am-btn="${i}">${esc(b.label)}</button>`).join("")}
      </div>
    `;
    m.classList.remove("hidden");
    card.querySelectorAll("[data-am-btn]").forEach(btn => {
      btn.onclick = () => {
        const cfg = buttons[Number(btn.dataset.amBtn)];
        closeAppModal();
        if (cfg && cfg.onClick) cfg.onClick();
      };
    });
    m.onclick = (e) => { if (e.target === m) closeAppModal(); };
  }

  function showCompleteModal({ unitTitle, scoreText, onList, onReview }) {
    const cp = {
      ru: { title: "Поздравляем!", done: "Вы успешно завершили раздел.", toList: "К списку", review: "Повторить" },
      uk: { title: "Вітаємо!", done: "Ви успішно завершили розділ.", toList: "До списку", review: "Повторити" },
      en: { title: "Congratulations!", done: "You completed this unit.", toList: "Back to List", review: "Review" },
      ko: { title: "축하합니다!", done: "이번 단원을 끝까지 완수했어요.", toList: "목록으로 돌아가기", review: "복습하기" }
    }[state.lang] || { title: "축하합니다!", done: "단원을 완수했어요.", toList: "목록으로", review: "복습하기" };
    const msg = [unitTitle, scoreText, cp.done].filter(Boolean).join(" · ");
    showAppModal({
      kind: "ok",
      title: cp.title,
      msg,
      buttons: [
        { label: cp.review, primary: false, onClick: onReview },
        { label: cp.toList, primary: true, onClick: onList }
      ]
    });
  }

  function isMidUnitInProgress() {
    if (!state.subView) return false;
    if (state.subView.type === "weaknessUnit") {
      const reg = getWeaknessRegistry();
      const l1 = reg.find(r => r.id === state.subView.l1) || reg[0];
      const u = (l1.units || []).find(x => x.id === state.subView.unitId);
      if (!u) return false;
      const qLen = (u.quiz || []).length;
      const ansCnt = (u.quiz || []).filter((_, i) => state.wkQuizState && state.wkQuizState[i] !== undefined).length;
      if (qLen > 0 && ansCnt >= qLen) return false;
      return state.wkStep > 0 || (state.wkQuizState && Object.keys(state.wkQuizState).length > 0);
    }
    if (state.subView.type === "mediaItem") {
      const item = (window.GAGA_MEDIA || []).find(m => m.id === state.subView.id);
      if (!item) return false;
      const qList = Array.isArray(item.quiz) ? item.quiz : (item.quiz ? [item.quiz] : []);
      const ansCnt = qList.filter((_, i) => state.mediaQuizAns && state.mediaQuizAns[i] !== undefined).length;
      return ansCnt > 0 && ansCnt < qList.length;
    }
    if (state.subView.type === "cultureItem") {
      const c = (window.GAGA_CULTURE || []).find(x => x.id === state.subView.id);
      if (!c) return false;
      const qList = Array.isArray(c.quizzes) && c.quizzes.length ? c.quizzes : (c.quiz ? [c.quiz] : []);
      const ansCnt = qList.filter((_, i) => state.culQuizAns && state.culQuizAns[i] !== undefined).length;
      return state.culQuizMode && ansCnt > 0 && ansCnt < qList.length;
    }
    if (state.subView.type === "lesson") {
      if (state.lessonTab === "practice" && (state.pIdx > 0 || Object.keys(state.pState || {}).length > 0)) return true;
      if (state.lessonTab === "grammar" && state.gPracticeMode && state.gStep > 0 && !state.gFinished) return true;
    }
    return false;
  }

  function guardLeave(onProceed) {
    if (!isMidUnitInProgress()) { onProceed(); return; }
    const cp = {
      ru: { title: "Урок ещё не завершён", msg: "Если выйти сейчас, текущий прогресс в этом упражнении не сохранится. Выйти?", stay: "Продолжить", leave: "Выйти" },
      uk: { title: "Урок ще не завершено", msg: "Якщо вийти зараз, поточний прогрес у цій вправі не збережеться. Вийти?", stay: "Продовжити", leave: "Вийти" },
      en: { title: "Lesson Not Finished Yet", msg: "You are still in the middle of this unit. Leave without finishing?", stay: "Keep Studying", leave: "Leave" },
      ko: { title: "아직 학습을 다 끝내지 않았어요", msg: "지금 나가면 현재 진행 중인 풀이가 초기화됩니다. 정말 나가시겠어요?", stay: "계속 학습하기", leave: "나가기" }
    }[state.lang] || { title: "나가시겠어요?", msg: "진행 중인 학습이 초기화됩니다.", stay: "계속하기", leave: "나가기" };
    showAppModal({
      kind: "warn",
      title: cp.title,
      msg: cp.msg,
      buttons: [
        { label: cp.leave, primary: false, onClick: onProceed },
        { label: cp.stay, primary: true, onClick: () => {} }
      ]
    });
  }

  // Audio engine: prefers pre-generated commercial MP3 (`audio/{key}.mp3`), falls back to Web Speech API
  let currentAudio = null;
  let syncStopFlag = false;
  let autoVocabTimer = null;
  let wsPendingTimer = null;
  let wsSafetyTimer = null;
  let wsGen = 0;

  function stopAudio() {
    syncStopFlag = true;
    state.autoVocabRunning = false;
    state.autoVocabIdx = -1;
    if (autoVocabTimer) { clearTimeout(autoVocabTimer); autoVocabTimer = null; }
    if (wsPendingTimer) { clearTimeout(wsPendingTimer); wsPendingTimer = null; }
    if (wsSafetyTimer) { clearTimeout(wsSafetyTimer); wsSafetyTimer = null; }
    wsGen++;
    if (currentAudio) { try { currentAudio.pause(); } catch (_) {} currentAudio = null; }
    if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (_) {} }
    state.playingMediaId = null;
    state.activeLineIdx = -1;
  }

  function speakText(text, onEnd, customRate) {
    if (!text) { if (onEnd) onEnd(); return; }
    const cleanKey = String(text).trim();
    const useRate = typeof customRate === "number" ? customRate : state.rate;
    const isDirectMp3 = /\.mp3(\?.*)?$/i.test(cleanKey);
    const mappedSrc = isDirectMp3 ? cleanKey : (window.GAGA_AUDIO_MAP && window.GAGA_AUDIO_MAP[cleanKey]);
    if (mappedSrc) {
      if (currentAudio) { try { currentAudio.pause(); } catch (_) {} currentAudio = null; }
      if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (_) {} }
      const audio = new Audio(mappedSrc);
      audio.playbackRate = useRate;
      currentAudio = audio;
      let done = false;
      const finish = (failed) => {
        if (done) return;
        done = true;
        if (currentAudio === audio) currentAudio = null;
        if (failed && !isDirectMp3) speakWebSpeech(cleanKey, onEnd, useRate);
        else if (onEnd) onEnd();
      };
      audio.onended = () => finish(false);
      audio.onerror = () => finish(true);
      const p = audio.play();
      if (p && p.catch) p.catch(() => finish(true));
      return;
    }
    speakWebSpeech(cleanKey, onEnd, useRate);
  }

  function speakWebSpeech(text, onEnd, customRate) {
    if (!("speechSynthesis" in window) || !text) { if (onEnd) onEnd(); return; }
    const gen = ++wsGen;
    if (wsPendingTimer) { clearTimeout(wsPendingTimer); wsPendingTimer = null; }
    if (wsSafetyTimer) { clearTimeout(wsSafetyTimer); wsSafetyTimer = null; }
    const needCancel = window.speechSynthesis.speaking || window.speechSynthesis.pending;
    if (needCancel) { try { window.speechSynthesis.cancel(); } catch (_) {} }
    const launch = () => {
      if (gen !== wsGen) return;
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ko-KR";
      const baseRate = typeof customRate === "number" ? customRate : state.rate;
      u.rate = Math.max(0.65, Math.min(1.5, baseRate));
      const voices = window.speechSynthesis.getVoices();
      const koVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith("ko"));
      if (koVoice) u.voice = koVoice;
      let done = false;
      const finish = () => {
        if (done || gen !== wsGen) return;
        done = true;
        if (wsSafetyTimer) { clearTimeout(wsSafetyTimer); wsSafetyTimer = null; }
        if (onEnd) onEnd();
      };
      u.onend = finish;
      u.onerror = finish;
      window.__gagaUtter = u;
      wsSafetyTimer = setTimeout(finish, Math.max(4500, Math.round((text.length * 260 + 2500) / Math.max(0.65, u.rate))));
      try {
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
        window.speechSynthesis.speak(u);
      } catch (_) {
        finish();
      }
    };
    if (needCancel) wsPendingTimer = setTimeout(launch, 65);
    else launch();
  }

  function playWordAudioAsync(id, text, onEnd, customRate) {
    if (currentAudio) { try { currentAudio.pause(); } catch (_) {} currentAudio = null; }
    const useRate = typeof customRate === "number" ? customRate : state.rate;
    const audio = new Audio(`audio/${id}.mp3`);
    audio.playbackRate = useRate;
    currentAudio = audio;
    let done = false;
    const finish = (failed) => {
      if (done) return;
      done = true;
      if (currentAudio === audio) currentAudio = null;
      if (failed) speakText(text, onEnd, useRate);
      else if (onEnd) onEnd();
    };
    audio.onended = () => finish(false);
    audio.onerror = () => finish(true);
    const p = audio.play();
    if (p && p.catch) p.catch(() => finish(true));
  }

  function playWordAudio(id, text) {
    stopAudio();
    playWordAudioAsync(id, text);
  }

  function playSyncFrom(item, startIdx) {
    stopAudio();
    syncStopFlag = false;
    state.playingMediaId = item.id;
    let idx = startIdx;

    function nextLine() {
      if (syncStopFlag || idx >= item.lines.length) {
        state.playingMediaId = null;
        state.activeLineIdx = -1;
        updateSyncHighlights();
        return;
      }
      state.activeLineIdx = idx;
      updateSyncHighlights();
      document.querySelectorAll(`[data-line-idx="${idx}"]`).forEach(lineEl => {
        lineEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });

      const advance = () => {
        if (syncStopFlag) return;
        if (state.shadowLoop) {
          setTimeout(() => { if (!syncStopFlag) nextLine(); }, 750);
          return;
        }
        idx++;
        nextLine();
      };
      const audio = new Audio(`audio/${item.id}_${idx}.mp3`);
      audio.playbackRate = state.rate;
      currentAudio = audio;
      let done = false;
      const finish = (failed) => {
        if (done || syncStopFlag) return;
        done = true;
        if (currentAudio === audio) currentAudio = null;
        if (failed) speakText(item.lines[idx].ko, advance);
        else advance();
      };
      audio.onended = () => finish(false);
      audio.onerror = () => finish(true);
      const p = audio.play();
      if (p && p.catch) p.catch(() => finish(true));
    }
    nextLine();
  }

  function updateSyncHighlights() {
    document.querySelectorAll(".sync-line, .p-sent").forEach(el => {
      const i = Number(el.dataset.lineIdx);
      el.classList.toggle("active-line", i === state.activeLineIdx);
    });
    ["syncPlayBtn", "culSyncPlayBtn"].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.textContent = state.playingMediaId ? t().stop : t().playAll;
    });
  }

  function addToSRS(entry) {
    const key = entry.word;
    if (!state.srs[key]) {
      state.srs[key] = { ...entry, box: 1, due: Date.now() };
      state.todayCount++;
      saveStore();
      updateHeaderAndNav();
      showToast(`${entry.word} — ${t().savedSrs}`);
    } else {
      showToast(t().savedSrs);
    }
  }

  function getDueSrsList() {
    const now = Date.now();
    return Object.values(state.srs).filter(item => (item.due || 0) <= now);
  }

  function recordMistake(entry) {
    if (!entry || !entry.id || !Array.isArray(entry.opts) || entry.opts.length < 2) return;
    const idx = state.mistakes.findIndex(m => m.id === entry.id);
    const item = {
      id: entry.id,
      source: entry.source || "",
      prompt: entry.prompt,
      opts: entry.opts.slice(),
      ans: entry.ans,
      speak: entry.speak || "",
      ts: Date.now()
    };
    if (idx >= 0) state.mistakes[idx] = item;
    else state.mistakes.unshift(item);
    if (state.mistakes.length > 50) state.mistakes.length = 50;
    saveStore();
    updateHeaderAndNav();
  }

  function getRecommendedNextLesson() {
    if (state.lastLesson && state.lastLesson.id) {
      return {
        kind: "lesson",
        id: state.lastLesson.id,
        level: state.lastLesson.level,
        titleKo: state.lastLesson.titleKo,
        tab: state.lastLesson.tab || "dialogue",
        isResume: true
      };
    }
    if (state.userStartStage === "foundation" && window.GAGA_HANGUL && Array.isArray(window.GAGA_HANGUL.lessons)) {
      const hg0 = window.GAGA_HANGUL.lessons[0];
      if (hg0) {
        return {
          kind: "hangul",
          id: hg0.id,
          level: "0단계",
          titleKo: hg0.titleKo || L(hg0.title),
          isResume: false
        };
      }
    }
    const allLessons = (window.GAGA_CURRICULUM && window.GAGA_CURRICULUM.lessons) || [];
    const prefStage = state.userStartStage && state.userStartStage !== "foundation" ? state.userStartStage : "beginner";
    const preferred = allLessons.filter(l => l.stage === prefStage);
    const pool = preferred.length ? preferred : allLessons;
    const nextL = pool.find(l => {
      const p = state.lessonProgress[l.id];
      return !(p && p.words && p.grammar && p.practice && p.reading);
    }) || pool[0];
    if (!nextL) return null;
    return {
      kind: "lesson",
      id: nextL.id,
      level: nextL.level,
      titleKo: nextL.titleKo,
      tab: "dialogue",
      isResume: false
    };
  }

  function hidePopover() {
    document.getElementById("wordPopover").classList.add("hidden");
    document.querySelectorAll(".tok.active-tok").forEach(el => el.classList.remove("active-tok"));
  }

  let _globalDictCache = null;
  function getGlobalDict() {
    if (_globalDictCache) return _globalDictCache;
    const exact = {};
    const stems = [];
    const seenStem = new Set();
    const addStem = (st, entry) => {
      if (!st || st.length < 1 || seenStem.has(st)) return;
      seenStem.add(st);
      stems.push({ st, entry });
    };
    const addEntry = (key, entry) => {
      if (!key || !entry) return;
      if (!exact[key]) exact[key] = entry;
      const base = entry.base || key;
      if (!exact[base]) exact[base] = entry;
      if (base.endsWith("다") && base.length >= 2) {
        const st = base.slice(0, -1);
        addStem(st, entry);
        if (st.endsWith("하") && st.length >= 2) {
          const pre = st.slice(0, -1);
          addStem(pre + "해", entry);
          addStem(pre + "했", entry);
          addStem(pre + "한", entry);
          addStem(pre + "할", entry);
          addStem(pre + "합", entry);
        }
        const lastCode = st.charCodeAt(st.length - 1);
        if (lastCode >= 0xAC00 && lastCode <= 0xD7A3) {
          const idx = lastCode - 0xAC00;
          const jong = idx % 28;
          const jung = ((idx - jong) / 28) % 21;
          const cho = Math.floor(idx / 588);
          // ㅂ-irregular (쉽다 -> 쉬워/쉬웠/쉬운/쉬울/쉬우)
          if (jong === 17) {
            const noB = st.slice(0, -1) + String.fromCharCode(lastCode - 17);
            addStem(noB + "워", entry);
            addStem(noB + "웠", entry);
            addStem(noB + "운", entry);
            addStem(noB + "울", entry);
            addStem(noB + "우", entry);
            addStem(noB + "와", entry);
            addStem(noB + "왔", entry);
            if (noB.length >= 2) addStem(noB, entry);
          }
          // ㄹ-drop
          if (jong === 8 && st.length >= 2) {
            addStem(st.slice(0, -1) + String.fromCharCode(lastCode - 8), entry);
          }
          // ㄷ-irregular
          if (jong === 7) {
            addStem(st.slice(0, -1) + String.fromCharCode(lastCode + 1), entry);
          }
          // 르-irregular
          if (st.endsWith("르") && st.length >= 2) {
            const prev = st.charCodeAt(st.length - 2);
            if (prev >= 0xAC00 && prev <= 0xD7A3 && (prev - 0xAC00) % 28 === 0) {
              addStem(st.slice(0, -2) + String.fromCharCode(prev + 8) + "라", entry);
              addStem(st.slice(0, -2) + String.fromCharCode(prev + 8) + "러", entry);
              addStem(st.slice(0, -2) + String.fromCharCode(prev + 8) + "랐", entry);
              addStem(st.slice(0, -2) + String.fromCharCode(prev + 8) + "렀", entry);
            }
          }
          // ㅡ-drop
          if (jung === 18 && jong === 0) {
            addStem(st.slice(0, -1) + String.fromCharCode(0xAC00 + cho * 588 + 0 * 28), entry);
            addStem(st.slice(0, -1) + String.fromCharCode(0xAC00 + cho * 588 + 4 * 28), entry);
            addStem(st.slice(0, -1) + String.fromCharCode(0xAC00 + cho * 588 + 0 * 28 + 20), entry);
            addStem(st.slice(0, -1) + String.fromCharCode(0xAC00 + cho * 588 + 4 * 28 + 20), entry);
          }
          // Vowel contractions & adnominal ㄴ/ㄹ
          if (jong === 0) {
            if (jung === 8) {
              addStem(st.slice(0, -1) + String.fromCharCode(0xAC00 + cho * 588 + 9 * 28), entry);
              addStem(st.slice(0, -1) + String.fromCharCode(0xAC00 + cho * 588 + 9 * 28 + 20), entry);
            } else if (jung === 13) {
              addStem(st.slice(0, -1) + String.fromCharCode(0xAC00 + cho * 588 + 14 * 28), entry);
              addStem(st.slice(0, -1) + String.fromCharCode(0xAC00 + cho * 588 + 14 * 28 + 20), entry);
            } else if (jung === 20) {
              addStem(st.slice(0, -1) + String.fromCharCode(0xAC00 + cho * 588 + 6 * 28), entry);
              addStem(st.slice(0, -1) + String.fromCharCode(0xAC00 + cho * 588 + 6 * 28 + 20), entry);
            } else if (jung === 0 || jung === 4 || jung === 1 || jung === 5) {
              addStem(st.slice(0, -1) + String.fromCharCode(lastCode + 20), entry);
            }
            if (st.length >= 2) {
              addStem(st.slice(0, -1) + String.fromCharCode(lastCode + 4), entry);
              addStem(st.slice(0, -1) + String.fromCharCode(lastCode + 8), entry);
            }
          }
        }
      }
    };
    // Index dedicated 100%-coverage reader & podcast dictionary first
    Object.entries(window.GAGA_READER_DICT || {}).forEach(([k, g]) => addEntry(k, g));
    // Index all media glossaries
    (window.GAGA_MEDIA || []).forEach(m => {
      Object.entries(m.glossary || {}).forEach(([k, g]) => addEntry(k, g));
    });
    // Index all 1,529 curriculum words (Levels 1-6)
    allCurriculumLessons().forEach(l => {
      (l.words || []).forEach(w => {
        addEntry(w.word, { base: w.word, ru: w.ru, uk: w.uk, en: w.en, ko: w.ko });
      });
    });
    stems.sort((a, b) => b.st.length - a.st.length);
    _globalDictCache = { exact, stems };
    return _globalDictCache;
  }

  function lookupWordMeaning(rawTok, item) {
    const clean = rawTok.replace(/[.,!?'"“”‘’()·…—]/g, "").trim();
    if (!clean) return null;
    const local = item && item.glossary ? item.glossary : {};
    if (local[clean]) return local[clean];
    if (local[rawTok]) return local[rawTok];

    const dict = getGlobalDict();
    // 1. Exact global match (includes 100% of book & podcast tokens)
    if (dict.exact[clean]) return dict.exact[clean];

    // 2. Strip Korean particles (longest first, including plural 들 + particle)
    const particles = ["에서는", "에서도", "에서의", "에게는", "에게도", "한테서", "으로는", "으로도", "으로의", "이라는", "이라도", "이라고", "입니다", "입니까", "이에요", "였어요", "이었다", "이었어요", "까지도", "까지는", "부터는", "부터도", "에는", "에도", "에만", "과의", "와의", "처럼", "부터", "까지", "에서", "에게", "한테", "으로", "하고", "보다", "마다", "이나", "밖에", "만의", "만은", "라도", "예요", "이죠", "인데", "라서", "이랑", "조차", "마저", "대로", "만큼", "랑", "뿐", "은", "는", "이", "가", "을", "를", "에", "로", "의", "와", "과", "도", "만", "께", "들"];
    for (const p of particles) {
      if (clean.length > p.length && clean.endsWith(p)) {
        const root = clean.slice(0, -p.length);
        if (local[root]) return local[root];
        if (dict.exact[root]) return dict.exact[root];
        if (root.endsWith("들") && root.length >= 2) {
          const r2 = root.slice(0, -1);
          if (local[r2]) return local[r2];
          if (dict.exact[r2]) return dict.exact[r2];
        }
      }
    }

    // 3. Noun + 하다/되다/적 match (including 1-syllable nouns like 말하다/일하다)
    const haIdx = clean.search(/(하|해|했|한|할|합|되|돼|됐|된|될|됩|적)/);
    if (haIdx >= 1) {
      const nounPart = clean.slice(0, haIdx);
      if (local[nounPart]) return local[nounPart];
      if (dict.exact[nounPart]) return dict.exact[nounPart];
      if (dict.exact[nounPart + "하다"]) return dict.exact[nounPart + "하다"];
    }

    // 3b. Common Korean irregular/contracted verb & adjective prefixes
    const irregPrefix = [
      ["갔", "가다"], ["왔", "오다"], ["봤", "보다"], ["봐", "보다"], ["줬", "주다"], ["줘", "주다"],
      ["됐", "되다"], ["돼", "되다"], ["했", "하다"], ["섰", "서다"], ["썼", "쓰다"], ["써", "쓰다"],
      ["탔", "타다"], ["샀", "사다"], ["냈", "내다"], ["쳤", "치다"], ["졌", "지다"], ["폈", "피다"],
      ["몰라", "모르다"], ["몰랐", "모르다"], ["빨라", "빠르다"], ["달라", "다르다"], ["올라", "오르다"],
      ["불러", "부르다"], ["골라", "고르다"], ["들어", "듣다"], ["들었", "듣다"], ["걸어", "걷다"],
      ["추워", "춥다"], ["더워", "덥다"], ["쉬워", "쉽다"], ["어려워", "어렵다"], ["가까워", "가깝다"],
      ["아름다워", "아름답다"], ["고마워", "고맙다"], ["반가워", "반갑다"], ["무거워", "무겁다"],
      ["가벼워", "가볍다"], ["즐거워", "즐겁다"], ["도와", "돕다"]
    ];
    for (const [pref, base] of irregPrefix) {
      if (clean.startsWith(pref) && dict.exact[base]) return dict.exact[base];
    }

    // 4. Local glossary prefix match
    let bestLocal = null;
    Object.entries(local).forEach(([k, g]) => {
      const st = (g.base || k).replace(/다$/, "");
      if (st.length >= 2 && clean.startsWith(st)) {
        if (!bestLocal || st.length > bestLocal.len) bestLocal = { len: st.length, g };
      }
    });
    if (bestLocal) return bestLocal.g;

    // 5. Global verb/adjective stem match
    for (const { st, entry } of dict.stems) {
      if (st.length >= 2 && clean.startsWith(st)) return entry;
      if (st.length === 1 && clean.startsWith(st) && clean.length >= 2 && /[았었아어고면는은을ㄹ자서니지려습합겠게도요]/.test(clean[1])) {
        return entry;
      }
    }
    return null;
  }

  let _pronMapCache = null;
  function getPronHint(surface, base) {
    if (!_pronMapCache) {
      _pronMapCache = {};
      (window.GAGA_HANGUL || []).forEach(l => {
        (l.sections || []).forEach(sec => {
          (sec.items || []).forEach(it => {
            if (it.char && it.spoken && it.spoken !== `[${it.char}]`) {
              _pronMapCache[it.char] = { spoken: it.spoken, tip: it.tip };
            }
          });
        });
      });
    }
    return _pronMapCache[surface] || _pronMapCache[base] || null;
  }

  function showWordPopover(el, rawTok, item, x, y) {
    const clean = rawTok.replace(/[.,!?'"“”‘’()·…—]/g, "").trim();
    const g = lookupWordMeaning(rawTok, item);
    const pop = document.getElementById("wordPopover");
    const base = g ? g.base : clean;
    const fallbackMsg = { ru: "Слово не найдено в словаре", uk: "Слово не знайдено у словнику", en: "Expression not in dictionary", ko: "사전에 등록되지 않은 표현" };
    const meaning = g ? L(g) : (fallbackMsg[state.lang] || fallbackMsg.en);
    const inSrs = Boolean(state.srs[base]);
    const pron = getPronHint(clean, base);
    const pronLbl = { ru: "Звучит", uk: "Звучить", en: "Sound", ko: "실제 소리" }[state.lang] || "소리";

    pop.innerHTML = `
      <div class="pop-head">
        <span class="pop-word">${esc(base)}</span>
        <div style="display:flex;gap:5px;">
          <button class="mini-btn" id="popSpeakBtn"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg></button>
          <button class="mini-btn ${inSrs ? "active" : ""}" id="popSrsBtn">${inSrs ? t().savedSrs : t().saveSrs}</button>
        </div>
      </div>
      <div class="pop-body">
        <div><strong>${esc(meaning)}</strong></div>
        ${pron ? `<div class="pop-pron-badge"><span>${esc(pronLbl)} <strong>${esc(pron.spoken)}</strong></span>${pron.tip ? `<small>${esc(L(pron.tip))}</small>` : ""}</div>` : ""}
      </div>
    `;
    pop.classList.remove("hidden");
    const left = Math.min(window.innerWidth - 292, Math.max(12, x - 40));
    const popH = pop.offsetHeight || 120;
    const maxTop = Math.max(66, window.innerHeight - 96 - popH);
    const top = Math.min(maxTop, Math.max(66, y + 14));
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;

    document.querySelectorAll(".tok.active-tok").forEach(tEl => tEl.classList.remove("active-tok"));
    el.classList.add("active-tok");

    document.getElementById("popSpeakBtn").onclick = () => speakText(base);
    document.getElementById("popSrsBtn").onclick = () => {
      addToSRS({ word: base, ru: g?.ru || "", uk: g?.uk || "", en: g?.en || "", ko: g?.ko || "", ex: "" });
      hidePopover();
    };
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.style.setProperty("--font-scale", String(state.fontScale || 1));
    document.getElementById("themeBtn").innerHTML = state.theme === "dark" ? `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>` : `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;
    const fb = document.getElementById("fontBtn");
    if (fb) fb.textContent = state.fontScale > 1.15 ? "가++" : state.fontScale > 1.02 ? "가+" : state.fontScale < 0.96 ? "가-" : "가";
  }

  function markLessonProgress(lessonId, tabKey) {
    if (!lessonId || !tabKey) return;
    if (!state.lessonProgress[lessonId]) state.lessonProgress[lessonId] = {};
    state.lessonProgress[lessonId][tabKey] = true;
    saveStore();
  }

  function getLessonProgressPct(lessonId) {
    const p = state.lessonProgress[lessonId];
    if (!p) return 0;
    const keys = ["words", "grammar", "practice", "reading"];
    return Math.round((keys.filter(k => p[k]).length / keys.length) * 100);
  }

  // Curated confusable Korean grammar comparison tips
  const GRAMMAR_COMPARE_TIPS = [
    { match: "은/는", tip: { ru: "은/는 задаёт тему или контраст; 이/가 выделяет новое подлежащее.", uk: "은/는 задає тему або контраст; 이/가 виділяє новий підмет.", en: "은/는 marks topic or contrast; 이/가 introduces new focus/subject.", ko: "은/는은 화제·대조를, 이/가는 새로운 주어나 정보 강조를 나타냅니다." } },
    { match: "이/가 (주격)", tip: { ru: "이/가 отвечает на «кто/что именно?», а 은/는 сравнивает темы.", uk: "이/가 відповідає на «хто/що саме?», а 은/는 порівнює теми.", en: "이/가 answers 'who/what specifically?', while 은/는 contrasts topics.", ko: "'누가/무엇이'에 답할 때는 이/가를, 대조할 때는 은/는을 씁니다." } },
    { match: "아서/어서", tip: { ru: "아서/어서 нельзя с повелением (-세요/-읍시다), а (으)니까 — можно!", uk: "아서/어서 не вживається з наказом (-세요/-읍시다), а (으)니까 — можна!", en: "Never use 아서/어서 with commands (-세요/-자); use (으)니까 instead!", ko: "아서/어서 뒤에는 명령(-세요)·청유(-자)가 올 수 없고, (으)니까를 써야 합니다." } },
    { match: "(으)니까", tip: { ru: "В отличие от 아서/어서, с (으)니까 можно использовать просьбы и советы (-세요).", uk: "На відміну від 아서/어서, з (으)니까 можна вживати прохання й поради (-세요).", en: "Unlike 아서/어서, (으)니까 pairs naturally with requests & suggestions (-세요).", ko: "아서/어서와 달리 (으)니까는 명령·청유(-세요, -(으)ㄹ까요?)와 함께 씁니다." } },
    { match: "안 V", tip: { ru: "안 V = не хочу / не делаю (воля), а 못 V = не могу (обстоятельства).", uk: "안 V = не хочу / не роблю (воля), а 못 V = не можу (обставини).", en: "안 V = choose not to (will), while 못 V = unable to (ability/circumstance).", ko: "안 V는 의지적 부정, 못 V는 능력·상황 때문에 불가능함을 뜻합니다." } },
    { match: "못 V", tip: { ru: "못 V = нет возможности/умения; 안 V = личное решение не делать.", uk: "못 V = немає змоги/вміння; 안 V = особисте рішення не робити.", en: "못 V = cannot due to ability/situation; 안 V = simply don't / won't.", ko: "능력이나 상황 때문에 못 할 때는 못 V, 안 하기로 한 것은 안 V입니다." } },
    { match: "(으)려고", tip: { ru: "(으)려고 — личное намерение в 1-м лице; -기 위해서 — более широкая цель/польза.", uk: "(으)려고 — особистий намір; -기 위해서 — ширша мета/користь.", en: "(으)려고 is personal intention; -기 위해서 is broader purpose and works with commands.", ko: "(으)려고는 개인 의도, -기 위해서는 공식적·넓은 목적(명령문 가능)에 씁니다." } },
    { match: "기 위해서", tip: { ru: "-기 위해서 сочетается с существительными (N을/를 위해서) и повелением, а -(으)려고 — нет.", uk: "-기 위해서 поєднується з іменниками (N을/를 위해서) та наказом, а -(으)려고 — ні.", en: "-기 위해서 works with nouns (N을/를 위해) & imperatives, unlike -(으)려고.", ko: "명사 뒤(N을 위해)나 명령문과 함께 쓸 때는 -(으)려고 대신 -기 위해서를 씁니다." } },
    { match: "바람에", tip: { ru: "-는 바람에 — причина неожиданно плохого результата; N 덕분에 — положительного!", uk: "-는 바람에 — причина несподівано поганого результату; N 덕분에 — позитивного!", en: "-는 바람에 = unexpected negative cause; N 덕분에 = positive cause ('thanks to').", ko: "-는 바람에/-ㄴ 탓에는 부정적 결과에, N 덕분에/-ㄴ 덕분에는 긍정적 결과에 씁니다." } },
    { match: "덕분에", tip: { ru: "덕분에 используется только для хороших результатов; для плохих — 때문에/탓에.", uk: "덕분에 вживається лише для добрих результатів; для поганих — 때문에/탓에.", en: "덕분에 is strictly for positive outcomes; use 때문에/탓에 for negative ones.", ko: "덕분에'는 긍정적 결과에만, 부정적 결과에는 '탓에/때문에'를 씁니다." } },
    { match: "(으)ㄹ게요", tip: { ru: "-(으)ㄹ게요 — обещание собеседнику (только «я»); -(으)ㄹ 거예요 — заранее решённый план.", uk: "-(으)ㄹ게요 — обіцянка співрозмовнику (лише «я»); -(으)ㄹ 거예요 — план.", en: "-(으)ㄹ게요 is a promise to the listener (1st person); -(으)ㄹ 거예요 is a general plan.", ko: "-(으)ㄹ게요는 듣는 사람과의 약속(1인칭 전용), -(으)ㄹ 거예요는 일반 계획·추측입니다." } }
  ];

  function findGrammarCompareTip(pattern) {
    const found = GRAMMAR_COMPARE_TIPS.find(c => pattern.includes(c.match));
    return found ? L(found.tip) : "";
  }

  const SETTINGS_LABELS = {
    ru: { prefs: "Настройки", lang: "Язык интерфейса" },
    uk: { prefs: "Налаштування", lang: "Мова інтерфейсу" },
    en: { prefs: "Display & Audio", lang: "Language" },
    ko: { prefs: "화면 · 음성 설정", lang: "언어 선택" }
  };

  function updateHeaderAndNav() {
    const langBtn = document.getElementById("langBtn");
    if (langBtn) {
      langBtn.innerHTML = `${FLAGS[state.lang] || ""}<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="var(--surface)"/><circle cx="15" cy="17" r="2.2" fill="var(--surface)"/></svg>`;
    }
    document.querySelectorAll(".flag-slot[data-flag]").forEach(el => {
      el.innerHTML = FLAGS[el.dataset.flag] || "";
    });
    document.querySelectorAll("#langMenu [data-lang]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    const sl = SETTINGS_LABELS[state.lang] || SETTINGS_LABELS.ko;
    document.querySelectorAll("[data-set-lbl]").forEach(el => {
      const k = el.dataset.setLbl;
      if (sl[k]) el.textContent = sl[k];
    });
    document.getElementById("speedBtn").textContent = `${state.rate}x`;
    document.getElementById("streakCount").textContent = state.streak;
    document.getElementById("backBtn").classList.toggle("hidden", !state.subView);

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      if (t()[k]) el.textContent = t()[k];
    });
    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.nav === state.nav);
    });
    const dueCount = getDueSrsList().length + (state.mistakes ? state.mistakes.length : 0);
    const badge = document.getElementById("reviewBadge");
    badge.textContent = dueCount;
    badge.classList.toggle("hidden", dueCount === 0);
  }

  // ==================== LAST READ HELPER ====================
  const LAST_READ_UI = {
    ru: { eyebrow: "Последнее прочитанное", btn: "Читать дальше →", page: "стр.", empty: "Вы ещё не открывали тексты — выберите книгу ниже" },
    uk: { eyebrow: "Останнє прочитане", btn: "Читати далі →", page: "стор.", empty: "Ви ще не відкривали тексти — оберіть книгу нижче" },
    en: { eyebrow: "Last Read", btn: "Continue →", page: "p.", empty: "No reading history yet — pick any story or culture card below" },
    ko: { eyebrow: "마지막으로 본 글", btn: "이어 읽기 →", page: "쪽", empty: "아직 읽은 글이 없어요 — 아래에서 책이나 문화 글을 골라 보세요" }
  };
  function renderLastReadCard(btnId, showEmpty = false) {
    const lr = state.lastRead;
    const copy = LAST_READ_UI[state.lang] || LAST_READ_UI.ko;
    if (!lr || !lr.id) {
      if (!showEmpty) return "";
      return `
        <div class="last-read-card last-read-empty">
          <div class="lr-info">
            <div class="lr-eyebrow">${esc(copy.eyebrow)}</div>
            <div class="lr-meta">${esc(copy.empty)}</div>
          </div>
        </div>
      `;
    }
    const meta = lr.kind === "book" && typeof lr.pageIdx === "number"
      ? `${lr.level || ""} · ${lr.pageIdx + 1}${copy.page}`
      : (lr.level || "");
    const lrArt = (lr.kind === "culture" ? CULTURE_ART[lr.id] : BOOK_COVERS[lr.id]) || lr.art || "";
    return `
      <div class="last-read-card clickable" id="${btnId}">
        ${lrArt ? `<div class="lr-thumb"><img src="${esc(lrArt)}" alt="${esc(lr.titleKo)}" /></div>` : `<div class="lr-thumb lr-thumb-fallback"><span>${esc((lr.titleKo || "글").slice(0, 2))}</span></div>`}
        <div class="lr-info">
          <div class="lr-eyebrow">${esc(copy.eyebrow)}</div>
          <div class="lr-title">${esc(lr.titleKo)}</div>
          ${meta ? `<div class="lr-meta">${esc(meta)}</div>` : ""}
        </div>
        <span class="pill green lr-cta">${esc(copy.btn)}</span>
      </div>
    `;
  }
  function bindLastReadCard(btnId) {
    const el = document.getElementById(btnId);
    const lr = state.lastRead;
    if (!el || !lr || !lr.id) return;
    el.onclick = () => {
      state.nav = "media";
      if (lr.kind === "culture") {
        state.culQuizMode = false;
        state.culQuizAns = {};
        state.culTextPeek = false;
        state.subView = { type: "cultureItem", id: lr.id };
      } else {
        state.mediaPage = typeof lr.pageIdx === "number" ? lr.pageIdx : 0;
        state.mediaQuizAns = {};
        state.mediaTextPeek = false;
        state.subView = { type: "mediaItem", id: lr.id };
      }
      render();
    };
  }

  // ==================== VIEWS ====================
  function renderHome(root) {
    const goalTarget = state.dailyGoal || 10;
    const pct = Math.min(100, Math.round((state.todayCount / goalTarget) * 100));
    const stages = window.GAGA_CURRICULUM.stages;
    const allLessons = (window.GAGA_CURRICULUM && window.GAGA_CURRICULUM.lessons) || [];
    const nextRec = getRecommendedNextLesson();

    const hCopy = {
      ru: {
        upNext: "Следующий урок", go: "Начать сейчас →", resume: "Продолжить →",
        statLessons: "Уроки", statWeak: "Слабые места", statReview: "Повтор",
        featRead: "Рекомендуем почитать", readNow: "Читать →",
        micTitle: "Тренажёр произношения", micSub: "Микрофон",
        micV: "Гласные", micVSub: "ㅏ · ㅓ · ㅗ · ㅜ · ㅡ · ㅣ",
        micC: "Согласные", micCSub: "가 · 까 · 카 / 다 · 따 · 타",
        ltBanner: "Не уверены в уровне? Пройти тест за 1 минуту →"
      },
      uk: {
        upNext: "Наступний урок", go: "Почати зараз →", resume: "Продовжити →",
        statLessons: "Уроки", statWeak: "Слабкі місця", statReview: "Повтор",
        featRead: "Рекомендуємо почитати", readNow: "Читати →",
        micTitle: "Тренажер вимови", micSub: "Мікрофон",
        micV: "Голосні", micVSub: "ㅏ · ㅓ · ㅗ · ㅜ · ㅡ · ㅣ",
        micC: "Приголосні", micCSub: "가 · 까 · 카 / 다 · 따 · 타",
        ltBanner: "Не впевнені у рівні? Пройти тест за 1 хвилину →"
      },
      en: {
        upNext: "Up Next for You", go: "Start Now →", resume: "Continue →",
        statLessons: "Lessons", statWeak: "Weaknesses", statReview: "Review",
        featRead: "Featured Reading", readNow: "Read →",
        micTitle: "Mic Pronunciation Lab", micSub: "Live Voice",
        micV: "Vowel Lab", micVSub: "ㅏ · ㅓ · ㅗ · ㅜ · ㅡ · ㅣ",
        micC: "Consonant Lab", micCSub: "가 · 까 · 카 / 다 · 따 · 타",
        ltBanner: "Not sure where to start? Take the 1-min Level Test →"
      },
      ko: {
        upNext: "오늘의 다음 학습", go: "지금 바로 시작 →", resume: "이어서 공부하기 →",
        statLessons: "학습 단원", statWeak: "약점 정복", statReview: "복습 대기",
        featRead: "오늘의 추천 읽기", readNow: "읽기 →",
        micTitle: "마이크 발음 연습실", micSub: "실시간 음성",
        micV: "모음 발음실", micVSub: "ㅏ · ㅓ · ㅗ · ㅜ · ㅡ · ㅣ",
        micC: "자음 발음실", micCSub: "가 · 까 · 카 / 다 · 따 · 타",
        ltBanner: "내 시작 급수가 궁금하다면? 1분 레벨 테스트 →"
      }
    }[state.lang] || { upNext: "오늘의 다음 학습", go: "바로 시작 →", resume: "이어하기 →", statLessons: "단원", statWeak: "약점", statReview: "복습", featRead: "추천 읽기", readNow: "읽기 →", micTitle: "마이크 발음 연습실", micSub: "실시간", micV: "모음 발음실", micVSub: "ㅏ · ㅓ · ㅗ · ㅜ", micC: "자음 발음실", micCSub: "가 · 까 · 카", ltBanner: "1분 레벨 테스트 →" };

    // Live stats
    const totalLessons = allLessons.length || 68;
    const startedLessons = allLessons.filter(l => {
      const p = state.lessonProgress && state.lessonProgress[l.id];
      return p && (p.words || p.grammar || p.practice || p.reading);
    }).length;
    const totalWeak = (window.GAGA_WEAKNESS_RU && window.GAGA_WEAKNESS_RU.units.length) || 31;
    const doneWeak = Object.keys(state.weaknessDone || {}).length;
    const dueReview = getDueSrsList().length + (state.mistakes ? state.mistakes.length : 0);

    // Featured Watercolor Reading (Last Read OR daily curated watercolor card)
    const lrCopy = LAST_READ_UI[state.lang] || LAST_READ_UI.ko;
    let feat = null;
    if (state.lastRead && state.lastRead.id) {
      const liveArt = (state.lastRead.kind === "culture" ? CULTURE_ART[state.lastRead.id] : BOOK_COVERS[state.lastRead.id]) || state.lastRead.art || "";
      feat = {
        isLast: true,
        kind: state.lastRead.kind,
        id: state.lastRead.id,
        titleKo: state.lastRead.titleKo,
        level: state.lastRead.level || "",
        art: liveArt,
        pageIdx: state.lastRead.pageIdx,
        eyebrow: lrCopy.eyebrow,
        cta: lrCopy.btn
      };
    } else {
      const curatedPool = [
        { kind: "book", id: "story_tiger_persimmon", titleKo: "호랑이와 곶감", level: "초급", art: BOOK_COVERS.story_tiger_persimmon || "images/books/story_tiger_persimmon_p1.jpg" },
        { kind: "culture", id: "cul_01", titleKo: "한국의 나이 문화와 존댓말·반말", level: "초급", art: CULTURE_ART.cul_01 || "images/culture/cul_01.jpg" },
        { kind: "book", id: "rd_sejong", titleKo: "세종대왕과 훈민정음", level: "중급", art: BOOK_COVERS.rd_sejong || "images/books/rd_sejong_p1.jpg" },
        { kind: "culture", id: "cul_02", titleKo: "식당 호출벨과 밑반찬 문화", level: "초급", art: CULTURE_ART.cul_02 || "images/culture/cul_02.jpg" },
        { kind: "culture", id: "cul_08", titleKo: "한국의 사계절과 온돌", level: "중급", art: CULTURE_ART.cul_08 || "images/culture/cul_08.jpg" }
      ];
      const dayIdx = (new Date().getDate()) % curatedPool.length;
      const pick = curatedPool[dayIdx];
      feat = {
        isLast: false,
        kind: pick.kind,
        id: pick.id,
        titleKo: pick.titleKo,
        level: pick.level,
        art: pick.art,
        eyebrow: hCopy.featRead,
        cta: hCopy.readNow
      };
    }

    // SVG circular progress ring math
    const ringR = 25;
    const ringC = +(2 * Math.PI * ringR).toFixed(2);
    const ringOff = +(ringC * (1 - pct / 100)).toFixed(2);

    const rangeMap = {
      foundation: { ru: "Хангыль и произношение", uk: "Хангиль і вимова", en: "Hangul & Pronunciation", ko: "한글 · 발음" },
      beginner: { ru: "Уровни 1–2", uk: "Рівні 1–2", en: "Levels 1–2", ko: "1~2급" },
      intermediate: { ru: "Уровни 3–4", uk: "Рівні 3–4", en: "Levels 3–4", ko: "3~4급" },
      advanced: { ru: "Уровни 5–6", uk: "Рівні 5–6", en: "Levels 5–6", ko: "5~6급" }
    };

    const getStagePct = (stageId) => {
      if (stageId === "foundation") {
        const wCnt = Object.keys(state.writing || {}).length;
        return Math.min(100, Math.round((wCnt / 14) * 100));
      }
      const stLessons = allLessons.filter(l => l.stage === stageId);
      if (!stLessons.length) return 0;
      const doneCnt = stLessons.filter(l => {
        const p = state.lessonProgress && state.lessonProgress[l.id];
        return p && (p.words || p.grammar || p.practice || p.reading);
      }).length;
      return Math.round((doneCnt / stLessons.length) * 100);
    };

      const goalRuleTxt = {
        ru: "1 балл = 1 решённый тест, слово или шаг",
        uk: "1 бал = 1 тест, слово або крок",
        en: "1 pt = 1 quiz answer, word, or practice step",
        ko: "기준: 퀴즈 정답 · 단어 암기 · 약점 연습 1회 = +1"
      }[state.lang] || "기준: 퀴즈·단어·연습 1회 = +1";
      root.innerHTML = `
      <section class="hero-card home-mission-hero">
        <div class="hmh-top">
          <div class="hmh-ring-wrap" aria-label="${pct}%">
            <svg class="hmh-ring" viewBox="0 0 64 64">
              <circle class="hmh-ring-bg" cx="32" cy="32" r="${ringR}"/>
              <circle class="hmh-ring-fg" cx="32" cy="32" r="${ringR}" stroke-dasharray="${ringC}" stroke-dashoffset="${ringOff}"/>
            </svg>
            <div class="hmh-ring-val"><strong>${state.todayCount}</strong><span>/${goalTarget}</span></div>
          </div>
          <div class="hmh-info">
            <div class="hero-eyebrow">${esc(nextRec && nextRec.isResume ? t().resumeTitle : hCopy.upNext)}</div>
            <h1 class="hmh-title">${esc(nextRec ? `${nextRec.level} · ${nextRec.titleKo}` : t().heroTitle)}</h1>
            <div class="hmh-goal-sub">${esc(t().dailyGoal)} · ${pct}%</div>
            <div class="hmh-goal-rule">${esc(goalRuleTxt)}</div>
            <div class="hmh-goal-pills">
              ${[5, 10, 20].map(v => `<button type="button" class="hmh-goal-pill ${goalTarget === v ? "active" : ""}" data-home-goal="${v}">${v}</button>`).join("")}
            </div>
          </div>
        </div>
        ${nextRec ? `
          <button type="button" class="hmh-cta-btn" id="resumeLessonBtn">
            <span>▶ ${esc(nextRec.isResume ? hCopy.resume : hCopy.go)}</span>
          </button>
        ` : ""}
      </section>

      <div class="home-stat-strip">
        <button type="button" class="home-stat-tile" data-jump-tab="courses">
          <span class="hst-dot indigo"></span>
          <strong class="hst-num">${startedLessons}<small>/${totalLessons}</small></strong>
          <span class="hst-lbl">${esc(hCopy.statLessons)}</span>
        </button>
        <button type="button" class="home-stat-tile" data-jump-tab="weakness">
          <span class="hst-dot coral"></span>
          <strong class="hst-num">${doneWeak}<small>/${totalWeak}</small></strong>
          <span class="hst-lbl">${esc(hCopy.statWeak)}</span>
        </button>
        <button type="button" class="home-stat-tile" data-jump-tab="review">
          <span class="hst-dot mint"></span>
          <strong class="hst-num">${dueReview}</strong>
          <span class="hst-lbl">${esc(hCopy.statReview)}</span>
        </button>
      </div>

      ${feat ? `
        <div class="home-feature-read clickable" id="homeFeatureReadBtn">
          <div class="hfr-art">
            ${feat.art ? `<img src="${esc(feat.art)}" alt="${esc(feat.titleKo)}" loading="lazy" />` : ""}
            <span class="hfr-badge">${esc(feat.level)}</span>
          </div>
          <div class="hfr-body">
            <div class="hfr-text">
              <div class="hfr-eyebrow">${esc(feat.eyebrow)}</div>
              <div class="hfr-title">${esc(feat.titleKo)}</div>
            </div>
            <span class="pill green">${esc(feat.cta)}</span>
          </div>
        </div>
      ` : ""}

      <div class="section-title">
        <h2>${t().stagesTitle}</h2>
        <span class="section-sub">${esc(L({ ru: "Уровни 1–6", uk: "Рівні 1–6", en: "Levels 1–6", ko: "1~6급 커리큘럼" }))}</span>
      </div>
      <div class="home-stage-list">
        ${stages.map((s, idx) => {
          const subRange = L(rangeMap[s.id]) || "";
          const sPct = getStagePct(s.id);
          return `
            <button type="button" class="home-stage-row" data-open-stage="${s.id}">
              <span class="hsr-num">${idx}</span>
              <span class="hsr-main">
                <span class="hsr-head-line">
                  <span class="hsr-title">${esc(L(s.title))}</span>
                  ${subRange ? `<span class="hsr-sub">${esc(subRange)}</span>` : ""}
                </span>
                <span class="hsr-bar-wrap">
                  <span class="hsr-bar-track"><span class="hsr-bar-fill" style="width:${sPct}%"></span></span>
                  <span class="hsr-pct">${sPct}%</span>
                </span>
              </span>
              <span class="hsr-arrow" aria-hidden="true">→</span>
            </button>
          `;
        }).join("")}
      </div>

      <div class="section-title">
        <h2>${esc(hCopy.micTitle)}</h2>
        <span class="section-sub">${esc(hCopy.micSub)}</span>
      </div>
      <div class="home-mic-grid">
        <a class="home-mic-card" href="vowels/index.html">
          <span class="hmc-ico indigo"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg></span>
          <span class="hmc-text">
            <strong>${esc(hCopy.micV)}</strong>
            <span>${esc(hCopy.micVSub)}</span>
          </span>
          <span class="hmc-arrow" aria-hidden="true">→</span>
        </a>
        <a class="home-mic-card" href="consonants/index.html">
          <span class="hmc-ico coral"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg></span>
          <span class="hmc-text">
            <strong>${esc(hCopy.micC)}</strong>
            <span>${esc(hCopy.micCSub)}</span>
          </span>
          <span class="hmc-arrow" aria-hidden="true">→</span>
        </a>
      </div>

      <button type="button" class="home-lt-link" id="openLevelTestBtn">
        <span>${esc(hCopy.ltBanner)}</span>
      </button>
    `;

    root.querySelectorAll("[data-home-goal]").forEach(b => {
      b.onclick = () => {
        state.dailyGoal = Number(b.dataset.homeGoal) || 10;
        saveStore();
        render();
      };
    });
    const resumeBtn = document.getElementById("resumeLessonBtn");
    if (resumeBtn && nextRec) {
      resumeBtn.onclick = () => {
        state.nav = "courses";
        if (nextRec.kind === "hangul") {
          state.hgTab = "cards";
          state.subView = { type: "hangul", id: nextRec.id };
        } else {
          state.lessonTab = nextRec.tab || "dialogue";
          state.subView = { type: "lesson", id: nextRec.id };
        }
        render();
      };
    }
    const featBtn = document.getElementById("homeFeatureReadBtn");
    if (featBtn && feat) {
      featBtn.onclick = () => {
        state.nav = "media";
        if (feat.kind === "culture") {
          state.culQuizMode = false;
          state.culQuizAns = {};
          state.culTextPeek = false;
          state.subView = { type: "cultureItem", id: feat.id };
        } else {
          state.mediaPage = typeof feat.pageIdx === "number" ? feat.pageIdx : 0;
          state.mediaQuizAns = {};
          state.mediaTextPeek = false;
          state.subView = { type: "mediaItem", id: feat.id };
        }
        render();
      };
    }
    root.querySelectorAll("[data-jump-tab]").forEach(btn => {
      btn.onclick = () => {
        state.nav = btn.dataset.jumpTab;
        state.subView = null;
        render();
      };
    });
    const ltBtn = document.getElementById("openLevelTestBtn");
    if (ltBtn) {
      ltBtn.onclick = () => {
        state.ltIdx = 0; state.ltScore = 0; state.ltAnswers = []; state.ltReviewOpen = false;
        state.subView = { type: "levelTest" };
        render();
      };
    }
    root.querySelectorAll("[data-open-stage]").forEach(el => {
      el.onclick = () => {
        state.nav = "courses";
        state.subView = { type: "stage", id: el.dataset.openStage };
        render();
      };
    });
  }

  function renderStageDetail(root, stageId) {
    const stage = window.GAGA_CURRICULUM.stages.find(s => s.id === stageId);
    if (!stage) return;

    if (stageId === "foundation") {
      const hgList = window.GAGA_HANGUL || [];
      const phaseMeta = [
        { phase: 1, ids: ["hg_vowels", "hg_consonants", "hg_double"], lbl: { ru: "Шаг 1 · Буквы и звуки", uk: "Крок 1 · Літери та звуки", en: "Step 1 · Letters & Sounds", ko: "1단계 · 글자와 소리" } },
        { phase: 2, ids: ["hg_batchim"], lbl: { ru: "Шаг 2 · Нижние буквы (патчим)", uk: "Крок 2 · Нижні літери (патчим)", en: "Step 2 · Bottom Letters (Batchim)", ko: "2단계 · 받침 읽기" } },
        { phase: 3, ids: ["hg_phonology", "hg6"], lbl: { ru: "Шаг 3 · Естественное чтение", uk: "Крок 3 · Природне читання", en: "Step 3 · Natural Reading", ko: "3단계 · 자연스럽게 읽기" } },
        { phase: 4, ids: ["hg7"], lbl: { ru: "Шаг 4 · Ритм и интонация", uk: "Крок 4 · Ритм та інтонація", en: "Step 4 · Rhythm & Intonation", ko: "4단계 · 문장 억양" } }
      ];
      const hgTagPrefix = { ru: "База", uk: "База", en: "Basics", ko: "기초" }[state.lang] || "Basics";
      const labSec = {
        ru: { head: "Практика с микрофоном", vTitle: "Мои гласные (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ)", cTitle: "Похожие согласные (가 · 까 · 카)" },
        uk: { head: "Практика з мікрофоном", vTitle: "Голосні з мікрофоном (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ)", cTitle: "Схожі приголосні (가 · 까 · 카)" },
        en: { head: "Microphone Practice Labs", vTitle: "Vowel Practice (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ)", cTitle: "Similar Consonants (가 · 까 · 카)" },
        ko: { head: "마이크 발음 실습", vTitle: "모음 발음 연습 (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ)", cTitle: "비슷한 자음 연습 (가 · 까 · 카)" }
      }[state.lang] || { head: "마이크 발음 실습", vTitle: "모음 발음 연습", cTitle: "비슷한 자음 연습" };

      root.innerHTML = `
        <div class="section-title">
          <h2>${L(stage.title)}</h2>
          <span class="pill green">LIVE · ${hgList.length}</span>
        </div>
        ${phaseMeta.map(pm => {
          const items = pm.ids.map(id => hgList.find(x => x.id === id)).filter(Boolean);
          if (!items.length) return "";
          return `
            <div class="section-title" style="margin-top:16px;">
              <h2 style="font-size:15px;">${esc(L(pm.lbl))}</h2>
            </div>
            ${items.map(m => {
              const cnt = m.sections ? m.sections.reduce((a, s) => a + s.items.length, 0) : m.items.length;
              return `
                <div class="lesson-row live" data-open-hg="${m.id}">
                  <div>
                    <div class="lesson-num">${esc(hgTagPrefix)} · ${esc(m.num)}</div>
                    <div class="lesson-title">${esc(L(m.title))}</div>
                    <div class="lesson-sub">${esc(L(m.sub))}</div>
                  </div>
                  <span class="pill green">${cnt} · ${t().open}</span>
                </div>
              `;
            }).join("")}
          `;
        }).join("")}
        <div class="section-title" style="margin-top:24px;">
          <h2 style="font-size:15px;">${esc(labSec.head)}</h2>
        </div>
        <div class="ai-banner">
          <div>
            <div style="font-size:11px;font-weight:800;opacity:0.8;">${esc(L({ ru: "ТРЕНАЖЁР ГЛАСНЫХ", uk: "ТРЕНАЖЕР ГОЛОСНИХ", en: "VOWEL PRACTICE", ko: "모음 발음 연습" }))}</div>
            <div style="font-family:var(--font-ko);font-weight:800;font-size:14.5px;">${esc(labSec.vTitle)}</div>
          </div>
          <button class="play-main-btn" id="openAiCoachTop">${t().hgAiBtn}</button>
        </div>
        <div class="ai-banner" style="margin-top:10px;background:linear-gradient(135deg,#2a1d59,#6c47ff);">
          <div>
            <div style="font-size:11px;font-weight:800;opacity:0.8;">${esc(L({ ru: "ТРЕНАЖЁР СОГЛАСНЫХ", uk: "ТРЕНАЖЕР ПРИГОЛОСНИХ", en: "CONSONANT PRACTICE", ko: "자음 발음 연습" }))}</div>
            <div style="font-family:var(--font-ko);font-weight:800;font-size:14.5px;">${esc(labSec.cTitle)}</div>
          </div>
          <button class="play-main-btn" id="openConsLabTop">${t().wkOpenCons}</button>
        </div>
      `;
      document.getElementById("openAiCoachTop").onclick = () => { window.location.href = "vowels/index.html"; };
      const consTop = document.getElementById("openConsLabTop");
      if (consTop) consTop.onclick = () => { window.location.href = "consonants/index.html"; };
      root.querySelectorAll("[data-open-hg]").forEach(el => {
        el.onclick = () => {
          state.subView = { type: "hangul", id: el.dataset.openHg };
          state.hgTab = "cards";
          state.pIdx = 0; state.pState = {};
          render();
        };
      });
      return;
    }

    if (SUB_LEVEL_META[stageId]) {
      state.activeStageId = stageId;
      const meta = SUB_LEVEL_META[stageId];
      root.innerHTML = `
        <div class="section-title">
          <h2>${L(stage.title)}</h2>
          <span class="pill green">LIVE</span>
        </div>
        <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:16px;">${esc(L(PICK_LEVEL_TEXT))}</p>
        <div class="grid-2">
          ${[1, 2].map(subNum => {
            const m = meta[subNum];
            const list = m.get();
            const wordCnt = list.reduce((a, l) => a + (l.words ? l.words.length : 0), 0);
            return `
              <div class="card stage-card clickable" data-open-substage="${subNum}">
                <div class="stage-card-head">
                  <span class="pill">${esc(m.range)}</span>
                  <span class="pill green">LIVE</span>
                </div>
                <h3 style="font-size:18px;margin-top:6px;">${esc(L(m.label))}</h3>
                <p>${esc(L(m.desc))}</p>
                <div class="stage-meta">
                  <span>${list.length} · ${esc(fmtWordCnt(wordCnt))}</span>
                  <span>${t().open}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
      root.querySelectorAll("[data-open-substage]").forEach(el => {
        el.onclick = () => {
          const subNum = Number(el.dataset.openSubstage);
          state.subLevel[stageId] = subNum;
          state.subView = { type: "substage", id: stageId, sub: subNum };
          render();
        };
      });
      return;
    }
  }

  function renderSubStageDetail(root, stageId, subNum) {
    const meta = SUB_LEVEL_META[stageId] && SUB_LEVEL_META[stageId][subNum];
    if (!meta) return;
    state.activeStageId = stageId;
    state.subLevel[stageId] = subNum;
    const lessons = meta.get();

    const pCopy = {
      ru: { cur: "Текущий", done: "Пройдено", wkTag: "Слабое место (RU)", readTag: "Чтение · Сказка и культура", open: "Открыть →" },
      uk: { cur: "Поточний", done: "Пройдено", wkTag: "Слабке місце (RU)", readTag: "Читання · Казка й культура", open: "Відкрити →" },
      en: { cur: "Current", done: "Completed", wkTag: "L1 Weakness Checkpoint", readTag: "Story & Culture Milestone", open: "Open →" },
      ko: { cur: "지금 학습", done: "완료", wkTag: "언어별 약점 체크포인트", readTag: "수채화 읽기 마일스톤", open: "열기 →" }
    }[state.lang] || { cur: "지금 학습", done: "완료", wkTag: "약점 체크포인트", readTag: "읽기 마일스톤", open: "열기 →" };

    // Pick matched L1 weakness unit for this sub-level
    const ruUnits = (window.GAGA_WEAKNESS_RU && window.GAGA_WEAKNESS_RU.units) || [];
    const tierUnits = ruUnits.filter(u => u.tier === stageId);
    const wkMilestone = tierUnits[subNum === 2 ? Math.min(3, tierUnits.length - 1) : 0] || ruUnits[0] || null;

    const activeIdx = lessons.findIndex(l => getLessonProgressPct(l.id) < 100);
    const doneTotal = lessons.filter(l => getLessonProgressPct(l.id) >= 100).length;

    const nodesHtml = lessons.map((l, i) => {
      const pct = getLessonProgressPct(l.id);
      const isDone = pct >= 100;
      const isCur = i === (activeIdx >= 0 ? activeIdx : 0);
      const stateCls = isDone ? "is-done" : isCur ? "is-cur" : "";
      const badgeTxt = isDone ? pCopy.done : isCur ? pCopy.cur : pct > 0 ? `${pct}%` : fmtWordCnt(l.words.length);

      let chunk = `
        <div class="path-node ${stateCls}">
          <div class="path-rail">
            <div class="path-dot">${isDone ? `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg>` : isCur ? "▶" : l.num}</div>
          </div>
          <button type="button" class="path-card" data-open-lesson="${l.id}">
            <div class="path-card-main">
              <div class="lesson-num">${esc(locLevel(l.level))} · ${esc(L({ ru: `Урок ${l.num}`, uk: `Урок ${l.num}`, en: `Lesson ${l.num}`, ko: `${l.num}과` }))}</div>
              <div class="lesson-title">${esc(L(l.title))}</div>
              ${pct > 0 && pct < 100 ? `<div class="path-mini-bar"><span style="width:${pct}%"></span></div>` : ""}
            </div>
            <span class="pill ${isDone ? "green" : isCur ? "" : "gray"}">${esc(badgeTxt)}</span>
          </button>
        </div>
      `;

      // Insert L1 Weakness Checkpoint after Lesson 4 (index 3)
      if (i === 3 && wkMilestone) {
        const wkDone = Boolean(state.weaknessDone && state.weaknessDone[wkMilestone.id]);
        chunk += `
          <div class="path-node is-milestone-wk ${wkDone ? "is-done" : ""}">
            <div class="path-rail">
              <div class="path-dot milestone-wk"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/></svg></div>
            </div>
            <button type="button" class="path-card path-milestone-card wk" data-open-wk="${wkMilestone.id}">
              <div class="path-card-main">
                <div class="pm-eyebrow wk">${esc(pCopy.wkTag)}</div>
                <div class="lesson-title">${esc(L(wkMilestone.title))}</div>
              </div>
              <span class="pill ${wkDone ? "green" : "warn"}">${esc(wkDone ? pCopy.done : pCopy.open)}</span>
            </button>
          </div>
        `;
      }

      return chunk;
    }).join("");

    root.innerHTML = `
      <div class="section-title">
        <h2>${esc(L(meta.label))}</h2>
        <span class="pill green">${doneTotal} / ${lessons.length} · ${esc(meta.range)}</span>
      </div>
      <div class="path-track">${nodesHtml}</div>
    `;
    root.querySelectorAll("[data-open-lesson]").forEach(el => {
      el.onclick = () => {
        state.subView = { type: "lesson", id: el.dataset.openLesson };
        state.lessonTab = "dialogue";
        render();
      };
    });
    root.querySelectorAll("[data-open-wk]").forEach(el => {
      el.onclick = () => {
        state.nav = "weakness";
        state.wkStep = 0;
        state.wkQIdx = 0;
        state.wkQuizState = {};
        state.subView = { type: "weaknessUnit", l1: "ru", unitId: el.dataset.openWk };
        render();
      };
    });
    root.querySelectorAll("[data-open-mread]").forEach(el => {
      el.onclick = () => {
        const [kind, id] = el.dataset.openMread.split(":");
        state.nav = "media";
        if (kind === "culture") {
          state.culQuizMode = false; state.culQuizAns = {}; state.culTextPeek = false;
          state.subView = { type: "cultureItem", id };
        } else {
          state.mediaPage = 0; state.mediaQuizAns = {}; state.mediaTextPeek = false;
          state.subView = { type: "mediaItem", id };
        }
        render();
      };
    });
  }

  function renderCoursesOverview(root) {
    const stages = window.GAGA_CURRICULUM.stages;
    root.innerHTML = `
      <div class="section-title" style="margin-top:0;">
        <h2>${t().stagesTitle}</h2>
        <span class="section-sub">${esc(L({ ru: "Уровни 1–6", uk: "Рівні 1–6", en: "Levels 1–6", ko: "1~6급 커리큘럼" }))}</span>
      </div>
      <div class="grid-2">
        ${stages.map(s => `
          <div class="card stage-card clickable" data-open-stage="${s.id}">
            <div class="stage-card-head">
              <span class="pill">${L(s.badge)}</span>
              <span class="pill green">LIVE</span>
            </div>
            <h3>${L(s.title)}</h3>
            <p>${L(s.desc)}</p>
            <div class="stage-meta">
              <span>${esc(fmtWordCnt(s.targetWords))}</span>
              <span>${t().open}</span>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    root.querySelectorAll("[data-open-stage]").forEach(el => {
      el.onclick = () => {
        state.subView = { type: "stage", id: el.dataset.openStage };
        render();
      };
    });
  }

  // ==================== L1 WEAKNESS CLINIC (MULTI-L1 · BEGINNER/INTERMEDIATE/ADVANCED) ====================
  function getWeaknessRegistry() {
    const ruUnits = (window.GAGA_WEAKNESS_RU && window.GAGA_WEAKNESS_RU.units) || [];
    return [
      {
        id: "ru",
        status: "live",
        code: "RU",
        name: { ru: "Русскоязычные", uk: "Російськомовні", en: "Russian Speakers", ko: "러시아어권" },
        sub: {
          ru: "31 урок по частым ошибкам русскоязычных учащихся: фонетика, грамматика, лексика и общение.",
          uk: "31 урок за частими помилками російськомовних учнів: фонетика, граматика, лексика та спілкування.",
          en: "31 targeted units addressing the most frequent pronunciation, grammar, vocabulary, and conversation errors for Russian speakers.",
          ko: "러시아어권 학습자가 자주 틀리는 발음·문법·어휘·대화 약점을 초급·중급·고급으로 나누어 집중 공부합니다."
        },
        units: ruUnits
      }
    ];
  }

  function trackLabel(tr) {
    if (tr === "phonology") return t().wkTrPhon;
    if (tr === "grammar") return t().wkTrGram;
    if (tr === "vocab") return t().wkTrVocab;
    if (tr === "pragmatics") return t().wkTrPrag;
    return tr;
  }

  function tierLabel(tier) {
    if (tier === "beginner") return t().wkBeg;
    if (tier === "intermediate") return t().wkInt;
    if (tier === "advanced") return t().wkAdv;
    return t().wkAllTiers;
  }

  function renderWeaknessClinic(root) {
    const reg = getWeaknessRegistry();
    const activeL1 = reg.find(r => r.id === state.weaknessL1) || reg[0];
    const units = activeL1.units || [];
    const doneCount = units.filter(u => state.weaknessDone && state.weaknessDone[u.id]).length;

    const tiers = [
      { id: "all", lbl: `${t().wkAllTiers} (${units.length})` },
      { id: "beginner", lbl: `${t().wkBeg} (${units.filter(u => u.tier === "beginner").length})` },
      { id: "intermediate", lbl: `${t().wkInt} (${units.filter(u => u.tier === "intermediate").length})` },
      { id: "advanced", lbl: `${t().wkAdv} (${units.filter(u => u.tier === "advanced").length})` }
    ];
    const tracks = [
      { id: "all", lbl: t().wkAllTracks },
      { id: "phonology", lbl: t().wkTrPhon },
      { id: "grammar", lbl: t().wkTrGram },
      { id: "vocab", lbl: t().wkTrVocab },
      { id: "pragmatics", lbl: t().wkTrPrag }
    ];

    const filtered = units.filter(u =>
      (state.weaknessTier === "all" || u.tier === state.weaknessTier) &&
      (state.weaknessTrack === "all" || u.track === state.weaknessTrack)
    );

    const tierGroups = state.weaknessTier === "all"
      ? ["beginner", "intermediate", "advanced"]
      : [state.weaknessTier];

    root.innerHTML = `
      <div class="wk-hero">
        <div class="wk-hero-top">
          <span class="pill" style="background:rgba(255,255,255,0.2);color:#fff;">${t().wkBadge}</span>
          ${activeL1.status === "live" ? `<span class="pill green">${t().wkDone}: ${doneCount} / ${units.length}</span>` : `<span class="pill warn">${t().soon}</span>`}
        </div>
        <h2>${t().wkTitle}</h2>
        <p>${L(activeL1.sub)}</p>
        <div class="wk-l1-row">
          ${reg.map(r => `
            <button class="wk-l1-chip ${r.id === activeL1.id ? "active" : ""}" data-wk-l1="${r.id}">
              <span class="wk-l1-code">${r.code}</span>
              <span>${L(r.name)}</span>
            </button>
          `).join("")}
        </div>
      </div>

      ${activeL1.status !== "live" ? `
        <div class="card" style="padding:20px;">
          <div class="section-title" style="margin-top:0;">
            <h2>${L(activeL1.name)}</h2>
            <span class="pill warn">${t().soon}</span>
          </div>
          <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:14px;">${L(activeL1.sub)}</p>
          <div class="wk-roadmap-list">
            ${(activeL1.preview || []).map(p => `
              <div class="wk-roadmap-item">
                <span class="pill">${tierLabel(p.tier)}</span>
                <span>${esc(p.ko)}</span>
              </div>
            `).join("")}
          </div>
        </div>
      ` : `
        <div class="tabs" style="margin-bottom:10px;">
          ${tiers.map(tr => `<button class="tab-btn ${state.weaknessTier === tr.id ? "active" : ""}" data-wk-tier="${tr.id}">${tr.lbl}</button>`).join("")}
        </div>
        <div class="wk-track-chips">
          ${tracks.map(tk => `<button class="wk-track-chip ${state.weaknessTrack === tk.id ? "active" : ""}" data-wk-track="${tk.id}">${tk.lbl}</button>`).join("")}
        </div>

        ${tierGroups.map(tg => {
          const list = filtered.filter(u => u.tier === tg);
          if (!list.length) return "";
          const tgDone = list.filter(u => state.weaknessDone && state.weaknessDone[u.id]).length;
          return `
            <div class="section-title" style="margin-top:18px;">
              <h2>${tierLabel(tg)}</h2>
              <span class="section-sub">${tgDone} / ${list.length}</span>
            </div>
            <div class="grid-2">
              ${list.map(u => {
                const isDone = Boolean(state.weaknessDone && state.weaknessDone[u.id]);
                return `
                  <div class="card clickable wk-unit-card ${isDone ? "wk-done-card" : ""}" data-open-wk="${u.id}">
                    <div class="wk-unit-head">
                      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                        <span class="wk-code-badge">${esc(u.code)}</span>
                        <span class="pill">${trackLabel(u.track)}</span>
                      </div>
                      ${isDone ? `<span class="pill green">${t().wkDone}</span>` : ""}
                    </div>
                    <h3 class="wk-unit-title" style="margin-bottom:0;">${esc(L(u.title))}</h3>
                  </div>
                `;
              }).join("")}
            </div>
          `;
        }).join("")}
      `}
    `;

    root.querySelectorAll("[data-wk-l1]").forEach(btn => {
      btn.onclick = () => { state.weaknessL1 = btn.dataset.wkL1; render(); };
    });
    root.querySelectorAll("[data-wk-tier]").forEach(btn => {
      btn.onclick = () => { state.weaknessTier = btn.dataset.wkTier; render(); };
    });
    root.querySelectorAll("[data-wk-track]").forEach(btn => {
      btn.onclick = () => { state.weaknessTrack = btn.dataset.wkTrack; render(); };
    });
    root.querySelectorAll("[data-open-wk]").forEach(card => {
      card.onclick = () => {
        state.wkQuizState = {};
        state.wkStep = 0;
        state.wkDetailOpen = false;
        state.wkQIdx = 0;
        if (card.dataset.openWk === "ru_p1") state.wkDiagPlace = "velar";
        state.subView = { type: "weaknessUnit", l1: activeL1.id, unitId: card.dataset.openWk };
        render();
      };
    });
  }

  // Interactive Side Cross-Section + Front Mouth View widget (shared with consonants/ lab)
  // mode: "plosive" (P-1 3-way contrast only) | "all" (all 19 consonants including nasals, liquid, fricative, glottal)
  function renderPlosiveDiagHtml(mode) {
    const showAll = (mode === "all");
    const isDark = state.theme === "dark";
    const lineCol = isDark ? "#e2deee" : "#3a3a3e";
    const mutedCol = isDark ? "#9f99b3" : "#7c778a";
    const bgCol = isDark ? "#1a1824" : "#ffffff";
    const tongueFill = isDark ? "rgba(239, 138, 148, 0.16)" : "rgba(239, 138, 148, 0.13)";
    const lipFillCol = isDark ? "rgba(235, 138, 152, 0.58)" : "rgba(238, 142, 156, 0.52)";
    const cavFillCol = isDark ? "#0d0a12" : "#3a222b";

    const plosivePlaces = [
      { id: "bilabial", lbl: "ㅂ · ㅃ · ㅍ", syls: ["바", "빠", "파"] },
      { id: "alveolar", lbl: "ㄷ · ㄸ · ㅌ", syls: ["다", "따", "타"] },
      { id: "velar", lbl: "ㄱ · ㄲ · ㅋ", syls: ["가", "까", "카"] },
      { id: "palatal", lbl: "ㅈ · ㅉ · ㅊ", syls: ["자", "짜", "차"] }
    ];
    const otherPlaces = [
      { id: "nasal", lbl: { ru: "ㅁ·ㄴ·ㅇ (нос)", uk: "ㅁ·ㄴ·ㅇ (ніс)", en: "ㅁ·ㄴ·ㅇ (nasal)", ko: "ㅁ·ㄴ·ㅇ (코소리)" }[state.lang] || "ㅁ·ㄴ·ㅇ" },
      { id: "fricative", lbl: { ru: "ㅅ·ㅆ (поток)", uk: "ㅅ·ㅆ (потік)", en: "ㅅ·ㅆ (breath)", ko: "ㅅ·ㅆ (스치는 숨)" }[state.lang] || "ㅅ·ㅆ" },
      { id: "liquid", lbl: { ru: "ㄹ (кончик)", uk: "ㄹ (кінчик)", en: "ㄹ (tap)", ko: "ㄹ (혀끝 톡)" }[state.lang] || "ㄹ" },
      { id: "glottal", lbl: { ru: "ㅎ (горло)", uk: "ㅎ (горло)", en: "ㅎ (throat)", ko: "ㅎ (목숨)" }[state.lang] || "ㅎ" }
    ];
    const validIds = (showAll ? [...plosivePlaces, ...otherPlaces] : plosivePlaces).map(p => p.id);
    const place = validIds.includes(state.wkDiagPlace) ? state.wkDiagPlace : "bilabial";
    const isPlosive = ["bilabial", "alveolar", "velar", "palatal"].includes(place);
    const ph = isPlosive ? (state.wkDiagPhase || 0) : 0;

    let typeList = [];
    if (isPlosive) {
      const curP = plosivePlaces.find(p => p.id === place) || plosivePlaces[0];
      typeList = [
        { id: "lax", ch: curP.syls[0], lbl: { ru: "Мягко", uk: "М'яко", en: "Soft", ko: "부드럽게" }[state.lang] || "Soft" },
        { id: "tense", ch: curP.syls[1], lbl: { ru: "Твёрдо", uk: "Твердо", en: "Tight", ko: "단단하게" }[state.lang] || "Tight" },
        { id: "asp", ch: curP.syls[2], lbl: { ru: "Сильный выдох", uk: "Сильний видих", en: "Strong breath", ko: "센 숨" }[state.lang] || "Strong" }
      ];
    } else if (place === "nasal") {
      typeList = [
        { id: "m", ch: "마", lbl: { ru: "ㅁ · губы+нос", uk: "ㅁ · губи+ніс", en: "ㅁ · lips+nose", ko: "ㅁ · 입술+코" }[state.lang] || "ㅁ" },
        { id: "n", ch: "나", lbl: { ru: "ㄴ · зубы+нос", uk: "ㄴ · зуби+ніс", en: "ㄴ · gum+nose", ko: "ㄴ · 잇몸+코" }[state.lang] || "ㄴ" },
        { id: "ng", ch: "앙", lbl: { ru: "-ㅇ · глубь+нос", uk: "-ㅇ · глиб+ніс", en: "-ㅇ · back+nose", ko: "-ㅇ · 뒤+코" }[state.lang] || "-ㅇ" }
      ];
    } else if (place === "fricative") {
      typeList = [
        { id: "s", ch: "사", lbl: { ru: "ㅅ · мягко", uk: "ㅅ · м'яко", en: "ㅅ · soft", ko: "ㅅ · 부드럽게" }[state.lang] || "ㅅ" },
        { id: "ss", ch: "싸", lbl: { ru: "ㅆ · напряжённо", uk: "ㅆ · напружено", en: "ㅆ · tight", ko: "ㅆ · 팽팽하게" }[state.lang] || "ㅆ" }
      ];
    } else if (place === "liquid") {
      typeList = [
        { id: "r", ch: "라", lbl: { ru: "ㄹ · лёгкий удар", uk: "ㄹ · легкий удар", en: "ㄹ · light tap", ko: "ㄹ · 가볍게 톡" }[state.lang] || "ㄹ" },
        { id: "l", ch: "알", lbl: { ru: "-ㄹ · патчим", uk: "-ㄹ · патчим", en: "-ㄹ · final L", ko: "-ㄹ · 받침" }[state.lang] || "-ㄹ" }
      ];
    } else {
      typeList = [
        { id: "h", ch: "하", lbl: { ru: "ㅎ · тёплый выдох", uk: "ㅎ · теплий видих", en: "ㅎ · warm breath", ko: "ㅎ · 목에서 숨" }[state.lang] || "ㅎ" }
      ];
    }
    const type = typeList.some(x => x.id === state.wkDiagType) ? state.wkDiagType : typeList[0].id;

    const lb = {
      ru: { alv: "Дёсны", velum: "Задн. нёбо", nose: "Нос", tongue: "Язык", side: "Вид сбоку (язык)", front: "Вид спереди (губы)", p0: "1. Закрыть", p1: "2. Выпустить воздух", anim: "▶ Движение", fShut: "Губы плотно сомкнуты", fRel: "Губы открываются", fAlv: "Кончик языка за зубами", fPal: "Узкая щель между зубами", fVel: "Язык поднят в глубине", fNasM: "Губы закрыты · звук через нос", fNasN: "Язык за зубами · звук через нос", fNasNg: "Язык в глубине · звук через нос", fFric: "Узкая щель · воздух скользит", fLiqR: "Кончик языка мягко касается", fLiqL: "Кончик языка прижат сверху", fGlot: "Рот открыт · тёплый выдох" },
      uk: { alv: "Ясна", velum: "Задн. піднебіння", nose: "Ніс", tongue: "Язик", side: "Вигляд збоку (язик)", front: "Вигляд спереду (губи)", p0: "1. Закрити", p1: "2. Випустити повітря", anim: "▶ Рух", fShut: "Губи щільно зімкнуті", fRel: "Губи відкриваються", fAlv: "Кінчик язика за зубами", fPal: "Вузька щілина між зубами", fVel: "Язик піднятий у глибині", fNasM: "Губи закриті · звук через ніс", fNasN: "Язик за зубами · звук через ніс", fNasNg: "Язик у глибині · звук через ніс", fFric: "Вузька щілина · повітря ковзає", fLiqR: "Кінчик язика м'яко торкається", fLiqL: "Кінчик язика притиснутий", fGlot: "Рот відкритий · теплий видих" },
      en: { alv: "Upper Gum", velum: "Back Roof", nose: "Nose", tongue: "Tongue", side: "Side View (Tongue)", front: "Front View (Lips)", p0: "1. Block Air", p1: "2. Release Breath", anim: "▶ Motion", fShut: "Both lips tightly closed", fRel: "Lips open to release", fAlv: "Tongue tip behind teeth", fPal: "Narrow gap between teeth", fVel: "Back of tongue raised", fNasM: "Lips closed · air through nose", fNasN: "Tip on gum · air through nose", fNasNg: "Back raised · air through nose", fFric: "Narrow gap · air slides out", fLiqR: "Tongue tip taps lightly", fLiqL: "Tongue tip held on gum", fGlot: "Mouth open · warm throat breath" },
      ko: { alv: "윗잇몸", velum: "입천장 뒤", nose: "코", tongue: "혀", side: "측면 단면도 (혀 위치)", front: "정면 입 모양 (입술 변화)", p0: "1. 막기", p1: "2. 터뜨리기", anim: "▶ 움직임 보기", fShut: "두 입술이 꽉 닫힘", fRel: "입술이 열리며 숨 터짐", fAlv: "혀끝이 윗니 뒤에 닿음", fPal: "치아 사이가 좁혀짐", fVel: "입 안쪽에서 혀 뒤가 올라감", fNasM: "입술을 닫고 코로 울림", fNasN: "혀끝을 대고 코로 울림", fNasNg: "혀 뒤를 올리고 코로 울림", fFric: "좁은 틈으로 바람이 스침", fLiqR: "혀끝이 윗잇몸을 가볍게 톡", fLiqL: "혀끝을 윗잇몸에 부드럽게 댐", fGlot: "입을 열고 목에서 숨 내쉼" }
    }[state.lang] || { alv: "윗잇몸", velum: "입천장 뒤", nose: "코", tongue: "혀", side: "측면", front: "정면", p0: "1. 막기", p1: "2. 터뜨리기", anim: "▶ 움직임", fShut: "두 입술 닫힘", fRel: "입술 열림", fAlv: "혀끝 닿음", fPal: "좁혀짐", fVel: "혀 뒤 올라감", fNasM: "코로 울림", fNasN: "코로 울림", fNasNg: "코로 울림", fFric: "바람 스침", fLiqR: "혀끝 톡", fLiqL: "혀끝 댐", fGlot: "목에서 숨" };

    const mannerTip = {
      m: { ru: "Сомкните губы как для «м» — воздух свободно выходит через нос.", uk: "Зімкніть губи як для «м» — повітря вільно виходить через ніс.", en: "Close both lips gently and let the hum flow out through your nose.", ko: "두 입술을 가볍게 닫고 소리가 코로 부드럽게 울리게 내세요." },
      n: { ru: "Прижмите кончик языка к дёснам за верхними зубами, воздух идёт через нос.", uk: "Притисніть кінчик язика до ясен за верхніми зубами, повітря йде через ніс.", en: "Touch your tongue tip behind the upper teeth and let air flow through your nose.", ko: "혀끝을 윗잇몸에 가볍게 대고 공기가 코로 빠져나가게 하세요." },
      ng: { ru: "В начале слога ㅇ немой, а в конце (патчим) задняя часть языка поднимается и звук идёт в нос.", uk: "На початку складу ㅇ німий, а в кінці (патчим) задня частина язика піднімається і звук іде в ніс.", en: "Silent at the start of a syllable; at the end, raise the back of your tongue and hum through the nose.", ko: "첫소리 ㅇ은 소리가 없고, 받침 ㅇ은 혀 뒤를 입천장에 대고 코로 울립니다." },
      s: { ru: "Не смыкайте язык полностью: оставьте узкую щель у верхних зубов и мягко выдохните.", uk: "Не змикайте язик повністю: залиште вузьку щілину біля верхніх зубів і м'яко видихніть.", en: "Don't block the air completely — leave a tiny gap near the upper teeth and let air slide out softly.", ko: "혀끝을 윗잇몸 가까이에 두고 좁은 틈 사이로 부드럽게 바람을 내보내세요." },
      ss: { ru: "Напрягите язык и выпустите более резкую, плотную струю воздуха через узкую щель.", uk: "Напружте язик і випустіть різкіший, щільніший струмінь повітря крізь вузьку щілину.", en: "Tighten the tongue near the teeth for a sharper, crisper hiss.", ko: "혀에 힘을 주어 좁은 틈으로 더 날카롭고 팽팽하게 숨을 스치세요." },
      r: { ru: "Между гласными кончик языка один раз легко касается дёсен — без русского раскатистого «р».", uk: "Між голосними кінчик язика один раз легко торкається ясен — без розкотистого «р».", en: "Between vowels, tap the tongue tip lightly once against the upper gum.", ko: "모음 사이에서는 혀끝이 윗잇몸을 아주 가볍게 한 번 '톡' 치고 지나갑니다." },
      l: { ru: "В конце слога (патчим) кончик языка мягко прижимается к верхним дёснам (как мягкое «ль»).", uk: "У кінці складу (патчим) кінчик язика м'яко притискається до верхніх ясен (як м'яке «ль»).", en: "At the end of a syllable, rest the tongue tip smoothly on the upper gum like a light 'L'.", ko: "받침 ㄹ은 혀끝을 윗잇몸에 부드럽게 대고 혀 양옆으로 소리를 흘려보냅니다." },
      h: { ru: "Во рту нет преграды — просто откройте рот и выдохните тёплый воздух из горла.", uk: "У роті немає перепони — просто відкрийте рот і видихніть тепле повітря з горла.", en: "No blockage inside the mouth — just open naturally and breathe warm air from your throat.", ko: "입 안을 막지 않고 편하게 연 상태에서 목구멍에서 따뜻한 숨을 내쉬세요." }
    }[type];

    const isShut = ((place === "bilabial" && ph === 0) || (place === "nasal" && type === "m"));
    const isNarrow = ((place === "palatal" && ph === 0) || place === "fricative");
    const isRelease = (isPlosive && ph === 1);
    const jawDy = isShut ? -16 : (place === "glottal" ? 6 : (isRelease ? 4 : -4));
    const ty = 246 + jawDy;

    let tongueLine = "", tongueArea = "", contactHighlight = "", airflowSvg = "";
    const nasalArrow = `<g fill="none" stroke="#0d9488" stroke-linecap="round" stroke-linejoin="round"><path d="M 264 252 C 266 202, 246 146, 190 138 C 142 132, 98 148, 34 174" stroke-width="3.2" stroke-dasharray="6 4"/><path d="M 46 161 L 32 175 L 50 179" stroke-width="3.2"/></g>`;

    if (place === "velar" || (place === "nasal" && type === "ng")) {
      const peakY = ph === 0 ? 201 : 222;
      tongueLine = `M 108 ${ty} C 138 ${ty + 2}, 168 ${peakY + 18}, 210 ${peakY} C 238 ${peakY - 4}, 256 ${peakY + 28}, 266 ${ty + 26}`;
      tongueArea = `${tongueLine} L 258 ${ty + 34} C 216 ${ty + 18}, 156 ${ty + 18}, 118 ${ty + 14} Z`;
      if (ph === 0) contactHighlight = `<circle cx="210" cy="200" r="6.5" fill="${place === "nasal" ? "#0d9488" : "#e5484d"}" opacity="0.92"/><circle cx="210" cy="200" r="12.5" fill="none" stroke="${place === "nasal" ? "#0d9488" : "#e5484d"}" stroke-width="2" stroke-dasharray="3 2.5"/>`;
      if (place === "nasal") airflowSvg = nasalArrow;
    } else if (place === "alveolar" || (place === "nasal" && type === "n")) {
      const tipY = ph === 0 ? 194 : 218;
      tongueLine = `M 114 ${tipY} C 132 ${tipY + 4}, 154 ${ty - 10}, 204 ${ty - 8} C 240 ${ty - 8}, 256 ${ty + 10}, 266 ${ty + 26}`;
      tongueArea = `${tongueLine} L 258 ${ty + 34} C 216 ${ty + 18}, 156 ${ty + 18}, 118 ${ty + 14} Z`;
      if (ph === 0) contactHighlight = `<circle cx="118" cy="193" r="6.5" fill="${place === "nasal" ? "#0d9488" : "#e5484d"}" opacity="0.92"/><circle cx="118" cy="193" r="12.5" fill="none" stroke="${place === "nasal" ? "#0d9488" : "#e5484d"}" stroke-width="2" stroke-dasharray="3 2.5"/>`;
      if (place === "nasal") airflowSvg = nasalArrow;
    } else if (place === "palatal") {
      const bladeY = ph === 0 ? 199 : 218;
      tongueLine = `M 108 ${ty - 4} C 126 ${bladeY + 12}, 144 ${bladeY - 4}, 166 ${bladeY} C 204 ${bladeY + 10}, 248 ${ty + 4}, 266 ${ty + 26}`;
      tongueArea = `${tongueLine} L 258 ${ty + 34} C 216 ${ty + 18}, 156 ${ty + 18}, 118 ${ty + 14} Z`;
      if (ph === 0) contactHighlight = `<circle cx="154" cy="198" r="6.5" fill="#e5484d" opacity="0.92"/><circle cx="154" cy="198" r="12.5" fill="none" stroke="#e5484d" stroke-width="2" stroke-dasharray="3 2.5"/>`;
    } else if (place === "fricative") {
      const tipY = 205;
      tongueLine = `M 114 ${tipY} C 134 ${tipY + 4}, 158 ${ty - 12}, 206 ${ty - 10} C 240 ${ty - 8}, 256 ${ty + 10}, 266 ${ty + 26}`;
      tongueArea = `${tongueLine} L 258 ${ty + 34} C 216 ${ty + 18}, 156 ${ty + 18}, 118 ${ty + 14} Z`;
      const fCol = type === "ss" ? "#d97706" : "#248a63";
      contactHighlight = `<circle cx="118" cy="201" r="9.5" fill="none" stroke="${fCol}" stroke-width="2" stroke-dasharray="3 2.5"/>`;
      airflowSvg = `<g fill="none" stroke="${fCol}" stroke-linecap="round" stroke-linejoin="round"><path d="M 262 246 C 242 216, 212 200, 150 202 C 122 203, 94 214, 34 238" stroke-width="${type === "ss" ? "3.4" : "2.8"}" stroke-dasharray="${type === "ss" ? "none" : "6 4"}"/><path d="M 46 225 L 32 239 L 50 242" stroke-width="${type === "ss" ? "3.4" : "2.8"}"/></g>`;
    } else if (place === "liquid") {
      const tipY = type === "l" ? 194 : 198;
      tongueLine = `M 122 ${tipY} C 134 ${tipY + 12}, 158 ${ty - 8}, 206 ${ty - 8} C 240 ${ty - 8}, 256 ${ty + 10}, 266 ${ty + 26}`;
      tongueArea = `${tongueLine} L 258 ${ty + 34} C 216 ${ty + 18}, 156 ${ty + 18}, 118 ${ty + 14} Z`;
      contactHighlight = `<circle cx="123" cy="${tipY}" r="5.5" fill="#7c5cbf" opacity="0.92"/><path d="M 114 212 Q 112 200, 120 194" fill="none" stroke="#7c5cbf" stroke-width="2.2" stroke-dasharray="3 2"/>`;
      airflowSvg = `<g fill="none" stroke="#7c5cbf" stroke-linecap="round" stroke-linejoin="round"><path d="M 260 248 C 236 220, 198 206, 146 212 C 116 216, 86 224, 48 238" stroke-width="2.6" stroke-dasharray="6 4"/><path d="M 59 227 L 46 239 L 63 241" stroke-width="2.6"/></g>`;
    } else if (place === "glottal") {
      tongueLine = `M 108 ${ty + 2} C 144 ${ty + 4}, 186 ${ty - 6}, 220 ${ty - 2} C 244 ${ty + 2}, 258 ${ty + 14}, 266 ${ty + 26}`;
      tongueArea = `${tongueLine} L 258 ${ty + 34} C 216 ${ty + 18}, 156 ${ty + 18}, 118 ${ty + 14} Z`;
      contactHighlight = `<circle cx="256" cy="248" r="7" fill="#e5484d" opacity="0.32"/><circle cx="256" cy="248" r="13" fill="none" stroke="#e5484d" stroke-width="1.8" stroke-dasharray="3 2.5"/>`;
      airflowSvg = `<g fill="none" stroke="#e5484d" stroke-linecap="round" stroke-linejoin="round"><path d="M 262 256 C 244 224, 218 208, 178 210 C 134 212, 88 224, 28 248" stroke-width="3.6" stroke-dasharray="7 4"/><path d="M 40 234 L 26 249 L 45 252" stroke-width="3.6"/></g>`;
    } else {
      tongueLine = `M 108 ${ty} C 144 ${ty - 2}, 186 ${ty - 14}, 220 ${ty - 10} C 244 ${ty - 6}, 258 ${ty + 10}, 266 ${ty + 26}`;
      tongueArea = `${tongueLine} L 258 ${ty + 34} C 216 ${ty + 18}, 156 ${ty + 18}, 118 ${ty + 14} Z`;
      if (ph === 0) contactHighlight = `<circle cx="72" cy="200" r="6.5" fill="${place === "nasal" ? "#0d9488" : "#e5484d"}" opacity="0.92"/><circle cx="72" cy="200" r="12.5" fill="none" stroke="${place === "nasal" ? "#0d9488" : "#e5484d"}" stroke-width="2" stroke-dasharray="3 2.5"/>`;
      if (place === "nasal") airflowSvg = nasalArrow;
    }

    if (isRelease) {
      if (type === "asp") {
        airflowSvg = `<g fill="none" stroke="#e5484d" stroke-linecap="round" stroke-linejoin="round"><path d="M 266 246 C 248 218, 232 200, 210 200 C 168 200, 122 214, 14 256" stroke-width="4.2"/><path d="M 24 240 L 12 257 L 32 260" stroke-width="4.2"/></g>`;
      } else if (type === "lax") {
        airflowSvg = `<g fill="none" stroke="#248a63" stroke-linecap="round" stroke-linejoin="round"><path d="M 266 246 C 248 220, 232 202, 210 202 C 170 202, 128 216, 48 242" stroke-width="3.2" stroke-dasharray="7 4"/><path d="M 59 229 L 46 243 L 64 246" stroke-width="3.2"/></g>`;
      } else {
        airflowSvg = `<g fill="none" stroke="#d97706" stroke-linecap="round" stroke-linejoin="round"><path d="M 262 246 C 246 222, 230 204, 210 204 C 174 204, 140 212, 92 226" stroke-width="2.8"/><path d="M 103 216 L 90 227 L 106 230" stroke-width="2.8"/></g>`;
      }
    }

    const mx = 205, my = 404;
    const mw = isNarrow ? 45 : (isShut ? 43 : (isRelease ? 44 : 43));
    const openH = isShut ? 0 : (isNarrow ? 11 : (place === "glottal" ? 28 : (isRelease ? 32 : 18)));
    let mouthOverlay = "";
    if (isShut) {
      const shutLineCol = place === "nasal" ? "#0d9488" : "#e5484d";
      mouthOverlay = `
        <path d="M ${mx - mw} ${my} C ${mx - 24} ${my - 3}, ${mx - 12} ${my - 6}, ${mx - 5} ${my - 5} Q ${mx} ${my - 3.2}, ${mx + 5} ${my - 5} C ${mx + 12} ${my - 6}, ${mx + 24} ${my - 3}, ${mx + mw} ${my} Q ${mx} ${my + 1.5}, ${mx - mw} ${my} Z" fill="${lipFillCol}" stroke="${lineCol}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M ${mx - mw} ${my} Q ${mx} ${my + 1.5}, ${mx + mw} ${my} C ${mx + 24} ${my + 7}, ${mx + 11} ${my + 8.5}, ${mx} ${my + 8.5} C ${mx - 11} ${my + 8.5}, ${mx - 24} ${my + 7}, ${mx - mw} ${my} Z" fill="${lipFillCol}" stroke="${lineCol}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M ${mx - mw + 2} ${my} Q ${mx} ${my + 1.2}, ${mx + mw - 2} ${my}" fill="none" stroke="${shutLineCol}" stroke-width="2.6" stroke-linecap="round"/>
      `;
    } else {
      const topY = my - openH * 0.42;
      const botY = my + openH * 0.58;
      const toothH = Math.min(11, Math.max(5, openH * 0.36));
      const cavPath = `M ${mx - mw + 3} ${my} Q ${mx} ${topY - 1}, ${mx + mw - 3} ${my} Q ${mx} ${botY + 1}, ${mx - mw + 3} ${my} Z`;
      const showTipUp = ((place === "alveolar" && ph === 0) || (place === "nasal" && type === "n") || place === "liquid");
      const showBackUp = ((place === "velar" && ph === 0) || (place === "nasal" && type === "ng"));
      const clipInt = showTipUp
        ? `<path d="M ${mx - 28} ${botY + 4} C ${mx - 20} ${topY + 8}, ${mx + 20} ${topY + 8}, ${mx + 28} ${botY + 4} Z" fill="#f08f9b"/><path d="M ${mx - 16} ${topY + 10} Q ${mx} ${topY + 6}, ${mx + 16} ${topY + 10}" fill="none" stroke="${place === "nasal" ? "#0d9488" : (place === "liquid" ? "#7c5cbf" : "#e5484d")}" stroke-width="2.4" stroke-linecap="round"/>`
        : showBackUp
        ? `<ellipse cx="${mx}" cy="${my + 3}" rx="23" ry="${Math.max(5.5, openH * 0.35)}" fill="#d97580"/>`
        : isNarrow
        ? `<path d="M ${mx - 25} ${botY + 2} Q ${mx} ${topY + 6.5}, ${mx + 25} ${botY + 2} Z" fill="#f08f9b"/>`
        : `<path d="M ${mx - 28} ${botY + 4} C ${mx - 18} ${botY - 11}, ${mx + 18} ${botY - 11}, ${mx + 28} ${botY + 4} Z" fill="#f08f9b"/>`;
      mouthOverlay = `
        <defs><clipPath id="wkMouthClip"><path d="${cavPath}"/></clipPath></defs>
        <path d="${cavPath}" fill="${cavFillCol}"/>
        <g clip-path="url(#wkMouthClip)">${clipInt}<rect x="${mx - 31}" y="${topY - 2}" width="62" height="${toothH + 2}" rx="3" fill="#ffffff"/></g>
        <path d="M ${mx - mw} ${my} C ${mx - 24} ${topY - 3}, ${mx - 12} ${topY - 6}, ${mx - 5} ${topY - 5} Q ${mx} ${topY - 3.2}, ${mx + 5} ${topY - 5} C ${mx + 12} ${topY - 6}, ${mx + 24} ${topY - 3}, ${mx + mw} ${my} Q ${mx} ${topY - 1}, ${mx - mw} ${my} Z" fill="${lipFillCol}" stroke="${lineCol}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M ${mx - mw} ${my} Q ${mx} ${botY + 1}, ${mx + mw} ${my} C ${mx + 24} ${botY + 7}, ${mx + 11} ${botY + 8.5}, ${mx} ${botY + 8.5} C ${mx - 11} ${botY + 8.5}, ${mx - 24} ${botY + 7}, ${mx - mw} ${my} Z" fill="${lipFillCol}" stroke="${lineCol}" stroke-width="1.5" stroke-linejoin="round"/>
      `;
    }
    const frontCaption = place === "nasal"
      ? (type === "m" ? lb.fNasM : type === "n" ? lb.fNasN : lb.fNasNg)
      : place === "fricative" ? lb.fFric
      : place === "liquid" ? (type === "l" ? lb.fLiqL : lb.fLiqR)
      : place === "glottal" ? lb.fGlot
      : (isShut ? lb.fShut : isRelease ? lb.fRel : (place === "alveolar" ? lb.fAlv : place === "palatal" ? lb.fPal : lb.fVel));

    return `
      <div class="wk-diag-widget">
        <div class="wk-dw-controls">
          <div class="wk-dw-row">
            ${plosivePlaces.map(p => `<button class="wk-dw-chip ${p.id === place ? "active" : ""}" data-dw-place="${p.id}">${p.lbl}</button>`).join("")}
          </div>
          ${showAll ? `
            <div class="wk-dw-row">
              ${otherPlaces.map(p => `<button class="wk-dw-chip ${p.id === place ? "active" : ""}" data-dw-place="${p.id}">${esc(p.lbl)}</button>`).join("")}
            </div>
          ` : ""}
          <div class="wk-dw-row">
            ${typeList.map(tp => `<button class="wk-dw-syl ${tp.id === type ? "active" : ""}" data-dw-type="${tp.id}" data-dw-say="${tp.ch}"><strong>${tp.ch}</strong> <span>${esc(tp.lbl)}</span></button>`).join("")}
          </div>
          ${isPlosive ? `
            <div class="wk-dw-row wk-dw-phase-row" style="justify-content:space-between;">
              <div style="display:flex;gap:5px;">
                <button class="wk-dw-chip ${ph === 0 ? "active" : ""}" data-dw-ph="0">${esc(lb.p0)}</button>
                <button class="wk-dw-chip ${ph === 1 ? "active" : ""}" data-dw-ph="1">${esc(lb.p1)}</button>
              </div>
              <button class="mini-btn active" id="wkDwAnimBtn">${esc(lb.anim)}</button>
            </div>
          ` : (mannerTip ? `<div class="wk-dw-tip">${esc(L(mannerTip))}</div>` : "")}
        </div>
        <div class="wk-dw-grid">
          <div class="wk-dw-pane">
            <div class="wk-dw-lbl">${esc(lb.side)}</div>
            <svg class="wk-dw-svg" viewBox="0 10 320 332" preserveAspectRatio="xMidYMid meet">
              <rect x="0" y="10" width="320" height="332" rx="14" fill="${bgCol}" />
              <g fill="none" stroke="${lineCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M 102 24 C 92 52, 82 72, 84 88 C 86 99, 78 110, 62 128 C 48 144, 42 152, 50 160 C 57 166, 70 165, 76 172 C 80 177, 74 184, 67 190 C 63 194, 70 199, 80 200 C 87 201, 91 204, 92 208"/>
                <path d="M 65 161 C 72 159, 80 161, 84 166" stroke-width="2.4"/>
                <path d="M 94 148 C 104 152, 104 166, 90 170" stroke-width="2.2"/>
                <path d="M 92 208 C 89 216, 94 221, 100 221 C 106 221, 107 215, 105 208 C 103 200, 110 192, 122 192 C 134 192, 146 202, 174 202 C 198 202, 218 199, 234 206 C 246 211, 254 220, 258 232"/>
              </g>
              ${isShut ? `
                <g fill="none" stroke="${lineCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M 106 232 C 104 222, 95 222, 91 228 C 87 224, 84 205, 72 200 C 64 204, 65 216, 76 226 C 83 234, 79 254, 79 270 C 78 286, 96 294, 124 292 C 166 288, 214 282, 244 288 C 254 290, 260 296, 264 304"/>
                  <path d="M 106 232 C 109 248, 120 256, 148 256 C 188 256, 230 256, 260 272" stroke-width="2.6"/>
                </g>
              ` : `
                <g transform="translate(0, ${jawDy})" fill="none" stroke="${lineCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M 106 244 C 104 234, 95 234, 91 242 C 87 250, 86 254, 77 259 C 69 264, 70 270, 78 275 C 85 279, 80 288, 79 296 C 78 309, 96 315, 124 312 C 166 308, 214 302, 244 307 C 254 309, 260 315, 264 322"/>
                  <path d="M 106 244 C 109 260, 120 268, 148 268 C 188 268, 230 268, 260 284" stroke-width="2.6"/>
                </g>
              `}
              <path d="${tongueArea}" fill="${tongueFill}" stroke="none"/>
              <path d="${tongueLine}" fill="none" stroke="${lineCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              ${contactHighlight}
              ${airflowSvg}
              ${place === "nasal" ? `<text x="150" y="130" font-size="11" font-weight="800" fill="#0d9488">${esc(lb.nose)}</text>` : ""}
              <text x="110" y="182" font-size="10.5" font-weight="700" fill="${mutedCol}">${esc(lb.alv)}</text>
              <text x="196" y="188" font-size="10.5" font-weight="700" fill="${mutedCol}">${esc(lb.velum)}</text>
              <text x="166" y="${262 + Math.round(jawDy * 0.6)}" font-size="11" font-weight="800" fill="#c94f5d">${esc(lb.tongue)}</text>
            </svg>
          </div>
          <div class="wk-dw-pane">
            <div class="wk-dw-lbl">${esc(lb.front)}</div>
            <svg class="wk-dw-svg" viewBox="52 322 306 244" preserveAspectRatio="xMidYMid meet">
              <rect x="52" y="322" width="306" height="244" rx="14" fill="${bgCol}" />
              <g fill="none" stroke="${lineCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M 74 335 C 78 355, 84 378, 95 395 C 102 405, 114 416, 130 430 C 147 445, 166 460, 186 471 C 197 477, 213 477, 224 471 C 244 460, 263 445, 280 430 C 296 416, 308 405, 315 395 C 326 378, 332 355, 336 335"/>
                <path d="M 114 418 C 116 446, 114 478, 106 502 C 102 513, 98 520, 94 526" stroke-width="2.8"/>
                <path d="M 296 418 C 294 446, 296 478, 304 502 C 308 513, 312 520, 316 526" stroke-width="2.8"/>
                <path d="M 192 360 Q 197 357, 201 362" stroke-width="2.8"/>
                <path d="M 218 360 Q 213 357, 209 362" stroke-width="2.8"/>
              </g>
              ${mouthOverlay}
              <text x="205" y="553" text-anchor="middle" font-size="13.5" font-weight="800" fill="${place === "nasal" ? "#0d9488" : (isShut ? "#e5484d" : "#7c5cbf")}">${esc(frontCaption)}</text>
            </svg>
          </div>
        </div>
      </div>
    `;
  }

  // Interactive Side Cross-Section + Front Mouth View widget for 8 Pure Vowels (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ)
  function renderVowelDiagHtml() {
    const v = state.hgVowelDiag || "ㅏ";
    const isDark = state.theme === "dark";
    const lineCol = isDark ? "#e2deee" : "#3a3a3e";
    const mutedCol = isDark ? "#9f99b3" : "#7c778a";
    const bgCol = isDark ? "#1a1824" : "#ffffff";
    const tongueFill = isDark ? "rgba(239, 138, 148, 0.16)" : "rgba(239, 138, 148, 0.13)";
    const lipFillCol = isDark ? "rgba(235, 138, 152, 0.58)" : "rgba(238, 142, 156, 0.52)";
    const cavFillCol = isDark ? "#0d0a12" : "#3a222b";

    const vMap = {
      "ㅏ": { read: "아", audio: "audio/jamo_clean/mf_v_a.mp3", jawDy: 12, px: 176, py: 254, round: false, mw: 41, openH: 40,
        tip: { ru: "Откройте рот широко, язык лежит низко", uk: "Відкрийте рот широко, язик лежить низько", en: "Open your mouth wide and keep your tongue low", ko: "입을 크게 벌리고 혀를 아래로 편하게 두세요" },
        fCap: { ru: "Рот широко открыт", uk: "Рот широко відкритий", en: "Mouth wide open", ko: "입을 크게 벌림" } },
      "ㅓ": { read: "어", audio: "audio/jamo_clean/mf_v_eo.mp3", jawDy: 6, px: 206, py: 234, round: false, mw: 37, openH: 28,
        tip: { ru: "Не округляйте губы — просто расслабленно приоткройте рот", uk: "Не округлюйте губи — просто розслаблено прочиніть рот", en: "Keep your lips relaxed and unrounded (not like 'o')", ko: "입술을 둥글게 말지 말고 편하게 벌리세요" },
        fCap: { ru: "Губы расслаблены (не кругом)", uk: "Губи розслаблені (не колом)", en: "Relaxed & unrounded", ko: "입술 힘 빼고 벌림 (둥글지 않게)" } },
      "ㅗ": { read: "오", audio: "audio/jamo_clean/mf_v_o.mp3", jawDy: -1, px: 210, py: 220, round: true, rx: 16, ry: 14,
        tip: { ru: "Вытяните губы вперёд маленьким кружком", uk: "Витягніть губи вперед маленьким кружечком", en: "Round your lips forward into a small circle", ko: "입술을 작고 동그랗게 앞으로 모아 주세요" },
        fCap: { ru: "Губы собраны кружком", uk: "Губи зібрані кружечком", en: "Lips rounded in a circle", ko: "입술을 동그랗게 모음" } },
      "ㅜ": { read: "우", audio: "audio/jamo_clean/mf_v_u.mp3", jawDy: -7, px: 212, py: 206, round: true, rx: 11, ry: 9,
        tip: { ru: "Сложите губы ещё уже, чем для ㅗ, трубочкой", uk: "Складіть губи ще вужче, ніж для ㅗ, трубочкою", en: "Pucker your lips even tighter than ㅗ", ko: "입술을 ㅗ보다 더 작고 뾰족하게 모으세요" },
        fCap: { ru: "Губы узкой трубочкой", uk: "Губи вузькою трубочкою", en: "Tightly puckered lips", ko: "입술을 아주 작게 모음" } },
      "ㅡ": { read: "으", audio: "audio/jamo_clean/mf_v_eu.mp3", jawDy: -9, px: 208, py: 208, round: false, mw: 48, openH: 9,
        tip: { ru: "Растяните губы плоско в стороны, не вытягивая вперёд", uk: "Розтягніть губи пласко в боки, не витягуючи вперед", en: "Pull your lips flat sideways without rounding", ko: "입술을 둥글게 말지 말고 옆으로 평평하게 당기세요" },
        fCap: { ru: "Губы плоско в стороны", uk: "Губи пласко в боки", en: "Lips stretched flat sideways", ko: "입술을 옆으로 평평하게 당김" } },
      "ㅣ": { read: "이", audio: "audio/jamo_clean/mf_v_i.mp3", jawDy: -8, px: 140, py: 207, round: false, mw: 47, openH: 15,
        tip: { ru: "Растяните уголки губ в улыбку, язык высоко спереди", uk: "Розтягніть кутики губ в усмішку, язик високо спереду", en: "Stretch corners into a smile, tongue high in front", ko: "입꼬리를 옆으로 당기고 혀를 앞쪽 위로 올리세요" },
        fCap: { ru: "Уголки губ в стороны", uk: "Кутики губ у боки", en: "Wide smile shape", ko: "입꼬리를 옆으로 당김" } },
      "ㅐ": { read: "애", audio: "audio/jamo_clean/mf_v_ae.mp3", jawDy: 4, px: 146, py: 232, round: false, mw: 44, openH: 28,
        tip: { ru: "Приоткройте рот средне, язык ближе к передним зубам", uk: "Прочиніть рот середньо, язик ближче до передніх зубів", en: "Open moderately with your tongue toward the front", ko: "입을 중간 정도로 벌리고 혀를 앞쪽에 두세요" },
        fCap: { ru: "Средне открытый рот", uk: "Середньо відкритий рот", en: "Medium front opening", ko: "입을 중간 정도로 벌림" } },
      "ㅔ": { read: "에", audio: "audio/jamo_clean/mf_v_e.mp3", jawDy: -2, px: 144, py: 220, round: false, mw: 42, openH: 18,
        tip: { ru: "Откройте рот чуть меньше, чем для ㅐ, звук лёгкий", uk: "Відкрийте рот трохи менше, ніж для ㅐ, звук легкий", en: "Open slightly less than ㅐ for a crisp front sound", ko: "ㅐ보다 입을 조금 덜 벌리고 가볍게 소리 내세요" },
        fCap: { ru: "Чуть уже, чем ㅐ", uk: "Трохи вужче, ніж ㅐ", en: "Slightly narrower than ㅐ", ko: "ㅐ보다 조금 덜 벌림" } }
    };
    const vowels = ["ㅏ", "ㅓ", "ㅗ", "ㅜ", "ㅡ", "ㅣ", "ㅐ", "ㅔ"];
    const cur = vMap[v] || vMap["ㅏ"];
    const lb = {
      ru: { title: "Форма рта и положение языка (нажмите на гласную)", side: "Вид сбоку (язык)", front: "Вид спереди (губы)", frontLbl: "Перед", backLbl: "Зад", tongue: "Язык" },
      uk: { title: "Форма рота і положення язика (натисніть на голосний)", side: "Вигляд збоку (язик)", front: "Вигляд спереду (губи)", frontLbl: "Перед", backLbl: "Зад", tongue: "Язик" },
      en: { title: "Mouth Shape & Tongue Position (tap a vowel)", side: "Side View (Tongue)", front: "Front View (Lips)", frontLbl: "Front", backLbl: "Back", tongue: "Tongue" },
      ko: { title: "모음별 입 모양과 혀 위치 (모음을 눌러 보세요)", side: "측면 단면도 (혀 위치)", front: "정면 입 모양 (입술)", frontLbl: "앞쪽", backLbl: "뒤쪽", tongue: "혀" }
    }[state.lang] || { title: "모음별 입 모양과 혀 위치", side: "측면", front: "정면", frontLbl: "앞쪽", backLbl: "뒤쪽", tongue: "혀" };

    const ty = 246 + cur.jawDy;
    const isFront = cur.px < 165;
    const isBack = cur.px > 190;
    const tongueLine = isFront
      ? `M 108 ${ty - 6} C 122 ${cur.py + 8}, 130 ${cur.py - 2}, ${cur.px} ${cur.py} C 176 ${cur.py + 12}, 228 ${ty - 4}, 266 ${ty + 24}`
      : isBack
      ? `M 108 ${ty} C 142 ${ty + 2}, 172 ${cur.py + 18}, ${cur.px} ${cur.py} C 238 ${cur.py - 2}, 256 ${cur.py + 26}, 266 ${ty + 24}`
      : `M 108 ${ty} C 144 ${ty + 4}, 182 ${cur.py}, 220 ${ty - 2} C 244 ${ty}, 258 ${ty + 12}, 266 ${ty + 24}`;
    const tongueArea = `${tongueLine} L 258 ${ty + 34} C 216 ${ty + 18}, 156 ${ty + 18}, 118 ${ty + 14} Z`;

    const upperProfile = cur.round
      ? `M 102 24 C 92 52, 82 72, 84 88 C 86 99, 78 110, 62 128 C 48 144, 42 152, 50 160 C 57 166, 70 165, 76 172 C 79 178, 66 184, 56 190 C 51 194, 59 201, 74 202 C 84 203, 91 205, 92 208`
      : `M 102 24 C 92 52, 82 72, 84 88 C 86 99, 78 110, 62 128 C 48 144, 42 152, 50 160 C 57 166, 70 165, 76 172 C 80 177, 74 184, 67 190 C 63 194, 70 199, 80 200 C 87 201, 91 204, 92 208`;
    const lowerProfile = cur.round
      ? `M 106 244 C 104 234, 95 234, 91 242 C 87 248, 76 250, 62 254 C 55 258, 57 268, 70 274 C 81 279, 80 288, 79 296 C 78 309, 96 315, 124 312 C 166 308, 214 302, 244 307 C 254 309, 260 315, 264 322`
      : `M 106 244 C 104 234, 95 234, 91 242 C 87 250, 86 254, 77 259 C 69 264, 70 270, 78 275 C 85 279, 80 288, 79 296 C 78 309, 96 315, 124 312 C 166 308, 214 302, 244 307 C 254 309, 260 315, 264 322`;

    const mx = 205, my = 404;
    let mouthOverlay = "";
    if (cur.round) {
      const rx = cur.rx, ry = cur.ry;
      mouthOverlay = `
        <ellipse cx="${mx}" cy="${my}" rx="${rx + 8}" ry="${ry + 7}" fill="${lipFillCol}" stroke="${lineCol}" stroke-width="1.5"/>
        <ellipse cx="${mx}" cy="${my}" rx="${rx}" ry="${ry}" fill="${cavFillCol}" stroke="${lineCol}" stroke-width="1.3"/>
      `;
    } else {
      const mw = cur.mw, openH = cur.openH;
      const topY = my - openH * 0.42;
      const botY = my + openH * 0.58;
      const toothH = Math.min(11, Math.max(4, openH * 0.34));
      const cavPath = `M ${mx - mw + 3} ${my} Q ${mx} ${topY - 1}, ${mx + mw - 3} ${my} Q ${mx} ${botY + 1}, ${mx - mw + 3} ${my} Z`;
      mouthOverlay = `
        <defs><clipPath id="wkVowelClip"><path d="${cavPath}"/></clipPath></defs>
        <path d="${cavPath}" fill="${cavFillCol}"/>
        <g clip-path="url(#wkVowelClip)">
          <path d="M ${mx - 28} ${botY + 4} C ${mx - 18} ${botY - 10}, ${mx + 18} ${botY - 10}, ${mx + 28} ${botY + 4} Z" fill="#f08f9b"/>
          <rect x="${mx - 31}" y="${topY - 2}" width="62" height="${toothH + 2}" rx="3" fill="#ffffff"/>
        </g>
        <path d="M ${mx - mw} ${my} C ${mx - 24} ${topY - 3}, ${mx - 12} ${topY - 6}, ${mx - 5} ${topY - 5} Q ${mx} ${topY - 3.2}, ${mx + 5} ${topY - 5} C ${mx + 12} ${topY - 6}, ${mx + 24} ${topY - 3}, ${mx + mw} ${my} Q ${mx} ${topY - 1}, ${mx - mw} ${my} Z" fill="${lipFillCol}" stroke="${lineCol}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M ${mx - mw} ${my} Q ${mx} ${botY + 1}, ${mx + mw} ${my} C ${mx + 24} ${botY + 7}, ${mx + 11} ${botY + 8.5}, ${mx} ${botY + 8.5} C ${mx - 11} ${botY + 8.5}, ${mx - 24} ${botY + 7}, ${mx - mw} ${my} Z" fill="${lipFillCol}" stroke="${lineCol}" stroke-width="1.5" stroke-linejoin="round"/>
      `;
    }

    return `
      <div class="wk-diag-widget">
        <div class="wk-dw-controls">
          <div class="wk-dw-lbl" style="font-size:12px;">${esc(lb.title)}</div>
          <div class="wk-dw-row">
            ${vowels.map(ch => `<button class="wk-dw-vchip ${ch === v ? "active" : ""}" data-dw-vowel="${ch}" data-dw-vsay="${vMap[ch].audio || vMap[ch].read}">${ch}</button>`).join("")}
          </div>
          <div class="wk-dw-tip"><strong>${v} (${cur.read})</strong> · ${esc(L(cur.tip))}</div>
        </div>
        <div class="wk-dw-grid">
          <div class="wk-dw-pane">
            <div class="wk-dw-lbl">${esc(lb.side)}</div>
            <svg class="wk-dw-svg" viewBox="0 10 320 332" preserveAspectRatio="xMidYMid meet">
              <rect x="0" y="10" width="320" height="332" rx="14" fill="${bgCol}" />
              <g fill="none" stroke="${lineCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="${upperProfile}"/>
                <path d="M 65 161 C 72 159, 80 161, 84 166" stroke-width="2.4"/>
                <path d="M 94 148 C 104 152, 104 166, 90 170" stroke-width="2.2"/>
                <path d="M 92 208 C 89 216, 94 221, 100 221 C 106 221, 107 215, 105 208 C 103 200, 110 192, 122 192 C 134 192, 146 202, 174 202 C 198 202, 218 199, 234 206 C 246 211, 254 220, 258 232"/>
              </g>
              <g transform="translate(0, ${cur.jawDy})" fill="none" stroke="${lineCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="${lowerProfile}"/>
                <path d="M 106 244 C 109 260, 120 268, 148 268 C 188 268, 230 268, 260 284" stroke-width="2.6"/>
              </g>
              <path d="${tongueArea}" fill="${tongueFill}" stroke="none"/>
              <path d="${tongueLine}" fill="none" stroke="${lineCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="${cur.px}" cy="${cur.py}" r="5.5" fill="#7c5cbf" opacity="0.92"/>
              <circle cx="${cur.px}" cy="${cur.py}" r="11" fill="none" stroke="#7c5cbf" stroke-width="1.8" stroke-dasharray="3 2.5"/>
              <text x="112" y="182" font-size="10.5" font-weight="700" fill="${mutedCol}">${esc(lb.frontLbl)}</text>
              <text x="200" y="188" font-size="10.5" font-weight="700" fill="${mutedCol}">${esc(lb.backLbl)}</text>
              <text x="166" y="${268 + Math.round(cur.jawDy * 0.5)}" font-size="11" font-weight="800" fill="#c94f5d">${esc(lb.tongue)}</text>
            </svg>
          </div>
          <div class="wk-dw-pane">
            <div class="wk-dw-lbl">${esc(lb.front)}</div>
            <svg class="wk-dw-svg" viewBox="52 322 306 244" preserveAspectRatio="xMidYMid meet">
              <rect x="52" y="322" width="306" height="244" rx="14" fill="${bgCol}" />
              <g fill="none" stroke="${lineCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M 74 335 C 78 355, 84 378, 95 395 C 102 405, 114 416, 130 430 C 147 445, 166 460, 186 471 C 197 477, 213 477, 224 471 C 244 460, 263 445, 280 430 C 296 416, 308 405, 315 395 C 326 378, 332 355, 336 335"/>
                <path d="M 114 418 C 116 446, 114 478, 106 502 C 102 513, 98 520, 94 526" stroke-width="2.8"/>
                <path d="M 296 418 C 294 446, 296 478, 304 502 C 308 513, 312 520, 316 526" stroke-width="2.8"/>
                <path d="M 192 360 Q 197 357, 201 362" stroke-width="2.8"/>
                <path d="M 218 360 Q 213 357, 209 362" stroke-width="2.8"/>
              </g>
              ${mouthOverlay}
              <text x="205" y="553" text-anchor="middle" font-size="14" font-weight="800" fill="${cur.round ? '#e5484d' : '#7c5cbf'}">${esc(L(cur.fCap))}</text>
            </svg>
          </div>
        </div>
      </div>
    `;
  }

  let diagAnimTimer = null;
  let wkMediaRec = null;
  let wkRecChunks = [];
  let wkRecUrl = null;
  let wkRecActive = false;

  function stopWkRecorder() {
    if (wkMediaRec && wkMediaRec.state !== "inactive") {
      try { wkMediaRec.stop(); } catch (_) {}
    }
    wkRecActive = false;
  }

  function bindPlosiveDiag(container, onUpdate) {
    const stopAnim = () => { if (diagAnimTimer) { clearTimeout(diagAnimTimer); diagAnimTimer = null; } };
    const getActiveSay = () => {
      const act = container.querySelector("[data-dw-type].active");
      if (act && act.dataset.dwSay) return act.dataset.dwSay;
      const first = container.querySelector("[data-dw-type]");
      return first && first.dataset.dwSay ? first.dataset.dwSay : "";
    };
    container.querySelectorAll("[data-dw-place]").forEach(b => {
      b.onclick = () => {
        stopAnim();
        state.wkDiagPlace = b.dataset.dwPlace;
        onUpdate();
      };
    });
    container.querySelectorAll("[data-dw-type]").forEach(b => {
      b.onclick = () => {
        stopAnim();
        state.wkDiagType = b.dataset.dwType;
        if (b.dataset.dwSay) speakText(b.dataset.dwSay);
        onUpdate();
      };
    });
    container.querySelectorAll("[data-dw-ph]").forEach(b => {
      b.onclick = () => {
        stopAnim();
        state.wkDiagPhase = Number(b.dataset.dwPh);
        if (state.wkDiagPhase === 1) {
          const say = getActiveSay();
          if (say) speakText(say);
        }
        onUpdate();
      };
    });
    const dwAnim = container.querySelector("#wkDwAnimBtn");
    if (dwAnim) {
      dwAnim.onclick = () => {
        stopAnim();
        const say = getActiveSay();
        state.wkDiagPhase = 0;
        onUpdate();
        diagAnimTimer = setTimeout(() => {
          diagAnimTimer = null;
          state.wkDiagPhase = 1;
          if (say) speakText(say);
          onUpdate();
        }, 620);
      };
    }
  }

  function bindVowelDiag(container, onUpdate) {
    container.querySelectorAll("[data-dw-vowel]").forEach(b => {
      b.onclick = () => {
        state.hgVowelDiag = b.dataset.dwVowel;
        if (b.dataset.dwVsay) speakText(b.dataset.dwVsay);
        onUpdate();
      };
    });
  }

  function renderWeaknessUnit(root, l1Id, unitId) {
    const reg = getWeaknessRegistry();
    const l1 = reg.find(r => r.id === l1Id) || reg[0];
    const units = l1.units || [];
    const idx = units.findIndex(u => u.id === unitId);
    const u = units[idx];
    if (!u) { state.subView = { type: "weakness" }; render(); return; }
    const nextUnit = units[idx + 1] || null;
    const isDone = Boolean(state.weaknessDone && state.weaknessDone[u.id]);
    const qState = state.wkQuizState || {};
    const step = Math.max(0, Math.min(4, state.wkStep || 0));
    const stepLbls = {
      ru: ["1. Ощутить", "2. Суть", "3. Примеры", "4. Практика", "5. Тест"],
      uk: ["1. Відчути", "2. Суть", "3. Приклади", "4. Практика", "5. Тест"],
      en: ["1. Try It", "2. Why", "3. Compare", "4. Practice", "5. Quiz"],
      ko: ["1. 체험", "2. 원리", "3. 비교", "4. 연습하기", "5. 퀴즈"]
    }[state.lang] || ["1. Try", "2. Why", "3. Compare", "4. Practice", "5. Quiz"];

    const detailBtnLbl = state.wkDetailOpen
      ? ({ ru: "Скрыть подробности ▲", uk: "Сховати деталі ▲", en: "Hide Details ▲", ko: "상세 설명 접기 ▲" }[state.lang] || "Hide ▲")
      : ({ ru: "Подробнее: почему так? ▼", uk: "Детальніше: чому так? ▼", en: "Learn More: Deep Dive ▼", ko: "자세히 알아보기 (원리 펼치기) ▼" }[state.lang] || "More ▼");
    const prevLbl = { ru: "← Назад", uk: "← Назад", en: "← Back", ko: "← 이전" }[state.lang] || "← Back";
    const skipLbl = { ru: "Пропустить →", uk: "Пропустити →", en: "Skip →", ko: "건너뛰기 →" }[state.lang] || "Skip →";

    const splitSpeakItems = (raw) => String(raw || "")
      .split(/[,/·]/)
      .map(s => s.replace(/[×○]/g, "").trim())
      .filter(s => s && /[가-힣]/.test(s));
    const renderAudioPills = (items) => {
      const list = (items || []).filter(s => s && /[가-힣]/.test(s));
      if (!list.length) return "";
      return `<div class="wk-audio-pills">${list.map(w => `<button type="button" class="wk-audio-pill" data-wk-say="${esc(w)}">▶ ${esc(w)}</button>`).join("")}</div>`;
    };
    const unitSeed = String(u.id || "").split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const cleanExpr = (raw) => String(raw || "").replace(/[×○]/g, "").replace(/\([^)]*\)/g, "").trim();
    const oxLabels = {
      ru: ["○ Верно / Естественно", "× Ошибка / Неверно"],
      uk: ["○ Вірно / Природно", "× Помилка / Невірно"],
      en: ["○ Correct / Natural", "× Awkward / Wrong"],
      ko: ["○ 맞아요 (자연스러움)", "× 아니에요 (어색함)"]
    }[state.lang] || ["○ O", "× X"];
    const typeBadgeLabel = (kind) => ({
      choice: { ru: "Выбор на слух", uk: "Вибір на слух", en: "Listen & Pick", ko: "소리·표현 고르기" },
      ox: { ru: "Проверка O / X", uk: "Перевірка O / X", en: "O / X Quick Check", ko: "O / X 감각 판별" },
      match: { ru: "Найди пару", uk: "Знайди пару", en: "Tap to Match", ko: "짝 맞추기 게임" },
      mc: { ru: "Выбор ответа", uk: "Вибір відповіді", en: "Multiple Choice", ko: "객관식 퀴즈" },
      order: { ru: "Собери фразу", uk: "Склади фразу", en: "Build the Phrase", ko: "조각 배열 퀴즈" }
    }[kind]?.[state.lang] || "");

    const allPairs = u.pairs || [];
    const pairPool = allPairs.slice(0, 4);
    const isPhonTrack = u.track === "phonology";
    const allPhonWords = [];
    for (const p of allPairs) {
      const toks = splitSpeakItems(p.speak || "").concat(
        String(p.right || "").includes("×") || String(p.right || "").startsWith("[") ? [cleanExpr(p.left)] : [cleanExpr(p.left), cleanExpr(p.right)]
      );
      for (const w of toks) {
        if (w && /[가-힣]/.test(w) && !allPhonWords.includes(w)) allPhonWords.push(w);
      }
    }

    const extractPhonPair = (p) => {
      if (!p) return null;
      const rawR = String(p.right || "").trim();
      const rawL = String(p.left || "").trim();
      const pL = cleanExpr(rawL);
      const pR = cleanExpr(rawR);
      // Case A: sound-change unit (e.g. 국물 -> [궁물])
      if (rawR.startsWith("[")) {
        const rightSound = rawR;
        const literalSound = `[${pL}]`;
        return { kind: "soundChange", word: pL, rightSound, literalSound, speak: p.speak || pL, tr: p.tr };
      }
      // Case B: wrong-form contrast (e.g. 바보 -> × 바바)
      if (rawR.includes("×")) {
        return { kind: "correctForm", rightW: pL, wrongW: pR, speak: p.speak || pL, tr: p.tr };
      }
      // Case C: multi-token contrast (e.g. 가, 까, 카 / 커피, 코피 / 의사. 이사.)
      let toks = splitSpeakItems(p.speak || "");
      if (toks.length < 2 && p.speak && p.speak.includes(".")) {
        toks = String(p.speak).split(/[.,/·]/).map(s => s.trim()).filter(s => s && /[가-힣]/.test(s));
      }
      if (toks.length < 2 && pL && pR && pL !== pR && !pR.includes("+")) {
        toks = [pL, pR];
      }
      if (toks.length >= 2) {
        return { kind: "contrast", toks: toks.slice(0, 3), tr: p.tr };
      }
      // Case D: single-word pronunciation unit (e.g. ru_p4 나라, 사람, 우리...)
      const target = splitSpeakItems(p.speak || pL)[0] || pL;
      const distractors = allPhonWords.filter(w => w !== target).slice(0, 2);
      if (target && distractors.length >= 1) {
        return { kind: "single", target, opts: [target, ...distractors], tr: p.tr };
      }
      return null;
    };

    const makePhonChoice = (p, offset, isQuiz) => {
      const info = extractPhonPair(p);
      if (!info) return null;
      const qType = isQuiz ? "mc" : "choice";
      const noteKey = isQuiz ? "exp" : "aha";
      if (info.kind === "soundChange") {
        const flip = ((unitSeed + offset) % 2 === 1);
        const opts = flip ? [info.literalSound, info.rightSound] : [info.rightSound, info.literalSound];
        const ans = flip ? 1 : 0;
        return {
          type: qType,
          prompt: {
            ru: `Послушайте и выберите, как на самом деле звучит слово «${info.word}»:`,
            uk: `Послухайте та оберіть, як насправді звучить слово «${info.word}»:`,
            en: `Listen and choose how '${info.word}' is actually pronounced:`,
            ko: `소리를 듣고 '${info.word}'의 실제 발음을 골라 보세요:`
          },
          speak: info.speak,
          opts,
          ans,
          audioAfter: [info.speak],
          [noteKey]: {
            ru: `«${info.word}» произносится как ${info.rightSound}. (${L(info.tr)})`,
            uk: `«${info.word}» вимовляється як ${info.rightSound}. (${L(info.tr)})`,
            en: `'${info.word}' is pronounced ${info.rightSound}. (${L(info.tr)})`,
            ko: `'${info.word}'은(는) 실제로 ${info.rightSound}(으)로 소리 나요. (${L(info.tr)})`
          }
        };
      }
      if (info.kind === "correctForm") {
        const flip = ((unitSeed + offset) % 2 === 1);
        const opts = flip ? [info.wrongW, info.rightW] : [info.rightW, info.wrongW];
        const ans = flip ? 1 : 0;
        return {
          type: qType,
          prompt: {
            ru: "Послушайте четкое произношение гласных и выберите правильное слово:",
            uk: "Послухайте чітку вимову голосних і оберіть правильне слово:",
            en: "Listen to the clear vowel sound and pick the exact Korean word:",
            ko: "모음 소리를 잘 듣고 정확하게 들린 단어를 골라 보세요:"
          },
          speak: info.speak,
          opts,
          ans,
          audioAfter: [info.rightW],
          [noteKey]: {
            ru: `Правильно: «${info.rightW}» (не «${info.wrongW}»). (${L(info.tr)})`,
            uk: `Правильно: «${info.rightW}» (не «${info.wrongW}»). (${L(info.tr)})`,
            en: `Correct word: '${info.rightW}' (not '${info.wrongW}'). (${L(info.tr)})`,
            ko: `정확한 단어는 '${info.rightW}'예요. (${L(info.tr)})`
          }
        };
      }
      if (info.kind === "contrast") {
        const targetIdx = (unitSeed + offset) % info.toks.length;
        const targetSay = info.toks[targetIdx];
        return {
          type: qType,
          prompt: {
            ru: "Послушайте внимательно и выберите слово, которое прозвучало:",
            uk: "Послухайте уважно та оберіть слово, яке пролунало:",
            en: "Listen closely and pick the exact word you heard:",
            ko: "소리를 잘 듣고 방금 들린 단어를 골라 보세요:"
          },
          speak: targetSay,
          opts: info.toks,
          ans: targetIdx,
          audioAfter: info.toks,
          [noteKey]: {
            ru: `Прозвучало: «${targetSay}». (${L(info.tr)})`,
            uk: `Пролунало: «${targetSay}». (${L(info.tr)})`,
            en: `You heard '${targetSay}'. (${L(info.tr)})`,
            ko: `방금 들린 소리는 '${targetSay}'예요. (${L(info.tr)})`
          }
        };
      }
      // single word with peer distractors
      const rot = (unitSeed + offset) % info.opts.length;
      const opts = info.opts.map((_, i) => info.opts[(i + rot) % info.opts.length]);
      const ans = opts.indexOf(info.target);
      return {
        type: qType,
        prompt: {
          ru: "Послушайте плавное произношение и выберите слово, которое вы услышали:",
          uk: "Послухайте плавну вимову та оберіть слово, яке ви почули:",
          en: "Listen to the smooth pronunciation and pick the word you heard:",
          ko: "부드러운 발음을 듣고 어떤 단어인지 골라 보세요:"
        },
        speak: info.target,
        opts,
        ans,
        audioAfter: opts,
        [noteKey]: {
          ru: `Это было слово «${info.target}». (${L(info.tr)})`,
          uk: `Це було слово «${info.target}». (${L(info.tr)})`,
          en: `It was '${info.target}'. (${L(info.tr)})`,
          ko: `방금 들린 단어는 '${info.target}'예요. (${L(info.tr)})`
        }
      };
    };

    const makePhonOx = (p, offset, isQuiz) => {
      const info = extractPhonPair(p);
      if (!info) return null;
      const isMatch = ((unitSeed + offset) % 2 === 0);
      const noteKey = isQuiz ? "exp" : "aha";
      if (info.kind === "soundChange") {
        const shownSound = isMatch ? info.rightSound : info.literalSound;
        return {
          type: "ox",
          prompt: {
            ru: `Послушайте: слово «${info.word}» звучит как ${shownSound}?`,
            uk: `Послухайте: слово «${info.word}» звучить як ${shownSound}?`,
            en: `Listen: is '${info.word}' pronounced ${shownSound}?`,
            ko: `소리를 들어 보세요. '${info.word}'의 실제 발음이 ${shownSound}가 맞나요?`
          },
          speak: info.speak,
          opts: oxLabels,
          ans: isMatch ? 0 : 1,
          audioAfter: [info.speak],
          [noteKey]: {
            ru: `«${info.word}» звучит как ${info.rightSound}. (${L(info.tr)})`,
            uk: `«${info.word}» звучить як ${info.rightSound}. (${L(info.tr)})`,
            en: `'${info.word}' sounds like ${info.rightSound}. (${L(info.tr)})`,
            ko: `'${info.word}'은(는) ${info.rightSound}(으)로 소리 나요. (${L(info.tr)})`
          }
        };
      }
      if (info.kind === "correctForm") {
        const shownW = isMatch ? info.rightW : info.wrongW;
        return {
          type: "ox",
          prompt: {
            ru: `Послушайте запись. Прозвучало ли слово «${shownW}»?`,
            uk: `Послухайте запис. Чи пролунало слово «${shownW}»?`,
            en: `Listen to the audio. Did you hear '${shownW}'?`,
            ko: `소리를 들어 보세요. 방금 들린 단어가 '${shownW}'가 맞나요?`
          },
          speak: info.speak,
          opts: oxLabels,
          ans: isMatch ? 0 : 1,
          audioAfter: [info.rightW],
          [noteKey]: {
            ru: `Прозвучало «${info.rightW}». (${L(info.tr)})`,
            uk: `Пролунало «${info.rightW}». (${L(info.tr)})`,
            en: `You heard '${info.rightW}'. (${L(info.tr)})`,
            ko: `방금 들린 단어는 '${info.rightW}'예요. (${L(info.tr)})`
          }
        };
      }
      const list = info.kind === "contrast" ? info.toks : info.opts;
      const shownW = list[0];
      const altW = list[list.length - 1];
      const playW = isMatch ? shownW : altW;
      return {
        type: "ox",
        prompt: {
          ru: `Послушайте запись. Прозвучало ли слово «${shownW}»?`,
          uk: `Послухайте запис. Чи пролунало слово «${shownW}»?`,
          en: `Listen to the audio. Did you hear '${shownW}'?`,
          ko: `소리를 들어 보세요. 방금 들린 소리가 '${shownW}'가 맞나요?`
        },
        speak: playW,
        opts: oxLabels,
        ans: isMatch ? 0 : 1,
        audioAfter: list,
        [noteKey]: {
          ru: isMatch ? `Верно! Это было «${playW}». (${L(info.tr)})` : `Нет, прозвучало «${playW}», а не «${shownW}». (${L(info.tr)})`,
          uk: isMatch ? `Вірно! Це було «${playW}». (${L(info.tr)})` : `Ні, пролунало «${playW}», а не «${shownW}». (${L(info.tr)})`,
          en: isMatch ? `Yes! It was '${playW}'. (${L(info.tr)})` : `No, you heard '${playW}', not '${shownW}'. (${L(info.tr)})`,
          ko: isMatch ? `맞아요! 방금 소리는 '${playW}'였어요. (${L(info.tr)})` : `아니에요! '${shownW}'가 아니라 '${playW}'였어요. (${L(info.tr)})`
        }
      };
    };

    const makeOrderQuiz = (cand, seedOffset) => {
      if (!cand) return null;
      const rawR = String(cand.right || "").trim();
      const rawL = String(cand.left || "").trim();
      let sourceStr = "";
      if (rawR.startsWith("[")) sourceStr = String(cand.speak || rawL);
      else if (rawR.includes("×")) sourceStr = String(cand.speak || rawL);
      else sourceStr = rawR || rawL;
      const ordRaw = cleanExpr(sourceStr).replace(/[.?!,~+]/g, " ").replace(/\s+/g, " ").trim();
      if (!ordRaw) return null;
      const words = ordRaw.split(/\s+/).filter(Boolean);
      let ordTokens = [];
      let ordJoiner = " ";
      if (words.length >= 2 && words.length <= 7) {
        ordTokens = words; ordJoiner = " ";
      } else {
        const chars = Array.from(ordRaw.replace(/\s+/g, ""));
        if (chars.length >= 2 && chars.length <= 8) {
          ordTokens = chars; ordJoiner = "";
        }
      }
      if (ordTokens.length < 2) return null;
      const targetStr = ordTokens.join(ordJoiner);
      const bank = ordTokens.map((text, idx) => ({ text, idx }));
      const shift = Math.max(1, ((unitSeed + seedOffset) % (bank.length - 1)) + 1);
      const shuffledBank = bank.map((_, i) => bank[(i + shift) % bank.length]);
      if (shuffledBank.map(x => x.text).join(ordJoiner) === targetStr && shuffledBank.length >= 2) {
        const tmp = shuffledBank[0];
        shuffledBank[0] = shuffledBank[shuffledBank.length - 1];
        shuffledBank[shuffledBank.length - 1] = tmp;
      }
      const ordHint = L(cand.tr) || L(u.diagnosis && u.diagnosis.rightNote) || "";
      return {
        type: "order",
        prompt: {
          ru: `Соберите правильное выражение по порядку (${ordHint}):`,
          uk: `Складіть правильний вираз по порядку (${ordHint}):`,
          en: `Assemble the natural Korean expression in order (${ordHint}):`,
          ko: `뜻과 소리에 맞게 조각을 순서대로 눌러 완성하세요 (${ordHint}):`
        },
        speak: ordRaw,
        targetStr,
        joiner: ordJoiner,
        tokens: ordTokens,
        bank: shuffledBank,
        ans: 1,
        exp: {
          ru: `Правильный ответ: «${targetStr}» (${ordHint})`,
          uk: `Правильна відповідь: «${targetStr}» (${ordHint})`,
          en: `Correct expression: '${targetStr}' (${ordHint})`,
          ko: `정답 표현은 '${targetStr}'예요. (${ordHint})`
        }
      };
    };

    // Build interactive warmup experiences (Phonology: 6 varied warmups; Others: 3 varied warmups)
    const warmups = [];
    if (u.warmup) warmups.push({ ...u.warmup, type: "choice" });

    if (isPhonTrack) {
      const wChoice1 = makePhonChoice(allPairs[1] || allPairs[0], 1, false);
      if (wChoice1) warmups.push(wChoice1);
      const wOx1 = makePhonOx(allPairs[0], 0, false);
      if (wOx1) warmups.push(wOx1);
      const wChoice2 = makePhonChoice(allPairs[2] || allPairs[0], 2, false);
      if (wChoice2) warmups.push(wChoice2);
      const wOx2 = makePhonOx(allPairs[3] || allPairs[1], 1, false);
      if (wOx2) warmups.push(wOx2);
    } else {
      const pOx1 = pairPool[0];
      if (pOx1) {
        const pL = cleanExpr(pOx1.left);
        const pR = cleanExpr(pOx1.right);
        if (pL && pR && pL !== pR) {
          const showRight = (unitSeed % 2 === 0);
          const shownExpr = showRight ? pR : pL;
          warmups.push({
            type: "ox",
            prompt: {
              ru: `Звучит ли эта фраза естественно по-корейски? «${shownExpr}»`,
              uk: `Чи звучить ця фраза природно корейською? «${shownExpr}»`,
              en: `Does this sound natural in Korean? '${shownExpr}'`,
              ko: `다음 표현이 자연스러운 한국어인가요? 「${shownExpr}」`
            },
            speak: showRight ? pR : "",
            opts: oxLabels,
            ans: showRight ? 0 : 1,
            audioAfter: [pR],
            aha: {
              ru: showRight ? `Верно! «${pR}» — естественный вариант. (${L(pOx1.tr)})` : `Нет, «${pL}» звучит неестественно. Правильно: «${pR}» (${L(pOx1.tr)})`,
              uk: showRight ? `Вірно! «${pR}» — природний варіант. (${L(pOx1.tr)})` : `Ні, «${pL}» звучить неприродно. Правильно: «${pR}» (${L(pOx1.tr)})`,
              en: showRight ? `Yes! '${pR}' is natural Korean. (${L(pOx1.tr)})` : `Not quite — say '${pR}' instead. (${L(pOx1.tr)})`,
              ko: showRight ? `맞아요! '${pR}'은(는) 자연스러운 표현이에요. (${L(pOx1.tr)})` : `아니에요! '${pL}' 대신 '${pR}'(으)로 말해요. (${L(pOx1.tr)})`
            }
          });
        }
      }
    }

    // Final Warmup: Tap-to-Match Mini-Game (4 pairs for phonology, 3 for others)
    const matchLimit = isPhonTrack ? 4 : 3;
    const matchItems = [];
    let matchHideLeft = false;
    let matchPrompt = {
      ru: "Соедините корейское выражение слева с его значением справа:",
      uk: "З'єднайте корейський вираз ліворуч із його значенням праворуч:",
      en: "Tap a Korean card on the left, then match its meaning on the right:",
      ko: "왼쪽 한국어 카드를 눌러 소리를 듣고, 오른쪽의 알맞은 뜻과 짝을 맞춰 보세요:"
    };

    if (isPhonTrack) {
      const hasSoundChange = allPairs.some(p => String(p.right || "").trim().startsWith("["));
      if (hasSoundChange) {
        // Spelling -> actual spoken sound ([...])
        const seenKo = new Set();
        const seenTr = new Set();
        for (const p of allPairs) {
          if (matchItems.length >= matchLimit) break;
          const rawR = String(p.right || "").trim();
          const ko = cleanExpr(p.left);
          if (ko && rawR.startsWith("[") && !seenKo.has(ko) && !seenTr.has(rawR)) {
            seenKo.add(ko); seenTr.add(rawR);
            matchItems.push({ ko, tr: rawR });
          }
        }
        matchPrompt = {
          ru: "Посмотрите на написание слева и найдите реальное произношение справа:",
          uk: "Подивіться на написання ліворуч і знайдіть реальну вимову праворуч:",
          en: "Match each Korean spelling on the left with how it is actually pronounced on the right:",
          ko: "왼쪽의 표기를 보고, 오른쪽에서 실제 발음과 짝을 맞춰 보세요:"
        };
      } else {
        // Listen-only sound buttons (▶ 소리 1..4) -> exact Korean word on the right
        matchHideLeft = true;
        for (const w of allPhonWords) {
          if (matchItems.length >= matchLimit) break;
          matchItems.push({ ko: w, tr: w });
        }
        matchPrompt = {
          ru: "Нажмите на кнопку звука слева, послушайте и найдите это слово справа:",
          uk: "Натисніть кнопку звуку ліворуч, послухайте та знайдіть це слово праворуч:",
          en: "Tap a sound button on the left to listen, then match the exact Korean word on the right:",
          ko: "왼쪽의 소리 버튼을 눌러 듣고, 오른쪽에서 똑같은 글자를 찾아 짝을 맞춰 보세요:"
        };
      }
    } else {
      const seenKo = new Set();
      const seenTr = new Set();
      for (const p of allPairs) {
        if (matchItems.length >= matchLimit) break;
        const ko = cleanExpr(p.right);
        const tr = String(L(p.tr) || "").trim();
        if (ko && tr && !seenKo.has(ko) && !seenTr.has(tr)) {
          seenKo.add(ko);
          seenTr.add(tr);
          matchItems.push({ ko, tr });
        }
      }
    }
    if (matchItems.length >= 2) {
      const rightOrder = matchItems.map((_, idx) => (idx + 1) % matchItems.length);
      warmups.push({
        type: "match",
        hideLeft: matchHideLeft,
        prompt: matchPrompt,
        items: matchItems,
        rightOrder,
        ans: "matched",
        aha: {
          ru: "Все пары найдены! Вы уже чувствуете разницу.",
          uk: "Усі пари знайдено! Ви вже відчуваєте різницю.",
          en: "All pairs matched! You're already picking up the pattern.",
          ko: "모든 짝을 맞췄어요! 이제 핵심 원리를 확인해 볼까요?"
        }
      });
    }

    const wi = Math.max(0, Math.min(Math.max(0, warmups.length - 1), state.wkWIdx || 0));
    const curW = warmups[wi];
    const wAnsMap = qState.warmups || {};
    const wPicked = wAnsMap[wi];
    const wDone = wPicked !== undefined;
    const allWarmupsDone = warmups.length > 0 && warmups.every((_, i) => wAnsMap[i] !== undefined);

    // Build Step 5 quizzes (Phonology: 10 varied items; Others: 6 varied items)
    const baseQuizzes = (u.quiz || []).map(q => ({ ...q, type: "mc" }));
    const quizzes = [];

    if (isPhonTrack) {
      // Collect up to 2 distinct Order quizzes from phonology pairs
      const ordList = [];
      const usedOrdTargets = new Set();
      const ordCands = [...allPairs.slice().reverse(), { right: u.diagnosis && u.diagnosis.rightKo, tr: u.diagnosis && u.diagnosis.rightNote }];
      for (let ci = 0; ci < ordCands.length && ordList.length < 2; ci++) {
        const oq = makeOrderQuiz(ordCands[ci], ci + 1);
        if (oq && !usedOrdTargets.has(oq.targetStr)) {
          usedOrdTargets.add(oq.targetStr);
          ordList.push(oq);
        }
      }
      if (baseQuizzes[0]) quizzes.push(baseQuizzes[0]);
      const qListen1 = makePhonChoice(allPairs[4] || allPairs[1], 4, true);
      if (qListen1) quizzes.push(qListen1);
      const qOx1 = makePhonOx(allPairs[1] || allPairs[0], 1, true);
      if (qOx1) quizzes.push(qOx1);
      if (baseQuizzes[1]) quizzes.push(baseQuizzes[1]);
      if (ordList[0]) quizzes.push(ordList[0]);
      if (baseQuizzes[2]) quizzes.push(baseQuizzes[2]);
      const qOx2 = makePhonOx(allPairs[4] || allPairs[2], 2, true);
      if (qOx2) quizzes.push(qOx2);
      const qListen2 = makePhonChoice(allPairs[5] || allPairs[3], 5, true);
      if (qListen2) quizzes.push(qListen2);
      if (baseQuizzes[3]) quizzes.push(baseQuizzes[3]);
      if (ordList[1]) quizzes.push(ordList[1]);
      else {
        const qListenExtra = makePhonChoice(allPairs[2] || allPairs[0], 6, true);
        if (qListenExtra) quizzes.push(qListenExtra);
      }
    } else {
      baseQuizzes.slice(0, 2).forEach(q => quizzes.push(q));
      const pOx2 = pairPool[1] || pairPool[0];
      if (pOx2) {
        const pL = cleanExpr(pOx2.left);
        const pR = cleanExpr(pOx2.right);
        if (pL && pR && pL !== pR) {
          const showRight = (unitSeed % 2 === 1);
          const shownExpr = showRight ? pR : pL;
          quizzes.push({
            type: "ox",
            prompt: {
              ru: `Проверьте фразу (O/X): «${shownExpr}»`,
              uk: `Перевірте фразу (O/X): «${shownExpr}»`,
              en: `Quick O/X check: is '${shownExpr}' natural Korean?`,
              ko: `O / X 판별: 「${shownExpr}」 — 자연스러운 한국어인가요?`
            },
            speak: showRight ? pR : "",
            opts: oxLabels,
            ans: showRight ? 0 : 1,
            audioAfter: [pR],
            exp: {
              ru: showRight ? `Верно! «${pR}» (${L(pOx2.tr)})` : `Ошибка! Естественно сказать: «${pR}» (${L(pOx2.tr)})`,
              uk: showRight ? `Вірно! «${pR}» (${L(pOx2.tr)})` : `Помилка! Природно сказати: «${pR}» (${L(pOx2.tr)})`,
              en: showRight ? `Correct! '${pR}' (${L(pOx2.tr)})` : `Natural Korean is '${pR}' (${L(pOx2.tr)})`,
              ko: showRight ? `맞아요! '${pR}'은(는) 자연스러운 표현이에요. (${L(pOx2.tr)})` : `어색해요! 자연스럽게는 '${pR}'라고 말해요. (${L(pOx2.tr)})`
            }
          });
        }
      }
      baseQuizzes.slice(2).forEach(q => quizzes.push(q));
      const ordCands = [pairPool[2], pairPool[1], pairPool[0], ...allPairs.slice(3), { right: u.diagnosis && u.diagnosis.rightKo, tr: u.diagnosis && u.diagnosis.rightNote }].filter(Boolean);
      for (const cand of ordCands) {
        const oq = makeOrderQuiz(cand, 0);
        if (oq) { quizzes.push(oq); break; }
      }
    }

    const qi = Math.max(0, Math.min(Math.max(0, quizzes.length - 1), state.wkQIdx || 0));
    const curQ = quizzes[qi];
    const picked = qState[qi];
    const isQAnswered = picked !== undefined;
    const answeredCount = quizzes.filter((_, i) => qState[i] !== undefined).length;
    const correctCount = quizzes.filter((q, i) => qState[i] === q.ans).length;
    const allAnswered = quizzes.length > 0 && answeredCount === quizzes.length;

    // Practice items for Step 4 (Track-tailored active output)
    const pracItems = (u.pairs || []).slice(0, 3);
    const prIdx = Math.max(0, Math.min(Math.max(0, pracItems.length - 1), state.wkPIdx || 0));
    const curPr = pracItems[prIdx];
    const prFixedMap = qState.pracFixed || {};

    let stepBody = "";
    if (step === 0) {
      const nextWLabel = { ru: "Следующий пример →", uk: "Наступний приклад →", en: "Next Try →", ko: "다음 체험 →" }[state.lang] || "Next →";
      const matchSt = (qState.matchState && qState.matchState[wi]) || { selL: null, matched: [] };
      const wTypeBadge = curW ? typeBadgeLabel(curW.type || "choice") : "";
      stepBody = `
        <div class="card wk-section-card wk-step-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <div class="wk-step-title" style="margin:0;">${t().wkStep1}</div>
              ${wTypeBadge ? `<span class="pill">${esc(wTypeBadge)}</span>` : ""}
            </div>
            <span class="pill">${wi + 1} / ${Math.max(1, warmups.length)}</span>
          </div>
          <div class="wk-q-progress" style="margin-bottom:12px;"><div class="wk-q-progress-fill" style="width:${Math.round(((wi + (wDone ? 1 : 0)) / Math.max(1, warmups.length)) * 100)}%"></div></div>
          ${curW ? `
            <div class="wk-warmup-box">
              <div class="wk-quiz-q" style="margin-bottom:12px;">
                <span style="font-size:15px;">${esc(L(curW.prompt))}</span>
                ${curW.speak ? `<button class="btn primary" id="wkWarmupSpeakBtn" style="padding:7px 14px;font-size:13px;">▶ ${state.lang === "ko" ? "소리 듣기" : state.lang === "en" ? "Listen" : "Слушать"}</button>` : ""}
              </div>
              ${curW.type === "match" ? `
                <div class="wk-match-grid">
                  <div class="wk-match-col">
                    ${curW.items.map((it, idx) => {
                      const isOk = matchSt.matched.includes(idx);
                      const isSel = matchSt.selL === idx;
                      const sndLbl = { ru: `Звук ${idx + 1}`, uk: `Звук ${idx + 1}`, en: `Sound ${idx + 1}`, ko: `소리 ${idx + 1}` }[state.lang] || `소리 ${idx + 1}`;
                      const leftTxt = curW.hideLeft ? (isOk ? `✓ ${esc(it.ko)}` : `▶ ${esc(sndLbl)}`) : `▶ ${esc(it.ko)}`;
                      return `<button type="button" class="wk-match-btn ${isOk ? "ok" : (isSel ? "sel" : "")}" data-wk-ml="${idx}" ${isOk ? "disabled" : ""}>${leftTxt}</button>`;
                    }).join("")}
                  </div>
                  <div class="wk-match-col">
                    ${curW.rightOrder.map(origIdx => {
                      const it = curW.items[origIdx];
                      const isOk = matchSt.matched.includes(origIdx);
                      return `<button type="button" class="wk-match-btn tr ${isOk ? "ok" : ""}" data-wk-mr="${origIdx}" ${isOk ? "disabled" : ""}>${esc(it.tr)}</button>`;
                    }).join("")}
                  </div>
                </div>
              ` : `
                <div class="wk-quiz-opts ${curW.type === "ox" ? "ox-grid" : ""}">
                  ${(curW.opts || []).map((opt, oi) => {
                    let cls = curW.type === "ox" ? "ox-btn " : "";
                    if (wDone) {
                      if (oi === curW.ans) cls += "ok";
                      else if (oi === wPicked) cls += "no";
                    }
                    return `<button class="wk-opt-btn ${cls}" data-wk-wopt="${oi}" ${wDone ? "disabled" : ""}>${esc(opt)}</button>`;
                  }).join("")}
                </div>
              `}
              ${wDone ? renderAudioPills(curW.audioAfter || curW.opts) : ""}
              ${wDone ? `
                <div class="wk-quiz-exp ${wPicked === curW.ans ? "ok" : "no"}" style="margin-top:12px;">
                  <div>${esc(L(curW.aha))}</div>
                </div>
              ` : ""}
            </div>
          ` : `<p style="font-size:14px;color:var(--text-muted);">${esc(L(u.summary))}</p>`}
          <div class="wk-step-nav">
            ${wi > 0 ? `<button class="btn" id="wkWPrevBtn">${prevLbl}</button>` : `<span></span>`}
            ${wi < warmups.length - 1
              ? (wDone ? `<button class="btn primary" id="wkWNextBtn">${esc(nextWLabel)}</button>` : `<button class="btn" id="wkStepNextBtn">${skipLbl}</button>`)
              : (allWarmupsDone || wDone || !curW
                ? `<button class="btn primary" id="wkStepNextBtn">${t().next}</button>`
                : `<button class="btn" id="wkStepNextBtn">${skipLbl}</button>`)}
          </div>
        </div>
      `;
    } else if (step === 1) {
      const diagItems = splitSpeakItems(u.diagnosis.speak || u.diagnosis.rightKo);
      stepBody = `
        <div class="card wk-section-card wk-step-card">
          <div class="wk-step-title">${t().wkStep2}</div>
          <p class="wk-core-summary">${esc(L(u.summary))}</p>
          <div class="wk-diag-grid" style="margin-bottom:12px;">
            <div class="wk-diag-box bad">
              <div class="wk-diag-tag">× ${state.lang === "ko" ? "자주 하는 실수" : state.lang === "en" ? "COMMON MISTAKE" : "ЧАСТАЯ ОШИБКА"}</div>
              <div class="wk-diag-ko">${esc(u.diagnosis.wrongKo)}</div>
              <div class="wk-diag-note">${esc(L(u.diagnosis.wrongNote))}</div>
            </div>
            <div class="wk-diag-box good">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <div class="wk-diag-tag">○ ${state.lang === "ko" ? "자연스러운 표현" : state.lang === "en" ? "NATURAL KOREAN" : "ЕСТЕСТВЕННО"}</div>
                <button class="mini-btn" id="wkDiagSpeakBtn" aria-label="Listen">▶</button>
              </div>
              <div class="wk-diag-ko">${esc(u.diagnosis.rightKo)}</div>
              ${diagItems.length > 1 ? renderAudioPills(diagItems) : ""}
              <div class="wk-diag-note">${esc(L(u.diagnosis.rightNote))}</div>
            </div>
          </div>

          <button class="wk-detail-toggle" id="wkDetailToggleBtn">${detailBtnLbl}</button>
          ${state.wkDetailOpen ? `<div class="wk-detail-drawer"><p class="wk-why-text">${esc(L(u.why))}</p></div>` : ""}

          ${(u.id === "ru_p1" || u.id === "ru_p2") ? `<div id="wkDiagSlot">${u.id === "ru_p1" ? renderPlosiveDiagHtml("plosive") : renderVowelDiagHtml()}</div>` : ""}

          ${u.linkVowelLab ? `<div style="margin-top:12px;"><button class="btn primary" id="wkOpenVowelBtn">${t().wkOpenVowel}</button></div>` : ""}
          ${u.id === "ru_p1" ? `<div style="margin-top:12px;"><button class="btn primary" id="wkOpenConsBtn">${t().wkOpenCons}</button></div>` : ""}

          <div class="wk-step-nav">
            <button class="btn" id="wkStepPrevBtn">${prevLbl}</button>
            <button class="btn primary" id="wkStepNextBtn">${t().next}</button>
          </div>
        </div>
      `;
    } else if (step === 2) {
      stepBody = `
        <div class="card wk-section-card wk-step-card">
          <div class="wk-step-title">${t().wkStep3}</div>
          <div class="wk-pairs-list">
            ${(u.pairs || []).map((p, pi) => {
              const pItems = splitSpeakItems(p.speak || `${p.left}, ${p.right}`);
              return `
                <div class="wk-pair-row clickable" data-wk-speak="${pi}">
                  <div class="wk-pair-main">
                    <div class="wk-pair-top">
                      <span class="wk-pair-tag">${esc(p.tag)}</span>
                      <span class="wk-pair-left">${esc(p.left)}</span>
                      <span class="wk-pair-arr">→</span>
                      <span class="wk-pair-right">${esc(p.right)}</span>
                    </div>
                    <div class="wk-pair-tr">${esc(L(p.tr))}</div>
                    ${pItems.length > 1 ? renderAudioPills(pItems) : ""}
                  </div>
                  <span class="mini-btn">▶</span>
                </div>
              `;
            }).join("")}
          </div>
          <div class="wk-step-nav">
            <button class="btn" id="wkStepPrevBtn">${prevLbl}</button>
            <button class="btn primary" id="wkStepNextBtn">${stepLbls[3]} →</button>
          </div>
        </div>
      `;
    } else if (step === 3) {
      const prUi = {
        ru: {
          title: "4. Практика вслух и закрепление",
          phonSub: "Послушайте медленно (0.75x) и обычно (1.0x), затем запишите свой голос и сравните.",
          fixSub: "Исправьте частую ошибку, выбрав естественный вариант, и повторите вслух.",
          slow: "▶ 0.75x Медленно", normal: "▶ 1.0x Обычно",
          recStart: "● Записать голос", recStop: "■ Стоп", playMine: "▶ Моя запись",
          wrongLbl: "Частая ошибка", fixPrompt: "Выберите естественную фразу:",
          fixedOk: "Отлично! Теперь повторите фразу вслух.",
          nextPr: "Следующий →"
        },
        uk: {
          title: "4. Практика вголос і закріплення",
          phonSub: "Послухайте повільно (0.75x) і звичайно (1.0x), потім запишіть свій голос і порівняйте.",
          fixSub: "Виправте часту помилку, обравши природний варіант, і повторіть уголос.",
          slow: "▶ 0.75x Повільно", normal: "▶ 1.0x Звичайно",
          recStart: "● Записати голос", recStop: "■ Стоп", playMine: "▶ Мій запис",
          wrongLbl: "Часта помилка", fixPrompt: "Оберіть природну фразу:",
          fixedOk: "Чудово! Тепер повторіть фразу вголос.",
          nextPr: "Далі →"
        },
        en: {
          title: "4. Active Speaking Practice",
          phonSub: "Listen slow (0.75x) and normal (1.0x), then record your own voice to compare.",
          fixSub: "Fix the common mistake into natural Korean, then listen and repeat aloud.",
          slow: "▶ 0.75x Slow", normal: "▶ 1.0x Normal",
          recStart: "● Record Voice", recStop: "■ Stop", playMine: "▶ My Recording",
          wrongLbl: "Common Mistake", fixPrompt: "Tap the natural Korean fix:",
          fixedOk: "Great! Now listen and say it aloud.",
          nextPr: "Next →"
        },
        ko: {
          title: "4. 직접 말하고 고쳐 보기",
          phonSub: "천천히(0.75x) · 보통(1.0x) 속도로 듣고, 내 목소리를 녹음해 원어민과 바로 비교해 보세요.",
          fixSub: "자주 틀리는 문장을 자연스러운 한국어로 고친 뒤, 원어민 소리를 따라 말해 보세요.",
          slow: "▶ 0.75x 천천히", normal: "▶ 1.0x 보통",
          recStart: "● 내 목소리 녹음", recStop: "■ 녹음 중지", playMine: "▶ 내 녹음 듣기",
          wrongLbl: "자주 하는 실수", fixPrompt: "자연스러운 표현으로 고쳐 보세요:",
          fixedOk: "잘 고쳤어요! 이제 소리를 듣고 따라 말해 보세요.",
          nextPr: "다음 연습 →"
        }
      }[state.lang] || { title: "4. 연습하기", phonSub: "", fixSub: "", slow: "0.75x", normal: "1.0x", recStart: "● 녹음", recStop: "■ 중지", playMine: "▶ 내 녹음", wrongLbl: "실수", fixPrompt: "고쳐 보세요:", fixedOk: "잘했어요!", nextPr: "다음 →" };

      const prSpeakTarget = curPr ? (curPr.speak || String(curPr.right || "").replace(/[×○]/g, "").trim()) : "";
      const prTokens = splitSpeakItems(prSpeakTarget);
      const isPhon = u.track === "phonology";
      const isFixed = Boolean(prFixedMap[prIdx]);
      const cleanL = curPr ? String(curPr.left || "").replace(/[×○]/g, "").trim() : "";
      const cleanR = curPr ? String(curPr.right || "").replace(/[×○]/g, "").trim() : "";
      const fixOpts = (prIdx % 2 === 0) ? [cleanR, cleanL] : [cleanL, cleanR];

      stepBody = `
        <div class="card wk-section-card wk-step-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <div class="wk-step-title" style="margin:0;">${esc(prUi.title)}</div>
            <span class="pill">${prIdx + 1} / ${Math.max(1, pracItems.length)}</span>
          </div>
          <p style="font-size:13px;color:var(--text-muted);margin:0 0 14px;">${esc(isPhon ? prUi.phonSub : prUi.fixSub)}</p>

          ${curPr ? (isPhon ? `
            <div class="wk-prac-stage">
              <div class="wk-prac-tag">${esc(curPr.tag)}</div>
              <div class="wk-prac-main">${esc(curPr.left)} <span class="wk-pair-arr">→</span> ${esc(curPr.right)}</div>
              <div class="wk-prac-tr">${esc(L(curPr.tr))}</div>
              ${prTokens.length > 1 ? renderAudioPills(prTokens) : ""}
              <div class="wk-prac-controls">
                <button type="button" class="mini-btn" id="wkPrSlowBtn">${esc(prUi.slow)}</button>
                <button type="button" class="btn primary" id="wkPrNormBtn" style="padding:8px 14px;font-size:13px;">${esc(prUi.normal)}</button>
                <button type="button" class="mini-btn ${wkRecActive ? "active" : ""}" id="wkPrRecBtn">${esc(wkRecActive ? prUi.recStop : prUi.recStart)}</button>
                ${wkRecUrl ? `<button type="button" class="mini-btn" id="wkPrPlayMineBtn">${esc(prUi.playMine)}</button>` : ""}
              </div>
            </div>
          ` : `
            <div class="wk-prac-stage">
              <div class="wk-diag-box bad" style="margin-bottom:12px;">
                <div class="wk-diag-tag">× ${esc(prUi.wrongLbl)}</div>
                <div class="wk-diag-ko">${esc(cleanL)}</div>
              </div>
              <div style="font-size:12.5px;font-weight:800;color:var(--text-muted);margin-bottom:8px;">${esc(prUi.fixPrompt)}</div>
              <div class="wk-quiz-opts">
                ${fixOpts.map(opt => {
                  const okChoice = opt === cleanR;
                  const cls = isFixed ? (okChoice ? "ok" : "") : "";
                  return `<button type="button" class="wk-opt-btn ${cls}" data-wk-fix="${okChoice ? "1" : "0"}" ${isFixed ? "disabled" : ""}>${esc(opt)}</button>`;
                }).join("")}
              </div>
              ${isFixed ? `
                <div class="wk-quiz-exp ok" style="margin-top:12px;">
                  <div><strong>${esc(prUi.fixedOk)}</strong> (${esc(L(curPr.tr))})</div>
                </div>
                <div class="wk-prac-controls" style="margin-top:10px;">
                  <button type="button" class="mini-btn" id="wkPrSlowBtn">${esc(prUi.slow)}</button>
                  <button type="button" class="btn primary" id="wkPrNormBtn" style="padding:8px 14px;font-size:13px;">${esc(prUi.normal)}</button>
                  <button type="button" class="mini-btn ${wkRecActive ? "active" : ""}" id="wkPrRecBtn">${esc(wkRecActive ? prUi.recStop : prUi.recStart)}</button>
                  ${wkRecUrl ? `<button type="button" class="mini-btn" id="wkPrPlayMineBtn">${esc(prUi.playMine)}</button>` : ""}
                </div>
              ` : ""}
            </div>
          `) : ""}

          ${u.linkVowelLab ? `<div style="margin-top:12px;"><button class="mini-btn" id="wkOpenVowelBtn">${t().wkOpenVowel}</button></div>` : ""}
          ${u.id === "ru_p1" ? `<div style="margin-top:12px;"><button class="mini-btn" id="wkOpenConsBtn">${t().wkOpenCons}</button></div>` : ""}

          <div class="wk-step-nav">
            ${prIdx > 0 ? `<button class="btn" id="wkPrPrevBtn">${prevLbl}</button>` : `<button class="btn" id="wkStepPrevBtn">${prevLbl}</button>`}
            ${prIdx < pracItems.length - 1
              ? `<button class="btn primary" id="wkPrNextBtn">${esc(prUi.nextPr)}</button>`
              : `<button class="btn primary" id="wkStepNextBtn">${stepLbls[4]} →</button>`}
          </div>
        </div>
      `;
    } else {
      const qTypeBadge = curQ ? typeBadgeLabel(curQ.type || "mc") : "";
      const ordPick = (qState.ordPicks && qState.ordPicks[qi]) || [];
      const ordUi = {
        ru: { ph: "Нажимайте на плитки ниже по порядку...", clear: "Сбросить", check: "Проверить" },
        uk: { ph: "Натискайте на плитки нижче по порядку...", clear: "Скинути", check: "Перевірити" },
        en: { ph: "Tap tiles below in order...", clear: "Clear", check: "Check Answer" },
        ko: { ph: "아래 조각을 순서대로 눌러 문장을 완성하세요...", clear: "지우기", check: "정답 확인" }
      }[state.lang] || { ph: "Tap tiles below...", clear: "Clear", check: "Check" };
      stepBody = `
        <div class="card wk-section-card wk-step-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <div class="wk-step-title" style="margin:0;">${stepLbls[4]}</div>
              ${qTypeBadge ? `<span class="pill">${esc(qTypeBadge)}</span>` : ""}
            </div>
            <span class="pill">${qi + 1} / ${quizzes.length}</span>
          </div>
          <div class="wk-q-progress"><div class="wk-q-progress-fill" style="width:${Math.round(((qi + (isQAnswered ? 1 : 0)) / Math.max(1, quizzes.length)) * 100)}%"></div></div>
          ${curQ ? `
            <div class="wk-quiz-item" style="margin-top:10px;">
              <div class="wk-quiz-q">
                <span style="font-size:15px;">Q${qi + 1}. ${esc(L(curQ.prompt))}</span>
                ${curQ.speak ? `<button class="btn primary" data-wk-qspeak="${qi}" style="padding:6px 12px;font-size:12.5px;">▶ ${state.lang === "ko" ? "듣기" : state.lang === "en" ? "Listen" : "Слушать"}</button>` : ""}
              </div>
              ${curQ.type === "order" ? `
                <div class="wk-order-slot ${isQAnswered ? (picked === curQ.ans ? "ok" : "no") : ""}">
                  ${ordPick.length === 0
                    ? `<span class="wk-order-ph">${esc(ordUi.ph)}</span>`
                    : ordPick.map((bIdx, pos) => `<button type="button" class="wk-order-chip placed" data-wk-ord-rm="${pos}" ${isQAnswered ? "disabled" : ""}>${esc(curQ.bank[bIdx].text)}</button>`).join("")}
                </div>
                <div class="wk-order-bank">
                  ${curQ.bank.map((item, bIdx) => {
                    const used = ordPick.includes(bIdx);
                    return `<button type="button" class="wk-order-chip ${used ? "used" : ""}" data-wk-ord-add="${bIdx}" ${used || isQAnswered ? "disabled" : ""}>${esc(item.text)}</button>`;
                  }).join("")}
                </div>
                ${!isQAnswered ? `
                  <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
                    <button type="button" class="btn" id="wkOrdClearBtn" ${ordPick.length === 0 ? "disabled" : ""}>${esc(ordUi.clear)}</button>
                    <button type="button" class="btn primary" id="wkOrdCheckBtn" ${ordPick.length < curQ.tokens.length ? "disabled" : ""}>${esc(ordUi.check)}</button>
                  </div>
                ` : ""}
              ` : `
                <div class="wk-quiz-opts ${curQ.type === "ox" ? "ox-grid" : ""}">
                  ${(curQ.opts || []).map((opt, oi) => {
                    let cls = curQ.type === "ox" ? "ox-btn " : "";
                    if (isQAnswered) {
                      if (oi === curQ.ans) cls += "ok";
                      else if (oi === picked) cls += "no";
                    }
                    return `<button class="wk-opt-btn ${cls}" data-wk-qi="${qi}" data-wk-oi="${oi}" ${isQAnswered ? "disabled" : ""}>${esc(opt)}</button>`;
                  }).join("")}
                </div>
              `}
              ${isQAnswered ? renderAudioPills(curQ.audioAfter || curQ.opts || (curQ.speak ? [curQ.speak] : [])) : ""}
              ${isQAnswered ? `
                <div class="wk-quiz-exp ${picked === curQ.ans ? "ok" : "no"}">
                  <strong>${picked === curQ.ans ? t().correctMsg : t().wrongSrs}</strong>
                  <div>${esc(L(curQ.exp))}</div>
                </div>
              ` : ""}
            </div>
          ` : ""}
          <div class="wk-step-nav">
            <button class="btn" id="wkStepPrevBtn">${prevLbl}</button>
            ${isQAnswered && qi < quizzes.length - 1
              ? `<button class="btn primary" id="wkNextQBtn">${t().next}</button>`
              : allAnswered
                ? `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><span class="pill green">${t().wkUnitDone} (${correctCount}/${quizzes.length})</span>${nextUnit ? `<button class="btn primary" id="wkNextUnitBtn">${t().wkNextUnit}</button>` : ""}</div>`
                : `<span></span>`}
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="wk-unit-banner">
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
          <span class="wk-code-badge">${esc(u.code)}</span>
          <span class="pill">${tierLabel(u.tier)}</span>
          <span class="pill">${trackLabel(u.track)}</span>
          ${isDone ? `<span class="pill green">${t().wkDone}</span>` : ""}
        </div>
        <h2 style="font-family:var(--font-ko);font-size:19px;font-weight:800;margin:0;">${esc(L(u.title))}</h2>
      </div>

      <div class="wk-stepper">
        ${stepLbls.map((lbl, si) => `
          <button class="wk-stepper-btn ${si === step ? "active" : (si < step ? "done" : "")}" data-wk-step="${si}">${esc(lbl)}</button>
        `).join("")}
      </div>

      ${stepBody}
    `;

    root.querySelectorAll("[data-wk-step]").forEach(b => {
      b.onclick = () => { state.wkStep = Number(b.dataset.wkStep); render(); };
    });
    const prevBtn = document.getElementById("wkStepPrevBtn");
    if (prevBtn) prevBtn.onclick = () => {
      if (step === 4 && state.wkQIdx > 0) { state.wkQIdx--; }
      else { state.wkStep = Math.max(0, step - 1); }
      render();
    };
    const stepNextBtn = document.getElementById("wkStepNextBtn");
    if (stepNextBtn) stepNextBtn.onclick = () => { stopWkRecorder(); state.wkStep = Math.min(4, step + 1); render(); window.scrollTo({ top: 0, behavior: "smooth" }); };

    const detBtn = document.getElementById("wkDetailToggleBtn");
    if (detBtn) detBtn.onclick = () => { state.wkDetailOpen = !state.wkDetailOpen; render(); };

    const diagSpeak = document.getElementById("wkDiagSpeakBtn");
    if (diagSpeak) diagSpeak.onclick = () => speakText(u.diagnosis.speak || u.diagnosis.rightKo);

    const wSpeak = document.getElementById("wkWarmupSpeakBtn");
    if (wSpeak && curW && curW.speak) wSpeak.onclick = () => speakText(curW.speak);

    root.querySelectorAll("[data-wk-wopt]").forEach(btn => {
      btn.onclick = () => {
        if (!state.wkQuizState.warmups) state.wkQuizState.warmups = {};
        if (state.wkQuizState.warmups[wi] !== undefined) return;
        state.wkQuizState.warmups[wi] = Number(btn.dataset.wkWopt);
        render();
      };
    });

    // Step 1 Tap-to-Match mini-game bindings
    root.querySelectorAll("[data-wk-ml]").forEach(btn => {
      btn.onclick = () => {
        if (!curW || curW.type !== "match") return;
        const idx = Number(btn.dataset.wkMl);
        if (!state.wkQuizState.matchState) state.wkQuizState.matchState = {};
        if (!state.wkQuizState.matchState[wi]) state.wkQuizState.matchState[wi] = { selL: null, matched: [] };
        state.wkQuizState.matchState[wi].selL = idx;
        if (curW.items[idx] && curW.items[idx].ko) speakText(curW.items[idx].ko);
        render();
      };
    });
    root.querySelectorAll("[data-wk-mr]").forEach(btn => {
      btn.onclick = () => {
        if (!curW || curW.type !== "match") return;
        const origIdx = Number(btn.dataset.wkMr);
        if (!state.wkQuizState.matchState) state.wkQuizState.matchState = {};
        if (!state.wkQuizState.matchState[wi]) state.wkQuizState.matchState[wi] = { selL: null, matched: [] };
        const ms = state.wkQuizState.matchState[wi];
        if (ms.selL === null) {
          showToast(state.lang === "ko" ? "먼저 왼쪽 한국어 카드를 눌러 주세요." : "Tap a Korean card on the left first.");
          return;
        }
        if (ms.selL === origIdx) {
          if (!ms.matched.includes(origIdx)) ms.matched.push(origIdx);
          ms.selL = null;
          if (ms.matched.length === curW.items.length) {
            if (!state.wkQuizState.warmups) state.wkQuizState.warmups = {};
            state.wkQuizState.warmups[wi] = "matched";
          }
          render();
        } else {
          ms.selL = null;
          showToast(state.lang === "ko" ? "뜻이 맞지 않아요. 다시 짝을 찾아 보세요!" : "Not a match — try another pair!");
          render();
        }
      };
    });

    const wPrevBtn = document.getElementById("wkWPrevBtn");
    if (wPrevBtn) wPrevBtn.onclick = () => { state.wkWIdx = Math.max(0, wi - 1); render(); };
    const wNextBtn = document.getElementById("wkWNextBtn");
    if (wNextBtn) wNextBtn.onclick = () => { state.wkWIdx = Math.min(warmups.length - 1, wi + 1); render(); };

    // Step 4 Practice bindings
    const prTargetSay = curPr ? (curPr.speak || String(curPr.right || "").replace(/[×○]/g, "").trim()) : "";
    const prSlowBtn = document.getElementById("wkPrSlowBtn");
    if (prSlowBtn && prTargetSay) prSlowBtn.onclick = () => speakText(prTargetSay, null, 0.75);
    const prNormBtn = document.getElementById("wkPrNormBtn");
    if (prNormBtn && prTargetSay) prNormBtn.onclick = () => speakText(prTargetSay, null, 1.0);
    const prRecBtn = document.getElementById("wkPrRecBtn");
    if (prRecBtn) {
      prRecBtn.onclick = async () => {
        if (wkRecActive) {
          stopWkRecorder();
          render();
          return;
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
          showToast(state.lang === "ko" ? "이 브라우저에서는 녹음을 지원하지 않아요. 원어민 소리를 따라 말해 보세요." : "Recording not supported on this browser.");
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          wkRecChunks = [];
          wkMediaRec = new MediaRecorder(stream);
          wkMediaRec.ondataavailable = (e) => { if (e.data && e.data.size > 0) wkRecChunks.push(e.data); };
          wkMediaRec.onstop = () => {
            stream.getTracks().forEach(tr => tr.stop());
            if (wkRecUrl) { try { URL.revokeObjectURL(wkRecUrl); } catch (_) {} }
            if (wkRecChunks.length) wkRecUrl = URL.createObjectURL(new Blob(wkRecChunks, { type: wkMediaRec.mimeType || "audio/webm" }));
            wkRecActive = false;
            render();
          };
          wkMediaRec.start();
          wkRecActive = true;
          render();
        } catch (_) {
          showToast(state.lang === "ko" ? "마이크 권한이 필요합니다." : "Microphone permission required.");
        }
      };
    }
    const prPlayMineBtn = document.getElementById("wkPrPlayMineBtn");
    if (prPlayMineBtn && wkRecUrl) {
      prPlayMineBtn.onclick = () => {
        stopAudio();
        const a = new Audio(wkRecUrl);
        currentAudio = a;
        a.play().catch(() => {});
      };
    }
    root.querySelectorAll("[data-wk-fix]").forEach(btn => {
      btn.onclick = () => {
        if (btn.dataset.wkFix === "1") {
          if (!state.wkQuizState.pracFixed) state.wkQuizState.pracFixed = {};
          state.wkQuizState.pracFixed[prIdx] = true;
          if (prTargetSay) speakText(prTargetSay, null, 1.0);
          render();
        } else {
          showToast(state.lang === "ko" ? "다시 한 번 자연스러운 표현을 골라 보세요!" : "Try the other natural Korean option!");
        }
      };
    });
    const prPrevBtn = document.getElementById("wkPrPrevBtn");
    if (prPrevBtn) prPrevBtn.onclick = () => { stopWkRecorder(); wkRecUrl = null; state.wkPIdx = Math.max(0, prIdx - 1); render(); };
    const prNextBtn = document.getElementById("wkPrNextBtn");
    if (prNextBtn) prNextBtn.onclick = () => { stopWkRecorder(); wkRecUrl = null; state.wkPIdx = Math.min(pracItems.length - 1, prIdx + 1); render(); };

    const vowelBtn = document.getElementById("wkOpenVowelBtn");
    if (vowelBtn) vowelBtn.onclick = () => { window.location.href = "vowels/index.html"; };

    const consBtn = document.getElementById("wkOpenConsBtn");
    if (consBtn) consBtn.onclick = () => { window.location.href = "consonants/index.html"; };

    const refreshWkDiag = () => {
      const slot = document.getElementById("wkDiagSlot");
      if (!slot) return;
      if (u.id === "ru_p1") {
        slot.innerHTML = renderPlosiveDiagHtml("plosive");
        bindPlosiveDiag(slot, refreshWkDiag);
      } else if (u.id === "ru_p2") {
        slot.innerHTML = renderVowelDiagHtml();
        bindVowelDiag(slot, refreshWkDiag);
      }
    };
    const wkSlot = document.getElementById("wkDiagSlot");
    if (wkSlot) {
      if (u.id === "ru_p1") bindPlosiveDiag(wkSlot, refreshWkDiag);
      if (u.id === "ru_p2") bindVowelDiag(wkSlot, refreshWkDiag);
    }

    root.querySelectorAll("[data-wk-say]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        speakText(btn.dataset.wkSay);
      };
    });

    root.querySelectorAll("[data-wk-speak]").forEach(row => {
      row.onclick = () => {
        const p = u.pairs[Number(row.dataset.wkSpeak)];
        if (p) speakText(p.speak || p.right);
      };
    });

    root.querySelectorAll("[data-wk-qspeak]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const q = quizzes[Number(btn.dataset.wkQspeak)];
        if (q && q.speak) speakText(q.speak);
      };
    });

    const finalizeWeaknessQuizCheck = () => {
      state.todayCount++;
      const nowDone = quizzes.every((_, i) => state.wkQuizState[i] !== undefined);
      if (nowDone) {
        state.weaknessDone[u.id] = true;
      }
      saveStore();
      updateHeaderAndNav();
      render();
      if (nowDone) {
        const okCnt = quizzes.filter((qq, i) => state.wkQuizState[i] === qq.ans).length;
        showCompleteModal({
          unitTitle: L(u.title),
          scoreText: `${okCnt} / ${quizzes.length}`,
          onList: () => { state.nav = "weakness"; state.subView = null; render(); },
          onReview: () => {
            state.wkQuizState = {}; state.wkStep = 0; state.wkWIdx = 0; state.wkPIdx = 0; state.wkQIdx = 0; state.wkDetailOpen = false;
            render(); window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      }
    };

    root.querySelectorAll("[data-wk-qi]").forEach(btn => {
      btn.onclick = () => {
        const qIdx = Number(btn.dataset.wkQi);
        const oi = Number(btn.dataset.wkOi);
        const q = quizzes[qIdx];
        if (!q || state.wkQuizState[qIdx] !== undefined) return;
        state.wkQuizState[qIdx] = oi;
        if (oi !== q.ans) {
          if (q.srs) {
            addToSRS({ word: q.srs.word, ru: q.srs.ru, uk: q.srs.uk, en: q.srs.en, ko: q.srs.ko, ex: "" });
          }
          recordMistake({
            id: `wk_${u.id}_${qIdx}`,
            source: L(u.title),
            prompt: q.prompt || q.q,
            opts: q.opts,
            ans: q.ans,
            speak: q.speak || ""
          });
        }
        finalizeWeaknessQuizCheck();
      };
    });

    // Step 5 Word-Order Tile Assembly bindings
    root.querySelectorAll("[data-wk-ord-add]").forEach(btn => {
      btn.onclick = () => {
        if (!curQ || curQ.type !== "order" || isQAnswered) return;
        const bIdx = Number(btn.dataset.wkOrdAdd);
        if (!state.wkQuizState.ordPicks) state.wkQuizState.ordPicks = {};
        if (!state.wkQuizState.ordPicks[qi]) state.wkQuizState.ordPicks[qi] = [];
        if (!state.wkQuizState.ordPicks[qi].includes(bIdx)) {
          state.wkQuizState.ordPicks[qi].push(bIdx);
          render();
        }
      };
    });
    root.querySelectorAll("[data-wk-ord-rm]").forEach(btn => {
      btn.onclick = () => {
        if (!curQ || curQ.type !== "order" || isQAnswered) return;
        const pos = Number(btn.dataset.wkOrdRm);
        if (state.wkQuizState.ordPicks && state.wkQuizState.ordPicks[qi]) {
          state.wkQuizState.ordPicks[qi].splice(pos, 1);
          render();
        }
      };
    });
    const ordClearBtn = document.getElementById("wkOrdClearBtn");
    if (ordClearBtn) {
      ordClearBtn.onclick = () => {
        if (state.wkQuizState.ordPicks) state.wkQuizState.ordPicks[qi] = [];
        render();
      };
    }
    const ordCheckBtn = document.getElementById("wkOrdCheckBtn");
    if (ordCheckBtn) {
      ordCheckBtn.onclick = () => {
        if (!curQ || curQ.type !== "order" || isQAnswered) return;
        const picks = (state.wkQuizState.ordPicks && state.wkQuizState.ordPicks[qi]) || [];
        if (picks.length < curQ.tokens.length) return;
        const built = picks.map(bIdx => curQ.bank[bIdx].text).join(curQ.joiner);
        const ok = built === curQ.targetStr;
        state.wkQuizState[qi] = ok ? 1 : 0;
        if (curQ.speak) speakText(curQ.speak);
        finalizeWeaknessQuizCheck();
      };
    }

    const nextQBtn = document.getElementById("wkNextQBtn");
    if (nextQBtn) nextQBtn.onclick = () => { state.wkQIdx = Math.min(quizzes.length - 1, qi + 1); render(); };

    const nextBtn = document.getElementById("wkNextUnitBtn");
    if (nextBtn && nextUnit) {
      nextBtn.onclick = () => {
        state.wkQuizState = {};
        state.wkStep = 0;
        state.wkWIdx = 0;
        state.wkPIdx = 0;
        state.wkDetailOpen = false;
        state.wkQIdx = 0;
        state.subView = { type: "weaknessUnit", l1: l1.id, unitId: nextUnit.id };
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }
  }

  // ==================== STAGE 0: HANGUL LESSON + SYLLABLE BUILDER + QUIZ ====================
  // All 19 Korean initial consonants & 21 vowels (Unicode Hangul Jamo indices)
  const CHO_LIST = [
    { ch: "ㄱ", idx: 0 }, { ch: "ㄲ", idx: 1 }, { ch: "ㄴ", idx: 2 }, { ch: "ㄷ", idx: 3 },
    { ch: "ㄸ", idx: 4 }, { ch: "ㄹ", idx: 5 }, { ch: "ㅁ", idx: 6 }, { ch: "ㅂ", idx: 7 },
    { ch: "ㅃ", idx: 8 }, { ch: "ㅅ", idx: 9 }, { ch: "ㅆ", idx: 10 }, { ch: "ㅇ", idx: 11 },
    { ch: "ㅈ", idx: 12 }, { ch: "ㅉ", idx: 13 }, { ch: "ㅊ", idx: 14 }, { ch: "ㅋ", idx: 15 },
    { ch: "ㅌ", idx: 16 }, { ch: "ㅍ", idx: 17 }, { ch: "ㅎ", idx: 18 }
  ];
  const JUNG_LIST = [
    { ch: "ㅏ", idx: 0 }, { ch: "ㅐ", idx: 1 }, { ch: "ㅑ", idx: 2 }, { ch: "ㅒ", idx: 3 },
    { ch: "ㅓ", idx: 4 }, { ch: "ㅔ", idx: 5 }, { ch: "ㅕ", idx: 6 }, { ch: "ㅖ", idx: 7 },
    { ch: "ㅗ", idx: 8 }, { ch: "ㅘ", idx: 9 }, { ch: "ㅙ", idx: 10 }, { ch: "ㅚ", idx: 11 },
    { ch: "ㅛ", idx: 12 }, { ch: "ㅜ", idx: 13 }, { ch: "ㅝ", idx: 14 }, { ch: "ㅞ", idx: 15 },
    { ch: "ㅟ", idx: 16 }, { ch: "ㅠ", idx: 17 }, { ch: "ㅡ", idx: 18 }, { ch: "ㅢ", idx: 19 },
    { ch: "ㅣ", idx: 20 }
  ];
  // All 27 standard Korean final consonants (Unicode Jongseong 1..27) + none (0)
  const JONG_SINGLE = [
    { ch: "∅", idx: 0 }, { ch: "ㄱ", idx: 1 }, { ch: "ㄲ", idx: 2 }, { ch: "ㄴ", idx: 4 },
    { ch: "ㄷ", idx: 7 }, { ch: "ㄹ", idx: 8 }, { ch: "ㅁ", idx: 16 }, { ch: "ㅂ", idx: 17 },
    { ch: "ㅅ", idx: 19 }, { ch: "ㅆ", idx: 20 }, { ch: "ㅇ", idx: 21 }, { ch: "ㅈ", idx: 22 },
    { ch: "ㅊ", idx: 23 }, { ch: "ㅋ", idx: 24 }, { ch: "ㅌ", idx: 25 }, { ch: "ㅍ", idx: 26 },
    { ch: "ㅎ", idx: 27 }
  ];
  const JONG_DOUBLE = [
    { ch: "ㄳ", idx: 3 }, { ch: "ㄵ", idx: 5 }, { ch: "ㄶ", idx: 6 }, { ch: "ㄺ", idx: 9 },
    { ch: "ㄻ", idx: 10 }, { ch: "ㄼ", idx: 11 }, { ch: "ㄽ", idx: 12 }, { ch: "ㄾ", idx: 13 },
    { ch: "ㄿ", idx: 14 }, { ch: "ㅀ", idx: 15 }, { ch: "ㅄ", idx: 18 }
  ];
  const JONG_LIST = [...JONG_SINGLE, ...JONG_DOUBLE];
  const BASIC_CHO = CHO_LIST.filter(c => !["ㄲ", "ㄸ", "ㅃ", "ㅆ", "ㅉ"].includes(c.ch));
  const BASIC_JUNG = JUNG_LIST.filter(v => ["ㅏ", "ㅓ", "ㅗ", "ㅜ", "ㅡ", "ㅣ", "ㅐ", "ㅔ", "ㅑ", "ㅕ", "ㅛ", "ㅠ"].includes(v.ch));

  // Hybrid Way C: Automatic L1-specific tip card injected inside regular pronunciation & curriculum lessons
  function getL1TipFor(targetId) {
    const l1 = state.weaknessL1 || "ru";
    const map = (window.GAGA_L1_TIPS && window.GAGA_L1_TIPS[l1]) || null;
    return map ? map[targetId] || null : null;
  }

  function renderL1TipCardHtml(targetId) {
    const info = getL1TipFor(targetId);
    if (!info) return "";
    const l1Code = (state.weaknessL1 || "ru").toUpperCase();
    const badgeLbl = { ru: `Совет (${l1Code})`, uk: `Порада (${l1Code})`, en: `${l1Code} Tip`, ko: `${l1Code} 언어권 주의 팁` }[state.lang] || `${l1Code} Tip`;
    const clinicLbl = { ru: "Открыть тренировку →", uk: "Відкрити тренування →", en: "Practice Weakness →", ko: "약점 공략 바로가기 →" }[state.lang] || "Practice →";
    const labLbl = info.labUrl && info.labUrl.includes("vowels") ? t().hgAiBtn : t().wkOpenCons;
    return `
      <div class="l1-tip-card">
        <div class="l1-tip-head">
          <span class="l1-tip-badge">${esc(badgeLbl)}</span>
          <div class="l1-tip-actions">
            ${info.labUrl ? `<button class="mini-btn" data-l1-lab="${esc(info.labUrl)}">${esc(labLbl)}</button>` : ""}
            ${info.clinicId ? `<button class="mini-btn active" data-l1-clinic="${esc(info.clinicId)}">${esc(clinicLbl)}</button>` : ""}
          </div>
        </div>
        <div class="l1-tip-text">${esc(L(info.tip))}</div>
      </div>
    `;
  }

  function bindL1TipCard(root) {
    root.querySelectorAll("[data-l1-clinic]").forEach(btn => {
      btn.onclick = () => {
        state.wkQuizState = {};
        state.wkStep = 0;
        state.wkDetailOpen = false;
        state.wkQIdx = 0;
        state.subView = { type: "weaknessUnit", l1: state.weaknessL1 || "ru", unitId: btn.dataset.l1Clinic };
        render();
      };
    });
    root.querySelectorAll("[data-l1-lab]").forEach(btn => {
      btn.onclick = () => { window.location.href = btn.dataset.l1Lab; };
    });
  }

  function renderHangulLesson(root, hgId) {
    const mod = (window.GAGA_HANGUL || []).find(x => x.id === hgId);
    if (!mod) return;
    const isUnifiedStudio = !mod.hideTrace && mod.builderMode !== "batchim";
    if (isUnifiedStudio && state.hgTab === "trace") state.hgTab = "cards";
    const studioTabLbl = { ru: "Учить и писать", uk: "Вчити й писати", en: "Learn & Write", ko: "익히기 · 쓰기" }[state.lang] || "Learn & Write";
    const studioUi = {
      ru: { write: "Писать и слушать", grid: "Вся таблица", writeBtn: "Писать →" },
      uk: { write: "Писати й слухати", grid: "Уся таблиця", writeBtn: "Писати →" },
      en: { write: "Write & Listen", grid: "Overview Grid", writeBtn: "Write →" },
      ko: { write: "쓰며 익히기", grid: "전체 한눈에 보기", writeBtn: "쓰기 →" }
    }[state.lang] || { write: "쓰며 익히기", grid: "전체 한눈에 보기", writeBtn: "쓰기 →" };
    if (!state.hgStudioMode) state.hgStudioMode = "write";

    root.innerHTML = `
      <div class="section-title">
        <h2>${esc(L(mod.title))}</h2>
        <span class="pill green">${esc(mod.num)}</span>
      </div>
      ${renderL1TipCardHtml(mod.id)}
      ${mod.intro ? `<div class="grammar-box" style="font-size:13.5px;">${esc(L(mod.intro))}</div>` : ""}
      ${mod.aiCoachUrl ? `
        <div class="ai-banner">
          <div style="font-size:13.5px;font-weight:700;">${esc(L({ ru: "Проверьте произношение гласных через микрофон", uk: "Перевірте вимову голосних через мікрофон", en: "Check your vowel pronunciation live with your mic", ko: "마이크로 따라 말하며 확인하는 모음 발음 연습" }))}</div>
          <button class="play-main-btn" id="hgAiCoachBtn">${t().hgAiBtn}</button>
        </div>
      ` : ""}
      <div class="tabs">
        <button class="tab-btn ${state.hgTab === "cards" ? "active" : ""}" data-hgtab="cards">${isUnifiedStudio ? esc(studioTabLbl) : t().hgCardsTab}</button>
        ${!mod.hideTrace && !isUnifiedStudio ? `<button class="tab-btn ${state.hgTab === "trace" ? "active" : ""}" data-hgtab="trace">${t().hgTraceTab}</button>` : ""}
        ${mod.builderMode ? `<button class="tab-btn ${state.hgTab === "builder" ? "active" : ""}" data-hgtab="builder">${t().hgBuilderTab}</button>` : ""}
        <button class="tab-btn ${state.hgTab === "quiz" ? "active" : ""}" data-hgtab="quiz">${t().hgQuizTab}</button>
      </div>
      <div id="hgBody"></div>
    `;

    const aiBtn = document.getElementById("hgAiCoachBtn");
    if (aiBtn) aiBtn.onclick = () => { window.location.href = mod.aiCoachUrl; };
    bindL1TipCard(root);
    root.querySelectorAll("[data-hgtab]").forEach(btn => {
      btn.onclick = () => {
        state.hgTab = btn.dataset.hgtab;
        state.pIdx = 0; state.pState = {};
        state.hgBuilder = { cho: 0, jung: 0, jong: 0 };
        state.hgMissionStatus = null;
        renderHangulLesson(root, hgId);
      };
    });

    const body = document.getElementById("hgBody");
    if (state.hgTab === "cards") {
      const studioModeBar = isUnifiedStudio ? `
        <div class="hg-studio-bar">
          <button type="button" class="hg-studio-pill ${state.hgStudioMode === "write" ? "active" : ""}" data-hg-smode="write">${esc(studioUi.write)}</button>
          <button type="button" class="hg-studio-pill ${state.hgStudioMode === "grid" ? "active" : ""}" data-hg-smode="grid">${esc(studioUi.grid)}</button>
        </div>
      ` : "";

      if (isUnifiedStudio && state.hgStudioMode === "write") {
        body.innerHTML = `${studioModeBar}<div id="hgStudioWriteSlot"></div>`;
        body.querySelectorAll("[data-hg-smode]").forEach(btn => {
          btn.onclick = () => {
            state.hgStudioMode = btn.dataset.hgSmode;
            renderHangulLesson(root, hgId);
          };
        });
        const slot = document.getElementById("hgStudioWriteSlot");
        if (slot) renderHangulTracer(slot, mod);
        return;
      }

      const renderHgCards = (items) => `
        <div class="hg-grid">
          ${items.map(it => `
            <div class="hg-card">
              <div class="hg-top">
                <div class="hg-glyph" style="${it.spoken ? "font-size:20px;" : ""}" data-hg-speak="${esc(it.audio || it.read)}">${esc(it.char)}</div>
                <div style="flex:1;">
                  ${it.spoken ? `<div style="font-family:var(--font-ko);font-size:15px;font-weight:900;color:var(--primary);">→ ${esc(it.spoken)}</div>` : ""}
                  <div class="hg-phon">${["hg_vowels", "hg_consonants", "hg_double", "hg_batchim"].includes(mod.id) ? esc(it.rom) : `${esc(it.ipa)} · ${esc(it.rom)}`}</div>
                  ${!it.spoken ? `<div style="font-size:12px;color:var(--text-light);font-family:var(--font-ko);">${esc(it.read)}</div>` : ""}
                </div>
                <button class="mini-btn" data-hg-speak="${esc(it.audio || it.read)}"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg></button>
              </div>
              <div class="hg-tip">${esc(L(it.tip))}</div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                <div class="hg-ex" data-hg-speak="${esc(it.ex.split('(')[0].split('[')[0].trim())}"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg> ${esc(it.ex)}</div>
                ${isUnifiedStudio ? `<button type="button" class="mini-btn" data-hg-write-char="${esc(it.char)}" style="font-size:11.5px;padding:4px 9px;">${esc(studioUi.writeBtn)}</button>` : ""}
              </div>
            </div>
          `).join("")}
        </div>
      `;

      const sectionsHtml = mod.partTabs && mod.sections && mod.sections.length
        ? (() => {
            const pIdx = Math.min(state.hgPartIdx || 0, mod.sections.length - 1);
            const sec = mod.sections[pIdx];
            return `
              <div class="practice-pills" style="margin-top:4px;">
                ${mod.sections.map((s, si) => `
                  <button class="practice-pill ${si === pIdx ? "active" : ""}" data-hgpart="${si}">
                    ${esc(L(s.tabLabel || s.heading))}
                  </button>
                `).join("")}
              </div>
              <div class="section-title" style="margin-top:8px;">
                <h2>${esc(L(sec.heading))}</h2>
                <span class="pill">${sec.items.length}</span>
              </div>
              ${sec.ruleDesc ? `<div class="grammar-box" style="font-size:13.5px;margin-bottom:14px;"> ${esc(L(sec.ruleDesc))}</div>` : ""}
              ${renderHgCards(sec.items)}
            `;
          })()
        : mod.sections && mod.sections.length
        ? mod.sections.map((sec, si) => `
            <div class="section-title" style="margin-top:${si === 0 ? "4px" : "24px"};">
              <h2>${esc(L(sec.heading))}</h2>
              <span class="pill">${sec.items.length}</span>
            </div>
            ${renderHgCards(sec.items)}
          `).join("")
        : renderHgCards(mod.items);

      const hgDiagKind = mod.id === "hg_vowels" ? "vowel" : (mod.id === "hg_consonants" ? "plosive" : null);
      const renderHgDiagSlot = () => hgDiagKind === "vowel" ? renderVowelDiagHtml() : (hgDiagKind === "plosive" ? renderPlosiveDiagHtml("all") : "");
      const isConsCollapsible = hgDiagKind === "plosive";
      const diagOpen = !isConsCollapsible || Boolean(state.hgDiagOpen);
      const diagToggleLbl = diagOpen
        ? ({ ru: "Скрыть схему рта ▲", uk: "Сховати схему рота ▲", en: "Hide Mouth Diagram ▲", ko: "입 모양 그림 접기 ▲" }[state.lang] || "Hide ▲")
        : ({ ru: "Показать схему рта (입 모양 그림) ▼", uk: "Показати схему рота (입 모양 그림) ▼", en: "Show Mouth Diagram ▼", ko: "입 모양 그림으로 비교하기 ▼" }[state.lang] || "Show ▼");

      body.innerHTML = `
        ${studioModeBar}
        ${isConsCollapsible ? `<button type="button" class="wk-detail-toggle" id="hgDiagToggleBtn" style="margin-bottom:${diagOpen ? "10px" : "12px"};">${esc(diagToggleLbl)}</button>` : ""}
        ${hgDiagKind && diagOpen ? `<div id="hgDiagSlot" style="margin-bottom:14px;">${renderHgDiagSlot()}</div>` : ""}
        ${sectionsHtml}
      `;
      body.querySelectorAll("[data-hg-smode]").forEach(btn => {
        btn.onclick = () => {
          state.hgStudioMode = btn.dataset.hgSmode;
          renderHangulLesson(root, hgId);
        };
      });
      body.querySelectorAll("[data-hg-write-char]").forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          state.hgTraceChar = btn.dataset.hgWriteChar;
          state.hgStudioMode = "write";
          renderHangulLesson(root, hgId);
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      });
      const hgDiagToggle = document.getElementById("hgDiagToggleBtn");
      if (hgDiagToggle) {
        hgDiagToggle.onclick = () => {
          state.hgDiagOpen = !state.hgDiagOpen;
          renderHangulLesson(root, hgId);
        };
      }
      const refreshHgDiag = () => {
        const slot = document.getElementById("hgDiagSlot");
        if (!slot) return;
        slot.innerHTML = renderHgDiagSlot();
        if (hgDiagKind === "vowel") bindVowelDiag(slot, refreshHgDiag);
        if (hgDiagKind === "plosive") bindPlosiveDiag(slot, refreshHgDiag);
      };
      if (hgDiagKind && diagOpen) {
        const slot = document.getElementById("hgDiagSlot");
        if (slot) {
          if (hgDiagKind === "vowel") bindVowelDiag(slot, refreshHgDiag);
          if (hgDiagKind === "plosive") bindPlosiveDiag(slot, refreshHgDiag);
        }
      }
      body.querySelectorAll("[data-hgpart]").forEach(btn => {
        btn.onclick = () => {
          state.hgPartIdx = Number(btn.dataset.hgpart);
          renderHangulLesson(root, hgId);
        };
      });
      const consSyncMap = {
        "ㅂ": ["bilabial", "lax"], "ㅃ": ["bilabial", "tense"], "ㅍ": ["bilabial", "asp"],
        "ㄷ": ["alveolar", "lax"], "ㄸ": ["alveolar", "tense"], "ㅌ": ["alveolar", "asp"],
        "ㄱ": ["velar", "lax"], "ㄲ": ["velar", "tense"], "ㅋ": ["velar", "asp"],
        "ㅈ": ["palatal", "lax"], "ㅉ": ["palatal", "tense"], "ㅊ": ["palatal", "asp"],
        "ㅁ": ["nasal", "m"], "ㄴ": ["nasal", "n"], "ㅇ": ["nasal", "ng"],
        "ㅅ": ["fricative", "s"], "ㅆ": ["fricative", "ss"],
        "ㄹ": ["liquid", "r"], "ㅎ": ["glottal", "h"]
      };
      const vowelSyncSet = new Set(["ㅏ", "ㅓ", "ㅗ", "ㅜ", "ㅡ", "ㅣ", "ㅐ", "ㅔ"]);
      body.querySelectorAll("[data-hg-speak]").forEach(el => {
        el.onclick = () => {
          speakText(el.dataset.hgSpeak);
          const card = el.closest(".hg-card");
          const glyphEl = card && card.querySelector(".hg-glyph");
          const ch = glyphEl ? glyphEl.textContent.trim() : "";
          if (hgDiagKind === "vowel" && vowelSyncSet.has(ch)) {
            state.hgVowelDiag = ch;
            refreshHgDiag();
          } else if (hgDiagKind === "plosive" && consSyncMap[ch]) {
            state.wkDiagPlace = consSyncMap[ch][0];
            state.wkDiagType = consSyncMap[ch][1];
            refreshHgDiag();
          }
        };
      });
    } else if (state.hgTab === "trace") {
      renderHangulTracer(body, mod);
    } else if (state.hgTab === "builder") {
      renderHangulBuilder(body, mod);
    } else {
      // Hangul Sound Quiz (or Phonology Pronunciation Quiz for 0-5)
      const list = mod.sections && mod.sections.length ? mod.sections.flatMap(s => s.items) : mod.items;
      const cur = list[state.pIdx % list.length];
      if (mod.phonologyQuiz && cur.spoken) {
        if (state.pState.qKey !== cur.char) {
          const choices = shuffleArr([cur.spoken, ...(cur.distractors || [])]);
          state.pState = { qKey: cur.char, opts: choices, picked: null };
        }
        const ps = state.pState;
        body.innerHTML = `
          <div class="practice-stage">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <span class="pill">${(state.pIdx % list.length) + 1} / ${list.length}</span>
              <span style="font-size:12.5px;color:var(--text-muted);">${esc(cur.ipa)}</span>
            </div>
            <div style="text-align:center;margin:12px 0 16px;">
              <div style="font-family:var(--font-ko);font-size:34px;font-weight:900;margin-bottom:10px;">${esc(cur.char)}</div>
              <button class="play-main-btn" id="hgQuizPlay"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg> ${esc(locListen())}</button>
            </div>
            <div class="grid-3">
              ${ps.opts.map(o => {
                let cls = "";
                if (ps.picked) {
                  if (o === cur.spoken) cls = "ok";
                  else if (o === ps.picked) cls = "bad";
                }
                return `<button class="quiz-opt ${cls}" style="text-align:center;font-size:18px;font-weight:800;" data-hgopt="${esc(o)}" ${ps.picked ? "disabled" : ""}>${esc(o)}</button>`;
              }).join("")}
            </div>
            ${ps.picked ? `
              <div class="feedback-banner ${ps.picked === cur.spoken ? "ok" : "bad"}">
                ${ps.picked === cur.spoken ? t().correctMsg : `${esc(cur.char)} → ${esc(cur.spoken)} ${esc(cur.ipa)}`}
              </div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:8px;"> ${esc(L(cur.tip))}</div>
              <div style="margin-top:12px;text-align:right;">
                <button class="mini-btn active" id="hgQuizNext">${t().next}</button>
              </div>
            ` : ""}
          </div>
        `;
        document.getElementById("hgQuizPlay").onclick = () => speakText(cur.audio || cur.read);
        body.querySelectorAll("[data-hgopt]").forEach(btn => {
          btn.onclick = () => {
            ps.picked = btn.dataset.hgopt;
            if (ps.picked === cur.spoken) { state.todayCount++; saveStore(); updateHeaderAndNav(); }
            renderHangulLesson(root, hgId);
          };
        });
        const nx = document.getElementById("hgQuizNext");
        if (nx) nx.onclick = () => { state.pIdx++; state.pState = {}; renderHangulLesson(root, hgId); };
        return;
      }
      if (state.pState.qKey !== cur.char) {
        const others = shuffleArr(list.filter(x => x.char !== cur.char)).slice(0, 3);
        state.pState = { qKey: cur.char, opts: shuffleArr([cur, ...others]), picked: null };
      }
      const ps = state.pState;
      body.innerHTML = `
        <div class="practice-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="pill">${(state.pIdx % list.length) + 1} / ${list.length}</span>
            <span style="font-size:12.5px;color:var(--text-muted);">${t().hgQuizPrompt}</span>
          </div>
          <div style="text-align:center;margin:14px 0;">
            <button class="play-main-btn" id="hgQuizPlay"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg> ${esc(locListen())}</button>
          </div>
          <div class="grid-2">
            ${ps.opts.map(o => {
              let cls = "";
              if (ps.picked) {
                if (o.char === cur.char) cls = "ok";
                else if (o.char === ps.picked) cls = "bad";
              }
              return `<button class="quiz-opt ${cls}" style="text-align:center;font-size:22px;font-weight:900;" data-hgopt="${esc(o.char)}" ${ps.picked ? "disabled" : ""}>${esc(o.char)}</button>`;
            }).join("")}
          </div>
          ${ps.picked ? `
            <div class="feedback-banner ${ps.picked === cur.char ? "ok" : "bad"}">
              ${ps.picked === cur.char ? t().correctMsg : `${esc(cur.char)} ${esc(cur.ipa)} · ${esc(cur.rom)}`}
            </div>
            <div style="margin-top:12px;text-align:right;">
              <button class="mini-btn active" id="hgQuizNext">${t().next}</button>
            </div>
          ` : ""}
        </div>
      `;
      document.getElementById("hgQuizPlay").onclick = () => speakText(cur.audio || cur.read);
      body.querySelectorAll("[data-hgopt]").forEach(btn => {
        btn.onclick = () => {
          ps.picked = btn.dataset.hgopt;
          if (ps.picked === cur.char) { state.todayCount++; saveStore(); updateHeaderAndNav(); }
          renderHangulLesson(root, hgId);
        };
      });
      const nx = document.getElementById("hgQuizNext");
      if (nx) nx.onclick = () => { state.pIdx++; state.pState = {}; renderHangulLesson(root, hgId); };
    }
  }

  function renderHangulBuilder(body, mod) {
    const mode = mod.builderMode || "basic";
    const choSet = mode === "basic" ? BASIC_CHO : CHO_LIST;
    const jungSet = mode === "basic" ? BASIC_JUNG : JUNG_LIST;
    const showJong = mode === "batchim";

    const b = state.hgBuilder;
    const cho = choSet[b.cho] || choSet[0];
    const jung = jungSet[b.jung] || jungSet[0];
    const jong = showJong ? (JONG_LIST.find(x => x.idx === b.jong) || JONG_SINGLE[0]) : JONG_SINGLE[0];
    const syl = String.fromCharCode(0xAC00 + (cho.idx * 21 + jung.idx) * 28 + jong.idx);

    const pool = mod.missionPool && mod.missionPool.length ? mod.missionPool : ["가", "나", "고"];
    const targetSyl = pool[state.hgMissionIdx % pool.length];

    body.innerHTML = `
      <div class="builder-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
          <span style="font-weight:800;"> ${t().hgBuilderTitle}</span>
          <span class="pill">${choSet.length} × ${jungSet.length}${showJong ? " × 27" : ""}</span>
        </div>
        <div class="builder-preview">
          <div class="builder-char" id="builtSyl">${syl}</div>
          <div>
            <div style="font-family:var(--font-ko);font-weight:800;font-size:14.5px;margin-bottom:6px;">
              ${cho.ch} + ${jung.ch}${jong.idx ? ` + ${jong.ch}` : ""} = ${syl}
            </div>
            <button class="play-main-btn" id="speakBuiltBtn"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg> Listen (${syl})</button>
          </div>
        </div>
        <div class="builder-row-lbl">${t().hgCons} (${choSet.length})</div>
        <div class="builder-keys">
          ${choSet.map((c, i) => `<button class="b-key ${b.cho === i ? "active" : ""}" data-bcho="${i}">${c.ch}</button>`).join("")}
        </div>
        <div class="builder-row-lbl">${t().hgVow} (${jungSet.length})</div>
        <div class="builder-keys">
          ${jungSet.map((v, i) => `<button class="b-key ${b.jung === i ? "active" : ""}" data-bjung="${i}">${v.ch}</button>`).join("")}
        </div>
        ${showJong ? `
          <div class="builder-row-lbl">${t().hgFin} (16)</div>
          <div class="builder-keys">
            ${JONG_SINGLE.map(f => `<button class="b-key ${b.jong === f.idx ? "active" : ""}" data-bjong="${f.idx}">${f.ch}</button>`).join("")}
          </div>
          <div class="builder-row-lbl">${t().hgFinDouble} (11)</div>
          <div class="builder-keys">
            ${JONG_DOUBLE.map(f => `<button class="b-key ${b.jong === f.idx ? "active" : ""}" data-bjong="${f.idx}">${f.ch}</button>`).join("")}
          </div>
        ` : ""}
      </div>

      <div class="practice-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <strong style="font-size:14.5px;">${t().hgMissionTitle}</strong>
          <span class="pill">${(state.hgMissionIdx % pool.length) + 1} / ${pool.length}</span>
        </div>
        <p style="font-size:13px;color:var(--text-muted);margin-bottom:12px;">${t().hgMissionHint}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button class="play-main-btn" id="missionPlayBtn">${t().hgMissionPlay}</button>
          <button class="mini-btn active" id="missionCheckBtn">${t().check} (${syl})</button>
          <button class="mini-btn" id="missionNextBtn">${t().next}</button>
        </div>
        ${state.hgMissionStatus ? `
          <div class="feedback-banner ${state.hgMissionStatus}">
            ${state.hgMissionStatus === "ok" ? `${t().correctMsg} (${targetSyl})` : `${t().wrongSrs.split("—")[0]} → ${targetSyl}`}
          </div>
        ` : ""}
      </div>
    `;

    document.getElementById("speakBuiltBtn").onclick = () => speakText(syl);
    body.querySelectorAll("[data-bcho]").forEach(btn => {
      btn.onclick = () => {
        state.hgBuilder.cho = Number(btn.dataset.bcho);
        state.hgMissionStatus = null;
        renderHangulBuilder(body, mod);
        speakText(document.getElementById("builtSyl").textContent);
      };
    });
    body.querySelectorAll("[data-bjung]").forEach(btn => {
      btn.onclick = () => {
        state.hgBuilder.jung = Number(btn.dataset.bjung);
        state.hgMissionStatus = null;
        renderHangulBuilder(body, mod);
        speakText(document.getElementById("builtSyl").textContent);
      };
    });
    body.querySelectorAll("[data-bjong]").forEach(btn => {
      btn.onclick = () => {
        state.hgBuilder.jong = Number(btn.dataset.bjong);
        state.hgMissionStatus = null;
        renderHangulBuilder(body, mod);
        speakText(document.getElementById("builtSyl").textContent);
      };
    });

    document.getElementById("missionPlayBtn").onclick = () => speakText(targetSyl);
    document.getElementById("missionCheckBtn").onclick = () => {
      if (syl === targetSyl) {
        state.hgMissionStatus = "ok";
        state.todayCount++;
        saveStore();
        updateHeaderAndNav();
      } else {
        state.hgMissionStatus = "bad";
      }
      renderHangulBuilder(body, mod);
    };
    document.getElementById("missionNextBtn").onclick = () => {
      state.hgMissionIdx++;
      state.hgMissionStatus = null;
      renderHangulBuilder(body, mod);
      const nextTarget = pool[state.hgMissionIdx % pool.length];
      speakText(nextTarget);
    };
  }

  function renderHangulTracer(body, mod) {
    if (mod.builderMode === "batchim") {
      renderSyllableTracer(body, mod);
      return;
    }
    const strokesMap = window.HANGUL_STROKES || {};
    const allItems = mod.sections && mod.sections.length ? mod.sections.flatMap(s => s.items) : mod.items;
    let traceable = allItems.filter(it => strokesMap[it.char]);
    if (!traceable.length) {
      traceable = Object.keys(strokesMap).slice(0, 14).map(ch => ({ char: ch, read: ch }));
    }
    if (!state.hgTraceChar || !traceable.some(x => x.char === state.hgTraceChar)) {
      state.hgTraceChar = traceable[0].char;
    }
    const curItem = traceable.find(x => x.char === state.hgTraceChar) || traceable[0];
    const info = strokesMap[curItem.char];
    const consSyncMap = {
      "ㅂ": ["bilabial", "lax"], "ㅃ": ["bilabial", "tense"], "ㅍ": ["bilabial", "asp"],
      "ㄷ": ["alveolar", "lax"], "ㄸ": ["alveolar", "tense"], "ㅌ": ["alveolar", "asp"],
      "ㄱ": ["velar", "lax"], "ㄲ": ["velar", "tense"], "ㅋ": ["velar", "asp"],
      "ㅈ": ["palatal", "lax"], "ㅉ": ["palatal", "tense"], "ㅊ": ["palatal", "asp"],
      "ㅁ": ["nasal", "m"], "ㄴ": ["nasal", "n"], "ㅇ": ["nasal", "ng"],
      "ㅅ": ["fricative", "s"], "ㅆ": ["fricative", "ss"],
      "ㄹ": ["liquid", "r"], "ㅎ": ["glottal", "h"]
    };
    const vowelSyncSet = new Set(["ㅏ", "ㅓ", "ㅗ", "ㅜ", "ㅡ", "ㅣ", "ㅐ", "ㅔ"]);
    const traceDiagKind = (mod.id === "hg_vowels" && vowelSyncSet.has(curItem.char))
      ? "vowel"
      : (mod.id === "hg_consonants" && consSyncMap[curItem.char] ? "plosive" : null);
    if (traceDiagKind === "vowel") state.hgVowelDiag = curItem.char;
    if (traceDiagKind === "plosive") {
      state.wkDiagPlace = consSyncMap[curItem.char][0];
      state.wkDiagType = consSyncMap[curItem.char][1];
    }
    const traceExWord = curItem.ex ? curItem.ex.split("(")[0].split("[")[0].trim() : "";
    const traceDiagOpen = Boolean(state.hgTraceDiagOpen);
    const traceUi = {
      ru: { sound: "Произношение", listen: "Слушать", ex: "Пример", showDiag: "Схема рта ▼", hideDiag: "Скрыть схему ▲" },
      uk: { sound: "Вимова", listen: "Слухати", ex: "Приклад", showDiag: "Схема рота ▼", hideDiag: "Сховати схему ▲" },
      en: { sound: "Pronunciation", listen: "Listen", ex: "Example", showDiag: "Mouth Diagram ▼", hideDiag: "Hide Diagram ▲" },
      ko: { sound: "소리 · 발음", listen: "소리 듣기", ex: "예시 단어", showDiag: "입 모양 그림 보기 ▼", hideDiag: "입 모양 그림 접기 ▲" }
    }[state.lang] || { sound: "발음", listen: "듣기", ex: "예시", showDiag: "입 모양 ▼", hideDiag: "접기 ▲" };

    body.innerHTML = `
      <div class="trace-wrap">
        <div class="trace-picker">
          ${traceable.map(it => `<button class="b-key ${it.char === curItem.char ? "active" : ""}" data-tchar="${esc(it.char)}">${esc(it.char)}</button>`).join("")}
        </div>
        <div class="trace-studio-grid">
          <div class="trace-stage">
            <div class="trace-rule">${esc(L(info.rule))}</div>
            <div class="trace-canvas-box">
              <canvas id="guideCanvas" width="260" height="260"></canvas>
              <canvas id="drawCanvas" width="260" height="260"></canvas>
            </div>
            <div class="trace-actions">
              <button class="play-main-btn" id="traceAnimBtn">${t().hgAnimBtn}</button>
              <button class="mini-btn" id="traceSpeakBtn"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg> ${esc(curItem.read || curItem.char)}</button>
              <button class="mini-btn ${state.hgShowGuide ? "active" : ""}" id="traceGuideBtn">${t().hgGuideBtn}</button>
              <button class="mini-btn" id="traceClearBtn">${t().hgClearBtn}</button>
            </div>
          </div>
          <div class="trace-phon-card">
            <div class="trace-phon-head">
              <div class="trace-phon-left">
                <span class="trace-phon-badge">${esc(traceUi.sound)}</span>
                <span class="trace-phon-read">${esc(curItem.read || curItem.char)}</span>
                ${curItem.rom ? `<span class="trace-phon-rom">${esc(curItem.rom)}</span>` : ""}
              </div>
              <button type="button" class="mini-btn active" id="tracePhonSpeakBtn">▶ ${esc(traceUi.listen)}</button>
            </div>
            ${curItem.tip ? `<div class="trace-phon-tip">${esc(L(curItem.tip))}</div>` : ""}
            <div class="trace-phon-foot">
              ${traceExWord ? `<button type="button" class="wk-audio-pill" id="traceExSpeakBtn">▶ ${esc(traceUi.ex)}: ${esc(traceExWord)}</button>` : ""}
              ${traceDiagKind ? `<button type="button" class="mini-btn" id="traceDiagToggleBtn">${esc(traceDiagOpen ? traceUi.hideDiag : traceUi.showDiag)}</button>` : ""}
            </div>
            ${traceDiagKind && traceDiagOpen ? `<div id="traceDiagSlot" style="margin-top:12px;">${traceDiagKind === "vowel" ? renderVowelDiagHtml() : renderPlosiveDiagHtml("all")}</div>` : ""}
          </div>
        </div>
      </div>
    `;

    const guideCv = document.getElementById("guideCanvas");
    const drawCv = document.getElementById("drawCanvas");
    const gctx = guideCv.getContext("2d");
    const dctx = drawCv.getContext("2d");
    const scale = 260 / 200;

    function drawArrow(ctx, x1, y1, x2, y2, color) {
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const len = 9;
      ctx.save();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - len * Math.cos(ang - 0.5), y2 - len * Math.sin(ang - 0.5));
      ctx.lineTo(x2 - len * Math.cos(ang + 0.5), y2 - len * Math.sin(ang + 0.5));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function renderGuide(highlightStrokeIdx) {
      gctx.clearRect(0, 0, 260, 260);
      // Crosshair grid
      gctx.strokeStyle = "rgba(124, 92, 191, 0.16)";
      gctx.lineWidth = 1;
      gctx.setLineDash([4, 4]);
      gctx.beginPath();
      gctx.moveTo(130, 0); gctx.lineTo(130, 260);
      gctx.moveTo(0, 130); gctx.lineTo(260, 130);
      gctx.stroke();
      gctx.setLineDash([]);

      if (!state.hgShowGuide && highlightStrokeIdx === undefined) return;

      info.strokes.forEach((pts, idx) => {
        const isHi = idx === highlightStrokeIdx;
        gctx.save();
        gctx.strokeStyle = isHi ? "#ff705d" : "rgba(124, 92, 191, 0.32)";
        gctx.lineWidth = isHi ? 14 : 12;
        gctx.lineCap = "round";
        gctx.lineJoin = "round";
        gctx.beginPath();
        pts.forEach(([x, y], pi) => {
          if (pi === 0) gctx.moveTo(x * scale, y * scale);
          else gctx.lineTo(x * scale, y * scale);
        });
        gctx.stroke();

        // Direction arrow at end
        if (pts.length >= 2) {
          const pA = pts[pts.length - 2];
          const pB = pts[pts.length - 1];
          drawArrow(gctx, pA[0] * scale, pA[1] * scale, pB[0] * scale, pB[1] * scale, isHi ? "#ff705d" : "#7c5cbf");
        }

        // Numbered badge at stroke start
        const [sx, sy] = pts[0];
        gctx.fillStyle = isHi ? "#ff705d" : "#7c5cbf";
        gctx.beginPath();
        gctx.arc(sx * scale, sy * scale, 10, 0, Math.PI * 2);
        gctx.fill();
        gctx.fillStyle = "#ffffff";
        gctx.font = "bold 11px sans-serif";
        gctx.textAlign = "center";
        gctx.textBaseline = "middle";
        gctx.fillText(String(idx + 1), sx * scale, sy * scale + 0.5);
        gctx.restore();
      });
    }

    renderGuide();

    // Pointer (mouse + touch) drawing
    let drawing = false;
    function getPos(e) {
      const rect = drawCv.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      return [(cx - rect.left) * (260 / rect.width), (cy - rect.top) * (260 / rect.height)];
    }
    function startDraw(e) {
      e.preventDefault();
      drawing = true;
      const [x, y] = getPos(e);
      dctx.strokeStyle = "#181622";
      if (document.documentElement.getAttribute("data-theme") === "dark") dctx.strokeStyle = "#f5f3fa";
      dctx.lineWidth = 10;
      dctx.lineCap = "round";
      dctx.lineJoin = "round";
      dctx.beginPath();
      dctx.moveTo(x, y);
    }
    function moveDraw(e) {
      if (!drawing) return;
      e.preventDefault();
      const [x, y] = getPos(e);
      dctx.lineTo(x, y);
      dctx.stroke();
    }
    function endDraw() { drawing = false; }

    drawCv.addEventListener("mousedown", startDraw);
    drawCv.addEventListener("mousemove", moveDraw);
    window.addEventListener("mouseup", endDraw);
    drawCv.addEventListener("touchstart", startDraw, { passive: false });
    drawCv.addEventListener("touchmove", moveDraw, { passive: false });
    drawCv.addEventListener("touchend", endDraw);

    // Animate stroke order step by step
    let animTimers = [];
    document.getElementById("traceAnimBtn").onclick = () => {
      animTimers.forEach(clearTimeout);
      animTimers = [];
      info.strokes.forEach((_, idx) => {
        animTimers.push(setTimeout(() => renderGuide(idx), idx * 650));
      });
      animTimers.push(setTimeout(() => renderGuide(), info.strokes.length * 650 + 300));
    };
    document.getElementById("traceSpeakBtn").onclick = () => speakText(curItem.audio || curItem.read || curItem.char);
    const tracePhonBtn = document.getElementById("tracePhonSpeakBtn");
    if (tracePhonBtn) tracePhonBtn.onclick = () => speakText(curItem.audio || curItem.read || curItem.char);
    const traceExBtn = document.getElementById("traceExSpeakBtn");
    if (traceExBtn && traceExWord) traceExBtn.onclick = () => speakText(traceExWord);
    const traceDiagToggle = document.getElementById("traceDiagToggleBtn");
    if (traceDiagToggle) {
      traceDiagToggle.onclick = () => {
        state.hgTraceDiagOpen = !state.hgTraceDiagOpen;
        renderHangulTracer(body, mod);
      };
    }
    const refreshTraceDiag = () => {
      const slot = document.getElementById("traceDiagSlot");
      if (!slot || !traceDiagKind) return;
      slot.innerHTML = traceDiagKind === "vowel" ? renderVowelDiagHtml() : renderPlosiveDiagHtml("all");
      if (traceDiagKind === "vowel") bindVowelDiag(slot, refreshTraceDiag);
      if (traceDiagKind === "plosive") bindPlosiveDiag(slot, refreshTraceDiag);
    };
    if (traceDiagKind && traceDiagOpen) {
      const slot = document.getElementById("traceDiagSlot");
      if (slot) {
        if (traceDiagKind === "vowel") bindVowelDiag(slot, refreshTraceDiag);
        if (traceDiagKind === "plosive") bindPlosiveDiag(slot, refreshTraceDiag);
      }
    }
    document.getElementById("traceGuideBtn").onclick = () => {
      state.hgShowGuide = !state.hgShowGuide;
      renderHangulTracer(body, mod);
    };
    document.getElementById("traceClearBtn").onclick = () => dctx.clearRect(0, 0, 260, 260);
    body.querySelectorAll("[data-tchar]").forEach(btn => {
      btn.onclick = () => {
        state.hgTraceChar = btn.dataset.tchar;
        const nextIt = traceable.find(x => x.char === state.hgTraceChar);
        if (nextIt) speakText(nextIt.audio || nextIt.read || nextIt.char);
        renderHangulTracer(body, mod);
      };
    });
  }

  const DOUBLE_PARTS = {
    "ㄳ": ["ㄱ", "ㅅ"], "ㄵ": ["ㄴ", "ㅈ"], "ㄶ": ["ㄴ", "ㅎ"], "ㄺ": ["ㄹ", "ㄱ"],
    "ㄻ": ["ㄹ", "ㅁ"], "ㄼ": ["ㄹ", "ㅂ"], "ㄽ": ["ㄹ", "ㅅ"], "ㄾ": ["ㄹ", "ㅌ"],
    "ㄿ": ["ㄹ", "ㅍ"], "ㅀ": ["ㄹ", "ㅎ"], "ㅄ": ["ㅂ", "ㅅ"]
  };

  function renderSyllableTracer(body, mod) {
    const ts = state.hgTraceSyl;
    const cho = CHO_LIST[ts.cho] || CHO_LIST[0];
    const jung = JUNG_LIST[ts.jung] || JUNG_LIST[0];
    const jong = JONG_LIST.find(x => x.idx === ts.jong) || JONG_SINGLE[0];
    const syl = String.fromCharCode(0xAC00 + (cho.idx * 21 + jung.idx) * 28 + jong.idx);

    const dp = DOUBLE_PARTS[jong.ch];
    const orderRule = dp
      ? `① ${cho.ch} → ② ${jung.ch} → ③ ${dp[0]} → ④ ${dp[1]}  (= ${syl})`
      : jong.idx
        ? `① ${cho.ch} → ② ${jung.ch} → ③ ${jong.ch}  (= ${syl})`
        : `① ${cho.ch} → ② ${jung.ch}  (= ${syl})`;

    body.innerHTML = `
      <div class="trace-wrap">
        <div class="trace-stage" style="margin-bottom:16px;">
          <div class="trace-rule">${esc(orderRule)}</div>
          <div class="trace-canvas-box">
            <canvas id="sylGuideCanvas" width="260" height="260"></canvas>
            <canvas id="sylDrawCanvas" width="260" height="260"></canvas>
          </div>
          <div class="trace-actions">
            <button class="play-main-btn" id="sylAnimBtn">${t().hgAnimBtn}</button>
            <button class="mini-btn" id="sylSpeakBtn"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg> ${esc(syl)}</button>
            <button class="mini-btn ${state.hgShowGuide ? "active" : ""}" id="sylGuideBtn">${t().hgGuideBtn}</button>
            <button class="mini-btn" id="sylClearBtn">${t().hgClearBtn}</button>
          </div>
        </div>

        <div class="builder-row-lbl">${t().hgCons} (19)</div>
        <div class="builder-keys">
          ${CHO_LIST.map((c, i) => `<button class="b-key ${ts.cho === i ? "active" : ""}" data-scho="${i}">${c.ch}</button>`).join("")}
        </div>
        <div class="builder-row-lbl">${t().hgVow} (21)</div>
        <div class="builder-keys">
          ${JUNG_LIST.map((v, i) => `<button class="b-key ${ts.jung === i ? "active" : ""}" data-sjung="${i}">${v.ch}</button>`).join("")}
        </div>
        <div class="builder-row-lbl">${t().hgFin} (16)</div>
        <div class="builder-keys">
          ${JONG_SINGLE.map(f => `<button class="b-key ${ts.jong === f.idx ? "active" : ""}" data-sjong="${f.idx}">${f.ch}</button>`).join("")}
        </div>
        <div class="builder-row-lbl">${t().hgFinDouble} (11)</div>
        <div class="builder-keys">
          ${JONG_DOUBLE.map(f => `<button class="b-key ${ts.jong === f.idx ? "active" : ""}" data-sjong="${f.idx}">${f.ch}</button>`).join("")}
        </div>
      </div>
    `;

    const gcv = document.getElementById("sylGuideCanvas");
    const dcv = document.getElementById("sylDrawCanvas");
    const gctx = gcv.getContext("2d");
    const dctx = dcv.getContext("2d");

    function renderSylGuide(step) {
      gctx.clearRect(0, 0, 260, 260);
      // 2x2 writing grid
      gctx.strokeStyle = "rgba(124, 92, 191, 0.16)";
      gctx.lineWidth = 1;
      gctx.setLineDash([4, 4]);
      gctx.beginPath();
      gctx.moveTo(130, 0); gctx.lineTo(130, 260);
      gctx.moveTo(0, 130); gctx.lineTo(260, 130);
      gctx.stroke();
      gctx.setLineDash([]);

      // Highlight zone during step animation
      if (step === 1) {
        gctx.fillStyle = "rgba(255, 112, 93, 0.16)";
        gctx.fillRect(26, 20, 112, 128);
      } else if (step === 2) {
        gctx.fillStyle = "rgba(255, 112, 93, 0.16)";
        gctx.fillRect(130, 20, 104, 136);
      } else if (step === 3) {
        gctx.fillStyle = "rgba(255, 112, 93, 0.18)";
        gctx.fillRect(36, 152, dp ? 96 : 188, 86);
      } else if (step === 4 && dp) {
        gctx.fillStyle = "rgba(255, 112, 93, 0.18)";
        gctx.fillRect(132, 152, 96, 86);
      }

      if (!state.hgShowGuide && !step) return;
      gctx.save();
      gctx.fillStyle = "rgba(124, 92, 191, 0.22)";
      gctx.font = "700 182px 'Noto Sans KR', sans-serif";
      gctx.textAlign = "center";
      gctx.textBaseline = "middle";
      gctx.fillText(syl, 130, 138);
      gctx.restore();
    }

    renderSylGuide(0);

    let drawing = false;
    function getPos(e) {
      const rect = dcv.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      return [(cx - rect.left) * (260 / rect.width), (cy - rect.top) * (260 / rect.height)];
    }
    function startDraw(e) {
      e.preventDefault();
      drawing = true;
      const [x, y] = getPos(e);
      dctx.strokeStyle = document.documentElement.getAttribute("data-theme") === "dark" ? "#f5f3fa" : "#181622";
      dctx.lineWidth = 10;
      dctx.lineCap = "round";
      dctx.lineJoin = "round";
      dctx.beginPath();
      dctx.moveTo(x, y);
    }
    function moveDraw(e) {
      if (!drawing) return;
      e.preventDefault();
      const [x, y] = getPos(e);
      dctx.lineTo(x, y);
      dctx.stroke();
    }
    function endDraw() { drawing = false; }

    dcv.addEventListener("mousedown", startDraw);
    dcv.addEventListener("mousemove", moveDraw);
    window.addEventListener("mouseup", endDraw);
    dcv.addEventListener("touchstart", startDraw, { passive: false });
    dcv.addEventListener("touchmove", moveDraw, { passive: false });
    dcv.addEventListener("touchend", endDraw);

    let timers = [];
    document.getElementById("sylAnimBtn").onclick = () => {
      timers.forEach(clearTimeout);
      timers = [];
      const steps = dp ? [1, 2, 3, 4] : (jong.idx ? [1, 2, 3] : [1, 2]);
      steps.forEach((st, i) => { timers.push(setTimeout(() => renderSylGuide(st), i * 600)); });
      timers.push(setTimeout(() => renderSylGuide(0), steps.length * 600 + 250));
    };
    document.getElementById("sylSpeakBtn").onclick = () => speakText(syl);
    document.getElementById("sylGuideBtn").onclick = () => { state.hgShowGuide = !state.hgShowGuide; renderSyllableTracer(body, mod); };
    document.getElementById("sylClearBtn").onclick = () => dctx.clearRect(0, 0, 260, 260);

    body.querySelectorAll("[data-scho]").forEach(btn => {
      btn.onclick = () => { state.hgTraceSyl.cho = Number(btn.dataset.scho); renderSyllableTracer(body, mod); };
    });
    body.querySelectorAll("[data-sjung]").forEach(btn => {
      btn.onclick = () => { state.hgTraceSyl.jung = Number(btn.dataset.sjung); renderSyllableTracer(body, mod); };
    });
    body.querySelectorAll("[data-sjong]").forEach(btn => {
      btn.onclick = () => { state.hgTraceSyl.jong = Number(btn.dataset.sjong); renderSyllableTracer(body, mod); };
    });
  }

  function renderLessonDialogue(body, lesson) {
    const dlg = (window.GAGA_DIALOGUES && window.GAGA_DIALOGUES[lesson.id]) || null;
    if (!dlg || !dlg.lines || !dlg.lines.length) {
      body.innerHTML = `<div class="card"><p style="color:var(--text-muted);">${esc(L(lesson.title))}</p></div>`;
      return;
    }
    const mask = state.dlgRoleMask || "none";
    const spA = (dlg.lines.find(l => l.side !== "B") || dlg.lines[0]).speaker;
    const spB = (dlg.lines.find(l => l.side === "B") || dlg.lines[1] || dlg.lines[0]).speaker;
    const cp = {
      ru: { playAll: "▶ Слушать всё", all: "Весь диалог", hideA: `Скрыть ${spA}`, hideB: `Скрыть ${spB}`, tapReveal: "Скажите вслух и нажмите, чтобы проверить", goWords: "Далее: Словарь →", gramLbl: "Грамматика в диалоге" },
      uk: { playAll: "▶ Слухати все", all: "Увесь діалог", hideA: `Сховати ${spA}`, hideB: `Сховати ${spB}`, tapReveal: "Скажіть уголос і натисніть для перевірки", goWords: "Далі: Словник →", gramLbl: "Граматика у діалозі" },
      en: { playAll: "▶ Play All", all: "Show All", hideA: `Hide ${spA}`, hideB: `Hide ${spB}`, tapReveal: "Say it aloud, then tap to reveal", goWords: "Next: Vocabulary →", gramLbl: "Target Grammar" },
      ko: { playAll: "▶ 전체 듣기", all: "전체 보기", hideA: `${spA} 가리기`, hideB: `${spB} 가리기`, tapReveal: "직접 말해 본 뒤 눌러서 확인하세요", goWords: "단어장 보러 가기 →", gramLbl: "대화 속 핵심 문법" }
    }[state.lang] || { playAll: "▶ 전체 듣기", all: "전체 보기", hideA: `${spA} 가리기`, hideB: `${spB} 가리기`, tapReveal: "눌러서 확인", goWords: "단어장 →", gramLbl: "핵심 문법" };
    const stopLbl = t().stop;

    // Build lesson vocabulary stem set for automatic orange highlight inside dialogue
    const lessonStems = (lesson.words || [])
      .map(w => String(w.ko || "").replace(/\(.*?\)/g, "").replace(/다$/, "").trim())
      .filter(s => s.length >= 2);
    const isLessonWord = (tok) => {
      const clean = tok.replace(/[.,?!~"'()]/g, "");
      return clean.length >= 2 && lessonStems.some(st => clean.startsWith(st));
    };

    body.innerHTML = `
      <div class="dlg-compact-head">
        <div class="dlg-scene-line">
          <span class="pill" style="flex-shrink:0;">${esc(t().dialogueTab)}</span>
          <span class="dlg-scene-desc">${esc(L(dlg.scene))}</span>
        </div>
        <div class="dlg-ctrl-bar">
          <button type="button" class="play-main-btn" id="dlgPlayAllBtn" style="padding:7px 14px;font-size:12.5px;">${esc(cp.playAll)}</button>
          <button type="button" class="mini-btn ${state.showTrans ? "active" : ""}" id="dlgToggleTrBtn">${t().toggleTr}</button>
        </div>
      </div>

      <div class="dlg-chat-list" id="dlgChatList">
        ${dlg.lines.map((ln, idx) => {
          const side = ln.side === "B" ? "B" : "A";
          const isMasked = (mask === side);
          const tokens = ln.ko.split(/(\s+)/).map(part => {
            if (!part.trim()) return part;
            const hlCls = isLessonWord(part) ? " tok-lesson" : "";
            return `<span class="tok${hlCls}" data-tok="${esc(part)}">${esc(part)}</span>`;
          }).join("");
          return `
            <div class="dlg-row side-${side}" data-dlg-idx="${idx}">
              <div class="dlg-avatar">${esc(ln.speaker.slice(0, 1))}</div>
              <div class="dlg-bubble ${isMasked ? "is-masked" : ""}" data-dlg-bubble="${idx}">
                <div class="dlg-bubble-head">
                  <span class="dlg-speaker">${esc(ln.speaker)}</span>
                  <button type="button" class="dlg-play-btn" data-dlg-play="${idx}" aria-label="Listen">▶</button>
                </div>
                <div class="dlg-ko-wrap">
                  <div class="dlg-ko">${tokens}</div>
                  ${isMasked ? `<button type="button" class="dlg-mask-veil" data-dlg-reveal="${idx}">${esc(cp.tapReveal)}</button>` : ""}
                </div>
                ${state.lang !== "ko" ? `<div class="dlg-tr ${state.showTrans ? "" : "hidden"}">${esc(L(ln))}</div>` : ""}
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="dlg-gram-strip">
        <span class="dlg-gram-lbl">${esc(cp.gramLbl)}</span>
        <div class="dlg-gram-pills">
          ${(lesson.grammar || []).map(g => `<span class="pill" style="font-family:var(--font-ko);">${esc(g.pattern)}</span>`).join("")}
        </div>
      </div>

      <div class="dlg-next-bar">
        <button type="button" class="btn primary" id="dlgToWordsBtn">${esc(cp.goWords)}</button>
      </div>
    `;

    let dlgPlaying = false;
    const setBubbleActive = (idx) => {
      body.querySelectorAll(".dlg-bubble").forEach((el, i) => el.classList.toggle("playing", i === idx));
    };
    const speakDlgLine = (idx, onEnd) => {
      const ln = dlg.lines[idx];
      if (!ln) { if (onEnd) onEnd(); return; }
      setBubbleActive(idx);
      if (!("speechSynthesis" in window)) { setBubbleActive(-1); if (onEnd) onEnd(); return; }
      try { window.speechSynthesis.cancel(); } catch (_) {}
      const u = new SpeechSynthesisUtterance(ln.ko);
      u.lang = "ko-KR";
      u.rate = state.rate;
      u.pitch = ln.side === "B" ? 1.12 : 0.94;
      const voices = window.speechSynthesis.getVoices();
      const koVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith("ko"));
      if (koVoice) u.voice = koVoice;
      u.onend = () => { if (onEnd) onEnd(); else setBubbleActive(-1); };
      u.onerror = () => { setBubbleActive(-1); if (onEnd) onEnd(); };
      window.speechSynthesis.speak(u);
    };

    const playAllBtn = document.getElementById("dlgPlayAllBtn");
    if (playAllBtn) {
      playAllBtn.onclick = () => {
        if (dlgPlaying) {
          dlgPlaying = false;
          stopAudio();
          setBubbleActive(-1);
          playAllBtn.textContent = cp.playAll;
          return;
        }
        dlgPlaying = true;
        playAllBtn.textContent = stopLbl;
        const stepPlay = (i) => {
          if (!dlgPlaying || i >= dlg.lines.length) {
            dlgPlaying = false;
            setBubbleActive(-1);
            if (playAllBtn) playAllBtn.textContent = cp.playAll;
            return;
          }
          speakDlgLine(i, () => {
            if (!dlgPlaying) return;
            setTimeout(() => stepPlay(i + 1), 280);
          });
        };
        stepPlay(0);
      };
    }

    const trBtn = document.getElementById("dlgToggleTrBtn");
    if (trBtn) trBtn.onclick = () => {
      state.showTrans = !state.showTrans;
      trBtn.classList.toggle("active", state.showTrans);
      body.querySelectorAll(".dlg-tr").forEach(el => el.classList.toggle("hidden", !state.showTrans));
    };

    body.querySelectorAll("[data-dlg-mask]").forEach(btn => {
      btn.onclick = () => {
        dlgPlaying = false;
        stopAudio();
        state.dlgRoleMask = btn.dataset.dlgMask;
        renderLessonDialogue(body, lesson);
      };
    });

    body.querySelectorAll("[data-dlg-reveal]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const bub = btn.closest(".dlg-bubble");
        if (bub) bub.classList.remove("is-masked");
        btn.remove();
        speakDlgLine(Number(btn.dataset.dlgReveal));
      };
    });

    body.querySelectorAll("[data-dlg-play]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        dlgPlaying = false;
        if (playAllBtn) playAllBtn.textContent = cp.playAll;
        speakDlgLine(Number(btn.dataset.dlgPlay));
      };
    });

    body.querySelectorAll(".tok").forEach(tokEl => {
      tokEl.onclick = (e) => {
        e.stopPropagation();
        showWordPopover(tokEl, tokEl.dataset.tok, { id: lesson.id, glossary: {} }, e.clientX, e.clientY);
      };
    });

    const toWordsBtn = document.getElementById("dlgToWordsBtn");
    if (toWordsBtn) toWordsBtn.onclick = () => {
      dlgPlaying = false;
      stopAudio();
      state.lessonTab = "words";
      renderLesson(document.getElementById("mainView"), lesson.id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }

  function renderLesson(root, lessonId) {
    const lesson = allCurriculumLessons().find(l => l.id === lessonId);
    if (!lesson) return;
    state.lastLesson = { id: lesson.id, level: lesson.level, titleKo: lesson.titleKo, tab: state.lessonTab };
    markLessonProgress(lesson.id, state.lessonTab === "fc" || state.lessonTab === "dialogue" ? "words" : state.lessonTab);

    const hasLessonCulture = Boolean(window.GAGA_LESSON_CULTURE && window.GAGA_LESSON_CULTURE[lesson.id]);
    const cultureTabLbl = { ru: "Культура", uk: "Культура", en: "Culture", ko: "문화" }[state.lang] || "문화";
    root.innerHTML = `
      <div class="section-title"><h2>${esc(L(lesson.title))}</h2></div>
      ${renderL1TipCardHtml(lesson.id)}
      <div class="tabs">
        <button class="tab-btn ${state.lessonTab === "dialogue" ? "active" : ""}" data-ltab="dialogue">${t().dialogueTab}</button>
        <button class="tab-btn ${state.lessonTab === "words" ? "active" : ""}" data-ltab="words">${t().wordsTab} (${lesson.words.length})</button>
        <button class="tab-btn ${state.lessonTab === "grammar" ? "active" : ""}" data-ltab="grammar">${t().grammarTab} (${lesson.grammar.length})</button>
        <button class="tab-btn ${state.lessonTab === "fc" ? "active" : ""}" data-ltab="fc">${t().fcTab}</button>
        <button class="tab-btn ${state.lessonTab === "practice" ? "active" : ""}" data-ltab="practice">${t().practiceTab}</button>
        ${lesson.reading ? `<button class="tab-btn ${state.lessonTab === "reading" ? "active" : ""}" data-ltab="reading">${t().readingTab}</button>` : ""}
        ${hasLessonCulture ? `<button class="tab-btn ${state.lessonTab === "culture" ? "active" : ""}" data-ltab="culture">${esc(cultureTabLbl)}</button>` : ""}
      </div>
      <div id="lessonBody"></div>
    `;
    bindL1TipCard(root);
    root.querySelectorAll("[data-ltab]").forEach(btn => {
      btn.onclick = () => {
        stopAudio();
        state.lessonTab = btn.dataset.ltab;
        state.fcIdx = 0; state.fcFlipped = false;
        state.pIdx = 0; state.pState = {};
        state.gIdx = 0; state.gState = {};
        renderLesson(root, lessonId);
      };
    });

    const body = document.getElementById("lessonBody");
    if (state.lessonTab === "dialogue") {
      renderLessonDialogue(body, lesson);
    } else if (state.lessonTab === "words") {
      body.innerHTML = `
        <div class="grammar-box clickable" id="jumpGrammarBox" style="cursor:pointer;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <span style="font-weight:800;"> ${t().grammar} (${lesson.grammar.length})</span>
            <span class="pill">${t().open}</span>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${lesson.grammar.map(g => `<span class="pill" style="font-family:var(--font-ko);">${esc(g.pattern)}</span>`).join("")}
          </div>
        </div>
        <div class="vocab-toolbar">
          <button class="mini-btn ${state.hideMeaning ? "active" : ""}" id="toggleBlurBtn">${state.hideMeaning ? t().showMeaning : t().hideMeaning}</button>
          <button class="play-main-btn" id="autoPlayVocabBtn">${state.autoVocabRunning ? t().stopAuto : t().autoPlayVocab}</button>
        </div>
        <div class="grid-2">
          ${lesson.words.map((w, wi) => {
            const mastered = state.mastered.has(w.id);
            const inSrs = Boolean(state.srs[w.word]);
            const svg = CUSTOM_SVG[w.artKey] || `<span>${esc(w.word[0])}</span>`;
            const exTr = state.lang === "uk" ? w.exUk : state.lang === "en" ? w.exEn : state.lang === "ko" ? "" : w.exRu;
            return `
              <div class="word-card ${mastered ? "mastered" : ""} ${state.autoVocabIdx === wi ? "playing-card" : ""}" data-wcard="${wi}">
                <div class="word-top">
                  <div class="word-head-left">
                    <div class="art-slot" title="Custom Illustration Slot">${svg}</div>
                    <div>
                      <div class="word-ko">${esc(w.word)}</div>
                      <div class="word-pos">${esc(locPos(w.pos))}</div>
                    </div>
                  </div>
                  <div class="word-actions">
                    <button class="mini-btn" data-speak-id="${w.id}" data-speak-txt="${esc(w.word)}"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg></button>
                    <button class="mini-btn ${inSrs ? "active" : ""}" data-srs-word="${w.id}"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 3l2.4 5.2L20 9l-4 3.8 1 5.7-5-2.8-5 2.8 1-5.7L4 9l5.6-.8z"/></svg></button>
                  </div>
                </div>
                <div class="word-meaning ${state.hideMeaning ? "blurred" : ""}">${esc(L(w))}</div>
                <div class="word-ex-box">
                  <div class="word-ex-ko" style="cursor:pointer;" data-speak-id="${w.id}_ex" data-speak-txt="${esc(w.ex)}"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg> ${esc(w.ex)}</div>
                  ${exTr ? `<div class="word-ex-tr ${state.hideMeaning ? "blurred" : ""}">${esc(exTr)}</div>` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
      const jumpG = document.getElementById("jumpGrammarBox");
      if (jumpG) jumpG.onclick = () => { state.autoVocabRunning = false; stopAudio(); state.lessonTab = "grammar"; renderLesson(root, lessonId); };
      document.getElementById("toggleBlurBtn").onclick = () => {
        state.hideMeaning = !state.hideMeaning;
        renderLesson(root, lessonId);
      };
      document.getElementById("autoPlayVocabBtn").onclick = () => {
        if (state.autoVocabRunning) {
          stopAudio();
          renderLesson(root, lessonId);
          return;
        }
        stopAudio();
        state.autoVocabRunning = true;
        let idx = 0;
        const ttsRate = Math.min(state.rate, 0.94);
        function finishAll() {
          state.autoVocabRunning = false;
          state.autoVocabIdx = -1;
          if (autoVocabTimer) { clearTimeout(autoVocabTimer); autoVocabTimer = null; }
          const btn = document.getElementById("autoPlayVocabBtn");
          if (btn) btn.textContent = t().autoPlayVocab;
          document.querySelectorAll(".word-card.playing-card").forEach(el => el.classList.remove("playing-card"));
        }
        function step() {
          if (!state.autoVocabRunning || idx >= lesson.words.length) {
            finishAll();
            return;
          }
          state.autoVocabIdx = idx;
          document.querySelectorAll(".word-card").forEach(el => {
            const on = Number(el.dataset.wcard) === idx;
            el.classList.toggle("playing-card", on);
            if (on) el.scrollIntoView({ behavior: "smooth", block: "center" });
          });
          const w = lesson.words[idx];
          const nextWord = () => {
            if (!state.autoVocabRunning) return;
            idx++;
            autoVocabTimer = setTimeout(step, 950);
          };
          playWordAudioAsync(w.id, w.word, () => {
            if (!state.autoVocabRunning) return;
            if (w.ex && String(w.ex).trim()) {
              autoVocabTimer = setTimeout(() => {
                if (!state.autoVocabRunning) return;
                speakText(w.ex, nextWord, ttsRate);
              }, 550);
            } else {
              nextWord();
            }
          }, ttsRate);
        }
        document.getElementById("autoPlayVocabBtn").textContent = t().stopAuto;
        step();
      };
      body.querySelectorAll("[data-wcard]").forEach(card => {
        card.onclick = (e) => {
          if (e.target.closest("button") || e.target.closest("[data-speak-txt]")) return;
          if (state.hideMeaning) card.classList.toggle("revealed");
        };
      });
      body.querySelectorAll("[data-speak-txt]").forEach(el => {
        el.onclick = () => { state.autoVocabRunning = false; playWordAudio(el.dataset.speakId, el.dataset.speakTxt); };
      });
      body.querySelectorAll("[data-srs-word]").forEach(el => {
        el.onclick = () => {
          const w = lesson.words.find(x => x.id === el.dataset.srsWord);
          if (w) { addToSRS({ word: w.word, ru: w.ru, uk: w.uk, en: w.en, ko: w.ko, ex: w.ex }); renderLesson(root, lessonId); }
        };
      });
    } else if (state.lessonTab === "grammar") {
      renderGrammarSuite(body, lesson);
    } else if (state.lessonTab === "fc") {
      const w = lesson.words[state.fcIdx % lesson.words.length];
      body.innerHTML = `
        <div class="fc-card" id="lessonFc">
          <span class="pill">${state.fcIdx + 1} / ${lesson.words.length}</span>
          <div class="fc-word">${esc(w.word)}</div>
          ${state.fcFlipped
            ? `<div style="font-size:18px;font-weight:700;color:var(--primary);">${esc(L(w))}</div>
               <div style="font-size:13.5px;color:var(--text-muted);">${esc(w.ex)}</div>`
            : `<div style="font-size:12.5px;color:var(--text-light);">${t().flipHint}</div>`
          }
        </div>
        <div style="display:flex;justify-content:center;gap:10px;margin-top:14px;">
          <button class="mini-btn" id="fcListen"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg> ${esc(locListen())}</button>
          <button class="mini-btn active" id="fcNext">${t().next}</button>
        </div>
      `;
      document.getElementById("lessonFc").onclick = () => { state.fcFlipped = !state.fcFlipped; renderLesson(root, lessonId); };
      document.getElementById("fcListen").onclick = () => playWordAudio(w.id, w.word);
      document.getElementById("fcNext").onclick = () => { state.fcIdx = (state.fcIdx + 1) % lesson.words.length; state.fcFlipped = false; renderLesson(root, lessonId); };
    } else if (state.lessonTab === "practice") {
      renderPracticeSuite(body, lesson);
    } else if (state.lessonTab === "culture") {
      renderLessonCulture(body, lesson);
    } else {
      renderLessonReading(body, lesson);
    }
  }

  function renderLessonCulture(container, lesson) {
    const cul = window.GAGA_LESSON_CULTURE && window.GAGA_LESSON_CULTURE[lesson.id];
    if (!cul) { container.innerHTML = ""; return; }
    const ui = {
      ru: { badge: "Культура Кореи · 1 минута", tipLbl: "Полезный совет", phrLbl: "Полезные выражения" },
      uk: { badge: "Культура Кореї · 1 хвилина", tipLbl: "Корисна порада", phrLbl: "Корисні вирази" },
      en: { badge: "Korean Culture · 1-Min Note", tipLbl: "Practical Tip", phrLbl: "Key Expressions" },
      ko: { badge: "한국 문화 한 스푼", tipLbl: "실전 팁", phrLbl: "함께 알면 좋은 표현" }
    }[state.lang] || { badge: "한국 문화", tipLbl: "실전 팁", phrLbl: "관련 표현" };
    const VOL_ICO = `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>`;

    container.innerHTML = `
      <article class="lcul-card">
        <span class="lcul-badge">${esc(ui.badge)}</span>
        <h3 class="lcul-title">${esc(L(cul.title))}</h3>
        <p class="lcul-body">${esc(L(cul.body))}</p>
        ${cul.tip ? `
          <div class="lcul-tip-box">
            <div class="lcul-tip-lbl">${esc(ui.tipLbl)}</div>
            <div class="lcul-tip-txt">${esc(L(cul.tip))}</div>
          </div>
        ` : ""}
        ${Array.isArray(cul.phrases) && cul.phrases.length ? `
          <div class="lcul-phr-section">
            <div class="lcul-phr-lbl">${esc(ui.phrLbl)}</div>
            <div class="lcul-phr-list">
              ${cul.phrases.map(p => `
                <button type="button" class="lcul-phr-chip" data-lcul-speak="${esc(p.ko)}">
                  <span class="lcul-phr-ko">${VOL_ICO} ${esc(p.ko)}</span>
                  <span class="lcul-phr-tr">${esc(L(p.tr))}</span>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </article>
    `;
    container.querySelectorAll("[data-lcul-speak]").forEach(btn => {
      btn.onclick = () => speakText(btn.dataset.lculSpeak);
    });
  }

  function renderGrammarSuite(container, lesson) {
    const grammars = lesson.grammar || [];
    if (!grammars.length) return;
    if (state.grammarLessonId !== lesson.id) {
      state.grammarLessonId = lesson.id;
      state.grammarSelIdx = 0;
      state.gIdx = 0;
      state.gState = {};
    }
    if (state.grammarSelIdx >= grammars.length) state.grammarSelIdx = 0;
    const gi = state.grammarSelIdx;
    const g = grammars[gi];
    const accents = ["violet", "coral", "emerald", "amber"];
    const ac = accents[gi % accents.length];
    const art = window.GAGA_GRAMMAR_ART;
    const artHtml = art && art.getHtml ? art.getHtml(lesson.id || "", gi, g.pattern) : "";
    const tr1 = g.exTr && state.lang !== "ko" ? (g.exTr[state.lang] || g.exTr.ru || "") : "";
    const tr2 = g.ex2Tr && state.lang !== "ko" ? (g.ex2Tr[state.lang] || g.ex2Tr.ru || "") : "";
    const VOL_ICO = `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>`;
    const TROPHY_ICO = `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/></svg>`;

    const gUi = {
      ru: {
        useLbl: "Когда используем",
        formLbl: "Как образуется",
        vsLbl: "В чём разница?",
        cautionLbl: "На что обратить внимание",
        exLbl: "Примеры",
        practiceTitle: "Практика по этой теме",
        stepCloze: "Вставьте слово",
        stepOx: "Верно или нет? (O / X)",
        stepConj: "Выберите форму",
        conjPrompt: "Соедините эти слова в правильную форму",
        stepDial: "Завершите диалог",
        stepBuild: "Соберите предложение",
        oxPrompt: "Правильно ли написано это выражение?",
        oxTrue: "○ Верно",
        oxFalse: "× Неверно",
        doneTitle: "Тема пройдена!",
        nextGrammar: "Следующая тема →",
        allDone: "Все темы урока пройдены!"
      },
      uk: {
        useLbl: "Коли вживаємо",
        formLbl: "Як утворюється",
        vsLbl: "У чому різниця?",
        cautionLbl: "На що звернути увагу",
        exLbl: "Приклади",
        practiceTitle: "Практика до цієї теми",
        stepCloze: "Вставте слово",
        stepOx: "Правильно чи ні? (O / X)",
        stepConj: "Оберіть форму",
        conjPrompt: "Поєднайте ці слова у правильну форму",
        stepDial: "Завершіть діалог",
        stepBuild: "Складіть речення",
        oxPrompt: "Чи правильно написано цей вираз?",
        oxTrue: "○ Правильно",
        oxFalse: "× Неправильно",
        doneTitle: "Тему пройдено!",
        nextGrammar: "Наступна тема →",
        allDone: "Усі теми уроку пройдено!"
      },
      en: {
        useLbl: "When to use",
        formLbl: "How to attach",
        vsLbl: "What's the difference?",
        cautionLbl: "Watch out · Common mistakes",
        exLbl: "Examples",
        practiceTitle: "Quick Practice",
        stepCloze: "Fill in the blank",
        stepOx: "True or False (O / X)",
        stepConj: "Pick the right form",
        conjPrompt: "Combine these into the natural Korean form",
        stepDial: "Complete the dialogue",
        stepBuild: "Build the sentence",
        oxPrompt: "Is this Korean expression natural and correct?",
        oxTrue: "○ Correct",
        oxFalse: "× Incorrect",
        doneTitle: "Grammar mastered!",
        nextGrammar: "Next grammar →",
        allDone: "All lesson grammar completed!"
      },
      ko: {
        useLbl: "이럴 때 써요",
        formLbl: "붙이는 법",
        vsLbl: "헷갈리는 표현 비교",
        cautionLbl: "주의할 점 · 자주 하는 실수",
        exLbl: "예문",
        practiceTitle: "바로 연습하기",
        stepCloze: "빈칸 채우기",
        stepOx: "O / X 퀴즈",
        stepConj: "알맞은 형태 고르기",
        conjPrompt: "아래 말들을 자연스럽게 합쳐 보세요",
        stepDial: "실전 대화 완성",
        stepBuild: "문장 만들기",
        oxPrompt: "이 표현이 자연스럽고 맞을까요?",
        oxTrue: "○ 맞아요",
        oxFalse: "× 틀려요",
        doneTitle: "이 문법 연습 완료!",
        nextGrammar: "다음 문법 →",
        allDone: "이 과의 모든 문법을 마쳤어요!"
      }
    }[state.lang] || {
      useLbl: "이럴 때 써요", formLbl: "붙이는 법", vsLbl: "헷갈리는 표현 비교",
      cautionLbl: "주의할 점", exLbl: "예문", practiceTitle: "바로 연습하기",
      stepCloze: "빈칸 채우기", stepOx: "O / X 퀴즈", stepConj: "형태 고르기",
      stepDial: "대화 완성", stepBuild: "문장 만들기", oxPrompt: "이 표현이 맞을까요?",
      oxTrue: "○ 맞아요", oxFalse: "× 틀려요", doneTitle: "연습 완료!",
      nextGrammar: "다음 문법 →", allDone: "단원 문법 완료!"
    };

    // Helper: format g.form into clean scannable visual rows (never split tight slashes like 있다/없다 or 은/는)
    const renderFormRows = (rawForm) => {
      if (!rawForm) return "";
      const parts = String(rawForm).split(/\s+\/\s+|\s*;\s*/).map(s => s.trim()).filter(Boolean);
      if (parts.length <= 1) {
        return `<div class="g-form-txt">${esc(rawForm)}</div>`;
      }
      return `
        <div class="g-form-rows">
          ${parts.map(part => {
            const colonIdx = part.indexOf(":");
            if (colonIdx > 0 && colonIdx < 24) {
              const cond = part.slice(0, colonIdx).trim();
              const rest = part.slice(colonIdx + 1).trim();
              return `<div class="g-form-row"><span class="g-form-cond">${esc(cond)}</span><span class="g-form-val">${esc(rest)}</span></div>`;
            }
            return `<div class="g-form-row"><span class="g-form-dot">●</span><span class="g-form-val">${esc(part)}</span></div>`;
          }).join("")}
        </div>
      `;
    };

    // Build caution items: curated g.cautions first, otherwise auto-derive from matching error drills
    const drills = lesson.grammarDrills || {};
    const patTokens = (g.pattern || "").replace(/[A-Za-z0-9()·~/\-+]/g, " ").split(/\s+/).filter(tok => tok.length >= 1);
    let cautions = Array.isArray(g.cautions) && g.cautions.length ? g.cautions : [];
    if (!cautions.length) {
      const derived = [];
      const errList = drills.error || [];
      errList.forEach(er => {
        const hay = `${er.bad || ""} ${er.fix || ""} ${(er.why && er.why.ko) || ""}`;
        if (patTokens.some(tok => hay.includes(tok))) {
          derived.push({
            bad: er.bad,
            fix: er.fix,
            ko: (er.why && er.why.ko) || "",
            ru: (er.why && er.why.ru) || (er.why && er.why.ko) || "",
            uk: (er.why && er.why.uk) || (er.why && er.why.ko) || "",
            en: (er.why && er.why.en) || (er.why && er.why.ko) || ""
          });
        }
      });
      cautions = derived.slice(0, 3);
    }

    const compareTxt = g.compare ? L(g.compare) : (findGrammarCompareTip(g.pattern) || "");

    container.innerHTML = `
      <div class="g-pattern-tabs" id="gPatternTabs" role="tablist">
        ${grammars.map((item, idx) => {
          const isDone = Boolean(state.grammarDone && state.grammarDone[`${lesson.id}_${idx}`]);
          return `
            <button type="button" class="g-pat-btn ${idx === gi ? "active" : ""} ${isDone ? "done" : ""}" data-gsel="${idx}" role="tab" aria-selected="${idx === gi ? "true" : "false"}">
              <span class="g-pat-num">${isDone ? "✓" : `0${idx + 1}`}</span>
              <span class="g-pat-lbl">${esc(item.pattern)}</span>
            </button>
          `;
        }).join("")}
      </div>
      ${state.lang !== "ko" && (lesson.id.startsWith("b1_") || lesson.id.startsWith("b2_")) ? `
        <div class="g-beg-legend">${esc(L({
          ru: "Подсказка: N = существительное · 받침 (патчим) = конечная согласная слога (напр., 책 → ㄱ)",
          uk: "Підказка: N = іменник · 받침 (патчим) = кінцевий приголосний складу (напр., 책 → ㄱ)",
          en: "Tip: N = noun · 받침 (batchim) = final consonant of a syllable (e.g., 책 → ㄱ)"
        }))}</div>
      ` : ""}

      <article class="g-card g-single-page g-accent-${ac}">
        <div class="g-card-head">
          <div class="g-card-title-wrap">
            <span class="g-num-badge">0${gi + 1}</span>
            <h3 class="g-pattern-title">${esc(g.pattern)}</h3>
          </div>
          <button type="button" class="mini-btn" data-gspeak="${esc(g.ex)}" title="Listen">${VOL_ICO}</button>
        </div>

        <div class="${artHtml ? "g-card-split" : "g-card-nosplit"}">
          ${artHtml ? `<div class="g-art-frame" data-gspeak="${esc(g.ex)}">${artHtml}</div>` : ""}
          <div class="g-card-main">
            <div class="g-use-box">
              <span class="g-use-lbl">${esc(gUi.useLbl)}</span>
              <p class="g-desc">${esc(L(g.desc))}</p>
            </div>
            ${g.form ? `
              <div class="g-form-box">
                <span class="g-form-lbl">${esc(gUi.formLbl)}</span>
                ${renderFormRows(L(g.form))}
              </div>
            ` : ""}
          </div>
        </div>

        ${compareTxt ? `
          <div class="g-vs-box">
            <div class="g-vs-head"><span class="g-vs-badge">VS</span> ${esc(gUi.vsLbl)}</div>
            <div class="g-vs-txt">${esc(compareTxt)}</div>
          </div>
        ` : ""}

        ${cautions.length ? `
          <div class="g-caution-box">
            <div class="g-caution-head">${esc(gUi.cautionLbl)}</div>
            <ul class="g-caution-list">
              ${cautions.map(c => `
                <li class="g-caution-item">
                  ${c.bad && c.fix ? `
                    <div class="g-ox-row">
                      <span class="g-ox-bad">× ${esc(c.bad)}</span>
                      <span class="g-ox-arr">→</span>
                      <span class="g-ox-fix">○ ${esc(c.fix)}</span>
                    </div>
                  ` : ""}
                  <div class="g-caution-txt">${esc(L(c))}</div>
                </li>
              `).join("")}
            </ul>
          </div>
        ` : ""}

        <div class="g-ex-section">
          <div class="g-section-mini-lbl">${esc(gUi.exLbl)}</div>
          <div class="g-ex-list">
            <div class="g-ex-item" data-gspeak="${esc(g.ex)}">
              <span class="g-ex-play">${VOL_ICO}</span>
              <div>
                <div class="g-ex-ko">${esc(g.ex)}</div>
                ${tr1 ? `<div class="g-ex-tr">${esc(tr1)}</div>` : ""}
              </div>
            </div>
            ${g.ex2 ? `
              <div class="g-ex-item" data-gspeak="${esc(g.ex2)}">
                <span class="g-ex-play">${VOL_ICO}</span>
                <div>
                  <div class="g-ex-ko">${esc(g.ex2)}</div>
                  ${tr2 ? `<div class="g-ex-tr">${esc(tr2)}</div>` : ""}
                </div>
              </div>
            ` : ""}
          </div>
        </div>
      </article>

      <section class="g-inline-practice" id="gInlinePractice"></section>
    `;

    container.querySelectorAll("[data-gsel]").forEach(btn => {
      btn.onclick = () => {
        state.grammarSelIdx = Number(btn.dataset.gsel);
        state.gIdx = 0;
        state.gState = {};
        renderGrammarSuite(container, lesson);
      };
    });
    container.querySelectorAll("[data-gspeak]").forEach(el => {
      el.onclick = () => speakText(el.dataset.gspeak);
    });

    // Build diverse per-grammar inline practice steps (up to 5 types: cloze, O/X, conj, dialogue, build)
    const steps = [];
    if (drills.cloze && drills.cloze[gi]) steps.push({ type: "cloze", item: drills.cloze[gi] });
    const oxSource = cautions.find(c => c.bad && c.fix);
    if (oxSource) steps.push({ type: "ox", item: oxSource });
    if (drills.conj && drills.conj[gi]) steps.push({ type: "conj", item: drills.conj[gi] });
    if (drills.dial && drills.dial.length) {
      const matchedDial = drills.dial.find(d => patTokens.some(tok => `${d.ans || ""} ${(d.why && d.why.ko) || ""}`.includes(tok)))
        || drills.dial[gi % drills.dial.length];
      if (matchedDial) steps.push({ type: "dial", item: matchedDial });
    }
    if (g.ex && g.ex.trim().split(/\s+/).length >= 2) {
      steps.push({ type: "build", target: g.ex.trim(), tr: tr1 });
    }

    const pracBox = document.getElementById("gInlinePractice");
    if (!steps.length) {
      pracBox.style.display = "none";
      return;
    }

    function renderInlinePractice() {
      if (state.gState.score === undefined) state.gState.score = 0;
      const total = steps.length;
      if (state.gIdx >= total) {
        if (!state.grammarDone) state.grammarDone = {};
        state.grammarDone[`${lesson.id}_${gi}`] = true;
        const activeTab = container.querySelector(`[data-gsel="${gi}"]`);
        if (activeTab) {
          activeTab.classList.add("done");
          const numEl = activeTab.querySelector(".g-pat-num");
          if (numEl) numEl.textContent = "✓";
        }
        const hasNext = gi + 1 < grammars.length;
        const pct = Math.round((state.gState.score / Math.max(1, total)) * 100);
        pracBox.innerHTML = `
          <div class="g-done-box g-inline-done">
            <div class="g-done-emoji">${TROPHY_ICO}</div>
            <h3>${hasNext ? esc(gUi.doneTitle) : esc(gUi.allDone)}</h3>
            <div class="g-done-score">${t().gScore}: <strong>${state.gState.score} / ${total}</strong> (${pct}%)</div>
            <div class="g-inline-done-actions">
              <button type="button" class="mini-btn" id="gInlineRetry">${t().gRetry}</button>
              ${hasNext ? `<button type="button" class="play-main-btn" id="gInlineNextPat">${esc(gUi.nextGrammar)} (${esc(grammars[gi + 1].pattern)})</button>` : ""}
            </div>
          </div>
        `;
        document.getElementById("gInlineRetry").onclick = () => {
          state.gIdx = 0; state.gState = {};
          renderInlinePractice();
        };
        const nxt = document.getElementById("gInlineNextPat");
        if (nxt) {
          nxt.onclick = () => {
            state.grammarSelIdx = gi + 1;
            state.gIdx = 0; state.gState = {};
            renderGrammarSuite(container, lesson);
            const tabsEl = document.getElementById("gPatternTabs");
            if (tabsEl) tabsEl.scrollIntoView({ behavior: "smooth", block: "start" });
          };
        }
        return;
      }

      const cur = steps[state.gIdx];
      const stepLbl = cur.type === "cloze" ? gUi.stepCloze
        : cur.type === "ox" ? gUi.stepOx
        : cur.type === "conj" ? gUi.stepConj
        : cur.type === "dial" ? gUi.stepDial
        : gUi.stepBuild;
      const pct = Math.round((state.gIdx / total) * 100);

      if (cur.type === "ox") {
        const item = cur.item;
        if (state.gState.oxForIdx !== state.gIdx) {
          state.gState.oxForIdx = state.gIdx;
          state.gState.oxIsTrue = Math.random() < 0.45;
          delete state.gState.oxPicked;
        }
        const shownExpr = state.gState.oxIsTrue ? item.fix : item.bad;
        const answered = state.gState.oxPicked !== undefined;
        const isOk = state.gState.oxPicked === state.gState.oxIsTrue;

        pracBox.innerHTML = `
          <div class="g-prac-head">
            <div class="g-prac-title-wrap">
              <span class="g-prac-title">${esc(gUi.practiceTitle)}</span>
              <span class="pill">${esc(stepLbl)}</span>
            </div>
            <span class="g-prac-count">${state.gIdx + 1} / ${total}</span>
          </div>
          <div class="goal-track" style="margin-bottom:12px;"><div class="goal-fill" style="width:${pct}%"></div></div>
          <div class="g-prompt-card g-ox-card">
            <div class="g-prompt-tr" style="margin-bottom:6px;">${esc(gUi.oxPrompt)}</div>
            <div class="g-prompt-ko" id="gPromptSpeak" style="cursor:pointer;">${VOL_ICO} ${esc(shownExpr)}</div>
          </div>
          <div class="g-ox-btn-grid">
            <button type="button" class="quiz-opt g-ox-choice ${answered ? (state.gState.oxIsTrue ? "ok" : (state.gState.oxPicked === true ? "bad" : "")) : ""}" data-gox="true" ${answered ? "disabled" : ""}>${esc(gUi.oxTrue)}</button>
            <button type="button" class="quiz-opt g-ox-choice ${answered ? (!state.gState.oxIsTrue ? "ok" : (state.gState.oxPicked === false ? "bad" : "")) : ""}" data-gox="false" ${answered ? "disabled" : ""}>${esc(gUi.oxFalse)}</button>
          </div>
          ${answered ? `
            <div class="g-feedback-box ${isOk ? "ok" : "bad"}">
              <div class="g-ox-row" style="margin-bottom:6px;">
                <span class="g-ox-bad">× ${esc(item.bad)}</span>
                <span class="g-ox-arr">→</span>
                <span class="g-ox-fix">○ ${esc(item.fix)}</span>
              </div>
              <div style="font-size:13px;">${esc(L(item))}</div>
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:12px;">
              <button type="button" class="play-main-btn" id="gDrillNext">${t().next}</button>
            </div>
          ` : ""}
        `;
        const spk = document.getElementById("gPromptSpeak");
        if (spk) spk.onclick = () => speakText(shownExpr);
        pracBox.querySelectorAll("[data-gox]").forEach(btn => {
          btn.onclick = () => {
            const pick = btn.dataset.gox === "true";
            state.gState.oxPicked = pick;
            if (pick === state.gState.oxIsTrue) {
              state.gState.score++;
              state.todayCount++;
              saveStore();
              updateHeaderAndNav();
            } else {
              addToSRS({ word: g.pattern, ru: g.desc?.ru || "", uk: g.desc?.uk || "", en: g.desc?.en || "", ko: g.desc?.ko || "", ex: g.ex || "" });
              showToast(t().wrongSrs);
            }
            speakText(item.fix);
            renderInlinePractice();
          };
        });
        const nb = document.getElementById("gDrillNext");
        if (nb) nb.onclick = () => {
          state.gIdx++;
          delete state.gState.oxPicked;
          renderInlinePractice();
        };
      } else if (cur.type === "cloze" || cur.type === "conj" || cur.type === "dial") {
        const item = cur.item;
        const ans = cur.type === "cloze" ? item.blank : item.ans;
        const why = cur.type === "conj" ? L(item.rule) : L(item.why);
        const speakStr = cur.type === "cloze"
          ? item.sent.replace(/_{2,}/g, ans)
          : (cur.type === "dial" ? `${item.a} ${ans}` : ans);

        if (!state.gState.shuffled || state.gState.forIdx !== state.gIdx) {
          state.gState.forIdx = state.gIdx;
          state.gState.shuffled = [...item.opts].sort(() => Math.random() - 0.5);
          delete state.gState.picked;
        }
        const opts = state.gState.shuffled;
        const answered = state.gState.picked !== undefined;
        const isOk = state.gState.picked === ans;

        let promptHtml = "";
        if (cur.type === "cloze") {
          promptHtml = `
            <div class="g-prompt-card">
              <div class="g-prompt-ko" id="gPromptSpeak" style="cursor:pointer;">${VOL_ICO} ${esc(item.sent).replace(/_{2,}/g, `<span class="cloze-blank">${answered ? esc(ans) : "____"}</span>`)}</div>
              ${item.hint ? `<div class="g-prompt-tr">${esc(L(item.hint))}</div>` : ""}
            </div>
          `;
        } else if (cur.type === "conj") {
          const rawStem = String(item.stem || "");
          // Extract parenthetical hints like (있다 예외), (ㄷ 불규칙), (현재), (прош.)
          const hintTags = [];
          const cleanStem = rawStem.replace(/\s*\(([^()]+)\)/g, (full, inner) => {
            const s = inner.trim();
            // Keep grammar notation like (으)ㄴ, (으)ㄹ, (이)나, (에?) inside the formula
            if (/^[으이아어에][?]?$/.test(s)) return full;
            const tagMap = {
              "현재": { ko: "현재", ru: "Наст. время", uk: "Теп. час", en: "Present" },
              "과거": { ko: "과거", ru: "Прош. время", uk: "Мин. час", en: "Past" },
              "прош.": { ko: "과거", ru: "Прош. время", uk: "Мин. час", en: "Past" },
              "축약형": { ko: "줄임말", ru: "Краткая форма", uk: "Коротка форма", en: "Short form" },
              "있다 예외": { ko: "예외 주의", ru: "Особая форма", uk: "Особлива форма", en: "Special form" },
              "주격": null
            };
            if (s in tagMap) {
              if (tagMap[s]) hintTags.push(L(tagMap[s]));
              return "";
            }
            if (/불규칙|예외/.test(s)) {
              hintTags.push(L({ ko: "모양 바뀜 주의", ru: "Меняется основа", uk: "Змінюється основа", en: "Stem changes" }));
              return "";
            }
            // Keep helpful situational hints (e.g., "далеко от обоих", "перед уроком") cleanly as a tag
            hintTags.push(s);
            return "";
          }).trim();
          const blocks = cleanStem.split(/\s*\+\s*/).map(b => b.trim()).filter(Boolean);
          const isGramChip = (b) => /^-|\/|\(으\)|\(이\)|아요|어요|은\/는|이\/가|을\/를|이에요|예요|에서|부터|까지|처럼|보다|도$|에$|의$/.test(b);
          promptHtml = `
            <div class="g-conj-card g-conj-friendly" id="gPromptSpeak" style="cursor:pointer;">
              <div class="g-conj-top-row">
                <span class="g-conj-sub">${esc(gUi.conjPrompt || "")}</span>
                ${hintTags.map(tg => `<span class="g-conj-tag">${esc(tg)}</span>`).join("")}
              </div>
              <div class="g-conj-blocks">
                ${blocks.map((b, bi) => `
                  ${bi > 0 ? `<span class="g-conj-plus">+</span>` : ""}
                  <span class="${isGramChip(b) ? "g-conj-gram" : "g-conj-word"}">${esc(b)}</span>
                `).join("")}
              </div>
              <div class="g-conj-arrow">→ <span class="g-conj-res">${answered ? esc(ans) : "?"}</span></div>
            </div>
          `;
        } else {
          const aTr = item.aTr && state.lang !== "ko" ? (item.aTr[state.lang] || item.aTr.ru || "") : "";
          promptHtml = `
            <div class="g-dial-wrap">
              <div class="g-bubble g-bubble-a" id="gPromptSpeak" style="cursor:pointer;">
                <span class="g-bubble-tag">A</span>
                <div>
                  <div class="g-bubble-ko">${VOL_ICO} ${esc(item.a)}</div>
                  ${aTr ? `<div class="g-bubble-tr">${esc(aTr)}</div>` : ""}
                </div>
              </div>
              <div class="g-bubble g-bubble-b">
                <span class="g-bubble-tag">B</span>
                <div class="g-bubble-ko">${answered ? esc(ans) : "____________"}</div>
              </div>
            </div>
          `;
        }

        pracBox.innerHTML = `
          <div class="g-prac-head">
            <div class="g-prac-title-wrap">
              <span class="g-prac-title">${esc(gUi.practiceTitle)}</span>
              <span class="pill">${esc(stepLbl)}</span>
            </div>
            <span class="g-prac-count">${state.gIdx + 1} / ${total}</span>
          </div>
          <div class="goal-track" style="margin-bottom:12px;"><div class="goal-fill" style="width:${pct}%"></div></div>
          ${promptHtml}
          <div class="g-opt-grid ${cur.type === "dial" ? "g-opt-single" : ""}">
            ${opts.map((opt, oi) => {
              let cls = "quiz-opt g-opt-btn";
              if (answered) {
                if (opt === ans) cls += " ok";
                else if (opt === state.gState.picked) cls += " bad";
              }
              return `<button type="button" class="${cls}" data-gdopt="${oi}" ${answered ? "disabled" : ""}>${esc(opt)}</button>`;
            }).join("")}
          </div>
          ${answered ? `
            <div class="g-feedback-box ${isOk ? "ok" : "bad"}">
              <div style="font-weight:800;margin-bottom:4px;">${isOk ? t().correctMsg : esc(ans)}</div>
              <div style="font-size:13px;">${esc(why)}</div>
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:12px;">
              <button type="button" class="play-main-btn" id="gDrillNext">${t().next}</button>
            </div>
          ` : ""}
        `;

        const spk = document.getElementById("gPromptSpeak");
        if (spk) spk.onclick = () => speakText(speakStr);

        pracBox.querySelectorAll("[data-gdopt]").forEach(btn => {
          btn.onclick = () => {
            const picked = opts[Number(btn.dataset.gdopt)];
            state.gState.picked = picked;
            if (picked === ans) {
              state.gState.score++;
              state.todayCount++;
              saveStore();
              updateHeaderAndNav();
            } else {
              addToSRS({ word: g.pattern, ru: g.desc?.ru || "", uk: g.desc?.uk || "", en: g.desc?.en || "", ko: g.desc?.ko || "", ex: g.ex || "" });
              showToast(t().wrongSrs);
              recordMistake({
                id: `gr_${lesson.id}_${gi}_${cur.type}`,
                source: `${lesson.level} · ${lesson.titleKo}`,
                prompt: g.pattern,
                opts: opts,
                ans: opts.indexOf(ans),
                speak: speakStr
              });
            }
            speakText(speakStr);
            renderInlinePractice();
          };
        });
        const nb = document.getElementById("gDrillNext");
        if (nb) nb.onclick = () => {
          state.gIdx++;
          delete state.gState.picked;
          renderInlinePractice();
        };
      } else {
        // Step 3: Sentence Builder
        const target = cur.target;
        const tokens = target.split(/\s+/);
        if (!state.gState.pool || state.gState.forIdx !== state.gIdx) {
          const prevScore = state.gState.score || 0;
          state.gState = {
            score: prevScore,
            forIdx: state.gIdx,
            pool: tokens.map((tok, i) => ({ tok, i })).sort(() => Math.random() - 0.5),
            picked: [],
            checked: null,
            scored: false
          };
        }
        const st = state.gState;
        pracBox.innerHTML = `
          <div class="g-prac-head">
            <div class="g-prac-title-wrap">
              <span class="g-prac-title">${esc(gUi.practiceTitle)}</span>
              <span class="pill">${esc(stepLbl)}</span>
            </div>
            <span class="g-prac-count">${state.gIdx + 1} / ${total}</span>
          </div>
          <div class="goal-track" style="margin-bottom:12px;"><div class="goal-fill" style="width:${pct}%"></div></div>
          ${cur.tr ? `<div class="g-prompt-tr" style="margin-bottom:10px;font-weight:600;color:var(--text);">${esc(cur.tr)}</div>` : ""}
          <div class="scramble-box" id="gBuildBox">
            ${st.picked.length
              ? st.picked.map((idx, pos) => `<button type="button" class="chip picked" data-grm="${pos}">${esc(st.pool[idx].tok)}</button>`).join("")
              : `<span style="color:var(--text-light);font-size:13px;">...</span>`}
          </div>
          <div class="chip-pool" style="margin-top:10px;">
            ${st.pool.map((item, idx) => `<button type="button" class="chip ${st.picked.includes(idx) ? "used" : ""}" data-gadd="${idx}" ${st.picked.includes(idx) ? "disabled" : ""}>${esc(item.tok)}</button>`).join("")}
          </div>
          <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="play-main-btn" id="gBuildCheck">${t().check}</button>
            <button type="button" class="mini-btn" id="gBuildReset">${t().reset}</button>
            <button type="button" class="mini-btn" id="gBuildSpeak">${VOL_ICO} ${t().hint}</button>
            ${st.checked !== null ? `<button type="button" class="play-main-btn" id="gBuildFinish" style="margin-left:auto;">${t().next}</button>` : ""}
          </div>
          ${st.checked !== null ? `
            <div class="g-feedback-box ${st.checked ? "ok" : "bad"}" style="margin-top:12px;">
              <strong>${st.checked ? t().correctMsg : esc(target)}</strong>
            </div>
          ` : ""}
        `;
        pracBox.querySelectorAll("[data-gadd]").forEach(btn => {
          btn.onclick = () => { st.picked.push(Number(btn.dataset.gadd)); st.checked = null; renderInlinePractice(); };
        });
        pracBox.querySelectorAll("[data-grm]").forEach(btn => {
          btn.onclick = () => { st.picked.splice(Number(btn.dataset.grm), 1); st.checked = null; renderInlinePractice(); };
        });
        document.getElementById("gBuildReset").onclick = () => { st.picked = []; st.checked = null; renderInlinePractice(); };
        document.getElementById("gBuildSpeak").onclick = () => speakText(target);
        document.getElementById("gBuildCheck").onclick = () => {
          const built = st.picked.map(i => st.pool[i].tok).join(" ");
          st.checked = built === target;
          if (st.checked && !st.scored) {
            st.scored = true;
            st.score = (st.score || 0) + 1;
            state.todayCount++;
            saveStore();
            updateHeaderAndNav();
          }
          speakText(target);
          renderInlinePractice();
        };
        const fin = document.getElementById("gBuildFinish");
        if (fin) fin.onclick = () => {
          state.gIdx++;
          renderInlinePractice();
        };
      }
    }

    renderInlinePractice();
  }

  function renderLessonReading(container, lesson) {
    const rd = lesson.reading;
    if (!rd) return;
    const mediaLike = {
      id: `rd_${lesson.id}`,
      lines: rd.lines,
      glossary: {}
    };
    // Build automatic dictionary lookup from all curriculum words (Levels 1~6)
    allCurriculumLessons().forEach(l => {
      (l.words || []).forEach(w => {
        mediaLike.glossary[w.word] = { base: w.word, ru: w.ru, uk: w.uk, en: w.en, ko: w.ko };
      });
    });

    const lessonWordSet = new Set((lesson.words || []).map(w => w.word.replace(/다$/, "")).filter(s => s.length >= 2));
    const isLessonTok = (raw) => {
      const clean = raw.replace(/[.,!?'"“”‘’]/g, "");
      if (lessonWordSet.has(clean)) return true;
      for (const stem of lessonWordSet) {
        if (clean.startsWith(stem)) return true;
      }
      return false;
    };

    container.innerHTML = `
      <div class="section-title" style="margin-top:4px;"> <h2> ${esc(L(rd.title))}</h2> <span class="pill green">${esc(lesson.level)}</span>
      </div>
      <p style="font-size:12.5px;color:var(--text-muted);margin-bottom:12px;"> ${t().clickHint} ${t().readingHlHint}</p> <div class="player-bar">
        <div class="player-controls">
          <button class="play-main-btn" id="syncPlayBtn">${state.playingMediaId === mediaLike.id ? t().stop : t().playAll}</button>
        </div>
        <button class="mini-btn ${state.showTrans ? "active" : ""}" id="toggleTrBtn">${t().toggleTr}</button>
      </div>

      <div id="syncLines">
        ${rd.lines.map((ln, idx) => {
          const tokens = ln.ko.split(/(\s+)/).map(part => {
            if (!part.trim()) return part;
            const hl = isLessonTok(part) ? " tok-lesson" : "";
            return `<span class="tok${hl}" data-tok="${esc(part)}">${esc(part)}</span>`;
          }).join("");
          return `
            <div class="sync-line ${state.activeLineIdx === idx ? "active-line" : ""}" data-line-idx="${idx}">
              <div class="sync-line-head">
                <span>#${idx + 1}</span>
                <button class="mini-btn" data-jump-line="${idx}"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg></button>
              </div>
              <div class="sync-ko">${tokens}</div>
              ${state.lang !== "ko" ? `<div class="sync-tr ${state.showTrans ? "" : "masked"}">${esc(L(ln))}</div>` : ""}
            </div>
          `;
        }).join("")}
      </div>

      ${(rd.questions || []).map((qItem, qi) => `
        <div class="quiz-box">
          <div style="font-weight:800;margin-bottom:6px;"> ${t().quizTitle} ${rd.questions.length > 1 ? `#${qi + 1}` : ""}</div>
          <div style="font-size:14px;font-weight:700;margin-bottom:6px;">${esc(L(qItem.q))}</div>
          ${qItem.opts.map((opt, oi) => `<button class="quiz-opt" data-rq="${qi}" data-ro="${oi}">${esc(opt)}</button>`).join("")}
        </div>
      `).join("")}
    `;

    document.getElementById("syncPlayBtn").onclick = () => {
      if (state.playingMediaId === mediaLike.id) { stopAudio(); updateSyncHighlights(); }
      else playSyncFrom(mediaLike, 0);
    };
    document.getElementById("toggleTrBtn").onclick = () => {
      state.showTrans = !state.showTrans;
      renderLessonReading(container, lesson);
    };
    container.querySelectorAll("[data-jump-line]").forEach(btn => {
      btn.onclick = (e) => { e.stopPropagation(); playSyncFrom(mediaLike, Number(btn.dataset.jumpLine)); };
    });
    container.querySelectorAll(".tok").forEach(tokEl => {
      tokEl.onclick = (e) => {
        e.stopPropagation();
        const raw = tokEl.dataset.tok;
        const clean = raw.replace(/[.,!?'"“”‘’]/g, "");
        // Smart stem/prefix lookup against Beginner 1 words
        if (!mediaLike.glossary[clean]) {
          const allB1 = (window.GAGA_BEGINNER1 || []).flatMap(l => l.words || []);
          const found = allB1.find(w => {
            const stem = w.word.endsWith("다") ? w.word.slice(0, -1) : w.word;
            return stem.length >= 1 && (clean === w.word || clean.startsWith(stem));
          });
          if (found) mediaLike.glossary[clean] = { base: found.word, ru: found.ru, uk: found.uk, en: found.en, ko: found.ko };
        }
        showWordPopover(tokEl, raw, mediaLike, e.clientX, e.clientY);
      };
    });
    container.querySelectorAll("[data-rq]").forEach(btn => {
      btn.onclick = () => {
        const qi = Number(btn.dataset.rq);
        const oi = Number(btn.dataset.ro);
        const ok = oi === rd.questions[qi].ans;
        btn.classList.add(ok ? "ok" : "bad");
        if (ok) showToast(t().correctMsg);
      };
    });
  }

  // ==================== 5-ACTIVITY SLA PRACTICE SUITE ====================
  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function renderPracticeSuite(container, lesson) {
    const modes = [
      { id: "match", label: t().pmMatch },
      { id: "cloze", label: t().pmCloze },
      { id: "scramble", label: t().pmScramble },
      { id: "dict", label: t().pmDict },
      { id: "write", label: t().pmWrite }
    ];
    const curIdx = Math.max(0, modes.findIndex(m => m.id === state.practiceMode));
    const nextMode = modes[curIdx + 1] || null;
    const nextPrefix = { ru: "Далее", uk: "Далі", en: "Next", ko: "다음" }[state.lang] || "다음";
    const doneLbl = { ru: "Отлично! Этап завершён.", uk: "Чудово! Етап завершено.", en: "Great job! Round complete.", ko: "잘했어요! 이 연습을 마쳤어요." }[state.lang] || "완료!";

    const goNextMode = () => {
      if (nextMode) {
        state.practiceMode = nextMode.id;
        state.pIdx = 0; state.pState = {};
        renderPracticeSuite(container, lesson);
      } else if (lesson.reading) {
        state.lessonTab = "reading";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    const nextBtnLabel = nextMode
      ? `${nextPrefix}: ${nextMode.label} →`
      : (lesson.reading ? `${nextPrefix}: ${t().readingTab} →` : "");

    container.innerHTML = `
      <div class="practice-pills">
        ${modes.map(m => `<button class="practice-pill ${state.practiceMode === m.id ? "active" : ""}" data-pm="${m.id}">${m.label}</button>`).join("")}
      </div>
      <div class="practice-stage" id="practiceStage"></div>
    `;
    container.querySelectorAll("[data-pm]").forEach(btn => {
      btn.onclick = () => {
        state.practiceMode = btn.dataset.pm;
        state.pIdx = 0; state.pState = {};
        renderPracticeSuite(container, lesson);
      };
    });
    const stage = document.getElementById("practiceStage");
    const flow = { goNextMode, nextBtnLabel, doneLbl };
    if (state.practiceMode === "match") renderSpeedMatch(stage, lesson, flow);
    else if (state.practiceMode === "cloze") renderClozeQuiz(stage, lesson, flow);
    else if (state.practiceMode === "scramble") renderScrambleQuiz(stage, lesson, flow);
    else if (state.practiceMode === "dict") renderDictationQuiz(stage, lesson, flow);
    else renderWritingActivity(stage, lesson, flow);
  }

  function renderSpeedMatch(stage, lesson, flow) {
    if (!state.pState.left) {
      const pool = shuffleArr(lesson.words).slice(0, Math.min(5, lesson.words.length));
      state.pState = { left: pool, right: shuffleArr(pool), selL: null, selR: null, matched: new Set(), errPair: null };
    }
    const ps = state.pState;
    const allDone = ps.matched.size === ps.left.length;

    stage.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <span style="font-size:13px;color:var(--text-muted);font-weight:700;">${t().matchHint}</span>
        <button class="mini-btn" id="matchNewBtn">↻ ${t().reset}</button>
      </div>
      ${allDone ? `
        <div class="feedback-banner ok" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span>${t().matchDone}</span>
          ${flow && flow.nextBtnLabel ? `<button type="button" class="play-main-btn" id="pracNextModeBtn">${esc(flow.nextBtnLabel)}</button>` : ""}
        </div>
      ` : ""}
      <div class="match-grid">
        <div class="match-col">
          ${ps.left.map(w => {
            const cls = ps.matched.has(w.id) ? "done" : (ps.errPair && ps.errPair[0] === w.id ? "err" : (ps.selL === w.id ? "sel" : ""));
            return `<button class="match-btn ${cls}" style="font-family:var(--font-ko);" data-ml="${w.id}" ${ps.matched.has(w.id) ? "disabled" : ""}>${esc(w.word)}</button>`;
          }).join("")}
        </div>
        <div class="match-col">
          ${ps.right.map(w => {
            const cls = ps.matched.has(w.id) ? "done" : (ps.errPair && ps.errPair[1] === w.id ? "err" : (ps.selR === w.id ? "sel" : ""));
            return `<button class="match-btn ${cls}" data-mr="${w.id}" ${ps.matched.has(w.id) ? "disabled" : ""}>${esc(L(w))}</button>`;
          }).join("")}
        </div>
      </div>
    `;
    document.getElementById("matchNewBtn").onclick = () => { state.pState = {}; renderSpeedMatch(stage, lesson, flow); };
    const nmBtn = document.getElementById("pracNextModeBtn");
    if (nmBtn && flow) nmBtn.onclick = () => flow.goNextMode();

    function checkPair() {
      if (ps.selL && ps.selR) {
        if (ps.selL === ps.selR) {
          ps.matched.add(ps.selL);
          const w = ps.left.find(x => x.id === ps.selL);
          if (w) speakText(w.word);
          ps.selL = null; ps.selR = null; ps.errPair = null;
          state.todayCount++; saveStore(); updateHeaderAndNav();
          renderSpeedMatch(stage, lesson, flow);
        } else {
          ps.errPair = [ps.selL, ps.selR];
          renderSpeedMatch(stage, lesson, flow);
          setTimeout(() => { ps.selL = null; ps.selR = null; ps.errPair = null; renderSpeedMatch(stage, lesson, flow); }, 450);
        }
      } else {
        renderSpeedMatch(stage, lesson, flow);
      }
    }
    stage.querySelectorAll("[data-ml]").forEach(b => { b.onclick = () => { ps.selL = b.dataset.ml; checkPair(); }; });
    stage.querySelectorAll("[data-mr]").forEach(b => { b.onclick = () => { ps.selR = b.dataset.mr; checkPair(); }; });
  }

  function renderClozeQuiz(stage, lesson, flow) {
    // Prefer strictly cumulative-controlled sentences from this lesson's dialogue & reading
    const dlgLines = (window.GAGA_DIALOGUES && window.GAGA_DIALOGUES[lesson.id] && window.GAGA_DIALOGUES[lesson.id].lines) || [];
    const rdLines = (lesson.reading && lesson.reading.lines) || [];
    const safeSents = [...dlgLines, ...rdLines];
    const safePool = [];
    const usedWordIds = new Set();
    for (const s of safeSents) {
      if (!s || !s.ko) continue;
      for (const w of lesson.words) {
        if (usedWordIds.has(w.id)) continue;
        if (w.word && w.word.length >= 2 && s.ko.includes(w.word)) {
          usedWordIds.add(w.id);
          safePool.push({
            id: w.id, word: w.word, ru: w.ru, uk: w.uk, en: w.en, ko: w.ko,
            ex: s.ko, exRu: s.ru || "", exUk: s.uk || "", exEn: s.en || ""
          });
          break;
        }
      }
      if (safePool.length >= 5) break;
    }
    const fallbackPool = lesson.words.filter(w => w.ex && w.ex.includes(w.word) && !usedWordIds.has(w.id));
    const list = safePool.length >= 3 ? safePool : [...safePool, ...fallbackPool];
    const finalList = list.length ? list : lesson.words;
    const roundSize = Math.min(5, finalList.length);
    if (state.pIdx >= roundSize) {
      stage.innerHTML = `
        <div class="g-done-box g-inline-done">
          <h3>${esc((flow && flow.doneLbl) || t().correctMsg)}</h3>
          <div class="g-inline-done-actions">
            <button type="button" class="mini-btn" id="pracRetryBtn">↻ ${t().reset}</button>
            ${flow && flow.nextBtnLabel ? `<button type="button" class="play-main-btn" id="pracNextModeBtn">${esc(flow.nextBtnLabel)}</button>` : ""}
          </div>
        </div>
      `;
      document.getElementById("pracRetryBtn").onclick = () => { state.pIdx = 0; state.pState = {}; renderClozeQuiz(stage, lesson, flow); };
      const nm = document.getElementById("pracNextModeBtn");
      if (nm && flow) nm.onclick = () => flow.goNextMode();
      return;
    }
    const w = finalList[state.pIdx % finalList.length];
    if (state.pState.qId !== w.id) {
      const distractors = shuffleArr(lesson.words.filter(x => x.id !== w.id)).slice(0, 3);
      state.pState = { qId: w.id, opts: shuffleArr([w, ...distractors]), picked: null };
    }
    const ps = state.pState;
    const blanked = w.ex.includes(w.word)
      ? esc(w.ex).replace(esc(w.word), `<span class="cloze-blank">${ps.picked ? esc(w.word) : "____"}</span>`)
      : `${esc(w.ex)} (<span class="cloze-blank">${ps.picked ? esc(w.word) : "____"}</span>)`;
    const exTr = state.lang === "uk" ? w.exUk : state.lang === "en" ? w.exEn : state.lang === "ko" ? "" : w.exRu;

    stage.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="pill">${state.pIdx + 1} / ${roundSize}</span>
        <span style="font-size:12.5px;color:var(--text-muted);">${t().clozeHint}</span>
      </div>
      <div class="cloze-sent">${blanked}</div>
      ${exTr ? `<div style="font-size:13px;color:var(--text-muted);margin-bottom:10px;"> ${esc(exTr)}</div>` : ""}
      ${ps.opts.map(o => {
        let cls = "";
        if (ps.picked) {
          if (o.id === w.id) cls = "ok";
          else if (o.id === ps.picked) cls = "bad";
        }
        return `<button class="quiz-opt ${cls}" data-copt="${o.id}" ${ps.picked ? "disabled" : ""}>${esc(o.word)}</button>`;
      }).join("")}
      ${ps.picked ? `
        <div class="feedback-banner ${ps.picked === w.id ? "ok" : "bad"}">${ps.picked === w.id ? t().correctMsg : t().wrongSrs}</div>
        <div style="margin-top:12px;display:flex;gap:8px;justify-content:flex-end;">
          <button class="mini-btn" id="clozeSpeak" aria-label="Listen"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg></button>
          <button class="play-main-btn" id="clozeNext">${t().next}</button>
        </div>
      ` : ""}
    `;
    stage.querySelectorAll("[data-copt]").forEach(btn => {
      btn.onclick = () => {
        ps.picked = btn.dataset.copt;
        if (ps.picked === w.id) { state.todayCount++; saveStore(); updateHeaderAndNav(); speakText(w.ex); }
        else addToSRS({ word: w.word, ru: w.ru, uk: w.uk, en: w.en, ko: w.ko, ex: w.ex });
        renderClozeQuiz(stage, lesson, flow);
      };
    });
    const sp = document.getElementById("clozeSpeak");
    if (sp) sp.onclick = () => speakText(w.ex);
    const nx = document.getElementById("clozeNext");
    if (nx) nx.onclick = () => { state.pIdx++; state.pState = {}; renderClozeQuiz(stage, lesson, flow); };
  }

  function renderScrambleQuiz(stage, lesson, flow) {
    // Use strictly cumulative-controlled sentences from this lesson's dialogue & reading (3..7 tokens)
    const dlgLines = (window.GAGA_DIALOGUES && window.GAGA_DIALOGUES[lesson.id] && window.GAGA_DIALOGUES[lesson.id].lines) || [];
    const rdLines = (lesson.reading && lesson.reading.lines) || [];
    const safeItems = [];
    const seenKo = new Set();
    for (const s of [...dlgLines, ...rdLines]) {
      if (!s || !s.ko) continue;
      const koSent = String(s.ko).trim();
      const tokCnt = koSent.split(/\s+/).length;
      if (tokCnt >= 3 && tokCnt <= 8 && !seenKo.has(koSent)) {
        seenKo.add(koSent);
        safeItems.push({
          id: `scr_${lesson.id}_${safeItems.length}`,
          word: koSent,
          ex: koSent,
          exRu: s.ru || "",
          exUk: s.uk || "",
          exEn: s.en || "",
          ko: koSent
        });
      }
      if (safeItems.length >= 5) break;
    }
    const list = safeItems.length >= 3
      ? safeItems
      : lesson.words.filter(w => w.ex && w.ex.trim().split(/\s+/).length >= 3);
    const roundSize = Math.min(5, list.length);
    if (state.pIdx >= roundSize) {
      stage.innerHTML = `
        <div class="g-done-box g-inline-done">
          <h3>${esc((flow && flow.doneLbl) || t().correctMsg)}</h3>
          <div class="g-inline-done-actions">
            <button type="button" class="mini-btn" id="pracRetryBtn">↻ ${t().reset}</button>
            ${flow && flow.nextBtnLabel ? `<button type="button" class="play-main-btn" id="pracNextModeBtn">${esc(flow.nextBtnLabel)}</button>` : ""}
          </div>
        </div>
      `;
      document.getElementById("pracRetryBtn").onclick = () => { state.pIdx = 0; state.pState = {}; renderScrambleQuiz(stage, lesson, flow); };
      const nm = document.getElementById("pracNextModeBtn");
      if (nm && flow) nm.onclick = () => flow.goNextMode();
      return;
    }
    const w = list[state.pIdx % list.length];
    if (state.pState.qId !== w.id) {
      const tokens = w.ex.trim().split(/\s+/);
      state.pState = { qId: w.id, tokens, bank: shuffleArr(tokens.map((txt, i) => ({ txt, i }))), picked: [], status: null };
    }
    const ps = state.pState;
    const exTr = state.lang === "uk" ? w.exUk : state.lang === "en" ? w.exEn : state.lang === "ko" ? "" : w.exRu;

    stage.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <span class="pill">${state.pIdx + 1} / ${roundSize}</span>
        <span style="font-size:12.5px;color:var(--text-muted);">${t().scrambleHint}</span>
      </div>
      <div style="font-size:14.5px;font-weight:700;margin-bottom:6px;"> ${esc(exTr)}</div>
      <div class="scramble-answer ${ps.status || ""}">
        ${ps.picked.length
          ? ps.picked.map((p, idx) => `<button class="tile-btn picked" data-unpick="${idx}">${esc(p.txt)}</button>`).join("")
          : `<span style="font-size:12.5px;color:var(--text-light);">...</span>`
        }
      </div>
      <div class="scramble-bank">
        ${ps.bank.map((b, bi) => {
          const used = ps.picked.some(p => p.i === b.i);
          return `<button class="tile-btn ${used ? "used" : ""}" data-pick="${bi}">${esc(b.txt)}</button>`;
        }).join("")}
      </div>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button class="mini-btn" id="scrReset">${t().reset}</button>
        <button class="mini-btn active" id="scrCheck">${t().check}</button>
        ${ps.status ? `<button class="play-main-btn" id="scrNext">${t().next}</button>` : ""}
      </div>
      ${ps.status ? `<div class="feedback-banner ${ps.status}">${ps.status === "ok" ? t().correctMsg : `${t().wrongSrs} → ${esc(w.ex)}`}</div>` : ""}
    `;
    stage.querySelectorAll("[data-pick]").forEach(b => {
      b.onclick = () => { ps.picked.push(ps.bank[Number(b.dataset.pick)]); ps.status = null; renderScrambleQuiz(stage, lesson, flow); };
    });
    stage.querySelectorAll("[data-unpick]").forEach(b => {
      b.onclick = () => { ps.picked.splice(Number(b.dataset.unpick), 1); ps.status = null; renderScrambleQuiz(stage, lesson, flow); };
    });
    document.getElementById("scrReset").onclick = () => { ps.picked = []; ps.status = null; renderScrambleQuiz(stage, lesson, flow); };
    document.getElementById("scrCheck").onclick = () => {
      const built = ps.picked.map(p => p.txt).join(" ");
      if (built === w.ex.trim()) {
        ps.status = "ok"; speakText(w.ex); state.todayCount++; saveStore(); updateHeaderAndNav();
      } else {
        ps.status = "bad"; addToSRS({ word: w.word, ru: w.ru, uk: w.uk, en: w.en, ko: w.ko, ex: w.ex });
      }
      renderScrambleQuiz(stage, lesson, flow);
    };
    const nx = document.getElementById("scrNext");
    if (nx) nx.onclick = () => { state.pIdx++; state.pState = {}; renderScrambleQuiz(stage, lesson, flow); };
  }

  function renderDictationQuiz(stage, lesson, flow) {
    const roundSize = Math.min(5, lesson.words.length);
    if (state.pIdx >= roundSize) {
      stage.innerHTML = `
        <div class="g-done-box g-inline-done">
          <h3>${esc((flow && flow.doneLbl) || t().correctMsg)}</h3>
          <div class="g-inline-done-actions">
            <button type="button" class="mini-btn" id="pracRetryBtn">↻ ${t().reset}</button>
            ${flow && flow.nextBtnLabel ? `<button type="button" class="play-main-btn" id="pracNextModeBtn">${esc(flow.nextBtnLabel)}</button>` : ""}
          </div>
        </div>
      `;
      document.getElementById("pracRetryBtn").onclick = () => { state.pIdx = 0; state.pState = {}; renderDictationQuiz(stage, lesson, flow); };
      const nm = document.getElementById("pracNextModeBtn");
      if (nm && flow) nm.onclick = () => flow.goNextMode();
      return;
    }
    const w = lesson.words[state.pIdx % lesson.words.length];
    if (state.pState.qId !== w.id) state.pState = { qId: w.id, val: "", status: null, showHint: false };
    const ps = state.pState;

    stage.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span class="pill">${state.pIdx + 1} / ${roundSize}</span>
        <span style="font-size:12.5px;color:var(--text-muted);">${t().dictHint}</span>
      </div>
      <div style="text-align:center;margin:14px 0;">
        <button class="play-main-btn" id="dictPlayBtn"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg> ${esc(locListen())}</button>
        <div style="margin-top:8px;font-size:14px;color:var(--text-muted);font-weight:700;">${esc(L(w))}</div>
        ${ps.showHint ? `<div style="margin-top:4px;font-family:var(--font-ko);color:var(--primary);font-weight:800;">${esc(w.word[0])} ${"○".repeat(Math.max(0, w.word.length - 1))}</div>` : ""}
      </div>
      <input class="dict-input" id="dictInput" type="text" value="${esc(ps.val)}" placeholder="${t().dictPh}" autocomplete="off" />
      <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px;">
        <button class="mini-btn" id="dictHintBtn">${t().hint}</button>
        <button class="mini-btn active" id="dictCheckBtn">${t().check}</button>
        ${ps.status ? `<button class="play-main-btn" id="dictNextBtn">${t().next}</button>` : ""}
      </div>
      ${ps.status ? `<div class="feedback-banner ${ps.status}">${ps.status === "ok" ? `${t().correctMsg} (${esc(w.word)})` : `${t().wrongSrs} → ${esc(w.word)}`}</div>` : ""}
    `;
    document.getElementById("dictPlayBtn").onclick = () => playWordAudio(w.id, w.word);
    document.getElementById("dictHintBtn").onclick = () => { ps.showHint = true; renderDictationQuiz(stage, lesson, flow); };
    const inp = document.getElementById("dictInput");
    inp.oninput = () => { ps.val = inp.value; };
    document.getElementById("dictCheckBtn").onclick = () => {
      const cleanIn = ps.val.trim().replace(/\s+/g, "");
      const cleanAns = w.word.trim().replace(/\s+/g, "");
      if (cleanIn === cleanAns) {
        ps.status = "ok"; state.todayCount++; saveStore(); updateHeaderAndNav();
      } else {
        ps.status = "bad"; addToSRS({ word: w.word, ru: w.ru, uk: w.uk, en: w.en, ko: w.ko, ex: w.ex });
      }
      renderDictationQuiz(stage, lesson, flow);
    };
    const nx = document.getElementById("dictNextBtn");
    if (nx) nx.onclick = () => { state.pIdx++; state.pState = {}; renderDictationQuiz(stage, lesson, flow); };
  }

  function renderWritingActivity(stage, lesson, flow) {
    const sampleWords = lesson.words.slice(0, 4);
    stage.innerHTML = `
      <p style="font-size:13px;color:var(--text-muted);margin-bottom:12px;">${t().writeHint}</p>
      ${sampleWords.map(w => {
        const savedTxt = state.writing[w.id] || "";
        return `
          <div class="write-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <div><strong style="font-family:var(--font-ko);font-size:16px;color:var(--primary);">${esc(w.word)}</strong> <span style="font-size:12.5px;color:var(--text-muted);">— ${esc(L(w))}</span></div>
              <button class="mini-btn" data-wex="${esc(w.word)}" aria-label="Listen"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg></button>
            </div>
            <input class="write-input" data-wid="${w.id}" type="text" value="${esc(savedTxt)}" placeholder="${t().writePh}" />
          </div>
        `;
      }).join("")}
      ${flow && flow.nextBtnLabel ? `
        <div style="display:flex;justify-content:flex-end;margin-top:14px;">
          <button type="button" class="play-main-btn" id="pracNextModeBtn">${esc(flow.nextBtnLabel)}</button>
        </div>
      ` : ""}
    `;
    stage.querySelectorAll("[data-wex]").forEach(b => { b.onclick = () => speakText(b.dataset.wex); });
    stage.querySelectorAll("[data-wid]").forEach(inp => {
      inp.oninput = () => { state.writing[inp.dataset.wid] = inp.value; saveStore(); };
      inp.onblur = () => { if (inp.value.trim()) showToast(t().savedNote); };
    });
    const nm = document.getElementById("pracNextModeBtn");
    if (nm && flow) nm.onclick = () => flow.goNextMode();
  }

  const BOOK_COVERS = {
    story_tiger_persimmon: "images/books/story_tiger_persimmon.jpg",
    story_dangun_myth: "images/books/story_dangun_myth.jpg",
    rd_heungbu: "images/books/rd_heungbu.jpg",
    rd_rabbit: "images/books/rd_rabbit.jpg",
    rd_woodcutter: "images/books/rd_woodcutter.jpg",
    rd_simcheong: "images/books/rd_simcheong.jpg",
    rd_sejong: "images/books/rd_sejong.jpg",
    rd_jeong: "images/books/rd_jeong.jpg"
  };

  // Per-page watercolor illustrations for all 8 books (Pages 1, 2 & 3)
  const BOOK_PAGE_ART = {
    story_tiger_persimmon_p1: "images/books/story_tiger_persimmon_p1.jpg",
    story_tiger_persimmon_p2: "images/books/story_tiger_persimmon_p2.jpg",
    story_tiger_persimmon_p3: "images/books/story_tiger_persimmon_p3.jpg",
    story_dangun_myth_p1: "images/books/story_dangun_myth_p1.jpg",
    story_dangun_myth_p2: "images/books/story_dangun_myth_p2.jpg",
    story_dangun_myth_p3: "images/books/story_dangun_myth_p3.jpg",
    rd_heungbu_p1: "images/books/rd_heungbu_p1.jpg",
    rd_heungbu_p2: "images/books/rd_heungbu_p2.jpg?v=67",
    rd_heungbu_p3: "images/books/rd_heungbu_p3.jpg?v=67",
    rd_rabbit_p1: "images/books/rd_rabbit_p1.jpg",
    rd_rabbit_p2: "images/books/rd_rabbit_p2.jpg",
    rd_rabbit_p3: "images/books/rd_rabbit_p3.jpg",
    rd_woodcutter_p1: "images/books/rd_woodcutter_p1.jpg",
    rd_woodcutter_p2: "images/books/rd_woodcutter_p2.jpg",
    rd_woodcutter_p3: "images/books/rd_woodcutter_p3.jpg",
    rd_simcheong_p1: "images/books/rd_simcheong_p1.jpg",
    rd_simcheong_p2: "images/books/rd_simcheong_p2.jpg",
    rd_simcheong_p3: "images/books/rd_simcheong_p3.jpg",
    rd_sejong_p1: "images/books/rd_sejong_p1.jpg",
    rd_sejong_p2: "images/books/rd_sejong_p2.jpg",
    rd_sejong_p3: "images/books/rd_sejong_p3.jpg?v=68",
    rd_jeong_p1: "images/books/rd_jeong_p1.jpg",
    rd_jeong_p2: "images/books/rd_jeong_p2.jpg",
    rd_jeong_p3: "images/books/rd_jeong_p3.jpg"
  };
  const CULTURE_ART = {
    cul_01: "images/culture/cul_01.jpg",
    cul_02: "images/culture/cul_02.jpg",
    cul_03: "images/culture/cul_03.jpg",
    cul_04: "images/culture/cul_04.jpg",
    cul_05: "images/culture/cul_05.jpg",
    cul_06: "images/culture/cul_06.jpg",
    cul_07: "images/culture/cul_07.jpg",
    cul_08: "images/culture/cul_08.jpg",
    cul_09: "images/culture/cul_09.jpg",
    cul_10: "images/culture/cul_10.jpg",
    cul_11: "images/culture/cul_11.jpg",
    cul_12: "images/culture/cul_12.jpg"
  };

  function getBookPageArt(bookId, pageIdx) {
    const specific = BOOK_PAGE_ART[`${bookId}_p${pageIdx + 1}`];
    if (specific) return specific;
    if (pageIdx === 0) return BOOK_COVERS[bookId] || "";
    return "";
  }

  const CULTURE_BOOK_IDS = new Set(["rd_sejong", "rd_jeong"]);
  function renderMediaList(root) {
    const mf = (state.mediaFilter === "reader" || state.mediaFilter === "culture") ? state.mediaFilter : "all";
    state.mediaFilter = mf;
    const allReaders = (window.GAGA_MEDIA || []).filter(m => m.type === "reader");
    const mythBooks = allReaders.filter(m => !CULTURE_BOOK_IDS.has(m.id));
    const cultureBooks = allReaders.filter(m => CULTURE_BOOK_IDS.has(m.id));
    const cultureGuides = window.GAGA_CULTURE || [];
    const coverPalettes = ["book-indigo", "book-celadon", "book-coral", "book-plum", "book-amber", "book-forest", "book-sky", "book-crimson"];
    let bookColorIdx = 0;

    const renderBookCard = (m) => {
      const pal = coverPalettes[bookColorIdx++ % coverPalettes.length];
      const pgCnt = Array.isArray(m.pages) ? m.pages.length : Math.max(1, Math.ceil((m.lines || []).length / 6));
      const cov = BOOK_COVERS[m.id] || "";
      return `
        <div class="book-cover-card ${pal}" data-open-media="${m.id}">
          <div class="book-spine"></div>
          <div class="book-cover-body">
            ${cov ? `<div class="book-cover-art"><img src="${cov}" alt="${esc(m.titleKo)}" loading="lazy" /></div>` : `<div class="book-cover-art book-art-placeholder"><span>${esc(m.titleKo.slice(0, 2))}</span></div>`}
            <div class="book-cover-inner">
              <div class="stage-card-head" style="margin-bottom:4px;">
                <span class="book-ribbon">${esc(locLevel(m.level))}</span>
                <span class="book-lvl">${pgCnt}p · ${esc(m.duration)}</span>
              </div>
              <h3 class="book-cover-title">${esc(m.titleKo)}</h3>
              <p class="book-cover-sub">${esc(L(m.title))}</p>
            </div>
          </div>
        </div>
      `;
    };

    const vm = state.mediaViewMode === "carousel" ? "carousel" : "grid";
    const vmLbl = {
      ru: { grid: "Сетка", carousel: "Карусель" },
      uk: { grid: "Сітка", carousel: "Карусель" },
      en: { grid: "Grid", carousel: "Carousel" },
      ko: { grid: "펼쳐 보기", carousel: "캐러셀" }
    }[state.lang] || { grid: "Grid", carousel: "Carousel" };

    const wrapList = (innerHtml, gridCls, trackId) => {
      if (vm === "carousel") {
        return `
          <div class="media-carousel-wrap">
            <div class="media-carousel-nav">
              <button type="button" class="mini-btn" data-car-prev="${trackId}" aria-label="Previous">←</button>
              <button type="button" class="mini-btn" data-car-next="${trackId}" aria-label="Next">→</button>
            </div>
            <div class="media-carousel-track" id="${trackId}">${innerHtml}</div>
          </div>
        `;
      }
      return `<div class="${gridCls}">${innerHtml}</div>`;
    };

    const mythsHtml = (mf === "all" || mf === "reader") ? `
      ${mf === "all" ? `<div class="section-title" style="margin-top:4px;"><h2>${t().readerOnly}</h2><span class="pill">${mythBooks.length}</span></div>` : ""}
      ${wrapList(mythBooks.map(renderBookCard).join(""), "book-shelf-grid", "carMyths")}
    ` : "";

    const renderCultureBookCard = (c) => {
      const pal = coverPalettes[bookColorIdx++ % coverPalettes.length];
      const cArt = CULTURE_ART[c.id] || "";
      const titleKo = c.titleKo || (c.title && c.title.ko) || L(c.title);
      const subText = state.lang === "ko" ? L(c.summary) : L(c.title);
      return `
        <div class="book-cover-card ${pal}" data-open-cul="${c.id}">
          <div class="book-spine"></div>
          <div class="book-cover-body">
            ${cArt ? `<div class="book-cover-art"><img src="${cArt}" alt="${esc(titleKo)}" loading="lazy" /></div>` : `<div class="book-cover-art book-art-placeholder"><span>${esc(titleKo.slice(0, 2))}</span></div>`}
            <div class="book-cover-inner">
              <div class="stage-card-head" style="margin-bottom:4px;">
                <span class="book-ribbon">${esc(locLevel(c.level))}</span>
                <span class="book-lvl">${esc(L(c.tag))}</span>
              </div>
              <h3 class="book-cover-title">${esc(titleKo)}</h3>
              <p class="book-cover-sub">${esc(subText)}</p>
            </div>
          </div>
        </div>
      `;
    };

    const cultureUnifiedCards = [
      ...cultureBooks.map(renderBookCard),
      ...cultureGuides.map(renderCultureBookCard)
    ].join("");

    const cultureHtml = (mf === "all" || mf === "culture") ? `
      ${mf === "all" ? `<div class="section-title" style="margin-top:22px;"><h2>${t().cultureTitle}</h2><span class="pill green">${cultureBooks.length + cultureGuides.length}</span></div>` : ""}
      ${wrapList(cultureUnifiedCards, "book-shelf-grid", "carCulture")}
    ` : "";

    root.innerHTML = `
      ${renderLastReadCard("mediaLastReadBtn", true)}
      <div class="media-toolbar">
        <div class="tabs">
          <button class="tab-btn ${mf === "all" ? "active" : ""}" data-mf="all">${t().allMedia}</button>
          <button class="tab-btn ${mf === "reader" ? "active" : ""}" data-mf="reader">${t().readerOnly}</button>
          <button class="tab-btn ${mf === "culture" ? "active" : ""}" data-mf="culture">${t().cultureTitle}</button>
        </div>
        <div class="media-view-toggle">
          <button type="button" class="media-view-btn ${vm === "grid" ? "active" : ""}" data-mview="grid">${esc(vmLbl.grid)}</button>
          <button type="button" class="media-view-btn ${vm === "carousel" ? "active" : ""}" data-mview="carousel">${esc(vmLbl.carousel)}</button>
        </div>
      </div>
      ${mythsHtml}
      ${cultureHtml}
    `;
    bindLastReadCard("mediaLastReadBtn");
    root.querySelectorAll("[data-mf]").forEach(btn => {
      btn.onclick = () => { state.mediaFilter = btn.dataset.mf; renderMediaList(root); };
    });
    root.querySelectorAll("[data-mview]").forEach(btn => {
      btn.onclick = () => { state.mediaViewMode = btn.dataset.mview; renderMediaList(root); };
    });
    root.querySelectorAll("[data-car-prev]").forEach(btn => {
      btn.onclick = () => { const tr = document.getElementById(btn.dataset.carPrev); if (tr) tr.scrollBy({ left: -260, behavior: "smooth" }); };
    });
    root.querySelectorAll("[data-car-next]").forEach(btn => {
      btn.onclick = () => { const tr = document.getElementById(btn.dataset.carNext); if (tr) tr.scrollBy({ left: 260, behavior: "smooth" }); };
    });
    root.querySelectorAll("[data-open-media]").forEach(el => {
      el.onclick = () => {
        state.mediaPage = 0;
        state.mediaQuizAns = {};
        state.mediaTextPeek = false;
        state.subView = { type: "mediaItem", id: el.dataset.openMedia };
        render();
      };
    });
    root.querySelectorAll("[data-open-cul]").forEach(el => {
      el.onclick = () => {
        state.culQuizMode = false;
        state.culQuizAns = {};
        state.culTextPeek = false;
        state.subView = { type: "cultureItem", id: el.dataset.openCul };
        render();
      };
    });
  }

  function renderMediaPlayer(root, mediaId) {
    const item = window.GAGA_MEDIA.find(m => m.id === mediaId);
    if (!item) return;

    const isBook = item.type === "reader";
    // Build pages: podcasts use item.pages; books auto-chunk into 3-4 sentences per cozy book page
    let pages = null;
    if (Array.isArray(item.pages) && item.pages.length > 0) {
      pages = item.pages;
    } else if (isBook && Array.isArray(item.lines) && item.lines.length > 0) {
      const perPage = item.lines.length <= 8 ? item.lines.length : 6;
      pages = [];
      for (let i = 0; i < item.lines.length; i += perPage) {
        pages.push({ lines: item.lines.slice(i, i + perPage) });
      }
    }

    const hasPages = Boolean(pages && pages.length > 0);
    const totalPages = hasPages ? pages.length : 1;
    const qList = Array.isArray(item.quiz) ? item.quiz : (item.quiz ? [{ q: item.quiz.question, opts: item.quiz.options, ans: item.quiz.answer }] : []);
    const hasQuiz = qList.length > 0;
    const maxPageIdx = hasPages ? (hasQuiz ? totalPages : totalPages - 1) : 0;
    const curPage = hasPages ? Math.max(0, Math.min(state.mediaPage || 0, maxPageIdx)) : 0;
    if (isBook) {
      state.lastRead = {
        kind: "book",
        id: item.id,
        titleKo: item.titleKo,
        level: item.level || "",
        art: BOOK_COVERS[item.id] || "",
        pageIdx: Math.min(curPage, Math.max(0, totalPages - 1))
      };
      saveStore();
    }
    const isQuizPage = hasPages && hasQuiz && curPage === totalPages;
    const pageObj = (hasPages && !isQuizPage) ? pages[curPage] : null;
    const activeLines = pageObj ? pageObj.lines : (item.lines || []);
    const pagePlayItem = { id: hasPages ? `${item.id}_p${curPage}` : item.id, lines: activeLines };

    const qCopy = {
      ru: {
        startQuiz: "Пройти тест →",
        peekOpen: "Скрыть текст истории ▲",
        peekClosed: "Подсмотреть текст истории ▼",
        doneTitle: "История прочитана!",
        score: "Результат",
        retry: "Пройти заново",
        reread: "Читать сначала",
        toList: "К списку книг",
        nextBook: "Следующая книга →"
      },
      uk: {
        startQuiz: "Пройти тест →",
        peekOpen: "Сховати текст історії ▲",
        peekClosed: "Переглянути текст історії ▼",
        doneTitle: "Історію прочитано!",
        score: "Результат",
        retry: "Пройти знову",
        reread: "Читати спочатку",
        toList: "До списку книг",
        nextBook: "Наступна книга →"
      },
      en: {
        startQuiz: "Take Quiz →",
        peekOpen: "Hide Story Text ▲",
        peekClosed: "Peek at Story Text ▼",
        doneTitle: "Story Complete!",
        score: "Score",
        retry: "Try Quiz Again",
        reread: "Read From Start",
        toList: "Back to Bookshelf",
        nextBook: "Next Story →"
      },
      ko: {
        startQuiz: "내용 이해 퀴즈 풀기 →",
        peekOpen: "본문 접기 ▲",
        peekClosed: "본문 다시 보기 ▼",
        doneTitle: "읽기 & 퀴즈 완료!",
        score: "정답",
        retry: "다시 풀기",
        reread: "처음부터 다시 읽기",
        toList: "목록으로 가기",
        nextBook: "다음 이야기 읽기 →"
      }
    }[state.lang] || { startQuiz: "Quiz →", peekOpen: "Hide ▲", peekClosed: "Peek ▼", doneTitle: "Complete!", score: "Score", retry: "Retry", reread: "Read Again", toList: "List", nextBook: "Next →" };

    const pagerHtml = hasPages ? `
      <div class="podcast-pager">
        <button class="mini-btn" data-mpage="${curPage - 1}" ${curPage === 0 ? "disabled" : ""}>${esc(locPrev())}</button>
        <div class="pager-dots">
          ${pages.map((_, pi) => `<button class="pager-dot ${pi === curPage ? "active" : ""}" data-mpage="${pi}">${pi + 1}</button>`).join("")}
          ${hasQuiz ? `<button class="pager-dot pager-dot-quiz ${isQuizPage ? "active" : ""}" data-mpage="${totalPages}">Q</button>` : ""}
        </div>
        ${(!isQuizPage && hasQuiz && curPage === totalPages - 1)
          ? `<button class="btn primary" data-mpage="${totalPages}" style="padding:7px 13px;font-size:12.5px;">${esc(qCopy.startQuiz)}</button>`
          : `<button class="mini-btn" data-mpage="${curPage + 1}" ${curPage >= maxPageIdx ? "disabled" : ""}>${t().next}</button>`}
      </div>
    ` : "";

    let bodyHtml = "";
    if (isQuizPage) {
      const ansMap = state.mediaQuizAns || {};
      const answeredCnt = qList.filter((_, qi) => ansMap[qi] !== undefined).length;
      const correctCnt = qList.filter((qItem, qi) => ansMap[qi] === qItem.ans).length;
      const allDone = answeredCnt === qList.length;

      const sameGroupBooks = (window.GAGA_MEDIA || []).filter(m =>
        m.type === "reader" && (CULTURE_BOOK_IDS.has(m.id) === CULTURE_BOOK_IDS.has(item.id))
      );
      const curIdx = sameGroupBooks.findIndex(m => m.id === item.id);
      const nextBook = (curIdx >= 0 && curIdx < sameGroupBooks.length - 1) ? sameGroupBooks[curIdx + 1] : null;

      bodyHtml = `
        <div class="card media-quiz-page">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <h3 style="margin:0;font-family:var(--font-ko);font-size:17px;">${t().quizTitle}</h3>
            <span class="pill">${answeredCnt} / ${qList.length}</span>
          </div>

          <button class="wk-detail-toggle" id="mediaPeekToggleBtn" style="margin-bottom:12px;">
            ${esc(state.mediaTextPeek ? qCopy.peekOpen : qCopy.peekClosed)}
          </button>
          ${state.mediaTextPeek ? `
            <div class="media-peek-drawer">
              ${pages.map((pg, pi) => `
                <div class="media-peek-page">
                  <div class="media-peek-head">${esc(pg.heading ? L(pg.heading) : `p. ${pi + 1}`)}</div>
                  <div class="media-peek-ko">
                    ${(pg.lines || []).map(ln => ln.ko.split(/(\s+)/).map(part => !part.trim() ? part : `<span class="tok" data-tok="${esc(part)}">${esc(part)}</span>`).join("")).join(" ")}
                  </div>
                </div>
              `).join("")}
            </div>
          ` : ""}

          ${qList.map((qItem, qi) => {
            const picked = ansMap[qi];
            const isAns = picked !== undefined;
            return `
              <div class="quiz-box" style="margin-top:10px;">
                <div style="font-size:14.5px;font-weight:800;margin-bottom:8px;">Q${qi + 1}. ${esc(L(qItem.q))}</div>
                ${qItem.opts.map((opt, oi) => {
                  let cls = "";
                  if (isAns) {
                    if (oi === qItem.ans) cls = "ok";
                    else if (oi === picked) cls = "bad";
                  }
                  return `<button class="quiz-opt ${cls}" data-mq="${qi}" data-mo="${oi}" ${isAns ? "disabled" : ""}>${esc(opt)}</button>`;
                }).join("")}
              </div>
            `;
          }).join("")}

          ${allDone ? `
            <div class="media-quiz-done">
              <div class="media-quiz-done-title">${esc(qCopy.doneTitle)}</div>
              <div class="media-quiz-done-score">${esc(qCopy.score)}: <strong>${correctCnt} / ${qList.length}</strong></div>
              <div class="media-quiz-done-actions">
                <button class="btn" id="mediaRetryQuizBtn">${esc(qCopy.retry)}</button>
                <button class="btn" id="mediaRereadBtn">${esc(qCopy.reread)}</button>
                <button class="btn" id="mediaBackListBtn">${esc(qCopy.toList)}</button>
                ${nextBook ? `<button class="btn primary" id="mediaNextStoryBtn" data-next-id="${esc(nextBook.id)}">${esc(qCopy.nextBook)}</button>` : ""}
              </div>
            </div>
          ` : ""}
        </div>
        ${pagerHtml}
      `;
    } else if (isBook && hasPages) {
      const pageText = activeLines.map(ln => ln.ko).join(" ");
      const pageNotes = Object.entries(item.glossary || {})
        .filter(([k]) => pageText.includes(k))
        .slice(0, 6);
      const bookArt = getBookPageArt(item.id, curPage);
      const pageHeading = pageObj.heading ? L(pageObj.heading) : item.titleKo;
      const useSplit = state.lang !== "ko" && state.readerSplit;
      const trLangName = { ru: "Русский", uk: "Українська", en: "English" }[state.lang] || "";
      const koFlowHtml = activeLines.map((ln, idx) => {
        const tokens = ln.ko.split(/(\s+)/).map(part => {
          if (!part.trim()) return part;
          return `<span class="tok" data-tok="${esc(part)}">${esc(part)}</span>`;
        }).join("");
        return `<span class="p-sent ${state.activeLineIdx === idx ? "active-line" : ""}" data-line-idx="${idx}" data-jump-line="${idx}">${tokens}</span> `;
      }).join("");
      const trFlowHtml = activeLines.map((ln, idx) =>
        `<span class="p-sent bee-tr-sent ${state.activeLineIdx === idx ? "active-line" : ""}" data-line-idx="${idx}" data-jump-line="${idx}">${esc(L(ln))}</span> `
      ).join("");

      bodyHtml = `
        <article class="book-single-sheet" key="${curPage}">
          <div class="book-running-head">
            <span>${esc(pageHeading)}</span>
            <span>p. ${curPage + 1} / ${totalPages}</span>
          </div>
          ${bookArt ? `<div class="book-page-art"><img src="${bookArt}" alt="${esc(item.titleKo)}" /></div>` : ""}
          ${useSplit ? `
            <div class="bee-split-shell" id="syncLines">
              <div class="bee-pane bee-pane-ko">
                <div class="bee-pane-head"><span class="bee-lang-dot"></span>한국어</div>
                <div class="book-flow-ko">${koFlowHtml}</div>
              </div>
              <div class="bee-pane bee-pane-tr">
                <div class="bee-pane-head"><span class="bee-lang-dot tr"></span>${esc(trLangName)}</div>
                <div class="book-flow-tr">${trFlowHtml}</div>
              </div>
            </div>
          ` : `
            <div class="book-flow-ko" id="syncLines">${koFlowHtml}</div>
          `}
          ${pageNotes.length ? `
            <div class="book-footnotes">
              <div class="book-footnotes-title">${t().keywords}</div>
              <div class="book-fn-chips">
                ${pageNotes.map(([, g]) => `<span class="book-fn-chip"><strong>${esc(g.base)}</strong> ${esc(L(g))}</span>`).join("")}
              </div>
            </div>
          ` : ""}
          <div class="book-page-num">— ${curPage + 1} / ${totalPages} —</div>
        </article>
        ${pagerHtml}
      `;
    } else if (hasPages) {
      bodyHtml = `
        <article class="podcast-article">
          <div class="podcast-article-head">
            <span class="pill">${curPage + 1} / ${totalPages}</span>
            <h3 class="podcast-article-title">${esc(L(pageObj.heading))}</h3>
          </div>
          <div class="podcast-flow-ko" id="syncLines">
            ${activeLines.map((ln, idx) => {
              const tokens = ln.ko.split(/(\s+)/).map(part => {
                if (!part.trim()) return part;
                return `<span class="tok" data-tok="${esc(part)}">${esc(part)}</span>`;
              }).join("");
              return `<span class="p-sent ${state.activeLineIdx === idx ? "active-line" : ""}" data-line-idx="${idx}" data-jump-line="${idx}">${tokens}</span> `;
            }).join("")}
          </div>
          ${state.lang !== "ko" ? `
            <div class="podcast-flow-tr ${state.showTrans ? "" : "masked"}">
              ${activeLines.map(ln => esc(L(ln))).join(" ")}
            </div>
          ` : ""}
        </article>
        ${pagerHtml}
      `;
    }

    const beeUi = {
      ru: { loop: "↻ Повтор фразы", split: "Параллельно", koOnly: "Только KO" },
      uk: { loop: "↻ Повтор фрази", split: "Паралельно", koOnly: "Лише KO" },
      en: { loop: "↻ Loop Line", split: "Split-View", koOnly: "KO Only" },
      ko: { loop: "↻ 1문장 반복", split: "병렬 대조", koOnly: "원문만" }
    }[state.lang] || { loop: "↻ Loop", split: "Split-View", koOnly: "KO Only" };

    root.innerHTML = `
      <div class="section-title">
        <h2>${esc(item.titleKo)}</h2>
        <span class="pill">${esc(locLevel(item.level))} · ${esc(item.duration)}</span>
      </div>
      ${!isQuizPage ? `<p style="font-size:12.5px;color:var(--text-muted);margin-bottom:12px;"> ${t().clickHint}</p>` : ""}

      ${!isQuizPage ? `
        <div class="player-bar ${isBook ? "player-bar-book" : ""}">
          <div class="player-controls">
            <button class="play-main-btn" id="syncPlayBtn">${state.playingMediaId === pagePlayItem.id ? t().stop : t().playAll}</button>
            <button type="button" class="mini-btn ${state.shadowLoop ? "active" : ""}" id="shadowLoopBtn">${esc(beeUi.loop)}</button>
          </div>
          ${state.lang !== "ko" ? `
            <div class="bee-mode-seg" role="group">
              <button type="button" class="bee-mode-btn ${!state.readerSplit ? "active" : ""}" data-beesplit="0">${esc(beeUi.koOnly)}</button>
              <button type="button" class="bee-mode-btn ${state.readerSplit ? "active" : ""}" data-beesplit="1">${esc(beeUi.split)}</button>
            </div>
          ` : ""}
        </div>
      ` : ""}

      ${bodyHtml}
    `;

    const syncBtn = document.getElementById("syncPlayBtn");
    if (syncBtn) syncBtn.onclick = () => {
      if (state.playingMediaId === pagePlayItem.id) { stopAudio(); updateSyncHighlights(); }
      else playSyncFrom(pagePlayItem, 0);
    };
    const loopBtn = document.getElementById("shadowLoopBtn");
    if (loopBtn) loopBtn.onclick = () => {
      state.shadowLoop = !state.shadowLoop;
      loopBtn.classList.toggle("active", state.shadowLoop);
    };
    root.querySelectorAll("[data-beesplit]").forEach(btn => {
      btn.onclick = () => {
        state.readerSplit = btn.dataset.beesplit === "1";
        saveStore();
        renderMediaPlayer(root, mediaId);
      };
    });
    const peekBtn = document.getElementById("mediaPeekToggleBtn");
    if (peekBtn) peekBtn.onclick = () => {
      state.mediaTextPeek = !state.mediaTextPeek;
      renderMediaPlayer(root, mediaId);
    };
    const scrollLbTop = () => {
      const lbBody = document.getElementById("readingLightboxBody");
      if (lbBody && lbBody.contains(root)) lbBody.scrollTo({ top: 0, behavior: "smooth" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    };
    root.querySelectorAll(".book-page-art img").forEach(img => {
      img.onclick = (e) => {
        e.stopPropagation();
        openImgLightbox(img.src, `${item.titleKo} · p.${curPage + 1}`);
      };
    });
    root.querySelectorAll("[data-mpage]").forEach(btn => {
      btn.onclick = () => {
        const nextP = Number(btn.dataset.mpage);
        if (nextP < 0 || nextP > maxPageIdx) return;
        stopAudio();
        state.mediaPage = nextP;
        renderMediaPlayer(root, mediaId);
        scrollLbTop();
      };
    });
    root.querySelectorAll("[data-jump-line]").forEach(btn => {
      btn.onclick = (e) => {
        if (e.target.closest(".tok") && btn.classList.contains("p-sent")) return;
        e.stopPropagation();
        playSyncFrom(pagePlayItem, Number(btn.dataset.jumpLine));
      };
    });
    root.querySelectorAll(".tok").forEach(tokEl => {
      tokEl.onclick = (e) => {
        e.stopPropagation();
        showWordPopover(tokEl, tokEl.dataset.tok, item, e.clientX, e.clientY);
      };
    });
    root.querySelectorAll("[data-mq]").forEach(btn => {
      btn.onclick = () => {
        const qi = Number(btn.dataset.mq);
        const oi = Number(btn.dataset.mo);
        if (!state.mediaQuizAns) state.mediaQuizAns = {};
        if (state.mediaQuizAns[qi] !== undefined) return;
        state.mediaQuizAns[qi] = oi;
        const ok = qList[qi] && oi === qList[qi].ans;
        if (ok) showToast(t().correctMsg);
        else if (qList[qi]) {
          recordMistake({
            id: `bk_${item.id}_${qi}`,
            source: item.titleKo,
            prompt: qList[qi].q,
            opts: qList[qi].opts.map(o => typeof o === "string" ? o : L(o)),
            ans: qList[qi].ans
          });
        }
        const nowDone = qList.every((_, i) => state.mediaQuizAns[i] !== undefined);
        renderMediaPlayer(root, mediaId);
        if (nowDone) {
          const okCnt = qList.filter((qq, i) => state.mediaQuizAns[i] === qq.ans).length;
          showCompleteModal({
            unitTitle: item.titleKo,
            scoreText: `${okCnt} / ${qList.length}`,
            onList: () => { stopAudio(); state.subView = null; render(); window.scrollTo({ top: 0, behavior: "smooth" }); },
            onReview: () => { state.mediaQuizAns = {}; renderMediaPlayer(root, mediaId); }
          });
        }
      };
    });
    const retryQBtn = document.getElementById("mediaRetryQuizBtn");
    if (retryQBtn) retryQBtn.onclick = () => {
      state.mediaQuizAns = {};
      renderMediaPlayer(root, mediaId);
    };
    const rereadBtn = document.getElementById("mediaRereadBtn");
    if (rereadBtn) rereadBtn.onclick = () => {
      state.mediaPage = 0;
      state.mediaTextPeek = false;
      renderMediaPlayer(root, mediaId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    const backListBtn = document.getElementById("mediaBackListBtn");
    if (backListBtn) backListBtn.onclick = () => {
      stopAudio();
      state.subView = null;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    const nextStoryBtn = document.getElementById("mediaNextStoryBtn");
    if (nextStoryBtn) nextStoryBtn.onclick = () => {
      stopAudio();
      state.mediaPage = 0;
      state.mediaQuizAns = {};
      state.mediaTextPeek = false;
      state.subView = { type: "mediaItem", id: nextStoryBtn.dataset.nextId };
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }

  function renderCulture(root) {
    if (state.subView && state.subView.type === "cultureItem") {
      const c = window.GAGA_CULTURE.find(x => x.id === state.subView.id);
      if (!c) return;
      state.lastRead = {
        kind: "culture",
        id: c.id,
        titleKo: c.titleKo || (c.title && c.title.ko) || L(c.title),
        level: c.level || "",
        art: CULTURE_ART[c.id] || ""
      };
      saveStore();
      const koParas = String((c.body && c.body.ko) || "").split(/\n\n+/).filter(Boolean);
      const trParas = String(L(c.body) || "").split(/\n\n+/).filter(Boolean);
      const qList = Array.isArray(c.quizzes) && c.quizzes.length ? c.quizzes : (c.quiz ? [c.quiz] : []);
      const cp = {
        ru: { backList: "← К списку", startQuiz: "Пройти тест (3) →", backRead: "← Вернуться к тексту", peekOpen: "Скрыть текст ▲", peekClosed: "Подсмотреть текст ▼", retry: "Пройти заново" },
        uk: { backList: "← До списку", startQuiz: "Пройти тест (3) →", backRead: "← Повернутися до тексту", peekOpen: "Сховати текст ▲", peekClosed: "Переглянути текст ▼", retry: "Пройти знову" },
        en: { backList: "← Back to List", startQuiz: "Take Quiz (3) →", backRead: "← Back to Reading", peekOpen: "Hide Text ▲", peekClosed: "Peek at Text ▼", retry: "Try Again" },
        ko: { backList: "← 목록으로 돌아가기", startQuiz: "퀴즈 풀기 (3문항) →", backRead: "← 본문으로 돌아가기", peekOpen: "본문 접기 ▲", peekClosed: "본문 다시 보기 ▼", retry: "다시 풀기" }
      }[state.lang] || { backList: "← 목록으로", startQuiz: "퀴즈 풀기 →", backRead: "← 본문", peekOpen: "접기 ▲", peekClosed: "본문 보기 ▼", retry: "다시 풀기" };

      const scrollLbTop = () => {
        const lbBody = document.getElementById("readingLightboxBody");
        if (lbBody && lbBody.contains(root)) lbBody.scrollTo({ top: 0, behavior: "smooth" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      };

      if (state.culQuizMode) {
        const ansMap = state.culQuizAns || {};
        const answeredCnt = qList.filter((_, qi) => ansMap[qi] !== undefined).length;
        const correctCnt = qList.filter((qItem, qi) => ansMap[qi] === qItem.answer).length;
        const allDone = answeredCnt === qList.length;

        root.innerHTML = `
          <div class="section-title" style="margin-top:0;">
            <h2>${esc(c.titleKo || L(c.title))}</h2>
            <span class="pill">${answeredCnt} / ${qList.length}</span>
          </div>

          <button type="button" class="wk-detail-toggle" id="culPeekBtn" style="margin-bottom:12px;">
            ${esc(state.culTextPeek ? cp.peekOpen : cp.peekClosed)}
          </button>
          ${state.culTextPeek ? `
            <div class="media-peek-drawer">
              ${koParas.map(p => `<div class="media-peek-ko" style="margin-bottom:8px;">${p.split(/(\s+)/).map(part => !part.trim() ? part : `<span class="tok" data-tok="${esc(part)}">${esc(part)}</span>`).join("")}</div>`).join("")}
            </div>
          ` : ""}

          ${qList.map((qItem, qi) => {
            const picked = ansMap[qi];
            const isAns = picked !== undefined;
            return `
              <div class="quiz-box" style="margin-top:10px;">
                <div style="font-size:14.5px;font-weight:800;margin-bottom:8px;">Q${qi + 1}. ${esc(L(qItem.q))}</div>
                ${(qItem.options || []).map((o, oi) => {
                  let cls = "";
                  if (isAns) {
                    if (oi === qItem.answer) cls = "ok";
                    else if (oi === picked) cls = "bad";
                  }
                  return `<button class="quiz-opt ${cls}" data-cqi="${qi}" data-coi="${oi}" ${isAns ? "disabled" : ""}>${esc(o)}</button>`;
                }).join("")}
              </div>
            `;
          }).join("")}

          <div class="wk-step-nav" style="margin-top:16px;">
            <button type="button" class="btn" id="culBackReadBtn">${esc(cp.backRead)}</button>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${allDone ? `<button type="button" class="btn" id="culRetryBtn">${esc(cp.retry)}</button>` : ""}
              <button type="button" class="btn primary" id="culBackListBtn">${esc(cp.backList)}</button>
            </div>
          </div>
        `;

        const peekBtn = document.getElementById("culPeekBtn");
        if (peekBtn) peekBtn.onclick = () => { state.culTextPeek = !state.culTextPeek; renderCulture(root); };
        const backReadBtn = document.getElementById("culBackReadBtn");
        if (backReadBtn) backReadBtn.onclick = () => { state.culQuizMode = false; renderCulture(root); scrollLbTop(); };
        const retryBtn = document.getElementById("culRetryBtn");
        if (retryBtn) retryBtn.onclick = () => { state.culQuizAns = {}; renderCulture(root); scrollLbTop(); };
        const backListBtn = document.getElementById("culBackListBtn");
        if (backListBtn) backListBtn.onclick = () => { stopAudio(); closeReadingLightbox(); state.subView = null; render(); };
        root.querySelectorAll(".tok").forEach(tokEl => {
          tokEl.onclick = (e) => {
            e.stopPropagation();
            showWordPopover(tokEl, tokEl.dataset.tok, { id: c.id, glossary: {} }, e.clientX, e.clientY);
          };
        });
        root.querySelectorAll("[data-cqi]").forEach(btn => {
          btn.onclick = () => {
            const qi = Number(btn.dataset.cqi);
            const oi = Number(btn.dataset.coi);
            if (!state.culQuizAns) state.culQuizAns = {};
            if (state.culQuizAns[qi] !== undefined) return;
            state.culQuizAns[qi] = oi;
            const ok = qList[qi] && oi === qList[qi].answer;
            if (ok) showToast(t().correctMsg);
            else if (qList[qi]) {
              recordMistake({
                id: `cul_${c.id}_${qi}`,
                source: c.titleKo || L(c.title),
                prompt: qList[qi].question,
                opts: qList[qi].options.map(o => typeof o === "string" ? o : L(o)),
                ans: qList[qi].answer
              });
            }
            const nowDone = qList.every((_, i) => state.culQuizAns[i] !== undefined);
            renderCulture(root);
            if (nowDone) {
              const okCnt = qList.filter((qq, i) => state.culQuizAns[i] === qq.answer).length;
              showCompleteModal({
                unitTitle: c.titleKo || L(c.title),
                scoreText: `${okCnt} / ${qList.length}`,
                onList: () => { stopAudio(); closeReadingLightbox(); state.subView = null; render(); },
                onReview: () => { state.culQuizAns = {}; renderCulture(root); scrollLbTop(); }
              });
            }
          };
        });
        return;
      }

      // Lossless sentence splitting (never drops quoted sentences like '몇 살이에요?'라는...)
      const koLines = [];
      const paraLineGroups = koParas.map(para => {
        const sents = para.split(/(?<=[.!?]['"”’)]*)\s+/).map(s => s.trim()).filter(Boolean);
        return sents.map(ko => {
          const idx = koLines.length;
          koLines.push({ ko });
          return { idx, ko };
        });
      });
      const culPlayItem = { id: `cul_${c.id}`, lines: koLines };
      const beeUi = {
        ru: { loop: "↻ Повтор фразы", trOnly: "Русский", split: "Параллельно", koOnly: "한국어", begTip: "Для начального уровня рекомендуем сначала спокойно прочитать на русском, а затем при желании переключиться на «Параллельно» или «한국어»." },
        uk: { loop: "↻ Повтор фрази", trOnly: "Українська", split: "Паралельно", koOnly: "한국어", begTip: "Для початкового рівня радимо спершу спокійно прочитати українською, а потім за бажанням перемкнутися на «Паралельно» або «한국어»." },
        en: { loop: "↻ Loop Line", trOnly: "English", split: "Split-View", koOnly: "한국어", begTip: "Beginner tip: We recommend reading comfortably in English first, then trying Split-View or Korean whenever you're ready." },
        ko: { loop: "↻ 1문장 반복", trOnly: "번역", split: "병렬 대조", koOnly: "한국어", begTip: "초급 학습자는 현지어 번역으로 문화 개념을 먼저 편하게 이해하는 것을 권장해요." }
      }[state.lang] || { loop: "↻ Loop", trOnly: "Translation", split: "Split-View", koOnly: "한국어", begTip: "" };

      const isBegCulture = c.level === "초급";
      if (state.culModeForId !== c.id) {
        state.culModeForId = c.id;
        state.culViewMode = (state.lang !== "ko" && isBegCulture)
          ? "tr"
          : (state.lang !== "ko" && state.readerSplit ? "split" : "ko");
      }
      const culMode = state.lang === "ko" ? "ko" : (state.culViewMode || "ko");
      const trLangName = { ru: "Русский", uk: "Українська", en: "English" }[state.lang] || "";
      let trFlatIdx = 0;
      const trParaGroups = trParas.map(para => {
        const sents = para.split(/(?<=[.!?]['"”’)]*)\s+/).map(s => s.trim()).filter(Boolean);
        return sents.map(tr => ({ idx: trFlatIdx++, tr }));
      });
      const culKoHtml = paraLineGroups.map(grp => `
        <p class="cul-body-p">
          ${grp.map(({ idx, ko }) => {
            const tokens = ko.split(/(\s+)/).map(part => !part.trim() ? part : `<span class="tok" data-tok="${esc(part)}">${esc(part)}</span>`).join("");
            return `<span class="p-sent ${state.activeLineIdx === idx ? "active-line" : ""}" data-line-idx="${idx}" data-jump-line="${idx}">${tokens}</span> `;
          }).join("")}
        </p>
      `).join("");
      const culTrHtml = trParaGroups.map(grp => `
        <p class="cul-body-p">
          ${grp.map(({ idx, tr }) => `<span class="p-sent bee-tr-sent ${state.activeLineIdx === idx ? "active-line" : ""}" data-line-idx="${idx}" data-jump-line="${Math.min(idx, Math.max(0, koLines.length - 1))}">${esc(tr)}</span> `).join("")}
        </p>
      `).join("");

      root.innerHTML = `
        <div class="section-title" style="margin-top:0;">
          <h2>${esc(state.lang !== "ko" && isBegCulture ? L(c.title) : (c.titleKo || L(c.title)))}</h2>
          <span class="pill green">${esc(L(c.tag))} · ${esc(locLevel(c.level))}</span>
        </div>
        ${isBegCulture && state.lang !== "ko" ? `<div class="cul-beg-tip">${esc(beeUi.begTip)}</div>` : `<p style="font-size:12.5px;color:var(--text-muted);margin-bottom:12px;">${t().clickHint}</p>`}

        <div class="player-bar player-bar-book">
          <div class="player-controls">
            <button class="play-main-btn" id="culSyncPlayBtn">${state.playingMediaId === culPlayItem.id ? t().stop : t().playAll}</button>
            <button type="button" class="mini-btn ${state.shadowLoop ? "active" : ""}" id="culShadowLoopBtn">${esc(beeUi.loop)}</button>
          </div>
          ${state.lang !== "ko" ? `
            <div class="bee-mode-seg" role="group">
              <button type="button" class="bee-mode-btn ${culMode === "tr" ? "active" : ""}" data-culmode="tr">${esc(beeUi.trOnly)}</button>
              <button type="button" class="bee-mode-btn ${culMode === "split" ? "active" : ""}" data-culmode="split">${esc(beeUi.split)}</button>
              <button type="button" class="bee-mode-btn ${culMode === "ko" ? "active" : ""}" data-culmode="ko">${esc(beeUi.koOnly)}</button>
            </div>
          ` : ""}
        </div>

        <article class="book-single-sheet">
          <div class="book-running-head">
            <span>${esc(L(c.title))}</span>
            <span>${esc(locLevel(c.level))}</span>
          </div>
          ${CULTURE_ART[c.id] ? `<div class="book-page-art"><img src="${CULTURE_ART[c.id]}" alt="${esc(c.titleKo || L(c.title))}" /></div>` : ""}
          ${culMode === "split" ? `
            <div class="bee-split-shell" id="syncLines">
              <div class="bee-pane bee-pane-ko">
                <div class="bee-pane-head"><span class="bee-lang-dot"></span>한국어</div>
                <div class="book-flow-ko">${culKoHtml}</div>
              </div>
              <div class="bee-pane bee-pane-tr">
                <div class="bee-pane-head"><span class="bee-lang-dot tr"></span>${esc(trLangName)}</div>
                <div class="book-flow-tr">${culTrHtml}</div>
              </div>
            </div>
          ` : culMode === "tr" ? `
            <div class="book-flow-tr cul-tr-primary" id="syncLines">${culTrHtml}</div>
          ` : `
            <div class="book-flow-ko" id="syncLines">${culKoHtml}</div>
          `}
          <div class="book-footnotes">
            <div class="book-footnotes-title">${t().keywords}</div>
            <div class="book-fn-chips">
              ${(c.keywords || []).map(k => `<button type="button" class="book-fn-chip clickable" data-cul-speak="${esc(k.word)}" style="cursor:pointer;border:1px solid var(--border);background:var(--surface);"><strong>${esc(k.word)}</strong> ${esc(L(k.meaning))} ▶</button>`).join("")}
            </div>
          </div>
        </article>

        <div class="wk-step-nav" style="margin-top:16px;">
          <button type="button" class="btn" id="culBackListBtn">${esc(cp.backList)}</button>
          <button type="button" class="btn primary" id="culStartQuizBtn">${esc(cp.startQuiz)}</button>
        </div>
      `;

      const syncBtn = document.getElementById("culSyncPlayBtn");
      if (syncBtn) syncBtn.onclick = () => {
        if (state.playingMediaId === culPlayItem.id) { stopAudio(); updateSyncHighlights(); }
        else playSyncFrom(culPlayItem, 0);
      };
      const culLoopBtn = document.getElementById("culShadowLoopBtn");
      if (culLoopBtn) culLoopBtn.onclick = () => {
        state.shadowLoop = !state.shadowLoop;
        culLoopBtn.classList.toggle("active", state.shadowLoop);
      };
      root.querySelectorAll("[data-culmode]").forEach(btn => {
        btn.onclick = () => {
          state.culViewMode = btn.dataset.culmode;
          if (state.culViewMode === "split") state.readerSplit = true;
          else if (state.culViewMode === "ko") state.readerSplit = false;
          saveStore();
          renderCulture(root);
        };
      });
      const backListBtn = document.getElementById("culBackListBtn");
      if (backListBtn) backListBtn.onclick = () => {
        stopAudio(); closeReadingLightbox(); state.subView = null; render();
      };
      const startQuizBtn = document.getElementById("culStartQuizBtn");
      if (startQuizBtn) startQuizBtn.onclick = () => {
        stopAudio();
        state.culQuizMode = true;
        state.culTextPeek = false;
        renderCulture(root);
        scrollLbTop();
      };
      root.querySelectorAll("[data-jump-line]").forEach(btn => {
        btn.onclick = (e) => {
          if (e.target.closest(".tok") && btn.classList.contains("p-sent")) return;
          e.stopPropagation();
          playSyncFrom(culPlayItem, Number(btn.dataset.jumpLine));
        };
      });
      root.querySelectorAll(".tok").forEach(tokEl => {
        tokEl.onclick = (e) => {
          e.stopPropagation();
          showWordPopover(tokEl, tokEl.dataset.tok, { id: c.id, glossary: {} }, e.clientX, e.clientY);
        };
      });
      root.querySelectorAll(".book-page-art img").forEach(img => {
        img.onclick = (e) => {
          e.stopPropagation();
          openImgLightbox(img.src, c.titleKo || L(c.title));
        };
      });
      root.querySelectorAll("[data-cul-speak]").forEach(b => { b.onclick = () => speakText(b.dataset.culSpeak); });
      return;
    }

    root.innerHTML = `
      <div class="section-title"><h2>${t().cultureTitle}</h2></div>
      <div class="grid-2">
        ${window.GAGA_CULTURE.map(c => `
          <div class="card clickable" data-open-cul="${c.id}">
            <div class="stage-card-head">
              <span class="pill green">${esc(L(c.tag))}</span>
              <span class="pill">${esc(locLevel(c.level))}</span>
            </div>
            <h3 style="font-family:var(--font-ko);margin:8px 0 4px;">${esc(L(c.title))}</h3>
            <p style="font-size:13px;color:var(--text-muted);">${esc(L(c.summary))}</p>
          </div>
        `).join("")}
      </div>
    `;
    root.querySelectorAll("[data-open-cul]").forEach(el => {
      el.onclick = () => {
        state.culQuizMode = false;
        state.culQuizAns = {};
        state.culTextPeek = false;
        state.subView = { type: "cultureItem", id: el.dataset.openCul };
        render();
      };
    });
  }

  function renderReview(root) {
    const due = getDueSrsList();
    const mistakes = state.mistakes || [];
    const rCopy = {
      ru: { srsTab: "Слова (SRS)", misTab: "Работа над ошибками", misEmpty: "Ошибок пока нет! Все неверные ответы из тестов будут собираться здесь.", misHint: "Решите верно, чтобы убрать из списка ошибок", misOk: "Исправлено! Убрано из списка ошибок", misRetry: "Попробуйте снова — верный ответ выделен зелёным", next: "Следующий →", listen: "▶ Слушать" },
      uk: { srsTab: "Слова (SRS)", misTab: "Робота над помилками", misEmpty: "Помилок поки немає! Усі невірні відповіді з тестів збиратимуться тут.", misHint: "Відповідайте правильно, щоб прибрати зі списку помилок", misOk: "Виправлено! Прибрано зі списку помилок", misRetry: "Спробуйте ще раз — правильну відповідь виділено зеленим", next: "Далі →", listen: "▶ Слухати" },
      en: { srsTab: "Word SRS", misTab: "Mistake Bank", misEmpty: "No mistakes yet! Wrong answers from quizzes will automatically appear here.", misHint: "Answer correctly to clear from your Mistake Bank", misOk: "Cleared from Mistake Bank!", misRetry: "Try again later — correct answer highlighted", next: "Next →", listen: "▶ Listen" },
      ko: { srsTab: "단어 SRS 복습", misTab: "오답 다시 풀기", misEmpty: "아직 쌓인 오답이 없어요! 퀴즈에서 틀린 문제가 여기에 자동으로 모입니다.", misHint: "정답을 맞히면 오답 노트에서 바로 지워져요", misOk: "정답! 오답 노트에서 완료 처리됐어요", misRetry: "초록색 정답을 확인하고 다음에 다시 도전해 보세요", next: "다음 오답 →", listen: "▶ 듣기" }
    }[state.lang] || { srsTab: "단어 SRS 복습", misTab: "오답 다시 풀기", misEmpty: "아직 쌓인 오답이 없어요!", misHint: "정답을 맞히면 오답 노트에서 바로 지워져요", misOk: "정답!", misRetry: "정답을 확인해 보세요", next: "다음 오답 →", listen: "▶ 듣기" };

    const activeTab = state.reviewTab === "mistakes" ? "mistakes" : "srs";
    const tabBar = `
      <div class="tabs" style="margin-bottom:14px;">
        <button class="tab-btn ${activeTab === "srs" ? "active" : ""}" data-rvtab="srs">${esc(rCopy.srsTab)} (${due.length})</button>
        <button class="tab-btn ${activeTab === "mistakes" ? "active" : ""}" data-rvtab="mistakes">${esc(rCopy.misTab)} (${mistakes.length})</button>
      </div>
    `;
    const bindTabs = () => {
      root.querySelectorAll("[data-rvtab]").forEach(b => {
        b.onclick = () => { state.reviewTab = b.dataset.rvtab; state.mistakePicked = null; renderReview(root); };
      });
    };

    if (activeTab === "mistakes") {
      if (!mistakes.length) {
        root.innerHTML = `${tabBar}
          <div class="card" style="text-align:center;padding:36px 20px;">
            <div class="g-done-emoji" style="margin-bottom:10px;"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M20 6L9 17l-5-5"/></svg></div>
            <h2 style="font-family:var(--font-ko);margin-bottom:6px;">${esc(rCopy.misTab)}</h2>
            <p style="font-size:13.5px;color:var(--text-muted);">${esc(rCopy.misEmpty)}</p>
          </div>
        `;
        bindTabs();
        return;
      }
      const curM = mistakes[0];
      const promptTxt = typeof curM.prompt === "string" ? curM.prompt : L(curM.prompt);
      const picked = state.mistakePicked;
      const answered = picked !== null && picked !== undefined;
      root.innerHTML = `${tabBar}
        <div class="section-title" style="margin-top:4px;">
          <h2>${esc(rCopy.misTab)}</h2>
          <span class="pill warn">${mistakes.length}</span>
        </div>
        <div class="card">
          <div class="stage-card-head" style="margin-bottom:10px;">
            <span class="pill gray">${esc(curM.source || "Quiz")}</span>
            ${curM.speak ? `<button type="button" class="mini-btn" id="misSpeakBtn">${esc(rCopy.listen)}</button>` : ""}
          </div>
          <div style="font-size:16px;font-weight:800;margin-bottom:6px;font-family:var(--font-ko);line-height:1.5;">${esc(promptTxt)}</div>
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:14px;">${esc(rCopy.misHint)}</div>
          <div class="g-opt-grid">
            ${curM.opts.map((opt, oi) => {
              let cls = "quiz-opt g-opt-btn";
              if (answered) {
                if (oi === curM.ans) cls += " ok";
                else if (oi === picked) cls += " bad";
              }
              return `<button type="button" class="${cls}" data-misopt="${oi}" ${answered ? "disabled" : ""}>${esc(opt)}</button>`;
            }).join("")}
          </div>
          ${answered ? `
            <div style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <span style="font-size:13px;font-weight:700;color:${picked === curM.ans ? "var(--success)" : "var(--danger)"};">${esc(picked === curM.ans ? rCopy.misOk : rCopy.misRetry)}</span>
              <button type="button" class="btn primary" id="misNextBtn">${esc(rCopy.next)}</button>
            </div>
          ` : ""}
        </div>
      `;
      bindTabs();
      const spk = document.getElementById("misSpeakBtn");
      if (spk && curM.speak) spk.onclick = () => speakText(curM.speak);
      root.querySelectorAll("[data-misopt]").forEach(btn => {
        btn.onclick = () => {
          const oi = Number(btn.dataset.misopt);
          state.mistakePicked = oi;
          if (oi === curM.ans) {
            state.todayCount++;
            showToast(rCopy.misOk);
          }
          renderReview(root);
        };
      });
      const nxt = document.getElementById("misNextBtn");
      if (nxt) {
        nxt.onclick = () => {
          if (state.mistakePicked === curM.ans) {
            state.mistakes.shift();
          } else {
            const moved = state.mistakes.shift();
            if (moved) state.mistakes.push(moved);
          }
          state.mistakePicked = null;
          saveStore();
          updateHeaderAndNav();
          renderReview(root);
        };
      }
      return;
    }

    if (!due.length) {
      root.innerHTML = `${tabBar}
        <div class="card" style="text-align:center;padding:36px 20px;">
          <div class="g-done-emoji" style="margin-bottom:10px;"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 3l2.4 5.2L20 9l-4 3.8 1 5.7-5-2.8-5 2.8 1-5.7L4 9l5.6-.8z"/></svg></div>
          <h2 style="font-family:var(--font-ko);margin-bottom:6px;">${t().srsTitle}</h2>
          <p style="font-size:13.5px;color:var(--text-muted);">${t().srsEmpty}</p>
        </div>
      `;
      bindTabs();
      return;
    }
    const cur = due[0];
    const srsDueLbl = { ru: `${due.length} к повтору`, uk: `${due.length} до повтору`, en: `${due.length} due`, ko: `${due.length}개 대기` }[state.lang] || `${due.length}`;
    const srsTime = {
      ru: ["1 мин", "1 дн", "3 дн"],
      uk: ["1 хв", "1 дн", "3 дн"],
      en: ["1m", "1d", "3d"],
      ko: ["1분", "1일", "3일"]
    }[state.lang] || ["1m", "1d", "3d"];
    root.innerHTML = `${tabBar}
      <div class="section-title" style="margin-top:4px;">
        <h2>${t().srsTitle}</h2>
        <span class="pill">${esc(srsDueLbl)}</span>
      </div>
      <div class="fc-card" id="srsCard">
        <div class="fc-word">${esc(cur.word)}</div>
        ${state.fcFlipped
          ? `<div style="font-size:18px;font-weight:700;color:var(--primary);">${esc(L(cur))}</div>
             ${cur.ex ? `<div style="font-size:13px;color:var(--text-muted);">${esc(cur.ex)}</div>` : ""}`
          : `<div style="font-size:12.5px;color:var(--text-light);">${t().flipHint}</div>`
        }
      </div>
      <div class="srs-btns">
        <button class="srs-btn again" data-srs-grade="again">${t().again} (${srsTime[0]})</button>
        <button class="srs-btn good" data-srs-grade="good">${t().good} (${srsTime[1]})</button>
        <button class="srs-btn easy" data-srs-grade="easy">${t().easy} (${srsTime[2]})</button>
      </div>
    `;
    bindTabs();
    document.getElementById("srsCard").onclick = () => { state.fcFlipped = !state.fcFlipped; speakText(cur.word); renderReview(root); };
    root.querySelectorAll("[data-srs-grade]").forEach(btn => {
      btn.onclick = () => {
        const g = btn.dataset.srsGrade;
        const addMs = g === "again" ? 60 * 1000 : g === "good" ? 24 * 3600 * 1000 : 72 * 3600 * 1000;
        state.srs[cur.word].due = Date.now() + addMs;
        state.srs[cur.word].box = g === "again" ? 1 : (state.srs[cur.word].box || 1) + 1;
        state.todayCount++;
        state.fcFlipped = false;
        saveStore();
        updateHeaderAndNav();
        renderReview(root);
      };
    });
  }

  // ==================== 1-MINUTE LEVEL PLACEMENT TEST ====================
  const LEVEL_TEST_Q = [
    {
      lv: 0,
      q: { ru: "Как читается слог «한»?", uk: "Як читається склад «한»?", en: "How is the syllable '한' read?", ko: "'한'의 발음으로 알맞은 것은?" },
      opts: ["[kan]", "[han]", "[man]", "[san]"],
      ans: 1,
      exp: {
        ru: "«한» состоит из ㅎ [h] + ㅏ [a] + ㄴ [n] и читается как [han].",
        uk: "«한» складається з ㅎ [h] + ㅏ [a] + ㄴ [n] і читається як [han].",
        en: "'한' combines ㅎ [h] + ㅏ [a] + ㄴ [n], so it is pronounced [han].",
        ko: "'한'은 초성 'ㅎ(h)' + 중성 'ㅏ(a)' + 받침 'ㄴ(n)'이 합쳐져 [han]으로 읽습니다."
      }
    },
    {
      lv: 1,
      q: { ru: "Выберите правильную частицу: «사과___ 먹어요» (Я ем яблоко).", uk: "Оберіть правильну частку: «사과___ 먹어요» (Я їм яблуко).", en: "Pick the right particle: '사과___ 먹어요.' (I eat an apple.)", ko: "빈칸에 알맞은 것은? '사과___ 먹어요.'" },
      opts: ["을", "이", "를", "에서"],
      ans: 2,
      exp: {
        ru: "Слово «사과» оканчивается на гласную (без патчима), поэтому для прямого дополнения ставится «를» («을» — после согласной).",
        uk: "Слово «사과» закінчується на голосну (без патчиму), тому для прямого додатка ставиться «를» («을» — після приголосної).",
        en: "'사과' ends in a vowel (no final consonant), so the object marker is '를' ('을' follows a final consonant).",
        ko: "'사과'는 받침이 없으므로 목적격 조사 '를'을 씁니다. ('을'은 받침이 있는 말 뒤에 붙습니다.)"
      }
    },
    {
      lv: 1,
      q: { ru: "Выберите правильное окончание: «저는 학생___».", uk: "Оберіть правильне закінчення: «저는 학생___».", en: "Pick the right ending: '저는 학생___'.", ko: "빈칸에 알맞은 것은? '저는 학생___.'" },
      opts: ["이에요", "예요", "에서", "부터"],
      ans: 0,
      exp: {
        ru: "В слове «학생» есть конечная согласная (ㅇ), поэтому используется «이에요» («예요» — после гласной).",
        uk: "У слові «학생» є кінцева приголосна (ㅇ), тому вживається «이에요» («예요» — після голосної).",
        en: "'학생' ends with a final consonant (ㅇ), so '이에요' is required ('예요' follows a vowel).",
        ko: "'학생'은 받침 'ㅇ'이 있으므로 '이에요'를 붙입니다. (받침이 없을 때 '예요'를 씁니다.)"
      }
    },
    {
      lv: 2,
      q: { ru: "«Завтра я встречусь с другом»: 내일 친구를 ___.", uk: "«Завтра я зустрінуся з другом»: 내일 친구를 ___.", en: "'Tomorrow I will meet a friend': 내일 친구를 ___.", ko: "'내일 친구를 ___.' 빈칸에 알맞은 것은?" },
      opts: ["만났어요", "만나고 있어요", "만나지 마세요", "만날 거예요"],
      ans: 3,
      exp: {
        ru: "Слово «내일» (завтра) указывает на будущее время, поэтому нужна форма «-(으)ㄹ 거예요» → «만날 거예요».",
        uk: "Слово «내일» (завтра) вказує на майбутній час, тому потрібна форма «-(으)ㄹ 거예요» → «만날 거예요».",
        en: "'내일' (tomorrow) marks future tense, so '-(으)ㄹ 거예요' ('만날 거예요') is correct ('만났어요' is past).",
        ko: "'내일'은 미래를 나타내므로 미래 계획 표현인 '-(으)ㄹ 거예요(만날 거예요)'가 알맞습니다."
      }
    },
    {
      lv: 2,
      q: { ru: "«Поскольку пошёл дождь, я остался дома»: 비가 ___ 집에 있었어요.", uk: "«Оскільки пішов дощ, я залишився вдома»: 비가 ___ 집에 있었어요.", en: "'Because it rained, I stayed home': 비가 ___ 집에 있었어요.", ko: "'비가 ___ 집에 있었어요.' 빈칸에 알맞은 것은?" },
      opts: ["오지만", "오려고", "와서", "오면"],
      ans: 2,
      exp: {
        ru: "Конструкция «-아서/어서» («와서») передаёт причину («потому что пошёл дождь»). «-지만» — «но», «-면» — «если».",
        uk: "Конструкція «-아서/어서» («와서») передає причину («оскільки пішов дощ»). «-지만» — «але», «-면» — «якщо».",
        en: "'-아서/어서' ('와서') expresses cause/reason ('because it rained'), while '-지만' means 'but' and '-면' means 'if'.",
        ko: "앞 절이 뒤 절의 이유('비가 오기 때문에')를 나타내므로 이유 연결어미 '-아서/어서(와서)'가 정답입니다."
      }
    },
    {
      lv: 3,
      q: { ru: "«Я живу в Корее уже 2 года»: 한국에 ___ 2년이 됐어요.", uk: "«Я живу в Кореї вже 2 роки»: 한국에 ___ 2년이 됐어요.", en: "'It has been 2 years since I came to Korea': 한국에 ___ 2년이 됐어요.", ko: "'한국에 ___ 2년이 됐어요.' 빈칸에 알맞은 것은?" },
      opts: ["오느라고", "온 지", "오더니", "올 뻔"],
      ans: 1,
      exp: {
        ru: "«-(으)ㄴ 지 + срок + 되다» («온 지 2년이 됐어요») означает «прошло столько-то времени с момента действия».",
        uk: "«-(으)ㄴ 지 + термін + 되다» («온 지 2년이 됐어요») означає «минуло стільки-то часу з моменту дії».",
        en: "'-(으)ㄴ 지 + duration + 되다' ('온 지 2년이 됐어요') expresses how much time has elapsed since an event.",
        ko: "어떤 일이 일어난 뒤 지난 시간을 말할 때는 '-(으)ㄴ 지 + 시간 + 되다(온 지)' 표현을 씁니다."
      }
    },
    {
      lv: 4,
      q: { ru: "«Из-за пробки я опоздал на встречу»: 차가 막히는 ___ 회의에 늦었어요.", uk: "«Через затор я спізнився на зустріч»: 차가 막히는 ___ 회의에 늦었어요.", en: "'Because of traffic I was late': 차가 막히는 ___ 회의에 늦었어요.", ko: "'차가 막히는 ___ 회의에 늦었어요.' 빈칸에 알맞은 것은?" },
      opts: ["덕분에", "대신에", "김에", "바람에"],
      ans: 3,
      exp: {
        ru: "«-는 바람에» выражает неожиданную причину с негативным результатом (опоздание). «덕분에» используется только для хорошего результата.",
        uk: "«-는 바람에» виражає несподівану причину з негативним наслідком (запізнення). «덕분에» вживається лише для позитивного результату.",
        en: "'-는 바람에' introduces an unexpected cause with a negative outcome, whereas '덕분에' is only for positive outcomes.",
        ko: "'-는 바람에'는 예상치 못한 원인으로 부정적 결과('늦었어요')가 생겼을 때 씁니다. ('덕분에'는 긍정적 결과에 사용)"
      }
    },
    {
      lv: 5,
      q: { ru: "«Не только удобно, но и экономично»: 편리할 ___ 비용도 적게 들어요.", uk: "«Не лише зручно, а й економно»: 편리할 ___ 비용도 적게 들어요.", en: "'Not only convenient, but also low-cost': 편리할 ___ 비용도 적게 들어요.", ko: "'편리할 ___ 비용도 적게 들어요.' 빈칸에 알맞은 것은?" },
      opts: ["뿐만 아니라", "지언정", "나위 없이", "마당에"],
      ans: 0,
      exp: {
        ru: "«-(으)ㄹ 뿐만 아니라 ...도» переводится как «не только А, но и Б», соединяя два дополняющих достоинства.",
        uk: "«-(으)ㄹ 뿐만 아니라 ...도» перекладається як «не лише А, а й Б», поєднуючи дві переваги.",
        en: "'-(으)ㄹ 뿐만 아니라 ...도' means 'not only A, but also B', adding a second matching quality.",
        ko: "'-(으)ㄹ 뿐만 아니라'는 앞 내용에 뒤 내용('비용도 적게 들어요')을 덧붙여 강조할 때 쓰는 표현입니다."
      }
    },
    {
      lv: 6,
      q: { ru: "«Без сокращения выбросов кризис не остановить»: 탄소를 줄이지 ___ 위기를 막을 수 없다.", uk: "«Без скорочення викидів кризу не зупинити»: 탄소를 줄이지 ___ 위기를 막을 수 없다.", en: "'Without cutting carbon, we cannot stop the crisis': 탄소를 줄이지 ___ 위기를 막을 수 없다.", ko: "'탄소를 줄이지 ___ 위기를 막을 수 없다.' 빈칸에 알맞은 것은?" },
      opts: ["마련이다", "다시피", "않고서는", "기 마련"],
      ans: 2,
      exp: {
        ru: "«-지 않고서는 ... (으)ㄹ 수 없다» выражает обязательное условие: «не сделав А, невозможно добиться Б».",
        uk: "«-지 않고서는 ... (으)ㄹ 수 없다» виражає обов'язкову умову: «не зробивши А, неможливо досягти Б».",
        en: "'-지 않고서는 ... 수 없다' states an indispensable condition: 'without doing A, B cannot happen'.",
        ko: "'-지 않고서는'은 뒤에 부정 표현('막을 수 없다')과 호응해 'A하지 않으면 B할 수 없다'는 필수 조건을 나타냅니다."
      }
    },
    {
      lv: 6,
      q: { ru: "Что означает идиома «역지사지»?", uk: "Що означає ідіома «역지사지»?", en: "What does the idiom '역지사지' mean?", ko: "한자성어 '역지사지'의 뜻은?" },
      opts: ["한 번에 두 가지 이익을 얻음", "상대방의 처지에서 생각해 봄", "미리 준비하면 걱정이 없음", "시작이 절반이다"],
      ans: 1,
      exp: {
        ru: "«역지사지» (易地思之) буквально значит «поменяться местами и подумать» — поставить себя на место другого человека.",
        uk: "«역지사지» (易地思之) буквально означає «помінятися місцями й подумати» — поставити себе на місце іншої людини.",
        en: "'역지사지' (易地思之) literally means 'swap places and think' — putting yourself in the other person's shoes.",
        ko: "'역지사지(易地思之)'는 처지를 바꾸어 생각한다는 뜻으로, 상대방의 입장에서 이해하고 배려함을 의미합니다."
      }
    }
  ];

  function renderLevelTest(root) {
    const total = LEVEL_TEST_Q.length;
    if (state.ltIdx >= total) {
      const sc = state.ltScore;
      const rec = sc <= 1 ? { stage: "foundation", sub: null, lbl: { ru: "Этап 0 · Хангыль и произношение", uk: "Етап 0 · Хангиль і вимова", en: "Stage 0 · Hangul & Pronunciation", ko: "기초 · 한글 & 발음" } }
        : sc <= 3 ? { stage: "beginner", sub: 1, lbl: SUB_LEVEL_META.beginner[1].label }
        : sc <= 5 ? { stage: "beginner", sub: 2, lbl: SUB_LEVEL_META.beginner[2].label }
        : sc === 6 ? { stage: "intermediate", sub: 1, lbl: SUB_LEVEL_META.intermediate[1].label }
        : sc === 7 ? { stage: "intermediate", sub: 2, lbl: SUB_LEVEL_META.intermediate[2].label }
        : sc <= 9 ? { stage: "advanced", sub: 1, lbl: SUB_LEVEL_META.advanced[1].label }
        : { stage: "advanced", sub: 2, lbl: SUB_LEVEL_META.advanced[2].label };

      const ltUi = {
        ru: { viewExp: "Смотреть разбор ответов", backRes: "← К результату", expTitle: "Разбор ответов", ok: "Верно", bad: "Ошибка", myAns: "Ваш ответ", rightAns: "Правильный ответ", why: "Почему это ответ" },
        uk: { viewExp: "Переглянути розбір відповідей", backRes: "← До результату", expTitle: "Розбір відповідей", ok: "Вірно", bad: "Помилка", myAns: "Ваша відповідь", rightAns: "Правильна відповідь", why: "Чому це відповідь" },
        en: { viewExp: "View Explanations", backRes: "← Back to Result", expTitle: "Answer Explanations", ok: "Correct", bad: "Missed", myAns: "Your answer", rightAns: "Correct answer", why: "Why" },
        ko: { viewExp: "해설 보러가기", backRes: "← 결과로 돌아가기", expTitle: "문제별 정답 해설", ok: "정답", bad: "오답", myAns: "내가 고른 답", rightAns: "정답", why: "정답 이유" }
      }[state.lang] || { viewExp: "해설 보러가기", backRes: "← 결과로 돌아가기", expTitle: "문제별 정답 해설", ok: "정답", bad: "오답", myAns: "내가 고른 답", rightAns: "정답", why: "정답 이유" };

      const openRecStage = () => {
        state.nav = "courses";
        if (rec.sub) state.subView = { type: "substage", id: rec.stage, sub: rec.sub };
        else state.subView = { type: "stage", id: rec.stage };
        render();
      };
      const resetTest = () => {
        state.ltIdx = 0; state.ltScore = 0; state.ltAnswers = []; state.ltReviewOpen = false;
        renderLevelTest(root);
      };

      if (state.ltReviewOpen) {
        root.innerHTML = `
          <div class="section-title" style="margin-top:0;">
            <h2>${esc(ltUi.expTitle)}</h2>
            <span class="pill green">${sc} / ${total}</span>
          </div>
          <div class="lt-exp-list">
            ${LEVEL_TEST_Q.map((qItem, qi) => {
              const recAns = (state.ltAnswers || [])[qi] || {};
              const isOk = Boolean(recAns.isCorrect);
              const rightTxt = qItem.opts[qItem.ans];
              const pickedTxt = recAns.pickedText || "";
              return `
                <div class="card lt-exp-card ${isOk ? "is-ok" : "is-bad"}">
                  <div class="lt-exp-head">
                    <span class="pill ${isOk ? "green" : "warn"}">Q${qi + 1} · ${esc(isOk ? ltUi.ok : ltUi.bad)}</span>
                    <span class="pill gray">Lv.${qItem.lv}</span>
                  </div>
                  <div class="lt-exp-q">${esc(L(qItem.q))}</div>
                  <div class="lt-exp-ans-row">
                    ${!isOk && pickedTxt ? `<span class="lt-ans-chip bad">${esc(ltUi.myAns)}: <strong>${esc(pickedTxt)}</strong></span>` : ""}
                    <span class="lt-ans-chip ok">${esc(ltUi.rightAns)}: <strong>${esc(rightTxt)}</strong></span>
                  </div>
                  <div class="lt-exp-box">
                    <span class="lt-exp-lbl">${esc(ltUi.why)}</span>
                    <p>${esc(L(qItem.exp))}</p>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
          <div class="wk-step-nav" style="margin-top:16px;">
            <button type="button" class="btn" id="ltBackResBtn">${esc(ltUi.backRes)}</button>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn" id="ltRetryBtn">${t().gRetry}</button>
              <button type="button" class="btn primary" id="ltStartRecBtn">${t().open}</button>
            </div>
          </div>
        `;
        document.getElementById("ltBackResBtn").onclick = () => {
          state.ltReviewOpen = false;
          renderLevelTest(root);
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
        document.getElementById("ltStartRecBtn").onclick = openRecStage;
        document.getElementById("ltRetryBtn").onclick = resetTest;
        return;
      }

      root.innerHTML = `
        <div class="card g-done-box" style="padding:32px 20px;">
          <div class="g-done-emoji"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg></div>
          <h2 style="font-family:var(--font-ko);">${t().ltTitle}</h2>
          <div class="g-done-score">${t().gScore}: <strong>${sc} / ${total}</strong></div>
          <div class="pill green" style="font-size:15px;padding:8px 16px;">${esc(L(rec.lbl))}</div>
          <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap;justify-content:center;">
            <button class="play-main-btn" id="ltStartRecBtn">${t().open}</button>
            <button class="btn" id="ltReviewBtn">${esc(ltUi.viewExp)}</button>
            <button class="mini-btn" id="ltRetryBtn">${t().gRetry}</button>
          </div>
        </div>
      `;
      document.getElementById("ltStartRecBtn").onclick = openRecStage;
      document.getElementById("ltReviewBtn").onclick = () => {
        state.ltReviewOpen = true;
        renderLevelTest(root);
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
      document.getElementById("ltRetryBtn").onclick = resetTest;
      return;
    }

    const cur = LEVEL_TEST_Q[state.ltIdx];
    const pct = Math.round((state.ltIdx / total) * 100);
    const shuffled = cur.opts.map((text, oi) => ({ text, isCorrect: oi === cur.ans }));
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    root.innerHTML = `
      <div class="section-title">
        <h2> ${t().ltTitle}</h2>
        <span class="pill">${state.ltIdx + 1} / ${total}</span>
      </div>
      <div class="goal-track" style="margin-bottom:16px;"><div class="goal-fill" style="width:${pct}%"></div></div>
      <div class="card">
        <div style="font-size:16px;font-weight:800;margin-bottom:12px;font-family:var(--font-ko);">${esc(L(cur.q))}</div>
        <div class="g-opt-grid">
          ${shuffled.map((o, oi) => `<button class="quiz-opt g-opt-btn" data-ltopt="${oi}">${esc(o.text)}</button>`).join("")}
        </div>
      </div>
    `;
    root.querySelectorAll("[data-ltopt]").forEach(btn => {
      btn.onclick = () => {
        const picked = shuffled[Number(btn.dataset.ltopt)];
        const isOk = Boolean(picked && picked.isCorrect);
        if (!Array.isArray(state.ltAnswers)) state.ltAnswers = [];
        state.ltAnswers[state.ltIdx] = {
          qIdx: state.ltIdx,
          pickedText: picked ? picked.text : "",
          correctText: cur.opts[cur.ans],
          isCorrect: isOk
        };
        if (isOk) {
          state.ltScore++;
        } else {
          recordMistake({
            id: `lt_${state.ltIdx}`,
            source: t().ltTitle,
            prompt: cur.q,
            opts: cur.opts,
            ans: cur.ans
          });
        }
        state.ltIdx++;
        renderLevelTest(root);
      };
    });
  }

  // ==================== GLOBAL SEARCH MODAL ====================
  function openSearchModal() {
    const modal = document.getElementById("searchModal");
    const input = document.getElementById("globalSearchInput");
    input.placeholder = t().searchPh;
    modal.classList.remove("hidden");
    input.focus();
    renderSearchResults(input.value);
  }

  function closeSearchModal() {
    document.getElementById("searchModal").classList.add("hidden");
  }

  function renderSearchResults(rawQuery) {
    const box = document.getElementById("globalSearchResults");
    const q = (rawQuery || "").trim().toLowerCase();
    if (!q) {
      box.innerHTML = `<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:13.5px;">${t().searchEmpty}</div>`;
      return;
    }
    const hits = [];
    for (const lesson of allCurriculumLessons()) {
      for (const g of (lesson.grammar || [])) {
        const hay = `${g.pattern} ${g.desc?.ru || ""} ${g.desc?.uk || ""} ${g.desc?.en || ""} ${g.desc?.ko || ""}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({ type: "grammar", title: g.pattern, sub: L(g.desc), lessonId: lesson.id, badge: `${lesson.level} · `, speak: g.ex });
        }
      }
      for (const w of (lesson.words || [])) {
        const hay = `${w.word} ${w.ru || ""} ${w.uk || ""} ${w.en || ""} ${w.ko || ""}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({ type: "words", title: w.word, sub: L(w), lessonId: lesson.id, badge: lesson.level, speak: w.word });
        }
      }
      if (hits.length >= 40) break;
    }
    if (!hits.length) {
      box.innerHTML = `<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:13.5px;">${t().searchNoHit}</div>`;
      return;
    }
    box.innerHTML = hits.slice(0, 30).map((h, i) => `
      <div class="search-result-row" data-sidx="${i}">
        <div>
          <div style="font-family:var(--font-ko);font-weight:800;font-size:15px;">${esc(h.title)}</div>
          <div style="font-size:12.5px;color:var(--text-muted);">${esc(h.sub)}</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <span class="pill">${esc(h.badge)}</span>
          <button class="mini-btn" data-sspeak="${esc(h.speak)}"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg></button>
        </div>
      </div>
    `).join("");
    box.querySelectorAll("[data-sspeak]").forEach(btn => {
      btn.onclick = (e) => { e.stopPropagation(); speakText(btn.dataset.sspeak); };
    });
    box.querySelectorAll("[data-sidx]").forEach(row => {
      row.onclick = () => {
        const h = hits[Number(row.dataset.sidx)];
        closeSearchModal();
        state.nav = "courses";
        state.lessonTab = h.type;
        state.subView = { type: "lesson", id: h.lessonId };
        render();
      };
    });
  }

  // ==================== PLAN A: FULL-SCREEN WELCOME START SCREEN ====================
  function renderWelcome(root) {
    const SUN_ICO = `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;
    const MOON_ICO = `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;

    root.innerHTML = `
      <section class="welcome-screen welcome-sleek">
        <div class="welcome-top">
          <div class="brand">
            <span class="brand-seal" aria-hidden="true">가</span>
            <span class="brand-wordmark">
              <span class="brand-name">Gaga</span>
              <span class="brand-sub">한국어</span>
            </span>
          </div>
          <div class="welcome-controls">
            <div class="welcome-lang-bar" role="group" aria-label="Language">
              ${["ru", "uk", "en", "ko"].map(code => `
                <button class="w-lang-btn ${state.lang === code ? "active" : ""}" data-wlang="${code}">
                  ${FLAGS[code] || ""}<span>${code.toUpperCase()}</span>
                </button>
              `).join("")}
            </div>
            <button class="icon-btn header-action-btn" id="welcomeThemeBtn" aria-label="Theme">${state.theme === "dark" ? SUN_ICO : MOON_ICO}</button>
          </div>
        </div>

        <div class="welcome-center">
          <div class="welcome-monogram-card" aria-hidden="true">
            <div class="wmc-inner">
              <span class="wmc-seal-dot"></span>
              <span class="wmc-glyph">가</span>
              <span class="wmc-phonetic">[ka]</span>
            </div>
          </div>

          <div class="welcome-brand-title">Gaga Korean</div>
          <div class="welcome-meta-strip">
            <span>${esc(t().wPill1)}</span>
            <span class="w-dot">·</span>
            <span>${esc(t().wPill2)}</span>
            <span class="w-dot">·</span>
            <span>${esc(t().wPill3)}</span>
          </div>

          <div class="welcome-actions">
            <button class="play-main-btn welcome-cta-primary" id="welcomeStartBtn">${esc(t().wStart)}</button>
            <button class="welcome-cta-secondary" id="welcomeTestBtn">${esc(t().wTest)}</button>
            ${state.lastLesson ? `
              <button class="welcome-resume-link" id="welcomeResumeBtn">
                ${esc(t().wResume)} · <strong>${esc(state.lastLesson.level)} ${esc(state.lastLesson.titleKo)}</strong> →
              </button>
            ` : ""}
          </div>
        </div>
      </section>
    `;

    root.querySelectorAll("[data-wlang]").forEach(btn => {
      btn.onclick = () => {
        state.lang = btn.dataset.wlang;
        saveStore();
        render();
      };
    });
    document.getElementById("welcomeThemeBtn").onclick = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveStore();
      render();
    };
    document.getElementById("welcomeStartBtn").onclick = () => {
      state.showWelcome = false;
      if (!state.onboarded) {
        state.obStep = 0;
        state.obWantTest = false;
        state.subView = { type: "onboarding" };
      } else {
        state.nav = "home";
        state.subView = null;
      }
      render();
    };
    document.getElementById("welcomeTestBtn").onclick = () => {
      state.showWelcome = false;
      state.ltIdx = 0; state.ltScore = 0;
      state.subView = { type: "levelTest" };
      render();
    };
    const rBtn = document.getElementById("welcomeResumeBtn");
    if (rBtn && state.lastLesson) {
      rBtn.onclick = () => {
        state.showWelcome = false;
        state.nav = "courses";
        state.lessonTab = state.lastLesson.tab || "words";
        state.subView = { type: "lesson", id: state.lastLesson.id };
        render();
      };
    }
  }

  // ==================== 3-STEP MICRO ONBOARDING ====================
  function renderOnboarding(root) {
    const obCopy = {
      ru: {
        skip: "Пропустить", next: "Далее →", start: "Начать обучение →", back: "← Назад",
        s1Title: "Выберите язык обучения", s1Sub: "Его всегда можно изменить в настройках сверху",
        s2Title: "Вы умеете читать Хангыль?", s2Sub: "Мы сразу подберём оптимальную точку старта",
        s2A: "Нет, я начинаю с нуля", s2ASub: "Этап 0 · Алфавит и произношение",
        s2B: "Да, немного читаю", s2BSub: "Пройти 1-минутный тест уровня",
        s2C: "Начать сразу с Начального 1", s2CSub: "Урок 1 · Приветствие и знакомство",
        s3Title: "Выберите цель на день", s3Sub: "Небольшие ежедневные шаги дают лучший результат",
        g5: "5 слов · Лёгкий (3 мин)", g10: "10 слов · Оптимальный (7 мин)", g20: "20 слов · Интенсив (15 мин)"
      },
      uk: {
        skip: "Пропустити", next: "Далі →", start: "Почати навчання →", back: "← Назад",
        s1Title: "Оберіть мову інтерфейсу", s1Sub: "Її завжди можна змінити в налаштуваннях зверху",
        s2Title: "Ви вмієте читати Хангиль?", s2Sub: "Ми одразу підберемо найкращий старт",
        s2A: "Ні, я починаю з нуля", s2ASub: "Етап 0 · Алфавіт і вимова",
        s2B: "Так, трохи читаю", s2BSub: "Пройти 1-хвилинний тест рівня",
        s2C: "Почати одразу з Початкового 1", s2CSub: "Урок 1 · Знайомство",
        s3Title: "Оберіть ціль на день", s3Sub: "Невеликі щоденні кроки дають найкращий результат",
        g5: "5 слів · Легкий (3 хв)", g10: "10 слів · Рекомендовано (7 хв)", g20: "20 слів · Інтенсив (15 хв)"
      },
      en: {
        skip: "Skip", next: "Next →", start: "Start Learning →", back: "← Back",
        s1Title: "Choose your interface language", s1Sub: "You can change this anytime in top settings",
        s2Title: "Can you read Hangul?", s2Sub: "We will jump you straight to the best starting point",
        s2A: "No, I'm a complete beginner", s2ASub: "Stage 0 · Hangul & Pronunciation",
        s2B: "Yes, I know some Korean", s2BSub: "Take the 1-minute Level Test",
        s2C: "Start from Beginner 1", s2CSub: "Lesson 1 · Greetings & Introductions",
        s3Title: "Set your daily goal", s3Sub: "Small daily steps build lasting fluency",
        g5: "5 words · Casual (3 min)", g10: "10 words · Recommended (7 min)", g20: "20 words · Intensive (15 min)"
      },
      ko: {
        skip: "건너뛰기", next: "다음 →", start: "학습 시작하기 →", back: "← 이전",
        s1Title: "학습 언어를 선택해 주세요", s1Sub: "상단 설정에서 언제든 바꿀 수 있어요",
        s2Title: "한글을 읽을 수 있나요?", s2Sub: "수준에 딱 맞는 시작 위치로 바로 안내해 드려요",
        s2A: "아니요, 처음 시작해요", s2ASub: "기초 0단계 · 한글과 발음부터",
        s2B: "네, 조금 읽을 수 있어요", s2BSub: "1분 레벨 테스트로 급수 찾기",
        s2C: "초급 1부터 바로 시작할게요", s2CSub: "초급 1 · 첫인사와 자기소개",
        s3Title: "하루 학습 목표를 골라 주세요", s3Sub: "부담 없는 작은 목표가 꾸준함의 비결이에요",
        g5: "5단어 · 가볍게 (3분)", g10: "10단어 · 추천 (7분)", g20: "20단어 · 집중 (15분)"
      }
    }[state.lang] || {};
    const step = state.obStep || 0;
    const pct = Math.round(((step + 1) / 3) * 100);
    let bodyHtml = "";
    if (step === 0) {
      bodyHtml = `
        <h2 class="ob-title">${esc(obCopy.s1Title)}</h2>
        <p class="ob-sub">${esc(obCopy.s1Sub)}</p>
        <div class="ob-choice-grid">
          ${[
            { code: "ru", name: "Русский" },
            { code: "uk", name: "Українська" },
            { code: "en", name: "English" },
            { code: "ko", name: "한국어" }
          ].map(x => `
            <button type="button" class="ob-choice ${state.lang === x.code ? "active" : ""}" data-oblang="${x.code}">
              ${FLAGS[x.code] || ""}<span>${esc(x.name)}</span>
            </button>
          `).join("")}
        </div>
      `;
    } else if (step === 1) {
      const pick = state.obWantTest ? "test" : state.userStartStage;
      bodyHtml = `
        <h2 class="ob-title">${esc(obCopy.s2Title)}</h2>
        <p class="ob-sub">${esc(obCopy.s2Sub)}</p>
        <div class="ob-choice-stack">
          <button type="button" class="ob-choice-row ${pick === "foundation" ? "active" : ""}" data-obpath="foundation">
            <strong>${esc(obCopy.s2A)}</strong><span>${esc(obCopy.s2ASub)}</span>
          </button>
          <button type="button" class="ob-choice-row ${pick === "test" ? "active" : ""}" data-obpath="test">
            <strong>${esc(obCopy.s2B)}</strong><span>${esc(obCopy.s2BSub)}</span>
          </button>
          <button type="button" class="ob-choice-row ${pick === "beginner" ? "active" : ""}" data-obpath="beginner">
            <strong>${esc(obCopy.s2C)}</strong><span>${esc(obCopy.s2CSub)}</span>
          </button>
        </div>
      `;
    } else {
      bodyHtml = `
        <h2 class="ob-title">${esc(obCopy.s3Title)}</h2>
        <p class="ob-sub">${esc(obCopy.s3Sub)}</p>
        <div class="ob-choice-stack">
          ${[
            { val: 5, lbl: obCopy.g5 },
            { val: 10, lbl: obCopy.g10 },
            { val: 20, lbl: obCopy.g20 }
          ].map(g => `
            <button type="button" class="ob-choice-row ${state.dailyGoal === g.val ? "active" : ""}" data-obgoal="${g.val}">
              <strong>${esc(g.lbl)}</strong>
            </button>
          `).join("")}
        </div>
      `;
    }

    root.innerHTML = `
      <div class="ob-wrap">
        <div class="ob-head">
          <span class="pill">${step + 1} / 3</span>
          <button type="button" class="mini-btn" id="obSkipBtn">${esc(obCopy.skip)}</button>
        </div>
        <div class="goal-track" style="margin-bottom:18px;"><div class="goal-fill" style="width:${pct}%"></div></div>
        <div class="card ob-card">${bodyHtml}</div>
        <div class="ob-foot">
          ${step > 0 ? `<button type="button" class="mini-btn" id="obBackBtn">${esc(obCopy.back)}</button>` : `<span></span>`}
          <button type="button" class="play-main-btn" id="obNextBtn">${esc(step < 2 ? obCopy.next : obCopy.start)}</button>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-oblang]").forEach(b => {
      b.onclick = () => { state.lang = b.dataset.oblang; saveStore(); renderOnboarding(root); };
    });
    root.querySelectorAll("[data-obpath]").forEach(b => {
      b.onclick = () => {
        const p = b.dataset.obpath;
        if (p === "test") { state.obWantTest = true; state.userStartStage = "beginner"; }
        else { state.obWantTest = false; state.userStartStage = p; }
        renderOnboarding(root);
      };
    });
    root.querySelectorAll("[data-obgoal]").forEach(b => {
      b.onclick = () => { state.dailyGoal = Number(b.dataset.obgoal); renderOnboarding(root); };
    });
    document.getElementById("obSkipBtn").onclick = () => {
      state.onboarded = true;
      saveStore();
      state.nav = "home";
      state.subView = null;
      render();
    };
    const bk = document.getElementById("obBackBtn");
    if (bk) bk.onclick = () => { state.obStep = Math.max(0, step - 1); renderOnboarding(root); };
    document.getElementById("obNextBtn").onclick = () => {
      if (step < 2) { state.obStep = step + 1; renderOnboarding(root); return; }
      state.onboarded = true;
      saveStore();
      if (state.obWantTest) {
        state.ltIdx = 0; state.ltScore = 0; state.ltAnswers = []; state.ltReviewOpen = false;
        state.subView = { type: "levelTest" };
      } else {
        state.nav = "home";
        state.subView = null;
      }
      render();
    };
  }

  function render() {
    hidePopover();
    const appEl = document.getElementById("app");
    appEl.classList.toggle("welcome-mode", Boolean(state.showWelcome));
    const root = document.getElementById("mainView");
    root.classList.remove("view-anim");
    void root.offsetWidth;
    root.classList.add("view-anim");
    if (state.showWelcome) {
      renderWelcome(root);
      return;
    }
    updateHeaderAndNav();

    if (state.subView && (state.subView.type === "mediaItem" || state.subView.type === "cultureItem")) {
      state.nav = "media";
      updateHeaderAndNav();
      renderMediaList(root);
      const lb = document.getElementById("readingLightbox");
      const lbBody = document.getElementById("readingLightboxBody");
      const lbTitle = document.getElementById("readingLbTitle");
      if (lb && lbBody) {
        lb.classList.remove("hidden");
        if (state.subView.type === "mediaItem") {
          const it = (window.GAGA_MEDIA || []).find(m => m.id === state.subView.id);
          if (lbTitle) lbTitle.textContent = it ? it.titleKo : t().navMedia;
          renderMediaPlayer(lbBody, state.subView.id);
        } else {
          const c = (window.GAGA_CULTURE || []).find(x => x.id === state.subView.id);
          if (lbTitle) lbTitle.textContent = c ? L(c.title) : t().cultureTitle;
          renderCulture(lbBody);
        }
      }
      return;
    }
    closeReadingLightbox();

    if (state.subView) {
      if (state.subView.type === "onboarding") { renderOnboarding(root); return; }
      if (state.subView.type === "levelTest") { renderLevelTest(root); return; }
      if (state.subView.type === "weakness") { renderWeaknessClinic(root); return; }
      if (state.subView.type === "weaknessUnit") { renderWeaknessUnit(root, state.subView.l1, state.subView.unitId); return; }
      if (state.subView.type === "stage") { renderStageDetail(root, state.subView.id); return; }
      if (state.subView.type === "substage") { renderSubStageDetail(root, state.subView.id, state.subView.sub); return; }
      if (state.subView.type === "hangul") { renderHangulLesson(root, state.subView.id); return; }
      if (state.subView.type === "cultureItem") {
      const c = (window.GAGA_CULTURE || []).find(x => x.id === state.subView.id);
      if (!c) return false;
      const qList = Array.isArray(c.quizzes) && c.quizzes.length ? c.quizzes : (c.quiz ? [c.quiz] : []);
      const ansCnt = qList.filter((_, i) => state.culQuizAns && state.culQuizAns[i] !== undefined).length;
      return state.culQuizMode && ansCnt > 0 && ansCnt < qList.length;
    }
    if (state.subView.type === "lesson") { renderLesson(root, state.subView.id); return; }
    }

    if (state.nav === "home") renderHome(root);
    else if (state.nav === "courses") renderCoursesOverview(root);
    else if (state.nav === "weakness") renderWeaknessClinic(root);
    else if (state.nav === "media") renderMediaList(root);
    else if (state.nav === "culture") { state.nav = "media"; state.mediaFilter = "culture"; renderMediaList(root); }
    else if (state.nav === "review") renderReview(root);
  }

  // ==================== EVENTS ====================
  document.getElementById("brandHomeBtn").onclick = () => {
    guardLeave(() => {
      stopAudio();
      if (state.nav === "home" && !state.subView) {
        state.showWelcome = true;
      } else {
        state.showWelcome = false;
        state.nav = "home";
        state.subView = null;
      }
      render();
    });
  };
  document.getElementById("backBtn").onclick = () => {
    guardLeave(() => {
      stopAudio();
      if (state.subView && state.subView.type === "lesson") {
        const found = findStageForLesson(state.subView.id);
        state.subView = { type: "substage", id: found.stageId, sub: found.sub };
      } else if (state.subView && state.subView.type === "substage") {
        state.subView = { type: "stage", id: state.subView.id };
      } else if (state.subView && state.subView.type === "hangul") {
        state.subView = { type: "stage", id: "foundation" };
      } else if (state.subView && state.subView.type === "weaknessUnit") {
        state.nav = "weakness";
        state.subView = null;
      } else {
        state.subView = null;
      }
      render();
    });
  };
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.onclick = () => {
      guardLeave(() => {
        stopAudio(); state.nav = btn.dataset.nav; state.subView = null; state.fcFlipped = false; render();
      });
    };
  });
  document.getElementById("themeBtn").onclick = (e) => { e.stopPropagation(); state.theme = state.theme === "dark" ? "light" : "dark"; applyTheme(); saveStore(); };
  document.getElementById("fontBtn").onclick = (e) => {
    e.stopPropagation();
    const scales = [1, 1.12, 1.24, 0.92];
    const curIdx = scales.findIndex(s => Math.abs(s - (state.fontScale || 1)) < 0.02);
    state.fontScale = scales[(curIdx + 1) % scales.length];
    applyTheme();
    saveStore();
  };
  const closeReadingLbAction = () => {
    guardLeave(() => {
      stopAudio();
      closeReadingLightbox();
      state.subView = null;
      render();
    });
  };
  const closeReadingLbBtn = document.getElementById("closeReadingLbBtn");
  if (closeReadingLbBtn) closeReadingLbBtn.onclick = closeReadingLbAction;
  const readingLbEl = document.getElementById("readingLightbox");
  if (readingLbEl) readingLbEl.onclick = (e) => { if (e.target === readingLbEl) closeReadingLbAction(); };
  const closeImgLbBtn = document.getElementById("closeImgLbBtn");
  if (closeImgLbBtn) closeImgLbBtn.onclick = closeImgLightbox;
  const imgLbEl = document.getElementById("imgLightbox");
  if (imgLbEl) imgLbEl.onclick = (e) => { if (e.target === imgLbEl) closeImgLightbox(); };

  document.getElementById("searchBtn").onclick = openSearchModal;
  document.getElementById("closeSearchBtn").onclick = closeSearchModal;
  document.getElementById("searchModal").onclick = (e) => { if (e.target.id === "searchModal") closeSearchModal(); };
  document.getElementById("globalSearchInput").oninput = (e) => renderSearchResults(e.target.value);
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const lm = document.getElementById("langMenu");
    if (lm && !lm.classList.contains("hidden")) { lm.classList.add("hidden"); return; }
    const imgLb = document.getElementById("imgLightbox");
    if (imgLb && !imgLb.classList.contains("hidden")) { closeImgLightbox(); return; }
    const appM = document.getElementById("appDialogModal");
    if (appM && !appM.classList.contains("hidden")) { closeAppModal(); return; }
    const readLb = document.getElementById("readingLightbox");
    if (readLb && !readLb.classList.contains("hidden")) { closeReadingLbAction(); return; }
    closeSearchModal();
  });
  document.getElementById("speedBtn").onclick = (e) => {
    e.stopPropagation();
    const rates = [0.75, 1.0, 1.25];
    state.rate = rates[(rates.indexOf(state.rate) + 1) % rates.length];
    saveStore();
    updateHeaderAndNav();
  };
  const langMenu = document.getElementById("langMenu");
  document.getElementById("langBtn").onclick = (e) => {
    e.stopPropagation();
    const willOpen = langMenu.classList.contains("hidden");
    langMenu.classList.toggle("hidden");
    document.getElementById("langBtn").setAttribute("aria-expanded", String(willOpen));
  };
  langMenu.querySelectorAll("[data-lang]").forEach(btn => {
    btn.onclick = () => { state.lang = btn.dataset.lang; langMenu.classList.add("hidden"); document.getElementById("langBtn").setAttribute("aria-expanded", "false"); saveStore(); render(); };
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".lang-wrap")) {
      langMenu.classList.add("hidden");
      document.getElementById("langBtn").setAttribute("aria-expanded", "false");
    }
    if (!e.target.closest("#wordPopover") && !e.target.closest(".tok")) hidePopover();
  });

  // ==================== PWA: INSTALL, OFFLINE STATUS & CONTROLLED UPDATES ====================
  (function initPWA() {
    const pwaBar = document.getElementById("pwaBar");
    const menuBtn = document.getElementById("pwaInstallMenuBtn");
    const menuDiv = document.getElementById("pwaMenuDivider");
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    const isIos = /iPhone|iPad|iPod/i.test(navigator.userAgent || "") && !window.MSStream;
    let deferredPrompt = null;
    let waitingWorker = null;
    let swReloading = false;

    const pwaTxt = () => ({
      ru: {
        menuInstall: "Установить на главный экран",
        installMsg: "Установите Gaga 한국어 на главный экран для быстрого запуска.",
        installBtn: "Установить",
        iosMsg: "Добавьте Gaga 한국어 на экран «Домой» (как приложение).",
        iosBtn: "Как добавить",
        iosTitle: "Добавление на экран «Домой» (iOS)",
        iosBody: "1. Нажмите кнопку «Поделиться» (↑) внизу Safari.\n2. Выберите «На экран „Домой“».\n3. Нажмите «Добавить» в правом верхнем углу.",
        updateMsg: "Доступна новая версия Gaga 한국어.",
        updateBtn: "Обновить",
        offlineMsg: "Офлайн-режим · Сохранённые уроки и аудио доступны.",
        ok: "Понятно"
      },
      uk: {
        menuInstall: "Встановити на головний екран",
        installMsg: "Встановіть Gaga 한국어 на головний екран для швидкого запуску.",
        installBtn: "Встановити",
        iosMsg: "Додайте Gaga 한국어 на початковий екран (як додаток).",
        iosBtn: "Як додати",
        iosTitle: "Додавання на початковий екран (iOS)",
        iosBody: "1. Натисніть кнопку «Поділитися» (↑) внизу Safari.\n2. Оберіть «На початковий екран».\n3. Натисніть «Додати» у правому верхньому куті.",
        updateMsg: "Доступна нова версія Gaga 한국어.",
        updateBtn: "Оновити",
        offlineMsg: "Офлайн-режим · Збережені уроки й аудіо доступні.",
        ok: "Зрозуміло"
      },
      en: {
        menuInstall: "Install to Home Screen",
        installMsg: "Add Gaga Korean to your Home Screen for full-screen app access.",
        installBtn: "Install",
        iosMsg: "Add Gaga Korean to your iPhone/iPad Home Screen.",
        iosBtn: "How to Add",
        iosTitle: "Add to Home Screen (iOS Safari)",
        iosBody: "1. Tap the Share button (↑) at the bottom of Safari.\n2. Scroll down and tap 'Add to Home Screen'.\n3. Tap 'Add' in the top-right corner.",
        updateMsg: "A new version of Gaga Korean is ready.",
        updateBtn: "Update Now",
        offlineMsg: "Offline mode · Previously opened lessons & audio stay available.",
        ok: "Got it"
      },
      ko: {
        menuInstall: "홈 화면에 앱 설치",
        installMsg: "Gaga 한국어를 홈 화면에 설치하면 전체화면 앱처럼 바로 열 수 있어요.",
        installBtn: "설치",
        iosMsg: "아이폰·아이패드 홈 화면에 앱으로 추가해 보세요.",
        iosBtn: "추가 방법",
        iosTitle: "홈 화면에 추가 방법 (iOS Safari)",
        iosBody: "1. Safari 하단의 공유 버튼(↑)을 누르세요.\n2. 메뉴에서 '홈 화면에 추가'를 선택하세요.\n3. 오른쪽 위 '추가'를 누르면 앱 아이콘이 생성됩니다.",
        updateMsg: "새 버전이 준비되었어요. 지금 업데이트할까요?",
        updateBtn: "업데이트",
        offlineMsg: "오프라인 모드 · 열어 본 학습 내용과 음성은 계속 이용할 수 있어요.",
        ok: "확인"
      }
    }[state.lang] || {
      menuInstall: "홈 화면에 앱 설치", installMsg: "홈 화면에 설치", installBtn: "설치",
      iosMsg: "홈 화면에 추가", iosBtn: "방법 보기", iosTitle: "홈 화면 추가", iosBody: "공유(↑) → 홈 화면에 추가",
      updateMsg: "새 버전이 준비되었어요.", updateBtn: "업데이트", offlineMsg: "오프라인 모드", ok: "확인"
    });

    function showIosGuide() {
      const m = pwaTxt();
      showAppModal({
        title: m.iosTitle,
        body: m.iosBody,
        buttons: [{ label: m.ok, primary: true }]
      });
    }

    function renderPwaBar() {
      if (!pwaBar) return;
      const m = pwaTxt();
      if (menuBtn && menuDiv) {
        menuBtn.textContent = m.menuInstall;
        const canInstall = !isStandalone && (Boolean(deferredPrompt) || isIos);
        menuBtn.classList.toggle("hidden", !canInstall);
        menuDiv.classList.toggle("hidden", !canInstall);
      }

      // Priority 1: Controlled Update Banner
      if (waitingWorker) {
        pwaBar.className = "pwa-bar";
        pwaBar.innerHTML = `
          <span class="pwa-bar-msg">${esc(m.updateMsg)}</span>
          <div class="pwa-bar-actions">
            <button type="button" class="pwa-bar-btn" id="pwaUpdateNowBtn">${esc(m.updateBtn)}</button>
            <button type="button" class="pwa-bar-close" id="pwaDismissBtn" aria-label="Close">×</button>
          </div>
        `;
        document.getElementById("pwaUpdateNowBtn").onclick = () => {
          waitingWorker.postMessage({ type: "SKIP_WAITING" });
        };
        document.getElementById("pwaDismissBtn").onclick = () => {
          pwaBar.classList.add("hidden");
        };
        return;
      }

      // Priority 2: Offline Status Notice
      if (!navigator.onLine) {
        pwaBar.className = "pwa-bar offline";
        pwaBar.innerHTML = `
          <span class="pwa-bar-msg">${esc(m.offlineMsg)}</span>
          <button type="button" class="pwa-bar-close" id="pwaDismissBtn" aria-label="Close">×</button>
        `;
        document.getElementById("pwaDismissBtn").onclick = () => pwaBar.classList.add("hidden");
        return;
      }

      // Priority 3: Polite Install Prompt (only if not standalone & not dismissed)
      const dismissed = localStorage.getItem("gaga_pwa_dismissed") === "1";
      if (!isStandalone && !dismissed && (deferredPrompt || isIos)) {
        pwaBar.className = "pwa-bar";
        pwaBar.innerHTML = `
          <span class="pwa-bar-msg">${esc(deferredPrompt ? m.installMsg : m.iosMsg)}</span>
          <div class="pwa-bar-actions">
            <button type="button" class="pwa-bar-btn" id="pwaInstallNowBtn">${esc(deferredPrompt ? m.installBtn : m.iosBtn)}</button>
            <button type="button" class="pwa-bar-close" id="pwaDismissBtn" aria-label="Close">×</button>
          </div>
        `;
        document.getElementById("pwaInstallNowBtn").onclick = async () => {
          if (deferredPrompt) {
            deferredPrompt.prompt();
            try { await deferredPrompt.userChoice; } catch (_) {}
            deferredPrompt = null;
            pwaBar.classList.add("hidden");
            renderPwaBar();
          } else {
            showIosGuide();
          }
        };
        document.getElementById("pwaDismissBtn").onclick = () => {
          localStorage.setItem("gaga_pwa_dismissed", "1");
          pwaBar.classList.add("hidden");
        };
        return;
      }

      pwaBar.classList.add("hidden");
    }

    if (menuBtn) {
      menuBtn.onclick = async () => {
        if (langMenu) langMenu.classList.add("hidden");
        if (deferredPrompt) {
          deferredPrompt.prompt();
          try { await deferredPrompt.userChoice; } catch (_) {}
          deferredPrompt = null;
          renderPwaBar();
        } else if (isIos) {
          showIosGuide();
        }
      };
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      renderPwaBar();
    });
    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      localStorage.setItem("gaga_pwa_dismissed", "1");
      renderPwaBar();
      showToast(state.lang === "ko" ? "홈 화면에 앱이 설치되었어요!" : "App installed to Home Screen!");
    });
    window.addEventListener("online", renderPwaBar);
    window.addEventListener("offline", renderPwaBar);

    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("./sw.js").then((reg) => {
        if (reg.waiting) {
          waitingWorker = reg.waiting;
          renderPwaBar();
        }
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", () => {
            if (nw.state === "installed" && navigator.serviceWorker.controller) {
              waitingWorker = nw;
              renderPwaBar();
            }
          });
        });
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") reg.update().catch(() => {});
        });
      }).catch(() => {});

      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (swReloading) return;
        swReloading = true;
        window.location.reload();
      });
    }

    setTimeout(renderPwaBar, 600);
  })();

  // ==================== SCROLL-TO-TOP BUTTON (FITTS'S LAW THUMB ZONE) ====================
  (function initScrollTopBtn() {
    const btn = document.getElementById("scrollTopBtn");
    if (!btn) return;
    const getActiveScroller = () => {
      const lb = document.getElementById("readingLightbox");
      const lbBody = document.getElementById("readingLightboxBody");
      if (lb && !lb.classList.contains("hidden") && lbBody) return lbBody;
      return window;
    };
    const updateVisibility = () => {
      const scroller = getActiveScroller();
      const y = scroller === window ? (window.scrollY || document.documentElement.scrollTop || 0) : scroller.scrollTop;
      btn.classList.toggle("hidden", y < 280);
    };
    window.addEventListener("scroll", updateVisibility, { passive: true });
    const lbBody = document.getElementById("readingLightboxBody");
    if (lbBody) lbBody.addEventListener("scroll", updateVisibility, { passive: true });
    btn.onclick = () => {
      const scroller = getActiveScroller();
      if (scroller === window) window.scrollTo({ top: 0, behavior: "smooth" });
      else scroller.scrollTo({ top: 0, behavior: "smooth" });
    };
    setTimeout(updateVisibility, 300);
  })();

  // ==================== BETA ESSENTIALS: JSON BACKUP/MERGE & FEEDBACK ====================
  (function initBetaUtilities() {
    const expBtn = document.getElementById("exportDataBtn");
    const impBtn = document.getElementById("importDataBtn");
    const impInput = document.getElementById("importDataInput");
    const fbBtn = document.getElementById("feedbackBtn");
    const dataLbl = document.querySelector('[data-set-lbl="data"]');

    const uTxt = () => ({
      ru: {
        sec: "Данные и отзывы", exp: "Сохранить", imp: "Загрузить", fb: "Сообщить об ошибке / отзыв",
        expOk: "Резервная копия сохранена (JSON).",
        impOk: "Данные объединены без потерь!",
        impErr: "Неверный формат файла резервной копии.",
        fbTitle: "Сообщить об ошибке или идее",
        fbBody: "Нашли опечатку, неточный перевод или баг? Скопируйте данные текущего экрана или сразу откройте форму на GitHub.",
        copyBtn: "Скопировать данные экрана",
        openBtn: "Открыть форму (GitHub)",
        copied: "Данные экрана скопированы!",
        close: "Закрыть"
      },
      uk: {
        sec: "Дані та відгуки", exp: "Зберегти", imp: "Завантажити", fb: "Повідомити про помилку / відгук",
        expOk: "Резервну копію збережено (JSON).",
        impOk: "Дані об'єднано без втрат!",
        impErr: "Невірний формат файлу резервної копії.",
        fbTitle: "Повідомити про помилку або ідею",
        fbBody: "Знайшли помилку чи неточний переклад? Скопіюйте дані поточного екрана або відкрийте форму на GitHub.",
        copyBtn: "Скопіювати дані екрана",
        openBtn: "Відкрити форму (GitHub)",
        copied: "Дані екрана скопійовано!",
        close: "Закрити"
      },
      en: {
        sec: "Backup & Feedback", exp: "Export JSON", imp: "Import & Merge", fb: "Report Bug / Send Feedback",
        expOk: "Backup file downloaded (JSON).",
        impOk: "Progress merged safely without overwriting!",
        impErr: "Invalid backup JSON file.",
        fbTitle: "Report a Bug or Suggestion",
        fbBody: "Spotted a translation issue or bug? Copy your current screen info or open the quick feedback page on GitHub.",
        copyBtn: "Copy Screen Info",
        openBtn: "Open Feedback (GitHub)",
        copied: "Screen info copied!",
        close: "Close"
      },
      ko: {
        sec: "백업 · 의견", exp: "백업 저장", imp: "불러오기", fb: "오류 · 의견 보내기",
        expOk: "학습 기록 백업 파일(JSON)을 저장했어요.",
        impOk: "기존 기록과 합쳐서 안전하게 복원했어요!",
        impErr: "올바른 백업 JSON 파일이 아니에요.",
        fbTitle: "오류 · 오역 · 의견 보내기",
        fbBody: "오역이나 화면 오류, 개선 아이디어를 발견하셨나요? 현재 화면 정보를 복사하거나 GitHub 제보 창에서 바로 남길 수 있어요.",
        copyBtn: "현재 화면 정보 복사",
        openBtn: "GitHub로 제보하기",
        copied: "화면 정보가 복사되었어요!",
        close: "닫기"
      }
    }[state.lang] || {
      sec: "백업 · 의견", exp: "백업 저장", imp: "불러오기", fb: "오류 · 의견 보내기",
      expOk: "백업 저장 완료", impOk: "복원 완료", impErr: "파일 오류",
      fbTitle: "오류 · 의견 보내기", fbBody: "", copyBtn: "복사", openBtn: "GitHub", copied: "복사됨", close: "닫기"
    });

    function syncLabels() {
      const m = uTxt();
      if (dataLbl) dataLbl.textContent = m.sec;
      if (expBtn) expBtn.textContent = m.exp;
      if (impBtn) impBtn.textContent = m.imp;
      if (fbBtn) fbBtn.textContent = m.fb;
    }

    const langBtnEl = document.getElementById("langBtn");
    if (langBtnEl) langBtnEl.addEventListener("click", syncLabels);
    syncLabels();

    if (expBtn) {
      expBtn.onclick = () => {
        if (langMenu) langMenu.classList.add("hidden");
        const payload = {
          schema: "gaga-korean-backup-v1",
          appVersion: "v112",
          exportedAt: new Date().toISOString(),
          data: {
            lang: state.lang,
            theme: state.theme,
            rate: state.rate,
            streak: state.streak,
            todayCount: state.todayCount,
            mastered: Array.from(state.mastered || []),
            srs: state.srs || [],
            writing: state.writing || {},
            lastLesson: state.lastLesson || null,
            lastRead: state.lastRead || null,
            onboarded: Boolean(state.onboarded),
            dailyGoal: state.dailyGoal || 10,
            userStartStage: state.userStartStage || null,
            mistakes: state.mistakes || [],
            readerSplit: Boolean(state.readerSplit),
            lessonProgress: state.lessonProgress || {},
            fontScale: state.fontScale || 1,
            weaknessDone: state.weaknessDone || {}
          }
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `gaga-korean-backup-${todayStr}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(uTxt().expOk);
      };
    }

    if (impBtn && impInput) {
      impBtn.onclick = () => {
        if (langMenu) langMenu.classList.add("hidden");
        impInput.value = "";
        impInput.click();
      };
      impInput.onchange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || ""));
            const d = parsed && parsed.schema === "gaga-korean-backup-v1" && parsed.data ? parsed.data : parsed;
            if (!d || typeof d !== "object") throw new Error("invalid");

            // Union-merge progress so no device's progress is lost
            if (Array.isArray(d.mastered)) {
              d.mastered.forEach(w => state.mastered.add(w));
            }
            if (d.weaknessDone && typeof d.weaknessDone === "object") {
              state.weaknessDone = { ...(state.weaknessDone || {}), ...d.weaknessDone };
            }
            if (d.writing && typeof d.writing === "object") {
              state.writing = { ...(state.writing || {}), ...d.writing };
            }
            if (d.lessonProgress && typeof d.lessonProgress === "object") {
              const curLp = state.lessonProgress || {};
              for (const [lid, val] of Object.entries(d.lessonProgress)) {
                if (val && typeof val === "object") curLp[lid] = { ...(curLp[lid] || {}), ...val };
              }
              state.lessonProgress = curLp;
            }
            if (Array.isArray(d.srs)) {
              const byWord = new Map((state.srs || []).map(x => [x.word, x]));
              for (const it of d.srs) {
                if (!it || !it.word) continue;
                const prev = byWord.get(it.word);
                if (!prev || (it.reps || 0) > (prev.reps || 0)) byWord.set(it.word, it);
              }
              state.srs = Array.from(byWord.values());
            }
            if (Array.isArray(d.mistakes)) {
              const byId = new Map((state.mistakes || []).map(x => [x.id, x]));
              for (const m of d.mistakes) {
                if (m && m.id && !byId.has(m.id)) byId.set(m.id, m);
              }
              state.mistakes = Array.from(byId.values());
            }
            if (typeof d.streak === "number") state.streak = Math.max(state.streak || 1, d.streak);
            if (typeof d.todayCount === "number") state.todayCount = Math.max(state.todayCount || 0, d.todayCount);
            if (!state.lastLesson && d.lastLesson) state.lastLesson = d.lastLesson;
            if (!state.lastRead && d.lastRead) state.lastRead = d.lastRead;

            saveStore();
            render();
            showToast(uTxt().impOk);
          } catch (_) {
            showToast(uTxt().impErr);
          }
        };
        reader.readAsText(file, "utf-8");
      };
    }

    if (fbBtn) {
      fbBtn.onclick = () => {
        if (langMenu) langMenu.classList.add("hidden");
        const m = uTxt();
        const viewDesc = state.subView ? `${state.subView.type}:${state.subView.id || state.subView.unitId || ""}` : state.nav;
        const diagText = `Gaga Korean Beta (v112)\nLang: ${state.lang}\nScreen: ${viewDesc}\nTheme: ${state.theme}\nURL: ${window.location.href}`;
        const ghUrl = `https://github.com/ness-96/gaga-korean-app/issues/new?title=${encodeURIComponent(`[Beta Feedback] ${viewDesc}`)}&body=${encodeURIComponent(`### 내용 / Description\n\n\n---\n${diagText}`)}`;
        showAppModal({
          title: m.fbTitle,
          body: m.fbBody,
          buttons: [
            {
              label: m.copyBtn,
              onClick: () => {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                  navigator.clipboard.writeText(diagText).then(() => showToast(m.copied)).catch(() => {});
                }
              }
            },
            {
              label: m.openBtn,
              primary: true,
              onClick: () => window.open(ghUrl, "_blank", "noopener")
            }
          ]
        });
      };
    }
  })();

  applyTheme();
  render();
})();
