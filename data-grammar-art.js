// Gaga Korean v1.0 — 100% Original Color Flat-Vector SVG Grammar Illustrations (Zero Emojis, Commercial-Safe)
(function () {
  const wrap = (bg, body) =>
    `<svg class="g-art-svg" viewBox="0 0 260 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <rect width="260" height="132" rx="14" fill="${bg}"/>
      ${body}
    </svg>`;

  const SCENES = {
    // 1. 이 / 그 / 저 — "이 책은 한국어 교과서예요" (pointing at Korean textbook with distance zones)
    point_book: wrap("#f3efff", `
      <rect x="14" y="96" width="232" height="12" rx="6" fill="#d9cef5"/>
      <!-- Close book: 이 -->
      <rect x="28" y="48" width="54" height="48" rx="7" fill="#6c47ff"/>
      <rect x="33" y="53" width="44" height="38" rx="4" fill="#ffffff"/>
      <text x="55" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="#6c47ff" font-family="Noto Sans KR,sans-serif">한국어</text>
      <text x="55" y="83" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8d87a4" font-family="Noto Sans KR,sans-serif">교과서</text>
      <rect x="38" y="20" width="34" height="20" rx="10" fill="#6c47ff"/>
      <text x="55" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">이</text>
      <path d="M55 40 L55 47" stroke="#6c47ff" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Mid book: 그 -->
      <rect x="112" y="56" width="46" height="40" rx="6" fill="#10b981" opacity="0.88"/>
      <rect x="117" y="61" width="36" height="30" rx="3" fill="#ffffff"/>
      <rect x="122" y="69" width="26" height="4" rx="2" fill="#10b981"/>
      <rect x="122" y="77" width="18" height="4" rx="2" fill="#a7f3d0"/>
      <rect x="118" y="28" width="34" height="20" rx="10" fill="#10b981"/>
      <text x="135" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">그</text>
      <!-- Far book: 저 -->
      <rect x="190" y="64" width="38" height="32" rx="5" fill="#ff705d" opacity="0.82"/>
      <rect x="195" y="69" width="28" height="22" rx="3" fill="#ffffff"/>
      <rect x="192" y="36" width="34" height="20" rx="10" fill="#ff705d"/>
      <text x="209" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">저</text>
      <path d="M88 74 L106 74 M164 78 L183 78" stroke="#b5a6e8" stroke-width="2" stroke-dasharray="3 3"/>
    `),

    // 2. 책상 위 노트북 (있어요) vs 빈 우산꽂이 (없어요)
    desk_exist: wrap("#eefbf6", `
      <rect x="16" y="88" width="108" height="10" rx="5" fill="#bfe9d8"/>
      <rect x="36" y="42" width="68" height="42" rx="6" fill="#2c3e50"/>
      <rect x="41" y="47" width="58" height="32" rx="3" fill="#6c47ff" opacity="0.22"/>
      <rect x="28" y="84" width="84" height="6" rx="3" fill="#475569"/>
      <rect x="44" y="16" width="52" height="20" rx="10" fill="#10b981"/>
      <text x="70" y="30" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">있어요</text>
      <!-- Right: 없어요 -->
      <rect x="150" y="44" width="86" height="54" rx="10" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>
      <path d="M180 62 L206 84 M206 62 L180 84" stroke="#ef4444" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
      <rect x="167" y="16" width="52" height="20" rx="10" fill="#ef4444"/>
      <text x="193" y="30" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">없어요</text>
    `),

    // 3. 가방 안의 책 (N에 위치 / N의 소유)
    bag_inside: wrap("#f3efff", `
      <rect x="78" y="34" width="104" height="80" rx="18" fill="#7c5cbf"/>
      <path d="M104 34 C104 18, 156 18, 156 34" fill="none" stroke="#5835e5" stroke-width="6" stroke-linecap="round"/>
      <rect x="92" y="50" width="76" height="52" rx="10" fill="#ffffff"/>
      <rect x="104" y="58" width="52" height="36" rx="5" fill="#ff705d"/>
      <text x="130" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">한국어 책</text>
      <circle cx="212" cy="48" r="20" fill="#10b981" opacity="0.18"/>
      <text x="212" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#10b981" font-family="Noto Sans KR,sans-serif">안에</text>
    `),

    // 4. 자기소개 이름표 & 직업 카드
    intro_badge: wrap("#f3efff", `
      <rect x="28" y="24" width="204" height="84" rx="16" fill="#ffffff" stroke="#d8cdf7" stroke-width="2"/>
      <circle cx="72" cy="58" r="18" fill="#efeaff"/>
      <circle cx="72" cy="52" r="8" fill="#6c47ff"/>
      <path d="M58 72 C61 62, 83 62, 86 72" fill="#6c47ff"/>
      <rect x="104" y="40" width="106" height="14" rx="7" fill="#6c47ff"/>
      <text x="157" y="50.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">안나 · 학생이에요</text>
      <rect x="104" y="62" width="84" height="10" rx="5" fill="#e5dff7"/>
      <rect x="104" y="78" width="60" height="10" rx="5" fill="#ffd9d4"/>
    `),

    // 5. 부정 (X vs O: 학생이 아니에요, 회사원이에요)
    not_equal: wrap("#fff4f3", `
      <rect x="22" y="26" width="96" height="80" rx="14" fill="#ffffff" stroke="#fecaca" stroke-width="2"/>
      <circle cx="70" cy="56" r="18" fill="#fee2e2"/>
      <path d="M62 48 L78 64 M78 48 L62 64" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
      <text x="70" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#ef4444" font-family="Noto Sans KR,sans-serif">아니에요</text>
      <path d="M124 66 L136 66" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="142" y="26" width="96" height="80" rx="14" fill="#ffffff" stroke="#a7f3d0" stroke-width="2"/>
      <circle cx="190" cy="56" r="18" fill="#d1fae5"/>
      <path d="M181 56 L187 63 L200 49" fill="none" stroke="#10b981" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="190" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#10b981" font-family="Noto Sans KR,sans-serif">맞아요</text>
    `),

    // 6. 시간 범위 (9시부터 6시까지 / N 전에·후에)
    clock_range: wrap("#eef6ff", `
      <circle cx="58" cy="64" r="28" fill="#ffffff" stroke="#3b82f6" stroke-width="3"/>
      <path d="M58 64 L58 46 M58 64 L44 64" stroke="#3b82f6" stroke-width="3" stroke-linecap="round"/>
      <text x="58" y="110" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb" font-family="Noto Sans KR,sans-serif">9시부터</text>
      <rect x="96" y="58" width="68" height="12" rx="6" fill="#dbeafe"/>
      <rect x="96" y="58" width="54" height="12" rx="6" fill="#3b82f6"/>
      <path d="M154 52 L166 64 L154 76" fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="202" cy="64" r="28" fill="#ffffff" stroke="#6c47ff" stroke-width="3"/>
      <path d="M202 64 L202 46 M202 64 L202 80" stroke="#6c47ff" stroke-width="3" stroke-linecap="round"/>
      <text x="202" y="110" text-anchor="middle" font-size="11" font-weight="800" fill="#6c47ff" font-family="Noto Sans KR,sans-serif">6시까지</text>
    `),

    // 7. 음식·식당 (김밥하고 떡볶이 / 물 좀 주세요)
    food_order: wrap("#fff7ed", `
      <circle cx="74" cy="66" r="34" fill="#ffffff" stroke="#fed7aa" stroke-width="2.5"/>
      <circle cx="66" cy="60" r="10" fill="#1f2937"/><circle cx="66" cy="60" r="6" fill="#ffffff"/><circle cx="66" cy="60" r="3" fill="#ff705d"/>
      <circle cx="84" cy="72" r="10" fill="#1f2937"/><circle cx="84" cy="72" r="6" fill="#ffffff"/><circle cx="84" cy="72" r="3" fill="#10b981"/>
      <text x="130" y="72" text-anchor="middle" font-size="18" font-weight="900" fill="#f59e0b">+</text>
      <circle cx="186" cy="66" r="34" fill="#ffffff" stroke="#fecaca" stroke-width="2.5"/>
      <rect x="166" y="54" width="40" height="24" rx="10" fill="#ef4444" opacity="0.85"/>
      <rect x="172" y="60" width="12" height="5" rx="2.5" fill="#fff"/>
      <rect x="188" y="66" width="12" height="5" rx="2.5" fill="#fff"/>
      <text x="130" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d97706" font-family="Noto Sans KR,sans-serif">김밥 + 떡볶이</text>
    `),

    // 8. 쇼핑·가격 비교 (N보다 / 고 싶다 / 단위 명사)
    price_compare: wrap("#fdf4ff", `
      <rect x="24" y="24" width="88" height="84" rx="14" fill="#ffffff" stroke="#a7f3d0" stroke-width="2.5"/>
      <rect x="46" y="38" width="44" height="36" rx="8" fill="#10b981" opacity="0.2"/>
      <path d="M54 44 L68 38 L82 44 L86 68 L50 68 Z" fill="#10b981"/>
      <text x="68" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#10b981" font-family="Noto Sans KR,sans-serif">50,000원</text>
      <text x="130" y="72" text-anchor="middle" font-size="15" font-weight="900" fill="#6c47ff">&lt;</text>
      <rect x="148" y="24" width="88" height="84" rx="14" fill="#ffffff" stroke="#e9d5ff" stroke-width="2"/>
      <path d="M178 44 L192 38 L206 44 L210 68 L174 68 Z" fill="#9376ff"/>
      <text x="192" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#7c5cbf" font-family="Noto Sans KR,sans-serif">90,000원</text>
    `),

    // 9. 비 → 우산 (A/V-아서/어서 이유)
    rain_umbrella: wrap("#eef6ff", `
      <rect x="18" y="20" width="96" height="92" rx="14" fill="#ffffff" stroke="#bfdbfe" stroke-width="2"/>
      <path d="M44 58 C38 58 35 50 42 46 C44 37 58 35 64 42 C72 39 82 45 80 54 C84 56 82 58 76 58 Z" fill="#64748b"/>
      <path d="M48 66 L44 76 M60 66 L56 76 M72 66 L68 76" stroke="#3b82f6" stroke-width="2.5" stroke-linecap="round"/>
      <text x="66" y="98" text-anchor="middle" font-size="10.5" font-weight="800" fill="#3b82f6" font-family="Noto Sans KR,sans-serif">비가 와서</text>
      <path d="M120 66 L138 66 M132 60 L139 66 L132 72" fill="none" stroke="#6c47ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="146" y="20" width="96" height="92" rx="14" fill="#ffffff" stroke="#ddd6fe" stroke-width="2"/>
      <path d="M168 62 C168 42 220 42 220 62 Z" fill="#6c47ff"/>
      <path d="M194 62 L194 82 C194 86 188 86 188 82" fill="none" stroke="#4c1d95" stroke-width="3" stroke-linecap="round"/>
      <text x="194" y="100" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6c47ff" font-family="Noto Sans KR,sans-serif">우산을 썼어요</text>
    `),

    // 10. 여름(덥다) vs 겨울(춥다)
    weather_seasons: wrap("#fffbeb", `
      <rect x="20" y="20" width="102" height="92" rx="14" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
      <circle cx="71" cy="56" r="16" fill="#f59e0b"/>
      <path d="M71 32 V37 M71 75 V80 M47 56 H52 M90 56 H95" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
      <text x="71" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706" font-family="Noto Sans KR,sans-serif">여름 · 더워요</text>
      <rect x="138" y="20" width="102" height="92" rx="14" fill="#eff6ff" stroke="#bfdbfe" stroke-width="2"/>
      <path d="M189 40 V72 M173 56 H205 M178 45 L200 67 M200 45 L178 67" stroke="#3b82f6" stroke-width="2.5" stroke-linecap="round"/>
      <text x="189" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb" font-family="Noto Sans KR,sans-serif">겨울 · 추워요</text>
    `),

    // 11. 가족·높임·진행 (할머니께서 계세요 / 공부하고 있어요)
    family_honor: wrap("#f3efff", `
      <circle cx="84" cy="56" r="24" fill="#ffffff" stroke="#c4b5fd" stroke-width="2.5"/>
      <circle cx="84" cy="49" r="9" fill="#7c5cbf"/>
      <path d="M68 72 C72 60 96 60 100 72" fill="#7c5cbf"/>
      <rect x="52" y="88" width="64" height="20" rx="10" fill="#6c47ff"/>
      <text x="84" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">께서 · 시</text>
      <circle cx="178" cy="56" r="24" fill="#ffffff" stroke="#a7f3d0" stroke-width="2.5"/>
      <rect x="164" y="48" width="28" height="18" rx="4" fill="#10b981"/>
      <rect x="146" y="88" width="64" height="20" rx="10" fill="#10b981"/>
      <text x="178" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">-고 있어요</text>
    `),

    // 12. 지하철·길 찾기 (집 → 지하철 → 회사)
    subway_map: wrap("#eefbf6", `
      <rect x="20" y="42" width="44" height="44" rx="12" fill="#ffffff" stroke="#10b981" stroke-width="2"/>
      <path d="M30 62 L42 50 L54 62 V74 H30 Z" fill="#10b981"/>
      <text x="42" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="#059669" font-family="Noto Sans KR,sans-serif">집에서</text>
      <path d="M70 64 H104" stroke="#6c47ff" stroke-width="3" stroke-dasharray="5 4"/>
      <rect x="108" y="40" width="46" height="48" rx="10" fill="#6c47ff"/>
      <rect x="115" y="48" width="32" height="18" rx="4" fill="#ffffff"/>
      <circle cx="120" cy="76" r="4" fill="#d9f56c"/><circle cx="142" cy="76" r="4" fill="#d9f56c"/>
      <text x="131" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="#6c47ff" font-family="Noto Sans KR,sans-serif">지하철로</text>
      <path d="M160 64 H192" stroke="#6c47ff" stroke-width="3" stroke-dasharray="5 4"/>
      <rect x="196" y="34" width="44" height="52" rx="10" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>
      <rect x="206" y="44" width="8" height="8" rx="2" fill="#3b82f6"/><rect x="220" y="44" width="8" height="8" rx="2" fill="#3b82f6"/>
      <rect x="206" y="58" width="8" height="8" rx="2" fill="#3b82f6"/><rect x="220" y="58" width="8" height="8" rx="2" fill="#3b82f6"/>
      <text x="218" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb" font-family="Noto Sans KR,sans-serif">회사까지</text>
    `),

    // 13. 약속·전화 (커피 마실까요? / 못 가요)
    phone_busy: wrap("#f3efff", `
      <rect x="30" y="22" width="60" height="88" rx="14" fill="#1e1b4b"/>
      <rect x="36" y="32" width="48" height="62" rx="6" fill="#ffffff"/>
      <rect x="42" y="42" width="32" height="14" rx="7" fill="#6c47ff"/>
      <rect x="48" y="62" width="30" height="14" rx="7" fill="#10b981"/>
      <rect x="112" y="28" width="118" height="32" rx="14" fill="#ffffff" stroke="#c4b5fd" stroke-width="2"/>
      <text x="171" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#6c47ff" font-family="Noto Sans KR,sans-serif">내일 만날까요?</text>
      <rect x="112" y="72" width="118" height="32" rx="14" fill="#6c47ff"/>
      <text x="171" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff" font-family="Noto Sans KR,sans-serif">제가 전화할게요</text>
    `),

    // 14. 병원·금지·의무 (쉬어야 돼요 / 지 마세요)
    clinic_rest: wrap("#fff4f3", `
      <rect x="26" y="24" width="96" height="84" rx="14" fill="#ffffff" stroke="#a7f3d0" stroke-width="2"/>
      <rect x="67" y="40" width="14" height="34" rx="3" fill="#10b981"/>
      <rect x="57" y="50" width="34" height="14" rx="3" fill="#10b981"/>
      <text x="74" y="94" text-anchor="middle" font-size="10.5" font-weight="800" fill="#10b981" font-family="Noto Sans KR,sans-serif">푹 쉬어야 돼요</text>
      <rect x="138" y="24" width="96" height="84" rx="14" fill="#ffffff" stroke="#fecaca" stroke-width="2"/>
      <circle cx="186" cy="56" r="18" fill="none" stroke="#ef4444" stroke-width="4"/>
      <path d="M174 44 L198 68" stroke="#ef4444" stroke-width="4"/>
      <text x="186" y="94" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ef4444" font-family="Noto Sans KR,sans-serif">하면 안 돼요</text>
    `),

    // 15. 취미·여행 계획 (제주도 비행기 / 기타)
    hobby_travel: wrap("#eef6ff", `
      <rect x="24" y="24" width="212" height="84" rx="16" fill="#ffffff" stroke="#bfdbfe" stroke-width="2"/>
      <circle cx="72" cy="66" r="24" fill="#dbeafe"/>
      <path d="M58 66 L84 56 L76 66 L84 76 Z" fill="#3b82f6"/>
      <path d="M104 66 H148" stroke="#6c47ff" stroke-width="2.5" stroke-dasharray="4 4"/>
      <rect x="154" y="42" width="66" height="48" rx="12" fill="#6c47ff"/>
      <text x="187" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">제주도</text>
      <text x="187" y="79" text-anchor="middle" font-size="9" font-weight="700" fill="#ddd6fe" font-family="Noto Sans KR,sans-serif">여행 계획</text>
    `),

    // 16. 집·원룸·햇살 (것 같다 / 편이다 / 거든요)
    room_move: wrap("#fffbeb", `
      <rect x="34" y="24" width="192" height="84" rx="16" fill="#ffffff" stroke="#fde68a" stroke-width="2"/>
      <rect x="52" y="38" width="54" height="48" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
      <path d="M79 38 V86 M52 62 H106" stroke="#f59e0b" stroke-width="2"/>
      <path d="M114 52 L144 40 M114 66 L146 66 M114 80 L144 92" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
      <rect x="156" y="44" width="54" height="42" rx="10" fill="#10b981"/>
      <text x="183" y="69" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">따뜻해요</text>
    `),

    // 17. 요리 순서 (1. 씻기 → 2. 썰기 / 뚜껑 닫은 채로)
    recipe_steps: wrap("#fff7ed", `
      <rect x="20" y="26" width="92" height="80" rx="14" fill="#ffffff" stroke="#fed7aa" stroke-width="2"/>
      <circle cx="66" cy="54" r="16" fill="#dbeafe"/>
      <text x="66" y="59" text-anchor="middle" font-size="12" font-weight="900" fill="#2563eb">1</text>
      <text x="66" y="90" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d97706" font-family="Noto Sans KR,sans-serif">씻은 후에</text>
      <path d="M118 66 H140 M134 60 L141 66 L134 72" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="148" y="26" width="92" height="80" rx="14" fill="#ffffff" stroke="#fde68a" stroke-width="2"/>
      <circle cx="194" cy="54" r="16" fill="#fef3c7"/>
      <text x="194" y="59" text-anchor="middle" font-size="12" font-weight="900" fill="#d97706">2</text>
      <text x="194" y="90" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d97706" font-family="Noto Sans KR,sans-serif">썰어 주세요</text>
    `),

    // 18. 스마트폰 배터리 5% (밖에 + 부정 / -(으)면서)
    phone_battery: wrap("#fff4f3", `
      <rect x="46" y="34" width="154" height="64" rx="14" fill="#ffffff" stroke="#334155" stroke-width="3.5"/>
      <rect x="200" y="52" width="10" height="28" rx="4" fill="#334155"/>
      <rect x="54" y="42" width="22" height="48" rx="6" fill="#ef4444"/>
      <text x="136" y="72" text-anchor="middle" font-size="15" font-weight="900" fill="#ef4444" font-family="Noto Sans KR,sans-serif">5%밖에 안 남음</text>
    `),

    // 19. 2컷 변화 (처음 → 나중 / 어제 → 오늘)
    before_after: wrap("#f3efff", `
      <rect x="20" y="24" width="92" height="84" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <text x="66" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#64748b" font-family="Noto Sans KR,sans-serif">BEFORE</text>
      <circle cx="66" cy="78" r="14" fill="#e2e8f0"/>
      <path d="M120 66 H140 M134 60 L141 66 L134 72" fill="none" stroke="#6c47ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="148" y="24" width="92" height="84" rx="14" fill="#ffffff" stroke="#a7f3d0" stroke-width="2.5"/>
      <text x="194" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#10b981" font-family="Noto Sans KR,sans-serif">AFTER</text>
      <circle cx="194" cy="78" r="14" fill="#10b981"/>
      <path d="M188 78 L192 82 L201 73" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    `),

    // 20. 겉 vs 속 (-는 척하다 / -는 양)
    mask_contrast: wrap("#f3efff", `
      <rect x="24" y="24" width="94" height="84" rx="14" fill="#ffffff" stroke="#c4b5fd" stroke-width="2"/>
      <circle cx="71" cy="58" r="18" fill="#fef3c7"/>
      <path d="M63 62 Q71 70 79 62" fill="none" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/>
      <text x="71" y="94" text-anchor="middle" font-size="10" font-weight="800" fill="#6c47ff" font-family="Noto Sans KR,sans-serif">겉모습</text>
      <text x="130" y="70" text-anchor="middle" font-size="14" font-weight="900" fill="#94a3b8">≠</text>
      <rect x="142" y="24" width="94" height="84" rx="14" fill="#ffffff" stroke="#fecaca" stroke-width="2"/>
      <circle cx="189" cy="58" r="18" fill="#fee2e2"/>
      <path d="M181 66 Q189 58 197 66" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/>
      <text x="189" y="94" text-anchor="middle" font-size="10" font-weight="800" fill="#ef4444" font-family="Noto Sans KR,sans-serif">속마음</text>
    `),

    // 21. 부정적 원인 → 결과 (-는 바람에 / -는 탓에 / -는 통에)
    cause_negative: wrap("#fff4f3", `
      <rect x="18" y="30" width="92" height="72" rx="14" fill="#ffffff" stroke="#fecaca" stroke-width="2"/>
      <text x="64" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#ef4444" font-family="Noto Sans KR,sans-serif">갑작스런 원인</text>
      <rect x="34" y="68" width="60" height="18" rx="9" fill="#fee2e2"/>
      <text x="64" y="80.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626" font-family="Noto Sans KR,sans-serif">바람에 · 탓에</text>
      <path d="M116 66 H142 M136 60 L143 66 L136 72" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="148" y="30" width="94" height="72" rx="14" fill="#ef4444"/>
      <text x="195" y="63" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">예상 밖</text>
      <text x="195" y="80" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fecaca" font-family="Noto Sans KR,sans-serif">부정적 결과</text>
    `),

    // 22. 긍정적 원인 → 성과 (N 덕분에 / N에 힘입어)
    cause_positive: wrap("#eefbf6", `
      <rect x="18" y="30" width="92" height="72" rx="14" fill="#ffffff" stroke="#a7f3d0" stroke-width="2"/>
      <text x="64" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#059669" font-family="Noto Sans KR,sans-serif">긍정적 계기</text>
      <rect x="32" y="68" width="64" height="18" rx="9" fill="#d1fae5"/>
      <text x="64" y="80.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669" font-family="Noto Sans KR,sans-serif">덕분에 · 힘입어</text>
      <path d="M116 66 H142 M136 60 L143 66 L136 72" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="148" y="30" width="94" height="72" rx="14" fill="#10b981"/>
      <text x="195" y="63" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">좋은 성과</text>
      <text x="195" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#d1fae5" font-family="Noto Sans KR,sans-serif">성장 · 발전</text>
    `),

    // 23. 양면 대조 (반면에 / 한편 / 비해 / 대신에)
    balance_compare: wrap("#eef6ff", `
      <rect x="18" y="24" width="98" height="84" rx="14" fill="#ffffff" stroke="#93c5fd" stroke-width="2"/>
      <circle cx="67" cy="52" r="14" fill="#dbeafe"/>
      <text x="67" y="57" text-anchor="middle" font-size="13" font-weight="900" fill="#2563eb">A</text>
      <text x="67" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb" font-family="Noto Sans KR,sans-serif">한쪽 측면</text>
      <text x="130" y="70" text-anchor="middle" font-size="12" font-weight="900" fill="#64748b">VS</text>
      <rect x="144" y="24" width="98" height="84" rx="14" fill="#ffffff" stroke="#fca5a5" stroke-width="2"/>
      <circle cx="193" cy="52" r="14" fill="#fee2e2"/>
      <text x="193" y="57" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">B</text>
      <text x="193" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626" font-family="Noto Sans KR,sans-serif">반대·비교</text>
    `),

    // 24. 동시 충족 (+뿐만 아니라 / 물론 / 뿐더러 / 거니와)
    pro_plus: wrap("#f3efff", `
      <rect x="26" y="22" width="208" height="38" rx="12" fill="#ffffff" stroke="#c4b5fd" stroke-width="2"/>
      <circle cx="48" cy="41" r="10" fill="#6c47ff"/>
      <text x="48" y="45" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">1</text>
      <rect x="68" y="35" width="144" height="12" rx="6" fill="#ede9fe"/>
      <rect x="26" y="72" width="208" height="38" rx="12" fill="#6c47ff"/>
      <circle cx="48" cy="91" r="10" fill="#ffffff"/>
      <text x="48" y="95" text-anchor="middle" font-size="12" font-weight="900" fill="#6c47ff">+</text>
      <text x="140" y="95" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff" font-family="Noto Sans KR,sans-serif">뿐만 아니라 · 추가 장점</text>
    `),

    // 25. 비례 상승 곡선 (-(으)ㄹ수록 / -(으)ㅁ에 따라 / 만큼)
    proportional: wrap("#eefbf6", `
      <path d="M36 104 H228 M36 24 V104" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M44 96 Q118 86 214 34" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
      <circle cx="214" cy="34" r="6" fill="#6c47ff"/>
      <text x="130" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#059669" font-family="Noto Sans KR,sans-serif">커질수록 함께 증가</text>
    `),

    // 26. 조건 게이트 (-는 한 / -지 않는 한 / -지 않고서는)
    condition_gate: wrap("#fffbeb", `
      <rect x="24" y="34" width="84" height="64" rx="14" fill="#ffffff" stroke="#f59e0b" stroke-width="2.5"/>
      <text x="66" y="63" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d97706" font-family="Noto Sans KR,sans-serif">필수 조건</text>
      <text x="66" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e" font-family="Noto Sans KR,sans-serif">IF / ONLY IF</text>
      <path d="M114 66 H144 M138 60 L145 66 L138 72" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="150" y="34" width="86" height="64" rx="14" fill="#10b981"/>
      <text x="193" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">통과 · 가능</text>
    `),

    // 27. 뉴스·간접화법 전달 (다고 한다 / 냐고 / 라고 / 알려지다)
    news_quote: wrap("#eef6ff", `
      <rect x="20" y="24" width="96" height="54" rx="14" fill="#3b82f6"/>
      <text x="68" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">원래 발화·보도</text>
      <text x="68" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dbeafe" font-family="Noto Sans KR,sans-serif">"..."</text>
      <path d="M122 52 L142 74" stroke="#6c47ff" stroke-width="3" stroke-linecap="round"/>
      <rect x="144" y="54" width="96" height="54" rx="14" fill="#ffffff" stroke="#6c47ff" stroke-width="2.5"/>
      <text x="192" y="78" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6c47ff" font-family="Noto Sans KR,sans-serif">전달·인용</text>
      <text x="192" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b" font-family="Noto Sans KR,sans-serif">-다고 합니다</text>
    `),

    // 28. 시사 트렌드·기점 차트 (-는 추세이다 / 기점으로 / 전망)
    trend_chart: wrap("#f3efff", `
      <rect x="34" y="78" width="26" height="28" rx="6" fill="#ddd6fe"/>
      <rect x="74" y="64" width="26" height="42" rx="6" fill="#c4b5fd"/>
      <rect x="114" y="48" width="26" height="58" rx="6" fill="#8b5cf6"/>
      <rect x="154" y="34" width="26" height="72" rx="6" fill="#6c47ff"/>
      <rect x="194" y="22" width="26" height="84" rx="6" fill="#ff705d"/>
      <text x="130" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#5835e5" font-family="Noto Sans KR,sans-serif">추세 · 전망 · 기점</text>
    `),

    // 29. 기운 시소 (N에 치우치다 / 갈등과 균형)
    seesaw_tilt: wrap("#fff7ed", `
      <polygon points="130,78 114,106 146,106" fill="#64748b"/>
      <g transform="rotate(-11 130 78)">
        <rect x="36" y="72" width="188" height="10" rx="5" fill="#6c47ff"/>
        <rect x="48" y="42" width="44" height="30" rx="8" fill="#ff705d"/>
        <text x="70" y="61" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Noto Sans KR,sans-serif">쏠림</text>
        <circle cx="198" cy="58" r="13" fill="#10b981"/>
      </g>
    `),

    // 30. 법치·원칙 방패 (N에 의거하여 / 입각하여 / 불문하고)
    law_shield: wrap("#eef6ff", `
      <path d="M130 18 L184 36 V68 C184 94 156 110 130 118 C104 110 76 94 76 68 V36 Z" fill="#3b82f6"/>
      <path d="M130 28 L174 43 V67 C174 88 152 101 130 108 C108 101 86 88 86 67 V43 Z" fill="#ffffff"/>
      <text x="130" y="64" text-anchor="middle" font-size="11.5" font-weight="900" fill="#2563eb" font-family="Noto Sans KR,sans-serif">원칙 · 법</text>
      <text x="130" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b" font-family="Noto Sans KR,sans-serif">기준 · 보호</text>
    `),

    // 31. 역사·단계 타임라인 (V-기까지 / N에 앞서 / V-고서)
    timeline_history: wrap("#f3efff", `
      <line x1="34" y1="64" x2="226" y2="64" stroke="#c4b5fd" stroke-width="4" stroke-linecap="round"/>
      <circle cx="52" cy="64" r="12" fill="#8b5cf6"/>
      <text x="52" y="68" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">1</text>
      <circle cx="130" cy="64" r="12" fill="#6c47ff"/>
      <text x="130" y="68" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">2</text>
      <circle cx="208" cy="64" r="14" fill="#10b981"/>
      <text x="208" y="68" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">3</text>
      <text x="130" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5835e5" font-family="Noto Sans KR,sans-serif">단계 · 과정 · 도달</text>
    `),

    // 32. 학술·비평 돋보기 (비추어 볼 때 / 시사하다 / 고자 함이다)
    research_lens: wrap("#eefbf6", `
      <rect x="34" y="24" width="110" height="84" rx="12" fill="#ffffff" stroke="#a7f3d0" stroke-width="2"/>
      <rect x="48" y="40" width="60" height="8" rx="4" fill="#6c47ff"/>
      <rect x="48" y="56" width="80" height="7" rx="3.5" fill="#cbd5e1"/>
      <rect x="48" y="70" width="72" height="7" rx="3.5" fill="#cbd5e1"/>
      <rect x="48" y="84" width="48" height="7" rx="3.5" fill="#10b981"/>
      <circle cx="178" cy="58" r="24" fill="#ffffff" stroke="#6c47ff" stroke-width="4"/>
      <line x1="196" y1="76" x2="218" y2="98" stroke="#6c47ff" stroke-width="6" stroke-linecap="round"/>
      <text x="178" y="62" text-anchor="middle" font-size="10.5" font-weight="900" fill="#6c47ff" font-family="Noto Sans KR,sans-serif">분석</text>
    `)
  };

  // Smart pattern + lesson resolver covering all 68 lessons / 272 grammar patterns
  function resolveSceneKey(lessonId, pattern) {
    const p = String(pattern || "");
    if (/이 \/ 그 \/ 저/.test(p)) return "point_book";
    if (/있어요|없어요/.test(p)) return "desk_exist";
    if (/장소·위치|N의/.test(p)) return "bag_inside";
    if (/아니다|지 않다/.test(p)) return "not_equal";
    if (/은\/는|이에요|N도|주격/.test(p)) return "intro_badge";
    if (/시간|부터|전에|후에|몇 시|동안/.test(p)) return "clock_range";
    if (/하고|주세요|네요|군요/.test(p)) return "food_order";
    if (/보다|단위|고 싶다|선택/.test(p)) return "price_compare";
    if (/아서\/어서|때문에/.test(p)) return "rain_umbrella";
    if (/불규칙|지만|거예요/.test(p) && lessonId === "b1_l8") return "weather_seasons";
    if (/시-|고 있다|께서|A-\(으\)ㄴ N/.test(p)) return "family_honor";
    if (/교통|수 있다|에서 N까지|길에/.test(p)) return "subway_map";
    if (/ㄹ까요|ㄹ게요|못 |는데|래요/.test(p)) return "phone_busy";
    if (/야 되다|면 안 되다|지 마세요|어서는 안/.test(p)) return "clinic_rest";
    if (/줄 알다|려고|ㄹ까 하다|N\(이\)나/.test(p)) return "hobby_travel";
    if (/것 같다|편이다|거든요/.test(p)) return "room_move";
    if (/채로|쉽다|마다/.test(p)) return "recipe_steps";
    if (/밖에|면서|적이/.test(p)) return "phone_battery";
    if (/척하다|는 양/.test(p)) return "mask_contrast";
    if (/바람에|탓에|통에|느라고|나머지|말미암아|기인/.test(p)) return "cause_negative";
    if (/덕분에|힘입어|계기로/.test(p)) return "cause_positive";
    if (/반면|비해|대신에|한편|보다는|느니|라기보다|바에야|망정|지언정|더라도|지라도|불구하고|건만/.test(p)) return "balance_compare";
    if (/뿐만 아니라|물론|뿐더러|거니와|겸|고도 남다|그치지 않고/.test(p)) return "pro_plus";
    if (/ㄹ수록|따라|만큼/.test(p)) return "proportional";
    if (/는 한|않는 한|한해|않고서는|려면|면/.test(p)) return "condition_gate";
    if (/다고|냐고|라고|알려지다|나타났다/.test(p)) return "news_quote";
    if (/추세|기점으로|전망|실정|양상|지경/.test(p)) return "trend_chart";
    if (/치우치다|둘러싸고|갈등/.test(p)) return "seesaw_tilt";
    if (/의거|입각|막론|불문|의해|규범|반하여|국한/.test(p)) return "law_shield";
    if (/기까지|앞서|고서|고 나서|고 나니|기 시작/.test(p)) return "timeline_history";
    if (/비추어|시사|고자|바이다|바가 크다|듯하다|다시피|셈/.test(p)) return "research_lens";
    if (/아\/어지다|더니|아\/어 가다|아\/어 오다|되다/.test(p)) return "before_after";
    // Level-aware graceful fallback
    if (lessonId.startsWith("b1_")) return "intro_badge";
    if (lessonId.startsWith("b2_")) return "before_after";
    if (lessonId.startsWith("i1_")) return "balance_compare";
    if (lessonId.startsWith("i2_")) return "trend_chart";
    if (lessonId.startsWith("a1_")) return "seesaw_tilt";
    return "research_lens";
  }

  window.GAGA_GRAMMAR_ART = {
    SCENES,
    getSvg(lessonId, pattern) {
      const key = resolveSceneKey(lessonId, pattern);
      return SCENES[key] || SCENES.point_book;
    }
  };
})();
