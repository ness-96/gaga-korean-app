// Gaga Korean v1.0 — 100% Original Beginner 1 Curriculum (NIKL Level 1 Standard)
// No third-party textbook copy; custom examples & SVG illustration slots ready for user art.
window.GAGA_BEGINNER1 = [
  {
    id: "b1_l1",
    num: 1,
    level: "초급 1",
    status: "live",
    titleKo: "1과. 안녕하세요! (자기소개)",
    title: {
      ru: "Урок 1. Здравствуйте! (Знакомство)",
      uk: "Урок 1. Добрий день! (Знайомство)",
      en: "Lesson 1. Hello! (Self-Introduction)",
      ko: "1과. 안녕하세요! (자기소개)"
    },
    grammar: [
      {
        pattern: "N은/는",
        desc: {
          ru: "Частица темы (после согласной — 은, после гласной — 는).",
          uk: "Частка теми (після приголосного — 은, після голосного — 는).",
          en: "Topic marker (은 after consonant, 는 after vowel).",
          ko: "화제를 나타내는 조사 (받침 있으면 은, 없으면 는)."
        },
        ex: "저는 안나예요. 한국어 학생이에요."
      },
      {
        pattern: "N이에요 / N예요",
        desc: {
          ru: "Связка «быть / являться» в вежливом стиле.",
          uk: "Зв'язка «бути / являтися» у ввічливому стилі.",
          en: "Polite copula 'to be' (이에요 after consonant, 예요 after vowel).",
          ko: "명사 뒤에 붙어 서술어를 만드는 표현."
        },
        ex: "제 직업은 디자이너예요. 친구는 선생님이에요."
      }
    ],
    words: [
      { id: "gk_b1_1_01", word: "이름", pos: "명사", ru: "имя", uk: "ім'я", en: "name", ko: "사람을 부르는 말", ex: "제 이름은 민수예요.", exRu: "Меня зовут Минсу.", exUk: "Мене звати Мінсу.", exEn: "My name is Minsu.", artKey: "name" },
      { id: "gk_b1_1_02", word: "저", pos: "대명사", ru: "я (вежливо)", uk: "я (ввічливо)", en: "I (humble/polite)", ko: "나를 낮추어 이르는 말", ex: "저는 한국어를 배워요.", exRu: "Я учу корейский язык.", exUk: "Я вивчаю корейську мову.", exEn: "I study Korean.", artKey: "person" },
      { id: "gk_b1_1_03", word: "사람", pos: "명사", ru: "человек", uk: "людина", en: "person", ko: "생각하고 말하는 존재", ex: "그 사람은 아주 친절해요.", exRu: "Тот человек очень добрый.", exUk: "Та людина дуже добра.", exEn: "That person is very kind.", artKey: "person" },
      { id: "gk_b1_1_04", word: "나라", pos: "명사", ru: "страна", uk: "країна", en: "country", ko: "국토와 국민이 있는 공동체", ex: "어느 나라에서 왔어요?", exRu: "Из какой вы страны?", exUk: "З якої ви країни?", exEn: "Which country are you from?", artKey: "globe" },
      { id: "gk_b1_1_05", word: "한국", pos: "명사", ru: "Корея", uk: "Корея", en: "Korea", ko: "대한민국", ex: "저는 한국 문화를 좋아해요.", exRu: "Мне нравится корейская культура.", exUk: "Мені подобається корейська культура.", exEn: "I like Korean culture.", artKey: "globe" },
      { id: "gk_b1_1_06", word: "학생", pos: "명사", ru: "студент, ученик", uk: "студент, учень", en: "student", ko: "학교에서 공부하는 사람", ex: "안나는 대학교 학생이에요.", exRu: "Анна — студентка университета.", exUk: "Анна — студентка університету.", exEn: "Anna is a university student.", artKey: "book" },
      { id: "gk_b1_1_07", word: "선생님", pos: "명사", ru: "учитель, преподаватель", uk: "вчитель, викладач", en: "teacher", ko: "가르치는 사람", ex: "선생님, 오늘도 감사합니다.", exRu: "Учитель, спасибо и сегодня.", exUk: "Вчителю, дякую і сьогодні.", exEn: "Thank you today as well, teacher.", artKey: "book" },
      { id: "gk_b1_1_08", word: "회사원", pos: "명사", ru: "офисный работник", uk: "офісний працівник", en: "office worker", ko: "회사에 다니는 사람", ex: "우리 형은 서울에서 회사원이에요.", exRu: "Мой старший брат работает в офисе в Сеуле.", exUk: "Мій старший брат працює в офісі в Сеулі.", exEn: "My older brother is an office worker in Seoul.", artKey: "work" },
      { id: "gk_b1_1_09", word: "의사", pos: "명사", ru: "врач", uk: "лікар", en: "doctor", ko: "병을 치료하는 사람", ex: "이 병원의 의사는 아주 유명해요.", exRu: "Врач в этой больнице очень известный.", exUk: "Лікар у цій лікарні дуже відомий.", exEn: "The doctor at this hospital is very famous.", artKey: "med" },
      { id: "gk_b1_1_10", word: "요리사", pos: "명사", ru: "повар", uk: "кухар", en: "chef, cook", ko: "음식을 만드는 사람", ex: "제 친구는 한식 요리사예요.", exRu: "Мой друг — повар корейской кухни.", exUk: "Мій друг — кухар корейської кухні.", exEn: "My friend is a Korean food chef.", artKey: "food" },
      { id: "gk_b1_1_11", word: "친구", pos: "명사", ru: "друг", uk: "друг", en: "friend", ko: "가깝게 사귀는 사람", ex: "주말에 친구를 만나요.", exRu: "На выходных я встречаюсь с другом.", exUk: "На вихідних я зустрічаюся з другом.", exEn: "I meet my friend on the weekend.", artKey: "person" },
      { id: "gk_b1_1_12", word: "직업", pos: "명사", ru: "профессия", uk: "професія", en: "occupation, job", ko: "생계를 위해 하는 일", ex: "직업이 무엇이에요?", exRu: "Какая у вас профессия?", exUk: "Яка у вас професія?", exEn: "What is your occupation?", artKey: "work" },
      { id: "gk_b1_1_13", word: "안녕하세요", pos: "인사", ru: "Здравствуйте", uk: "Добрий день", en: "Hello", ko: "만날 때 하는 인사", ex: "안녕하세요! 처음 뵙겠습니다.", exRu: "Здравствуйте! Приятно познакомиться.", exUk: "Добрий день! Приємно познайомитися.", exEn: "Hello! Nice to meet you.", artKey: "wave" },
      { id: "gk_b1_1_14", word: "반갑습니다", pos: "인사", ru: "Рад(а) познакомиться", uk: "Радий(а) познайомитися", en: "Nice to meet you", ko: "만나서 기쁠 때 하는 인사", ex: "만나서 정말 반갑습니다.", exRu: "Очень приятно познакомиться.", exUk: "Дуже приємно познайомитися.", exEn: "It is really nice to meet you.", artKey: "wave" },
      { id: "gk_b1_1_15", word: "감사합니다", pos: "인사", ru: "Спасибо", uk: "Дякую", en: "Thank you", ko: "고마움을 표현하는 인사", ex: "도와주셔서 감사합니다.", exRu: "Спасибо за помощь.", exUk: "Дякую за допомогу.", exEn: "Thank you for helping me.", artKey: "heart" }
    ]
  },
  {
    id: "b1_l2",
    num: 2,
    level: "초급 1",
    status: "live",
    titleKo: "2과. 여기가 어디예요? (장소·물건)",
    title: {
      ru: "Урок 2. Где это? (Места и предметы)",
      uk: "Урок 2. Де це? (Місця та предмети)",
      en: "Lesson 2. Where Is This? (Places & Objects)",
      ko: "2과. 여기가 어디예요? (장소·물건)"
    },
    grammar: [
      {
        pattern: "이 / 그 / 저",
        desc: {
          ru: "Указательные слова: 이 (рядом со мной), 그 (рядом с собеседником), 저 (далеко от обоих).",
          uk: "Вказівні слова: 이 (поруч зі мною), 그 (поруч зі співрозмовником), 저 (далеко від обох).",
          en: "Demonstratives: 이 (this), 그 (that near listener), 저 (that over there).",
          ko: "대상의 거리에 따라 가리키는 관형사."
        },
        ex: "이 책은 한국어 교과서예요."
      },
      {
        pattern: "N이/가 있어요 / 없어요",
        desc: {
          ru: "Выражение наличия или отсутствия предмета/человека.",
          uk: "Вираження наявності або відсутності предмета/людини.",
          en: "Expresses existence ('there is / have' vs 'there is not / don't have').",
          ko: "사물이나 사람의 존재·소유 여부를 나타냄."
        },
        ex: "책상 위에 노트북이 있어요. 우산은 없어요."
      }
    ],
    words: [
      { id: "gk_b1_2_01", word: "여기", pos: "대명사", ru: "здесь, это место", uk: "тут, це місце", en: "here", ko: "말하는 사람이 있는 곳", ex: "여기가 우리 집이에요.", exRu: "Вот наш дом.", exUk: "Ось наш дім.", exEn: "This is our house.", artKey: "pin" },
      { id: "gk_b1_2_02", word: "거기", pos: "대명사", ru: "там (возле вас)", uk: "там (біля вас)", en: "there", ko: "듣는 사람 쪽의 곳", ex: "거기 날씨 어때요?", exRu: "Какая там погода?", exUk: "Яка там погода?", exEn: "How is the weather there?", artKey: "pin" },
      { id: "gk_b1_2_03", word: "어디", pos: "대명사", ru: "где, куда", uk: "де, куди", en: "where", ko: "모르는 장소를 물을 때", ex: "화장실이 어디예요?", exRu: "Где находится туалет?", exUk: "Де знаходиться туалет?", exEn: "Where is the restroom?", artKey: "pin" },
      { id: "gk_b1_2_04", word: "집", pos: "명사", ru: "дом", uk: "дім", en: "house, home", ko: "사람이 사는 곳", ex: "우리 집은 역에서 가까워요.", exRu: "Наш дом близко к станции.", exUk: "Наш дім близько до станції.", exEn: "Our house is close to the station.", artKey: "home" },
      { id: "gk_b1_2_05", word: "학교", pos: "명사", ru: "школа", uk: "школа", en: "school", ko: "공부하는 기관", ex: "아침 9시에 학교에 가요.", exRu: "В 9 утра я иду в школу.", exUk: "О 9-й ранку я йду до школи.", exEn: "I go to school at 9 a.m.", artKey: "book" },
      { id: "gk_b1_2_06", word: "도서관", pos: "명사", ru: "библиотека", uk: "бібліотека", en: "library", ko: "책을 읽고 빌리는 곳", ex: "도서관은 아주 조용해요.", exRu: "В библиотеке очень тихо.", exUk: "У бібліотеці дуже тихо.", exEn: "The library is very quiet.", artKey: "book" },
      { id: "gk_b1_2_07", word: "카페", pos: "명사", ru: "кафе", uk: "кафе", en: "cafe", ko: "커피나 차를 마시는 곳", ex: "카페에서 한국어를 공부해요.", exRu: "Я учу корейский в кафе.", exUk: "Я вивчаю корейську в кафе.", exEn: "I study Korean at a cafe.", artKey: "cup" },
      { id: "gk_b1_2_08", word: "책상", pos: "명사", ru: "письменный стол", uk: "письмовий стіл", en: "desk", ko: "책을 놓고 공부하는 상", ex: "책상 위에 공책이 있어요.", exRu: "На столе лежит тетрадь.", exUk: "На столі лежить зошит.", exEn: "There is a notebook on the desk.", artKey: "home" },
      { id: "gk_b1_2_09", word: "의자", pos: "명사", ru: "стул", uk: "стілець", en: "chair", ko: "앉는 가구", ex: "이 의자는 아주 편해요.", exRu: "Этот стул очень удобный.", exUk: "Цей стілець дуже зручний.", exEn: "This chair is very comfortable.", artKey: "home" },
      { id: "gk_b1_2_10", word: "가방", pos: "명사", ru: "сумка, рюкзак", uk: "сумка, рюкзак", en: "bag", ko: "물건을 넣어 드는 것", ex: "가방 안에 지갑이 있어요.", exRu: "Внутри сумки лежит кошелёк.", exUk: "Усередині сумки лежить гаманець.", exEn: "There is a wallet inside the bag.", artKey: "work" },
      { id: "gk_b1_2_11", word: "책", pos: "명사", ru: "книга", uk: "книга", en: "book", ko: "글과 그림을 묶은 것", ex: "재미있는 한국어 책을 읽어요.", exRu: "Я читаю интересную корейскую книгу.", exUk: "Я читаю цікаву корейську книгу.", exEn: "I read an interesting Korean book.", artKey: "book" },
      { id: "gk_b1_2_12", word: "우산", pos: "명사", ru: "зонт", uk: "парасолька", en: "umbrella", ko: "비를 막는 도구", ex: "비가 와요. 우산이 있어요?", exRu: "Идёт дождь. У вас есть зонт?", exUk: "Йде дощ. У вас є парасолька?", exEn: "It is raining. Do you have an umbrella?", artKey: "cloud" }
    ]
  },
  // Lessons 3~12 Roadmap (NIKL Level 1 Standard)
  { id: "b1_l3", num: 3, level: "초급 1", status: "soon", titleKo: "3과. 오늘 뭐 해요? (일상 동작)", title: { ru: "Урок 3. Что делаете сегодня?", uk: "Урок 3. Що робите сьогодні?", en: "Lesson 3. Daily Routine", ko: "3과. 오늘 뭐 해요?" }, words: [] },
  { id: "b1_l4", num: 4, level: "초급 1", status: "soon", titleKo: "4과. 몇 시에 만나요? (시간·날짜)", title: { ru: "Урок 4. Время и даты", uk: "Урок 4. Час і дати", en: "Lesson 4. Time & Dates", ko: "4과. 몇 시에 만나요?" }, words: [] },
  { id: "b1_l5", num: 5, level: "초급 1", status: "soon", titleKo: "5과. 뭐 먹을까요? (음식·식당)", title: { ru: "Урок 5. Еда и ресторан", uk: "Урок 5. Їжа та ресторан", en: "Lesson 5. Food & Dining", ko: "5과. 뭐 먹을까요?" }, words: [] },
  { id: "b1_l6", num: 6, level: "초급 1", status: "soon", titleKo: "6과. 얼마예요? (쇼핑·가격)", title: { ru: "Урок 6. Покупки и цены", uk: "Урок 6. Покупки та ціни", en: "Lesson 6. Shopping & Prices", ko: "6과. 얼마예요?" }, words: [] },
  { id: "b1_l7", num: 7, level: "초급 1", status: "soon", titleKo: "7과. 어제 뭐 했어요? (주말·과거)", title: { ru: "Урок 7. Выходные и прошлое", uk: "Урок 7. Вихідні та минуле", en: "Lesson 7. Weekend & Past Tense", ko: "7과. 어제 뭐 했어요?" }, words: [] },
  { id: "b1_l8", num: 8, level: "초급 1", status: "soon", titleKo: "8과. 날씨가 어때요? (날씨·계절)", title: { ru: "Урок 8. Погода и сезоны", uk: "Урок 8. Погода та пори року", en: "Lesson 8. Weather & Seasons", ko: "8과. 날씨가 어때요?" }, words: [] },
  { id: "b1_l9", num: 9, level: "초급 1", status: "soon", titleKo: "9과. 우리 가족 (가족·외모·성격)", title: { ru: "Урок 9. Семья и характер", uk: "Урок 9. Сім'я та характер", en: "Lesson 9. Family & Personality", ko: "9과. 우리 가족" }, words: [] },
  { id: "b1_l10", num: 10, level: "초급 1", status: "soon", titleKo: "10과. 지하철로 가요 (교통·길 찾기)", title: { ru: "Урок 10. Транспорт и дорога", uk: "Урок 10. Транспорт і дорога", en: "Lesson 10. Transit & Directions", ko: "10과. 지하철로 가요" }, words: [] },
  { id: "b1_l11", num: 11, level: "초급 1", status: "soon", titleKo: "11과. 주말에 약속 있어요? (약속·전화)", title: { ru: "Урок 11. Планы и звонки", uk: "Урок 11. Плани та дзвінки", en: "Lesson 11. Plans & Phone Calls", ko: "11과. 주말에 약속 있어요?" }, words: [] },
  { id: "b1_l12", num: 12, level: "초급 1", status: "soon", titleKo: "12과. 어디가 아파요? (신체·병원)", title: { ru: "Урок 12. Здоровье и больница", uk: "Урок 12. Здоров'я та лікарня", en: "Lesson 12. Body & Hospital", ko: "12과. 어디가 아파요?" }, words: [] }
];
