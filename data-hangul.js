// Gaga Korean v1.0 — Stage 0: Complete Interactive Hangul & Pronunciation Course
// Uses standard Korean IPA surface phonetic forms (no Cyrillic approximations).
window.GAGA_HANGUL = [
  {
    id: "hg_intro",
    num: "0-0",
    titleKo: "한글의 원리와 글자 조합",
    title: {
      ru: "0-0. Принцип хангыля и сборка слогов",
      uk: "0-0. Принцип хангилю та складання складів",
      en: "0-0. How Hangul Works & Syllable Builder",
      ko: "0-0. 한글의 원리와 글자 조합"
    },
    sub: {
      ru: "Как согласные и гласные соединяются в слог + интерактивный конструктор",
      uk: "Як приголосні та голосні поєднуються у склад + інтерактивний конструктор",
      en: "How consonants and vowels form blocks + interactive syllable builder",
      ko: "자음+모음+받침 결합 원리와 직접 만들어 듣는 글자 조합기"
    },
    intro: {
      ru: "Хангыль — это алфавит, где буквы складываются в слоговые блоки: [Согласная + Гласная] или [Согласная + Гласная + Патчим]. Вертикальные гласные (ㅏ, ㅣ) пишутся справа (가), горизонтальные (ㅗ, ㅜ) — снизу (고).",
      uk: "Хангиль — це алфавіт, де літери складаються у складові блоки: [Приголосний + Голосний] або [Приголосний + Голосний + Патчим]. Вертикальні голосні (ㅏ, ㅣ) пишуться праворуч (가), горизонтальні (ㅗ, ㅜ) — знизу (고).",
      en: "Hangul letters combine into syllable blocks: [Consonant + Vowel] or [C + V + Final]. Vertical vowels (ㅏ, ㅣ) go to the right (가); horizontal vowels (ㅗ, ㅜ) go underneath (고).",
      ko: "한글은 자음과 모음이 모여 하나의 음절(글자)을 이룹니다. 세로 모음(ㅏ, ㅣ)은 자음 오른쪽에(가), 가로 모음(ㅗ, ㅜ)은 자음 아래에(고) 쓰고, 받침은 맨 아래(강)에 씁니다."
    },
    hasBuilder: true,
    items: [
      { char: "가", read: "가 (ㄱ + ㅏ)", ipa: "[ka ~ ɡa]", rom: "ga", tip: { ru: "Согласная слева + вертикальная гласная справа", uk: "Приголосний зліва + вертикальний голосний справа", en: "Left consonant + right vertical vowel", ko: "좌우 결합: ㄱ + ㅏ = 가" }, ex: "가방 [ka.baŋ]" },
      { char: "고", read: "고 (ㄱ + ㅗ)", ipa: "[ko ~ ɡo]", rom: "go", tip: { ru: "Согласная сверху + горизонтальная гласная снизу", uk: "Приголосний зверху + горизонтальний голосний знизу", en: "Top consonant + bottom horizontal vowel", ko: "상하 결합: ㄱ + ㅗ = 고" }, ex: "고기 [ko.ɡi]" },
      { char: "강", read: "강 (ㄱ + ㅏ + ㅇ)", ipa: "[kaŋ]", rom: "gang", tip: { ru: "Слог с конечной согласной (патчим ㅇ = [ŋ])", uk: "Склад із кінцевим приголосним (патчим ㅇ = [ŋ])", en: "Syllable with final consonant (batchim ㅇ = [ŋ])", ko: "받침 결합: ㄱ + ㅏ + ㅇ = 강" }, ex: "한강 [han.ɡaŋ]" },
      { char: "아", read: "아 (ㅇ + ㅏ)", ipa: "[a]", rom: "a", tip: { ru: "ㅇ в начале слога не произносится [∅] — это опора для гласной", uk: "ㅇ на початку складу не вимовляється [∅] — це опора для голосного", en: "Initial ㅇ is silent [∅] — it acts as a placeholder before a vowel", ko: "첫소리 ㅇ은 소리가 나지 않고[∅] 모음의 자리를 채워 줍니다" }, ex: "아이 [a.i]" }
    ]
  },
  {
    id: "hg_vowels",
    num: "0-1",
    titleKo: "기본 모음 & 단모음 (+ 모음 발음 연습)",
    title: {
      ru: "0-1. Базовые гласные и монофтонги (+ практика)",
      uk: "0-1. Базові голосні та монофтонги (+ практика)",
      en: "0-1. Basic Vowels & Monophthongs (+ Practice)",
      ko: "0-1. 기본 모음 & 단모음 (+ 모음 발음 연습)"
    },
    sub: {
      ru: "8 чистых гласных (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ) + ㅑ ㅕ ㅛ ㅠ · IPA и практика",
      uk: "8 чистих голосних (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ) + ㅑ ㅕ ㅛ ㅠ · IPA і практика",
      en: "8 pure monophthongs (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ) + ㅑ ㅕ ㅛ ㅠ · IPA & Mic Practice",
      ko: "단모음 8개 (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ) + ㅑ ㅕ ㅛ ㅠ · IPA 표면형 & 모음 연습"
    },
    aiCoachUrl: "vowels/index.html",
    sections: [
      {
        heading: { ru: "단모음 · 8 чистых гласных (Монофтонги)", uk: "단모음 · 8 чистих голосних (Монофтонги)", en: "8 Pure Monophthongs (단모음)", ko: "단모음 8개 (모음 발음 연습 연동)" },
        items: [
          { char: "ㅏ", read: "아", ipa: "[a]", rom: "a", tip: { ru: "Нижний неогубленный гласный: рот широко открыт вниз", uk: "Нижній неогублений голосний: рот широко відкритий униз", en: "Open unrounded vowel: drop jaw wide", ko: "입을 크게 벌려 맑게 [a]" }, ex: "아이 [a.i]" },
          { char: "ㅓ", read: "어", ipa: "[ʌ]", rom: "eo", tip: { ru: "Задний полуоткрытый НЕогубленный гласный: губы расслаблены и не округлены", uk: "Задній напіввідкритий НЕогублений голосний: губи розслаблені й не округлені", en: "Open-mid back unrounded vowel: do NOT round lips", ko: "입술을 둥글게 말지 말고 편하게 [ʌ]" }, ex: "어머니 [ʌ.mʌ.ni]" },
          { char: "ㅗ", read: "오", ipa: "[o]", rom: "o", tip: { ru: "Задний огубленный гласный: губы чётко вытянуты в маленький круг", uk: "Задній огублений голосний: губи чітко витягнуті у маленьке коло", en: "Close-mid back rounded vowel: tightly rounded lips", ko: "입술을 작고 동그랗게 모아 [o]" }, ex: "오이 [o.i]" },
          { char: "ㅜ", read: "우", ipa: "[u]", rom: "u", tip: { ru: "Задний верхний огубленный гласный: узко округлённые губы", uk: "Задній верхній огублений голосний: вузько округлені губи", en: "Close back rounded vowel: very small rounded opening", ko: "입술을 앞으로 내밀어 [u]" }, ex: "우유 [u.ju]" },
          { char: "ㅡ", read: "으", ipa: "[ɯ]", rom: "eu", tip: { ru: "Задний верхний НЕогубленный гласный: губы растянуты плоско в стороны", uk: "Задній верхній НЕогублений голосний: губи розтягнуті пласко в сторони", en: "Close back unrounded vowel: pull lips flat horizontally", ko: "입술을 옆으로 평평하게 당겨 [ɯ]" }, ex: "으뜸 [ɯ.t͈ɯm]" },
          { char: "ㅣ", read: "이", ipa: "[i]", rom: "i", tip: { ru: "Передний верхний неогубленный гласный: язык высоко спереди", uk: "Передній верхній неогублений голосний: язик високо спереду", en: "Close front unrounded vowel: tongue high and forward", ko: "입꼬리를 당겨 맑게 [i]" }, ex: "이름 [i.ɾɯm]" },
          { char: "ㅐ", read: "애", ipa: "[ɛ]", rom: "ae", tip: { ru: "Передний полуоткрытый монофтонг (в современной речи близок к [e])", uk: "Передній напіввідкритий монофтонг (у сучасному мовленні близький до [e])", en: "Open-mid front unrounded monophthong (merged closely with ㅔ)", ko: "단모음 [ɛ] (현대 한국어에서는 ㅔ[e]와 거의 유사)" }, ex: "개 [kɛ]" },
          { char: "ㅔ", read: "에", ipa: "[e]", rom: "e", tip: { ru: "Передний полузакрытый монофтонг (в современной речи почти равен ㅐ)", uk: "Передній напівзакритий монофтонг (у сучасному мовленні майже дорівнює ㅐ)", en: "Close-mid front unrounded monophthong", ko: "단모음 [e] (입을 가볍게 벌려 발음)" }, ex: "게 [ke]" }
        ]
      },
      {
        heading: { ru: "Y-гласные · ㅑ ㅕ ㅛ ㅠ", uk: "Y-голосні · ㅑ ㅕ ㅛ ㅠ", en: "Y-Glide Basic Vowels (ㅑ ㅕ ㅛ ㅠ)", ko: "기본 Y계열 모음 (ㅑ ㅕ ㅛ ㅠ)" },
        items: [
          { char: "ㅑ", read: "야", ipa: "[ja]", rom: "ya", tip: { ru: "Полугласный [j] + ㅏ [a]", uk: "Напівголосний [j] + ㅏ [a]", en: "Palatal glide [j] + ㅏ [a]", ko: "반모음 [j] + ㅏ → [ja]" }, ex: "야구 [ja.ɡu]" },
          { char: "ㅕ", read: "여", ipa: "[jʌ]", rom: "yeo", tip: { ru: "Полугласный [j] + ㅓ [ʌ] без округления губ", uk: "Напівголосний [j] + ㅓ [ʌ] без округлення губ", en: "Palatal glide [j] + ㅓ [ʌ] (unrounded)", ko: "반모음 [j] + ㅓ → [jʌ]" }, ex: "여름 [jʌ.ɾɯm]" },
          { char: "ㅛ", read: "요", ipa: "[jo]", rom: "yo", tip: { ru: "Полугласный [j] + ㅗ [o] с округлёнными губами", uk: "Напівголосний [j] + ㅗ [o] з округленими губами", en: "Palatal glide [j] + ㅗ [o] (rounded)", ko: "반모음 [j] + ㅗ → [jo]" }, ex: "요리 [jo.ɾi]" },
          { char: "ㅠ", read: "유", ipa: "[ju]", rom: "yu", tip: { ru: "Полугласный [j] + ㅜ [u]", uk: "Напівголосний [j] + ㅜ [u]", en: "Palatal glide [j] + ㅜ [u]", ko: "반모음 [j] + ㅜ → [ju]" }, ex: "유리 [ju.ɾi]" }
        ]
      }
    ],
    items: []
  },
  {
    id: "hg_consonants",
    num: "0-2",
    titleKo: "기본 자음 14개",
    title: {
      ru: "0-2. 14 базовых согласных",
      uk: "0-2. 14 базових приголосних",
      en: "0-2. 14 Basic Consonants",
      ko: "0-2. 기본 자음 14개"
    },
    sub: {
      ru: "ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ · Поверхностные аллофоны IPA",
      uk: "ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ · Поверхневі алофони IPA",
      en: "14 core consonants with initial/medial IPA surface allophones",
      ko: "ㄱ~ㅎ 기본 자음 14개의 IPA 표면형과 대표 단어"
    },
    items: [
      { char: "ㄱ", read: "가", ipa: "[k ~ ɡ]", rom: "g / k", tip: { ru: "В начале слова глухой ненапряжённый [k], между звонкими озвончается в [ɡ]", uk: "На початку слова глухий ненапружений [k], між дзвінкими одзвінчується у [ɡ]", en: "Voiceless lax [k] initially, voiced [ɡ] between voiced sounds", ko: "어두 [k], 유성음 사이 [ɡ]" }, ex: "가구 [ka.ɡu]" },
      { char: "ㄴ", read: "나", ipa: "[n]", rom: "n", tip: { ru: "Альвеолярный носовой [n]", uk: "Альвеолярний носовий [n]", en: "Alveolar nasal [n]", ko: "치조 비음 [n]" }, ex: "나라 [na.ɾa]" },
      { char: "ㄷ", read: "다", ipa: "[t ~ d]", rom: "d / t", tip: { ru: "В начале слова [t], между гласными озвончается в [d]", uk: "На початку слова [t], між голосними одзвінчується у [d]", en: "Voiceless lax [t] initially, voiced [d] intervocalically", ko: "어두 [t], 유성음 사이 [d]" }, ex: "다리 [ta.ɾi]" },
      { char: "ㄹ", read: "라", ipa: "[ɾ ~ l]", rom: "r / l", tip: { ru: "Между гласными одноударный [ɾ], в конце слога (патчим) боковой [l]", uk: "Між голосними одноударний [ɾ], у кінці складу (патчим) боковий [l]", en: "Alveolar tap [ɾ] intervocalically, lateral [l] in coda", ko: "모음 사이 탄설음 [ɾ], 받침 설측음 [l]" }, ex: "라디오 [ɾa.di.o]" },
      { char: "ㅁ", read: "마", ipa: "[m]", rom: "m", tip: { ru: "Губно-губной носовой [m]", uk: "Губно-губний носовий [m]", en: "Bilabial nasal [m]", ko: "양순 비음 [m]" }, ex: "마음 [ma.ɯm]" },
      { char: "ㅂ", read: "바", ipa: "[p ~ b]", rom: "b / p", tip: { ru: "В начале слова [p], между гласными озвончается в [b]", uk: "На початку слова [p], між голосними одзвінчується у [b]", en: "Voiceless lax [p] initially, voiced [b] intervocalically", ko: "어두 [p], 유성음 사이 [b]" }, ex: "바다 [pa.da]" },
      { char: "ㅅ", read: "사", ipa: "[s ~ ɕ]", rom: "s / sh", tip: { ru: "Альвеолярный [s], перед [i, j] палатализуется в [ɕ]", uk: "Альвеолярний [s], перед [i, j] палаталізується у [ɕ]", en: "Alveolar [s], palatalized [ɕ] before [i, j]", ko: "기본 [s], ㅣ/반모음 j 앞에서 구개음화 [ɕ]" }, ex: "사람 [sa.ɾam], 시간 [ɕi.ɡan]" },
      { char: "ㅇ", read: "아", ipa: "[∅ / -ŋ]", rom: "silent / ng", tip: { ru: "В начале слога немой [∅], в патчиме велярный носовой [ŋ]", uk: "На початку складу німий [∅], у патчимі велярний носовий [ŋ]", en: "Silent [∅] in onset, velar nasal [ŋ] in coda", ko: "초성 무음 [∅], 종성 연구개 비음 [ŋ]" }, ex: "안녕 [an.njʌŋ]" },
      { char: "ㅈ", read: "자", ipa: "[tɕ ~ dʑ]", rom: "j / ch", tip: { ru: "В начале слова [tɕ], между гласными озвончается в [dʑ]", uk: "На початку слова [tɕ], між голосними одзвінчується у [dʑ]", en: "Alveolo-palatal affricate: [tɕ] initially, [dʑ] intervocalically", ko: "어두 [tɕ], 유성음 사이 [dʑ]" }, ex: "자주 [tɕa.dʑu]" },
      { char: "ㅊ", read: "차", ipa: "[tɕʰ]", rom: "ch", tip: { ru: "Сильно придыхательная аффриката [tɕʰ] (сильный поток воздуха)", uk: "Сильно придихова африката [tɕʰ] (сильний потік повітря)", en: "Strongly aspirated affricate [tɕʰ]", ko: "거센소리 파찰음 [tɕʰ]" }, ex: "차 [tɕʰa]" },
      { char: "ㅋ", read: "카", ipa: "[kʰ]", rom: "k", tip: { ru: "Сильно придыхательный велярный [kʰ]", uk: "Сильно придиховий велярний [kʰ]", en: "Strongly aspirated velar stop [kʰ]", ko: "거센소리 연구개음 [kʰ]" }, ex: "카메라 [kʰa.me.ɾa]" },
      { char: "ㅌ", read: "타", ipa: "[tʰ]", rom: "t", tip: { ru: "Сильно придыхательный альвеолярный [tʰ]", uk: "Сильно придиховий альвеолярний [tʰ]", en: "Strongly aspirated alveolar stop [tʰ]", ko: "거센소리 치조음 [tʰ]" }, ex: "타조 [tʰa.dʑo]" },
      { char: "ㅍ", read: "파", ipa: "[pʰ]", rom: "p", tip: { ru: "Сильно придыхательный губно-губной [pʰ]", uk: "Сильно придиховий губно-губний [pʰ]", en: "Strongly aspirated bilabial stop [pʰ]", ko: "거센소리 양순음 [pʰ]" }, ex: "포도 [pʰo.do]" },
      { char: "ㅎ", read: "하", ipa: "[h ~ ɦ]", rom: "h", tip: { ru: "Глоттальный щелевой [h], между гласными ослабляется до [ɦ]", uk: "Глотальний щілинний [h], між голосними послаблюється до [ɦ]", en: "Glottal fricative [h], weakened to [ɦ] intervocalically", ko: "성문 마찰음 [h], 모음 사이 약화 [ɦ]" }, ex: "하늘 [ha.nɯl]" }
    ]
  },
  {
    id: "hg_double",
    num: "0-3",
    titleKo: "쌍자음 (5개) & 이중모음 (9개)",
    title: {
      ru: "0-3. Двойные согласные (5) и дифтонги (9)",
      uk: "0-3. Подвійні приголосні (5) та дифтонги (9)",
      en: "0-3. Tense Consonants (5) & Diphthongs (9)",
      ko: "0-3. 쌍자음 (5개) & 이중모음 (9개)"
    },
    sub: {
      ru: "Часть 1: ㄲ ㄸ ㅃ ㅆ ㅉ (фортис) · Часть 2: ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ",
      uk: "Частина 1: ㄲ ㄸ ㅃ ㅆ ㅉ (фортіс) · Частина 2: ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ",
      en: "Part 1: Tense Consonants (ㄲ~ㅉ) · Part 2: Diphthongs (ㅒ~ㅢ)",
      ko: "위: 쌍자음 5개 (ㄲ~ㅉ) · 아래: 이중모음 9개 (ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ)"
    },
    sections: [
      {
        heading: { ru: "PART 1 · 쌍자음 — Напряжённые согласные (5)", uk: "PART 1 · 쌍자음 — Напружені приголосні (5)", en: "PART 1 · Tense Consonants (쌍자음 5개)", ko: "PART 1 · 쌍자음 5개 (평음·경음·격음 대립)" },
        items: [
          { char: "ㄲ", read: "까", ipa: "[k͈]", rom: "kk", tip: { ru: "Напряжённый (фортис) без придыхания: 가 [k] · 까 [k͈] · 카 [kʰ]", uk: "Напружений (фортіс) без придиху: 가 [k] · 까 [k͈] · 카 [kʰ]", en: "Tense fortis without aspiration: 가 [k] · 까 [k͈] · 카 [kʰ]", ko: "된소리 [k͈]: 가 [k] · 까 [k͈] · 카 [kʰ]" }, ex: "까치 [k͈a.tɕʰi]" },
          { char: "ㄸ", read: "따", ipa: "[t͈]", rom: "tt", tip: { ru: "Напряжённый без придыхания: 달 [t] · 딸 [t͈] · 탈 [tʰ]", uk: "Напружений без придиху: 달 [t] · 딸 [t͈] · 탈 [tʰ]", en: "Tense fortis [t͈]: 달 [t] · 딸 [t͈] · 탈 [tʰ]", ko: "된소리 [t͈]: 달 · 딸 · 탈" }, ex: "딸기 [t͈al.ɡi]" },
          { char: "ㅃ", read: "빠", ipa: "[p͈]", rom: "pp", tip: { ru: "Напряжённый без придыхания: 불 [p] · 뿔 [p͈] · 풀 [pʰ]", uk: "Напружений без придиху: 불 [p] · 뿔 [p͈] · 풀 [pʰ]", en: "Tense fortis [p͈]: 불 [p] · 뿔 [p͈] · 풀 [pʰ]", ko: "된소리 [p͈]: 불 · 뿔 · 풀" }, ex: "빵 [p͈aŋ]" },
          { char: "ㅆ", read: "싸", ipa: "[s͈ ~ ɕ͈]", rom: "ss", tip: { ru: "Напряжённый щелевой [s͈], перед [i, j] → [ɕ͈]", uk: "Напружений щілинний [s͈], перед [i, j] → [ɕ͈]", en: "Tense fricative [s͈], palatalized [ɕ͈] before [i, j]", ko: "된소리 마찰음 [s͈ ~ ɕ͈]: 사다 vs 싸다" }, ex: "쓰다 [s͈ɯ.da]" },
          { char: "ㅉ", read: "짜", ipa: "[tɕ͈]", rom: "jj", tip: { ru: "Напряжённая аффриката без придыхания: 자 [tɕ] · 짜 [tɕ͈] · 차 [tɕʰ]", uk: "Напружена африката без придиху: 자 [tɕ] · 짜 [tɕ͈] · 차 [tɕʰ]", en: "Tense affricate [tɕ͈]: 자 [tɕ] · 짜 [tɕ͈] · 차 [tɕʰ]", ko: "된소리 파찰음 [tɕ͈]: 자다 · 짜다 · 차다" }, ex: "찌개 [tɕ͈i.ɡɛ]" }
        ]
      },
      {
        heading: { ru: "PART 2 · 이중모음 — Дифтонги (9)", uk: "PART 2 · 이중모음 — Дифтонги (9)", en: "PART 2 · Diphthongs (이중모음 9개)", ko: "PART 2 · 이중모음 9개 (※ ㅐ·ㅔ는 단모음!)" },
        items: [
          { char: "ㅒ", read: "얘", ipa: "[jɛ]", rom: "yae", tip: { ru: "Полугласный [j] + ㅐ [ɛ] (близко к [je])", uk: "Напівголосний [j] + ㅐ [ɛ] (близько до [je])", en: "Glide [j] + ㅐ [ɛ] (often realized as [je])", ko: "반모음 [j] + ㅐ → [jɛ]" }, ex: "얘기 [jɛ.ɡi]" },
          { char: "ㅖ", read: "예", ipa: "[je]", rom: "ye", tip: { ru: "Полугласный [j] + ㅔ [e]", uk: "Напівголосний [j] + ㅔ [e]", en: "Glide [j] + ㅔ [e]", ko: "반모음 [j] + ㅔ → [je]" }, ex: "예 [je], 시계 [ɕi.ɡje]" },
          { char: "ㅘ", read: "와", ipa: "[wa]", rom: "wa", tip: { ru: "Лабиовелярный [w] + ㅏ [a]", uk: "Лабіовелярний [w] + ㅏ [a]", en: "Labial glide [w] + ㅏ [a]", ko: "반모음 [w] + ㅏ → [wa]" }, ex: "과일 [kwa.il]" },
          { char: "ㅙ", read: "왜", ipa: "[wɛ]", rom: "wae", tip: { ru: "Лабиовелярный [w] + ㅐ [ɛ]", uk: "Лабіовелярний [w] + ㅐ [ɛ]", en: "Labial glide [w] + ㅐ [ɛ]", ko: "반모음 [w] + ㅐ → [wɛ]" }, ex: "왜 [wɛ]" },
          { char: "ㅚ", read: "외", ipa: "[we ~ ø]", rom: "oe", tip: { ru: "В современной норме обычно реализуется как дифтонг [we]", uk: "У сучасній нормі зазвичай реалізується як дифтонг [we]", en: "Usually realized as diphthong [we] in modern Korean", ko: "현대 표준발음에서 이중모음 [we] 발음 허용" }, ex: "외국 [we.ɡuk̚]" },
          { char: "ㅝ", read: "워", ipa: "[wʌ]", rom: "wo", tip: { ru: "Лабиовелярный [w] + ㅓ [ʌ]", uk: "Лабіовелярний [w] + ㅓ [ʌ]", en: "Labial glide [w] + ㅓ [ʌ]", ko: "반모음 [w] + ㅓ → [wʌ]" }, ex: "원 [wʌn]" },
          { char: "ㅞ", read: "웨", ipa: "[we]", rom: "we", tip: { ru: "Лабиовелярный [w] + ㅔ [e]", uk: "Лабіовелярний [w] + ㅔ [e]", en: "Labial glide [w] + ㅔ [e]", ko: "반모음 [w] + ㅔ → [we]" }, ex: "웨딩 [we.diŋ]" },
          { char: "ㅟ", read: "위", ipa: "[wi ~ y]", rom: "wi", tip: { ru: "В современной речи реализуется как дифтонг [wi]", uk: "У сучасному мовленні реалізується як дифтонг [wi]", en: "Realized as diphthong [wi] in modern Korean", ko: "현대 표준발음에서 이중모음 [wi] 발음 허용" }, ex: "위 [wi]" },
          { char: "ㅢ", read: "의", ipa: "[ɰi ~ i ~ e]", rom: "ui", tip: { ru: "В первом слоге [ɰi], в неначальном слоге часто [i], частица 의 = [e]", uk: "У першому складі [ɰi], в інших складах часто [i], частка 의 = [e]", en: "[ɰi] word-initially, often [i] non-initially, particle 의 = [e]", ko: "첫음절 [ɰi], 어중 [i], 조사 의는 [e] 허용" }, ex: "의사 [ɰi.sa]" }
        ]
      }
    ],
    items: []
  },
  {
    id: "hg_batchim",
    num: "0-4",
    titleKo: "받침 7대표음 & 필수 음운 변동",
    title: {
      ru: "0-4. Патчим (7 звуков) и правила чтения",
      uk: "0-4. Патчим (7 звуків) і правила читання",
      en: "0-4. Final Consonants (7 Sounds) & Sound Rules",
      ko: "0-4. 받침 7대표음 & 필수 음운 변동"
    },
    sub: {
      ru: "7 финальных звуков [k̚ n t̚ l m p̚ ŋ] + связывание, назализация, аспирация",
      uk: "7 фінальних звуків [k̚ n t̚ l m p̚ ŋ] + зв'язування, назалізація, аспірація",
      en: "7 coda sounds [k̚ n t̚ l m p̚ ŋ] + liaison, nasalization, aspiration",
      ko: "받침 7대표음 [k̚ n t̚ l m p̚ ŋ]과 필수 음운 변동 규칙"
    },
    items: [
      { char: "ㄱ", read: "박", ipa: "[-k̚]", rom: "-k", tip: { ru: "ㄱ, ㅋ, ㄲ в конце слога нейтрализуются в неслышно-смычный [k̚]", uk: "ㄱ, ㅋ, ㄲ у кінці складу нейтралізуються в нерозкритий [k̚]", en: "ㄱ, ㅋ, ㄲ neutralize to unreleased velar stop [k̚]", ko: "대표음 [k̚]: ㄱ·ㅋ·ㄲ → 부엌 [pu.ʌk̚]" }, ex: "부엌 [pu.ʌk̚]" },
      { char: "ㄷ", read: "꽃", ipa: "[-t̚]", rom: "-t", tip: { ru: "ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ в конце слога нейтрализуются в [t̚]", uk: "ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ у кінці складу нейтралізуються в [t̚]", en: "ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ neutralize to unreleased [t̚]", ko: "대표음 [t̚]: ㅅ·ㅈ·ㅊ·ㅌ 등 → 꽃 [k͈ot̚]" }, ex: "꽃 [k͈ot̚], 옷 [ot̚]" },
      { char: "ㅂ", read: "앞", ipa: "[-p̚]", rom: "-p", tip: { ru: "ㅂ, ㅍ в конце слога нейтрализуются в нераскрытый губно-губной [p̚]", uk: "ㅂ, ㅍ у кінці складу нейтралізуються в нерозкритий [p̚]", en: "ㅂ, ㅍ neutralize to unreleased bilabial stop [p̚]", ko: "대표음 [p̚]: ㅂ·ㅍ → 앞 [ap̚], 입 [ip̚]" }, ex: "앞 [ap̚], 밥 [pap̚]" },
      { char: "연음", read: "한국어", ipa: "[han.ɡu.ɡʌ]", rom: "han-gu-geo", tip: { ru: "Связывание: перед гласной (ㅇ) патчим переходит в начало следующего слога", uk: "Зв'язування: перед голосним (ㅇ) патчим переходить у початок наступного складу", en: "Liaison: coda consonant resyllabifies into the following vowel onset", ko: "뒤에 모음(ㅇ)이 오면 받침이 이어져 소리남: 한국어 [han.ɡu.ɡʌ]" }, ex: "한국어 [han.ɡu.ɡʌ], 이름이 [i.ɾɯ.mi]" },
      { char: "비음화", read: "한국말", ipa: "[han.ɡuŋ.mal]", rom: "han-gung-mal", tip: { ru: "Назализация: смычные [k̚, t̚, p̚] перед [n, m] переходят в носовые [ŋ, n, m]", uk: "Назалізація: зімкнені [k̚, t̚, p̚] перед [n, m] переходять у носові [ŋ, n, m]", en: "Nasalization: stops [k̚, t̚, p̚] before [n, m] assimilate to [ŋ, n, m]", ko: "받침 [k̚, t̚, p̚] + ㄴ/ㅁ → [ŋ, n, m]: 한국말 [han.ɡuŋ.mal]" }, ex: "한국말 [han.ɡuŋ.mal], 합니다 [ham.ni.da]" },
      { char: "격음화", read: "좋다", ipa: "[tɕo.tʰa]", rom: "jo-ta", tip: { ru: "Аспирация: слияние ㅎ с ㄱ/ㄷ/ㅂ/ㅈ даёт придыхательные [kʰ, tʰ, pʰ, tɕʰ]", uk: "Аспірація: злиття ㅎ із ㄱ/ㄷ/ㅂ/ㅈ дає придихові [kʰ, tʰ, pʰ, tɕʰ]", en: "Aspiration: ㅎ merges with ㄱ/ㄷ/ㅂ/ㅈ into [kʰ, tʰ, pʰ, tɕʰ]", ko: "ㅎ과 ㄱ/ㄷ/ㅂ/ㅈ이 만나 거센소리 [kʰ, tʰ, pʰ, tɕʰ]: 좋다 [tɕo.tʰa]" }, ex: "좋다 [tɕo.tʰa], 축하 [tɕʰu.kʰa]" }
    ]
  }
];
