// Gaga Korean v1.0 — Stage 0: Progressive Hangul & Pronunciation Course
// Order: 0-1 Vowels -> 0-2 Basic Consonants (+ Basic Builder) -> 0-3 Tense & Diphthongs (+ Full Builder) -> 0-4 Batchim (+ 3-Part Builder)
// Uses standard Korean IPA surface phonetic forms (no Cyrillic approximations).
window.GAGA_HANGUL = [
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
      ru: "8 чистых гласных (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ) + ㅑ ㅕ ㅛ ㅠ · Принцип ㅇ и IPA",
      uk: "8 чистих голосних (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ) + ㅑ ㅕ ㅛ ㅠ · Принцип ㅇ та IPA",
      en: "8 pure monophthongs (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ) + ㅑ ㅕ ㅛ ㅠ · ㅇ rule & IPA",
      ko: "단모음 8개 (ㅏ~ㅔ) + ㅑ ㅕ ㅛ ㅠ · 첫소리 ㅇ 원리 · IPA & 모음 발음 연습"
    },
    intro: {
      ru: "Принцип гласных в хангыле: гласная не пишется одна — перед ней ставится немой кружок ㅇ [∅]. Вертикальные гласные (ㅏ, ㅓ, ㅣ) пишутся справа от ㅇ (아), горизонтальные (ㅗ, ㅜ, ㅡ) — снизу (오).",
      uk: "Принцип голосних у хангилі: голосний не пишеться сам — перед ним ставиться німе коло ㅇ [∅]. Вертикальні голосні (ㅏ, ㅓ, ㅣ) пишуться праворуч від ㅇ (아), горизонтальні (ㅗ, ㅜ, ㅡ) — знизу (오).",
      en: "Hangul vowel rule: a vowel never stands alone—a silent placeholder ㅇ [∅] sits before it. Vertical vowels (ㅏ, ㅓ, ㅣ) go to the right (아); horizontal vowels (ㅗ, ㅜ, ㅡ) go underneath (오).",
      ko: "한글 모음의 원리: 모음은 혼자 쓰지 않고 소리가 없는 첫소리 ㅇ[∅]과 함께 씁니다. 세로 모음(ㅏ, ㅓ, ㅣ)은 오른쪽에(아), 가로 모음(ㅗ, ㅜ, ㅡ)은 아래에(오) 배치합니다."
    },
    aiCoachUrl: "vowels/index.html",
    builderMode: null,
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
    titleKo: "기본 자음 14개 (+ 글자 조합 연습)",
    title: {
      ru: "0-2. 14 базовых согласных (+ сборка слогов)",
      uk: "0-2. 14 базових приголосних (+ складання складів)",
      en: "0-2. 14 Basic Consonants (+ Syllable Practice)",
      ko: "0-2. 기본 자음 14개 (+ 글자 조합 연습)"
    },
    sub: {
      ru: "ㄱ~ㅎ · Принцип сложения [Согласная + Гласная] + конструктор слогов",
      uk: "ㄱ~ㅎ · Принцип поєднання [Приголосний + Голосний] + конструктор складів",
      en: "ㄱ~ㅎ · [Consonant + Vowel] block rule + interactive syllable builder",
      ko: "ㄱ~ㅎ IPA 표면형 · 자음+모음 결합 원리 · 글자 조합 연습 & 조립 미션"
    },
    intro: {
      ru: "Принцип сборки слога: согласная + вертикальная гласная = слева и справа (ㄱ + ㅏ = 가), согласная + горизонтальная гласная = сверху и снизу (ㄱ + ㅗ = 고). Попробуйте во вкладке «🧩 Сборка слогов»!",
      uk: "Принцип складання складу: приголосний + вертикальний голосний = зліва і справа (ㄱ + ㅏ = 가), приголосний + горизонтальний голосний = зверху і знизу (ㄱ + ㅗ = 고). Спробуйте у вкладці «🧩 Складання»!",
      en: "Syllable block rule: Consonant + vertical vowel = left & right (ㄱ + ㅏ = 가); Consonant + horizontal vowel = top & bottom (ㄱ + ㅗ = 고). Practice in the '🧩 Build Syllables' tab!",
      ko: "한글 결합 원리: 자음 + 세로 모음(ㅏ, ㅓ, ㅣ)은 좌우 결합(ㄱ + ㅏ = 가), 자음 + 가로 모음(ㅗ, ㅜ, ㅡ)은 상하 결합(ㄱ + ㅗ = 고)으로 글자가 됩니다. '🧩 글자 조합' 탭에서 직접 조립해 보세요!"
    },
    builderMode: "basic",
    missionPool: ["가", "나", "다", "라", "마", "바", "사", "자", "고", "노", "두", "무", "보", "수", "커", "파", "하", "기", "미", "어"],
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
      ru: "Часть 1: ㄲ ㄸ ㅃ ㅆ ㅉ · Часть 2: ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ + расширенная сборка",
      uk: "Частина 1: ㄲ ㄸ ㅃ ㅆ ㅉ · Частина 2: ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ + розширена збірка",
      en: "Part 1: Tense (ㄲ~ㅉ) · Part 2: Diphthongs (ㅒ~ㅢ) + 19×21 Syllable Practice",
      ko: "위: 쌍자음 5개 · 아래: 이중모음 9개 + 19×21 확장 글자 조합 연습"
    },
    intro: {
      ru: "Теперь объедините все 19 согласных и 21 гласную! При соединении с дифтонгами (ㅘ, ㅝ, ㅢ) согласная располагается в верхнем левом углу блока (과, 워, 의).",
      uk: "Тепер поєднайте всі 19 приголосних і 21 голосний! Із дифтонгами (ㅘ, ㅝ, ㅢ) приголосний стоїть у верхньому лівому куті блоку (과, 워, 의).",
      en: "Now combine all 19 consonants and 21 vowels! With compound diphthongs (ㅘ, ㅝ, ㅢ), the consonant sits in the top-left corner of the block (과, 워, 의).",
      ko: "이제 자음 19개와 모음 21개를 모두 결합해 보세요! 복합 이중모음(ㅘ, ㅝ, ㅢ)과 결합할 때는 자음이 글자의 왼쪽 위에 자리 잡습니다(과, 워, 의)."
    },
    builderMode: "extended",
    missionPool: ["까", "따", "빠", "싸", "짜", "과", "와", "워", "위", "왜", "예", "의", "쓰", "찌", "화"],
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
    titleKo: "받침 (16) & 겹받침 (11)",
    title: {
      ru: "0-4. Патчим (16) и двойной патчим (11)",
      uk: "0-4. Патчим (16) і подвійний патчим (11)",
      en: "0-4. Final Consonants (16) & Double Batchim (11)",
      ko: "0-4. 받침 (16) & 겹받침 (11)"
    },
    sub: {
      ru: "Все 27 финальных согласных (7 звуков) + 11 двойных патчимов · Пропись и сборка",
      uk: "Усі 27 фінальних приголосних (7 звуків) + 11 подвійних патчимів · Пропис і збірка",
      en: "All 27 codas (7 sounds) + 11 compound batchims · Tracing & 3-part Builder",
      ko: "받침 27개 전체(단일 16 + 겹받침 11) · 7대표음 · 자유 따라 쓰기 & 3단 조합기"
    },
    intro: {
      ru: "Принцип патчима: внизу слога может стоять 1 из 27 финальных согласных (16 одиночных + 11 двойных 겹받침), но на конце слога все они сводятся к 7 звукам: [k̚, n, t̚, l, m, p̚, ŋ].",
      uk: "Принцип патчима: внизу складу може стояти 1 із 27 фінальних приголосних (16 одиночних + 11 подвійних 겹받침), але в кінці складу всі вони зводяться до 7 звуків: [k̚, n, t̚, l, m, p̚, ŋ].",
      en: "Batchim principle: 27 final consonants (16 single + 11 double batchims) can appear at the bottom of a syllable, yet all neutralize to just 7 coda sounds: [k̚, n, t̚, l, m, p̚, ŋ].",
      ko: "받침 원리: 음절 맨 아래에는 총 27개 받침(단일 받침 16개 + 겹받침 11개)이 올 수 있으며, 끝소리에서는 7대표음 [k̚, n, t̚, l, m, p̚, ŋ]으로 발음됩니다."
    },
    builderMode: "batchim",
    missionPool: ["강", "밥", "산", "물", "집", "국", "달", "꽃", "닭", "삶", "값", "앉"],
    sections: [
      {
        heading: { ru: "PART 1 · 7 звуков патчима (все 16 одиночных)", uk: "PART 1 · 7 звуків патчима (усі 16 одиночних)", en: "PART 1 · 7 Representative Coda Sounds (16 Single Batchims)", ko: "PART 1 · 받침 7대표음 (단일 받침 16개 전체)" },
        items: [
          { char: "ㄱ·ㅋ·ㄲ", read: "부엌", ipa: "[-k̚]", rom: "-k", tip: { ru: "ㄱ, ㅋ, ㄲ в конце слога → нераскрытый [k̚]", uk: "ㄱ, ㅋ, ㄲ у кінці складу → нерозкритий [k̚]", en: "ㄱ, ㅋ, ㄲ neutralize to unreleased [k̚]", ko: "대표음 [k̚]: ㄱ, ㅋ, ㄲ → 부엌 [pu.ʌk̚], 밖 [pak̚]" }, ex: "부엌 [pu.ʌk̚], 밖 [pak̚]" },
          { char: "ㄴ", read: "산", ipa: "[-n]", rom: "-n", tip: { ru: "ㄴ в конце слога → альвеолярный носовой [n]", uk: "ㄴ у кінці складу → альвеолярний носовий [n]", en: "ㄴ remains alveolar nasal [n]", ko: "대표음 [n]: ㄴ → 산 [san], 눈 [nun]" }, ex: "산 [san], 눈 [nun]" },
          { char: "ㄷ·ㅌ·ㅅ·ㅆ·ㅈ·ㅊ·ㅎ", read: "꽃", ipa: "[-t̚]", rom: "-t", tip: { ru: "Все 7 букв (ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ) в конце слога → [t̚]", uk: "Усі 7 літер (ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ) у кінці складу → [t̚]", en: "All 7 letters (ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ) neutralize to [t̚]", ko: "대표음 [t̚]: ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ → 꽃 [k͈ot̚], 옷 [ot̚], 낮 [nat̚]" }, ex: "꽃 [k͈ot̚], 옷 [ot̚], 낮 [nat̚]" },
          { char: "ㄹ", read: "물", ipa: "[-l]", rom: "-l", tip: { ru: "ㄹ в конце слога → боковой сонант [l] (НЕ [ɾ])", uk: "ㄹ у кінці складу → боковий сонант [l] (НЕ [ɾ])", en: "ㄹ in coda is always lateral [l] (never tap [ɾ])", ko: "대표음 [l]: ㄹ → 물 [mul], 달 [tal]" }, ex: "물 [mul], 달 [tal]" },
          { char: "ㅁ", read: "밤", ipa: "[-m]", rom: "-m", tip: { ru: "ㅁ в конце слога → губно-губной носовой [m]", uk: "ㅁ у кінці складу → губно-губний носовий [m]", en: "ㅁ remains bilabial nasal [m]", ko: "대표음 [m]: ㅁ → 밤 [pam], 마음 [ma.ɯm]" }, ex: "밤 [pam], 마음 [ma.ɯm]" },
          { char: "ㅂ·ㅍ", read: "앞", ipa: "[-p̚]", rom: "-p", tip: { ru: "ㅂ, ㅍ в конце слога → нераскрытый [p̚]", uk: "ㅂ, ㅍ у кінці складу → нерозкритий [p̚]", en: "ㅂ, ㅍ neutralize to unreleased [p̚]", ko: "대표음 [p̚]: ㅂ, ㅍ → 앞 [ap̚], 밥 [pap̚]" }, ex: "앞 [ap̚], 밥 [pap̚]" },
          { char: "ㅇ", read: "강", ipa: "[-ŋ]", rom: "-ng", tip: { ru: "ㅇ в конце слога → велярный носовой [ŋ]", uk: "ㅇ у кінці складу → велярний носовий [ŋ]", en: "ㅇ in coda is velar nasal [ŋ]", ko: "대표음 [ŋ]: ㅇ → 강 [kaŋ], 방 [paŋ]" }, ex: "강 [kaŋ], 방 [paŋ]" }
        ]
      },
      {
        heading: { ru: "PART 2 · 겹받침 — 11 двойных патчимов (Упрощение кластеров)", uk: "PART 2 · 겹받침 — 11 подвійних патчимів (Спрощення кластерів)", en: "PART 2 · 11 Compound Batchims (겹받침)", ko: "PART 2 · 겹받침 11개 (자음군 단순화)" },
        items: [
          { char: "ㄳ", read: "넋", ipa: "[-k̚]", rom: "-k", tip: { ru: "Читается первый согласный ㄱ [k̚] (перед гласной ㅅ переходит в ㅆ)", uk: "Читається перший приголосний ㄱ [k̚]", en: "First consonant ㄱ [k̚] is pronounced", ko: "앞 자음 ㄱ [k̚] 발음 (넋 [nʌk̚])" }, ex: "넋 [nʌk̚]" },
          { char: "ㄵ", read: "앉다", ipa: "[-n]", rom: "-n", tip: { ru: "Читается первый согласный ㄴ [n]: 앉다 [an.t͈a]", uk: "Читається перший приголосний ㄴ [n]: 앉다 [an.t͈a]", en: "First consonant ㄴ [n] is pronounced: 앉다 [an.t͈a]", ko: "앞 자음 ㄴ [n] 발음 (앉다 [an.t͈a], 앉아요 [an.dʑa.jo])" }, ex: "앉다 [an.t͈a]" },
          { char: "ㄶ", read: "많다", ipa: "[-n]", rom: "-n", tip: { ru: "ㄴ [n] + ㅎ вызывает придыхание следующего согласного: 많다 [man.tʰa]", uk: "ㄴ [n] + ㅎ викликає придих наступного приголосного: 많다 [man.tʰa]", en: "ㄴ [n] pronounced; ㅎ aspirates following ㄱ/ㄷ/ㅈ: 많다 [man.tʰa]", ko: "앞 자음 ㄴ + 뒤 자음 거센소리화 (많다 [man.tʰa])" }, ex: "많다 [man.tʰa], 괜찮다 [kwɛn.tɕʰan.tʰa]" },
          { char: "ㄺ", read: "닭", ipa: "[-k̚]", rom: "-k", tip: { ru: "Читается ВТОРОЙ согласный ㄱ [k̚] (닭 [tak̚]), но перед ㄱ читается ㄹ (맑고 [mal.k͈o])", uk: "Читається ДРУГИЙ приголосний ㄱ [k̚] (닭 [tak̚]), але перед ㄱ — ㄹ", en: "SECOND consonant ㄱ [k̚] pronounced (닭 [tak̚]), except [l] before ㄱ", ko: "뒤 자음 ㄱ [k̚] 발음 (닭 [tak̚], 읽다 [ik̚.t͈a] / 예외: 읽고 [il.k͈o])" }, ex: "닭 [tak̚], 읽다 [ik̚.t͈a]" },
          { char: "ㄻ", read: "삶", ipa: "[-m]", rom: "-m", tip: { ru: "Читается ВТОРОЙ согласный ㅁ [m]: 삶 [sam], 젊다 [tɕʌm.t͈a]", uk: "Читається ДРУГИЙ приголосний ㅁ [m]: 삶 [sam], 젊다 [tɕʌm.t͈a]", en: "SECOND consonant ㅁ [m] is pronounced: 삶 [sam], 젊다 [tɕʌm.t͈a]", ko: "뒤 자음 ㅁ [m] 발음 (삶 [sam], 젊다 [tɕʌm.t͈a])" }, ex: "삶 [sam], 젊다 [tɕʌm.t͈a]" },
          { char: "ㄼ", read: "여덟", ipa: "[-l / -p̚]", rom: "-l / -p", tip: { ru: "Обычно первый ㄹ [l] (여덟 [jʌ.dʌl], 넓다 [nʌl.t͈a]), исключение: 밟다 [pap̚.t͈a]", uk: "Зазвичай перший ㄹ [l] (여덟 [jʌ.dʌl]), виняток: 밟다 [pap̚.t͈a]", en: "Usually first ㄹ [l] (여덟 [jʌ.dʌl]), exception: 밟다 [pap̚.t͈a]", ko: "원칙 앞 자음 ㄹ [l] (여덟 [jʌ.dʌl], 넓다 [nʌl.t͈a] / 예외: 밟다 [pap̚.t͈a])" }, ex: "여덟 [jʌ.dʌl], 넓다 [nʌl.t͈a]" },
          { char: "ㄽ", read: "외곬", ipa: "[-l]", rom: "-l", tip: { ru: "Читается первый согласный ㄹ [l]", uk: "Читається перший приголосний ㄹ [l]", en: "First consonant ㄹ [l] is pronounced", ko: "앞 자음 ㄹ [l] 발음 (외곬 [we.ɡol])" }, ex: "외곬 [we.ɡol]" },
          { char: "ㄾ", read: "핥다", ipa: "[-l]", rom: "-l", tip: { ru: "Читается первый согласный ㄹ [l]: 핥다 [hal.t͈a]", uk: "Читається перший приголосний ㄹ [l]: 핥다 [hal.t͈a]", en: "First consonant ㄹ [l] is pronounced: 핥다 [hal.t͈a]", ko: "앞 자음 ㄹ [l] 발음 (핥다 [hal.t͈a])" }, ex: "핥다 [hal.t͈a]" },
          { char: "ㄿ", read: "읊다", ipa: "[-p̚]", rom: "-p", tip: { ru: "Читается ВТОРОЙ согласный ㅍ → [p̚]: 읊다 [ɯp̚.t͈a]", uk: "Читається ДРУГИЙ приголосний ㅍ → [p̚]: 읊다 [ɯp̚.t͈a]", en: "SECOND consonant ㅍ → [p̚] is pronounced: 읊다 [ɯp̚.t͈a]", ko: "뒤 자음 ㅍ → [p̚] 발음 (읊다 [ɯp̚.t͈a])" }, ex: "읊다 [ɯp̚.t͈a]" },
          { char: "ㅀ", read: "싫다", ipa: "[-l]", rom: "-l", tip: { ru: "ㄹ [l] + ㅎ вызывает придыхание следующего согласного: 싫다 [ɕil.tʰa]", uk: "ㄹ [l] + ㅎ викликає придих наступного приголосного: 싫다 [ɕil.tʰa]", en: "ㄹ [l] pronounced; ㅎ aspirates following ㄱ/ㄷ/ㅈ: 싫다 [ɕil.tʰa]", ko: "앞 자음 ㄹ + 뒤 자음 거센소리화 (싫다 [ɕil.tʰa], 잃다 [il.tʰa])" }, ex: "싫다 [ɕil.tʰa], 잃다 [il.tʰa]" },
          { char: "ㅄ", read: "값", ipa: "[-p̚]", rom: "-p", tip: { ru: "Читается первый согласный ㅂ [p̚]: 값 [kap̚], 없다 [ʌp̚.t͈a]", uk: "Читається перший приголосний ㅂ [p̚]: 값 [kap̚], 없다 [ʌp̚.t͈a]", en: "First consonant ㅂ [p̚] is pronounced: 값 [kap̚], 없다 [ʌp̚.t͈a]", ko: "앞 자음 ㅂ [p̚] 발음 (값 [kap̚], 없다 [ʌp̚.t͈a])" }, ex: "값 [kap̚], 없다 [ʌp̚.t͈a]" }
        ]
      }
    ],
    items: []
  },
  {
    id: "hg_phonology",
    num: "0-5",
    titleKo: "기초 음운 변동",
    title: {
      ru: "0-5. Базовые фонетические изменения",
      uk: "0-5. Базові фонетичні зміни",
      en: "0-5. Basic Sound Changes",
      ko: "0-5. 기초 음운 변동"
    },
    sub: {
      ru: "4 раздела (32 примера): связывание, назализация, усиление, аспирация",
      uk: "4 розділи (32 приклади): зв'язування, назалізація, посилення, аспірація",
      en: "4 structured parts (32 words): liaison, nasalization, tensification, aspiration",
      ko: "4개 파트(32개 실전 단어): 연음 · 비음화 · 경음화 · 격음화 & 발음 퀴즈"
    },
    intro: {
      ru: "Здесь собраны 4 базовых правила, без которых трудно читать корейские слова. Более тонкие фонетические правила мы будем подробно изучать на начальном, среднем и продвинутом уровнях.",
      uk: "Тут зібрано 4 базові правила, без яких важко читати корейські слова. Тонші фонетичні правила ми детально вивчатимемо на початковому, середньому та просунутому рівнях.",
      en: "Here are the 4 starter sound-change rules you need right away to read natural Korean. Deeper phonological rules are introduced step-by-step across Beginner, Intermediate, and Advanced lessons.",
      ko: "여기서는 한국어를 자연스럽게 읽기 위해 꼭 필요한 기초 음운 변동 4가지만 먼저 익힙니다. 세부·심화 음운 변동은 초급·중급·고급 각 단원에서 어휘와 함께 단계별로 다룹니다."
    },
    builderMode: null,
    hideTrace: true,
    phonologyQuiz: true,
    partTabs: true,
    sections: [
      {
        tabLabel: { ru: "PART 1 · 연음 (Связывание)", uk: "PART 1 · 연음 (Зв'язування)", en: "PART 1 · 연음 (Liaison)", ko: "PART 1 · 연음" },
        ruleDesc: {
          ru: "Когда после слога с патчимом идёт слог на гласную (ㅇ), патчим переходит в начало следующего слога и звучит связно.",
          uk: "Коли після складу з патчимом іде склад на голосний (ㅇ), патчим переходить у початок наступного складу.",
          en: "When a syllable with a final consonant is followed by a vowel (ㅇ), the final consonant carries over into the next syllable.",
          ko: "받침 뒤에 모음(ㅇ)이 오면 받침이 뒤 음절의 첫소리로 그대로 이어져 발음됩니다. (예: 한국어 → [한구거])"
        },
        heading: { ru: "PART 1 · 연음 — Связывание (патчим + гласная ㅇ)", uk: "PART 1 · 연음 — Зв'язування (патчим + голосний ㅇ)", en: "PART 1 · Liaison (연음: Batchim + Vowel ㅇ)", ko: "PART 1 · 연음 (받침 + 모음 ㅇ → 이어서 발음)" },
        items: [
          { char: "한국어", read: "한국어", spoken: "[한구거]", distractors: ["[한국어]", "[한궁어]"], ipa: "[han.ɡu.ɡʌ]", rom: "han-gu-geo", tip: { ru: "Патчим ㄱ переходит в слог 어 → [한구거]", uk: "Патчим ㄱ переходить у склад 어 → [한구거]", en: "Final ㄱ moves into 어 → [한구거]", ko: "받침 ㄱ이 뒤 모음 어로 이어짐 → [한구거]" }, ex: "한국어를 공부해요." },
          { char: "이름이", read: "이름이", spoken: "[이르미]", distractors: ["[이름이]", "[이른이]"], ipa: "[i.ɾɯ.mi]", rom: "i-reu-mi", tip: { ru: "Патчим ㅁ переходит в 이 → [이르미]", uk: "Патчим ㅁ переходить в 이 → [이르미]", en: "Final ㅁ moves into 이 → [이르미]", ko: "받침 ㅁ이 뒤 모음 이로 이어짐 → [이르미]" }, ex: "이름이 뭐예요?" },
          { char: "음악", read: "음악", spoken: "[으막]", distractors: ["[음악]", "[은막]"], ipa: "[ɯ.mak̚]", rom: "eu-mak", tip: { ru: "Патчим ㅁ переходит в 악 → [으막]", uk: "Патчим ㅁ переходить в 악 → [으막]", en: "Final ㅁ moves into 악 → [으막]", ko: "받침 ㅁ이 뒤 모음 악으로 이어짐 → [으막]" }, ex: "음악을 들어요." },
          { char: "먹어요", read: "먹어요", spoken: "[머거요]", distractors: ["[먹어요]", "[멍어요]"], ipa: "[mʌ.ɡʌ.jo]", rom: "meo-geo-yo", tip: { ru: "Патчим ㄱ переходит в 어 → [머거요]", uk: "Патчим ㄱ переходить в 어 → [머거요]", en: "Final ㄱ moves into 어 → [머거요]", ko: "받침 ㄱ이 뒤 모음 어로 이어짐 → [머거요]" }, ex: "점심을 먹어요." },
          { char: "집에", read: "집에", spoken: "[지베]", distractors: ["[집에]", "[짐에]"], ipa: "[tɕi.be]", rom: "ji-be", tip: { ru: "Патчим ㅂ переходит в 에 и озвончается [b] → [지베]", uk: "Патчим ㅂ переходить у 에 й одзвінчується [b] → [지베]", en: "Final ㅂ moves into 에 and voices to [b] → [지베]", ko: "받침 ㅂ이 뒤 모음 에로 이어짐 → [지베]" }, ex: "지금 집에 가요." },
          { char: "책이", read: "책이", spoken: "[채기]", distractors: ["[책이]", "[챙이]"], ipa: "[tɕʰɛ.ɡi]", rom: "chae-gi", tip: { ru: "Патчим ㄱ переходит в 이 [ɡ] → [채기]", uk: "Патчим ㄱ переходить у 이 [ɡ] → [채기]", en: "Final ㄱ moves into 이 [ɡ] → [채기]", ko: "받침 ㄱ이 뒤 모음 이로 이어짐 → [채기]" }, ex: "이 책이 재미있어요." },
          { char: "물이", read: "물이", spoken: "[무리]", distractors: ["[물이]", "[물리]"], ipa: "[mu.ɾi]", rom: "mu-ri", tip: { ru: "Патчим ㄹ [l] перед гласной переходит в одноударный [ɾ] → [무리]", uk: "Патчим ㄹ [l] перед голосним переходить в одноударний [ɾ] → [무리]", en: "Final ㄹ [l] shifts to tap [ɾ] before 이 → [무리]", ko: "받침 ㄹ이 뒤 모음 이로 이어져 탄설음 [ɾ] → [무리]" }, ex: "물이 아주 시원해요." },
          { char: "꽃이", read: "꽃이", spoken: "[꼬치]", distractors: ["[꼬디]", "[꼬시]"], ipa: "[k͈o.tɕʰi]", rom: "kko-chi", tip: { ru: "Перед гласной патчим ㅊ НЕ упрощается в ㄷ, а переходит целиком → [꼬치]", uk: "Перед голосним патчим ㅊ НЕ спрощується в ㄷ, а переходить цілком → [꼬치]", en: "Before a vowel, final ㅊ does not neutralize; it carries over → [꼬치]", ko: "받침 ㅊ이 모음 앞에서 본래 소리 그대로 이어짐 → [꼬치]" }, ex: "공원에 꽃이 예쁘게 피었어요." }
        ]
      },
      {
        tabLabel: { ru: "PART 2 · 비음화 (Назализация)", uk: "PART 2 · 비음화 (Назалізація)", en: "PART 2 · 비음화 (Nasalization)", ko: "PART 2 · 비음화" },
        ruleDesc: {
          ru: "Патчимы ㄱ [k̚], ㄷ [t̚], ㅂ [p̚] перед носовыми ㄴ/ㅁ смягчаются и сами становятся носовыми: ㄱ→ㅇ [ŋ], ㄷ→ㄴ [n], ㅂ→ㅁ [m].",
          uk: "Патчими ㄱ [k̚], ㄷ [t̚], ㅂ [p̚] перед носовими ㄴ/ㅁ самі стають носовими: ㄱ→ㅇ [ŋ], ㄷ→ㄴ [n], ㅂ→ㅁ [m].",
          en: "Final stops ㄱ [k̚], ㄷ [t̚], ㅂ [p̚] before nasal ㄴ/ㅁ assimilate into nasals: ㄱ→ㅇ [ŋ], ㄷ→ㄴ [n], ㅂ→ㅁ [m].",
          ko: "받침 ㄱ·ㄷ·ㅂ 뒤에 비음(ㄴ·ㅁ)이 오면 발음을 편하게 하기 위해 ㄱ→ㅇ[ŋ], ㄷ→ㄴ[n], ㅂ→ㅁ[m]으로 바뀝니다."
        },
        heading: { ru: "PART 2 · 비음화 — Назализация ([k̚, t̚, p̚] + ㄴ/ㅁ → [ŋ, n, m])", uk: "PART 2 · 비음화 — Назалізація ([k̚, t̚, p̚] + ㄴ/ㅁ → [ŋ, n, m])", en: "PART 2 · Nasalization (비음화: ㄱ/ㄷ/ㅂ + ㄴ/ㅁ)", ko: "PART 2 · 비음화 (받침 ㄱ·ㄷ·ㅂ + ㄴ·ㅁ → ㅇ·ㄴ·ㅁ)" },
        items: [
          { char: "한국말", read: "한국말", spoken: "[한궁말]", distractors: ["[한국말]", "[한군말]"], ipa: "[han.ɡuŋ.mal]", rom: "han-gung-mal", tip: { ru: "ㄱ перед ㅁ становится носовым ㅇ [ŋ] → [한궁말]", uk: "ㄱ перед ㅁ стає носовим ㅇ [ŋ] → [한궁말]", en: "ㄱ before ㅁ assimilates to ㅇ [ŋ] → [한궁말]", ko: "받침 ㄱ + ㅁ → ㅇ [ŋ] → [한궁말]" }, ex: "한국말을 잘해요." },
          { char: "합니다", read: "합니다", spoken: "[함니다]", distractors: ["[합니다]", "[한니다]"], ipa: "[ham.ni.da]", rom: "ham-ni-da", tip: { ru: "ㅂ перед ㄴ становится носовым ㅁ [m] → [함니다]", uk: "ㅂ перед ㄴ стає носовим ㅁ [m] → [함니다]", en: "ㅂ before ㄴ assimilates to ㅁ [m] → [함니다]", ko: "받침 ㅂ + ㄴ → ㅁ [m] → [함니다]" }, ex: "감사합니다!" },
          { char: "작년", read: "작년", spoken: "[장년]", distractors: ["[작년]", "[잔년]"], ipa: "[tɕaŋ.njʌn]", rom: "jang-nyeon", tip: { ru: "ㄱ перед ㄴ становится ㅇ [ŋ] → [장년]", uk: "ㄱ перед ㄴ стає ㅇ [ŋ] → [장년]", en: "ㄱ before ㄴ assimilates to ㅇ [ŋ] → [장년]", ko: "받침 ㄱ + ㄴ → ㅇ [ŋ] → [장년]" }, ex: "작년에 서울에 갔어요." },
          { char: "학년", read: "학년", spoken: "[항년]", distractors: ["[학년]", "[한년]"], ipa: "[haŋ.njʌn]", rom: "hang-nyeon", tip: { ru: "ㄱ перед ㄴ становится ㅇ [ŋ] → [항년]", uk: "ㄱ перед ㄴ стає ㅇ [ŋ] → [항년]", en: "ㄱ before ㄴ assimilates to ㅇ [ŋ] → [항년]", ko: "받침 ㄱ + ㄴ → ㅇ [ŋ] → [항년]" }, ex: "저는 2학년이에요." },
          { char: "국물", read: "국물", spoken: "[궁물]", distractors: ["[국물]", "[군물]"], ipa: "[kuŋ.mul]", rom: "gung-mul", tip: { ru: "ㄱ перед ㅁ становится ㅇ [ŋ] → [궁물]", uk: "ㄱ перед ㅁ стає ㅇ [ŋ] → [궁물]", en: "ㄱ before ㅁ assimilates to ㅇ [ŋ] → [궁물]", ko: "받침 ㄱ + ㅁ → ㅇ [ŋ] → [궁물]" }, ex: "김치찌개 국물이 맛있어요." },
          { char: "받는", read: "받는", spoken: "[반는]", distractors: ["[받는]", "[밤는]"], ipa: "[pan.nɯn]", rom: "ban-neun", tip: { ru: "ㄷ перед ㄴ становится носовым ㄴ [n] → [반는]", uk: "ㄷ перед ㄴ стає носовим ㄴ [n] → [반는]", en: "ㄷ before ㄴ assimilates to ㄴ [n] → [반는]", ko: "받침 ㄷ + ㄴ → ㄴ [n] → [반는]" }, ex: "선물을 받는 기분이 좋아요." },
          { char: "입문", read: "입문", spoken: "[임문]", distractors: ["[입문]", "[인문]"], ipa: "[im.mun]", rom: "im-mun", tip: { ru: "ㅂ перед ㅁ становится носовым ㅁ [m] → [임문]", uk: "ㅂ перед ㅁ стає носовим ㅁ [m] → [임문]", en: "ㅂ before ㅁ assimilates to ㅁ [m] → [임문]", ko: "받침 ㅂ + ㅁ → ㅁ [m] → [임문]" }, ex: "한국어 입문 과정이에요." },
          { char: "있는", read: "있는", spoken: "[인는]", distractors: ["[있는]", "[이쓰는]"], ipa: "[in.nɯn]", rom: "in-neun", tip: { ru: "ㅆ → [t̚], затем перед ㄴ переходит в ㄴ [n] → [인는]", uk: "ㅆ → [t̚], потім перед ㄴ переходить у ㄴ [n] → [인는]", en: "ㅆ neutralizes to [t̚], then nasalizes to ㄴ before ㄴ → [인는]", ko: "받침 ㅆ→ㄷ + ㄴ → ㄴ [n] → [인는]" }, ex: "책상 위에 있는 책이에요." }
        ]
      },
      {
        tabLabel: { ru: "PART 3 · 경음화 (Усиление)", uk: "PART 3 · 경음화 (Посилення)", en: "PART 3 · 경음화 (Tensification)", ko: "PART 3 · 경음화" },
        ruleDesc: {
          ru: "После патчимов ㄱ [k̚], ㄷ [t̚], ㅂ [p̚] следующие согласные ㄱ, ㄷ, ㅂ, ㅅ, ㅈ произносятся напряжённо (как ㄲ, ㄸ, ㅃ, ㅆ, ㅉ).",
          uk: "Після патчимів ㄱ [k̚], ㄷ [t̚], ㅂ [p̚] наступні приголосні ㄱ, ㄷ, ㅂ, ㅅ, ㅈ вимовляються напружено (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ).",
          en: "After final stops ㄱ [k̚], ㄷ [t̚], ㅂ [p̚], following plain consonants ㄱ, ㄷ, ㅂ, ㅅ, ㅈ become tense (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ).",
          ko: "받침 ㄱ·ㄷ·ㅂ 뒤에 오는 예사소리(ㄱ·ㄷ·ㅂ·ㅅ·ㅈ)가 된소리(ㄲ·ㄸ·ㅃ·ㅆ·ㅉ)로 강하게 발음됩니다."
        },
        heading: { ru: "PART 3 · 경음화 — Усиление ([k̚, t̚, p̚] + ㄱ/ㄷ/ㅂ/ㅅ/ㅈ)", uk: "PART 3 · 경음화 — Посилення ([k̚, t̚, p̚] + ㄱ/ㄷ/ㅂ/ㅅ/ㅈ)", en: "PART 3 · Tensification (경음화: ㄱ/ㄷ/ㅂ + ㄱ/ㄷ/ㅂ/ㅅ/ㅈ)", ko: "PART 3 · 경음화 (받침 ㄱ·ㄷ·ㅂ 뒤 예사소리 → 된소리)" },
        items: [
          { char: "학교", read: "학교", spoken: "[학꾜]", distractors: ["[학교]", "[항교]"], ipa: "[hak̚.k͈jo]", rom: "hak-kkyo", tip: { ru: "ㄱ после патчима ㄱ усиливается в ㄲ → [학꾜]", uk: "ㄱ після патчима ㄱ посилюється в ㄲ → [학꾜]", en: "ㄱ after final ㄱ becomes tense ㄲ → [학꾜]", ko: "받침 ㄱ + ㄱ → ㄲ [k͈] → [학꾜]" }, ex: "아침에 학교에 가요." },
          { char: "식당", read: "식당", spoken: "[식땅]", distractors: ["[식당]", "[싱당]"], ipa: "[ɕik̚.t͈aŋ]", rom: "sik-ttang", tip: { ru: "ㄷ после патчима ㄱ усиливается в ㄸ → [식땅]", uk: "ㄷ після патчима ㄱ посилюється в ㄸ → [식땅]", en: "ㄷ after final ㄱ becomes tense ㄸ → [식땅]", ko: "받침 ㄱ + ㄷ → ㄸ [t͈] → [식땅]" }, ex: "학교 앞 식당이 맛있어요." },
          { char: "학생", read: "학생", spoken: "[학쌩]", distractors: ["[학생]", "[항생]"], ipa: "[hak̚.s͈ɛŋ]", rom: "hak-ssaeng", tip: { ru: "ㅅ после патчима ㄱ усиливается в ㅆ → [학쌩]", uk: "ㅅ після патчима ㄱ посилюється в ㅆ → [학쌩]", en: "ㅅ after final ㄱ becomes tense ㅆ → [학쌩]", ko: "받침 ㄱ + ㅅ → ㅆ [s͈] → [학쌩]" }, ex: "저는 한국어 학생이에요." },
          { char: "국밥", read: "국밥", spoken: "[국빱]", distractors: ["[국밥]", "[궁밥]"], ipa: "[kuk̚.p͈ap̚]", rom: "guk-ppap", tip: { ru: "ㅂ после патчима ㄱ усиливается в ㅃ → [국빱]", uk: "ㅂ після патчима ㄱ посилюється в ㅃ → [국빱]", en: "ㅂ after final ㄱ becomes tense ㅃ → [국빱]", ko: "받침 ㄱ + ㅂ → ㅃ [p͈] → [국빱]" }, ex: "따뜻한 국밥을 먹어요." },
          { char: "숙제", read: "숙제", spoken: "[숙쩨]", distractors: ["[숙제]", "[숭제]"], ipa: "[suk̚.tɕ͈e]", rom: "suk-jje", tip: { ru: "ㅈ после патчима ㄱ усиливается в ㅉ → [숙쩨]", uk: "ㅈ після патчима ㄱ посилюється в ㅉ → [숙쩨]", en: "ㅈ after final ㄱ becomes tense ㅉ → [숙쩨]", ko: "받침 ㄱ + ㅈ → ㅉ [tɕ͈] → [숙쩨]" }, ex: "한국어 숙제를 다 했어요." },
          { char: "잡지", read: "잡지", spoken: "[잡찌]", distractors: ["[잡지]", "[잠지]"], ipa: "[tɕap̚.tɕ͈i]", rom: "jap-jji", tip: { ru: "ㅈ после патчима ㅂ усиливается в ㅉ → [잡찌]", uk: "ㅈ після патчима ㅂ посилюється в ㅉ → [잡찌]", en: "ㅈ after final ㅂ becomes tense ㅉ → [잡찌]", ko: "받침 ㅂ + ㅈ → ㅉ [tɕ͈] → [잡찌]" }, ex: "카페에서 잡지를 읽어요." },
          { char: "듣고", read: "듣고", spoken: "[듣꼬]", distractors: ["[듣고]", "[든고]"], ipa: "[tɯt̚.k͈o]", rom: "deut-kko", tip: { ru: "ㄱ после патчима ㄷ усиливается в ㄲ → [듣꼬]", uk: "ㄱ після патчима ㄷ посилюється в ㄲ → [듣꼬]", en: "ㄱ after final ㄷ becomes tense ㄲ → [듣꼬]", ko: "받침 ㄷ + ㄱ → ㄲ [k͈] → [듣꼬]" }, ex: "음악을 듣고 있어요." },
          { char: "약속", read: "약속", spoken: "[약쏙]", distractors: ["[약속]", "[양속]"], ipa: "[jak̚.s͈ok̚]", rom: "yak-ssok", tip: { ru: "ㅅ после патчима ㄱ усиливается в ㅆ → [약쏙]", uk: "ㅅ після патчима ㄱ посилюється в ㅆ → [약쏙]", en: "ㅅ after final ㄱ becomes tense ㅆ → [약쏙]", ko: "받침 ㄱ + ㅅ → ㅆ [s͈] → [약쏙]" }, ex: "주말에 친구와 약속이 있어요." }
        ]
      },
      {
        tabLabel: { ru: "PART 4 · 격음화 (Аспирация)", uk: "PART 4 · 격음화 (Аспірація)", en: "PART 4 · 격음화 (Aspiration)", ko: "PART 4 · 격음화" },
        ruleDesc: {
          ru: "Когда ㅎ встречается с ㄱ, ㄷ, ㅂ или ㅈ (в любом порядке), они сливаются в придыхательный звук: ㅋ [kʰ], ㅌ [tʰ], ㅍ [pʰ], ㅊ [tɕʰ].",
          uk: "Коли ㅎ зустрічається з ㄱ, ㄷ, ㅂ або ㅈ (у будь-якому порядку), вони зливаються у придиховий звук: ㅋ, ㅌ, ㅍ, ㅊ.",
          en: "Whenever ㅎ meets ㄱ, ㄷ, ㅂ, or ㅈ (in either order), they merge into an aspirated consonant: ㅋ [kʰ], ㅌ [tʰ], ㅍ [pʰ], ㅊ [tɕʰ].",
          ko: "ㅎ과 예사소리(ㄱ·ㄷ·ㅂ·ㅈ)가 앞뒤로 만나면 두 소리가 합쳐져 거센소리(ㅋ·ㅌ·ㅍ·ㅊ)로 발음됩니다."
        },
        heading: { ru: "PART 4 · 격음화 — Аспирация (ㅎ + ㄱ/ㄷ/ㅂ/ㅈ → ㅋ/ㅌ/ㅍ/ㅊ)", uk: "PART 4 · 격음화 — Аспірація (ㅎ + ㄱ/ㄷ/ㅂ/ㅈ → ㅋ/ㅌ/ㅍ/ㅊ)", en: "PART 4 · Aspiration (격음화: ㅎ + ㄱ/ㄷ/ㅂ/ㅈ)", ko: "PART 4 · 격음화 (ㅎ + ㄱ·ㄷ·ㅂ·ㅈ → ㅋ·ㅌ·ㅍ·ㅊ)" },
        items: [
          { char: "좋다", read: "좋다", spoken: "[조타]", distractors: ["[좋다]", "[조따]"], ipa: "[tɕo.tʰa]", rom: "jo-ta", tip: { ru: "ㅎ + ㄷ сливаются в придыхательный ㅌ [tʰ] → [조타]", uk: "ㅎ + ㄷ зливаються у придиховий ㅌ [tʰ] → [조타]", en: "ㅎ + ㄷ merge into aspirated ㅌ [tʰ] → [조타]", ko: "받침 ㅎ + ㄷ → ㅌ [tʰ] → [조타]" }, ex: "오늘 날씨가 정말 좋다!" },
          { char: "축하", read: "축하", spoken: "[추카]", distractors: ["[축하]", "[충하]"], ipa: "[tɕʰu.kʰa]", rom: "chu-ka", tip: { ru: "ㄱ + ㅎ сливаются в придыхательный ㅋ [kʰ] → [추카]", uk: "ㄱ + ㅎ зливаються у придиховий ㅋ [kʰ] → [추카]", en: "ㄱ + ㅎ merge into aspirated ㅋ [kʰ] → [추카]", ko: "받침 ㄱ + ㅎ → ㅋ [kʰ] → [추카]" }, ex: "생일 축하해요!" },
          { char: "많다", read: "많다", spoken: "[만타]", distractors: ["[만다]", "[만따]"], ipa: "[man.tʰa]", rom: "man-ta", tip: { ru: "ㅎ (в ㄶ) + ㄷ → ㅌ [tʰ] → [만타]", uk: "ㅎ (в ㄶ) + ㄷ → ㅌ [tʰ] → [만타]", en: "ㅎ (in ㄶ) + ㄷ → aspirated ㅌ [tʰ] → [만타]", ko: "겹받침 ㄶ의 ㅎ + ㄷ → ㅌ [tʰ] → [만타]" }, ex: "할 일이 정말 많다." },
          { char: "입학", read: "입학", spoken: "[이팍]", distractors: ["[입학]", "[임학]"], ipa: "[i.pʰak̚]", rom: "i-pak", tip: { ru: "ㅂ + ㅎ сливаются в придыхательный ㅍ [pʰ] → [이팍]", uk: "ㅂ + ㅎ зливаються у придиховий ㅍ [pʰ] → [이팍]", en: "ㅂ + ㅎ merge into aspirated ㅍ [pʰ] → [이팍]", ko: "받침 ㅂ + ㅎ → ㅍ [pʰ] → [이팍]" }, ex: "3월에 대학교에 입학해요." },
          { char: "백화점", read: "백화점", spoken: "[배콰점]", distractors: ["[백화점]", "[뱅화점]"], ipa: "[pɛ.kʰwa.dʑʌm]", rom: "bae-kwa-jeom", tip: { ru: "ㄱ + ㅎ сливаются в ㅋ [kʰ] → [배콰점]", uk: "ㄱ + ㅎ зливаються у ㅋ [kʰ] → [배콰점]", en: "ㄱ + ㅎ merge into ㅋ [kʰ] → [배콰점]", ko: "받침 ㄱ + ㅎ → ㅋ [kʰ] → [배콰점]" }, ex: "백화점에서 선물을 샀어요." },
          { char: "어떻게", read: "어떻게", spoken: "[어떠케]", distractors: ["[어떠게]", "[어떡게]"], ipa: "[ʌ.t͈ʌ.kʰe]", rom: "eo-tteo-ke", tip: { ru: "ㅎ + ㄱ сливаются в ㅋ [kʰ] → [어떠케]", uk: "ㅎ + ㄱ зливаються у ㅋ [kʰ] → [어떠케]", en: "ㅎ + ㄱ merge into ㅋ [kʰ] → [어떠케]", ko: "받침 ㅎ + ㄱ → ㅋ [kʰ] → [어떠케]" }, ex: "여기까지 어떻게 왔어요?" },
          { char: "놓고", read: "놓고", spoken: "[노코]", distractors: ["[노고]", "[노꼬]"], ipa: "[no.kʰo]", rom: "no-ko", tip: { ru: "ㅎ + ㄱ сливаются в ㅋ [kʰ] → [노코]", uk: "ㅎ + ㄱ зливаються у ㅋ [kʰ] → [노코]", en: "ㅎ + ㄱ merge into ㅋ [kʰ] → [노코]", ko: "받침 ㅎ + ㄱ → ㅋ [kʰ] → [노코]" }, ex: "가방을 의자 위에 놓고 왔어요." },
          { char: "싫지", read: "싫지", spoken: "[실치]", distractors: ["[실지]", "[실찌]"], ipa: "[ɕil.tɕʰi]", rom: "sil-chi", tip: { ru: "ㅎ (в ㅀ) + ㅈ сливаются в ㅊ [tɕʰ] → [실치]", uk: "ㅎ (в ㅀ) + ㅈ зливаються у ㅊ [tɕʰ] → [실치]", en: "ㅎ (in ㅀ) + ㅈ merge into ㅊ [tɕʰ] → [실치]", ko: "겹받침 ㅀ의 ㅎ + ㅈ → ㅊ [tɕʰ] → [실치]" }, ex: "그 음식은 별로 싫지 않아요." }
        ]
      }
    ],
    items: []
  }
];
