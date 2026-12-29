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
    titleKo: "자음 19개 전체 (기본 14 + 쌍자음 5)",
    title: {
      ru: "0-2. Все 19 согласных (14 базовых + 5 двойных)",
      uk: "0-2. Усі 19 приголосних (14 базових + 5 подвійних)",
      en: "0-2. All 19 Consonants (14 Basic + 5 Tense)",
      ko: "0-2. 자음 19개 전체 (기본 14 + 쌍자음 5)"
    },
    sub: {
      ru: "ㄱ~ㅎ + ㄲ~ㅉ · 3-ступенчатое сравнение + конструктор слогов",
      uk: "ㄱ~ㅎ + ㄲ~ㅉ · 3-рівневе порівняння + конструктор складів",
      en: "ㄱ~ㅎ + ㄲ~ㅉ · 3-way contrast + interactive syllable builder",
      ko: "기본 자음 14개 + 쌍자음 5개 · 입 모양 그림 · 글자 조합 연습"
    },
    intro: {
      ru: "Принцип сборки слога: согласная + вертикальная гласная = слева и справа (ㄱ + ㅏ = 가), согласная + горизонтальная гласная = сверху и снизу (ㄱ + ㅗ = 고). Сравните сразу базовые и двойные согласные (가 · 까 · 카) на схеме выше!",
      uk: "Принцип складання складу: приголосний + вертикальний голосний = зліва і справа (ㄱ + ㅏ = 가), приголосний + горизонтальний голосний = зверху і знизу (ㄱ + ㅗ = 고). Порівняйте базові й подвійні приголосні (가 · 까 · 카) на схемі вище!",
      en: "Syllable block rule: Consonant + vertical vowel = left & right (ㄱ + ㅏ = 가); Consonant + horizontal vowel = top & bottom (ㄱ + ㅗ = 고). Compare basic and tense consonants (가 · 까 · 카) right in the mouth diagram above!",
      ko: "한글 결합 원리: 자음 + 세로 모음(ㅏ, ㅓ, ㅣ)은 좌우 결합(가), 자음 + 가로 모음(ㅗ, ㅜ, ㅡ)은 상하 결합(고)으로 글자가 됩니다. 위 입 모양 그림으로 기본 자음과 쌍자음(가·까·카)의 차이를 한 번에 비교해 보세요!"
    },
    builderMode: "basic",
    missionPool: ["가", "까", "나", "다", "따", "라", "마", "바", "빠", "사", "싸", "자", "짜", "고", "노", "두", "무", "보", "커", "파", "하"],
    sections: [
      {
        heading: { ru: "PART 1 · Базовые согласные (14)", uk: "PART 1 · Базові приголосні (14)", en: "PART 1 · 14 Basic Consonants (기본 자음)", ko: "PART 1 · 기본 자음 14개 (ㄱ~ㅎ)" },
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
        heading: { ru: "PART 2 · 쌍자음 — Двойные согласные (5)", uk: "PART 2 · 쌍자음 — Подвійні приголосні (5)", en: "PART 2 · 5 Tense Consonants (쌍자음)", ko: "PART 2 · 쌍자음 5개 (가·까·카 비교)" },
        items: [
          { char: "ㄲ", read: "까", ipa: "[k͈]", rom: "kk", tip: { ru: "Твёрдый звук без сильного выдоха: 가 · 까 · 카", uk: "Твердий звук без сильного видиху: 가 · 까 · 카", en: "Tight sound without a breath puff: 가 · 까 · 카", ko: "된소리 [k͈]: 가 · 까 · 카" }, ex: "까치 [k͈a.tɕʰi]" },
          { char: "ㄸ", read: "따", ipa: "[t͈]", rom: "tt", tip: { ru: "Твёрдый звук без сильного выдоха: 달 · 딸 · 탈", uk: "Твердий звук без сильного видиху: 달 · 딸 · 탈", en: "Tight sound without a breath puff: 달 · 딸 · 탈", ko: "된소리 [t͈]: 달 · 딸 · 탈" }, ex: "딸기 [t͈al.ɡi]" },
          { char: "ㅃ", read: "빠", ipa: "[p͈]", rom: "pp", tip: { ru: "Твёрдый звук без сильного выдоха: 불 · 뿔 · 풀", uk: "Твердий звук без сильного видиху: 불 · 뿔 · 풀", en: "Tight sound without a breath puff: 불 · 뿔 · 풀", ko: "된소리 [p͈]: 불 · 뿔 · 풀" }, ex: "빵 [p͈aŋ]" },
          { char: "ㅆ", read: "싸", ipa: "[s͈ ~ ɕ͈]", rom: "ss", tip: { ru: "Напряжённый «с», перед ㅣ становится мягче: 사다 vs 싸다", uk: "Напружений «с», перед ㅣ стає м'якшим: 사다 vs 싸다", en: "Tight crisp 's': 사다 vs 싸다", ko: "된소리 [s͈ ~ ɕ͈]: 사다 vs 싸다" }, ex: "쓰다 [s͈ɯ.da]" },
          { char: "ㅉ", read: "짜", ipa: "[tɕ͈]", rom: "jj", tip: { ru: "Твёрдый звук без сильного выдоха: 자 · 짜 · 차", uk: "Твердий звук без сильного видиху: 자 · 짜 · 차", en: "Tight sound without a breath puff: 자다 · 짜다 · 차다", ko: "된소리 [tɕ͈]: 자다 · 짜다 · 차다" }, ex: "찌개 [tɕ͈i.ɡɛ]" }
        ]
      }
    ],
    items: []
  },
  {
    id: "hg_double",
    num: "0-3",
    titleKo: "이중모음 9개 (+ 확장 글자 조합)",
    title: {
      ru: "0-3. 9 дифтонгов (+ полная сборка слогов)",
      uk: "0-3. 9 дифтонгів (+ повна збірка складів)",
      en: "0-3. 9 Diphthongs (+ Full Syllable Builder)",
      ko: "0-3. 이중모음 9개 (+ 확장 글자 조합)"
    },
    sub: {
      ru: "ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ · Все 19×21 сочетаний слогов",
      uk: "ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ · Усі 19×21 поєднань складів",
      en: "ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ · Full 19×21 interactive syllable practice",
      ko: "이중모음 9개 (ㅒ~ㅢ) + 자음 19 × 모음 21 확장 글자 조합 연습"
    },
    intro: {
      ru: "Теперь объедините все 19 согласных и 21 гласную! При соединении с составными дифтонгами (ㅘ, ㅝ, ㅢ) согласная располагается в верхнем левом углу блока (과, 워, 의).",
      uk: "Тепер поєднайте всі 19 приголосних і 21 голосний! Із складеними дифтонгами (ㅘ, ㅝ, ㅢ) приголосний стоїть у верхньому лівому куті блоку (과, 워, 의).",
      en: "Now combine all 19 consonants and 21 vowels! With compound diphthongs (ㅘ, ㅝ, ㅢ), the consonant sits in the top-left corner of the block (과, 워, 의).",
      ko: "이제 자음 19개와 모음 21개를 모두 결합해 보세요! 복합 이중모음(ㅘ, ㅝ, ㅢ)과 결합할 때는 자음이 글자의 왼쪽 위에 자리 잡습니다(과, 워, 의)."
    },
    builderMode: "extended",
    missionPool: ["과", "와", "워", "위", "왜", "예", "의", "화", "뭐", "귀", "돼", "얘", "웨", "외", "회"],
    sections: [
      {
        heading: { ru: "이중모음 — 9 сложных гласных (Дифтонги)", uk: "이중모음 — 9 складних голосних (Дифтонги)", en: "9 Diphthongs (이중모음 · note: ㅐ & ㅔ are pure vowels!)", ko: "이중모음 9개 (※ ㅐ·ㅔ는 단모음!)" },
        items: [
          { char: "ㅒ", read: "얘", ipa: "[jɛ]", rom: "yae", tip: { ru: "Полугласный [j] + ㅐ [ɛ] (близко к [je])", uk: "Напівголосний [j] + ㅐ [ɛ] (близько до [je])", en: "Glide [j] + ㅐ [ɛ] (often realized as [je])", ko: "반모음 [j] + ㅐ → [jɛ]" }, ex: "얘기 [jɛ.ɡi]" },
          { char: "ㅖ", read: "예", ipa: "[je]", rom: "ye", tip: { ru: "Полугласный [j] + ㅔ [e]", uk: "Напівголосний [j] + ㅔ [e]", en: "Glide [j] + ㅔ [e]", ko: "반모음 [j] + ㅔ → [je]" }, ex: "예 [je], 시계 [ɕi.ɡje]" },
          { char: "ㅘ", read: "와", ipa: "[wa]", rom: "wa", tip: { ru: "Губной [w] + ㅏ [a] (не произносите как «в»)", uk: "Губний [w] + ㅏ [a] (не вимовляйте як «в»)", en: "Rounded glide [w] + ㅏ [a]", ko: "반모음 [w] + ㅏ → [wa]" }, ex: "과일 [kwa.il]" },
          { char: "ㅙ", read: "왜", ipa: "[wɛ]", rom: "wae", tip: { ru: "Губной [w] + ㅐ [ɛ]", uk: "Губний [w] + ㅐ [ɛ]", en: "Rounded glide [w] + ㅐ [ɛ]", ko: "반모음 [w] + ㅐ → [wɛ]" }, ex: "왜 [wɛ]" },
          { char: "ㅚ", read: "외", ipa: "[we ~ ø]", rom: "oe", tip: { ru: "В современной речи звучит как [we]", uk: "У сучасному мовленні звучить як [we]", en: "Usually realized as diphthong [we] in modern Korean", ko: "현대 표준발음에서 이중모음 [we] 발음 허용" }, ex: "외국 [we.ɡuk̚]" },
          { char: "ㅝ", read: "워", ipa: "[wʌ]", rom: "wo", tip: { ru: "Губной [w] + ㅓ [ʌ]", uk: "Губний [w] + ㅓ [ʌ]", en: "Rounded glide [w] + ㅓ [ʌ]", ko: "반모음 [w] + ㅓ → [wʌ]" }, ex: "원 [wʌn]" },
          { char: "ㅞ", read: "웨", ipa: "[we]", rom: "we", tip: { ru: "Губной [w] + ㅔ [e]", uk: "Губний [w] + ㅔ [e]", en: "Rounded glide [w] + ㅔ [e]", ko: "반모음 [w] + ㅔ → [we]" }, ex: "웨딩 [we.diŋ]" },
          { char: "ㅟ", read: "위", ipa: "[wi ~ y]", rom: "wi", tip: { ru: "В современной речи звучит как [wi]", uk: "У сучасному мовленні звучить як [wi]", en: "Realized as diphthong [wi] in modern Korean", ko: "현대 표준발음에서 이중모음 [wi] 발음 허용" }, ex: "위 [wi]" },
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
        heading: { ru: "PART 2 · 겹받침 — 11 двойных конечных (читается одна буква)", uk: "PART 2 · 겹받침 — 11 подвійних кінцевих (читається одна літера)", en: "PART 2 · 11 Double Finals (Read Just One)", ko: "PART 2 · 겹받침 11개 (둘 중 하나만 소리 나요)" },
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
    titleKo: "글자와 다르게 읽히는 기초 규칙",
    title: {
      ru: "0-5. Как слова звучат на самом деле (База)",
      uk: "0-5. Як слова звучать насправді (База)",
      en: "0-5. Spelling vs. Real Sound (Basics)",
      ko: "0-5. 글자와 다르게 읽히는 기초 규칙"
    },
    sub: {
      ru: "5 разделов (40 слов): перенос буквы, мягкий звук в нос, сильный звук, слияние с ㅎ, 3 чтения «ㅢ»",
      uk: "5 розділів (40 слів): перенесення літери, звук у ніс, сильний звук, злиття з ㅎ, 3 читання «ㅢ»",
      en: "5 parts (40 words): linking, soft nose sound, strong sound, ㅎ-blending & 3 ways to read 'ㅢ'",
      ko: "5개 파트(40개 실전 단어): 이어 읽기 · 콧소리 · 센소리 · ㅎ 합체 · 'ㅢ' 3가지 읽기"
    },
    intro: {
      ru: "В корейском слова часто звучат плавнее, чем пишутся. Освойте 5 базовых привычек произношения — включая 3 способа чтения «ㅢ» — и речь сразу станет естественной.",
      uk: "У корейській слова часто звучать плавніше, ніж пишуться. Опануйте 5 базових звичок вимови — включно з 3 способами читання «ㅢ» — і мовлення одразу стане природним.",
      en: "Spoken Korean flows more smoothly than it looks on paper. Learn these 5 everyday sound habits — including the 3 ways to read 'ㅢ' — to sound natural right away.",
      ko: "한국어는 발음을 편하게 하기 위해 글자와 실제 소리가 달라지는 경우가 많아요. 'ㅢ'의 3가지 읽기까지 꼭 필요한 기초 규칙 5가지를 쉬운 예시로 익혀 봅시다."
    },
    builderMode: null,
    hideTrace: true,
    phonologyQuiz: true,
    partTabs: true,
    sections: [
      {
        tabLabel: { ru: "PART 1 · Перенос буквы", uk: "PART 1 · Перенесення літери", en: "PART 1 · Linking", ko: "PART 1 · 받침 이어 읽기" },
        ruleDesc: {
          ru: "Если после слога с нижней буквой идёт гласная (ㅇ), нижняя буква просто переезжает в начало следующего слога. (한국어 → [한구거])",
          uk: "Якщо після складу з нижньою літерою йде голосна (ㅇ), нижня літера просто переходить на початок наступного складу. (한국어 → [한구거])",
          en: "When a bottom consonant is followed by a vowel (ㅇ), that bottom sound smoothly carries over into the next syllable. (한국어 → [한구거])",
          ko: "받침 뒤에 모음(ㅇ)이 오면 받침이 뒤 글자의 첫소리로 자연스럽게 이어져 소리 납니다. (예: 한국어 → [한구거])"
        },
        heading: { ru: "PART 1 · Перенос нижней буквы (받침 + ㅇ)", uk: "PART 1 · Перенесення нижньої літери (받침 + ㅇ)", en: "PART 1 · Smooth Linking (Final + Vowel ㅇ)", ko: "PART 1 · 받침 이어 읽기 (받침 + 모음 ㅇ)" },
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
        tabLabel: { ru: "PART 2 · Звук в нос", uk: "PART 2 · Звук у ніс", en: "PART 2 · Soft Nose Sound", ko: "PART 2 · 콧소리로 부드럽게" },
        ruleDesc: {
          ru: "Перед мягкими носовыми ㄴ и ㅁ твёрдые нижние ㄱ, ㄷ, ㅂ тоже смягчаются в нос: ㄱ→ㅇ, ㄷ→ㄴ, ㅂ→ㅁ. (합니다 → [함니다])",
          uk: "Перед м'якими носовими ㄴ і ㅁ тверді нижні ㄱ, ㄷ, ㅂ також пом'якшуються в ніс: ㄱ→ㅇ, ㄷ→ㄴ, ㅂ→ㅁ. (합니다 → [함니다])",
          en: "Before ㄴ or ㅁ, hard bottom sounds ㄱ, ㄷ, ㅂ soften into nose sounds: ㄱ→ㅇ, ㄷ→ㄴ, ㅂ→ㅁ. (합니다 → [함니다])",
          ko: "받침 ㄱ·ㄷ·ㅂ 뒤에 ㄴ·ㅁ이 오면 입이 편하도록 ㄱ→ㅇ, ㄷ→ㄴ, ㅂ→ㅁ의 부드러운 콧소리로 바뀝니다. (예: 합니다 → [함니다])"
        },
        heading: { ru: "PART 2 · Мягкий переход в нос (ㄱ·ㄷ·ㅂ + ㄴ/ㅁ → ㅇ·ㄴ·ㅁ)", uk: "PART 2 · М'який перехід у ніс (ㄱ·ㄷ·ㅂ + ㄴ/ㅁ → ㅇ·ㄴ·ㅁ)", en: "PART 2 · Softening into Nose Sounds (ㄱ·ㄷ·ㅂ + ㄴ/ㅁ → ㅇ·ㄴ·ㅁ)", ko: "PART 2 · 받침이 콧소리로 부드럽게 (ㄱ·ㄷ·ㅂ + ㄴ·ㅁ → ㅇ·ㄴ·ㅁ)" },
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
        tabLabel: { ru: "PART 3 · Сильный звук", uk: "PART 3 · Сильний звук", en: "PART 3 · Strong Sound", ko: "PART 3 · 뒤 소리가 세게" },
        ruleDesc: {
          ru: "После нижних ㄱ, ㄷ, ㅂ следующая буква ㄱ, ㄷ, ㅂ, ㅅ, ㅈ звучит сильнее и чётче — как двойная (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ). (학교 → [학꾜])",
          uk: "Після нижніх ㄱ, ㄷ, ㅂ наступна літера ㄱ, ㄷ, ㅂ, ㅅ, ㅈ звучить сильніше й чіткіше — як подвійна (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ). (학교 → [학꾜])",
          en: "Right after bottom ㄱ, ㄷ, or ㅂ, the next ㄱ, ㄷ, ㅂ, ㅅ, ㅈ tightens into a sharper double sound (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ). (학교 → [학꾜])",
          ko: "받침 ㄱ·ㄷ·ㅂ 뒤에 ㄱ·ㄷ·ㅂ·ㅅ·ㅈ이 오면 뒤 글자가 된소리(ㄲ·ㄸ·ㅃ·ㅆ·ㅉ)로 강하게 소리 납니다. (예: 학교 → [학꾜])"
        },
        heading: { ru: "PART 3 · Усиление следующей буквы (ㄱ·ㄷ·ㅂ + ㄱ/ㄷ/ㅂ/ㅅ/ㅈ)", uk: "PART 3 · Посилення наступної літери (ㄱ·ㄷ·ㅂ + ㄱ/ㄷ/ㅂ/ㅅ/ㅈ)", en: "PART 3 · Stronger Following Sound (ㄱ·ㄷ·ㅂ + ㄱ/ㄷ/ㅂ/ㅅ/ㅈ)", ko: "PART 3 · 뒤 소리가 세게 (받침 ㄱ·ㄷ·ㅂ 뒤 → ㄲ·ㄸ·ㅃ·ㅆ·ㅉ)" },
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
        tabLabel: { ru: "PART 4 · Слияние с ㅎ", uk: "PART 4 · Злиття з ㅎ", en: "PART 4 · ㅎ Blending", ko: "PART 4 · ㅎ 만나 합체" },
        ruleDesc: {
          ru: "Когда буква ㅎ (воздух) встречается с ㄱ, ㄷ, ㅂ или ㅈ в любом порядке, они сливаются в один звук с сильным выдохом: ㅋ, ㅌ, ㅍ, ㅊ. (좋다 → [조타])",
          uk: "Коли літера ㅎ (повітря) зустрічається з ㄱ, ㄷ, ㅂ або ㅈ у будь-якому порядку, вони зливаються в один звук із сильним видихом: ㅋ, ㅌ, ㅍ, ㅊ. (좋다 → [조타])",
          en: "Whenever breathy ㅎ meets ㄱ, ㄷ, ㅂ, or ㅈ in either order, they blend into one airy puff sound: ㅋ, ㅌ, ㅍ, ㅊ. (좋다 → [조타])",
          ko: "바람 소리 'ㅎ'이 ㄱ·ㄷ·ㅂ·ㅈ과 앞뒤로 만나면 두 소리가 합쳐져 거센소리(ㅋ·ㅌ·ㅍ·ㅊ)가 됩니다. (예: 좋다 → [조타])"
        },
        heading: { ru: "PART 4 · Слияние с ㅎ (ㅎ + ㄱ·ㄷ·ㅂ·ㅈ → ㅋ·ㅌ·ㅍ·ㅊ)", uk: "PART 4 · Злиття з ㅎ (ㅎ + ㄱ·ㄷ·ㅂ·ㅈ → ㅋ·ㅌ·ㅍ·ㅊ)", en: "PART 4 · Merging with ㅎ (ㅎ + ㄱ·ㄷ·ㅂ·ㅈ → ㅋ·ㅌ·ㅍ·ㅊ)", ko: "PART 4 · ㅎ 만나 거센소리로 합체 (ㅎ + ㄱ·ㄷ·ㅂ·ㅈ → ㅋ·ㅌ·ㅍ·ㅊ)" },
        items: [
          { char: "좋다", read: "좋다", spoken: "[조타]", distractors: ["[좋다]", "[조따]"], ipa: "[tɕo.tʰa]", rom: "jo-ta", tip: { ru: "ㅎ + ㄷ сливаются в придыхательный ㅌ [tʰ] → [조타]", uk: "ㅎ + ㄷ зливаються у придиховий ㅌ [tʰ] → [조타]", en: "ㅎ + ㄷ merge into aspirated ㅌ [tʰ] → [조타]", ko: "받침 ㅎ + ㄷ → ㅌ [tʰ] → [조타]" }, ex: "오늘 날씨가 정말 좋다!" },
          { char: "축하", read: "축하", spoken: "[추카]", distractors: ["[축하]", "[충하]"], ipa: "[tɕʰu.kʰa]", rom: "chu-ka", tip: { ru: "ㄱ + ㅎ сливаются в придыхательный ㅋ [kʰ] → [추카]", uk: "ㄱ + ㅎ зливаються у придиховий ㅋ [kʰ] → [추카]", en: "ㄱ + ㅎ merge into aspirated ㅋ [kʰ] → [추카]", ko: "받침 ㄱ + ㅎ → ㅋ [kʰ] → [추카]" }, ex: "생일 축하해요!" },
          { char: "많다", read: "많다", spoken: "[만타]", distractors: ["[만다]", "[만따]"], ipa: "[man.tʰa]", rom: "man-ta", tip: { ru: "ㅎ (в ㄶ) + ㄷ → ㅌ [tʰ] → [만타]", uk: "ㅎ (в ㄶ) + ㄷ → ㅌ [tʰ] → [만타]", en: "ㅎ (in ㄶ) + ㄷ → aspirated ㅌ [tʰ] → [만타]", ko: "겹받침 ㄶ의 ㅎ + ㄷ → ㅌ [tʰ] → [만타]" }, ex: "할 일이 정말 많다." },
          { char: "입학", read: "입학", spoken: "[이팍]", distractors: ["[입학]", "[임학]"], ipa: "[i.pʰak̚]", rom: "i-pak", tip: { ru: "ㅂ + ㅎ сливаются в придыхательный ㅍ [pʰ] → [이팍]", uk: "ㅂ + ㅎ зливаються у придиховий ㅍ [pʰ] → [이팍]", en: "ㅂ + ㅎ merge into aspirated ㅍ [pʰ] → [이팍]", ko: "받침 ㅂ + ㅎ → ㅍ [pʰ] → [이팍]" }, ex: "3월에 대학교에 입학해요." },
          { char: "백화점", read: "백화점", spoken: "[배콰점]", distractors: ["[백화점]", "[뱅화점]"], ipa: "[pɛ.kʰwa.dʑʌm]", rom: "bae-kwa-jeom", tip: { ru: "ㄱ + ㅎ сливаются в ㅋ [kʰ] → [배콰점]", uk: "ㄱ + ㅎ зливаються у ㅋ [kʰ] → [배콰점]", en: "ㄱ + ㅎ merge into ㅋ [kʰ] → [배콰점]", ko: "받침 ㄱ + ㅎ → ㅋ [kʰ] → [배콰점]" }, ex: "백화점에서 선물을 샀어요." },
          { char: "어떻게", read: "어떻게", spoken: "[어떠케]", distractors: ["[어떠게]", "[어떡게]"], ipa: "[ʌ.t͈ʌ.kʰe]", rom: "eo-tteo-ke", tip: { ru: "ㅎ + ㄱ сливаются в ㅋ [kʰ] → [어떠케]", uk: "ㅎ + ㄱ зливаються у ㅋ [kʰ] → [어떠케]", en: "ㅎ + ㄱ merge into ㅋ [kʰ] → [어떠케]", ko: "받침 ㅎ + ㄱ → ㅋ [kʰ] → [어떠케]" }, ex: "여기까지 어떻게 왔어요?" },
          { char: "놓고", read: "놓고", spoken: "[노코]", distractors: ["[노고]", "[노꼬]"], ipa: "[no.kʰo]", rom: "no-ko", tip: { ru: "ㅎ + ㄱ сливаются в ㅋ [kʰ] → [노코]", uk: "ㅎ + ㄱ зливаються у ㅋ [kʰ] → [노코]", en: "ㅎ + ㄱ merge into ㅋ [kʰ] → [노코]", ko: "받침 ㅎ + ㄱ → ㅋ [kʰ] → [노코]" }, ex: "가방을 의자 위에 놓고 왔어요." },
          { char: "싫지", read: "싫지", spoken: "[실치]", distractors: ["[실지]", "[실찌]"], ipa: "[ɕil.tɕʰi]", rom: "sil-chi", tip: { ru: "ㅎ (в ㅀ) + ㅈ сливаются в ㅊ → [실치]", uk: "ㅎ (в ㅀ) + ㅈ зливаються в ㅊ → [실치]", en: "ㅎ (in ㅀ) + ㅈ blend into airy ㅊ → [실치]", ko: "받침 ㅀ의 ㅎ + ㅈ → ㅊ → [실치]" }, ex: "그 음식은 별로 싫지 않아요." }
        ]
      },
      {
        tabLabel: { ru: "PART 5 · 3 чтения «ㅢ»", uk: "PART 5 · 3 читання «ㅢ»", en: "PART 5 · 3 Ways to Read ㅢ", ko: "PART 5 · 'ㅢ' 3가지 읽기" },
        ruleDesc: {
          ru: "«ㅢ» читается по-разному в зависимости от места: ① в начале слова → [의] (의사), ② с согласной → [이] (희망→히망), ③ со 2-го слога → [이] (주의→주이), ④ как частица «чей» → [에] (우리의→우리에).",
          uk: "«ㅢ» читається по-різному залежно від позиції: ① на початку слова → [의] (의사), ② з приголосною → [이] (희망→히망), ③ з 2-го складу → [이] (주의→주이), ④ як частка «чий» → [에] (우리의→우리에).",
          en: "'ㅢ' changes by position: ① word-initial → [ㅢ] (의사), ② after a consonant → [ㅣ] (희망→히망), ③ 2nd syllable+ → [ㅢ/ㅣ] (주의→주이), ④ possessive '의' (of) → [ㅢ/ㅔ] (우리의→우리에).",
          ko: "'ㅢ'는 위치에 따라 3가지로 읽어요: ① 첫 글자 '의' → [의] ② 자음+ㅢ → [이] ③ 둘째 글자 이하 → [의/이] ④ 소유 조사 '~의' → [의/에]."
        },
        heading: { ru: "PART 5 · Когда «ㅢ» звучит как [ㅢ], [ㅣ] или [ㅔ]", uk: "PART 5 · Коли «ㅢ» звучить як [ㅢ], [ㅣ] або [ㅔ]", en: "PART 5 · When 'ㅢ' Sounds Like [ㅢ], [ㅣ], or [ㅔ]", ko: "PART 5 · 'ㅢ'는 언제 [의], [이], [에]로 읽을까?" },
        items: [
          { char: "의사", read: "의사", spoken: "[의사]", distractors: ["[이사]", "[에사]"], ipa: "[ɰi.sa]", rom: "ui-sa", tip: { ru: "В самом начале слова без согласной → всегда [의사]", uk: "На самому початку слова без приголосної → завжди [의사]", en: "At the very start of a word (no consonant) → always [의사]", ko: "단어 맨 앞의 '의'는 그대로 [의사]" }, ex: "의사 선생님을 만났어요." },
          { char: "의자", read: "의자", spoken: "[의자]", distractors: ["[이자]", "[에자]"], ipa: "[ɰi.dʑa]", rom: "ui-ja", tip: { ru: "В начале слова → читается чётко [의자]", uk: "На початку слова → читається чітко [의자]", en: "Word-initial '의' → clearly [의자]", ko: "단어 첫 글자 '의' → 그대로 [의자]" }, ex: "의자에 앉으세요." },
          { char: "희망", read: "희망", spoken: "[히망]", distractors: ["[희망]", "[헤망]"], ipa: "[hi.maŋ]", rom: "hi-mang", tip: { ru: "Когда перед ㅢ стоит согласная (ㅎ) → всегда [이]: [히망]", uk: "Коли перед ㅢ стоїть приголосна (ㅎ) → завжди [이]: [히망]", en: "When ㅢ has a consonant (ㅎ) → always [이]: [히망]", ko: "자음(ㅎ)이 붙은 '희'는 항상 [이]로 → [히망]" }, ex: "새해에는 좋은 희망이 가득해요." },
          { char: "띄어쓰기", read: "띄어쓰기", spoken: "[띠어쓰기]", distractors: ["[띄어쓰기]", "[떼어쓰기]"], ipa: "[t͈i.ʌ.s͈ɯ.ɡi]", rom: "tti-eo-sseu-gi", tip: { ru: "Согласная ㄸ + ㅢ → всегда [이]: [띠어쓰기]", uk: "Приголосна ㄸ + ㅢ → завжди [이]: [띠어쓰기]", en: "Consonant ㄸ + ㅢ → always [이]: [띠어쓰기]", ko: "자음(ㄸ) + ㅢ는 항상 [이]로 → [띠어쓰기]" }, ex: "한국어 띄어쓰기를 연습해요." },
          { char: "주의", read: "주의", spoken: "[주이]", distractors: ["[주에]", "[주의만]"], ipa: "[tɕu.i]", rom: "ju-i", tip: { ru: "Со 2-го слога «의» чаще звучит легко как [이] ([주의/주이])", uk: "З 2-го складу «의» частіше звучить легко як [이] ([주의/주이])", en: "In the 2nd syllable, '의' usually softens to [이] ([주의/주이])", ko: "둘째 글자 이하의 '의'는 [이]로 읽어도 좋아요 ([주의/주이])" }, ex: "길을 건널 때 주의하세요." },
          { char: "회의", read: "회의", spoken: "[회이]", distractors: ["[회에]", "[후의]"], ipa: "[hwe.i]", rom: "hoe-i", tip: { ru: "Во 2-м слоге «의» естественно читается как [이] ([회의/회이])", uk: "У 2-му складі «의» природно читається як [이] ([회의/회이])", en: "In the 2nd syllable, '의' naturally sounds like [이] ([회의/회이])", ko: "둘째 글자 '의' → 자연스럽게 [회이] ([회의/회이])" }, ex: "오후 두 시에 회의가 있어요." },
          { char: "우리의", read: "우리의", spoken: "[우리에]", distractors: ["[우리이]", "[우르에]"], ipa: "[u.ɾi.e]", rom: "u-ri-e", tip: { ru: "Частица принадлежности «의» («наш») в речи почти всегда звучит как [에] ([우리의/우리에])", uk: "Частка належності «의» («наш») у мовленні майже завжди звучить як [에] ([우리의/우리에])", en: "Possessive particle '의' ('our') is usually pronounced [에] ([우리의/우리에])", ko: "'~의' 조사로 쓰일 때는 보통 [에]로 읽어요 ([우리의/우리에])" }, ex: "우리의 꿈을 함께 이뤄요." },
          { char: "친구의", read: "친구의", spoken: "[친구에]", distractors: ["[친구이]", "[친구의만]"], ipa: "[tɕʰin.ɡu.e]", rom: "chin-gu-e", tip: { ru: "«Друга» (кого?) — частица «의» звучит как [에] → [친구에]", uk: "«Друга» (кого?) — частка «의» звучить як [에] → [친구에]", en: "'Friend's' — possessive '의' sounds like [에] → [친구에]", ko: "'친구의 집'처럼 소유 조사 '의'는 [에]로 → [친구에]" }, ex: "친구의 집에 놀러 갔어요." }
        ]
      }
    ],
    items: []
  },
  {
    id: "hg6",
    num: "0-6",
    phase: 3,
    titleKo: "실전 소리 변화",
    title: {
      ru: "0-6. Живое произношение (Сложные случаи)",
      uk: "0-6. Жива вимова (Складні випадки)",
      en: "0-6. Everyday Sound Changes (Next Step)",
      ko: "0-6. 실전 소리 변화 (ㄹ·지/치·ㅎ·ㄴ·예)"
    },
    sub: {
      ru: "신라 [실라] · 같이 [가치] · 좋아 [조아] · 서울역 [서울력] · 시계 [시게]",
      uk: "신라 [실라] · 같이 [가치] · 좋아 [조아] · 서울역 [서울력] · 시계 [시게]",
      en: "설날 [설랄] · 같이 [가치] · 좋아요 [조아요] · 서울역 [서울력] · 시계 [시게]",
      ko: "5개 파트: ㄴ+ㄹ→[ㄹㄹ] · ㄷ/ㅌ+이→[지/치] · ㅎ 빠짐 · 숨은 ㄴ · 'ㅖ'→[ㅔ] & 사이시옷"
    },
    intro: {
      ru: "5 живых правил, из-за которых корейцы говорят совсем не так, как написано в учебнике. Слушайте разницу между написанием и реальным звуком.",
      uk: "5 живих правил, через які корейці говорять зовсім не так, як написано в підручнику. Слухайте різницю між написанням і реальним звуком.",
      en: "5 everyday sound habits that bridge textbook spelling and how Koreans actually speak. Compare spelling vs. real sound with audio.",
      ko: "글자대로 읽으면 어색해지는 실전 소리 변화 5가지를 쉬운 예시와 오디오로 익혀 봅시다."
    },
    builderMode: null,
    hideTrace: true,
    phonologyQuiz: true,
    partTabs: true,
    sections: [
      {
        tabLabel: { ru: "PART 1 · ㄴ+ㄹ → [ㄹㄹ]", uk: "PART 1 · ㄴ+ㄹ → [ㄹㄹ]", en: "PART 1 · ㄴ+ㄹ → [ㄹㄹ]", ko: "PART 1 · ㄴ·ㄹ 만나 [ㄹㄹ]" },
        ruleDesc: {
          ru: "Когда ㄴ и ㄹ стоят рядом (ㄴ+ㄹ или ㄹ+ㄴ), звук ㄴ превращается в мягкий двойной [ㄹㄹ]. (설날 → [설랄])",
          uk: "Коли ㄴ і ㄹ стоять поруч (ㄴ+ㄹ або ㄹ+ㄴ), звук ㄴ перетворюється на м'який подвійний [ㄹㄹ]. (설날 → [설랄])",
          en: "Whenever ㄴ and ㄹ stand next to each other (in either order), ㄴ turns into ㄹ for a smooth [l-l] flow. (설날 → [설랄])",
          ko: "ㄴ과 ㄹ이 앞뒤로 만나면(ㄴ+ㄹ, ㄹ+ㄴ) ㄴ이 ㄹ을 닮아 부드러운 [ㄹ+ㄹ]로 소리 납니다. (예: 설날 → [설랄])"
        },
        heading: { ru: "PART 1 · Когда ㄴ и ㄹ встречаются → [ㄹ+ㄹ]", uk: "PART 1 · Коли ㄴ і ㄹ зустрічаються → [ㄹ+ㄹ]", en: "PART 1 · When ㄴ Meets ㄹ → Smooth [ㄹ+ㄹ]", ko: "PART 1 · ㄴ과 ㄹ이 만나면 [ㄹ+ㄹ]" },
        items: [
          { char: "신라", read: "신라", spoken: "[실라]", distractors: ["[신라]", "[신나]"], ipa: "[ɕil.la]", rom: "sil-la", tip: { ru: "ㄴ + ㄹ → [실라]", uk: "ㄴ + ㄹ → [실라]", en: "ㄴ + ㄹ → [실라]", ko: "ㄴ + ㄹ → [실라]" }, ex: "경주는 신라의 수도였어요." },
          { char: "연락", read: "연락", spoken: "[열락]", distractors: ["[연락]", "[연낙]"], ipa: "[jʌl.lak̚]", rom: "yeol-lak", tip: { ru: "ㄴ + ㄹ → [열락]", uk: "ㄴ + ㄹ → [열락]", en: "ㄴ + ㄹ → [열락]", ko: "ㄴ + ㄹ → [열락]" }, ex: "도착하면 꼭 연락하세요." },
          { char: "설날", read: "설날", spoken: "[설랄]", distractors: ["[설날]", "[선날]"], ipa: "[sʌl.lal]", rom: "seol-lal", tip: { ru: "ㄹ + ㄴ → [설랄]", uk: "ㄹ + ㄴ → [설랄]", en: "ㄹ + ㄴ → [설랄]", ko: "ㄹ + ㄴ → [설랄]" }, ex: "설날에 떡국을 먹어요." },
          { char: "일년", read: "일년", spoken: "[일련]", distractors: ["[일년]", "[인년]"], ipa: "[il.ljʌn]", rom: "il-lyeon", tip: { ru: "ㄹ + ㄴ → [일련]", uk: "ㄹ + ㄴ → [일련]", en: "ㄹ + ㄴ → [일련]", ko: "ㄹ + ㄴ → [일련]" }, ex: "한국에서 일년 살았어요." },
          { char: "편리하다", read: "편리하다", spoken: "[펼리하다]", distractors: ["[편리하다]", "[편니하다]"], ipa: "[pʰjʌl.li.ha.da]", rom: "pyeol-li-ha-da", tip: { ru: "ㄴ + ㄹ → [펼리하다]", uk: "ㄴ + ㄹ → [펼리하다]", en: "ㄴ + ㄹ → [펼리하다]", ko: "ㄴ + ㄹ → [펼리하다]" }, ex: "지하철이 아주 편리해요." },
          { char: "관리", read: "관리", spoken: "[괄리]", distractors: ["[관리]", "[관니]"], ipa: "[kwal.li]", rom: "gwal-li", tip: { ru: "ㄴ + ㄹ → [괄리]", uk: "ㄴ + ㄹ → [괄리]", en: "ㄴ + ㄹ → [괄리]", ko: "ㄴ + ㄹ → [괄리]" }, ex: "건강 관리를 잘해야 해요." }
        ]
      },
      {
        tabLabel: { ru: "PART 2 · ㄷ/ㅌ+이 → [지/치]", uk: "PART 2 · ㄷ/ㅌ+이 → [지/치]", en: "PART 2 · ㄷ/ㅌ+이 → [지/치]", ko: "PART 2 · ㄷ·ㅌ+이 → [지·치]" },
        ruleDesc: {
          ru: "Если после нижней ㄷ или ㅌ идёт слог «이», звук меняется на мягкие «지» и «치». (같이 → [가치])",
          uk: "Якщо після нижньої ㄷ або ㅌ іде склад «이», звук змінюється на м'які «지» та «치». (같이 → [가치])",
          en: "When bottom ㄷ or ㅌ is followed by '이', it shifts smoothly to '지' or '치'. (같이 → [가치])",
          ko: "받침 ㄷ·ㅌ 뒤에 '이'가 붙으면 [디·티] 대신 [지·치]로 소리 납니다. (예: 같이 → [가치])"
        },
        heading: { ru: "PART 2 · Нижние ㄷ/ㅌ + 이 → [지/치]", uk: "PART 2 · Нижні ㄷ/ㅌ + 이 → [지/치]", en: "PART 2 · Bottom ㄷ/ㅌ + 이 → [지/치]", ko: "PART 2 · 받침 ㄷ·ㅌ + 이 → [지·치]" },
        items: [
          { char: "같이", read: "같이", spoken: "[가치]", distractors: ["[가티]", "[가디]"], ipa: "[ka.tɕʰi]", rom: "ga-chi", tip: { ru: "ㅌ + 이 → [가치]", uk: "ㅌ + 이 → [가치]", en: "ㅌ + 이 → [가치]", ko: "받침 ㅌ + 이 → [가치]" }, ex: "우리 같이 점심 먹어요." },
          { char: "굳이", read: "굳이", spoken: "[구지]", distractors: ["[구디]", "[구치]"], ipa: "[ku.dʑi]", rom: "gu-ji", tip: { ru: "ㄷ + 이 → [구지]", uk: "ㄷ + 이 → [구지]", en: "ㄷ + 이 → [구지]", ko: "받침 ㄷ + 이 → [구지]" }, ex: "굳이 지금 갈 필요 없어요." },
          { char: "해돋이", read: "해돋이", spoken: "[해도지]", distractors: ["[해도디]", "[해도치]"], ipa: "[hɛ.do.dʑi]", rom: "hae-do-ji", tip: { ru: "ㄷ + 이 → [해도지]", uk: "ㄷ + 이 → [해도지]", en: "ㄷ + 이 → [해도지]", ko: "받침 ㄷ + 이 → [해도지]" }, ex: "동해에서 해돋이를 봤어요." },
          { char: "붙이다", read: "붙이다", spoken: "[부치다]", distractors: ["[부티다]", "[부지다]"], ipa: "[pu.tɕʰi.da]", rom: "bu-chi-da", tip: { ru: "ㅌ + 이 → [부치다]", uk: "ㅌ + 이 → [부치다]", en: "ㅌ + 이 → [부치다]", ko: "받침 ㅌ + 이 → [부치다]" }, ex: "봉투에 우표를 붙였어요." },
          { char: "끝이", read: "끝이", spoken: "[끄치]", distractors: ["[끄티]", "[끄디]"], ipa: "[k͈ɯ.tɕʰi]", rom: "kkeu-chi", tip: { ru: "ㅌ + 이 → [끄치]", uk: "ㅌ + 이 → [끄치]", en: "ㅌ + 이 → [끄치]", ko: "받침 ㅌ + 이 → [끄치]" }, ex: "드디어 시험이 끝이 났어요." },
          { char: "닫히다", read: "닫히다", spoken: "[다치다]", distractors: ["[다티다]", "[다디다]"], ipa: "[ta.tɕʰi.da]", rom: "da-chi-da", tip: { ru: "ㄷ + 히 → 티 → [다치다]", uk: "ㄷ + 히 → 티 → [다치다]", en: "ㄷ + 히 → 티 → [다치다]", ko: "ㄷ+ㅎ→ㅌ 후 구개음화 → [다치다]" }, ex: "바람에 문이 닫혔어요." }
        ]
      },
      {
        tabLabel: { ru: "PART 3 · ㅎ исчезает", uk: "PART 3 · ㅎ зникає", en: "PART 3 · Silent ㅎ", ko: "PART 3 · ㅎ 소리 빠짐" },
        ruleDesc: {
          ru: "Нижняя буква ㅎ (в том числе в ㄶ, ㅀ) перед гласной вообще не произносится. (좋아요 → [조아요])",
          uk: "Нижня літера ㅎ (зокрема в ㄶ, ㅀ) перед голосною взагалі не вимовляється. (좋아요 → [조아요])",
          en: "Bottom ㅎ (including in ㄶ and ㅀ) disappears completely before a vowel. (좋아요 → [조아요])",
          ko: "받침 ㅎ(ㄶ·ㅀ 포함) 뒤에 모음이 오면 ㅎ 소리가 조용히 사라집니다. (예: 좋아요 → [조아요])"
        },
        heading: { ru: "PART 3 · Тихая ㅎ перед гласной (좋아요 → [조아요])", uk: "PART 3 · Тиха ㅎ перед голосною (좋아요 → [조아요])", en: "PART 3 · Silent ㅎ Before Vowels (좋아요 → [조아요])", ko: "PART 3 · ㅎ 받침 소리 빠짐 (받침 ㅎ + 모음)" },
        items: [
          { char: "좋아요", read: "좋아요", spoken: "[조아요]", distractors: ["[조하요]", "[졷아요]"], ipa: "[tɕo.a.jo]", rom: "jo-a-yo", tip: { ru: "ㅎ перед 아 исчезает → [조아요]", uk: "ㅎ перед 아 зникає → [조아요]", en: "ㅎ drops before 아 → [조아요]", ko: "받침 ㅎ 탈락 → [조아요]" }, ex: "오늘 기분이 정말 좋아요." },
          { char: "많아요", read: "많아요", spoken: "[마나요]", distractors: ["[만하요]", "[만아요]"], ipa: "[ma.na.jo]", rom: "ma-na-yo", tip: { ru: "ㅎ исчезает, ㄴ переходит к 아 → [마나요]", uk: "ㅎ зникає, ㄴ переходить до 아 → [마나요]", en: "ㅎ drops, ㄴ links to 아 → [마나요]", ko: "ㅎ 탈락 후 ㄴ 연음 → [마나요]" }, ex: "주말에 사람이 많아요." },
          { char: "싫어요", read: "싫어요", spoken: "[시러요]", distractors: ["[실허요]", "[실어요]"], ipa: "[ɕi.ɾʌ.jo]", rom: "si-reo-yo", tip: { ru: "ㅎ исчезает, ㄹ переходит к 어 → [시러요]", uk: "ㅎ зникає, ㄹ переходить до 어 → [시러요]", en: "ㅎ drops, ㄹ links to 어 → [시러요]", ko: "ㅎ 탈락 후 ㄹ 연음 → [시러요]" }, ex: "너무 추운 날씨는 싫어요." },
          { char: "넣어요", read: "넣어요", spoken: "[너어요]", distractors: ["[너허요]", "[넏어요]"], ipa: "[nʌ.ʌ.jo]", rom: "neo-eo-yo", tip: { ru: "ㅎ перед 어 исчезает → [너어요]", uk: "ㅎ перед 어 зникає → [너어요]", en: "ㅎ drops before 어 → [너어요]", ko: "받침 ㅎ 탈락 → [너어요]" }, ex: "가방에 책을 넣어요." },
          { char: "괜찮아요", read: "괜찮아요", spoken: "[괜차나요]", distractors: ["[괜찬하요]", "[괜차아요]"], ipa: "[kwɛn.tɕʰa.na.jo]", rom: "gwaen-cha-na-yo", tip: { ru: "ㅎ исчезает, ㄴ переходит к 아 → [괜차나요]", uk: "ㅎ зникає, ㄴ переходить до 아 → [괜차나요]", en: "ㅎ drops, ㄴ links to 아 → [괜차나요]", ko: "ㅎ 탈락 후 ㄴ 연음 → [괜차나요]" }, ex: "천천히 오셔도 괜찮아요." },
          { char: "놓아", read: "놓아", spoken: "[노아]", distractors: ["[노하]", "[녿아]"], ipa: "[no.a]", rom: "no-a", tip: { ru: "ㅎ перед 아 исчезает → [노아]", uk: "ㅎ перед 아 зникає → [노아]", en: "ㅎ drops before 아 → [노아]", ko: "받침 ㅎ 탈락 → [노아]" }, ex: "여기에 잠깐 놓아 주세요." }
        ]
      },
      {
        tabLabel: { ru: "PART 4 · Скрытая ㄴ", uk: "PART 4 · Прихована ㄴ", en: "PART 4 · Hidden ㄴ", ko: "PART 4 · 숨은 ㄴ 소리" },
        ruleDesc: {
          ru: "В составных словах, когда первая часть кончается на согласную, а вторая начинается на 이/야/여/요/유, между ними появляется скрытый звук [ㄴ]. (서울역 → [서울력])",
          uk: "У складних словах, коли перша частина закінчується на приголосну, а друга починається на 이/야/여/요/유, між ними з'являється прихований звук [ㄴ]. (서울역 → [서울력])",
          en: "In compound words where part 1 ends in a consonant and part 2 starts with 이/야/여/요/유, a hidden [n] sound pops in. (서울역 → [서울력])",
          ko: "두 말이 합쳐질 때 앞말에 받침이 있고 뒷말이 이·야·여·요·유로 시작하면 숨은 [ㄴ] 소리가 끼어듭니다. (예: 서울역 → [서울력])"
        },
        heading: { ru: "PART 4 · Скрытая ㄴ в составных словах (+ㄴ)", uk: "PART 4 · Прихована ㄴ у складних словах (+ㄴ)", en: "PART 4 · Hidden ㄴ in Compound Words (+[n])", ko: "PART 4 · 숨은 ㄴ 소리 끼어들기 (받침 + 이·야·여·요·유)" },
        items: [
          { char: "한여름", read: "한여름", spoken: "[한녀름]", distractors: ["[하녀름]", "[한여름]"], ipa: "[han.njʌ.ɾɯm]", rom: "han-nyeo-reum", tip: { ru: "한 + 여름 → добавляется ㄴ → [한녀름]", uk: "한 + 여름 → додається ㄴ → [한녀름]", en: "한 + 여름 → hidden ㄴ appears → [한녀름]", ko: "한 + 여름 → 숨은 ㄴ 추가 → [한녀름]" }, ex: "한여름에는 바다가 시원해요." },
          { char: "색연필", read: "색연필", spoken: "[생년필]", distractors: ["[새견필]", "[색연필]"], ipa: "[sɛŋ.njʌn.pʰil]", rom: "saeng-nyeon-pil", tip: { ru: "Скрытая ㄴ [색년필] → ㄱ мягко в ㅇ → [생년필]", uk: "Прихована ㄴ [색년필] → ㄱ м'яко в ㅇ → [생년필]", en: "Hidden ㄴ [색년필] → ㄱ softens to ㅇ → [생년필]", ko: "숨은 ㄴ [색년필] → 콧소리로 → [생년필]" }, ex: "색연필로 그림을 그려요." },
          { char: "서울역", read: "서울역", spoken: "[서울력]", distractors: ["[서우력]", "[서울역]"], ipa: "[sʌ.ul.ljʌk̚]", rom: "seo-ul-lyeok", tip: { ru: "Скрытая ㄴ [서울녁] → ㄹ+ㄴ→ㄹㄹ → [서울력]", uk: "Прихована ㄴ [서울녁] → ㄹ+ㄴ→ㄹㄹ → [서울력]", en: "Hidden ㄴ [서울녁] → ㄹ+ㄴ→ㄹㄹ → [서울력]", ko: "숨은 ㄴ [서울녁] → ㄹ+ㄹ로 → [서울력]" }, ex: "서울역에서 기차를 타요." },
          { char: "한국 요리", read: "한국 요리", spoken: "[한궁뇨리]", distractors: ["[한구교리]", "[한국요리]"], ipa: "[han.ɡuŋ.njo.ɾi]", rom: "han-gung-nyo-ri", tip: { ru: "Скрытая ㄴ + мягкий звук в нос → [한궁뇨리]", uk: "Прихована ㄴ + м'який звук у ніс → [한궁뇨리]", en: "Hidden ㄴ + soft nose sound → [한궁뇨리]", ko: "숨은 ㄴ + 콧소리 → [한궁뇨리]" }, ex: "한국 요리를 배우고 있어요." },
          { char: "나뭇잎", read: "나뭇잎", spoken: "[나문닙]", distractors: ["[나무십]", "[나문입]"], ipa: "[na.mun.nip̚]", rom: "na-mun-nip", tip: { ru: "ㅅ→ㄷ + скрытая ㄴ + звук в нос → [나문닙]", uk: "ㅅ→ㄷ + прихована ㄴ + звук у ніс → [나문닙]", en: "ㅅ→ㄷ + hidden ㄴ + nose sound → [나문닙]", ko: "ㅅ→ㄷ + 숨은 ㄴ + 콧소리 → [나문닙]" }, ex: "가을에 나뭇잎이 떨어져요." },
          { char: "꽃잎", read: "꽃잎", spoken: "[꼰닙]", distractors: ["[꼬칩]", "[꼳입]"], ipa: "[k͈on.nip̚]", rom: "kkon-nip", tip: { ru: "ㅊ→ㄷ + скрытая ㄴ + звук в нос → [꼰닙]", uk: "ㅊ→ㄷ + прихована ㄴ + звук у ніс → [꼰닙]", en: "ㅊ→ㄷ + hidden ㄴ + nose sound → [꼰닙]", ko: "ㅊ→ㄷ + 숨은 ㄴ + 콧소리 → [꼰닙]" }, ex: "봄바람에 꽃잎이 날려요." }
        ]
      },
      {
        tabLabel: { ru: "PART 5 · «ㅖ» → [ㅔ] и ㅅ", uk: "PART 5 · «ㅖ» → [ㅔ] та ㅅ", en: "PART 5 · 'ㅖ' → [ㅔ] & Link-ㅅ", ko: "PART 5 · 'ㅖ'→[ㅔ] & 사이시옷" },
        ruleDesc: {
          ru: "① В слогах вроде 계, 혜, 폐 (кроме 예, 례) гласная «ㅖ» в живой речи обычно звучит просто как [ㅔ] (시계 → [시게]). ② Соединительная «ㅅ» между двумя словами усиливает следующий звук (촛불 → [초뿔]).",
          uk: "① У складах на кшталт 계, 혜, 폐 (крім 예, 례) голосна «ㅖ» у живому мовленні зазвичай звучить просто як [ㅔ] (시계 → [시게]). ② Сполучна «ㅅ» між двома словами посилює наступний звук (촛불 → [초뿔]).",
          en: "① Except for 예/례, syllables with ㅖ (계, 혜, 폐) are usually pronounced simply as [ㅔ] in speech (시계 → [시게]). ② Linking ㅅ between two nouns makes the next sound stronger (촛불 → [초뿔]).",
          ko: "① '예·례'를 뺀 계·혜·폐 등은 일상에서 편하게 [ㅔ]로 읽어요 (시계 → [시게]). ② 두 단어를 잇는 받침 ㅅ(사이시옷) 뒤는 소리가 세져요 (촛불 → [초뿔])."
        },
        heading: { ru: "PART 5 · Простое чтение «ㅖ» → [ㅔ] и соединительная ㅅ", uk: "PART 5 · Просте читання «ㅖ» → [ㅔ] та сполучна ㅅ", en: "PART 5 · Smooth 'ㅖ' → [ㅔ] & Linking ㅅ", ko: "PART 5 · 'ㅖ'를 [ㅔ]로 읽기 & 사이시옷" },
        items: [
          { char: "시계", read: "시계", spoken: "[시게]", distractors: ["[시기에]", "[시께]"], ipa: "[ɕi.ɡe]", rom: "si-ge", tip: { ru: "계 в повседневной речи звучит просто как 게 → [시게]", uk: "계 у щоденному мовленні звучить просто як 게 → [시게]", en: "계 in everyday speech simplifies to 게 → [시게]", ko: "계 → 편하게 [게]로 발음해요 ([시계/시게])" }, ex: "손목시계가 아주 예뻐요." },
          { char: "지혜", read: "지혜", spoken: "[지헤]", distractors: ["[지에]", "[지희]"], ipa: "[tɕi.he]", rom: "ji-he", tip: { ru: "혜 звучит легко как 헤 → [지헤]", uk: "혜 звучить легко як 헤 → [지헤]", en: "혜 simplifies smoothly to 헤 → [지헤]", ko: "혜 → 자연스럽게 [헤]로 발음해요 ([지혜/지헤])" }, ex: "어른들의 지혜를 배워요." },
          { char: "계산", read: "계산", spoken: "[게산]", distractors: ["[기산]", "[깨산]"], ipa: "[ke.san]", rom: "ge-san", tip: { ru: "계 → [게] в начале слова тоже естественно → [게산]", uk: "계 → [게] на початку слова теж природно → [게산]", en: "계 → [게] sounds natural in everyday speech → [게산]", ko: "계 → 일상에서 [게산]으로 많이 읽어요 ([계산/게산])" }, ex: "카드로 계산할게요." },
          { char: "혜택", read: "혜택", spoken: "[헤택]", distractors: ["[해택]", "[히택]"], ipa: "[he.tʰɛk̚]", rom: "he-taek", tip: { ru: "혜 → [헤] → [헤택]", uk: "혜 → [헤] → [헤택]", en: "혜 → [헤] → [헤택]", ko: "혜 → [헤택]으로 편하게 발음해요 ([혜택/헤택])" }, ex: "회원 할인 혜택이 있어요." },
          { char: "촛불", read: "촛불", spoken: "[초뿔]", distractors: ["[초불]", "[촏불]"], ipa: "[tɕʰo.p͈ul]", rom: "cho-ppul", tip: { ru: "초 + ㅅ + 불: соединительная ㅅ усиливает ㅂ в ㅃ → [초뿔]", uk: "초 + ㅅ + 불: сполучна ㅅ посилює ㅂ у ㅃ → [초뿔]", en: "초 + ㅅ + 불: linking ㅅ strengthens ㅂ into ㅃ → [초뿔]", ko: "초 + ㅅ + 불 → 뒤 소리가 세져서 [초뿔] ([촏뿔/초뿔])" }, ex: "생일 케이크에 촛불을 켰어요." },
          { char: "햇빛", read: "햇빛", spoken: "[해삗]", distractors: ["[해빗]", "[햇빗]"], ipa: "[hɛ.p͈it̚]", rom: "hae-ppit", tip: { ru: "해 + ㅅ + 빛: ㅅ усиливает ㅂ в ㅃ, а ㅊ в конце → ㄷ → [해삗]", uk: "해 + ㅅ + 빛: ㅅ посилює ㅂ у ㅃ, а ㅊ у кінці → ㄷ → [해삗]", en: "해 + ㅅ + 빛: linking ㅅ makes ㅂ strong ㅃ, final ㅊ → ㄷ → [해삗]", ko: "해 + ㅅ + 빛 → 뒤가 세져서 [해삗] ([핻삗/해삗])" }, ex: "창문으로 따뜻한 햇빛이 들어와요." }
        ]
      }
    ],
    items: []
  },
  {
    id: "hg7",
    num: "0-7",
    phase: 4,
    titleKo: "리듬 · 끊어 읽기 · 억양",
    title: {
      ru: "0-7. Ритм, паузы и интонация",
      uk: "0-7. Ритм, паузи та інтонація",
      en: "0-7. Korean Rhythm, Phrasing & Intonation",
      ko: "0-7. 한국어 리듬 · 끊어 읽기 · 문장 억양"
    },
    sub: {
      ru: "Ровный ритм без редукции · Интонация вопроса · Смысловые паузы",
      uk: "Рівний ритм без редукції · Інтонація питання · Смислові паузи",
      en: "Syllable-timed rhythm · Statement vs Question · Natural phrasing",
      ko: "음절박자 리듬 · 평서문/의문문 억양 · 자연스러운 끊어 읽기"
    },
    intro: {
      ru: "В корейском нет сильного словесного ударения: каждый слог звучит чётко и ровно, а смысл предложения часто меняет именно интонация в конце и паузы.",
      uk: "У корейській немає сильного словесного наголосу: кожен склад звучить чітко й рівно, а зміст речення часто змінює саме інтонація в кінці та паузи.",
      en: "Korean has no word stress that weakens vowels. Every syllable stays crisp, while phrase pauses and ending intonation carry key meaning.",
      ko: "한국어는 단어 강세로 모음이 약해지지 않고 모든 음절이 고르게 들립니다. 문장 끝 억양과 끊어 읽기로 자연스러운 한국어 리듬을 익힙니다."
    },
    builderMode: null,
    hideTrace: true,
    phonologyQuiz: true,
    partTabs: true,
    sections: [
      {
        tabLabel: { ru: "PART 1 · Ровный ритм", uk: "PART 1 · Рівний ритм", en: "PART 1 · Even Rhythm", ko: "PART 1 · 고른 음절 리듬" },
        ruleDesc: {
          ru: "Произносите каждый слог с равной длительностью. Не превращайте безударное ㅗ в ㅏ (как русское аканье: молоко → малако).",
          uk: "Вимовляйте кожен склад однаково чітко. Не перетворюйте ненаголошене ㅗ на ㅏ.",
          en: "Give every syllable equal time and clear vowel quality — never mumble or reduce unstressed vowels.",
          ko: "강세 없이 모든 음절을 같은 박자로 또렷하게 발음하세요. 모음 ㅗ·ㅓ가 흐려지지 않게 유지합니다."
        },
        heading: { ru: "PART 1 · Слоговой ритм (каждый слог чёткий)", uk: "PART 1 · Складовий ритм (кожен склад чіткий)", en: "PART 1 · Syllable-Timed Rhythm (Every Syllable Clear)", ko: "PART 1 · 음절박자 리듬 (모든 모음을 또렷하게)" },
        items: [
          { char: "고구마", read: "고구마", spoken: "[고-구-마]", distractors: ["[가-구-마]", "[고-구-머]"], ipa: "[ko.ɡu.ma]", rom: "go-gu-ma", tip: { ru: "Оба гласных ㅗ и ㅜ звучат чисто, НЕ [가구마]", uk: "Обидва голосні ㅗ і ㅜ звучать чисто, НЕ [가구마]", en: "Keep ㅗ rounded and clear — not reduced to ㅏ", ko: "첫 음절 '고'가 약해지지 않고 세 박자 고르게" }, ex: "겨울에 군고구마가 맛있어요." },
          { char: "도서관", read: "도서관", spoken: "[도-서-관]", distractors: ["[다-서-관]", "[도-소-관]"], ipa: "[to.sʌ.ɡwan]", rom: "do-seo-gwan", tip: { ru: "Чётко различайте ㅗ [o] и ㅓ [ʌ], ровный ритм 1-2-3", uk: "Чітко розрізняйте ㅗ [o] та ㅓ [ʌ], рівний ритм 1-2-3", en: "Keep ㅗ and ㅓ distinct with even 1-2-3 timing", ko: "ㅗ와 ㅓ를 분명히 구별하며 3박자 고르게" }, ex: "오늘 도서관에서 공부해요." },
          { char: "오토바이", read: "오토바이", spoken: "[오-토-바-이]", distractors: ["[아-토-바-이]", "[오-타-바-이]"], ipa: "[o.tʰo.ba.i]", rom: "o-to-ba-i", tip: { ru: "Оба ㅗ остаются округлёнными [o], без редукции в [a]", uk: "Обидва ㅗ залишаються округленими [o], без редукції в [a]", en: "Both ㅗ vowels stay crisp and rounded", ko: "두 '오·토' 모두 모음 ㅗ를 또렷하게 유지" }, ex: "길에 오토바이가 지나가요." },
          { char: "어머니", read: "어머니", spoken: "[어-머-니]", distractors: ["[오-모-니]", "[아-마-니]"], ipa: "[ʌ.mʌ.ni]", rom: "eo-meo-ni", tip: { ru: "Оба ㅓ открытые и ровные, без округления в ㅗ", uk: "Обидва ㅓ відкриті й рівні, без округлення в ㅗ", en: "Keep both ㅓ vowels unrounded and even", ko: "두 '어·머' 모두 입술을 둥글리지 않고 고르게" }, ex: "어머니께 전화를 드렸어요." },
          { char: "토마토", read: "토마토", spoken: "[토-마-토]", distractors: ["[타-마-토]", "[토-마-타]"], ipa: "[tʰo.ma.tʰo]", rom: "to-ma-to", tip: { ru: "Не ослабляйте первый и последний слог ㅗ", uk: "Не послаблюйте перший і останній склад ㅗ", en: "No stress reduction on first or last ㅗ", ko: "첫 음절과 끝 음절 '토'를 똑같이 또렷하게" }, ex: "신선한 토마토를 샀어요." }
        ]
      },
      {
        tabLabel: { ru: "PART 2 · Интонация конца", uk: "PART 2 · Інтонація кінця", en: "PART 2 · Ending Intonation", ko: "PART 2 · 문장 끝 억양" },
        ruleDesc: {
          ru: "Одинаковая фраза «가요» с нисходящим тоном (↘) — утверждение, с восходящим (↗) — вопрос!",
          uk: "Однакова фраза «가요» зі спадним тоном (↘) — твердження, з висхідним (↗) — питання!",
          en: "The exact same words '가요' mean a statement with falling pitch (↘) and a question with rising pitch (↗).",
          ko: "같은 '-아요/어요' 문장도 끝을 내리면 평서문(↘), 끝을 올리면 의문문(↗)이 됩니다."
        },
        heading: { ru: "PART 2 · Утверждение (↘) vs Вопрос (↗)", uk: "PART 2 · Твердження (↘) vs Питання (↗)", en: "PART 2 · Statement (↘) vs Question (↗)", ko: "PART 2 · 평서문 (↘) vs 의문문 (↗)" },
        items: [
          { char: "집에 가요.", read: "집에 가요.", spoken: "[지베 가요↘]", distractors: ["[지베 가요↗]", "[집에 가요↗]"], ipa: "[tɕi.be ka.jo↘]", rom: "ji-be ga-yo (↘)", tip: { ru: "Конец мягко падает вниз → утверждение «Я иду домой»", uk: "Кінець м'яко падає вниз → твердження «Я йду додому»", en: "Gentle falling tone → statement 'I am going home.'", ko: "끝을 부드럽게 내림 → 평서문(집에 갑니다)" }, ex: "수업이 끝나서 집에 가요." },
          { char: "집에 가요?", read: "집에 가요?", spoken: "[지베 가요↗]", distractors: ["[지베 가요↘]", "[집에 가요↘]"], ipa: "[tɕi.be ka.jo↗]", rom: "ji-be ga-yo (↗)", tip: { ru: "Последний слог «요» поднимается вверх → вопрос «Вы идёте домой?»", uk: "Останній склад «요» піднімається вгору → питання «Ви йдете додому?»", en: "Final '요' rises cleanly → question 'Are you going home?'", ko: "마지막 '요'를 올림 → 의문문(집에 가세요?)" }, ex: "지금 바로 집에 가요?" },
          { char: "밥 먹었어요?", read: "밥 먹었어요?", spoken: "[밤 머거써요↗]", distractors: ["[밤 머거써요↘]", "[밥 먹었어요↘]"], ipa: "[pam mʌ.ɡʌ.s͈ʌ.jo↗]", rom: "bam meo-geo-sseo-yo (↗)", tip: { ru: "Подъём в конце (↗) превращает фразу в дружеский вопрос", uk: "Підйом у кінці (↗) перетворює фразу на дружнє питання", en: "Rising ending (↗) makes a friendly yes/no question", ko: "끝을 올려 묻는 친근한 안부 의문문" }, ex: "점심 밥 먹었어요?" },
          { char: "뭐 먹어요?", read: "뭐 먹어요?", spoken: "[뭐 머거요↘/↗]", distractors: ["[뭐 먹어요]", "[머 머거요]"], ipa: "[mwʌ mʌ.ɡʌ.jo]", rom: "mwo meo-geo-yo", tip: { ru: "С вопросительным словом (뭐/어디/누구) конец мягко снижается или слегка приподнимается", uk: "Із питальним словом (뭐/어디/누구) кінець м'яко знижується або злегка підіймається", en: "With wh-words (뭐/어디), pitch peaks on the question word and falls gently", ko: "의문사(뭐·어디)가 있으면 의문사를 살리고 끝을 자연스럽게 마무리" }, ex: "오늘 저녁에 뭐 먹어요?" },
          { char: "정말요?", read: "정말요?", spoken: "[정말료↗]", distractors: ["[정말요↘]", "[정만요↗]"], ipa: "[tɕʌŋ.mal.ljo↗]", rom: "jeong-mal-lyo (↗)", tip: { ru: "Высокий подъём выражает удивление «Правда?!»", uk: "Високий підйом виражає здивування «Правда?!»", en: "High rising pitch expresses genuine surprise 'Really?!'", ko: "끝을 높게 올려 놀람을 표현" }, ex: "정말요? 축하해요!" }
        ]
      },
      {
        tabLabel: { ru: "PART 3 · Смысловые паузы", uk: "PART 3 · Смислові паузи", en: "PART 3 · Natural Phrasing", ko: "PART 3 · 끊어 읽기" },
        ruleDesc: {
          ru: "В корейском паузу делают ПОСЛЕ частицы (은/는, 이/가, 에서, 을/를), а не перед ней!",
          uk: "У корейській паузу роблять ПІСЛЯ частки (은/는, 이/가, 에서, 을/를), а не перед нею!",
          en: "Always pause AFTER a particle (은/는, 에서, 을/를) — never detach a particle from its noun.",
          ko: "한국어는 조사(은/는·에서·을/를)를 앞 명사에 붙이고, 조사 뒤에서 자연스럽게 끊어 읽습니다."
        },
        heading: { ru: "PART 3 · Где делать паузу ( / )", uk: "PART 3 · Де робити паузу ( / )", en: "PART 3 · Where to Pause ( / )", ko: "PART 3 · 의미 단위로 끊어 읽기 ( / )" },
        items: [
          { char: "저는 / 한국어를 / 배워요.", read: "저는 한국어를 배워요.", spoken: "[저는 / 한구거를 / 배워요]", distractors: ["[저 / 는 한국어 / 를 배워요]", "[저는 한국어를 배워요↗]"], ipa: "[tɕʌ.nɯn / han.ɡu.ɡʌ.ɾɯl / pɛ.wʌ.jo]", rom: "jeo-neun / han-gu-geo-reul / bae-wo-yo", tip: { ru: "Пауза после 는 и 를: не отрывайте частицу от слова", uk: "Пауза після 는 і 를: не відривайте частку від слова", en: "Pause after 는 and 를 — keep noun+particle glued", ko: "'저는 / 한국어를 / 배워요'처럼 조사 뒤에서 끊기" }, ex: "저는 한국어를 열심히 배워요." },
          { char: "어제 / 카페에서 / 친구를 만났어요.", read: "어제 카페에서 친구를 만났어요.", spoken: "[어제 / 카페에서 / 친구를 만나써요]", distractors: ["[어제 카페 / 에서 친구 / 를 만났어요]", "[어제 카페에서 / 친구를]"], ipa: "[ʌ.dʑe / kʰa.pʰe.e.sʌ / tɕʰin.ɡu.ɾɯl man.na.s͈ʌ.jo]", rom: "eo-je / ka-pe-e-seo / chin-gu-reul man-na-sseo-yo", tip: { ru: "Время / Место+에서 / Объект+глагол — естественный ритм", uk: "Час / Місце+에서 / Об'єкт+дієслово — природний ритм", en: "Time / Place+에서 / Object+verb phrasing", ko: "시간 / 장소 / 목적어+동사 단위로 묶어 읽기" }, ex: "어제 카페에서 친구를 만났어요." },
          { char: "아버지가 / 방에 / 들어가신다.", read: "아버지가 방에 들어가신다.", spoken: "[아버지가 / 방에 / 드러가신다]", distractors: ["[아버지 / 가방에 / 들어가신다]", "[아버지가 방 / 에 들어가신다]"], ipa: "[a.bʌ.dʑi.ɡa / paŋ.e / tɯ.ɾʌ.ɡa.ɕin.da]", rom: "a-beo-ji-ga / bang-e / deu-reo-ga-sin-da", tip: { ru: "Классический пример: пауза после 가 меняет «в комнату» vs «в сумку (가방에)»!", uk: "Класичний приклад: пауза після 가 змінює «у кімнату» vs «у сумку (가방에)»!", en: "Classic phrasing contrast: '아버지가 / 방에' (father enters room) vs '아버지 / 가방에' (into bag)!", ko: "끊어 읽기 대표 예시: '아버지가 / 방에' vs '아버지 / 가방에'" }, ex: "아버지가 방에 들어가신다." },
          { char: "어제 만난 / 친구와 / 영화를 봤어요.", read: "어제 만난 친구와 영화를 봤어요.", spoken: "[어제 만난 친구와 / 영화를 봐써요]", distractors: ["[어제 / 만난 / 친구 / 와 영화]", "[어제 만난 / 친구 / 와]"], ipa: "[ʌ.dʑe man.nan tɕʰin.ɡu.wa / jʌŋ.hwa.ɾɯl pwa.s͈ʌ.jo]", rom: "eo-je man-nan chin-gu-wa / yeong-hwa-reul bwa-sseo-yo", tip: { ru: "Определение «어제 만난» читается слитно с существительным «친구와»", uk: "Означення «어제 만난» читається злито з іменником «친구와»", en: "Keep pre-nominal modifier '어제 만난' linked smoothly to '친구와'", ko: "관형절 '어제 만난'은 뒤 명사 '친구와'까지 한 호흡으로" }, ex: "어제 만난 친구와 영화를 봤어요." }
        ]
      }
    ],
    items: []
  }
];
