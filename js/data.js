/* =========================================================================
 * 2. BỘ 10 CHỦ ĐỀ HÌNH ĐẾM ĐÁNG YÊU & 10 CHƯỚNG NGẠI VẬT PHÉP THUẬT
 * ========================================================================= */
const COUNTABLE_THEMES = [
    {
        name: 'quả táo đỏ',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><path d="M18 10 C11 6 5 13 7 22 C9 29 15 32 18 29 C21 32 27 29 29 22 C31 13 25 6 18 10 Z" fill="#FF5252" stroke="#FFF" stroke-width="2"/><path d="M18 10 Q19 4 23 5" stroke="#78350F" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="22" cy="7" rx="4" ry="2.2" transform="rotate(-20 22 7)" fill="#4ADE80"/></svg>`
    },
    {
        name: 'quả dâu tây',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><path d="M18 32 C8 26 6 14 12 10 C15 8 21 8 24 10 C30 14 28 26 18 32 Z" fill="#ff3b6b" stroke="#FFF" stroke-width="2"/><path d="M12 9 Q18 3 24 9 Q18 12 12 9 Z" fill="#34D399"/><circle cx="15" cy="17" r="1.4" fill="#FFF3B0"/><circle cx="21" cy="17" r="1.4" fill="#FFF3B0"/><circle cx="18" cy="23" r="1.4" fill="#FFF3B0"/></svg>`
    },
    {
        name: 'ngôi sao vàng',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><polygon points="18,3 22.5,12.5 33,14 25.2,21.2 27.2,31.5 18,26.5 8.8,31.5 10.8,21.2 3,14 13.5,12.5" fill="#FFD166" stroke="#F59E0B" stroke-width="1.8" stroke-linejoin="round"/></svg>`
    },
    {
        name: 'chiếc vương miện',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><polygon points="5,27 4,11 12,18 18,8 24,18 32,11 31,27" fill="#FFD166" stroke="#D97706" stroke-width="2" stroke-linejoin="round"/><circle cx="18" cy="19" r="2.6" fill="#ff3b6b"/><circle cx="10" cy="22" r="1.8" fill="#38BDF8"/><circle cx="26" cy="22" r="1.8" fill="#38BDF8"/></svg>`
    },
    {
        name: 'bông hoa đào',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><g transform="translate(18,18)"><circle cx="0" cy="-9" r="6.5" fill="#ff5c8a" stroke="#FFF" stroke-width="1.5"/><circle cx="8.5" cy="-3" r="6.5" fill="#ff5c8a" stroke="#FFF" stroke-width="1.5"/><circle cx="5.5" cy="7.5" r="6.5" fill="#ff5c8a" stroke="#FFF" stroke-width="1.5"/><circle cx="-5.5" cy="7.5" r="6.5" fill="#ff5c8a" stroke="#FFF" stroke-width="1.5"/><circle cx="-8.5" cy="-3" r="6.5" fill="#ff5c8a" stroke="#FFF" stroke-width="1.5"/><circle cx="0" cy="0" r="5.5" fill="#FFD166"/></g></svg>`
    },
    {
        name: 'chú bướm xinh',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><ellipse cx="11" cy="14" rx="7" ry="6" fill="#C084FC" stroke="#FFF" stroke-width="1.5"/><ellipse cx="25" cy="14" rx="7" ry="6" fill="#C084FC" stroke="#FFF" stroke-width="1.5"/><ellipse cx="12" cy="23" rx="5.5" ry="5" fill="#FF8DA1" stroke="#FFF" stroke-width="1.5"/><ellipse cx="24" cy="23" rx="5.5" ry="5" fill="#FF8DA1" stroke="#FFF" stroke-width="1.5"/><rect x="16.5" y="9" width="3" height="18" rx="1.5" fill="#6D2E46"/></svg>`
    },
    {
        name: 'bánh kem dâu',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><path d="M10 20 L13 31 L23 31 L26 20 Z" fill="#FBBF24" stroke="#FFF" stroke-width="1.8"/><path d="M8 19 Q8 11 18 11 Q28 11 28 19 Q24 22 18 21 Q12 22 8 19 Z" fill="#FF8DA1" stroke="#FFF" stroke-width="1.8"/><circle cx="18" cy="8" r="3.2" fill="#FF2E55"/></svg>`
    },
    {
        name: 'trái tim hồng',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><path d="M18 30 L7 19 C3 14 6 7 12 7 C15 7 17 9 18 11 C19 9 21 7 24 7 C30 7 33 14 29 19 Z" fill="#FF5C77" stroke="#FFF" stroke-width="2" stroke-linejoin="round"/></svg>`
    },
    {
        name: 'nấm đỏ chấm trắng',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><rect x="13" y="19" width="10" height="12" rx="4" fill="#FFF5EB" stroke="#E6CCB2" stroke-width="1.8"/><path d="M5 20 C5 7 31 7 31 20 Z" fill="#FF5252" stroke="#FFF" stroke-width="2"/><circle cx="13" cy="14" r="2.2" fill="#FFF"/><circle cx="20" cy="12" r="2.5" fill="#FFF"/><circle cx="24" cy="16" r="1.8" fill="#FFF"/></svg>`
    },
    {
        name: 'viên ngọc pha lê',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><polygon points="18,4 30,14 25,31 11,31 6,14" fill="#38BDF8" stroke="#0284C7" stroke-width="1.8"/><polygon points="18,8 25,15 22,27 14,27 11,15" fill="#BAE6FD" opacity="0.8"/></svg>`
    }
];

const OBSTACLE_DESIGNS = [
    {
        title: 'Bụi Mâm Xôi Pha Lê',
        svg: `<svg viewBox="0 0 150 92" class="w-full h-full drop-shadow"><path d="M14 88 Q10 42 42 36 Q75 12 108 36 Q140 42 136 88 Z" fill="#2BB673" stroke="#FFF" stroke-width="2.8"/><polygon points="44,40 53,54 44,66 35,54" fill="#ff3b6b" stroke="#FFF" stroke-width="2"/><polygon points="75,28 85,44 75,58 65,44" fill="#ff5c8a" stroke="#FFF" stroke-width="2"/><polygon points="106,40 115,54 106,66 97,54" fill="#C084FC" stroke="#FFF" stroke-width="2"/><circle cx="60" cy="70" r="7" fill="#FFD166" stroke="#FFF" stroke-width="1.8"/><circle cx="92" cy="70" r="7" fill="#ff85a8" stroke="#FFF" stroke-width="1.8"/></svg>`
    },
    {
        title: 'Nấm Khổng Lồ Chấm Bi',
        svg: `<svg viewBox="0 0 150 92" class="w-full h-full drop-shadow"><path d="M52 48 L46 88 Q75 92 104 88 L98 48 Z" fill="#FFF5EB" stroke="#F3D5B5" stroke-width="2.5"/><path d="M18 52 C18 12 132 12 132 52 Q75 60 18 52 Z" fill="#FF5C77" stroke="#FFF" stroke-width="3"/><circle cx="48" cy="34" r="8" fill="#FFF"/><circle cx="78" cy="26" r="10" fill="#FFF"/><circle cx="105" cy="37" r="7" fill="#FFF"/><circle cx="66" cy="66" r="3" fill="#4A2C40"/><circle cx="84" cy="66" r="3" fill="#4A2C40"/><path d="M70 73 Q75 78 80 73" fill="none" stroke="#FF5C77" stroke-width="2.5" stroke-linecap="round"/></svg>`
    },
    {
        title: 'Người Đá Ngái Ngủ',
        svg: `<svg viewBox="0 0 150 92" class="w-full h-full drop-shadow"><rect x="30" y="22" width="90" height="66" rx="28" fill="#94A3B8" stroke="#FFF" stroke-width="3"/><ellipse cx="48" cy="18" rx="12" ry="8" fill="#68D391"/><circle cx="48" cy="14" r="4" fill="#FF8DA1"/><path d="M53 50 Q60 56 67 50" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round"/><path d="M83 50 Q90 56 97 50" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round"/><circle cx="75" cy="66" r="5" fill="#475569"/><text x="108" y="26" fill="#64748B" font-size="14" font-weight="bold">Zzz</text></svg>`
    },
    {
        title: 'Cầu Vồng Chắn Ngang',
        svg: `<svg viewBox="0 0 150 92" class="w-full h-full drop-shadow"><path d="M22 82 A53 53 0 0 1 128 82" fill="none" stroke="#FF5C77" stroke-width="10"/><path d="M32 82 A43 43 0 0 1 118 82" fill="none" stroke="#FFD166" stroke-width="10"/><path d="M42 82 A33 33 0 0 1 108 82" fill="none" stroke="#4ADE80" stroke-width="10"/><path d="M52 82 A23 23 0 0 1 98 82" fill="none" stroke="#38BDF8" stroke-width="10"/><ellipse cx="26" cy="80" rx="20" ry="11" fill="#FFF"/><ellipse cx="124" cy="80" rx="20" ry="11" fill="#FFF"/></svg>`
    },
    {
        title: 'Bụi Hoa Hồng Cổ Tích',
        svg: `<svg viewBox="0 0 150 92" class="w-full h-full drop-shadow"><path d="M16 86 Q12 42 45 36 Q75 16 105 36 Q138 42 134 86 Z" fill="#34D399" stroke="#FFF" stroke-width="3"/><circle cx="45" cy="56" r="10" fill="#FF5C77" stroke="#FFF" stroke-width="2"/><circle cx="75" cy="42" r="11" fill="#FF8DA1" stroke="#FFF" stroke-width="2"/><circle cx="105" cy="58" r="10" fill="#FFD166" stroke="#FFF" stroke-width="2"/><circle cx="65" cy="70" r="8" fill="#FFB3C6"/></svg>`
    },
    {
        title: 'Rương Kho Báu Hoàng Gia',
        svg: `<svg viewBox="0 0 150 92" class="w-full h-full drop-shadow"><rect x="26" y="42" width="98" height="46" rx="8" fill="#D97706" stroke="#FFF" stroke-width="2.5"/><path d="M24 44 Q75 14 126 44 Z" fill="#F59E0B" stroke="#FFF" stroke-width="2.5"/><rect x="66" y="38" width="18" height="22" rx="5" fill="#FEF08A" stroke="#B45309" stroke-width="2"/><circle cx="75" cy="49" r="3" fill="#B45309"/></svg>`
    },
    {
        title: 'Khối Pha Lê Băng Tuyết',
        svg: `<svg viewBox="0 0 150 92" class="w-full h-full drop-shadow"><polygon points="35,88 25,46 55,16 82,36 72,88" fill="#70D6FF" stroke="#FFF" stroke-width="2.5"/><polygon points="62,88 75,12 108,28 124,58 112,88" fill="#38BDF8" stroke="#FFF" stroke-width="2.5"/><polygon points="50,88 68,42 96,50 92,88" fill="#BAE6FD" stroke="#FFF" stroke-width="2"/></svg>`
    },
    {
        title: 'Cổng Kẹo Ngọt Ngào',
        svg: `<svg viewBox="0 0 150 92" class="w-full h-full drop-shadow"><path d="M34 88 L34 36 A16 16 0 0 1 66 36" fill="none" stroke="#FF5C77" stroke-width="12" stroke-linecap="round"/><path d="M34 88 L34 36 A16 16 0 0 1 66 36" fill="none" stroke="#FFF" stroke-width="12" stroke-dasharray="10 10" stroke-linecap="round"/><path d="M116 88 L116 36 A16 16 0 0 0 84 36" fill="none" stroke="#FF5C77" stroke-width="12" stroke-linecap="round"/><path d="M116 88 L116 36 A16 16 0 0 0 84 36" fill="none" stroke="#FFF" stroke-width="12" stroke-dasharray="10 10" stroke-linecap="round"/><circle cx="75" cy="52" r="16" fill="#FFD166" stroke="#FFF" stroke-width="3"/></svg>`
    },
    {
        title: 'Quả Bí Ngô Phép Thuật',
        svg: `<svg viewBox="0 0 150 92" class="w-full h-full drop-shadow"><ellipse cx="52" cy="56" rx="26" ry="30" fill="#FB923C" stroke="#FFF" stroke-width="2.5"/><ellipse cx="98" cy="56" rx="26" ry="30" fill="#FB923C" stroke="#FFF" stroke-width="2.5"/><ellipse cx="75" cy="56" rx="28" ry="32" fill="#F97316" stroke="#FFF" stroke-width="2.5"/><path d="M75 24 Q78 10 88 14" fill="none" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/><circle cx="66" cy="52" r="3.5" fill="#FFF"/><circle cx="84" cy="52" r="3.5" fill="#FFF"/><path d="M68 64 Q75 70 82 64" fill="none" stroke="#FFF" stroke-width="3" stroke-linecap="round"/></svg>`
    },
    {
        title: 'Cổng Sao Hoàng Gia',
        svg: `<svg viewBox="0 0 150 92" class="w-full h-full drop-shadow"><rect x="24" y="20" width="102" height="68" rx="16" fill="#FF8DA1" stroke="#FFF" stroke-width="3"/><rect x="36" y="30" width="78" height="58" rx="12" fill="#FFF0F5"/><polygon points="75,36 81,50 96,52 85,62 88,76 75,69 62,76 65,62 54,52 69,50" fill="#FFD166" stroke="#FFB703" stroke-width="2"/></svg>`
    }
];

/* =========================================================================
 * 4. CẤU HÌNH DẠNG BÀI TẬP, 3 CẤP ĐỘ SỐ, 4 ĐỘ KHÓ & TRẠNG THÁI HÀNH TRÌNH
 * ========================================================================= */
const EXERCISE_MODES = {
    'mixed': {
        key: 'mixed',
        icon: '🎲',
        shortTag: '🎲 Trộn đều',
        title: 'Trộn xen kẽ tất cả',
        subtitle: 'Trộn đều các dạng bài đang chọn',
        desc: '🎲 Trộn xen kẽ: Đổi mới liên tục qua các dạng bài trên đường tới Lâu Đài!'
    },
    'classic': {
        key: 'classic',
        unit: 1,
        stages: [1, 2, 3],
        tracePolicy: 'auto',
        duelReady: true,
        icon: '🍎',
        shortTag: '🍎 Đếm cơ bản',
        title: 'Đếm hình cơ bản',
        subtitle: 'Đếm nhóm hình 0–20 & chọn số',
        desc: '🍎 Đếm hình cơ bản: Chạm đếm các hình cổ tích sau dấu "?" (hỗ trợ cả số 0 và 11–20) rồi chọn thẻ chữ số tương ứng.'
    },
    'ten_frame_count': {
        key: 'ten_frame_count',
        unit: 1,
        stages: [1, 2, 3],
        tracePolicy: 'auto',
        duelReady: true,
        icon: '🟩',
        shortTag: '🟩 Khung 10 ô',
        title: 'Đếm Khung 10 ô',
        subtitle: 'Nhận biết lượng trên lưới 2×5',
        desc: '🟩 Khung 10 ô (Ten Frame): Quan sát và đếm đồ vật đặt trong khung 10 ô tiêu chuẩn (kèm mẹo hàng trên = 5) rồi chọn chữ số đúng.'
    },
    'ten_frame_make': {
        key: 'ten_frame_make',
        unit: 1,
        stages: [1],
        tracePolicy: 'auto',
        duelReady: true,
        icon: '🥕',
        shortTag: '🥕 Thêm cho đủ',
        title: 'Thêm đủ Khung 10 ô',
        subtitle: 'Thêm cà rốt cho đủ số yêu cầu',
        desc: '🥕 Thêm cho đủ (Khung 10 ô): Khung đã có sẵn một vài vật, bé chạm thêm vào các ô trống sao cho tổng số vật đúng bằng số yêu cầu.'
    },
    'make_quantity': {
        key: 'make_quantity',
        unit: 1,
        stages: [1],
        tracePolicy: 'auto',
        duelReady: true,
        icon: '🎨',
        shortTag: '🎨 Tạo & Tô số',
        title: 'Tạo & Tô đủ số lượng',
        subtitle: 'Trồng hoa, tô màu lá, chọn N vật',
        desc: '🎨 Tạo & Tô đủ số lượng: Trồng đúng số bông hoa trên chậu, tô màu đủ số chiếc lá vàng/xanh, hoặc đánh dấu chọn đúng N đồ vật.'
    },
    'scene_count': {
        key: 'scene_count',
        unit: 1,
        stages: [1, 2, 3, 5],
        tracePolicy: 'auto',
        duelReady: true,
        icon: '🏡',
        shortTag: '🏡 Đếm tranh',
        title: 'Tìm đếm trong tranh',
        subtitle: 'Nhà, đồi, nông trại, Safari, vườn táo',
        desc: '🏡 Tìm đếm trong tranh: Quan sát bức tranh tổng hợp (ngôi nhà cổ tích, ngọn đồi, nông trại, thảo nguyên Safari, vườn táo...) và đếm đúng chi tiết được hỏi.'
    },
    'compare_more_less': {
        key: 'compare_more_less',
        unit: 1,
        stages: [1],
        tracePolicy: 'optional_target',
        duelReady: true,
        icon: '⚖️',
        shortTag: '⚖️ Nhiều – Ít',
        title: 'So sánh Nhiều – Ít',
        subtitle: 'Đếm dây cờ, giỏ quả để so sánh',
        desc: '⚖️ So sánh Nhiều hơn – Ít hơn: Đếm số lá cờ hoặc đồ vật ở các nhóm rồi chạm chọn bên có NHIỀU NHẤT hoặc ÍT NHẤT.'
    },
    'order_sequence': {
        key: 'order_sequence',
        unit: 1,
        stages: [1, 2, 4],
        tracePolicy: 'optional_target',
        duelReady: true,
        icon: '🐣',
        shortTag: '🐣 Thứ tự & Khuyết',
        title: 'Thứ tự & Điền số khuyết',
        subtitle: 'Trình tự 1-2-3, đoàn xe & số khuyết',
        desc: '🐣 Thứ tự & Dãy số: Xếp câu chuyện theo trình tự 1 → 2 → 3, xếp đoàn xe số qua đồi và điền chữ số còn thiếu trong dãy số.'
    },
    'position_spatial': {
        key: 'position_spatial',
        unit: 1,
        stages: [1],
        tracePolicy: 'optional_target',
        duelReady: true,
        icon: '🧭',
        shortTag: '🧭 Không gian',
        title: 'Vị trí không gian',
        subtitle: 'Trên, dưới, ở giữa & qua cầu số',
        desc: '🧭 Vị trí không gian: Tìm đúng chữ số theo vị trí (phía trên, phía dưới, ở giữa, bên trái/phải) và lái xe qua đúng cây cầu số.'
    }
};

const LEGACY_STAGE1_KEYS = [
    'classic',
    'ten_frame_count',
    'ten_frame_make',
    'make_quantity',
    'scene_count',
    'compare_more_less',
    'order_sequence',
    'position_spatial'
];

const CONCRETE_EXERCISE_KEYS = [...LEGACY_STAGE1_KEYS];

const LEVEL_CONFIGS = {
    '1-5': {
        key: '1-5',
        icon: '🌟',
        shortRange: '1–5',
        title: 'Từ 1 đến 5',
        numbers: [1, 2, 3, 4, 5],
        gridClass: 'grid-cols-5 gap-2 sm:gap-3',
        cardSizeClass: 'h-[52px] sm:h-16 text-2xl sm:text-4xl py-2.5',
        nextLevel: '5-10',
        nextBtnText: '🌈 Chơi tiếp Cấp 5 – 10!',
        honorTitle: 'Huy hiệu: Ngôi Sao Nhỏ Thông Thái 🌟'
    },
    '5-10': {
        key: '5-10',
        icon: '🌈',
        shortRange: '5–10',
        title: 'Từ 5 đến 10',
        numbers: [5, 6, 7, 8, 9, 10],
        gridClass: 'grid-cols-3 gap-2 sm:gap-2.5',
        cardSizeClass: 'h-12 sm:h-14 text-2xl sm:text-3xl',
        nextLevel: '1-10',
        nextBtnText: '👑 Chinh phục Đủ số 1 – 10!',
        honorTitle: 'Huy hiệu: Cầu Vồng Chinh Phục Số Lớn 🌈'
    },
    '1-10': {
        key: '1-10',
        icon: '👑',
        shortRange: '1–10',
        title: 'Từ 1 đến 10',
        numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        gridClass: 'grid-cols-5 gap-1.5 sm:gap-2.5',
        cardSizeClass: 'h-11 sm:h-14 text-xl sm:text-3xl',
        nextLevel: '0-12',
        nextBtnText: '🌻 Thử sức Dải số 0 – 12!',
        honorTitle: 'Danh hiệu: Vương Miện Hoàng Gia 1–10 👑'
    },
    '0-12': {
        key: '0-12',
        icon: '🌻',
        shortRange: '0–12',
        title: 'Từ 0 đến 12',
        numbers: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        gridClass: 'grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-2',
        cardSizeClass: 'h-11 sm:h-14 text-xl sm:text-3xl',
        nextLevel: '10-20',
        nextBtnText: '🌼 Khám phá Số Teen 10 – 20!',
        honorTitle: 'Huy hiệu: Mặt Trời Chinh Phục 0–12 🌻'
    },
    '10-20': {
        key: '10-20',
        icon: '🌼',
        shortRange: '10–20',
        title: 'Từ 10 đến 20',
        numbers: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
        gridClass: 'grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-2',
        cardSizeClass: 'h-11 sm:h-14 text-xl sm:text-3xl',
        nextLevel: '0-20',
        nextBtnText: '🏆 Tổng ôn Trọn bộ 0 – 20!',
        honorTitle: 'Huy hiệu: Hiệp Sĩ Số Teen 10–20 🌼'
    },
    '0-20': {
        key: '0-20',
        icon: '🏆',
        shortRange: '0–20',
        title: 'Trọn bộ 0 đến 20',
        numbers: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
        gridClass: 'grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-2',
        cardSizeClass: 'h-11 sm:h-14 text-xl sm:text-3xl',
        nextLevel: null,
        nextBtnText: '',
        honorTitle: 'Danh hiệu: Quán Quân Số Học 0–20 🏆'
    }
};

const DIFFICULTY_CONFIGS = {
    'easy': {
        key: 'easy',
        icon: '🌱',
        shortTag: '🌱 Dễ',
        summaryTag: '🌱 Cho sai 3 lần',
        maxMistakes: 3,
        nextDifficulty: 'medium',
        nextDiffBtnText: '🔥 Thử sức Độ khó cao hơn (⭐ Vừa)!',
        ruleText: '🌱 Dễ: Được chọn sai tối đa 3 lần mỗi câu. Sai quá 3 lần mới làm lại ở cuối đường.'
    },
    'medium': {
        key: 'medium',
        icon: '⭐',
        shortTag: '⭐ Vừa',
        summaryTag: '⭐ Cho sai 1 lần',
        maxMistakes: 1,
        nextDifficulty: 'hard',
        nextDiffBtnText: '🔥 Thử sức Độ khó cao hơn (🔥 Khó)!',
        ruleText: '⭐ Vừa: Chỉ được chọn sai tối đa 1 lần mỗi câu. Sai quá 1 lần sẽ không tính câu đó và phải làm lại ở cuối đường.'
    },
    'hard': {
        key: 'hard',
        icon: '🔥',
        shortTag: '🔥 Khó',
        summaryTag: '🔥 Không được sai',
        maxMistakes: 0,
        nextDifficulty: 'perfect',
        nextDiffBtnText: '💎 Thử sức Chế độ Hoàn hảo!',
        ruleText: '🔥 Khó: Không được chọn sai! Nếu chọn sai sẽ không tính câu đó và phải làm lại ở cuối đường.'
    },
    'perfect': {
        key: 'perfect',
        icon: '💎',
        shortTag: '💎 Hoàn hảo',
        summaryTag: '💎 Hoàn hảo 100%',
        maxMistakes: 0,
        nextDifficulty: null,
        nextDiffBtnText: '',
        ruleText: '💎 Hoàn hảo: Phải đúng trọn vẹn cả vòng không sai lần nào mới kết thúc! Nếu có sai sẽ tự động làm tiếp cấp độ đó.'
    }
};

const MIN_QUESTION_COUNT = 1;
const MAX_QUESTION_COUNT = 30;
const QUESTION_COUNT_PRESETS = [3, 5, 10, 15, 20];

const CHARACTER_ORDER = ['princess_cat', 'prince_dog'];

const CHARACTER_CONFIGS = {
    princess_cat: {
        key: 'princess_cat',
        themeClass: '',
        heroName: 'Công Chúa',
        heroNameLower: 'công chúa',
        petName: 'Mèo Con',
        petNameLower: 'mèo con',
        greeterName: 'Hoàng Tử',
        greeterNameLower: 'hoàng tử',
        pairName: 'Công Chúa & Mèo Con',
        pairShortName: 'Công Chúa & Mèo',
        pairSpeech: 'công chúa và mèo con',
        gameTitle: 'Công Chúa Chạy Tới Lâu Đài',
        pageTitle: 'Công Chúa Chạy Tới Lâu Đài — Bé Học Đếm & Tập Viết Số',
        tagline: 'Tông hồng cổ tích • Meo~ 💗',
        heroEmoji: '👸',
        petEmoji: '🐱',
        greeterEmoji: '🤴',
        heartEmoji: '💗',
        runnerEmoji: '🏃‍♀️',
        petCallShort: 'Meo~',
        petCallPet: 'Meo~ 💗',
        petCallCheer: 'Meo~ Giỏi! 🌟',
        petCallStart: 'Meo~ Đi thôi! 🐾',
        petCallFallOff: 'Meo~ Mất xe rồi! 🐾',
        petCallSad: 'Cố lên~ 🐾',
        petCallVictory: 'Meo meo! 💖',
        reunionGreeting: 'Công chúa về rồi! 💖',
        reunionQuote: '“Công chúa về rồi!”',
        reunionFeedback: '🤴💖👸 Hoàng Tử chạy từ Lâu Đài ra đón: “Công chúa về rồi!”',
        reunionSpeech: 'Hoan hô! Công chúa về rồi! Hoàng tử đã chạy ra đón và ôm công chúa tại lâu đài! Bé giỏi lắm!',
        victoryLead: 'Hoàng Tử đã chạy ra ôm Công Chúa thật chặt!',
        victoryBannerIcons: '🌟👸💖🤴🐱🌟',
        heroSparkles: ['✨', '⭐', '💖'],
        petSparkles: ['🐾', '💗', '✨'],
        greeterSparkles: ['✨', '⭐', '💙', '🌟'],
        themeColorMeta: '#ffe3ec',
        confettiColors: ['#FF5C77', '#FFD166', '#70D6FF', '#34D399', '#FF8DA1', '#C084FC'],
        tracingColors: {
            upcomingOuter: '#f3d1de',
            upcomingInner: '#fff9fb',
            upcomingDash: '#e6b3c6',
            activeOuter: '#ff85a8',
            activeInner: '#fff0f5',
            activeDash: '#ff5c8a',
            strokeMain: '#ff3b6b',
            strokeGlow: 'rgba(255, 92, 138, 0.8)',
            strokeCore: '#FFD166',
            strokeCoreActive: '#FFE082',
            particles: ['#ff3b6b', '#ff5c8a', '#FFD166', '#34D399', '#60A5FA'],
            confetti: ['#ff3b6b', '#ff5c8a', '#FFD166', '#34D399', '#70D6FF', '#C084FC']
        }
    },
    prince_dog: {
        key: 'prince_dog',
        themeClass: 'theme-prince',
        heroName: 'Hoàng Tử',
        heroNameLower: 'hoàng tử',
        petName: 'Chó Con',
        petNameLower: 'chó con',
        greeterName: 'Công Chúa',
        greeterNameLower: 'công chúa',
        pairName: 'Hoàng Tử & Chó Con',
        pairShortName: 'Hoàng Tử & Chó',
        pairSpeech: 'hoàng tử và chó con',
        gameTitle: 'Hoàng Tử Chạy Tới Lâu Đài',
        pageTitle: 'Hoàng Tử Chạy Tới Lâu Đài — Bé Học Đếm & Tập Viết Số',
        tagline: 'Xanh dương & vàng hoàng gia • Gâu~ 💙',
        heroEmoji: '🤴',
        petEmoji: '🐶',
        greeterEmoji: '👸',
        heartEmoji: '💙',
        runnerEmoji: '🏃‍♂️',
        petCallShort: 'Gâu~',
        petCallPet: 'Gâu gâu! 💙',
        petCallCheer: 'Gâu~ Giỏi! 🌟',
        petCallStart: 'Gâu~ Đi thôi! 🐾',
        petCallFallOff: 'Gâu~ Mất xe rồi! 🐾',
        petCallSad: 'Gâu~ Cố lên! 🐾',
        petCallVictory: 'Gâu gâu! 💖',
        reunionGreeting: 'Hoàng tử về rồi! 💖',
        reunionQuote: '“Hoàng tử về rồi!”',
        reunionFeedback: '👸💖🤴 Công Chúa chạy từ Lâu Đài ra đón: “Hoàng tử về rồi!”',
        reunionSpeech: 'Hoan hô! Hoàng tử về rồi! Công chúa đã chạy ra đón và ôm hoàng tử tại lâu đài! Bé giỏi lắm!',
        victoryLead: 'Công Chúa đã chạy ra ôm Hoàng Tử thật chặt!',
        victoryBannerIcons: '🌟🤴💖👸🐶🌟',
        heroSparkles: ['✨', '⭐', '💙', '👑'],
        petSparkles: ['🐾', '💛', '✨'],
        greeterSparkles: ['✨', '⭐', '💖', '🌸'],
        themeColorMeta: '#dbeafe',
        confettiColors: ['#2563EB', '#FFD166', '#60A5FA', '#34D399', '#F59E0B', '#93C5FD'],
        tracingColors: {
            upcomingOuter: '#cbdcf7',
            upcomingInner: '#f8fbff',
            upcomingDash: '#93c5fd',
            activeOuter: '#60a5fa',
            activeInner: '#eff6ff',
            activeDash: '#3b82f6',
            strokeMain: '#2563eb',
            strokeGlow: 'rgba(37, 99, 235, 0.78)',
            strokeCore: '#FFD166',
            strokeCoreActive: '#FDE68A',
            particles: ['#2563eb', '#3b82f6', '#FFD166', '#34D399', '#F59E0B'],
            confetti: ['#2563eb', '#3b82f6', '#FFD166', '#34D399', '#60A5FA', '#F59E0B']
        }
    }
};

const state = {
    characterKey: 'princess_cat',   // 'princess_cat' | 'prince_dog'
    selectedExerciseModes: [...CONCRETE_EXERCISE_KEYS],         // Danh sách 1..8 dạng bài đang chọn
    pendingSelectedExerciseModes: [...CONCRETE_EXERCISE_KEYS],
    singleAnswerMode: false,                                    // true: Chế độ 1 đáp án (Xem qua & tập viết) áp dụng cho các dạng đang chọn
    pendingSingleAnswerMode: false,
    levelKey: '1-5',                // '1-5' | '5-10' | '1-10' | 'custom'
    pendingLevelKey: '1-5',
    customRangeStart: 1,            // Khoảng liên tiếp tùy chọn: số bắt đầu (1–10)
    customRangeEnd: 3,              // Khoảng liên tiếp tùy chọn: số kết thúc (1–10)
    pendingCustomRangeStart: 1,
    pendingCustomRangeEnd: 3,
    customNumbers: [1, 2, 3],       // Tập chữ số tùy chọn (1–10), hỗ trợ cả khoảng liên tiếp lẫn các số rời rạc
    pendingCustomNumbers: [1, 2, 3],
    setupFocusBannerMsg: '',        // Ghi chú ngắn khi mở Cài đặt từ bảng phân tích lỗi
    returnToVictoryOnClose: false,  // true khi mở Cài đặt từ màn hình Chiến thắng để có thể quay lại xem phân tích
    returnToCharacterOnClose: false, // true khi mở Cài đặt từ màn hình Chọn Nhân Vật để có thể quay lại chọn nhân vật
    questionCountMode: 'auto',      // 'auto' (theo số lượng chữ số của cấp) | 'custom' (số câu tùy chọn)
    pendingQuestionCountMode: 'auto',
    customQuestionCount: 5,         // Số câu tùy chọn (1–30)
    pendingCustomQuestionCount: 5,
    difficultyKey: 'easy',          // Mặc định: Dễ (cho sai 3 lần)
    pendingDifficultyKey: 'easy',
    orderMode: 'random',            // 'random' | 'sequential'
    pendingOrderMode: 'random',
    totalGoals: 5,                  // Tổng số chặng (câu hỏi) để tới Lâu Đài
    queue: [],                      // [{ num, isRetry: boolean, obsIdx, themeIdx, modeKey, variantSeed }]
    validCompleted: 0,              // Số chặng hợp lệ đã vượt qua
    wrongCount: 0,                  // Số lần chọn sai ở câu hiện tại
    stageHasMistake: false,         // true nếu câu/chặng hiện tại (kể cả Khiên 1 Phù Thủy) đã có ít nhất 1 lần chọn sai
    isInvalidated: false,           // true khi wrongCount > maxMistakes
    roundHasMistake: false,         // Dùng cho chế độ Hoàn hảo: true nếu lượt hiện tại có ít nhất 1 lần sai
    perfectRoundAttempt: 1,         // Đếm số lượt thử trong chế độ Hoàn hảo
    sessionAttempts: [],            // Lịch sử từng câu hỏi đã làm trong lượt vừa chơi để phân tích cuối bài
    activeAttemptRecord: null,      // Bản ghi câu hỏi đang làm hiện tại
    lastThemeIdx: -1,               // Lưu chủ đề gần nhất để đổi mới mỗi câu
    lastMixedModeIdx: -1,           // Tránh lặp 2 dạng bài liên tiếp khi trộn
    activeExercise: null,           // Trạng thái nội bộ của dạng bài đang hiển thị
    currentQuestionSpeech: '',      // Câu đọc tiếng Việt cho nút "Nghe câu hỏi"
    stepPhase: 'count',             // 'count' | 'trace'
    stars: 0,
    isTransitioning: false,
    hasStartedOnce: false,

    roadOffset: 0,
    cloudOffset: 0,
    isPrincessRunning: false,
    isPrincessFallen: false,
    isPrincessFallenHeavy: false,
    vehicleKey: 'walk',                 // 'walk' | 'bicycle' | 'scooter' | 'carriage' | 'airplane' | 'train'
    isVehiclePickerOpen: false,         // true khi đang hiện bảng chọn xe sau khi tập viết
    pendingPostVehicleAction: null,     // Dữ liệu bước tiếp theo sau khi bé chọn xe
    rewardTurnIndex: 0,                 // Đếm lượt thưởng để xen kẽ: 0,2,4... chọn xe | 1,3,5... chọn đồ uống
    isDrinkPickerOpen: false,           // true khi đang hiện bảng chọn đồ uống
    isHeroDrinking: false,              // true khi nhân vật đang diễn hoạt uống đồ uống
    lastDrinkKey: null,                 // Món đồ uống gần nhất bé chọn
    pendingPostDrinkAction: null,       // Dữ liệu bước tiếp theo sau khi bé chọn đồ uống

    // Chế độ Phiêu lưu: Vật cản đặc biệt & Phù Thủy tinh nghịch xuất hiện xen kẽ bất ngờ
    adventureEncountersEnabled: true,
    pendingAdventureEncountersEnabled: true,
    hazardsCleared: 0,
    witchesDefeated: 0,
    currentEncounterMood: '',
    activeKeypadOrder: null,

    // Cài đặt Giọng đọc tiếng Việt & Tự động đọc đề bài (tách riêng với hiệu ứng âm thanh SoundFX)
    voiceEnabled: true,
    autoReadQuestionEnabled: true,

    // Hệ thống Lộ trình Math K (2 Tab: Theo Lộ Trình | Chọn Tự Do) & Công tắc Tập viết
    adventureTracingEnabled: true,
    pendingAdventureTracingEnabled: true,
    setupTab: 'roadmap',                // 'roadmap' | 'free'
    activeRoadmapUnit: 1,
    activeRoadmapStageId: null,         // 'u1_s1'..'u1_s5' | 'u1_bonus' | 'u1_assess' | null (chơi tự do)
    pendingRoadmapStageId: 'u1_s1',
    isAssessmentRun: false,
    assessmentStageId: null,
    isAdditionalPracticeRun: false,
    assessmentWeakSet: []
};

function clampQuestionCount(val) {
    const n = parseInt(val, 10);
    if (!Number.isFinite(n)) return 5;
    return Math.max(MIN_QUESTION_COUNT, Math.min(MAX_QUESTION_COUNT, n));
}

function getEffectiveQuestionCount(
    levelKey = state.levelKey,
    rangeStart = state.customRangeStart,
    rangeEnd = state.customRangeEnd,
    countMode = state.questionCountMode,
    customCount = state.customQuestionCount,
    customNums = state.customNumbers
) {
    if (countMode === 'custom') {
        return clampQuestionCount(customCount);
    }
    return getActiveLevelConfig(levelKey, rangeStart, rangeEnd, customNums).numbers.length;
}

function normalizeCustomRange(startVal, endVal) {
    let s = parseInt(startVal, 10);
    let e = parseInt(endVal, 10);
    if (!Number.isFinite(s)) s = 1;
    if (!Number.isFinite(e)) e = 5;
    s = Math.max(0, Math.min(20, s));
    e = Math.max(0, Math.min(20, e));
    if (s > e) {
        const tmp = s;
        s = e;
        e = tmp;
    }
    return { start: s, end: e };
}

function buildRangeNumbers(startVal, endVal) {
    const { start, end } = normalizeCustomRange(startVal, endVal);
    const out = [];
    for (let n = start; n <= end; n++) out.push(n);
    return out;
}

function normalizeCustomNumbers(nums, fallbackStart = 1, fallbackEnd = 5) {
    const unique = [];
    if (Array.isArray(nums)) {
        nums.forEach(raw => {
            const n = parseInt(raw, 10);
            if (Number.isFinite(n) && n >= 0 && n <= 20 && !unique.includes(n)) {
                unique.push(n);
            }
        });
    }
    if (!unique.length) {
        return buildRangeNumbers(fallbackStart, fallbackEnd);
    }
    unique.sort((a, b) => a - b);
    return unique;
}

function isContiguousNumberList(nums) {
    if (!Array.isArray(nums) || !nums.length) return false;
    return nums[nums.length - 1] - nums[0] + 1 === nums.length;
}

function formatCustomNumbersShort(nums) {
    const clean = normalizeCustomNumbers(nums);
    if (clean.length === 1) return `Số ${clean[0]}`;
    if (isContiguousNumberList(clean)) {
        return `${clean[0]}–${clean[clean.length - 1]}`;
    }
    if (clean.length <= 4) {
        return clean.join(', ');
    }
    return `${clean.slice(0, 3).join(', ')}… (${clean.length})`;
}

function getKeypadLayoutClasses(count) {
    if (count <= 1) {
        return {
            gridClass: 'grid-cols-1 max-w-[230px] mx-auto gap-2',
            cardSizeClass: 'h-[58px] sm:h-[68px] text-3xl sm:text-4xl px-4 py-2'
        };
    }
    if (count === 2) {
        return {
            gridClass: 'grid-cols-2 max-w-[280px] mx-auto gap-3',
            cardSizeClass: 'h-[56px] sm:h-16 text-3xl sm:text-4xl py-2.5'
        };
    }
    if (count === 3) {
        return {
            gridClass: 'grid-cols-3 max-w-[360px] mx-auto gap-2.5 sm:gap-3',
            cardSizeClass: 'h-[54px] sm:h-16 text-2xl sm:text-4xl py-2.5'
        };
    }
    if (count === 4) {
        return {
            gridClass: 'grid-cols-4 gap-2 sm:gap-3',
            cardSizeClass: 'h-[52px] sm:h-16 text-2xl sm:text-4xl py-2.5'
        };
    }
    if (count === 5) {
        return {
            gridClass: 'grid-cols-5 gap-2 sm:gap-3',
            cardSizeClass: 'h-[52px] sm:h-16 text-2xl sm:text-4xl py-2.5'
        };
    }
    if (count === 6) {
        return {
            gridClass: 'grid-cols-3 gap-2 sm:gap-2.5',
            cardSizeClass: 'h-12 sm:h-14 text-2xl sm:text-3xl'
        };
    }
    if (count <= 8) {
        return {
            gridClass: 'grid-cols-4 gap-1.5 sm:gap-2.5',
            cardSizeClass: 'h-12 sm:h-14 text-xl sm:text-3xl'
        };
    }
    return {
        gridClass: 'grid-cols-5 gap-1.5 sm:gap-2.5',
        cardSizeClass: 'h-11 sm:h-14 text-xl sm:text-3xl'
    };
}

function getActiveLevelConfig(
    levelKey = state.levelKey,
    rangeStart = state.customRangeStart,
    rangeEnd = state.customRangeEnd,
    customNums = state.customNumbers
) {
    if (levelKey === 'custom') {
        const numbers = normalizeCustomNumbers(customNums, rangeStart, rangeEnd);
        const start = numbers[0];
        const end = numbers[numbers.length - 1];
        const layout = getKeypadLayoutClasses(numbers.length);
        const isSingle = numbers.length === 1;
        const isContig = isContiguousNumberList(numbers);
        const shortRange = formatCustomNumbersShort(numbers);
        const title = isSingle
            ? `Riêng số ${start}`
            : (isContig ? `Từ ${start} đến ${end}` : `Các số ${numbers.join(', ')}`);
        const honorTitle = isSingle
            ? `Huy hiệu: Bậc Thầy Chữ Số ${start} 🎯`
            : (isContig
                ? `Huy hiệu: Chinh Phục Khoảng ${start} – ${end} 🎯`
                : `Huy hiệu: Bậc Thầy Luyện Tập (${numbers.join(', ')}) 🎯`);
        return {
            key: 'custom',
            icon: '🎯',
            shortRange,
            title,
            numbers,
            gridClass: layout.gridClass,
            cardSizeClass: layout.cardSizeClass,
            nextLevel: null,
            nextBtnText: '',
            honorTitle
        };
    }
    return LEVEL_CONFIGS[levelKey] || LEVEL_CONFIGS['1-5'];
}

const traceState = {
    active: false,
    dotOnlyMode: false,             // false: có nét đứt gợi ý | true: chỉ hiện ô li & chấm xanh gốc (như sách Math K)
    targetNumber: 1,
    strokes: [],
    strokeIndex: 0,
    progressIdx: 0,
    isDrawing: false,
    activePointerId: null,
    lastPointerPos: null,
    lastTouchTime: 0,
    demoFloatIdx: 0,
    lastSparkleSoundAt: 0,
    completedAll: false,
    particles: [],
    miniConfetti: [],
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    cssWidth: 320,
    cssHeight: 250
};

let nextSequentialTapCount = 0;
let catBubbleTimer = null;
let catReactionTimer = null;
let princessBubbleTimer = null;
let princessTripAnimTimer = null;

const PRINCESS_TRIP_BUBBLES = [
    'Ui da! 😣',
    'Ối, vấp rồi! 💦',
    'Ái chà! 🙈',
    'Vấp đá rồi! 😣'
];

const PRINCESS_HEAVY_TRIP_BUBBLES = [
    'Ối! Chóng mặt quá! 💫',
    'Ui da! Lát thử lại nhé! 💫'
];

const PRINCESS_STANDUP_BUBBLES = [
    'Đứng dậy thôi! 🌟',
    'Cảm ơn bé! 💖'
];

function pickRandomFreshThemeIdx() {
    let idx = Math.floor(Math.random() * COUNTABLE_THEMES.length);
    if (idx === state.lastThemeIdx) {
        idx = (idx + 1 + Math.floor(Math.random() * (COUNTABLE_THEMES.length - 1))) % COUNTABLE_THEMES.length;
    }
    state.lastThemeIdx = idx;
    return idx;
}

function normalizeSelectedExerciseModes(modes) {
    if (typeof modes === 'string') {
        if (modes === 'mixed') return [...CONCRETE_EXERCISE_KEYS];
        if (CONCRETE_EXERCISE_KEYS.includes(modes)) return [modes];
    }
    if (!Array.isArray(modes) || !modes.length) {
        return [...CONCRETE_EXERCISE_KEYS];
    }
    const validSet = new Set(modes.filter(k => CONCRETE_EXERCISE_KEYS.includes(k)));
    if (!validSet.size) return [...CONCRETE_EXERCISE_KEYS];
    return CONCRETE_EXERCISE_KEYS.filter(k => validSet.has(k));
}

function getSelectedModesSummary(
    selectedModes = state.selectedExerciseModes,
    isSingleAnswer = state.singleAnswerMode
) {
    const list = normalizeSelectedExerciseModes(selectedModes);
    const totalCount = CONCRETE_EXERCISE_KEYS.length;
    const isAll = list.length === totalCount;

    if (state.activeRoadmapStageId && typeof getRoadmapStageById === 'function' && selectedModes === state.selectedExerciseModes) {
        const st = getRoadmapStageById(state.activeRoadmapStageId);
        if (st) {
            const prefix = state.isAdditionalPracticeRun
                ? '🟠 Ôn bổ sung'
                : (isSingleAnswer ? `👀 ${st.icon} C${st.stageNumber}` : `${st.icon} ${st.isAssessment ? 'KT Unit 1' : (st.isBonusStage ? 'Thưởng' : `Chặng ${st.stageNumber}`)}`);
            return {
                icon: st.icon,
                headerPrefix: prefix,
                shortTag: state.isAdditionalPracticeRun ? `🟠 Ôn bổ sung • ${st.shortTitle}` : st.shortTitle,
                title: state.isAdditionalPracticeRun ? `Ôn bổ sung: ${st.title}` : st.title,
                desc: st.description
            };
        }
    }

    if (isAll) {
        return {
            icon: isSingleAnswer ? '👀' : '🎲',
            headerPrefix: isSingleAnswer ? `👀 ${totalCount} dạng` : '🎲',
            shortTag: isSingleAnswer ? `👀 1 đáp án • ${totalCount} dạng` : '🎲 Trộn đều',
            title: isSingleAnswer ? `Trộn đủ ${totalCount} dạng (1 đáp án)` : 'Trộn xen kẽ tất cả',
            desc: isSingleAnswer
                ? `👀 Đang bật 1 đáp án cho đủ ${totalCount} dạng bài: Mỗi chặng hiển thị mẫu trực quan kèm duy nhất 1 đáp án đúng để bé xem qua rồi tiếp tục!`
                : EXERCISE_MODES.mixed.desc
        };
    }

    if (list.length === 1) {
        const cfg = EXERCISE_MODES[list[0]] || EXERCISE_MODES.classic;
        return {
            icon: isSingleAnswer ? '👀' : cfg.icon,
            headerPrefix: isSingleAnswer ? `👀 ${cfg.icon}` : cfg.icon,
            shortTag: isSingleAnswer ? `👀 ${cfg.shortTag}` : cfg.shortTag,
            title: isSingleAnswer ? `${cfg.title} (1 đáp án)` : cfg.title,
            desc: isSingleAnswer
                ? `👀 Chế độ 1 đáp án áp dụng cho "${cfg.title}": Hiển thị mẫu trực quan & duy nhất 1 đáp án đúng để bé xem qua rồi tiếp tục!`
                : cfg.desc
        };
    }

    const titles = list.map(k => (EXERCISE_MODES[k] ? EXERCISE_MODES[k].title : k));
    const shortNames = list.map(k => (EXERCISE_MODES[k] ? EXERCISE_MODES[k].shortTag : k)).join(', ');
    return {
        icon: isSingleAnswer ? '👀' : '🧩',
        headerPrefix: isSingleAnswer ? `👀 ${list.length} dạng` : `🧩 ${list.length} dạng`,
        shortTag: isSingleAnswer ? `👀 1 đáp án • ${list.length} dạng` : `🧩 ${list.length} dạng tự chọn`,
        title: `${list.length} dạng (${titles.slice(0, 2).join(', ')}${titles.length > 2 ? '…' : ''})${isSingleAnswer ? ' • 1 đáp án' : ''}`,
        desc: isSingleAnswer
            ? `👀 Bật 1 đáp án cho ${list.length} dạng đã chọn (${shortNames}): Bé xem mẫu trực quan & chạm duy nhất 1 đáp án đúng!`
            : `🧩 Trộn xen kẽ ${list.length} dạng bài đã chọn: ${shortNames}.`
    };
}

function buildExerciseModeBag(count, selectedModes = state.selectedExerciseModes) {
    const pool = normalizeSelectedExerciseModes(selectedModes);
    if (pool.length === 1) {
        return Array.from({ length: count }, () => pool[0]);
    }
    const out = [];
    let bag = [];
    while (out.length < count) {
        if (!bag.length) {
            bag = [...pool];
            for (let i = bag.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [bag[i], bag[j]] = [bag[j], bag[i]];
            }
            if (out.length > 0 && bag[0] === out[out.length - 1] && bag.length > 1) {
                [bag[0], bag[1]] = [bag[1], bag[0]];
            }
        }
        out.push(bag.shift());
    }
    return out;
}

function getActiveCharacterConfig(charKey = state.characterKey) {
    return CHARACTER_CONFIGS[charKey] || CHARACTER_CONFIGS.princess_cat;
}

/* =========================================================================
 * 4A. HÌNH MINH HỌA SVG NHÂN VẬT TOÀN CẢNH (CÔNG CHÚA & MÈO / HOÀNG TỬ & CHÓ)
 * ========================================================================= */
function buildSceneKittenSVG() {
    return `
        <svg viewBox="0 0 96 92" class="w-full h-auto drop-shadow-md overflow-visible">
            <ellipse cx="48" cy="84" rx="22" ry="5" fill="#237A4B" opacity="0.28"/>
            <g class="cat-body-group">
                <g class="cat-tail">
                    <path d="M 25 65 C 8 60 6 40 16 34 C 22 31 25 38 20 44"
                        fill="none" stroke="#FFF7F2" stroke-width="9" stroke-linecap="round"/>
                    <path d="M 25 65 C 8 60 6 40 16 34"
                        fill="none" stroke="#FFC2D4" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
                </g>
                <g class="cat-legs-back">
                    <rect x="27" y="65" width="9" height="16" rx="4.5" fill="#FFE8EE" stroke="#FFD1DC" stroke-width="1.2"/>
                    <rect x="34" y="66" width="9" height="16" rx="4.5" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1.2"/>
                    <ellipse cx="38.5" cy="81" rx="5.2" ry="2.8" fill="#FFC2D4"/>
                </g>
                <ellipse cx="46" cy="63" rx="21" ry="14" fill="#FFF9FB" stroke="#FFD6E2" stroke-width="1.6"/>
                <ellipse cx="48" cy="65" rx="13" ry="8.5" fill="#FFEEF4"/>
                <g class="cat-legs-front">
                    <rect x="51" y="66" width="9" height="16" rx="4.5" fill="#FFE8EE" stroke="#FFD1DC" stroke-width="1.2"/>
                    <rect x="58" y="65" width="9" height="16" rx="4.5" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1.2"/>
                    <ellipse cx="62.5" cy="81" rx="5.2" ry="2.8" fill="#FFC2D4"/>
                </g>
                <g transform="translate(54, 52)">
                    <path d="M -12 -2 Q 0 3 10 -2" fill="none" stroke="#ff3b6b" stroke-width="4" stroke-linecap="round"/>
                    <polygon points="-3,0 -11,-5 -11,5" fill="#ff5c8a" stroke="#FFF" stroke-width="1"/>
                    <polygon points="3,0 11,-5 11,5" fill="#ff5c8a" stroke="#FFF" stroke-width="1"/>
                    <circle cx="0" cy="2.5" r="4.5" fill="#FFD166" stroke="#D97706" stroke-width="1.2"/>
                    <circle cx="0" cy="3.5" r="1.1" fill="#92400E"/>
                </g>
                <g transform="translate(52, 34)">
                    <g transform="translate(-13, -4)">
                        <g class="cat-ear-left">
                            <polygon points="-7,4 -4,-15 9,-2" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1.6" stroke-linejoin="round"/>
                            <polygon points="-4,2 -3,-10 5,-1" fill="#FF9EBB"/>
                        </g>
                    </g>
                    <g transform="translate(11, -4)">
                        <g class="cat-ear-right">
                            <polygon points="-9,-2 4,-15 7,4" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1.6" stroke-linejoin="round"/>
                            <polygon points="-5,-1 3,-10 4,2" fill="#FF9EBB"/>
                        </g>
                    </g>
                    <ellipse cx="0" cy="3" rx="20" ry="17" fill="#FFF9FB" stroke="#FFD6E2" stroke-width="1.6"/>
                    <path d="M 0 -12 L 0 -6 M -5 -11 L -3 -6 M 5 -11 L 3 -6" stroke="#FFB3C6" stroke-width="2.2" stroke-linecap="round"/>
                    <ellipse cx="-11" cy="7" rx="4.5" ry="2.6" fill="#ff85a8" opacity="0.72"/>
                    <ellipse cx="11" cy="7" rx="4.5" ry="2.6" fill="#ff85a8" opacity="0.72"/>
                    <g class="cat-eyes">
                        <circle cx="-7" cy="2" r="3.4" fill="#3B1F2B"/>
                        <circle cx="-8" cy="0.8" r="1.2" fill="#FFFFFF"/>
                        <circle cx="7" cy="2" r="3.4" fill="#3B1F2B"/>
                        <circle cx="6" cy="0.8" r="1.2" fill="#FFFFFF"/>
                    </g>
                    <polygon points="-2.5,5.5 2.5,5.5 0,8.2" fill="#ff5c8a"/>
                    <path d="M -5 9.5 Q -2.5 12.5 0 9.2 Q 2.5 12.5 5 9.5" fill="none" stroke="#A43858" stroke-width="1.7" stroke-linecap="round"/>
                    <path d="M -15 4 L -23 2 M -15 7 L -23 8" stroke="#D4A5B5" stroke-width="1.3" stroke-linecap="round"/>
                    <path d="M 15 4 L 23 2 M 15 7 L 23 8" stroke="#D4A5B5" stroke-width="1.3" stroke-linecap="round"/>
                </g>
            </g>
        </svg>
    `;
}

function buildScenePuppySVG() {
    return `
        <svg viewBox="0 0 96 92" class="w-full h-auto drop-shadow-md overflow-visible">
            <!-- Bóng dưới chân chó con -->
            <ellipse cx="48" cy="84" rx="22" ry="5" fill="#237A4B" opacity="0.28"/>

            <g class="cat-body-group">
                <!-- Đuôi cún con lông xù vẫy tít -->
                <g class="cat-tail">
                    <path d="M 26 63 C 10 58 9 42 19 38 C 25 36 27 44 21 49"
                        fill="none" stroke="#F4B66E" stroke-width="9.5" stroke-linecap="round"/>
                    <path d="M 15 44 C 14 40 18 37 22 39"
                        fill="none" stroke="#FFF6E5" stroke-width="4.5" stroke-linecap="round"/>
                </g>

                <!-- Đôi chân sau chó con -->
                <g class="cat-legs-back">
                    <rect x="27" y="65" width="9" height="16" rx="4.5" fill="#E8A458" stroke="#C9823A" stroke-width="1.2"/>
                    <rect x="34" y="66" width="9" height="16" rx="4.5" fill="#FAD29B" stroke="#C9823A" stroke-width="1.2"/>
                    <ellipse cx="38.5" cy="81" rx="5.4" ry="2.9" fill="#FFF7E6"/>
                </g>

                <!-- Thân chó con vàng mật ong bầu bĩnh -->
                <ellipse cx="46" cy="63" rx="21.5" ry="14" fill="#FAD29B" stroke="#D48D44" stroke-width="1.6"/>
                <ellipse cx="37" cy="56" rx="8.5" ry="5.5" fill="#C97C3A" opacity="0.72"/>
                <ellipse cx="49" cy="67" rx="13.5" ry="8" fill="#FFF7E6"/>

                <!-- Đôi chân trước chó con -->
                <g class="cat-legs-front">
                    <rect x="51" y="66" width="9" height="16" rx="4.5" fill="#E8A458" stroke="#C9823A" stroke-width="1.2"/>
                    <rect x="58" y="65" width="9" height="16" rx="4.5" fill="#FAD29B" stroke="#C9823A" stroke-width="1.2"/>
                    <ellipse cx="62.5" cy="81" rx="5.4" ry="2.9" fill="#FFF7E6"/>
                </g>

                <!-- Vòng cổ xanh hoàng gia & huy hiệu xương vàng -->
                <g transform="translate(54, 52)">
                    <path d="M -12 -2 Q 0 3.5 11 -2" fill="none" stroke="#2563EB" stroke-width="4.5" stroke-linecap="round"/>
                    <path d="M -9 -0.8 Q 0 2.5 8 -0.8" fill="none" stroke="#93C5FD" stroke-width="1.4" stroke-linecap="round"/>
                    <circle cx="0" cy="3" r="4.8" fill="#FFD166" stroke="#B45309" stroke-width="1.2"/>
                    <polygon points="0,-0.4 1,2 3.4,2.2 1.5,3.7 2.1,6 0,4.8 -2.1,6 -1.5,3.7 -3.4,2.2 -1,2"
                        fill="#FFFBEB"/>
                </g>

                <!-- Đầu chó con dễ thương tai cụp mềm mại -->
                <g transform="translate(52, 34)">
                    <!-- Tai cụp trái -->
                    <g transform="translate(-15, -4)">
                        <g class="cat-ear-left">
                            <path d="M 3 -4 C -7 -5 -13 6 -10 17 C -8 23 -1 22 2 15 C 5 8 5 0 3 -4 Z"
                                fill="#B86B32" stroke="#8C4B1F" stroke-width="1.6" stroke-linejoin="round"/>
                            <path d="M -2 2 C -6 4 -7 12 -5 16" fill="none" stroke="#D98F54" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
                        </g>
                    </g>
                    <!-- Tai cụp phải -->
                    <g transform="translate(15, -4)">
                        <g class="cat-ear-right">
                            <path d="M -3 -4 C 7 -5 13 6 10 17 C 8 23 1 22 -2 15 C -5 8 -5 0 -3 -4 Z"
                                fill="#B86B32" stroke="#8C4B1F" stroke-width="1.6" stroke-linejoin="round"/>
                            <path d="M 2 2 C 6 4 7 12 5 16" fill="none" stroke="#D98F54" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
                        </g>
                    </g>

                    <!-- Khuôn mặt tròn bầu bĩnh màu vàng kem -->
                    <ellipse cx="0" cy="3" rx="19.5" ry="16.5" fill="#FAD29B" stroke="#D48D44" stroke-width="1.6"/>
                    <!-- Đốm nâu đáng yêu quanh mắt trái -->
                    <ellipse cx="-8" cy="1.5" rx="7.6" ry="6.6" fill="#C97C3A" opacity="0.62"/>
                    <!-- Mõm kem mềm mại -->
                    <ellipse cx="0" cy="9" rx="10.5" ry="7.2" fill="#FFF7E6"/>
                    <!-- Chấm chân mày đáng yêu -->
                    <ellipse cx="-7" cy="-4.8" rx="2.4" ry="1.3" fill="#8C4B1F" opacity="0.72"/>
                    <ellipse cx="7" cy="-4.8" rx="2.4" ry="1.3" fill="#8C4B1F" opacity="0.72"/>

                    <!-- Má ửng hồng -->
                    <ellipse cx="-11.5" cy="8" rx="4.2" ry="2.4" fill="#FF9E9E" opacity="0.68"/>
                    <ellipse cx="11.5" cy="8" rx="4.2" ry="2.4" fill="#FF9E9E" opacity="0.68"/>

                    <!-- Đôi mắt long lanh -->
                    <g class="cat-eyes">
                        <circle cx="-7" cy="1.8" r="3.4" fill="#3B2416"/>
                        <circle cx="-8" cy="0.6" r="1.2" fill="#FFFFFF"/>
                        <circle cx="7" cy="1.8" r="3.4" fill="#3B2416"/>
                        <circle cx="6" cy="0.6" r="1.2" fill="#FFFFFF"/>
                    </g>

                    <!-- Mũi tròn nâu socola & lưỡi hồng vui tươi -->
                    <ellipse cx="0" cy="5.6" rx="3.8" ry="2.6" fill="#4A2B18"/>
                    <circle cx="-1.1" cy="4.9" r="0.95" fill="#FFFFFF" opacity="0.8"/>
                    <ellipse cx="0" cy="12.2" rx="2.6" ry="3.1" fill="#FF758F" stroke="#E11D48" stroke-width="0.9"/>
                    <path d="M -5 9.2 Q -2.4 12.2 0 9.4 Q 2.4 12.2 5 9.2" fill="none" stroke="#5C3620" stroke-width="1.7" stroke-linecap="round"/>
                </g>
            </g>
        </svg>
    `;
}

function buildScenePetSVG(charKey = state.characterKey) {
    return charKey === 'prince_dog' ? buildScenePuppySVG() : buildSceneKittenSVG();
}

function buildScenePrincessRunnerSVG() {
    return `
        <svg viewBox="0 0 130 154" class="w-full h-auto drop-shadow-md overflow-visible">
            <defs>
                <linearGradient id="dressGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FFB3C6"/>
                    <stop offset="55%" stop-color="#FF8DA1"/>
                    <stop offset="100%" stop-color="#FF5C77"/>
                </linearGradient>
                <linearGradient id="crownGold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FFF3B0"/>
                    <stop offset="100%" stop-color="#FFB703"/>
                </linearGradient>
            </defs>
            <ellipse class="foot-shadow" cx="65" cy="144" rx="25" ry="6" fill="#237A4B" opacity="0.3"/>
            <g class="trip-pebble">
                <ellipse cx="86" cy="141" rx="7.5" ry="4.5" fill="#C4A484" stroke="#8C6D53" stroke-width="1.4"/>
                <ellipse cx="84" cy="139.5" rx="3" ry="1.4" fill="#F3E2D0" opacity="0.85"/>
            </g>
            <g class="trip-dust-cloud">
                <circle cx="110" cy="136" r="7.5" fill="#FFFDF5" opacity="0.88"/>
                <circle cx="121" cy="132" r="5.5" fill="#FFF7E0" opacity="0.82"/>
                <circle cx="101" cy="131" r="4.8" fill="#FFFFFF" opacity="0.8"/>
            </g>
            <g class="princess-body-all">
                <g class="princess-hair-back princess-long-hair">
                    <path d="M 42 38 C 46 23 84 23 88 38 C 94 49 95 66 91 79 C 89 86 83 90 76 89 Q 64 91 52 89 C 44 90 38 86 36 78 C 33 65 35 49 42 38 Z"
                        fill="#6B3725" stroke="#522718" stroke-width="1.5" stroke-linejoin="round"/>
                    <path d="M 41 56 C 38 66 39 76 44 83" fill="none" stroke="#8C4E38" stroke-width="2.2" stroke-linecap="round" opacity="0.48"/>
                    <path d="M 88 57 C 90 66 89 75 84 82" fill="none" stroke="#8C4E38" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
                </g>
                <g class="arm-back">
                    <path d="M 68 76 Q 82 88 88 96" fill="none" stroke="#FFE0BD" stroke-width="8.5" stroke-linecap="round"/>
                    <circle cx="89" cy="97" r="5" fill="#FFE0BD"/>
                    <circle cx="70" cy="76" r="7.5" fill="#FFB3C6" stroke="#FFF" stroke-width="1.5"/>
                </g>
                <g class="leg-back">
                    <path d="M 59 108 L 55 134" stroke="#FFE0BD" stroke-width="9" stroke-linecap="round"/>
                    <path d="M 55 125 L 55 135" stroke="#FFFFFF" stroke-width="9.5" stroke-linecap="round"/>
                    <path d="M 48 135 Q 55 132 67 135 Q 71 138 68 142 L 48 142 Q 45 139 48 135 Z"
                        fill="#E11D48" stroke="#FFF" stroke-width="1.5"/>
                    <circle cx="58" cy="136" r="2" fill="#FFD166"/>
                </g>
                <g class="leg-front">
                    <path d="M 69 108 L 72 135" stroke="#FFE0BD" stroke-width="9" stroke-linecap="round"/>
                    <path d="M 71 126 L 72 136" stroke="#FFFFFF" stroke-width="9.5" stroke-linecap="round"/>
                    <path d="M 65 136 Q 73 133 85 136 Q 89 139 86 143 L 65 143 Q 62 140 65 136 Z"
                        fill="#FF4769" stroke="#FFF" stroke-width="1.5"/>
                    <circle cx="75" cy="137" r="2.2" fill="#FFD166"/>
                </g>
                <g class="princess-upper">
                    <g class="princess-skirt">
                        <path d="M 50 84 Q 36 104 33 119 Q 65 127 97 118 Q 92 102 78 84 Z"
                            fill="#FFFDF7" stroke="#FFD1DC" stroke-width="1.5"/>
                        <path d="M 51 82 Q 38 100 36 113 Q 50 119 65 114 Q 80 119 94 112 Q 90 99 77 82 Z"
                            fill="url(#dressGrad)" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
                        <path d="M 51 84 Q 64 88 77 84" fill="none" stroke="#FFD166" stroke-width="4.5" stroke-linecap="round"/>
                    </g>
                    <path d="M 52 68 Q 64 65 76 68 L 78 84 Q 64 87 50 84 Z"
                        fill="url(#dressGrad)" stroke="#FFFFFF" stroke-width="2"/>
                    <circle cx="65" cy="76" r="3.2" fill="#FFFDF7"/>
                    <g class="arm-front">
                        <path d="M 58 76 Q 48 89 45 97" fill="none" stroke="#FFE0BD" stroke-width="8.5" stroke-linecap="round"/>
                        <circle cx="44" cy="98" r="5" fill="#FFE0BD"/>
                        <circle cx="57" cy="75" r="8" fill="#FFB3C6" stroke="#FFF" stroke-width="1.8"/>
                    </g>
                    <g class="princess-arm-hug">
                        <path d="M 58 76 Q 76 88 97 82" fill="none" stroke="#FFE0BD" stroke-width="8.5" stroke-linecap="round"/>
                        <circle cx="99" cy="81" r="5" fill="#FFE0BD" stroke="#F3C19D" stroke-width="0.9"/>
                        <circle cx="58" cy="75" r="8" fill="#FFB3C6" stroke="#FFF" stroke-width="1.8"/>
                    </g>
                    <g transform="translate(65, 45)">
                        <g class="princess-head-tilt">
                            <circle cx="0" cy="4" r="23" fill="#FFE2C4" stroke="#F3C19D" stroke-width="1.5"/>
                            <path d="M -23 2 C -22 -16 -6 -22 8 -20 C 20 -18 25 -8 23 4 C 16 -5 7 -7 -2 -5 C -11 -7 -18 -3 -23 2 Z"
                                fill="#6B3725"/>
                            <path d="M -14 -11 Q -1 -18 13 -12" fill="none" stroke="#8C4E38" stroke-width="2.2" stroke-linecap="round" opacity="0.52"/>
                            <path d="M -22 1 Q -26 11 -20 17" fill="none" stroke="#6B3725" stroke-width="5" stroke-linecap="round"/>
                            <path d="M 22 2 Q 25 11 20 16" fill="none" stroke="#6B3725" stroke-width="4.5" stroke-linecap="round"/>
                            <g class="princess-cheeks">
                                <ellipse cx="-11" cy="10" rx="5" ry="3" fill="#FF8DA1" opacity="0.78"/>
                                <ellipse cx="13" cy="10" rx="5" ry="3" fill="#FF8DA1" opacity="0.78"/>
                            </g>
                            <g class="princess-eyes">
                                <circle cx="-6" cy="4" r="3.6" fill="#3B1F2B"/>
                                <circle cx="-7.2" cy="2.6" r="1.3" fill="#FFFFFF"/>
                                <circle cx="10" cy="4" r="3.6" fill="#3B1F2B"/>
                                <circle cx="8.8" cy="2.6" r="1.3" fill="#FFFFFF"/>
                            </g>
                            <g class="princess-eyes-trip">
                                <path d="M -10 1 L -4 4.2 L -10 7.2" fill="none" stroke="#3B1F2B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M 14 1 L 8 4.2 L 14 7.2" fill="none" stroke="#3B1F2B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                            </g>
                            <g class="princess-eyes-hug">
                                <path d="M -10 5 Q -6 -0.5 -2 5" fill="none" stroke="#3B1F2B" stroke-width="2.5" stroke-linecap="round"/>
                                <path d="M 6 5 Q 10 -0.5 14 5" fill="none" stroke="#3B1F2B" stroke-width="2.5" stroke-linecap="round"/>
                            </g>
                            <path class="princess-mouth-happy" d="M -2 12 Q 2.5 17.5 7.5 12" fill="none" stroke="#C93B5B" stroke-width="2.4" stroke-linecap="round"/>
                            <g class="princess-mouth-trip">
                                <ellipse cx="2.5" cy="14" rx="3.4" ry="3.8" fill="#FF758F" stroke="#C93B5B" stroke-width="1.8"/>
                            </g>
                            <g transform="translate(0, -19)">
                                <g class="princess-crown">
                                    <polygon points="-15,5 -17,-9 -6,-2 0,-15 6,-2 17,-9 15,5"
                                        fill="url(#crownGold)" stroke="#D97706" stroke-width="1.6" stroke-linejoin="round"/>
                                    <circle cx="0" cy="-5" r="2.6" fill="#FF5C77"/>
                                    <circle cx="-9" cy="-1.5" r="1.8" fill="#38BDF8"/>
                                    <circle cx="9" cy="-1.5" r="1.8" fill="#38BDF8"/>
                                </g>
                            </g>
                            <g transform="translate(3, -32)">
                                <g class="princess-dizzy-halo">
                                    <ellipse cx="0" cy="0" rx="22" ry="6.5" fill="none" stroke="#FBBF24" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.88"/>
                                    <g class="dizzy-star-left">
                                        <polygon points="-19,-2 -17.5,1 -14.5,1.3 -16.8,3.2 -16,6.2 -19,4.6 -22,6.2 -21.2,3.2 -23.5,1.3 -20.5,1"
                                            fill="#FFD166" stroke="#D97706" stroke-width="0.9"/>
                                    </g>
                                    <g class="dizzy-star-right">
                                        <polygon points="19,-5 20.3,-2.5 23,-2.2 21,-0.4 21.6,2.2 19,0.9 16.4,2.2 17,-0.4 15,-2.2 17.7,-2.5"
                                            fill="#FFF3B0" stroke="#F59E0B" stroke-width="0.9"/>
                                    </g>
                                    <circle cx="0" cy="-6.5" r="2.4" fill="#FF5C8A"/>
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
            </g>
        </svg>
    `;
}

function buildScenePrinceRunnerSVG() {
    return `
        <svg viewBox="0 0 130 154" class="w-full h-auto drop-shadow-md overflow-visible">
            <defs>
                <linearGradient id="princeRunnerTunicGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#60A5FA"/>
                    <stop offset="55%" stop-color="#3B82F6"/>
                    <stop offset="100%" stop-color="#2563EB"/>
                </linearGradient>
                <linearGradient id="princeRunnerCapeGrad" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#2563EB"/>
                    <stop offset="100%" stop-color="#1E3A8A"/>
                </linearGradient>
                <linearGradient id="princeRunnerCrownGold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FFF3B0"/>
                    <stop offset="100%" stop-color="#FFB703"/>
                </linearGradient>
            </defs>

            <!-- Bóng tròn dưới chân Hoàng Tử -->
            <ellipse class="foot-shadow" cx="65" cy="144" rx="25" ry="6" fill="#237A4B" opacity="0.3"/>

            <!-- Viên đá nhỏ vui nhộn khi Hoàng Tử vấp chân -->
            <g class="trip-pebble">
                <ellipse cx="86" cy="141" rx="7.5" ry="4.5" fill="#C4A484" stroke="#8C6D53" stroke-width="1.4"/>
                <ellipse cx="84" cy="139.5" rx="3" ry="1.4" fill="#F3E2D0" opacity="0.85"/>
            </g>

            <!-- Đám mây bụi nhẹ khi vấp té -->
            <g class="trip-dust-cloud">
                <circle cx="110" cy="136" r="7.5" fill="#FFFDF5" opacity="0.88"/>
                <circle cx="121" cy="132" r="5.5" fill="#FFF7E0" opacity="0.82"/>
                <circle cx="101" cy="131" r="4.8" fill="#FFFFFF" opacity="0.8"/>
            </g>

            <g class="princess-body-all">
                <!-- Áo choàng hoàng gia tung bay phía sau lưng (hướng về bên trái khi chạy sang phải) -->
                <g class="princess-hair-back">
                    <path d="M 59 70 C 40 74 27 95 23 120 C 34 124 48 121 59 114 Z"
                        fill="url(#princeRunnerCapeGrad)" stroke="#1E3A8A" stroke-width="1.6" stroke-linejoin="round"/>
                    <path d="M 58 78 C 45 84 35 100 32 117 C 41 119 50 116 59 110 Z"
                        fill="#FEF08A" opacity="0.52"/>
                    <path d="M 58 113 Q 42 121 25 119" fill="none" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round"/>
                </g>

                <!-- Tay sau vung vẩy (phía bên phải cơ thể) -->
                <g class="arm-back">
                    <path d="M 71 76 Q 84 88 89 96" fill="none" stroke="#3B82F6" stroke-width="8.8" stroke-linecap="round"/>
                    <path d="M 85 92 L 88 96" stroke="#FFD166" stroke-width="8.8" stroke-linecap="round"/>
                    <circle cx="90" cy="97" r="5" fill="#FFE0BD"/>
                    <circle cx="72" cy="75" r="7" fill="#60A5FA" stroke="#FFF" stroke-width="1.4"/>
                </g>

                <!-- Chân sau + Ủng hoàng tử mũi quay sang phải -->
                <g class="leg-back">
                    <path d="M 59 106 L 55 133" stroke="#E2E8F0" stroke-width="9.2" stroke-linecap="round"/>
                    <path d="M 56 124 L 55 134" stroke="#92400E" stroke-width="9.6" stroke-linecap="round"/>
                    <path d="M 48 135 Q 55 132 67 135 Q 71 138 68 142 L 48 142 Q 45 139 48 135 Z"
                        fill="#92400E" stroke="#FFF" stroke-width="1.5"/>
                    <path d="M 51 125 L 60 125" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/>
                </g>

                <!-- Chân trước + Ủng hoàng tử mũi quay sang phải -->
                <g class="leg-front">
                    <path d="M 69 106 L 72 134" stroke="#FFFFFF" stroke-width="9.2" stroke-linecap="round"/>
                    <path d="M 71 125 L 72 135" stroke="#B45309" stroke-width="9.6" stroke-linecap="round"/>
                    <path d="M 65 136 Q 73 133 85 136 Q 89 139 86 143 L 65 143 Q 62 140 65 136 Z"
                        fill="#B45309" stroke="#FFF" stroke-width="1.5"/>
                    <path d="M 67 126 L 76 126" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/>
                </g>

                <!-- Thân trên áo hoàng tử xanh dương – vàng & khuôn mặt -->
                <g class="princess-upper">
                    <!-- Vạt áo hoàng tử xanh dương hoàng gia -->
                    <g class="princess-skirt">
                        <path d="M 51 87 L 45 109 Q 65 114 85 109 L 79 87 Z"
                            fill="url(#princeRunnerTunicGrad)" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                        <path d="M 47 107 Q 65 112 83 107" fill="none" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/>
                    </g>

                    <!-- Thân áo hoàng tử -->
                    <path d="M 52 67 Q 65 64 78 67 L 79 88 Q 65 91 51 88 Z"
                        fill="url(#princeRunnerTunicGrad)" stroke="#FFFFFF" stroke-width="2"/>

                    <!-- Nẹp áo & khuy vàng hoàng gia -->
                    <line x1="69" y1="68" x2="70" y2="108" stroke="#FFD166" stroke-width="2.3" stroke-linecap="round"/>
                    <circle cx="69.4" cy="75" r="2.1" fill="#FFF3B0" stroke="#D97706" stroke-width="0.8"/>
                    <circle cx="69.7" cy="82" r="2.1" fill="#FFF3B0" stroke="#D97706" stroke-width="0.8"/>

                    <!-- Cổ áo trắng hoàng gia & khuy vàng -->
                    <path d="M 55 67 Q 65 71 75 67" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>
                    <circle cx="66" cy="69" r="3.4" fill="#FFD166" stroke="#D97706" stroke-width="1.1"/>

                    <!-- Thắt lưng vàng & khóa vuông hoàng gia -->
                    <path d="M 51 88 Q 65 92 79 88" fill="none" stroke="#FBBF24" stroke-width="4.8" stroke-linecap="round"/>
                    <rect x="66" y="85.5" width="7" height="6" rx="1.6" fill="#FFF3B0" stroke="#D97706" stroke-width="1.3"/>

                    <!-- Cầu vai vàng nhỏ xinh -->
                    <ellipse cx="57" cy="71" rx="6.5" ry="3.3" fill="#FFD166" stroke="#D97706" stroke-width="1.1"/>

                    <!-- Tay trước khi đứng/chạy (bên trái cơ thể) -->
                    <g class="arm-front">
                        <path d="M 57 76 Q 47 88 44 96" fill="none" stroke="#3B82F6" stroke-width="8.8" stroke-linecap="round"/>
                        <path d="M 47 92 L 45 96" stroke="#FFD166" stroke-width="8.8" stroke-linecap="round"/>
                        <circle cx="43" cy="97" r="5" fill="#FFE0BD"/>
                        <circle cx="57" cy="75" r="7.5" fill="#60A5FA" stroke="#FFF" stroke-width="1.6"/>
                    </g>

                    <!-- Tay trước vòng sang phải ôm Công Chúa khi đoàn tụ tại Lâu Đài -->
                    <g class="princess-arm-hug">
                        <path d="M 57 76 Q 79 90 103 84" fill="none" stroke="#FFFFFF" stroke-width="11.5" stroke-linecap="round" opacity="0.85"/>
                        <path d="M 57 76 Q 79 90 103 84" fill="none" stroke="#3B82F6" stroke-width="8.8" stroke-linecap="round"/>
                        <path d="M 97 85 L 102 84" stroke="#FFD166" stroke-width="9" stroke-linecap="round"/>
                        <circle cx="107" cy="83" r="5.2" fill="#FFE0BD" stroke="#E8B48A" stroke-width="1.1"/>
                        <circle cx="57" cy="75" r="7.5" fill="#60A5FA" stroke="#FFF" stroke-width="1.6"/>
                    </g>

                    <!-- Khuôn mặt Hoàng Tử nhí 4-5 tuổi bầu bĩnh, hướng sang phải -->
                    <g transform="translate(65, 45)">
                        <g class="princess-head-tilt">
                            <circle cx="-21" cy="5" r="4.5" fill="#FFE2C4" stroke="#F3C19D" stroke-width="1.3"/>
                            <circle cx="0" cy="4" r="23" fill="#FFE2C4" stroke="#F3C19D" stroke-width="1.5"/>

                            <!-- Mái tóc Hoàng Tử nâu ấm bồng bềnh -->
                            <path d="M 23 2 C 24 -15 8 -23 -8 -21 C -21 -19 -26 -7 -23 6 C -21 -1 -17 -6 -12 -5 C -8 -10 -1 -11 5 -6 C 11 -10 18 -5 23 2 Z"
                                fill="#4F2B1D"/>
                            <path d="M 20 -2 Q 12 -12 3 -8" fill="none" stroke="#7A4634" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
                            <path d="M -20 -2 Q -25 6 -20 13" fill="none" stroke="#4F2B1D" stroke-width="5.2" stroke-linecap="round"/>
                            <path d="M 22 1 Q 24 6 21 10" fill="none" stroke="#4F2B1D" stroke-width="3.6" stroke-linecap="round"/>

                            <!-- Đôi má ửng hồng -->
                            <g class="princess-cheeks">
                                <ellipse cx="-11" cy="10" rx="4.8" ry="2.8" fill="#FF8DA1" opacity="0.72"/>
                                <ellipse cx="13" cy="10" rx="4.8" ry="2.8" fill="#FF8DA1" opacity="0.72"/>
                            </g>

                            <!-- Đôi mắt to tròn long lanh -->
                            <g class="princess-eyes">
                                <circle cx="-6" cy="4" r="3.6" fill="#3B1F2B"/>
                                <circle cx="-7.2" cy="2.6" r="1.3" fill="#FFFFFF"/>
                                <circle cx="10" cy="4" r="3.6" fill="#3B1F2B"/>
                                <circle cx="8.8" cy="2.6" r="1.3" fill="#FFFFFF"/>
                            </g>

                            <!-- Đôi mắt nhắm tịt > < khi vấp té -->
                            <g class="princess-eyes-trip">
                                <path d="M -10 1 L -4 4.2 L -10 7.2" fill="none" stroke="#3B1F2B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M 14 1 L 8 4.2 L 14 7.2" fill="none" stroke="#3B1F2B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                            </g>

                            <!-- Đôi mắt cười híp ^ ^ hạnh phúc khi ôm Công Chúa -->
                            <g class="princess-eyes-hug">
                                <path d="M -10 5 Q -6 -0.5 -2 5" fill="none" stroke="#3B1F2B" stroke-width="2.5" stroke-linecap="round"/>
                                <path d="M 6 5 Q 10 -0.5 14 5" fill="none" stroke="#3B1F2B" stroke-width="2.5" stroke-linecap="round"/>
                            </g>

                            <!-- Nụ cười rạng rỡ -->
                            <path class="princess-mouth-happy" d="M -2 12 Q 2.5 17.5 7.5 12" fill="none" stroke="#C93B5B" stroke-width="2.4" stroke-linecap="round"/>

                            <!-- Miệng bất ngờ nhẹ khi vấp té -->
                            <g class="princess-mouth-trip">
                                <ellipse cx="2.5" cy="14" rx="3.4" ry="3.8" fill="#FF758F" stroke="#C93B5B" stroke-width="1.8"/>
                            </g>

                            <!-- Vương miện vàng đính ngọc xanh sapphire -->
                            <g transform="translate(0, -19)">
                                <g class="princess-crown">
                                    <polygon points="-14,5 -16,-8 -5,-2 0,-14 5,-2 16,-8 14,5"
                                        fill="url(#princeRunnerCrownGold)" stroke="#D97706" stroke-width="1.6" stroke-linejoin="round"/>
                                    <circle cx="0" cy="-4.5" r="2.7" fill="#2563EB"/>
                                    <circle cx="-0.7" cy="-5.3" r="0.8" fill="#FFFFFF"/>
                                    <circle cx="-8.5" cy="-1.5" r="1.8" fill="#FF5C77"/>
                                    <circle cx="8.5" cy="-1.5" r="1.8" fill="#FF5C77"/>
                                </g>
                            </g>

                            <!-- Vòng sao chóng mặt vui nhộn khi sai vượt giới hạn -->
                            <g transform="translate(3, -32)">
                                <g class="princess-dizzy-halo">
                                    <ellipse cx="0" cy="0" rx="22" ry="6.5" fill="none" stroke="#FBBF24" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.88"/>
                                    <g class="dizzy-star-left">
                                        <polygon points="-19,-2 -17.5,1 -14.5,1.3 -16.8,3.2 -16,6.2 -19,4.6 -22,6.2 -21.2,3.2 -23.5,1.3 -20.5,1"
                                            fill="#FFD166" stroke="#D97706" stroke-width="0.9"/>
                                    </g>
                                    <g class="dizzy-star-right">
                                        <polygon points="19,-5 20.3,-2.5 23,-2.2 21,-0.4 21.6,2.2 19,0.9 16.4,2.2 17,-0.4 15,-2.2 17.7,-2.5"
                                            fill="#FFF3B0" stroke="#F59E0B" stroke-width="0.9"/>
                                    </g>
                                    <circle cx="0" cy="-6.5" r="2.4" fill="#3B82F6"/>
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
            </g>
        </svg>
    `;
}

function buildSceneRunnerSVG(charKey = state.characterKey) {
    return charKey === 'prince_dog' ? buildScenePrinceRunnerSVG() : buildScenePrincessRunnerSVG();
}

function buildScenePrinceGreeterSVG() {
    return `
        <svg viewBox="0 0 130 154" class="w-full h-auto drop-shadow-md overflow-visible">
            <defs>
                <linearGradient id="princeTunicGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#60A5FA"/>
                    <stop offset="55%" stop-color="#3B82F6"/>
                    <stop offset="100%" stop-color="#2563EB"/>
                </linearGradient>
                <linearGradient id="princeCapeGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#2563EB"/>
                    <stop offset="100%" stop-color="#1E3A8A"/>
                </linearGradient>
                <linearGradient id="princeCrownGold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FFF3B0"/>
                    <stop offset="100%" stop-color="#FFB703"/>
                </linearGradient>
            </defs>
            <ellipse class="prince-foot-shadow" cx="65" cy="144" rx="25" ry="6" fill="#237A4B" opacity="0.3"/>
            <g class="prince-body-all">
                <g class="prince-cape">
                    <path d="M 71 70 C 90 74 103 95 107 120 C 96 124 82 121 71 114 Z"
                        fill="url(#princeCapeGrad)" stroke="#1E3A8A" stroke-width="1.6" stroke-linejoin="round"/>
                    <path d="M 72 78 C 85 84 95 100 98 117 C 89 119 80 116 71 110 Z"
                        fill="#FEF08A" opacity="0.52"/>
                    <path d="M 72 113 Q 88 121 105 119" fill="none" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round"/>
                </g>
                <g class="prince-arm-back">
                    <path d="M 59 76 Q 46 88 41 96" fill="none" stroke="#3B82F6" stroke-width="8.8" stroke-linecap="round"/>
                    <path d="M 45 92 L 42 96" stroke="#FFD166" stroke-width="8.8" stroke-linecap="round"/>
                    <circle cx="40" cy="97" r="5" fill="#FFE0BD"/>
                    <circle cx="58" cy="75" r="7" fill="#60A5FA" stroke="#FFF" stroke-width="1.4"/>
                </g>
                <g class="prince-leg-back">
                    <path d="M 71 106 L 75 133" stroke="#E2E8F0" stroke-width="9.2" stroke-linecap="round"/>
                    <path d="M 74 124 L 75 134" stroke="#92400E" stroke-width="9.6" stroke-linecap="round"/>
                    <path d="M 82 135 Q 75 132 63 135 Q 59 138 62 142 L 82 142 Q 85 139 82 135 Z"
                        fill="#92400E" stroke="#FFF" stroke-width="1.5"/>
                    <path d="M 70 125 L 79 125" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/>
                </g>
                <g class="prince-leg-front">
                    <path d="M 61 106 L 58 134" stroke="#FFFFFF" stroke-width="9.2" stroke-linecap="round"/>
                    <path d="M 59 125 L 58 135" stroke="#B45309" stroke-width="9.6" stroke-linecap="round"/>
                    <path d="M 65 136 Q 57 133 45 136 Q 41 139 44 143 L 65 143 Q 68 140 65 136 Z"
                        fill="#B45309" stroke="#FFF" stroke-width="1.5"/>
                    <path d="M 54 126 L 63 126" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/>
                </g>
                <g class="prince-upper">
                    <path d="M 51 87 L 45 109 Q 65 114 85 109 L 79 87 Z"
                        fill="url(#princeTunicGrad)" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                    <path d="M 47 107 Q 65 112 83 107" fill="none" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/>
                    <path d="M 52 67 Q 65 64 78 67 L 79 88 Q 65 91 51 88 Z"
                        fill="url(#princeTunicGrad)" stroke="#FFFFFF" stroke-width="2"/>
                    <line x1="61" y1="68" x2="60" y2="108" stroke="#FFD166" stroke-width="2.3" stroke-linecap="round"/>
                    <circle cx="60.6" cy="75" r="2.1" fill="#FFF3B0" stroke="#D97706" stroke-width="0.8"/>
                    <circle cx="60.3" cy="82" r="2.1" fill="#FFF3B0" stroke="#D97706" stroke-width="0.8"/>
                    <path d="M 55 67 Q 65 71 75 67" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>
                    <circle cx="64" cy="69" r="3.4" fill="#FFD166" stroke="#D97706" stroke-width="1.1"/>
                    <path d="M 51 88 Q 65 92 79 88" fill="none" stroke="#FBBF24" stroke-width="4.8" stroke-linecap="round"/>
                    <rect x="57" y="85.5" width="7" height="6" rx="1.6" fill="#FFF3B0" stroke="#D97706" stroke-width="1.3"/>
                    <ellipse cx="73" cy="71" rx="6.5" ry="3.3" fill="#FFD166" stroke="#D97706" stroke-width="1.1"/>
                    <g class="prince-arm-front">
                        <path d="M 73 76 Q 83 88 86 96" fill="none" stroke="#3B82F6" stroke-width="8.8" stroke-linecap="round"/>
                        <path d="M 83 92 L 85 96" stroke="#FFD166" stroke-width="8.8" stroke-linecap="round"/>
                        <circle cx="87" cy="97" r="5" fill="#FFE0BD"/>
                        <circle cx="73" cy="75" r="7.5" fill="#60A5FA" stroke="#FFF" stroke-width="1.6"/>
                    </g>
                    <g class="prince-arm-hug">
                        <path d="M 73 76 Q 51 90 27 84" fill="none" stroke="#FFFFFF" stroke-width="11.5" stroke-linecap="round" opacity="0.85"/>
                        <path d="M 73 76 Q 51 90 27 84" fill="none" stroke="#3B82F6" stroke-width="8.8" stroke-linecap="round"/>
                        <path d="M 33 85 L 28 84" stroke="#FFD166" stroke-width="9" stroke-linecap="round"/>
                        <circle cx="22" cy="83" r="5.2" fill="#FFE0BD" stroke="#E8B48A" stroke-width="1.1"/>
                        <circle cx="73" cy="75" r="7.5" fill="#60A5FA" stroke="#FFF" stroke-width="1.6"/>
                    </g>
                    <g transform="translate(65, 45)">
                        <g class="prince-head-tilt">
                            <circle cx="21" cy="5" r="4.5" fill="#FFE2C4" stroke="#F3C19D" stroke-width="1.3"/>
                            <circle cx="0" cy="4" r="23" fill="#FFE2C4" stroke="#F3C19D" stroke-width="1.5"/>
                            <path d="M -23 2 C -24 -15 -8 -23 8 -21 C 21 -19 26 -7 23 6 C 21 -1 17 -6 12 -5 C 8 -10 1 -11 -5 -6 C -11 -10 -18 -5 -23 2 Z"
                                fill="#4F2B1D"/>
                            <path d="M -20 -2 Q -12 -12 -3 -8" fill="none" stroke="#7A4634" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
                            <path d="M 20 -2 Q 25 6 20 13" fill="none" stroke="#4F2B1D" stroke-width="5.2" stroke-linecap="round"/>
                            <path d="M -22 1 Q -24 6 -21 10" fill="none" stroke="#4F2B1D" stroke-width="3.6" stroke-linecap="round"/>
                            <g class="prince-cheeks">
                                <ellipse cx="-13" cy="10" rx="4.8" ry="2.8" fill="#FF8DA1" opacity="0.72"/>
                                <ellipse cx="11" cy="10" rx="4.8" ry="2.8" fill="#FF8DA1" opacity="0.72"/>
                            </g>
                            <g class="prince-eyes">
                                <circle cx="-10" cy="4" r="3.6" fill="#3B1F2B"/>
                                <circle cx="-11.2" cy="2.6" r="1.3" fill="#FFFFFF"/>
                                <circle cx="6" cy="4" r="3.6" fill="#3B1F2B"/>
                                <circle cx="4.8" cy="2.6" r="1.3" fill="#FFFFFF"/>
                            </g>
                            <g class="prince-eyes-hug">
                                <path d="M -14 5 Q -10 -0.5 -6 5" fill="none" stroke="#3B1F2B" stroke-width="2.5" stroke-linecap="round"/>
                                <path d="M 2 5 Q 6 -0.5 10 5" fill="none" stroke="#3B1F2B" stroke-width="2.5" stroke-linecap="round"/>
                            </g>
                            <path class="prince-mouth-happy" d="M -7.5 12 Q -2.5 17.5 2 12" fill="none" stroke="#C93B5B" stroke-width="2.4" stroke-linecap="round"/>
                            <g transform="translate(0, -19)">
                                <g class="prince-crown">
                                    <polygon points="-14,5 -16,-8 -5,-2 0,-14 5,-2 16,-8 14,5"
                                        fill="url(#princeCrownGold)" stroke="#D97706" stroke-width="1.6" stroke-linejoin="round"/>
                                    <circle cx="0" cy="-4.5" r="2.7" fill="#2563EB"/>
                                    <circle cx="-0.7" cy="-5.3" r="0.8" fill="#FFFFFF"/>
                                    <circle cx="-8.5" cy="-1.5" r="1.8" fill="#FF5C77"/>
                                    <circle cx="8.5" cy="-1.5" r="1.8" fill="#FF5C77"/>
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
            </g>
        </svg>
    `;
}

function buildScenePrincessGreeterSVG() {
    return `
        <svg viewBox="0 0 130 154" class="w-full h-auto drop-shadow-md overflow-visible">
            <defs>
                <linearGradient id="princessGreeterDressGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FFB3C6"/>
                    <stop offset="55%" stop-color="#FF8DA1"/>
                    <stop offset="100%" stop-color="#FF5C77"/>
                </linearGradient>
                <linearGradient id="princessGreeterCrownGold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FFF3B0"/>
                    <stop offset="100%" stop-color="#FFB703"/>
                </linearGradient>
            </defs>

            <!-- Bóng tròn dưới chân Công Chúa -->
            <ellipse class="prince-foot-shadow" cx="65" cy="144" rx="25" ry="6" fill="#237A4B" opacity="0.3"/>

            <g class="prince-body-all">
                <!-- Mái tóc dài bồng bềnh đồng bộ khi Công Chúa chạy sang trái đón Hoàng Tử -->
                <g class="princess-greeter-hair">
                    <path d="M 88 38 C 84 23 46 23 42 38 C 36 49 35 66 39 79 C 41 86 47 90 54 89 Q 66 91 78 89 C 86 90 92 86 94 78 C 97 65 95 49 88 38 Z"
                        fill="#6B3725" stroke="#522718" stroke-width="1.5" stroke-linejoin="round"/>
                    <path d="M 89 56 C 92 66 91 76 86 83" fill="none" stroke="#8C4E38" stroke-width="2.2" stroke-linecap="round" opacity="0.48"/>
                    <path d="M 42 57 C 40 66 41 75 46 82" fill="none" stroke="#8C4E38" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
                </g>

                <!-- Tay sau vung vẩy (phía bên trái, hướng về Hoàng Tử) -->
                <g class="prince-arm-back">
                    <path d="M 62 76 Q 48 88 42 96" fill="none" stroke="#FFE0BD" stroke-width="8.5" stroke-linecap="round"/>
                    <circle cx="41" cy="97" r="5" fill="#FFE0BD"/>
                    <circle cx="60" cy="76" r="7.5" fill="#FFB3C6" stroke="#FFF" stroke-width="1.5"/>
                </g>

                <!-- Chân sau + Giày búp bê quay sang trái -->
                <g class="prince-leg-back">
                    <path d="M 71 108 L 75 134" stroke="#FFE0BD" stroke-width="9" stroke-linecap="round"/>
                    <path d="M 75 125 L 75 135" stroke="#FFFFFF" stroke-width="9.5" stroke-linecap="round"/>
                    <path d="M 82 135 Q 75 132 63 135 Q 59 138 62 142 L 82 142 Q 85 139 82 135 Z"
                        fill="#E11D48" stroke="#FFF" stroke-width="1.5"/>
                    <circle cx="72" cy="136" r="2" fill="#FFD166"/>
                </g>

                <!-- Chân trước + Giày búp bê quay sang trái -->
                <g class="prince-leg-front">
                    <path d="M 61 108 L 58 135" stroke="#FFE0BD" stroke-width="9" stroke-linecap="round"/>
                    <path d="M 59 126 L 58 136" stroke="#FFFFFF" stroke-width="9.5" stroke-linecap="round"/>
                    <path d="M 65 136 Q 57 133 45 136 Q 41 139 44 143 L 65 143 Q 68 140 65 136 Z"
                        fill="#FF4769" stroke="#FFF" stroke-width="1.5"/>
                    <circle cx="55" cy="137" r="2.2" fill="#FFD166"/>
                </g>

                <!-- Thân trên, váy hồng pastel cổ tích & khuôn mặt Công Chúa hướng sang trái -->
                <g class="prince-upper">
                    <path d="M 52 84 Q 38 102 33 118 Q 65 127 97 119 Q 94 104 80 84 Z"
                        fill="#FFFDF7" stroke="#FFD1DC" stroke-width="1.5"/>
                    <path d="M 53 82 Q 40 99 36 112 Q 50 119 65 114 Q 80 119 94 113 Q 92 100 79 82 Z"
                        fill="url(#princessGreeterDressGrad)" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
                    <path d="M 53 84 Q 66 88 79 84" fill="none" stroke="#FFD166" stroke-width="4.5" stroke-linecap="round"/>

                    <path d="M 54 68 Q 66 65 78 68 L 80 84 Q 66 87 52 84 Z"
                        fill="url(#princessGreeterDressGrad)" stroke="#FFFFFF" stroke-width="2"/>
                    <circle cx="65" cy="76" r="3.2" fill="#FFFDF7"/>

                    <!-- Tay trước khi đứng/chạy -->
                    <g class="prince-arm-front">
                        <path d="M 72 76 Q 82 89 85 97" fill="none" stroke="#FFE0BD" stroke-width="8.5" stroke-linecap="round"/>
                        <circle cx="86" cy="98" r="5" fill="#FFE0BD"/>
                        <circle cx="73" cy="75" r="8" fill="#FFB3C6" stroke="#FFF" stroke-width="1.8"/>
                    </g>

                    <!-- Tay trước vòng sang trái ôm trọn lấy Hoàng Tử -->
                    <g class="prince-arm-hug">
                        <path d="M 72 76 Q 51 90 27 83" fill="none" stroke="#FFFFFF" stroke-width="11.2" stroke-linecap="round" opacity="0.82"/>
                        <path d="M 72 76 Q 51 90 27 83" fill="none" stroke="#FFE0BD" stroke-width="8.5" stroke-linecap="round"/>
                        <circle cx="24" cy="82" r="5.1" fill="#FFE0BD" stroke="#E8B48A" stroke-width="1.1"/>
                        <circle cx="72" cy="75" r="8" fill="#FFB3C6" stroke="#FFF" stroke-width="1.8"/>
                    </g>

                    <!-- Khuôn mặt Công Chúa bầu bĩnh hướng sang trái về phía Hoàng Tử -->
                    <g transform="translate(65, 45)">
                        <g class="prince-head-tilt">
                            <circle cx="0" cy="4" r="23" fill="#FFE2C4" stroke="#F3C19D" stroke-width="1.5"/>
                            <path d="M 23 2 C 22 -16 6 -22 -8 -20 C -20 -18 -25 -8 -23 4 C -16 -5 -7 -7 2 -5 C 11 -7 18 -3 23 2 Z"
                                fill="#6B3725"/>
                            <path d="M 14 -11 Q 1 -18 -13 -12" fill="none" stroke="#8C4E38" stroke-width="2.2" stroke-linecap="round" opacity="0.52"/>
                            <path d="M 22 1 Q 26 11 20 17" fill="none" stroke="#6B3725" stroke-width="5" stroke-linecap="round"/>
                            <path d="M -22 2 Q -25 11 -20 16" fill="none" stroke="#6B3725" stroke-width="4.5" stroke-linecap="round"/>

                            <g class="prince-cheeks">
                                <ellipse cx="-13" cy="10" rx="5" ry="3" fill="#FF8DA1" opacity="0.78"/>
                                <ellipse cx="11" cy="10" rx="5" ry="3" fill="#FF8DA1" opacity="0.78"/>
                            </g>

                            <g class="prince-eyes">
                                <circle cx="-10" cy="4" r="3.6" fill="#3B1F2B"/>
                                <circle cx="-11.2" cy="2.6" r="1.3" fill="#FFFFFF"/>
                                <circle cx="6" cy="4" r="3.6" fill="#3B1F2B"/>
                                <circle cx="4.8" cy="2.6" r="1.3" fill="#FFFFFF"/>
                            </g>

                            <g class="prince-eyes-hug">
                                <path d="M -14 5 Q -10 -0.5 -6 5" fill="none" stroke="#3B1F2B" stroke-width="2.5" stroke-linecap="round"/>
                                <path d="M 2 5 Q 6 -0.5 10 5" fill="none" stroke="#3B1F2B" stroke-width="2.5" stroke-linecap="round"/>
                            </g>

                            <path class="prince-mouth-happy" d="M -7.5 12 Q -2.5 17.5 2 12" fill="none" stroke="#C93B5B" stroke-width="2.4" stroke-linecap="round"/>

                            <g transform="translate(0, -19)">
                                <g class="prince-crown">
                                    <polygon points="-15,5 -17,-9 -6,-2 0,-15 6,-2 17,-9 15,5"
                                        fill="url(#princessGreeterCrownGold)" stroke="#D97706" stroke-width="1.6" stroke-linejoin="round"/>
                                    <circle cx="0" cy="-5" r="2.6" fill="#FF5C77"/>
                                    <circle cx="-9" cy="-1.5" r="1.8" fill="#38BDF8"/>
                                    <circle cx="9" cy="-1.5" r="1.8" fill="#38BDF8"/>
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
            </g>
        </svg>
    `;
}

function buildSceneGreeterSVG(charKey = state.characterKey) {
    return charKey === 'prince_dog' ? buildScenePrincessGreeterSVG() : buildScenePrinceGreeterSVG();
}

/* =========================================================================
 * 4B. CẤU HÌNH 6 PHƯƠNG TIỆN ĐI CHUNG (CHẠY BỘ + 5 LOẠI XE CỔ TÍCH)
 * ========================================================================= */
function buildSpokedWheelSVG(cx, cy, r, rimColor = '#FF5C8A', tireColor = '#FFF9FB', hubColor = '#FFD166', diagSpokeColor = '#FFB3C6') {
    const innerR = Math.max(4, r - 4.2);
    const spokeLen = Math.max(3, innerR - 2);
    const d1 = (spokeLen * 0.707).toFixed(1);
    return `
        <g class="veh-wheel" style="transform-origin: ${cx}px ${cy}px;">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="${tireColor}" stroke="${rimColor}" stroke-width="3.6"/>
            <circle cx="${cx}" cy="${cy}" r="${innerR.toFixed(1)}" fill="none" stroke="#FFD166" stroke-width="1.6" opacity="0.9"/>
            <line x1="${cx - spokeLen}" y1="${cy}" x2="${cx + spokeLen}" y2="${cy}" stroke="#FFD166" stroke-width="1.8" stroke-linecap="round"/>
            <line x1="${cx}" y1="${cy - spokeLen}" x2="${cx}" y2="${cy + spokeLen}" stroke="#FFD166" stroke-width="1.8" stroke-linecap="round"/>
            <line x1="${(cx - Number(d1)).toFixed(1)}" y1="${(cy - Number(d1)).toFixed(1)}" x2="${(cx + Number(d1)).toFixed(1)}" y2="${(cy + Number(d1)).toFixed(1)}" stroke="${diagSpokeColor}" stroke-width="1.5" stroke-linecap="round"/>
            <line x1="${(cx + Number(d1)).toFixed(1)}" y1="${(cy - Number(d1)).toFixed(1)}" x2="${(cx - Number(d1)).toFixed(1)}" y2="${(cy + Number(d1)).toFixed(1)}" stroke="${diagSpokeColor}" stroke-width="1.5" stroke-linecap="round"/>
            <circle cx="${cx}" cy="${cy}" r="${Math.max(3.2, r * 0.22).toFixed(1)}" fill="${hubColor}" stroke="#FFFFFF" stroke-width="1.4"/>
        </g>
    `;
}

function buildMiniPrincessHairBackSVG(cx, cy, scale = 1, variant = 'normal') {
    let hairPath = '';
    let waveHighlight = '';

    if (variant === 'riding') {
        // Tóc dài tung bay nhẹ về phía sau (bên trái) khi Công Chúa chạy xe / lái máy bay sang phải
        hairPath = 'M -15 -7 C -10 -17 10 -17 15 -6 C 18 1 18 11 13 18 C 10 22 6 24 1 24 Q -7 26 -14 27 C -21 28 -27 24 -26 17 C -25 10 -22 1 -15 -7 Z';
        waveHighlight = '<path d="M -18 6 C -21 13 -21 19 -17 23" fill="none" stroke="#8C4E38" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/>';
    } else if (variant === 'compact') {
        // Tóc xõa gọn ôm vai, không tràn khỏi mép dưới khung cửa sổ (xe ngựa / tàu hỏa)
        hairPath = 'M -15 -7 C -10 -17 10 -17 15 -7 C 20 0 21 12 18 20 C 16 24 12 24.5 7 24 Q 0 24.5 -7 24 C -13 24.5 -17 24 -19 20 C -22 12 -20 0 -15 -7 Z';
        waveHighlight = `
            <path d="M -16 8 Q -18 15 -15 20" fill="none" stroke="#8C4E38" stroke-width="1.4" stroke-linecap="round" opacity="0.48"/>
            <path d="M 16 8 Q 18 15 15 20" fill="none" stroke="#8C4E38" stroke-width="1.3" stroke-linecap="round" opacity="0.45"/>
        `;
    } else {
        // Dáng tóc dài công chúa bồng bềnh hai bên vai, nằm gọn phía sau thân áo & cánh tay
        hairPath = 'M -15 -7 C -10 -17 10 -17 15 -7 C 21 1 22 14 19 23 C 17 27 13 29 9 27 Q 0 29 -9 28 C -14 30 -19 27 -21 22 C -23 13 -21 1 -15 -7 Z';
        waveHighlight = `
            <path d="M -17 7 C -19 14 -19 20 -15 25" fill="none" stroke="#8C4E38" stroke-width="1.5" stroke-linecap="round" opacity="0.48"/>
            <path d="M 16 7 C 18 14 18 20 14 24" fill="none" stroke="#8C4E38" stroke-width="1.4" stroke-linecap="round" opacity="0.45"/>
        `;
    }

    return `
        <g class="veh-princess-hair-back" transform="translate(${cx}, ${cy}) scale(${scale})">
            <path d="${hairPath}" fill="#6B3725" stroke="#522718" stroke-width="1.3" stroke-linejoin="round"/>
            ${waveHighlight}
        </g>
    `;
}

function buildMiniPrincessHeadSVG(cx, cy, scale = 1, withScarf = false) {
    return `
        <g class="veh-princess-head" transform="translate(${cx}, ${cy}) scale(${scale})">
            <circle cx="0" cy="2" r="16" fill="#FFE2C4" stroke="#F3C19D" stroke-width="1.3"/>
            <path d="M -16 0 C -15 -13 -3 -17 7 -15 C 15 -13 18 -6 16 2 C 11 -4 5 -6 -1 -4 C -8 -6 -13 -3 -16 0 Z"
                fill="#6B3725"/>
            <path d="M -10 -8 Q -1 -13 9 -9" fill="none" stroke="#8C4E38" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/>
            <path d="M -15 0 Q -18 8 -13 12" fill="none" stroke="#6B3725" stroke-width="3.6" stroke-linecap="round"/>
            <path d="M 15 1 Q 17 8 13 11" fill="none" stroke="#6B3725" stroke-width="3.2" stroke-linecap="round"/>
            <ellipse cx="-7.5" cy="6.5" rx="3.8" ry="2.2" fill="#FF8DA1" opacity="0.78"/>
            <ellipse cx="9.2" cy="6.5" rx="3.8" ry="2.2" fill="#FF8DA1" opacity="0.78"/>
            <g class="princess-eyes">
                <circle cx="-4" cy="2.2" r="2.6" fill="#3B1F2B"/>
                <circle cx="-4.8" cy="1.2" r="0.95" fill="#FFFFFF"/>
                <circle cx="7.2" cy="2.2" r="2.6" fill="#3B1F2B"/>
                <circle cx="6.4" cy="1.2" r="0.95" fill="#FFFFFF"/>
            </g>
            <path d="M -1 8.5 Q 2.5 12.5 6.2 8.5" fill="none" stroke="#C93B5B" stroke-width="1.9" stroke-linecap="round"/>
            <g transform="translate(0, -14)">
                <polygon points="-11,4 -12,-7 -4,-1.5 0,-11 4,-1.5 12,-7 11,4"
                    fill="#FFD166" stroke="#D97706" stroke-width="1.4" stroke-linejoin="round"/>
                <circle cx="0" cy="-3.5" r="2" fill="#FF5C77"/>
                <circle cx="-6.5" cy="-1" r="1.4" fill="#38BDF8"/>
                <circle cx="6.5" cy="-1" r="1.4" fill="#38BDF8"/>
            </g>
            ${withScarf ? `
                <g class="veh-streamer" style="transform-origin: -4px 18px;">
                    <path d="M -4 18 Q -18 15 -28 22 Q -20 28 -8 23 Z" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.2"/>
                </g>
            ` : ''}
        </g>
    `;
}

function buildMiniKittenHeadSVG(cx, cy, scale = 1, withGoggles = false) {
    return `
        <g class="veh-cat-head" transform="translate(${cx}, ${cy}) scale(${scale})">
            <g transform="translate(-10, -4)">
                <polygon points="-5,3 -3,-12 7,-1" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1.4" stroke-linejoin="round"/>
                <polygon points="-3,1 -2,-8 4,-1" fill="#FF9EBB"/>
            </g>
            <g transform="translate(10, -4)">
                <polygon points="-7,-1 3,-12 5,3" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1.4" stroke-linejoin="round"/>
                <polygon points="-4,-1 2,-8 3,1" fill="#FF9EBB"/>
            </g>
            <ellipse cx="0" cy="2" rx="15.5" ry="13" fill="#FFF9FB" stroke="#FFD6E2" stroke-width="1.4"/>
            <path d="M 0 -9.5 L 0 -5 M -4 -8.8 L -2.5 -5 M 4 -8.8 L 2.5 -5" stroke="#FFB3C6" stroke-width="1.8" stroke-linecap="round"/>
            ${withGoggles ? `
                <g transform="translate(0, -6)">
                    <rect x="-14" y="-2.2" width="28" height="4.2" rx="2" fill="#38BDF8"/>
                    <circle cx="-5.5" cy="0" r="4.6" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.6"/>
                    <circle cx="5.5" cy="0" r="4.6" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.6"/>
                    <circle cx="-6.8" cy="-1.2" r="1.2" fill="#FFFFFF"/>
                    <circle cx="4.2" cy="-1.2" r="1.2" fill="#FFFFFF"/>
                </g>
            ` : ''}
            <ellipse cx="-8.5" cy="5.5" rx="3.4" ry="2" fill="#ff85a8" opacity="0.72"/>
            <ellipse cx="8.5" cy="5.5" rx="3.4" ry="2" fill="#ff85a8" opacity="0.72"/>
            <g class="cat-eyes">
                <circle cx="-5.2" cy="1.8" r="2.5" fill="#3B1F2B"/>
                <circle cx="-6" cy="0.9" r="0.9" fill="#FFFFFF"/>
                <circle cx="5.2" cy="1.8" r="2.5" fill="#3B1F2B"/>
                <circle cx="4.4" cy="0.9" r="0.9" fill="#FFFFFF"/>
            </g>
            <polygon points="-2,4.4 2,4.4 0,6.5" fill="#ff5c8a"/>
            <path d="M -4 7.4 Q -2 9.8 0 7.2 Q 2 9.8 4 7.4" fill="none" stroke="#A43858" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M -12 3.2 L -18 1.8 M -12 5.6 L -18 6.4" stroke="#D4A5B5" stroke-width="1.1" stroke-linecap="round"/>
            <path d="M 12 3.2 L 18 1.8 M 12 5.6 L 18 6.4" stroke="#D4A5B5" stroke-width="1.1" stroke-linecap="round"/>
            <g transform="translate(0, 15.5)">
                <path d="M -9 -1.5 Q 0 2.2 9 -1.5" fill="none" stroke="#ff3b6b" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="-2,0 -8,-3.8 -8,3.8" fill="#ff5c8a" stroke="#FFF" stroke-width="0.9"/>
                <polygon points="2,0 8,-3.8 8,3.8" fill="#ff5c8a" stroke="#FFF" stroke-width="0.9"/>
                <circle cx="0" cy="2" r="3.4" fill="#FFD166" stroke="#D97706" stroke-width="1.1"/>
            </g>
        </g>
    `;
}

function buildMiniPrinceHeadSVG(cx, cy, scale = 1, withScarf = false) {
    return `
        <g class="veh-princess-head" transform="translate(${cx}, ${cy}) scale(${scale})">
            <circle cx="-15" cy="3" r="3.4" fill="#FFE2C4" stroke="#F3C19D" stroke-width="1.2"/>
            <circle cx="0" cy="2" r="16" fill="#FFE2C4" stroke="#F3C19D" stroke-width="1.3"/>
            <path d="M 16 1 C 17 -12 5 -18 -7 -16 C -15 -14 -19 -6 -16 4 C -15 -1 -12 -5 -8 -4 C -5 -8 0 -9 4 -5 C 8 -8 13 -4 16 1 Z"
                fill="#4F2B1D"/>
            <path d="M 14 -2 Q 8 -9 2 -6" fill="none" stroke="#7A4634" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
            <path d="M -14 -2 Q -18 5 -14 10" fill="none" stroke="#4F2B1D" stroke-width="3.8" stroke-linecap="round"/>
            <path d="M 15 0 Q 17 4 15 8" fill="none" stroke="#4F2B1D" stroke-width="2.8" stroke-linecap="round"/>
            <ellipse cx="-7.5" cy="6.5" rx="3.6" ry="2.1" fill="#FF8DA1" opacity="0.72"/>
            <ellipse cx="9.2" cy="6.5" rx="3.6" ry="2.1" fill="#FF8DA1" opacity="0.72"/>
            <g class="princess-eyes">
                <circle cx="-4" cy="2.2" r="2.6" fill="#3B1F2B"/>
                <circle cx="-4.8" cy="1.2" r="0.95" fill="#FFFFFF"/>
                <circle cx="7.2" cy="2.2" r="2.6" fill="#3B1F2B"/>
                <circle cx="6.4" cy="1.2" r="0.95" fill="#FFFFFF"/>
            </g>
            <path d="M -1 8.5 Q 2.5 12.5 6.2 8.5" fill="none" stroke="#C93B5B" stroke-width="1.9" stroke-linecap="round"/>
            <g transform="translate(0, -14)">
                <polygon points="-10.5,4 -12,-6.5 -4,-1.5 0,-10.5 4,-1.5 12,-6.5 10.5,4"
                    fill="#FFD166" stroke="#D97706" stroke-width="1.4" stroke-linejoin="round"/>
                <circle cx="0" cy="-3.5" r="2.1" fill="#2563EB"/>
                <circle cx="-0.6" cy="-4.1" r="0.65" fill="#FFFFFF"/>
                <circle cx="-6.2" cy="-1" r="1.4" fill="#FF5C77"/>
                <circle cx="6.2" cy="-1" r="1.4" fill="#FF5C77"/>
            </g>
            ${withScarf ? `
                <g class="veh-streamer" style="transform-origin: -4px 18px;">
                    <path d="M -4 18 Q -18 15 -28 22 Q -20 28 -8 23 Z" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.2"/>
                </g>
            ` : ''}
        </g>
    `;
}

function buildMiniPuppyHeadSVG(cx, cy, scale = 1, withGoggles = false) {
    return `
        <g class="veh-cat-head" transform="translate(${cx}, ${cy}) scale(${scale})">
            <!-- Tai cụp nâu caramel hai bên -->
            <path d="M -10 -5 C -18 -5 -22 3 -19 12 C -17 16 -12 15 -10 10 C -8 5 -8 -2 -10 -5 Z"
                fill="#B86B32" stroke="#8C4B1F" stroke-width="1.4" stroke-linejoin="round"/>
            <path d="M 10 -5 C 18 -5 22 3 19 12 C 17 16 12 15 10 10 C 8 5 8 -2 10 -5 Z"
                fill="#B86B32" stroke="#8C4B1F" stroke-width="1.4" stroke-linejoin="round"/>
            <!-- Khuôn mặt tròn vàng mật ong -->
            <ellipse cx="0" cy="2" rx="15" ry="12.6" fill="#FAD29B" stroke="#D48D44" stroke-width="1.4"/>
            <ellipse cx="-6.2" cy="1" rx="5.8" ry="5" fill="#C97C3A" opacity="0.62"/>
            <ellipse cx="0" cy="6.6" rx="8.2" ry="5.5" fill="#FFF7E6"/>
            ${withGoggles ? `
                <g transform="translate(0, -5.8)">
                    <rect x="-14" y="-2.2" width="28" height="4.2" rx="2" fill="#2563EB"/>
                    <circle cx="-5.5" cy="0" r="4.6" fill="#FEF08A" stroke="#D97706" stroke-width="1.6"/>
                    <circle cx="5.5" cy="0" r="4.6" fill="#FEF08A" stroke="#D97706" stroke-width="1.6"/>
                    <circle cx="-6.8" cy="-1.2" r="1.2" fill="#FFFFFF"/>
                    <circle cx="4.2" cy="-1.2" r="1.2" fill="#FFFFFF"/>
                </g>
            ` : ''}
            <ellipse cx="-8.8" cy="5.8" rx="3.2" ry="1.9" fill="#FF9E9E" opacity="0.68"/>
            <ellipse cx="8.8" cy="5.8" rx="3.2" ry="1.9" fill="#FF9E9E" opacity="0.68"/>
            <g class="cat-eyes">
                <circle cx="-5.2" cy="1.6" r="2.5" fill="#3B2416"/>
                <circle cx="-6" cy="0.7" r="0.9" fill="#FFFFFF"/>
                <circle cx="5.2" cy="1.6" r="2.5" fill="#3B2416"/>
                <circle cx="4.4" cy="0.7" r="0.9" fill="#FFFFFF"/>
            </g>
            <ellipse cx="0" cy="4.4" rx="2.9" ry="2" fill="#4A2B18"/>
            <circle cx="-0.8" cy="3.8" r="0.75" fill="#FFFFFF" opacity="0.8"/>
            <ellipse cx="0" cy="9.4" rx="2.1" ry="2.4" fill="#FF758F" stroke="#E11D48" stroke-width="0.8"/>
            <path d="M -3.9 7.2 Q -1.9 9.5 0 7.4 Q 1.9 9.5 3.9 7.2" fill="none" stroke="#5C3620" stroke-width="1.4" stroke-linecap="round"/>
            <!-- Vòng cổ xanh hoàng gia & huy hiệu vàng -->
            <g transform="translate(0, 15.2)">
                <path d="M -9 -1.5 Q 0 2.4 9 -1.5" fill="none" stroke="#2563EB" stroke-width="3.5" stroke-linecap="round"/>
                <circle cx="0" cy="2" r="3.6" fill="#FFD166" stroke="#B45309" stroke-width="1.1"/>
            </g>
        </g>
    `;
}

function buildCharacterPreviewSVG(charKey) {
    if (charKey === 'prince_dog') {
        return `
            <svg viewBox="0 -10 216 146" class="w-full h-full drop-shadow-sm overflow-visible">
                <!-- Nền bầu trời xanh hoàng gia & đồi cỏ vàng tươi -->
                <rect x="4" y="-6" width="208" height="138" rx="18" fill="#EFF6FF"/>
                <path d="M 4 86 Q 60 66 118 84 Q 168 70 212 86 L 212 114 L 4 114 Z" fill="#A7F3D0"/>
                <rect x="12" y="102" width="192" height="22" rx="11" fill="#FDE08D" stroke="#FFFDF2" stroke-width="2.2"/>
                <!-- Mặt trời vàng & đám mây -->
                <circle cx="30" cy="26" r="11" fill="#FFD166" stroke="#FFFFFF" stroke-width="2"/>
                <g transform="translate(174, 24) scale(0.55)">
                    <ellipse cx="0" cy="7" rx="28" ry="11" fill="#FFFFFF"/>
                    <circle cx="-10" cy="1" r="12" fill="#FFFFFF"/>
                    <circle cx="9" cy="-1" r="14" fill="#FFFFFF"/>
                </g>
                <ellipse cx="66" cy="112" rx="23" ry="4.8" fill="#237A4B" opacity="0.24"/>
                <ellipse cx="146" cy="112" rx="25" ry="5.2" fill="#237A4B" opacity="0.26"/>
                <!-- Chú Chó Con lon ton vẫy đuôi -->
                <g transform="translate(64, 78)">
                    <path d="M -16 12 C -28 8 -28 -6 -19 -9" fill="none" stroke="#F4B66E" stroke-width="7" stroke-linecap="round"/>
                    <path d="M -23 -3 C -24 -7 -21 -9 -17 -8" fill="none" stroke="#FFF6E5" stroke-width="3.2" stroke-linecap="round"/>
                    <ellipse cx="0" cy="15" rx="17" ry="11.5" fill="#FAD29B" stroke="#D48D44" stroke-width="1.5"/>
                    <ellipse cx="-6" cy="10" rx="6.5" ry="4" fill="#C97C3A" opacity="0.68"/>
                    <ellipse cx="3" cy="18" rx="10" ry="6" fill="#FFF7E6"/>
                    <rect x="-12" y="21" width="6.8" height="13" rx="3.4" fill="#E8A458" stroke="#C9823A" stroke-width="1"/>
                    <rect x="6" y="21" width="6.8" height="13" rx="3.4" fill="#FAD29B" stroke="#C9823A" stroke-width="1"/>
                    <ellipse cx="-8.5" cy="34" rx="4.2" ry="2.2" fill="#FFF7E6"/>
                    <ellipse cx="9.5" cy="34" rx="4.2" ry="2.2" fill="#FFF7E6"/>
                    ${buildMiniPuppyHeadSVG(4, -7, 1.02)}
                </g>
                <!-- Hoàng Tử nhí rạng rỡ -->
                <g transform="translate(144, 70)">
                    <path d="M -4 -10 C -22 -6 -32 10 -34 26 C -24 29 -12 26 -4 20 Z" fill="#1E3A8A" stroke="#1E40AF" stroke-width="1.4"/>
                    <path d="M -5 18 L -11 37" stroke="#E2E8F0" stroke-width="6.8" stroke-linecap="round"/>
                    <path d="M -8 29 L -11 37" stroke="#92400E" stroke-width="7.2" stroke-linecap="round"/>
                    <path d="M 6 18 L 13 37" stroke="#FFFFFF" stroke-width="6.8" stroke-linecap="round"/>
                    <path d="M 10 29 L 13 37" stroke="#B45309" stroke-width="7.2" stroke-linecap="round"/>
                    <ellipse cx="-10" cy="39" rx="7" ry="3.8" fill="#92400E" stroke="#FFF" stroke-width="1.2"/>
                    <ellipse cx="14" cy="39" rx="7" ry="3.8" fill="#B45309" stroke="#FFF" stroke-width="1.2"/>
                    <path d="M -11 1 L -15 21 Q 0 26 15 21 L 11 1 Z" fill="#3B82F6" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
                    <path d="M -13 19 Q 0 24 13 19" fill="none" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round"/>
                    <path d="M -10 -12 Q 0 -15 10 -12 L 11 2 Q 0 5 -11 2 Z" fill="#2563EB" stroke="#FFFFFF" stroke-width="1.6"/>
                    <path d="M -10 2 Q 0 6 10 2" fill="none" stroke="#FFD166" stroke-width="4" stroke-linecap="round"/>
                    <rect x="-2.5" y="0" width="5.5" height="4.5" rx="1.2" fill="#FFF3B0" stroke="#D97706" stroke-width="1"/>
                    <path d="M 10 -8 Q 20 -2 24 5" fill="none" stroke="#3B82F6" stroke-width="6" stroke-linecap="round"/>
                    <circle cx="25" cy="6" r="3.8" fill="#FFE0BD"/>
                    <path d="M -10 -8 Q -19 0 -23 6" fill="none" stroke="#3B82F6" stroke-width="6" stroke-linecap="round"/>
                    <circle cx="-24" cy="7" r="3.8" fill="#FFE0BD"/>
                    ${buildMiniPrinceHeadSVG(0, -30, 1.06)}
                </g>
                <text x="16" y="54" font-size="15">⭐</text>
                <text x="184" y="48" font-size="16">💙</text>
                <text x="96" y="30" font-size="14">👑</text>
            </svg>
        `;
    }

    return `
        <svg viewBox="0 -10 216 146" class="w-full h-full drop-shadow-sm overflow-visible">
            <!-- Nền bầu trời hồng pastel cổ tích & đồi cỏ -->
            <rect x="4" y="-6" width="208" height="138" rx="18" fill="#FFF0F6"/>
            <path d="M 4 86 Q 60 66 118 84 Q 168 70 212 86 L 212 114 L 4 114 Z" fill="#A7F3D0"/>
            <rect x="12" y="102" width="192" height="22" rx="11" fill="#FDE08D" stroke="#FFFDF2" stroke-width="2.2"/>
            <circle cx="30" cy="26" r="11" fill="#FFD166" stroke="#FFFFFF" stroke-width="2"/>
            <g transform="translate(174, 24) scale(0.55)">
                <ellipse cx="0" cy="7" rx="28" ry="11" fill="#FFFFFF"/>
                <circle cx="-10" cy="1" r="12" fill="#FFFFFF"/>
                <circle cx="9" cy="-1" r="14" fill="#FFFFFF"/>
            </g>
            <ellipse cx="66" cy="112" rx="23" ry="4.8" fill="#237A4B" opacity="0.24"/>
            <ellipse cx="146" cy="112" rx="25" ry="5.2" fill="#237A4B" opacity="0.26"/>
            <!-- Mèo Con lon ton đáng yêu -->
            <g transform="translate(64, 78)">
                <path d="M -16 14 C -28 10 -29 -4 -21 -8" fill="none" stroke="#FFF7F2" stroke-width="6.8" stroke-linecap="round"/>
                <ellipse cx="0" cy="15" rx="16.5" ry="11.5" fill="#FFF9FB" stroke="#FFD6E2" stroke-width="1.5"/>
                <rect x="-12" y="21" width="6.8" height="13" rx="3.4" fill="#FFE8EE" stroke="#FFD1DC" stroke-width="1"/>
                <rect x="6" y="21" width="6.8" height="13" rx="3.4" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1"/>
                ${buildMiniKittenHeadSVG(4, -7, 1.02)}
            </g>
            <!-- Công Chúa nhỏ rạng rỡ -->
            <g transform="translate(144, 70)">
                ${buildMiniPrincessHairBackSVG(0, -30, 1.06, 'normal')}
                <path d="M -5 18 L -11 37" stroke="#FFE0BD" stroke-width="6.8" stroke-linecap="round"/>
                <path d="M 6 18 L 13 37" stroke="#FFE0BD" stroke-width="6.8" stroke-linecap="round"/>
                <ellipse cx="-11" cy="39" rx="6.8" ry="3.7" fill="#E11D48" stroke="#FFF" stroke-width="1.2"/>
                <ellipse cx="14" cy="39" rx="6.8" ry="3.7" fill="#FF4769" stroke="#FFF" stroke-width="1.2"/>
                <path d="M -10 -2 Q -23 14 -25 27 Q 0 33 25 26 Q 21 12 10 -2 Z" fill="#FF8DA1" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                <path d="M -9 0 Q 0 4 9 0" fill="none" stroke="#FFD166" stroke-width="3.8" stroke-linecap="round"/>
                <path d="M -9 -12 Q 0 -15 9 -12 L 10 0 Q 0 3 -10 0 Z" fill="#FF5C77" stroke="#FFFFFF" stroke-width="1.6"/>
                <path d="M 9 -8 Q 20 -2 24 5" fill="none" stroke="#FFE0BD" stroke-width="5.8" stroke-linecap="round"/>
                <path d="M -9 -8 Q -18 0 -22 6" fill="none" stroke="#FFE0BD" stroke-width="5.8" stroke-linecap="round"/>
                ${buildMiniPrincessHeadSVG(0, -30, 1.06)}
            </g>
            <text x="16" y="54" font-size="15">✨</text>
            <text x="184" y="48" font-size="16">💖</text>
            <text x="96" y="30" font-size="14">👑</text>
        </svg>
    `;
}

const VEHICLE_ORDER = ['walk', 'bicycle', 'scooter', 'carriage', 'airplane', 'train'];

const VEHICLE_CONFIGS = {
    walk: {
        key: 'walk',
        icon: '🏃‍♀️',
        name: 'Chạy bộ',
        shortName: 'Chạy bộ',
        subtitle: 'Cùng lon ton chạy',
        speechSelect: 'Công chúa và mèo con cùng chạy bộ nhé!',
        rideBubble: 'Chạy thôi! 🌟',
        fallBubble: 'Ui da! Vấp rồi! 😣',
        trailIcons: ['✨', '⭐', '💖'],
        speed: 5.6,
        cardBg: '#FFF0F6',
        cardBorder: '#FF85A8',
        badgeColor: '#C9184A',
        sceneWidthClass: '',
        cardSvg: `
            <svg viewBox="0 0 210 128" class="w-full h-full drop-shadow-sm overflow-visible">
                <rect x="14" y="102" width="182" height="16" rx="8" fill="#FDE08D" stroke="#FFFDF2" stroke-width="2"/>
                <ellipse cx="62" cy="108" rx="22" ry="4.5" fill="#237A4B" opacity="0.22"/>
                <ellipse cx="142" cy="108" rx="24" ry="5" fill="#237A4B" opacity="0.24"/>
                <!-- Mèo con lon ton -->
                <g transform="translate(60, 74)">
                    <path d="M -16 14 C -28 10 -29 -4 -21 -8" fill="none" stroke="#FFF7F2" stroke-width="6.5" stroke-linecap="round"/>
                    <ellipse cx="0" cy="14" rx="16" ry="11" fill="#FFF9FB" stroke="#FFD6E2" stroke-width="1.4"/>
                    <rect x="-12" y="19" width="6.5" height="13" rx="3.2" fill="#FFE8EE" stroke="#FFD1DC" stroke-width="1"/>
                    <rect x="6" y="19" width="6.5" height="13" rx="3.2" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1"/>
                    ${buildMiniKittenHeadSVG(4, -7, 0.92)}
                </g>
                <!-- Công chúa chạy bộ -->
                <g transform="translate(140, 68)">
                    ${buildMiniPrincessHairBackSVG(0, -29, 0.98, 'normal')}
                    <path d="M -5 18 L -11 36" stroke="#FFE0BD" stroke-width="6.5" stroke-linecap="round"/>
                    <path d="M 6 18 L 13 36" stroke="#FFE0BD" stroke-width="6.5" stroke-linecap="round"/>
                    <ellipse cx="-11" cy="38" rx="6.5" ry="3.5" fill="#E11D48" stroke="#FFF" stroke-width="1.2"/>
                    <ellipse cx="14" cy="38" rx="6.5" ry="3.5" fill="#FF4769" stroke="#FFF" stroke-width="1.2"/>
                    <path d="M -10 -2 Q -22 14 -24 26 Q 0 32 24 25 Q 20 12 10 -2 Z" fill="#FF8DA1" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                    <path d="M -9 0 Q 0 4 9 0" fill="none" stroke="#FFD166" stroke-width="3.6" stroke-linecap="round"/>
                    <path d="M -9 -12 Q 0 -15 9 -12 L 10 0 Q 0 3 -10 0 Z" fill="#FF5C77" stroke="#FFFFFF" stroke-width="1.6"/>
                    <path d="M 9 -8 Q 20 -2 24 5" fill="none" stroke="#FFE0BD" stroke-width="5.5" stroke-linecap="round"/>
                    <path d="M -9 -8 Q -18 0 -22 6" fill="none" stroke="#FFE0BD" stroke-width="5.5" stroke-linecap="round"/>
                    ${buildMiniPrincessHeadSVG(0, -29, 0.98)}
                </g>
                <text x="16" y="32" font-size="16">✨</text>
                <text x="176" y="34" font-size="15">💖</text>
            </svg>
        `,
        sceneSvg: ''
    },

    bicycle: {
        key: 'bicycle',
        icon: '🚲',
        name: 'Xe đạp',
        shortName: 'Xe đạp',
        subtitle: 'Kính coong vui vẻ',
        speechSelect: 'Lên xe đạp thôi! Kính coong!',
        rideBubble: 'Kính coong! 🚲',
        fallBubble: 'Ối, rớt khỏi xe đạp rồi! 🚲💦',
        trailIcons: ['🌸', '✨', '💖', '🌼'],
        speed: 6.9,
        cardBg: '#FFF1F5',
        cardBorder: '#FB7185',
        badgeColor: '#BE123C',
        sceneWidthClass: 'veh-size-compact',
        sceneSvg: `
            <svg viewBox="0 0 218 134" class="w-full h-full drop-shadow-md overflow-visible">
                <ellipse class="veh-shadow" cx="109" cy="126" rx="76" ry="6" fill="#237A4B" opacity="0.27"/>
                ${buildSpokedWheelSVG(56, 100, 23, '#FF5C8A', '#FFF9FB', '#FFD166')}
                ${buildSpokedWheelSVG(160, 100, 23, '#FF5C8A', '#FFF9FB', '#FFD166')}
                <g class="veh-body">
                    <!-- Chắn bùn sau & khung xe đạp cổ tích -->
                    <path d="M 34 89 A 26 26 0 0 1 78 86" fill="none" stroke="#FF85A8" stroke-width="5" stroke-linecap="round"/>
                    <path d="M 56 100 L 103 101 L 85 67 L 56 100" fill="none" stroke="#FF3B6B" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
                    <path d="M 103 101 Q 124 94 143 60" fill="none" stroke="#FF5C8A" stroke-width="5" stroke-linecap="round"/>
                    <path d="M 140 54 L 160 100" fill="none" stroke="#FF3B6B" stroke-width="4.5" stroke-linecap="round"/>
                    <circle cx="103" cy="101" r="7" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.8"/>
                    <!-- Bàn đạp quay -->
                    <g class="veh-pedal" style="transform-origin: 103px 101px;">
                        <line x1="103" y1="101" x2="115" y2="108" stroke="#D97706" stroke-width="3.2" stroke-linecap="round"/>
                        <rect x="111" y="105" width="11" height="4.5" rx="2.2" fill="#FF3B6B" stroke="#FFF" stroke-width="1"/>
                    </g>
                    <!-- Yên xe hồng dâu -->
                    <path d="M 71 65 Q 84 60 95 66 Q 92 72 75 71 Z" fill="#E11D48" stroke="#FFFFFF" stroke-width="1.6"/>
                    <!-- Tay lái + chuông vàng + dải ruy-băng bay -->
                    <path d="M 140 54 Q 134 45 123 48" fill="none" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>
                    <circle cx="132" cy="46" r="4.2" fill="#FFD166" stroke="#B45309" stroke-width="1.2"/>
                    <g class="veh-streamer" style="transform-origin: 123px 48px;">
                        <path d="M 123 48 Q 112 45 104 51" fill="none" stroke="#FF85A8" stroke-width="2.6" stroke-linecap="round"/>
                        <path d="M 123 48 Q 113 52 106 57" fill="none" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round"/>
                    </g>
                    <!-- Công chúa đạp xe -->
                    <g class="veh-princess">
                        ${buildMiniPrincessHairBackSVG(86, 31, 0.95, 'riding')}
                        <path d="M 88 82 L 106 98" stroke="#FFE0BD" stroke-width="7.2" stroke-linecap="round"/>
                        <path d="M 102 97 Q 109 94 117 98 Q 119 102 114 104 L 101 103 Z" fill="#FF4769" stroke="#FFF" stroke-width="1.3"/>
                        <path d="M 74 63 Q 62 78 60 88 Q 84 94 103 86 Q 97 73 91 63 Z" fill="#FF8DA1" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                        <path d="M 75 64 Q 83 67 91 64" fill="none" stroke="#FFD166" stroke-width="3.6" stroke-linecap="round"/>
                        <path d="M 76 50 Q 84 47 93 50 L 92 64 Q 83 67 75 64 Z" fill="#FF5C77" stroke="#FFFFFF" stroke-width="1.6"/>
                        <path d="M 90 54 Q 108 54 123 49" fill="none" stroke="#FFE0BD" stroke-width="6.5" stroke-linecap="round"/>
                        <circle cx="123" cy="49" r="4.2" fill="#FFE0BD"/>
                        <circle cx="89" cy="54" r="6" fill="#FFB3C6" stroke="#FFFFFF" stroke-width="1.5"/>
                        ${buildMiniPrincessHeadSVG(86, 31, 0.95)}
                    </g>
                    <!-- Mèo con ngồi giỏ mây phía trước -->
                    <g class="veh-cat">
                        <!-- Đuôi mèo vẫy phía sau giỏ -->
                        <path d="M 149 62 C 139 58 140 46 147 44" fill="none" stroke="#FFF7F2" stroke-width="5.5" stroke-linecap="round"/>
                        ${buildMiniKittenHeadSVG(168, 43, 0.9)}
                        <!-- Giỏ mây đan xinh xắn -->
                        <path d="M 147 56 L 190 56 L 184 80 Q 168 84 152 80 Z" fill="#F6BD60" stroke="#D97706" stroke-width="2" stroke-linejoin="round"/>
                        <line x1="150" y1="64" x2="188" y2="64" stroke="#E09F3E" stroke-width="1.6"/>
                        <line x1="151" y1="72" x2="186" y2="72" stroke="#E09F3E" stroke-width="1.6"/>
                        <line x1="162" y1="57" x2="160" y2="81" stroke="#E09F3E" stroke-width="1.5"/>
                        <line x1="175" y1="57" x2="176" y2="81" stroke="#E09F3E" stroke-width="1.5"/>
                        <!-- Bàn chân mèo bám mép giỏ & nơ hồng trước giỏ -->
                        <ellipse cx="158" cy="56" rx="4.5" ry="3" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1.2"/>
                        <ellipse cx="178" cy="56" rx="4.5" ry="3" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1.2"/>
                        <circle cx="168" cy="67" r="4.2" fill="#FF5C8A" stroke="#FFFFFF" stroke-width="1.2"/>
                    </g>
                </g>
            </svg>
        `
    },

    scooter: {
        key: 'scooter',
        icon: '🛴',
        name: 'Xe scooter',
        shortName: 'Xe scooter',
        subtitle: 'Trượt vù vù siêu vui',
        speechSelect: 'Đi xe scooter siêu nhanh nào!',
        rideBubble: 'Vù vù! 🛴',
        fallBubble: 'Ái chà, trượt khỏi xe scooter rồi! 🛴💦',
        trailIcons: ['⚡', '✨', '⭐', '💨'],
        speed: 7.5,
        cardBg: '#ECFDF5',
        cardBorder: '#34D399',
        badgeColor: '#047857',
        sceneWidthClass: 'veh-size-compact',
        sceneSvg: `
            <svg viewBox="0 0 212 134" class="w-full h-full drop-shadow-md overflow-visible">
                <ellipse class="veh-shadow" cx="106" cy="126" rx="70" ry="6" fill="#237A4B" opacity="0.27"/>
                ${buildSpokedWheelSVG(56, 111, 13.5, '#10B981', '#ECFDF5', '#FFD166')}
                ${buildSpokedWheelSVG(156, 111, 13.5, '#10B981', '#ECFDF5', '#FFD166')}
                <g class="veh-body">
                    <!-- Thân ván trượt scooter hồng-vàng -->
                    <path d="M 46 105 Q 56 96 67 104 L 144 104 Q 154 96 164 104" fill="none" stroke="#FF85A8" stroke-width="4" stroke-linecap="round"/>
                    <rect x="52" y="102" width="102" height="12" rx="6" fill="#FF5C8A" stroke="#FFFFFF" stroke-width="2"/>
                    <line x1="64" y1="108" x2="140" y2="108" stroke="#FFD166" stroke-width="3" stroke-linecap="round" stroke-dasharray="10 8"/>
                    <!-- Cổ lái & tay cầm pastel xanh mint -->
                    <line x1="154" y1="106" x2="138" y2="48" stroke="#38BDF8" stroke-width="6.5" stroke-linecap="round"/>
                    <line x1="154" y1="106" x2="138" y2="48" stroke="#E0F2FE" stroke-width="2" stroke-linecap="round"/>
                    <path d="M 124 49 Q 138 44 148 48" fill="none" stroke="#FF3B6B" stroke-width="5.5" stroke-linecap="round"/>
                    <!-- Tua rua tay lái tung bay -->
                    <g class="veh-streamer" style="transform-origin: 124px 49px;">
                        <path d="M 124 49 Q 111 45 102 52" fill="none" stroke="#FFD166" stroke-width="2.8" stroke-linecap="round"/>
                        <path d="M 124 49 Q 112 54 104 60" fill="none" stroke="#34D399" stroke-width="2.4" stroke-linecap="round"/>
                    </g>
                    <!-- Đèn ngôi sao trước cổ xe -->
                    <circle cx="151" cy="62" r="5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.5"/>
                    <!-- Công chúa đứng trượt scooter -->
                    <g class="veh-princess">
                        ${buildMiniPrincessHairBackSVG(89, 30, 0.96, 'riding')}
                        <!-- Chân đẩy nhẹ phía sau -->
                        <g class="veh-kick-leg" style="transform-origin: 83px 82px;">
                            <path d="M 83 82 L 70 98" stroke="#FFE0BD" stroke-width="7" stroke-linecap="round"/>
                            <ellipse cx="67" cy="100" rx="7" ry="3.8" fill="#E11D48" stroke="#FFF" stroke-width="1.3"/>
                        </g>
                        <!-- Chân trụ trên ván -->
                        <path d="M 93 82 L 96 99" stroke="#FFE0BD" stroke-width="7.2" stroke-linecap="round"/>
                        <ellipse cx="99" cy="100" rx="7.2" ry="3.8" fill="#FF4769" stroke="#FFF" stroke-width="1.3"/>
                        <!-- Váy & áo công chúa -->
                        <path d="M 76 62 Q 65 76 63 86 Q 89 92 112 85 Q 108 74 98 62 Z" fill="#FF8DA1" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                        <path d="M 77 63 Q 88 66 98 63" fill="none" stroke="#FFD166" stroke-width="3.8" stroke-linecap="round"/>
                        <path d="M 78 49 Q 88 46 98 49 L 98 63 Q 88 66 77 63 Z" fill="#FF5C77" stroke="#FFFFFF" stroke-width="1.6"/>
                        <!-- Tay nắm tay lái scooter -->
                        <path d="M 94 53 Q 112 54 127 49" fill="none" stroke="#FFE0BD" stroke-width="6.5" stroke-linecap="round"/>
                        <circle cx="127" cy="49" r="4.2" fill="#FFE0BD"/>
                        <circle cx="92" cy="54" r="6" fill="#FFB3C6" stroke="#FFFFFF" stroke-width="1.5"/>
                        ${buildMiniPrincessHeadSVG(89, 30, 0.96)}
                    </g>
                    <!-- Mèo con đứng cưỡi trước cổ xe cực ngầu -->
                    <g class="veh-cat">
                        <!-- Đuôi vẫy sau ghế trước -->
                        <path d="M 148 79 C 138 75 139 65 146 62" fill="none" stroke="#FFF7F2" stroke-width="5.2" stroke-linecap="round"/>
                        ${buildMiniKittenHeadSVG(166, 56, 0.88)}
                        <!-- Ghế giỏ mini màu xanh ngọc gắn trước xe -->
                        <path d="M 146 69 L 186 69 L 181 90 Q 166 94 151 90 Z" fill="#A7F3D0" stroke="#10B981" stroke-width="2" stroke-linejoin="round"/>
                        <polygon points="166,73 168.5,78 174,78.5 170,82 171,87.5 166,84.8 161,87.5 162,82 158,78.5 163.5,78" fill="#FFD166" stroke="#FFFFFF" stroke-width="1"/>
                        <ellipse cx="157" cy="69" rx="4.2" ry="2.8" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1.2"/>
                        <ellipse cx="176" cy="69" rx="4.2" ry="2.8" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1.2"/>
                    </g>
                </g>
            </svg>
        `
    },

    carriage: {
        key: 'carriage',
        icon: '🐴',
        name: 'Xe ngựa',
        shortName: 'Xe ngựa',
        subtitle: 'Cổ tích hoàng gia',
        speechSelect: 'Lên xe ngựa hoàng gia thôi!',
        rideBubble: 'Lộc cộc! 👑',
        fallBubble: 'Ui da, rớt khỏi xe ngựa rồi! 🐴💦',
        trailIcons: ['✨', '👑', '🌟', '💖'],
        speed: 7.2,
        cardBg: '#FEF9E7',
        cardBorder: '#FBBF24',
        badgeColor: '#B45309',
        sceneWidthClass: 'veh-size-wide',
        sceneSvg: `
            <svg viewBox="0 0 250 136" class="w-full h-full drop-shadow-md overflow-visible">
                <ellipse class="veh-shadow" cx="76" cy="128" rx="58" ry="6" fill="#237A4B" opacity="0.26"/>
                <ellipse class="veh-shadow" cx="196" cy="128" rx="34" ry="5.5" fill="#237A4B" opacity="0.24"/>
                <g class="veh-body">
                    <!-- Thanh kéo nối cỗ xe với ngựa bạch -->
                    <path d="M 118 96 Q 150 96 177 83" fill="none" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
                    <path d="M 122 86 Q 150 86 177 77" fill="none" stroke="#FFD166" stroke-width="2.6" stroke-linecap="round"/>
                    <!-- Thân xe ngựa bí ngô hồng cổ tích -->
                    <ellipse cx="76" cy="69" rx="53" ry="40" fill="#FF85A8" stroke="#FFFFFF" stroke-width="2.8"/>
                    <ellipse cx="76" cy="69" rx="39" ry="39" fill="#FF9EBB" stroke="#FFD166" stroke-width="1.8"/>
                    <!-- Vương miện vàng trên đỉnh mui xe -->
                    <g transform="translate(76, 24)">
                        <polygon points="-13,5 -15,-7 -5,-1 0,-12 5,-1 15,-7 13,5" fill="#FFD166" stroke="#D97706" stroke-width="1.6" stroke-linejoin="round"/>
                        <circle cx="0" cy="-3.5" r="2.2" fill="#FF3B6B"/>
                    </g>
                    <!-- Ô cửa sổ hoàng gia lớn (Mèo Con & Công Chúa ngồi chung bên trong) -->
                    <rect x="37" y="40" width="78" height="44" rx="20" fill="#FFFDF7" stroke="#FFD166" stroke-width="3"/>
                    <!-- Mèo con ngồi trái vẫy tay -->
                    ${buildMiniKittenHeadSVG(55, 62, 0.8)}
                    <ellipse cx="50" cy="79" rx="4.2" ry="3" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1.1"/>
                    <!-- Công chúa ngồi phải vẫy tay -->
                    ${buildMiniPrincessHairBackSVG(90, 58, 0.84, 'compact')}
                    <path d="M 80 73 Q 90 71 100 73 L 103 83 L 77 83 Z" fill="#FF5C77" stroke="#FFFFFF" stroke-width="1.3"/>
                    ${buildMiniPrincessHeadSVG(90, 58, 0.84)}
                    <!-- Rèm hồng nhỏ hai góc cửa sổ -->
                    <path d="M 38 46 Q 48 44 50 56 Q 42 56 38 62 Z" fill="#FF5C8A" opacity="0.72"/>
                    <path d="M 114 46 Q 104 44 102 56 Q 110 56 114 62 Z" fill="#FF5C8A" opacity="0.72"/>
                    <!-- Dải trang trí vàng & trái tim bên dưới cửa -->
                    <path d="M 28 87 Q 76 96 124 87" fill="none" stroke="#FFD166" stroke-width="4" stroke-linecap="round"/>
                    <circle cx="76" cy="96" r="5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.4"/>
                    <!-- Hai bánh xe ngựa cổ tích quay -->
                    ${buildSpokedWheelSVG(46, 106, 21, '#F59E0B', '#FFFBEB', '#FF5C8A')}
                    ${buildSpokedWheelSVG(106, 110, 17, '#F59E0B', '#FFFBEB', '#FF5C8A')}
                </g>
                <!-- Chú ngựa bạch cổ tích chạy lon ton phía trước -->
                <g class="veh-horse" style="transform-origin: 196px 96px;">
                    <!-- Đuôi hồng mềm mại bay -->
                    <g class="veh-streamer" style="transform-origin: 169px 83px;">
                        <path d="M 169 83 C 154 78 150 94 159 101 C 164 96 168 92 170 86 Z" fill="#FF9EBB" stroke="#FFFFFF" stroke-width="1.4"/>
                    </g>
                    <!-- Chân sau ngựa -->
                    <g class="veh-horse-leg-back" style="transform-origin: 179px 94px;">
                        <path d="M 176 92 L 169 121" stroke="#F8FAFC" stroke-width="7" stroke-linecap="round"/>
                        <path d="M 183 92 L 180 121" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
                        <ellipse cx="169" cy="122" rx="4.2" ry="2.6" fill="#FFD166"/>
                        <ellipse cx="180" cy="122" rx="4.2" ry="2.6" fill="#FFD166"/>
                    </g>
                    <!-- Chân trước ngựa -->
                    <g class="veh-horse-leg-front" style="transform-origin: 209px 94px;">
                        <path d="M 205 92 L 208 121" stroke="#F8FAFC" stroke-width="7" stroke-linecap="round"/>
                        <path d="M 212 92 L 220 119" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
                        <ellipse cx="208" cy="122" rx="4.2" ry="2.6" fill="#FFD166"/>
                        <ellipse cx="221" cy="120" rx="4.2" ry="2.6" fill="#FFD166"/>
                    </g>
                    <!-- Thân & cổ ngựa bạch -->
                    <ellipse cx="195" cy="85" rx="26" ry="15" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.8"/>
                    <!-- Yên đai hoàng gia vàng-hồng -->
                    <rect x="184" y="71" width="17" height="27" rx="7" fill="#FF85A8" stroke="#FFD166" stroke-width="2"/>
                    <circle cx="192.5" cy="84" r="3.5" fill="#FFD166"/>
                    <!-- Cổ, bờm hồng & đầu ngựa dễ thương -->
                    <path d="M 208 78 Q 214 57 224 55 Q 232 58 225 76 Z" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.6"/>
                    <!-- Bờm hồng dâu -->
                    <path d="M 214 55 Q 204 59 207 69 Q 202 74 210 78" fill="#FF9EBB" stroke="#FF5C8A" stroke-width="1.2" stroke-linecap="round"/>
                    <!-- Đầu ngựa bầu bĩnh -->
                    <ellipse cx="227" cy="59" rx="14.5" ry="10.5" transform="rotate(14 227 59)" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.6"/>
                    <!-- Tai & sừng kỳ lân vàng nhỏ xinh -->
                    <polygon points="215,50 218,39 224,49" fill="#FFFFFF" stroke="#FFD1DC" stroke-width="1.4"/>
                    <polygon points="224,49 230,36 231,50" fill="#FFD166" stroke="#D97706" stroke-width="1.2"/>
                    <!-- Mắt long lanh, má hồng & nụ cười -->
                    <circle cx="226" cy="57" r="2.6" fill="#3B1F2B"/>
                    <circle cx="225.2" cy="56" r="0.9" fill="#FFFFFF"/>
                    <ellipse cx="229" cy="63" rx="3.4" ry="2" fill="#FF8DA1" opacity="0.72"/>
                    <path d="M 234 64 Q 238 66 240 63" fill="none" stroke="#C93B5B" stroke-width="1.5" stroke-linecap="round"/>
                </g>
            </svg>
        `
    },

    airplane: {
        key: 'airplane',
        icon: '✈️',
        name: 'Máy bay',
        shortName: 'Máy bay',
        subtitle: 'Bay vút lên bầu trời',
        speechSelect: 'Lái máy bay bay lên trời nào!',
        rideBubble: 'Bay lên nào! ✈️',
        fallBubble: 'Ối, nhảy dù rớt khỏi máy bay rồi! ✈️💦',
        trailIcons: ['☁️', '✨', '🌈', '⭐'],
        speed: 9.0,
        cardBg: '#EFF6FF',
        cardBorder: '#60A5FA',
        badgeColor: '#1D4ED8',
        sceneWidthClass: 'veh-size-wide',
        sceneSvg: `
            <svg viewBox="0 0 240 138" class="w-full h-full drop-shadow-md overflow-visible">
                <!-- Bóng nhỏ phía xa dưới mặt đường tạo cảm giác đang bay -->
                <ellipse class="veh-shadow veh-air-shadow" cx="120" cy="130" rx="54" ry="5" fill="#237A4B" opacity="0.19"/>
                <g class="veh-fly-body">
                    <!-- Bánh đáp nhỏ gọn dưới bụng máy bay -->
                    <line x1="106" y1="88" x2="106" y2="99" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round"/>
                    <circle cx="106" cy="100" r="5.5" fill="#475569" stroke="#FFFFFF" stroke-width="1.5"/>
                    <line x1="168" y1="88" x2="168" y2="99" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round"/>
                    <circle cx="168" cy="100" r="5.5" fill="#475569" stroke="#FFFFFF" stroke-width="1.5"/>
                    <!-- Đuôi máy bay đứng & ngang -->
                    <path d="M 28 74 L 18 34 Q 26 26 42 32 L 56 64 Z" fill="#FF5C8A" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/>
                    <polygon points="34,42 36.2,47 41.5,47.5 37.5,50.8 38.6,56 34,53.2 29.4,56 30.5,50.8 26.5,47.5 31.8,47" fill="#FFD166"/>
                    <ellipse cx="44" cy="72" rx="18" ry="6" fill="#38BDF8" stroke="#FFFFFF" stroke-width="1.8"/>
                    <!-- Khoang lái đôi mở trên lưng máy bay: Mèo Con ngồi sau, Công Chúa lái trước -->
                    <ellipse cx="122" cy="57" rx="46" ry="15" fill="#7A2E4D" opacity="0.22"/>
                    <g class="veh-cat">
                        ${buildMiniKittenHeadSVG(98, 42, 0.85, true)}
                    </g>
                    <g class="veh-princess">
                        ${buildMiniPrincessHairBackSVG(142, 37, 0.9, 'riding')}
                        ${buildMiniPrincessHeadSVG(142, 37, 0.9, true)}
                    </g>
                    <!-- Kính chắn gió trong suốt trước mặt Công Chúa -->
                    <path d="M 157 55 Q 163 36 175 43 L 173 57 Z" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="2" opacity="0.86"/>
                    <!-- Thân máy bay bầu bĩnh màu hồng dâu & xanh trời -->
                    <path d="M 38 66 Q 58 54 114 54 L 176 54 Q 204 54 208 72 Q 204 92 170 92 L 72 90 Q 40 88 38 66 Z"
                        fill="#FF85A8" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round"/>
                    <!-- Sọc kem trắng & trái tim hoàng gia trên thân -->
                    <path d="M 52 74 Q 124 72 198 73" fill="none" stroke="#FFFDF7" stroke-width="6.5" stroke-linecap="round"/>
                    <path d="M 88 73 L 82 67 C 79 64 82 60 85 60 C 86.8 60 87.6 61.2 88 62.2 C 88.4 61.2 89.2 60 91 60 C 94 60 97 64 94 67 Z" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.2"/>
                    <!-- Cánh chính xanh bầu trời -->
                    <path d="M 102 74 Q 134 69 166 76 Q 164 87 132 87 Q 104 86 102 74 Z" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2.2"/>
                    <circle cx="146" cy="79" r="3.6" fill="#FFD166"/>
                    <!-- Mũi vàng & cánh quạt quay vù vù phía trước -->
                    <ellipse cx="207" cy="72" rx="7" ry="11" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.8"/>
                    <g class="veh-propeller" style="transform-origin: 215px 72px;">
                        <ellipse cx="215" cy="52" rx="4.2" ry="18" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1.6"/>
                        <ellipse cx="215" cy="92" rx="4.2" ry="18" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1.6"/>
                        <circle cx="215" cy="72" r="4.5" fill="#FF3B6B" stroke="#FFFFFF" stroke-width="1.4"/>
                    </g>
                </g>
            </svg>
        `
    },

    train: {
        key: 'train',
        icon: '🚂',
        name: 'Tàu hỏa',
        shortName: 'Tàu hỏa',
        subtitle: 'Tu tu xình xịch',
        speechSelect: 'Tàu hỏa xình xịch tiến tới lâu đài!',
        rideBubble: 'Tu tu xình xịch! 🚂',
        fallBubble: 'Ui da, rớt khỏi tàu hỏa rồi! 🚂💦',
        trailIcons: ['☁️', '💨', '✨', '🎵'],
        speed: 8.1,
        cardBg: '#F5F3FF',
        cardBorder: '#A78BFA',
        badgeColor: '#6D28D9',
        sceneWidthClass: 'veh-size-wide',
        sceneSvg: `
            <svg viewBox="0 0 250 136" class="w-full h-full drop-shadow-md overflow-visible">
                <ellipse class="veh-shadow" cx="125" cy="128" rx="108" ry="6" fill="#237A4B" opacity="0.27"/>
                <g class="veh-body">
                    <!-- Khói mây ngọt ngào bay ra từ ống khói -->
                    <g class="veh-steam" style="transform-origin: 196px 32px;">
                        <circle cx="195" cy="24" r="7.5" fill="#FFFFFF" opacity="0.9"/>
                        <circle cx="184" cy="15" r="9.5" fill="#FFF0F5" opacity="0.85"/>
                        <circle cx="170" cy="10" r="7" fill="#FFFFFF" opacity="0.72"/>
                    </g>
                    <!-- Thanh nối 2 toa -->
                    <rect x="88" y="96" width="24" height="6" rx="3" fill="#FFD166" stroke="#D97706" stroke-width="1.4"/>

                    <!-- TOA SAU (Mèo con ngồi vui vẻ) -->
                    <g class="veh-cat">
                        ${buildMiniKittenHeadSVG(54, 49, 0.86)}
                        <ellipse cx="42" cy="64" rx="4.2" ry="2.8" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1.1"/>
                        <ellipse cx="66" cy="64" rx="4.2" ry="2.8" fill="#FFF9FB" stroke="#FFD1DC" stroke-width="1.1"/>
                    </g>
                    <rect x="16" y="64" width="76" height="44" rx="11" fill="#C4B5FD" stroke="#FFFFFF" stroke-width="2.4"/>
                    <rect x="16" y="64" width="76" height="12" rx="6" fill="#FF85A8" stroke="#FFFFFF" stroke-width="1.8"/>
                    <polygon points="54,80 56.5,85.5 62.5,86 58,90 59.2,96 54,93 48.8,96 50,90 45.5,86 51.5,85.5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.2"/>

                    <!-- ĐẦU MÁY TÀU HỎA (Công Chúa lái tàu) -->
                    <!-- Ống khói đầu tàu -->
                    <path d="M 189 58 L 186 35 L 206 35 L 203 58 Z" fill="#FF3B6B" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                    <rect x="183" y="31" width="26" height="7" rx="3.5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.5"/>
                    <!-- Thân nồi hơi xanh bầu trời -->
                    <rect x="162" y="56" width="58" height="48" rx="14" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2.4"/>
                    <line x1="176" y1="57" x2="176" y2="103" stroke="#FFD166" stroke-width="3.6"/>
                    <line x1="204" y1="57" x2="204" y2="103" stroke="#FFD166" stroke-width="3.6"/>
                    <!-- Đèn pha vàng & cản mũi tàu -->
                    <circle cx="221" cy="70" r="6.5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.8"/>
                    <polygon points="218,92 238,110 218,110" fill="#FF5C8A" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>

                    <!-- Khoang lái hồng dâu & Công Chúa vẫy tay qua cửa sổ -->
                    <rect x="106" y="34" width="60" height="74" rx="10" fill="#FF5C8A" stroke="#FFFFFF" stroke-width="2.4"/>
                    <path d="M 100 36 Q 136 22 172 36 Z" fill="#FFD166" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                    <rect x="113" y="42" width="46" height="36" rx="10" fill="#FFFDF7" stroke="#FFD166" stroke-width="2.4"/>
                    <g class="veh-princess">
                        ${buildMiniPrincessHairBackSVG(136, 57, 0.8, 'compact')}
                        <path d="M 126 70 Q 136 68 146 70 L 148 77 L 124 77 Z" fill="#FF8DA1"/>
                        ${buildMiniPrincessHeadSVG(136, 57, 0.8)}
                    </g>
                    <!-- Thanh khung đáy tàu màu vàng -->
                    <rect x="104" y="100" width="118" height="10" rx="5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.6"/>

                    <!-- 5 Bánh xe tàu hỏa quay đều -->
                    ${buildSpokedWheelSVG(36, 111, 13, '#8B5CF6', '#F5F3FF', '#FFD166')}
                    ${buildSpokedWheelSVG(74, 111, 13, '#8B5CF6', '#F5F3FF', '#FFD166')}
                    ${buildSpokedWheelSVG(126, 110, 15, '#FF3B6B', '#FFF0F5', '#FFD166')}
                    ${buildSpokedWheelSVG(164, 110, 15, '#FF3B6B', '#FFF0F5', '#FFD166')}
                    ${buildSpokedWheelSVG(200, 112, 13, '#0284C7', '#E0F2FE', '#FFD166')}
                    <!-- Thanh truyền động bánh xe -->
                    <line x1="126" y1="110" x2="200" y2="112" stroke="#FFFDF2" stroke-width="3.2" stroke-linecap="round" opacity="0.9"/>
                </g>
            </svg>
        `
    }
};

const PRINCE_DOG_VEHICLE_CONFIGS = {
    walk: {
        key: 'walk',
        icon: '🏃‍♂️',
        name: 'Chạy bộ',
        shortName: 'Chạy bộ',
        subtitle: 'Cùng lon ton chạy',
        speechSelect: 'Hoàng tử và chó con cùng chạy bộ nhé!',
        rideBubble: 'Chạy thôi! 🌟',
        fallBubble: 'Ui da! Vấp rồi! 😣',
        trailIcons: ['✨', '⭐', '💙'],
        speed: 5.6,
        cardBg: '#EFF6FF',
        cardBorder: '#60A5FA',
        badgeColor: '#1D4ED8',
        sceneWidthClass: '',
        cardSvg: `
            <svg viewBox="0 0 210 128" class="w-full h-full drop-shadow-sm overflow-visible">
                <rect x="14" y="102" width="182" height="16" rx="8" fill="#FDE08D" stroke="#FFFDF2" stroke-width="2"/>
                <ellipse cx="62" cy="108" rx="22" ry="4.5" fill="#237A4B" opacity="0.22"/>
                <ellipse cx="142" cy="108" rx="24" ry="5" fill="#237A4B" opacity="0.24"/>
                <!-- Chó con lon ton -->
                <g transform="translate(60, 74)">
                    <path d="M -16 12 C -27 8 -27 -5 -19 -8" fill="none" stroke="#F4B66E" stroke-width="6.8" stroke-linecap="round"/>
                    <ellipse cx="0" cy="14" rx="16.5" ry="11" fill="#FAD29B" stroke="#D48D44" stroke-width="1.4"/>
                    <ellipse cx="-5" cy="10" rx="6" ry="3.8" fill="#C97C3A" opacity="0.68"/>
                    <rect x="-12" y="19" width="6.5" height="13" rx="3.2" fill="#E8A458" stroke="#C9823A" stroke-width="1"/>
                    <rect x="6" y="19" width="6.5" height="13" rx="3.2" fill="#FAD29B" stroke="#C9823A" stroke-width="1"/>
                    ${buildMiniPuppyHeadSVG(4, -7, 0.92)}
                </g>
                <!-- Hoàng tử chạy bộ -->
                <g transform="translate(140, 68)">
                    <path d="M -4 -9 C -20 -5 -29 9 -31 24 C -22 27 -11 24 -4 19 Z" fill="#1E3A8A" stroke="#1E40AF" stroke-width="1.3"/>
                    <path d="M -5 18 L -11 36" stroke="#E2E8F0" stroke-width="6.5" stroke-linecap="round"/>
                    <path d="M -8 29 L -11 36" stroke="#92400E" stroke-width="6.8" stroke-linecap="round"/>
                    <path d="M 6 18 L 13 36" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round"/>
                    <path d="M 10 29 L 13 36" stroke="#B45309" stroke-width="6.8" stroke-linecap="round"/>
                    <ellipse cx="-10" cy="38" rx="6.5" ry="3.5" fill="#92400E" stroke="#FFF" stroke-width="1.2"/>
                    <ellipse cx="14" cy="38" rx="6.5" ry="3.5" fill="#B45309" stroke="#FFF" stroke-width="1.2"/>
                    <path d="M -10 1 L -14 20 Q 0 25 14 20 L 10 1 Z" fill="#3B82F6" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
                    <path d="M -10 -12 Q 0 -15 10 -12 L 10 1 Q 0 4 -10 1 Z" fill="#2563EB" stroke="#FFFFFF" stroke-width="1.6"/>
                    <path d="M -9 1 Q 0 5 9 1" fill="none" stroke="#FFD166" stroke-width="3.6" stroke-linecap="round"/>
                    <path d="M 9 -8 Q 20 -2 24 5" fill="none" stroke="#3B82F6" stroke-width="5.6" stroke-linecap="round"/>
                    <path d="M -9 -8 Q -18 0 -22 6" fill="none" stroke="#3B82F6" stroke-width="5.6" stroke-linecap="round"/>
                    ${buildMiniPrinceHeadSVG(0, -29, 0.98)}
                </g>
                <text x="16" y="32" font-size="16">✨</text>
                <text x="176" y="34" font-size="15">💙</text>
            </svg>
        `,
        sceneSvg: ''
    },

    bicycle: {
        key: 'bicycle',
        icon: '🚲',
        name: 'Xe đạp',
        shortName: 'Xe đạp',
        subtitle: 'Kính coong vui vẻ',
        speechSelect: 'Lên xe đạp thôi! Kính coong!',
        rideBubble: 'Kính coong! 🚲',
        fallBubble: 'Ối, rớt khỏi xe đạp rồi! 🚲💦',
        trailIcons: ['⭐', '✨', '💙', '👑'],
        speed: 6.9,
        cardBg: '#EFF6FF',
        cardBorder: '#3B82F6',
        badgeColor: '#1D4ED8',
        sceneWidthClass: 'veh-size-compact',
        sceneSvg: `
            <svg viewBox="0 0 218 134" class="w-full h-full drop-shadow-md overflow-visible">
                <ellipse class="veh-shadow" cx="109" cy="126" rx="76" ry="6" fill="#237A4B" opacity="0.27"/>
                ${buildSpokedWheelSVG(56, 100, 23, '#2563EB', '#EFF6FF', '#FFD166', '#93C5FD')}
                ${buildSpokedWheelSVG(160, 100, 23, '#2563EB', '#EFF6FF', '#FFD166', '#93C5FD')}
                <g class="veh-body">
                    <path d="M 34 89 A 26 26 0 0 1 78 86" fill="none" stroke="#60A5FA" stroke-width="5" stroke-linecap="round"/>
                    <path d="M 56 100 L 103 101 L 85 67 L 56 100" fill="none" stroke="#1D4ED8" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
                    <path d="M 103 101 Q 124 94 143 60" fill="none" stroke="#2563EB" stroke-width="5" stroke-linecap="round"/>
                    <path d="M 140 54 L 160 100" fill="none" stroke="#1D4ED8" stroke-width="4.5" stroke-linecap="round"/>
                    <circle cx="103" cy="101" r="7" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.8"/>
                    <g class="veh-pedal" style="transform-origin: 103px 101px;">
                        <line x1="103" y1="101" x2="115" y2="108" stroke="#D97706" stroke-width="3.2" stroke-linecap="round"/>
                        <rect x="111" y="105" width="11" height="4.5" rx="2.2" fill="#2563EB" stroke="#FFF" stroke-width="1"/>
                    </g>
                    <path d="M 71 65 Q 84 60 95 66 Q 92 72 75 71 Z" fill="#1E40AF" stroke="#FFFFFF" stroke-width="1.6"/>
                    <path d="M 140 54 Q 134 45 123 48" fill="none" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>
                    <circle cx="132" cy="46" r="4.2" fill="#FFD166" stroke="#B45309" stroke-width="1.2"/>
                    <g class="veh-streamer" style="transform-origin: 123px 48px;">
                        <path d="M 123 48 Q 112 45 104 51" fill="none" stroke="#3B82F6" stroke-width="2.6" stroke-linecap="round"/>
                        <path d="M 123 48 Q 113 52 106 57" fill="none" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round"/>
                    </g>
                    <!-- Hoàng tử đạp xe -->
                    <g class="veh-princess">
                        <path d="M 76 55 C 62 60 55 75 53 86 C 62 88 71 84 78 78 Z" fill="#1E3A8A" stroke="#1E40AF" stroke-width="1.3"/>
                        <path d="M 88 82 L 106 98" stroke="#FFFFFF" stroke-width="7.2" stroke-linecap="round"/>
                        <path d="M 99 92 L 106 98" stroke="#B45309" stroke-width="7.6" stroke-linecap="round"/>
                        <path d="M 102 97 Q 109 94 117 98 Q 119 102 114 104 L 101 103 Z" fill="#B45309" stroke="#FFF" stroke-width="1.3"/>
                        <path d="M 74 63 L 68 83 Q 84 89 98 83 L 92 63 Z" fill="#3B82F6" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                        <path d="M 75 64 Q 83 67 91 64" fill="none" stroke="#FFD166" stroke-width="3.6" stroke-linecap="round"/>
                        <path d="M 76 50 Q 84 47 93 50 L 92 64 Q 83 67 75 64 Z" fill="#2563EB" stroke="#FFFFFF" stroke-width="1.6"/>
                        <path d="M 90 54 Q 108 54 123 49" fill="none" stroke="#3B82F6" stroke-width="6.6" stroke-linecap="round"/>
                        <circle cx="123" cy="49" r="4.2" fill="#FFE0BD"/>
                        <circle cx="89" cy="54" r="6" fill="#60A5FA" stroke="#FFFFFF" stroke-width="1.5"/>
                        ${buildMiniPrinceHeadSVG(86, 31, 0.95)}
                    </g>
                    <!-- Chó con ngồi giỏ mây phía trước -->
                    <g class="veh-cat">
                        <path d="M 149 62 C 139 58 140 46 147 44" fill="none" stroke="#F4B66E" stroke-width="5.5" stroke-linecap="round"/>
                        ${buildMiniPuppyHeadSVG(168, 43, 0.9)}
                        <path d="M 147 56 L 190 56 L 184 80 Q 168 84 152 80 Z" fill="#F6BD60" stroke="#D97706" stroke-width="2" stroke-linejoin="round"/>
                        <line x1="150" y1="64" x2="188" y2="64" stroke="#E09F3E" stroke-width="1.6"/>
                        <line x1="151" y1="72" x2="186" y2="72" stroke="#E09F3E" stroke-width="1.6"/>
                        <line x1="162" y1="57" x2="160" y2="81" stroke="#E09F3E" stroke-width="1.5"/>
                        <line x1="175" y1="57" x2="176" y2="81" stroke="#E09F3E" stroke-width="1.5"/>
                        <ellipse cx="158" cy="56" rx="4.5" ry="3" fill="#FAD29B" stroke="#C9823A" stroke-width="1.2"/>
                        <ellipse cx="178" cy="56" rx="4.5" ry="3" fill="#FAD29B" stroke="#C9823A" stroke-width="1.2"/>
                        <circle cx="168" cy="67" r="4.2" fill="#2563EB" stroke="#FFFFFF" stroke-width="1.2"/>
                    </g>
                </g>
            </svg>
        `
    },

    scooter: {
        key: 'scooter',
        icon: '🛴',
        name: 'Xe scooter',
        shortName: 'Xe scooter',
        subtitle: 'Trượt vù vù siêu vui',
        speechSelect: 'Đi xe scooter siêu nhanh nào!',
        rideBubble: 'Vù vù! 🛴',
        fallBubble: 'Ái chà, trượt khỏi xe scooter rồi! 🛴💦',
        trailIcons: ['⚡', '✨', '⭐', '💨'],
        speed: 7.5,
        cardBg: '#ECFDF5',
        cardBorder: '#34D399',
        badgeColor: '#047857',
        sceneWidthClass: 'veh-size-compact',
        sceneSvg: `
            <svg viewBox="0 0 212 134" class="w-full h-full drop-shadow-md overflow-visible">
                <ellipse class="veh-shadow" cx="106" cy="126" rx="70" ry="6" fill="#237A4B" opacity="0.27"/>
                ${buildSpokedWheelSVG(56, 111, 13.5, '#10B981', '#ECFDF5', '#FFD166', '#93C5FD')}
                ${buildSpokedWheelSVG(156, 111, 13.5, '#10B981', '#ECFDF5', '#FFD166', '#93C5FD')}
                <g class="veh-body">
                    <path d="M 46 105 Q 56 96 67 104 L 144 104 Q 154 96 164 104" fill="none" stroke="#60A5FA" stroke-width="4" stroke-linecap="round"/>
                    <rect x="52" y="102" width="102" height="12" rx="6" fill="#2563EB" stroke="#FFFFFF" stroke-width="2"/>
                    <line x1="64" y1="108" x2="140" y2="108" stroke="#FFD166" stroke-width="3" stroke-linecap="round" stroke-dasharray="10 8"/>
                    <line x1="154" y1="106" x2="138" y2="48" stroke="#38BDF8" stroke-width="6.5" stroke-linecap="round"/>
                    <line x1="154" y1="106" x2="138" y2="48" stroke="#E0F2FE" stroke-width="2" stroke-linecap="round"/>
                    <path d="M 124 49 Q 138 44 148 48" fill="none" stroke="#1D4ED8" stroke-width="5.5" stroke-linecap="round"/>
                    <g class="veh-streamer" style="transform-origin: 124px 49px;">
                        <path d="M 124 49 Q 111 45 102 52" fill="none" stroke="#FFD166" stroke-width="2.8" stroke-linecap="round"/>
                        <path d="M 124 49 Q 112 54 104 60" fill="none" stroke="#34D399" stroke-width="2.4" stroke-linecap="round"/>
                    </g>
                    <circle cx="151" cy="62" r="5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.5"/>
                    <!-- Hoàng tử đứng trượt scooter -->
                    <g class="veh-princess">
                        <path d="M 79 53 C 64 58 58 74 56 85 C 65 87 74 83 80 76 Z" fill="#1E3A8A" stroke="#1E40AF" stroke-width="1.3"/>
                        <g class="veh-kick-leg" style="transform-origin: 83px 82px;">
                            <path d="M 83 82 L 70 98" stroke="#E2E8F0" stroke-width="7" stroke-linecap="round"/>
                            <ellipse cx="67" cy="100" rx="7" ry="3.8" fill="#92400E" stroke="#FFF" stroke-width="1.3"/>
                        </g>
                        <path d="M 93 82 L 96 99" stroke="#FFFFFF" stroke-width="7.2" stroke-linecap="round"/>
                        <ellipse cx="99" cy="100" rx="7.2" ry="3.8" fill="#B45309" stroke="#FFF" stroke-width="1.3"/>
                        <path d="M 77 62 L 72 82 Q 88 88 103 82 L 98 62 Z" fill="#3B82F6" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                        <path d="M 77 63 Q 88 66 98 63" fill="none" stroke="#FFD166" stroke-width="3.8" stroke-linecap="round"/>
                        <path d="M 78 49 Q 88 46 98 49 L 98 63 Q 88 66 77 63 Z" fill="#2563EB" stroke="#FFFFFF" stroke-width="1.6"/>
                        <path d="M 94 53 Q 112 54 127 49" fill="none" stroke="#3B82F6" stroke-width="6.6" stroke-linecap="round"/>
                        <circle cx="127" cy="49" r="4.2" fill="#FFE0BD"/>
                        <circle cx="92" cy="54" r="6" fill="#60A5FA" stroke="#FFFFFF" stroke-width="1.5"/>
                        ${buildMiniPrinceHeadSVG(89, 30, 0.96)}
                    </g>
                    <!-- Chó con đứng cưỡi trước cổ xe cực ngầu -->
                    <g class="veh-cat">
                        <path d="M 148 79 C 138 75 139 65 146 62" fill="none" stroke="#F4B66E" stroke-width="5.2" stroke-linecap="round"/>
                        ${buildMiniPuppyHeadSVG(166, 56, 0.88)}
                        <path d="M 146 69 L 186 69 L 181 90 Q 166 94 151 90 Z" fill="#BFDBFE" stroke="#2563EB" stroke-width="2" stroke-linejoin="round"/>
                        <polygon points="166,73 168.5,78 174,78.5 170,82 171,87.5 166,84.8 161,87.5 162,82 158,78.5 163.5,78" fill="#FFD166" stroke="#FFFFFF" stroke-width="1"/>
                        <ellipse cx="157" cy="69" rx="4.2" ry="2.8" fill="#FAD29B" stroke="#C9823A" stroke-width="1.2"/>
                        <ellipse cx="176" cy="69" rx="4.2" ry="2.8" fill="#FAD29B" stroke="#C9823A" stroke-width="1.2"/>
                    </g>
                </g>
            </svg>
        `
    },

    carriage: {
        key: 'carriage',
        icon: '🐴',
        name: 'Xe ngựa',
        shortName: 'Xe ngựa',
        subtitle: 'Cổ tích hoàng gia',
        speechSelect: 'Lên xe ngựa hoàng gia thôi!',
        rideBubble: 'Lộc cộc! 👑',
        fallBubble: 'Ui da, rớt khỏi xe ngựa rồi! 🐴💦',
        trailIcons: ['✨', '👑', '🌟', '💙'],
        speed: 7.2,
        cardBg: '#FEF9E7',
        cardBorder: '#FBBF24',
        badgeColor: '#B45309',
        sceneWidthClass: 'veh-size-wide',
        sceneSvg: `
            <svg viewBox="0 0 250 136" class="w-full h-full drop-shadow-md overflow-visible">
                <ellipse class="veh-shadow" cx="76" cy="128" rx="58" ry="6" fill="#237A4B" opacity="0.26"/>
                <ellipse class="veh-shadow" cx="196" cy="128" rx="34" ry="5.5" fill="#237A4B" opacity="0.24"/>
                <g class="veh-body">
                    <path d="M 118 96 Q 150 96 177 83" fill="none" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
                    <path d="M 122 86 Q 150 86 177 77" fill="none" stroke="#FFD166" stroke-width="2.6" stroke-linecap="round"/>
                    <!-- Thân xe ngựa hoàng gia xanh dương – vàng -->
                    <ellipse cx="76" cy="69" rx="53" ry="40" fill="#3B82F6" stroke="#FFFFFF" stroke-width="2.8"/>
                    <ellipse cx="76" cy="69" rx="39" ry="39" fill="#60A5FA" stroke="#FFD166" stroke-width="1.8"/>
                    <g transform="translate(76, 24)">
                        <polygon points="-13,5 -15,-7 -5,-1 0,-12 5,-1 15,-7 13,5" fill="#FFD166" stroke="#D97706" stroke-width="1.6" stroke-linejoin="round"/>
                        <circle cx="0" cy="-3.5" r="2.2" fill="#2563EB"/>
                    </g>
                    <rect x="37" y="40" width="78" height="44" rx="20" fill="#FFFDF7" stroke="#FFD166" stroke-width="3"/>
                    <!-- Chó con ngồi trái -->
                    ${buildMiniPuppyHeadSVG(55, 62, 0.8)}
                    <ellipse cx="50" cy="79" rx="4.2" ry="3" fill="#FAD29B" stroke="#C9823A" stroke-width="1.1"/>
                    <!-- Hoàng tử ngồi phải -->
                    ${buildMiniPrinceHeadSVG(90, 58, 0.84)}
                    <path d="M 80 73 Q 90 71 100 73 L 103 83 L 77 83 Z" fill="#2563EB" stroke="#FFFFFF" stroke-width="1.3"/>
                    <!-- Rèm xanh hoàng gia hai góc cửa sổ -->
                    <path d="M 38 46 Q 48 44 50 56 Q 42 56 38 62 Z" fill="#2563EB" opacity="0.72"/>
                    <path d="M 114 46 Q 104 44 102 56 Q 110 56 114 62 Z" fill="#2563EB" opacity="0.72"/>
                    <path d="M 28 87 Q 76 96 124 87" fill="none" stroke="#FFD166" stroke-width="4" stroke-linecap="round"/>
                    <circle cx="76" cy="96" r="5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.4"/>
                    ${buildSpokedWheelSVG(46, 106, 21, '#F59E0B', '#FFFBEB', '#2563EB', '#93C5FD')}
                    ${buildSpokedWheelSVG(106, 110, 17, '#F59E0B', '#FFFBEB', '#2563EB', '#93C5FD')}
                </g>
                <!-- Bạch mã hoàng gia yên xanh vàng -->
                <g class="veh-horse" style="transform-origin: 196px 96px;">
                    <g class="veh-streamer" style="transform-origin: 169px 83px;">
                        <path d="M 169 83 C 154 78 150 94 159 101 C 164 96 168 92 170 86 Z" fill="#FDE68A" stroke="#FFFFFF" stroke-width="1.4"/>
                    </g>
                    <g class="veh-horse-leg-back" style="transform-origin: 179px 94px;">
                        <path d="M 176 92 L 169 121" stroke="#F8FAFC" stroke-width="7" stroke-linecap="round"/>
                        <path d="M 183 92 L 180 121" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
                        <ellipse cx="169" cy="122" rx="4.2" ry="2.6" fill="#FFD166"/>
                        <ellipse cx="180" cy="122" rx="4.2" ry="2.6" fill="#FFD166"/>
                    </g>
                    <g class="veh-horse-leg-front" style="transform-origin: 209px 94px;">
                        <path d="M 205 92 L 208 121" stroke="#F8FAFC" stroke-width="7" stroke-linecap="round"/>
                        <path d="M 212 92 L 220 119" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
                        <ellipse cx="208" cy="122" rx="4.2" ry="2.6" fill="#FFD166"/>
                        <ellipse cx="221" cy="120" rx="4.2" ry="2.6" fill="#FFD166"/>
                    </g>
                    <ellipse cx="195" cy="85" rx="26" ry="15" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.8"/>
                    <rect x="184" y="71" width="17" height="27" rx="7" fill="#2563EB" stroke="#FFD166" stroke-width="2"/>
                    <circle cx="192.5" cy="84" r="3.5" fill="#FFD166"/>
                    <path d="M 208 78 Q 214 57 224 55 Q 232 58 225 76 Z" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.6"/>
                    <path d="M 214 55 Q 204 59 207 69 Q 202 74 210 78" fill="#FDE68A" stroke="#F59E0B" stroke-width="1.2" stroke-linecap="round"/>
                    <ellipse cx="227" cy="59" rx="14.5" ry="10.5" transform="rotate(14 227 59)" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.6"/>
                    <polygon points="215,50 218,39 224,49" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1.4"/>
                    <polygon points="224,49 230,36 231,50" fill="#FFD166" stroke="#D97706" stroke-width="1.2"/>
                    <circle cx="226" cy="57" r="2.6" fill="#3B1F2B"/>
                    <circle cx="225.2" cy="56" r="0.9" fill="#FFFFFF"/>
                    <ellipse cx="229" cy="63" rx="3.4" ry="2" fill="#FF8DA1" opacity="0.72"/>
                    <path d="M 234 64 Q 238 66 240 63" fill="none" stroke="#C93B5B" stroke-width="1.5" stroke-linecap="round"/>
                </g>
            </svg>
        `
    },

    airplane: {
        key: 'airplane',
        icon: '✈️',
        name: 'Máy bay',
        shortName: 'Máy bay',
        subtitle: 'Bay vút lên bầu trời',
        speechSelect: 'Lái máy bay bay lên trời nào!',
        rideBubble: 'Bay lên nào! ✈️',
        fallBubble: 'Ối, nhảy dù rớt khỏi máy bay rồi! ✈️💦',
        trailIcons: ['☁️', '✨', '🌈', '⭐'],
        speed: 9.0,
        cardBg: '#EFF6FF',
        cardBorder: '#60A5FA',
        badgeColor: '#1D4ED8',
        sceneWidthClass: 'veh-size-wide',
        sceneSvg: `
            <svg viewBox="0 0 240 138" class="w-full h-full drop-shadow-md overflow-visible">
                <ellipse class="veh-shadow veh-air-shadow" cx="120" cy="130" rx="54" ry="5" fill="#237A4B" opacity="0.19"/>
                <g class="veh-fly-body">
                    <line x1="106" y1="88" x2="106" y2="99" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round"/>
                    <circle cx="106" cy="100" r="5.5" fill="#475569" stroke="#FFFFFF" stroke-width="1.5"/>
                    <line x1="168" y1="88" x2="168" y2="99" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round"/>
                    <circle cx="168" cy="100" r="5.5" fill="#475569" stroke="#FFFFFF" stroke-width="1.5"/>
                    <path d="M 28 74 L 18 34 Q 26 26 42 32 L 56 64 Z" fill="#2563EB" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/>
                    <polygon points="34,42 36.2,47 41.5,47.5 37.5,50.8 38.6,56 34,53.2 29.4,56 30.5,50.8 26.5,47.5 31.8,47" fill="#FFD166"/>
                    <ellipse cx="44" cy="72" rx="18" ry="6" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.8"/>
                    <ellipse cx="122" cy="57" rx="46" ry="15" fill="#1E3A8A" opacity="0.24"/>
                    <g class="veh-cat">
                        ${buildMiniPuppyHeadSVG(98, 42, 0.85, true)}
                    </g>
                    <g class="veh-princess">
                        ${buildMiniPrinceHeadSVG(142, 37, 0.9, true)}
                    </g>
                    <path d="M 157 55 Q 163 36 175 43 L 173 57 Z" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="2" opacity="0.86"/>
                    <!-- Thân máy bay xanh dương hoàng gia & cánh vàng rực -->
                    <path d="M 38 66 Q 58 54 114 54 L 176 54 Q 204 54 208 72 Q 204 92 170 92 L 72 90 Q 40 88 38 66 Z"
                        fill="#3B82F6" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round"/>
                    <path d="M 52 74 Q 124 72 198 73" fill="none" stroke="#FFFDF7" stroke-width="6.5" stroke-linecap="round"/>
                    <polygon points="88,65 90.4,70.2 96,70.7 91.8,74.2 93,79.6 88,76.8 83,79.6 84.2,74.2 80,70.7 85.6,70.2" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.1"/>
                    <path d="M 102 74 Q 134 69 166 76 Q 164 87 132 87 Q 104 86 102 74 Z" fill="#FBBF24" stroke="#FFFFFF" stroke-width="2.2"/>
                    <circle cx="146" cy="79" r="3.6" fill="#2563EB"/>
                    <ellipse cx="207" cy="72" rx="7" ry="11" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.8"/>
                    <g class="veh-propeller" style="transform-origin: 215px 72px;">
                        <ellipse cx="215" cy="52" rx="4.2" ry="18" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1.6"/>
                        <ellipse cx="215" cy="92" rx="4.2" ry="18" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1.6"/>
                        <circle cx="215" cy="72" r="4.5" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="1.4"/>
                    </g>
                </g>
            </svg>
        `
    },

    train: {
        key: 'train',
        icon: '🚂',
        name: 'Tàu hỏa',
        shortName: 'Tàu hỏa',
        subtitle: 'Tu tu xình xịch',
        speechSelect: 'Tàu hỏa xình xịch tiến tới lâu đài!',
        rideBubble: 'Tu tu xình xịch! 🚂',
        fallBubble: 'Ui da, rớt khỏi tàu hỏa rồi! 🚂💦',
        trailIcons: ['☁️', '💨', '✨', '🎵'],
        speed: 8.1,
        cardBg: '#F5F3FF',
        cardBorder: '#818CF8',
        badgeColor: '#4338CA',
        sceneWidthClass: 'veh-size-wide',
        sceneSvg: `
            <svg viewBox="0 0 250 136" class="w-full h-full drop-shadow-md overflow-visible">
                <ellipse class="veh-shadow" cx="125" cy="128" rx="108" ry="6" fill="#237A4B" opacity="0.27"/>
                <g class="veh-body">
                    <g class="veh-steam" style="transform-origin: 196px 32px;">
                        <circle cx="195" cy="24" r="7.5" fill="#FFFFFF" opacity="0.9"/>
                        <circle cx="184" cy="15" r="9.5" fill="#EFF6FF" opacity="0.85"/>
                        <circle cx="170" cy="10" r="7" fill="#FFFFFF" opacity="0.72"/>
                    </g>
                    <rect x="88" y="96" width="24" height="6" rx="3" fill="#FFD166" stroke="#D97706" stroke-width="1.4"/>

                    <!-- TOA SAU (Chó con ngồi vui vẻ) -->
                    <g class="veh-cat">
                        ${buildMiniPuppyHeadSVG(54, 49, 0.86)}
                        <ellipse cx="42" cy="64" rx="4.2" ry="2.8" fill="#FAD29B" stroke="#C9823A" stroke-width="1.1"/>
                        <ellipse cx="66" cy="64" rx="4.2" ry="2.8" fill="#FAD29B" stroke="#C9823A" stroke-width="1.1"/>
                    </g>
                    <rect x="16" y="64" width="76" height="44" rx="11" fill="#60A5FA" stroke="#FFFFFF" stroke-width="2.4"/>
                    <rect x="16" y="64" width="76" height="12" rx="6" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.8"/>
                    <polygon points="54,80 56.5,85.5 62.5,86 58,90 59.2,96 54,93 48.8,96 50,90 45.5,86 51.5,85.5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.2"/>

                    <!-- ĐẦU MÁY TÀU HỎA HOÀNG GIA (Hoàng Tử lái tàu) -->
                    <path d="M 189 58 L 186 35 L 206 35 L 203 58 Z" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                    <rect x="183" y="31" width="26" height="7" rx="3.5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.5"/>
                    <rect x="162" y="56" width="58" height="48" rx="14" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2.4"/>
                    <line x1="176" y1="57" x2="176" y2="103" stroke="#FFD166" stroke-width="3.6"/>
                    <line x1="204" y1="57" x2="204" y2="103" stroke="#FFD166" stroke-width="3.6"/>
                    <circle cx="221" cy="70" r="6.5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.8"/>
                    <polygon points="218,92 238,110 218,110" fill="#2563EB" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>

                    <rect x="106" y="34" width="60" height="74" rx="10" fill="#2563EB" stroke="#FFFFFF" stroke-width="2.4"/>
                    <path d="M 100 36 Q 136 22 172 36 Z" fill="#FFD166" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                    <rect x="113" y="42" width="46" height="36" rx="10" fill="#FFFDF7" stroke="#FFD166" stroke-width="2.4"/>
                    <g class="veh-princess">
                        ${buildMiniPrinceHeadSVG(136, 57, 0.8)}
                        <path d="M 126 70 Q 136 68 146 70 L 148 77 L 124 77 Z" fill="#3B82F6"/>
                    </g>
                    <rect x="104" y="100" width="118" height="10" rx="5" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.6"/>

                    ${buildSpokedWheelSVG(36, 111, 13, '#3B82F6', '#EFF6FF', '#FFD166', '#93C5FD')}
                    ${buildSpokedWheelSVG(74, 111, 13, '#3B82F6', '#EFF6FF', '#FFD166', '#93C5FD')}
                    ${buildSpokedWheelSVG(126, 110, 15, '#1D4ED8', '#EFF6FF', '#FFD166', '#93C5FD')}
                    ${buildSpokedWheelSVG(164, 110, 15, '#1D4ED8', '#EFF6FF', '#FFD166', '#93C5FD')}
                    ${buildSpokedWheelSVG(200, 112, 13, '#0284C7', '#E0F2FE', '#FFD166', '#93C5FD')}
                    <line x1="126" y1="110" x2="200" y2="112" stroke="#FFFDF2" stroke-width="3.2" stroke-linecap="round" opacity="0.9"/>
                </g>
            </svg>
        `
    }
};

function getVehicleConfig(vehicleKey = state.vehicleKey, charKey = state.characterKey) {
    const bank = charKey === 'prince_dog' ? PRINCE_DOG_VEHICLE_CONFIGS : VEHICLE_CONFIGS;
    return bank[vehicleKey] || bank.walk;
}

/* =========================================================================
 * 4B. 7 MÓN ĐỒ UỐNG DỄ THƯƠNG CHO CÔNG CHÚA & HOÀNG TỬ (XEN KẼ CÙNG CHỌN XE)
 * ========================================================================= */
const DRINK_ORDER = [
    'fresh_milk',
    'orange_juice',
    'strawberry_milk',
    'smoothie',
    'milk_tea',
    'apple_juice',
    'chocolate_milk'
];

const DRINK_CONFIGS = {
    fresh_milk: {
        key: 'fresh_milk',
        icon: '🥛',
        name: 'Sữa tươi',
        subtitle: 'Trắng thơm mát lành',
        speechSuffix: 'sữa tươi mát lành! Ngon quá đi!',
        drinkBubble: 'Sữa tươi ngon quá! 🥛✨',
        sparkleIcons: ['🥛', '✨', '⭐', '💧', '💖'],
        cardBg: '#F0F9FF',
        cardBorder: '#38BDF8',
        badgeColor: '#0369A1',
        cupSvg: `
            <svg viewBox="0 0 110 116" class="w-full h-full drop-shadow-sm overflow-visible">
                <!-- Bóng dưới ly -->
                <ellipse cx="56" cy="105" rx="28" ry="5.5" fill="#0284C7" opacity="0.16"/>
                <!-- Ống hút sọc xanh nghiêng nhẹ sang trái hướng về nhân vật -->
                <path d="M 46 38 L 36 14 L 22 10" fill="none" stroke="#38BDF8" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 44 33 L 39 21" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="3 5"/>
                <!-- Thân ly thủy tinh trong suốt -->
                <path d="M 30 34 L 36 96 Q 37 102 44 102 L 68 102 Q 75 102 76 96 L 82 34 Z" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="2.6" stroke-linejoin="round"/>
                <!-- Phần sữa tươi trắng béo mịn bên trong -->
                <path d="M 33 44 Q 44 40 56 44 Q 68 48 79 44 L 74.5 95 Q 73.8 99 68 99 L 44 99 Q 38.2 99 37.5 95 Z" fill="#FFFFFF"/>
                <!-- Miệng ly bầu dục -->
                <ellipse cx="56" cy="34" rx="26" ry="5.5" fill="#F0F9FF" stroke="#7DD3FC" stroke-width="2.4"/>
                <ellipse cx="56" cy="43.5" rx="23" ry="4" fill="#F8FAFC"/>
                <!-- Giọt sữa văng dễ thương -->
                <circle cx="84" cy="28" r="3.8" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="1.4"/>
                <circle cx="89" cy="38" r="2.4" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="1.2"/>
                <!-- Vệt bóng thủy tinh -->
                <path d="M 37 48 L 40 90" stroke="#BAE6FD" stroke-width="3.5" stroke-linecap="round" opacity="0.7"/>
                <!-- Khuôn mặt đáng yêu trên ly sữa -->
                <circle cx="48" cy="70" r="2.6" fill="#1E3A5F"/>
                <circle cx="64" cy="70" r="2.6" fill="#1E3A5F"/>
                <ellipse cx="43.5" cy="74.5" rx="3.4" ry="2" fill="#FDA4AF" opacity="0.75"/>
                <ellipse cx="68.5" cy="74.5" rx="3.4" ry="2" fill="#FDA4AF" opacity="0.75"/>
                <path d="M 52 74 Q 56 78.5 60 74" fill="none" stroke="#1E3A5F" stroke-width="2.1" stroke-linecap="round"/>
                <!-- Sao lấp lánh -->
                <text x="14" y="34" font-size="13">✨</text>
            </svg>
        `
    },

    orange_juice: {
        key: 'orange_juice',
        icon: '🍊',
        name: 'Nước cam',
        subtitle: 'Cam tươi ngọt dịu',
        speechSuffix: 'nước cam tươi ngọt dịu! Đã quá!',
        drinkBubble: 'Nước cam đã quá! 🍊✨',
        sparkleIcons: ['🍊', '✨', '☀️', '⭐', '💛'],
        cardBg: '#FFF7ED',
        cardBorder: '#FB923C',
        badgeColor: '#C2410C',
        cupSvg: `
            <svg viewBox="0 0 110 116" class="w-full h-full drop-shadow-sm overflow-visible">
                <ellipse cx="55" cy="105" rx="28" ry="5.5" fill="#EA580C" opacity="0.18"/>
                <!-- Lát cam tươi gác trên miệng ly -->
                <g transform="translate(79, 34) rotate(18)">
                    <circle cx="0" cy="0" r="14.5" fill="#F97316" stroke="#FFFFFF" stroke-width="2"/>
                    <circle cx="0" cy="0" r="11" fill="#FDBA74"/>
                    <circle cx="0" cy="0" r="9.2" fill="#FB923C"/>
                    <line x1="-9" y1="0" x2="9" y2="0" stroke="#FFF7ED" stroke-width="1.4"/>
                    <line x1="0" y1="-9" x2="0" y2="9" stroke="#FFF7ED" stroke-width="1.4"/>
                    <line x1="-6.4" y1="-6.4" x2="6.4" y2="6.4" stroke="#FFF7ED" stroke-width="1.2"/>
                    <line x1="6.4" y1="-6.4" x2="-6.4" y2="6.4" stroke="#FFF7ED" stroke-width="1.2"/>
                    <circle cx="0" cy="0" r="2" fill="#FFF7ED"/>
                </g>
                <!-- Lá xanh nhỏ trên lát cam -->
                <path d="M 80 19 Q 90 10 96 18 Q 88 25 80 19 Z" fill="#22C55E" stroke="#FFFFFF" stroke-width="1.4"/>
                <!-- Ống hút xanh tươi nghiêng sang trái -->
                <path d="M 47 38 L 37 14 L 22 10" fill="none" stroke="#22C55E" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 45 33 L 39 20" fill="none" stroke="#DCFCE7" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="3 5"/>
                <!-- Ly nước cam rực rỡ -->
                <path d="M 29 34 L 35 96 Q 36 102 43 102 L 67 102 Q 74 102 75 96 L 81 34 Z" fill="#FFF7ED" stroke="#FDBA74" stroke-width="2.6" stroke-linejoin="round"/>
                <path d="M 32 43 L 36.5 95 Q 37.3 99 43 99 L 67 99 Q 72.7 99 73.5 95 L 78 43 Z" fill="#FB923C"/>
                <path d="M 34 68 L 36.5 95 Q 37.3 99 43 99 L 67 99 Q 72.7 99 73.5 95 L 76 68 Z" fill="#F97316"/>
                <ellipse cx="55" cy="43" rx="23" ry="4.5" fill="#FDBA74"/>
                <ellipse cx="55" cy="34" rx="26" ry="5.5" fill="none" stroke="#FDBA74" stroke-width="2.4"/>
                <!-- Viên đá & bóng sáng -->
                <rect x="40" y="48" width="11" height="10" rx="3" fill="#FFF7ED" opacity="0.55" transform="rotate(-10 45 53)"/>
                <rect x="57" y="47" width="10" height="9" rx="3" fill="#FFF7ED" opacity="0.48" transform="rotate(12 62 51)"/>
                <path d="M 36 50 L 39 88" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.55"/>
                <!-- Mặt cười tươi -->
                <circle cx="47" cy="73" r="2.6" fill="#7C2D12"/>
                <circle cx="63" cy="73" r="2.6" fill="#7C2D12"/>
                <ellipse cx="42.5" cy="77.5" rx="3.4" ry="2" fill="#FEF08A" opacity="0.8"/>
                <ellipse cx="67.5" cy="77.5" rx="3.4" ry="2" fill="#FEF08A" opacity="0.8"/>
                <path d="M 51 77 Q 55 81.5 59 77" fill="none" stroke="#7C2D12" stroke-width="2.2" stroke-linecap="round"/>
                <text x="14" y="34" font-size="13">✨</text>
            </svg>
        `
    },

    strawberry_milk: {
        key: 'strawberry_milk',
        icon: '🍓',
        name: 'Sữa dâu',
        subtitle: 'Hồng xinh ngọt ngào',
        speechSuffix: 'sữa dâu ngọt ngào! Thơm quá!',
        drinkBubble: 'Sữa dâu thơm quá! 🍓💗',
        sparkleIcons: ['🍓', '💖', '✨', '🌸', '⭐'],
        cardBg: '#FFF1F5',
        cardBorder: '#FF5C8A',
        badgeColor: '#BE123C',
        cupSvg: `
            <svg viewBox="0 0 110 116" class="w-full h-full drop-shadow-sm overflow-visible">
                <ellipse cx="56" cy="105" rx="28" ry="5.5" fill="#E11D48" opacity="0.16"/>
                <!-- Ống hút sọc hồng-trắng nghiêng sang trái -->
                <path d="M 46 36 L 36 14 L 21 10" fill="none" stroke="#FF5C8A" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 44 31 L 38 19" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="3 5"/>
                <!-- Thân ly sữa dâu hồng pastel -->
                <path d="M 30 38 L 36 96 Q 37 102 44 102 L 68 102 Q 75 102 76 96 L 82 38 Z" fill="#FFE4EC" stroke="#FF85A8" stroke-width="2.6" stroke-linejoin="round"/>
                <path d="M 33 45 L 37.5 95 Q 38.2 99 44 99 L 68 99 Q 73.8 99 74.5 95 L 79 45 Z" fill="#FF9EBB"/>
                <path d="M 35 72 L 37.5 95 Q 38.2 99 44 99 L 68 99 Q 73.8 99 74.5 95 L 77 72 Z" fill="#FF759F"/>
                <!-- Lớp kem bông trắng trên đỉnh -->
                <path d="M 31 41 Q 36 28 48 31 Q 56 22 65 31 Q 76 28 81 41 Q 68 47 56 44 Q 44 47 31 41 Z" fill="#FFFDF9" stroke="#FFC2D4" stroke-width="2"/>
                <!-- Quả dâu tây đỏ mọng trên lớp kem -->
                <g transform="translate(65, 25) rotate(14)">
                    <path d="M 0 -7 C 8 -7 10 3 0 11 C -10 3 -8 -7 0 -7 Z" fill="#F43F5E" stroke="#FFFFFF" stroke-width="1.5"/>
                    <path d="M -5 -6 Q 0 -10 5 -6 Q 0 -3 -5 -6 Z" fill="#22C55E"/>
                    <circle cx="-2.5" cy="0" r="0.9" fill="#FFF3B0"/>
                    <circle cx="2.5" cy="1" r="0.9" fill="#FFF3B0"/>
                    <circle cx="0" cy="5" r="0.9" fill="#FFF3B0"/>
                </g>
                <!-- Vệt sáng & trái tim nhỏ -->
                <path d="M 38 52 L 41 88" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.6"/>
                <!-- Mặt cười kawaii -->
                <circle cx="48" cy="72" r="2.6" fill="#6D1333"/>
                <circle cx="64" cy="72" r="2.6" fill="#6D1333"/>
                <ellipse cx="43.5" cy="76.5" rx="3.5" ry="2" fill="#FFF0F5" opacity="0.8"/>
                <ellipse cx="68.5" cy="76.5" rx="3.5" ry="2" fill="#FFF0F5" opacity="0.8"/>
                <path d="M 52 76 Q 56 80.5 60 76" fill="none" stroke="#6D1333" stroke-width="2.1" stroke-linecap="round"/>
                <text x="13" y="36" font-size="13">💗</text>
            </svg>
        `
    },

    smoothie: {
        key: 'smoothie',
        icon: '🥤',
        name: 'Sinh tố',
        subtitle: 'Trái cây mát lạnh',
        speechSuffix: 'sinh tố trái cây mát lạnh! Tuyệt vời!',
        drinkBubble: 'Sinh tố mát quá! 🥤🌈',
        sparkleIcons: ['🥤', '🌈', '✨', '🍓', '⭐'],
        cardBg: '#FAF5FF',
        cardBorder: '#C084FC',
        badgeColor: '#7E22CE',
        cupSvg: `
            <svg viewBox="0 0 110 116" class="w-full h-full drop-shadow-sm overflow-visible">
                <ellipse cx="56" cy="105" rx="28" ry="5.5" fill="#9333EA" opacity="0.16"/>
                <!-- Ống hút vàng tươi nghiêng sang trái -->
                <path d="M 50 32 L 40 12 L 24 9" fill="none" stroke="#F59E0B" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 48 27 L 42 16" fill="none" stroke="#FEF3C7" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="3 5"/>
                <!-- Nắp vòm trong suốt -->
                <path d="M 29 44 A 27 23 0 0 1 83 44 Z" fill="#F3E8FF" fill-opacity="0.72" stroke="#C084FC" stroke-width="2.4"/>
                <!-- Kem xoáy màu kem mềm bên trong nắp vòm -->
                <path d="M 39 42 Q 46 28 56 27 Q 67 28 73 42 Z" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.6"/>
                <!-- Cốc sinh tố 3 tầng màu cầu vồng trái cây (tím việt quất - hồng dâu - vàng xoài) -->
                <path d="M 31 44 L 37 96 Q 38 102 45 102 L 67 102 Q 74 102 75 96 L 81 44 Z" fill="#E9D5FF" stroke="#A855F7" stroke-width="2.6" stroke-linejoin="round"/>
                <path d="M 33 46 L 79 46 L 77.2 63 Q 66 67 56 63 Q 46 59 34.8 63 Z" fill="#C084FC"/>
                <path d="M 34.8 63 Q 46 59 56 63 Q 66 67 77.2 63 L 75.5 81 Q 65 85 56 81 Q 46 77 36.5 81 Z" fill="#FB7185"/>
                <path d="M 36.5 81 Q 46 77 56 81 Q 65 85 75.5 81 L 74 95 Q 73.2 99 67 99 L 45 99 Q 38.8 99 38 95 Z" fill="#FBBF24"/>
                <!-- Viền nắp cốc -->
                <rect x="26" y="40" width="60" height="7" rx="3.5" fill="#FFFFFF" stroke="#A855F7" stroke-width="2.2"/>
                <!-- Hạt trái cây nhỏ & ánh sáng -->
                <path d="M 38 51 L 41 90" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.52"/>
                <!-- Mặt cười kawaii -->
                <circle cx="48" cy="73" r="2.6" fill="#4C1D95"/>
                <circle cx="64" cy="73" r="2.6" fill="#4C1D95"/>
                <ellipse cx="43.5" cy="77" rx="3.3" ry="2" fill="#FFFFFF" opacity="0.65"/>
                <ellipse cx="68.5" cy="77" rx="3.3" ry="2" fill="#FFFFFF" opacity="0.65"/>
                <path d="M 52 77 Q 56 81.5 60 77" fill="none" stroke="#4C1D95" stroke-width="2.1" stroke-linecap="round"/>
                <text x="80" y="29" font-size="13">🌈</text>
            </svg>
        `
    },

    milk_tea: {
        key: 'milk_tea',
        icon: '🧋',
        name: 'Trà sữa',
        subtitle: 'Trân châu dẻo ngon',
        speechSuffix: 'trà sữa trân châu dẻo ngon! Thích quá!',
        drinkBubble: 'Trà sữa mê ly! 🧋💛',
        sparkleIcons: ['🧋', '✨', '💛', '⭐', '💖'],
        cardBg: '#FEFCE8',
        cardBorder: '#F59E0B',
        badgeColor: '#B45309',
        cupSvg: `
            <svg viewBox="0 0 110 116" class="w-full h-full drop-shadow-sm overflow-visible">
                <ellipse cx="56" cy="105" rx="28" ry="5.5" fill="#B45309" opacity="0.18"/>
                <!-- Ống hút to đặc trưng trà sữa nghiêng sang trái -->
                <path d="M 50 32 L 40 12 L 26 9" fill="none" stroke="#F43F5E" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 48 26 L 42 15" fill="none" stroke="#FFE4E6" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
                <!-- Nắp vòm trong suốt -->
                <path d="M 29 43 A 27 22 0 0 1 83 43 Z" fill="#FFFBEB" fill-opacity="0.72" stroke="#F59E0B" stroke-width="2.4"/>
                <!-- Thân ly trà sữa kem caramel -->
                <path d="M 31 43 L 37 96 Q 38 102 45 102 L 67 102 Q 74 102 75 96 L 81 43 Z" fill="#FDE68A" stroke="#D97706" stroke-width="2.6" stroke-linejoin="round"/>
                <path d="M 33 47 L 79 47 L 74 95 Q 73.2 99 67 99 L 45 99 Q 38.8 99 38 95 Z" fill="#E8B87D"/>
                <path d="M 33 47 L 79 47 L 78 58 Q 67 62 56 58 Q 45 54 34 58 Z" fill="#FFFBEB" opacity="0.72"/>
                <!-- Viền nắp -->
                <rect x="26" y="39" width="60" height="7" rx="3.5" fill="#FFFFFF" stroke="#D97706" stroke-width="2.2"/>
                <!-- Hạt trân châu tròn bóng ở đáy ly -->
                <g fill="#3B1D0E">
                    <circle cx="44" cy="92" r="4.4"/>
                    <circle cx="53.5" cy="94" r="4.4"/>
                    <circle cx="63" cy="93.5" r="4.4"/>
                    <circle cx="69" cy="87.5" r="4.2"/>
                    <circle cx="48.5" cy="85.5" r="4.2"/>
                    <circle cx="58.5" cy="86.5" r="4.2"/>
                </g>
                <g fill="#FFFFFF" opacity="0.65">
                    <circle cx="42.8" cy="90.6" r="1.2"/>
                    <circle cx="52.3" cy="92.6" r="1.2"/>
                    <circle cx="61.8" cy="92.1" r="1.2"/>
                    <circle cx="67.8" cy="86.1" r="1.1"/>
                    <circle cx="47.3" cy="84.1" r="1.1"/>
                    <circle cx="57.3" cy="85.1" r="1.1"/>
                </g>
                <!-- Ánh sáng & mặt cười -->
                <path d="M 38 51 L 41 82" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
                <circle cx="48" cy="69" r="2.6" fill="#451A03"/>
                <circle cx="64" cy="69" r="2.6" fill="#451A03"/>
                <ellipse cx="43.5" cy="73.5" rx="3.4" ry="2" fill="#FDA4AF" opacity="0.75"/>
                <ellipse cx="68.5" cy="73.5" rx="3.4" ry="2" fill="#FDA4AF" opacity="0.75"/>
                <path d="M 52 73 Q 56 77.5 60 73" fill="none" stroke="#451A03" stroke-width="2.1" stroke-linecap="round"/>
                <text x="80" y="29" font-size="13">✨</text>
            </svg>
        `
    },

    apple_juice: {
        key: 'apple_juice',
        icon: '🍎',
        name: 'Nước ép táo',
        subtitle: 'Táo thơm giòn ngọt',
        speechSuffix: 'nước ép táo thơm ngọt! Sảng khoái quá!',
        drinkBubble: 'Nước táo ngọt quá! 🍎✨',
        sparkleIcons: ['🍎', '✨', '🍏', '⭐', '💖'],
        cardBg: '#F0FDF4',
        cardBorder: '#4ADE80',
        badgeColor: '#15803D',
        cupSvg: `
            <svg viewBox="0 0 110 116" class="w-full h-full drop-shadow-sm overflow-visible">
                <ellipse cx="55" cy="105" rx="28" ry="5.5" fill="#15803D" opacity="0.16"/>
                <!-- Lát táo đỏ tươi gác trên miệng ly -->
                <g transform="translate(80, 34) rotate(20)">
                    <path d="M -2 -14 C 12 -14 16 14 -2 14 C 5 6 5 -6 -2 -14 Z" fill="#EF4444" stroke="#FFFFFF" stroke-width="1.8"/>
                    <path d="M -3 -11 C 7 -10 9 10 -3 11 C 2 5 2 -5 -3 -11 Z" fill="#FEF9C3"/>
                </g>
                <!-- Lá táo xanh mướt -->
                <path d="M 78 19 Q 88 10 95 17 Q 87 25 78 19 Z" fill="#22C55E" stroke="#FFFFFF" stroke-width="1.5"/>
                <!-- Ống hút đỏ trắng nghiêng sang trái -->
                <path d="M 47 38 L 37 14 L 22 10" fill="none" stroke="#EF4444" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 45 33 L 39 20" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 5"/>
                <!-- Ly nước ép táo vàng mật ong trong veo -->
                <path d="M 29 34 L 35 96 Q 36 102 43 102 L 67 102 Q 74 102 75 96 L 81 34 Z" fill="#FEFCE8" stroke="#86EFAC" stroke-width="2.6" stroke-linejoin="round"/>
                <path d="M 32 43 L 36.5 95 Q 37.3 99 43 99 L 67 99 Q 72.7 99 73.5 95 L 78 43 Z" fill="#FACC15"/>
                <path d="M 34 68 L 36.5 95 Q 37.3 99 43 99 L 67 99 Q 72.7 99 73.5 95 L 76 68 Z" fill="#EAB308"/>
                <ellipse cx="55" cy="43" rx="23" ry="4.5" fill="#FEF08A"/>
                <ellipse cx="55" cy="34" rx="26" ry="5.5" fill="none" stroke="#86EFAC" stroke-width="2.4"/>
                <!-- Bọt khí nhỏ long lanh -->
                <circle cx="44" cy="54" r="2.6" fill="#FFFFFF" opacity="0.65"/>
                <circle cx="66" cy="52" r="2.2" fill="#FFFFFF" opacity="0.6"/>
                <circle cx="61" cy="60" r="1.8" fill="#FFFFFF" opacity="0.55"/>
                <path d="M 36 50 L 39 88" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.58"/>
                <!-- Mặt cười kawaii -->
                <circle cx="47" cy="73" r="2.6" fill="#713F12"/>
                <circle cx="63" cy="73" r="2.6" fill="#713F12"/>
                <ellipse cx="42.5" cy="77.5" rx="3.4" ry="2" fill="#FB7185" opacity="0.72"/>
                <ellipse cx="67.5" cy="77.5" rx="3.4" ry="2" fill="#FB7185" opacity="0.72"/>
                <path d="M 51 77 Q 55 81.5 59 77" fill="none" stroke="#713F12" stroke-width="2.2" stroke-linecap="round"/>
                <text x="14" y="34" font-size="13">✨</text>
            </svg>
        `
    },

    chocolate_milk: {
        key: 'chocolate_milk',
        icon: '🍫',
        name: 'Sữa sô-cô-la',
        subtitle: 'Sô-cô-la béo thơm',
        speechSuffix: 'sữa sô cô la béo thơm! Tuyệt cú mèo!',
        drinkBubble: 'Sô-cô-la thơm quá! 🍫💖',
        sparkleIcons: ['🍫', '✨', '⭐', '🤎', '💖'],
        cardBg: '#FDF6EE',
        cardBorder: '#B47B48',
        badgeColor: '#7C3F19',
        cupSvg: `
            <svg viewBox="0 0 110 116" class="w-full h-full drop-shadow-sm overflow-visible">
                <ellipse cx="56" cy="105" rx="28" ry="5.5" fill="#78350F" opacity="0.2"/>
                <!-- Ống hút sọc nâu-kem nghiêng sang trái -->
                <path d="M 46 36 L 36 14 L 21 10" fill="none" stroke="#92400E" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 44 31 L 38 19" fill="none" stroke="#FEF3C7" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="3 5"/>
                <!-- Thân ly sữa sô-cô-la đậm đà -->
                <path d="M 30 38 L 36 96 Q 37 102 44 102 L 68 102 Q 75 102 76 96 L 82 38 Z" fill="#FDE8D3" stroke="#B47B48" stroke-width="2.6" stroke-linejoin="round"/>
                <path d="M 33 45 L 37.5 95 Q 38.2 99 44 99 L 68 99 Q 73.8 99 74.5 95 L 79 45 Z" fill="#9A5B32"/>
                <path d="M 35 72 L 37.5 95 Q 38.2 99 44 99 L 68 99 Q 73.8 99 74.5 95 L 77 72 Z" fill="#7C3F19"/>
                <!-- Lớp kem trắng mịn & sốt sô-cô-la chảy nhẹ -->
                <path d="M 31 41 Q 36 28 48 31 Q 56 22 65 31 Q 76 28 81 41 Q 68 47 56 44 Q 44 47 31 41 Z" fill="#FFFDF7" stroke="#E7C9A9" stroke-width="2"/>
                <path d="M 39 39 Q 46 31 55 36 Q 63 30 71 39" fill="none" stroke="#5C2D12" stroke-width="2.4" stroke-linecap="round"/>
                <!-- Thanh sô-cô-la mini cắm trên kem -->
                <g transform="translate(69, 25) rotate(18)">
                    <rect x="-7" y="-8" width="14" height="16" rx="2.5" fill="#5C2D12" stroke="#FFFFFF" stroke-width="1.5"/>
                    <line x1="0" y1="-7" x2="0" y2="7" stroke="#9A5B32" stroke-width="1.2"/>
                    <line x1="-6" y1="0" x2="6" y2="0" stroke="#9A5B32" stroke-width="1.2"/>
                </g>
                <!-- Vệt sáng trên ly -->
                <path d="M 38 52 L 41 88" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.38"/>
                <!-- Mặt cười ấm áp -->
                <circle cx="48" cy="72" r="2.6" fill="#FFFDF7"/>
                <circle cx="64" cy="72" r="2.6" fill="#FFFDF7"/>
                <ellipse cx="43.5" cy="76.5" rx="3.4" ry="2" fill="#FDA4AF" opacity="0.72"/>
                <ellipse cx="68.5" cy="76.5" rx="3.4" ry="2" fill="#FDA4AF" opacity="0.72"/>
                <path d="M 52 76 Q 56 80.5 60 76" fill="none" stroke="#FFFDF7" stroke-width="2.2" stroke-linecap="round"/>
                <text x="13" y="36" font-size="13">✨</text>
            </svg>
        `
    }
};

function getDrinkConfig(drinkKey = state.lastDrinkKey) {
    return DRINK_CONFIGS[drinkKey] || DRINK_CONFIGS.fresh_milk;
}

/* =========================================================================
 * 4D. HỆ THỐNG THỬ THÁCH PHIÊU LƯU BẤT NGỜ: 5 VẬT CẢN HOẠT ẢNH & PHÙ THỦY CỔ TÍCH
 * ========================================================================= */
const SPECIAL_HAZARD_ORDER = [
    'broken_bridge',
    'whirlwind',
    'giant_boulder',
    'ice_wall',
    'candy_web'
];

const SPECIAL_HAZARDS = {
    broken_bridge: {
        key: 'broken_bridge',
        icon: '🌊',
        name: 'Cầu Gỗ Gãy Qua Suối',
        shortTag: '🌊 Cầu Gỗ Gãy',
        moodClass: 'scenery-hazard-stream',
        badgeBg: '#E0F2FE',
        badgeBorder: '#38BDF8',
        badgeColor: '#0369A1',
        alertText: '🌊 Bất ngờ! Cầu gỗ qua suối bị gãy rồi!',
        heroBubble: 'Ối! Cầu gỗ gãy rồi! 🌊',
        petBubble: 'Sóng vỗ kìa! 💦',
        introSpeech: 'Ối! Phía trước có dòng suối và cây cầu gỗ bị gãy! Bé giải bài tập để ghép lại cầu cầu vồng nhé!',
        wrongBubble: 'Sóng bắn ướt quá! Cố lên! 💦',
        clearBanner: '🌈 Tuyệt vời! Cây cầu cầu vồng đã nối liền dòng suối (+1 ⭐ Thưởng Vượt Cản)!',
        clearSpeech: 'Tuyệt quá! Cây cầu cầu vồng hiện ra rồi!',
        clearBurstIcons: ['🌈', '💧', '✨', '⭐', '💖'],
        svg: `
            <svg viewBox="0 0 160 96" class="w-full h-full drop-shadow overflow-visible hazard-svg-bridge">
                <!-- Dòng suối cổ tích xanh trong uốn lượn cắt ngang đường -->
                <ellipse cx="80" cy="84" rx="70" ry="12" fill="#38BDF8" stroke="#E0F2FE" stroke-width="2.5"/>
                <path class="hazard-water-wave" d="M 24 84 Q 42 78 60 84 Q 78 90 96 84 Q 114 78 134 84"
                    fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
                <path class="hazard-water-wave-2" d="M 38 89 Q 58 84 78 89 Q 98 93 120 88"
                    fill="none" stroke="#BAE6FD" stroke-width="2.2" stroke-linecap="round"/>
                <!-- Trụ cầu gỗ trái bị gãy nghiêng -->
                <g class="hazard-plank-left">
                    <rect x="16" y="48" width="12" height="34" rx="4" fill="#B45309" stroke="#FFFBEB" stroke-width="2"/>
                    <path d="M 14 58 L 62 66 L 58 76 L 14 68 Z" fill="#D97706" stroke="#FFFBEB" stroke-width="2" stroke-linejoin="round"/>
                    <line x1="28" y1="60" x2="26" y2="70" stroke="#92400E" stroke-width="2"/>
                    <line x1="44" y1="63" x2="42" y2="73" stroke="#92400E" stroke-width="2"/>
                </g>
                <!-- Trụ cầu gỗ phải bị gãy nghiêng -->
                <g class="hazard-plank-right">
                    <rect x="132" y="48" width="12" height="34" rx="4" fill="#B45309" stroke="#FFFBEB" stroke-width="2"/>
                    <path d="M 98 66 L 146 58 L 146 68 L 102 76 Z" fill="#D97706" stroke="#FFFBEB" stroke-width="2" stroke-linejoin="round"/>
                    <line x1="116" y1="63" x2="118" y2="73" stroke="#92400E" stroke-width="2"/>
                    <line x1="132" y1="60" x2="134" y2="70" stroke="#92400E" stroke-width="2"/>
                </g>
                <!-- Giọt nước nhảy nhót vui mắt ở khoảng trống giữa cầu -->
                <circle class="hazard-splash-dot" cx="72" cy="64" r="4.5" fill="#7DD3FC" stroke="#FFFFFF" stroke-width="1.5"/>
                <circle class="hazard-splash-dot-2" cx="88" cy="59" r="3.5" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="1.4"/>
                <!-- Chú cá nhỏ xinh nhảy qua suối -->
                <g class="hazard-fish-hop">
                    <ellipse cx="80" cy="72" rx="9" ry="5.5" fill="#FB923C" stroke="#FFFFFF" stroke-width="1.5"/>
                    <polygon points="88,72 95,67 95,77" fill="#F97316" stroke="#FFFFFF" stroke-width="1.2"/>
                    <circle cx="76" cy="71" r="1.4" fill="#1E293B"/>
                </g>
            </svg>
        `,
        resolvedSvg: `
            <svg viewBox="0 0 160 96" class="w-full h-full drop-shadow overflow-visible hazard-bridge-healed">
                <ellipse cx="80" cy="84" rx="70" ry="11" fill="#38BDF8" stroke="#E0F2FE" stroke-width="2"/>
                <!-- Cầu vồng phép thuật nối liền hai bờ lấp lánh -->
                <path d="M 16 74 Q 80 30 144 74" fill="none" stroke="#FF5C8A" stroke-width="10" stroke-linecap="round"/>
                <path d="M 20 75 Q 80 36 140 75" fill="none" stroke="#FFD166" stroke-width="8" stroke-linecap="round"/>
                <path d="M 24 76 Q 80 42 136 76" fill="none" stroke="#4ADE80" stroke-width="6.5" stroke-linecap="round"/>
                <path d="M 28 77 Q 80 48 132 77" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
                <text x="71" y="42" font-size="18">✨</text>
            </svg>
        `
    },

    whirlwind: {
        key: 'whirlwind',
        icon: '🌪️',
        name: 'Cơn Lốc Lá Xoáy',
        shortTag: '🌪️ Lốc Lá Xoáy',
        moodClass: 'scenery-hazard-wind',
        badgeBg: '#ECFDF5',
        badgeBorder: '#34D399',
        badgeColor: '#047857',
        alertText: '🌪️ Úi chà! Cơn lốc lá xoáy đang chắn đường!',
        heroBubble: 'Gió xoáy mạnh quá! 🌪️',
        petBubble: 'Ù ù~ Bay lông rồi! 🍃',
        introSpeech: 'Úi chà! Một cơn lốc lá xoáy cổ tích đang chặn đường! Bé giải đúng bài tập để biến lốc xoáy thành mưa hoa nhé!',
        wrongBubble: 'Ù ù! Gió thổi mạnh hơn kìa! 🍃',
        clearBanner: '🌸 Tuyệt quá! Cơn lốc lá xoáy đã hóa thành mưa hoa rực rỡ (+1 ⭐ Thưởng Vượt Cản)!',
        clearSpeech: 'Hoan hô! Cơn lốc đã biến thành mưa hoa thơm ngát!',
        clearBurstIcons: ['🌸', '🍃', '🌼', '✨', '⭐'],
        svg: `
            <svg viewBox="0 0 154 96" class="w-full h-full drop-shadow overflow-visible hazard-svg-wind">
                <ellipse cx="77" cy="88" rx="34" ry="7" fill="#059669" opacity="0.22"/>
                <!-- Thân lốc xoáy pastel xanh bạc hà xoáy tròn -->
                <g class="hazard-vortex-body">
                    <path d="M 30 22 Q 77 10 124 22 Q 112 33 77 32 Q 42 33 30 22 Z" fill="#A7F3D0" stroke="#FFFFFF" stroke-width="2.2"/>
                    <path d="M 40 37 Q 77 28 114 37 Q 104 47 77 46 Q 50 47 40 37 Z" fill="#6EE7B7" stroke="#FFFFFF" stroke-width="2.2"/>
                    <path d="M 50 52 Q 77 44 104 52 Q 96 62 77 61 Q 58 62 50 52 Z" fill="#34D399" stroke="#FFFFFF" stroke-width="2.2"/>
                    <path d="M 60 67 Q 77 61 94 67 Q 88 76 77 75 Q 66 76 60 67 Z" fill="#10B981" stroke="#FFFFFF" stroke-width="2"/>
                    <path d="M 70 80 Q 77 76 84 80 Q 81 87 77 87 Q 73 87 70 80 Z" fill="#059669" stroke="#FFFFFF" stroke-width="1.6"/>
                    <!-- Mặt gió nhỏ tinh nghịch dễ thương -->
                    <circle cx="67" cy="39" r="3.2" fill="#064E3B"/>
                    <circle cx="66" cy="38" r="1.1" fill="#FFFFFF"/>
                    <circle cx="87" cy="39" r="3.2" fill="#064E3B"/>
                    <circle cx="86" cy="38" r="1.1" fill="#FFFFFF"/>
                    <ellipse cx="60" cy="43" rx="3.8" ry="2.1" fill="#FF8DA1" opacity="0.72"/>
                    <ellipse cx="94" cy="43" rx="3.8" ry="2.1" fill="#FF8DA1" opacity="0.72"/>
                    <circle cx="77" cy="45" r="3.2" fill="#065F46"/>
                </g>
                <!-- Cánh hoa & lá xoay quanh lốc -->
                <g class="hazard-orbit-leaf-1">
                    <ellipse cx="26" cy="42" rx="7.5" ry="4" transform="rotate(-24 26 42)" fill="#4ADE80" stroke="#FFFFFF" stroke-width="1.4"/>
                    <circle cx="128" cy="34" r="5" fill="#FF85A8" stroke="#FFFFFF" stroke-width="1.4"/>
                </g>
                <g class="hazard-orbit-leaf-2">
                    <ellipse cx="124" cy="60" rx="7" ry="3.6" transform="rotate(28 124 60)" fill="#FFD166" stroke="#FFFFFF" stroke-width="1.4"/>
                    <circle cx="34" cy="64" r="4.5" fill="#FDE047" stroke="#FFFFFF" stroke-width="1.3"/>
                </g>
            </svg>
        `
    },

    giant_boulder: {
        key: 'giant_boulder',
        icon: '🪨',
        name: 'Bác Đá Ngủ Khò',
        shortTag: '🪨 Bác Đá Ngủ Khò',
        moodClass: 'scenery-hazard-rock',
        badgeBg: '#FEF3C7',
        badgeBorder: '#F59E0B',
        badgeColor: '#B45309',
        alertText: '🪨 Ôi! Bác Đá khổng lồ đang ngủ chặn ngang đường!',
        heroBubble: 'Bác Đá to quá! 🪨',
        petBubble: 'Khò khò... Dậy thôi! 💤',
        introSpeech: 'Ôi! Bác Đá khổng lồ đang ngủ khò chắn ngang đường rồi! Bé giải bài tập để đánh thức Bác Đá nhường đường nhé!',
        wrongBubble: 'Khò khò... Bác Đá chưa dậy đâu! 💤',
        clearBanner: '😊 Bác Đá thức dậy mỉm cười lăn sang một bên nhường đường rồi (+1 ⭐ Thưởng Vượt Cản)!',
        clearSpeech: 'Bác Đá dậy rồi, vui vẻ nhường đường cho bé đi tiếp!',
        clearBurstIcons: ['🌼', '✨', '⭐', '💛', '🌟'],
        svg: `
            <svg viewBox="0 0 156 96" class="w-full h-full drop-shadow overflow-visible hazard-svg-boulder">
                <ellipse cx="78" cy="89" rx="56" ry="7.5" fill="#64748B" opacity="0.28"/>
                <g class="hazard-boulder-body">
                    <!-- Thân đá tròn bầu bĩnh màu xám pastel cổ tích -->
                    <path d="M 22 86 C 14 54 30 22 76 18 C 122 18 142 48 134 86 Q 78 92 22 86 Z"
                        fill="#94A3B8" stroke="#FFFFFF" stroke-width="3"/>
                    <path d="M 32 76 C 28 48 44 28 76 26 C 110 26 124 46 120 76"
                        fill="#CBD5E1" opacity="0.45"/>
                    <!-- Chỏm rêu xanh & bông hoa cúc xinh trên đầu -->
                    <ellipse cx="54" cy="22" rx="18" ry="8" fill="#4ADE80" stroke="#FFFFFF" stroke-width="1.8"/>
                    <circle cx="52" cy="15" r="5.5" fill="#FFFFFF"/>
                    <circle cx="52" cy="15" r="2.6" fill="#FFD166"/>
                    <!-- Mắt nhắm ngủ khò & má hồng -->
                    <path d="M 48 54 Q 56 62 64 54" fill="none" stroke="#334155" stroke-width="3.2" stroke-linecap="round"/>
                    <path d="M 90 54 Q 98 62 106 54" fill="none" stroke="#334155" stroke-width="3.2" stroke-linecap="round"/>
                    <ellipse cx="44" cy="63" rx="6" ry="3.2" fill="#FDA4AF" opacity="0.65"/>
                    <ellipse cx="110" cy="63" rx="6" ry="3.2" fill="#FDA4AF" opacity="0.65"/>
                    <!-- Miệng ngáy tròn & bong bóng ngủ -->
                    <circle cx="77" cy="68" r="5.5" fill="#475569"/>
                    <circle class="hazard-snore-bubble" cx="86" cy="64" r="6.5" fill="#E0F2FE" stroke="#FFFFFF" stroke-width="1.6" opacity="0.88"/>
                </g>
                <text class="hazard-zzz-1" x="112" y="28" fill="#475569" font-size="14" font-weight="900">Z</text>
                <text class="hazard-zzz-2" x="125" y="18" fill="#64748B" font-size="11" font-weight="900">z</text>
            </svg>
        `
    },

    ice_wall: {
        key: 'ice_wall',
        icon: '🧊',
        name: 'Tường Băng Pha Lê',
        shortTag: '🧊 Tường Băng Pha Lê',
        moodClass: 'scenery-hazard-ice',
        badgeBg: '#EFF6FF',
        badgeBorder: '#60A5FA',
        badgeColor: '#1D4ED8',
        alertText: '🧊 Brr~ Tường băng pha lê mọc lên chặn lối rồi!',
        heroBubble: 'Tường băng lạnh quá! ❄️',
        petBubble: 'Brr~ Lạnh run! 🧊',
        introSpeech: 'Brr, lạnh quá! Một tường băng pha lê lấp lánh vừa chặn lối đi! Bé làm đúng bài tập để sưởi ấm làm tan băng nhé!',
        wrongBubble: 'Brr~ Tường băng vẫn cứng lắm! ❄️',
        clearBanner: '☀️ Ánh nắng phép thuật đã làm tan tường băng thành giọt cầu vồng (+1 ⭐ Thưởng Vượt Cản)!',
        clearSpeech: 'Tuyệt vời! Tường băng đã tan biến lấp lánh!',
        clearBurstIcons: ['❄️', '☀️', '✨', '💎', '⭐'],
        svg: `
            <svg viewBox="0 0 156 96" class="w-full h-full drop-shadow overflow-visible hazard-svg-ice">
                <ellipse cx="78" cy="89" rx="58" ry="7" fill="#0284C7" opacity="0.22"/>
                <!-- Các tinh thể băng pha lê cao thấp lấp lánh -->
                <g class="hazard-ice-crystals">
                    <polygon points="24,88 18,46 44,24 64,44 58,88" fill="#7DD3FC" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round"/>
                    <polygon points="50,88 64,12 94,16 108,46 98,88" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2.8" stroke-linejoin="round"/>
                    <polygon points="94,88 102,34 128,26 140,56 132,88" fill="#60A5FA" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round"/>
                    <!-- Vệt phản chiếu sáng bóng -->
                    <polygon points="62,84 72,22 84,24 78,84" fill="#E0F2FE" opacity="0.65"/>
                    <polygon points="30,84 36,36 44,44 40,84" fill="#BAE6FD" opacity="0.6"/>
                    <!-- Khuôn mặt pha lê đáng yêu -->
                    <circle cx="71" cy="54" r="3" fill="#0C4A6E"/>
                    <circle cx="87" cy="54" r="3" fill="#0C4A6E"/>
                    <circle cx="70" cy="53" r="1" fill="#FFFFFF"/>
                    <circle cx="86" cy="53" r="1" fill="#FFFFFF"/>
                    <path d="M 75 61 Q 79 64 83 61" fill="none" stroke="#0C4A6E" stroke-width="2.2" stroke-linecap="round"/>
                </g>
                <!-- Bông tuyết nhỏ xoay nhẹ -->
                <text class="hazard-snow-1" x="18" y="24" font-size="14">❄️</text>
                <text class="hazard-snow-2" x="128" y="22" font-size="13">✨</text>
            </svg>
        `
    },

    candy_web: {
        key: 'candy_web',
        icon: '🕸️',
        name: 'Mạng Nhện Kẹo Bông',
        shortTag: '🕸️ Mạng Nhện Kẹo Bông',
        moodClass: 'scenery-hazard-web',
        badgeBg: '#FAF5FF',
        badgeBorder: '#C084FC',
        badgeColor: '#7E22CE',
        alertText: '🕸️ Hihi! Mạng nhện kẹo bông dính chăng ngang đường!',
        heroBubble: 'Mạng kẹo bông dính quá! 🕸️',
        petBubble: 'Úi! Dính kẹo rồi! 🍬',
        introSpeech: 'Ối! Một mạng nhện kẹo bông hồng tím đang chăng ngang đường! Bé giải bài tập để biến mạng nhện thành mây kẹo ngọt nhé!',
        wrongBubble: 'Dính quá! Bé thử lại nào! 🍬',
        clearBanner: '🍭 Bùm! Mạng nhện kẹo bông nổ thành mây kẹo ngọt thơm lừng (+1 ⭐ Thưởng Vượt Cản)!',
        clearSpeech: 'Giỏi quá! Mạng nhện kẹo bông tan biến thành kẹo ngọt rồi!',
        clearBurstIcons: ['🍭', '🍬', '💜', '✨', '⭐'],
        svg: `
            <svg viewBox="0 0 156 96" class="w-full h-full drop-shadow overflow-visible hazard-svg-web">
                <!-- Hai cột kẹo gậy chống mạng nhện -->
                <rect x="18" y="16" width="11" height="72" rx="5.5" fill="#F472B6" stroke="#FFFFFF" stroke-width="2"/>
                <rect x="127" y="16" width="11" height="72" rx="5.5" fill="#F472B6" stroke="#FFFFFF" stroke-width="2"/>
                <circle cx="23.5" cy="14" r="7" fill="#FDE047" stroke="#FFFFFF" stroke-width="1.8"/>
                <circle cx="132.5" cy="14" r="7" fill="#FDE047" stroke="#FFFFFF" stroke-width="1.8"/>
                <!-- Sợi tơ kẹo bông pastel hồng-tím mềm mại -->
                <g class="hazard-web-net" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round">
                    <path d="M 28 24 Q 78 36 128 24" stroke="#F5D0FE" stroke-width="3.2"/>
                    <path d="M 28 46 Q 78 58 128 46" stroke="#FBCFE8" stroke-width="3.2"/>
                    <path d="M 28 68 Q 78 80 128 68" stroke="#E9D5FF" stroke-width="3.2"/>
                    <line x1="28" y1="24" x2="128" y2="72" stroke="#FFFFFF" opacity="0.8"/>
                    <line x1="128" y1="24" x2="28" y2="72" stroke="#FFFFFF" opacity="0.8"/>
                    <line x1="78" y1="20" x2="78" y2="82" stroke="#FFFFFF" opacity="0.85"/>
                </g>
                <!-- Chú nhện tím bé xíu mắt to cười hihi đang đu dây -->
                <g class="hazard-spider-bob">
                    <line x1="78" y1="22" x2="78" y2="45" stroke="#FFFFFF" stroke-width="2"/>
                    <path d="M 62 54 Q 52 50 48 56 M 62 58 Q 52 60 49 66 M 94 54 Q 104 50 108 56 M 94 58 Q 104 60 107 66"
                        stroke="#7E22CE" stroke-width="2.4" fill="none" stroke-linecap="round"/>
                    <circle cx="78" cy="56" r="14" fill="#A855F7" stroke="#FFFFFF" stroke-width="2.2"/>
                    <circle cx="73" cy="54" r="3.4" fill="#FFFFFF"/>
                    <circle cx="73.5" cy="54" r="1.8" fill="#1E1B4B"/>
                    <circle cx="83" cy="54" r="3.4" fill="#FFFFFF"/>
                    <circle cx="82.5" cy="54" r="1.8" fill="#1E1B4B"/>
                    <ellipse cx="68.5" cy="58.5" rx="2.6" ry="1.5" fill="#F9A8D4"/>
                    <ellipse cx="87.5" cy="58.5" rx="2.6" ry="1.5" fill="#F9A8D4"/>
                    <path d="M 74 60 Q 78 64 82 60" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
                </g>
            </svg>
        `
    }
};

function getSpecialHazardConfig(hazardKey) {
    return SPECIAL_HAZARDS[hazardKey] || SPECIAL_HAZARDS.broken_bridge;
}

const WITCH_SPELL_ORDER = ['bubble_pet', 'shuffle_cards', 'sparkle_fog'];

const WITCH_SPELLS = {
    bubble_pet: {
        key: 'bubble_pet',
        icon: '🫧',
        name: 'Bùa Bong Bóng Kẹo',
        badgeText: '🫧 Bùa Bong Bóng',
        witchBubbleIntro: 'Hihi! Nhốt bạn nhỏ vào bong bóng nhé! 🫧',
        alertText: '🧙‍♀️ Bất ngờ! Phù Thủy tung Bùa Bong Bóng (Phá 2 khiên phép)!',
        introSpeech: 'Ối! Cô Phù Thủy tinh nghịch xuất hiện và thả bong bóng phép thuật rồi! Bé giải 2 bài tập để phá 2 khiên phép đuổi Phù Thủy nhé!',
        phase2Banner: '💥 Vỡ khiên 1/2 rồi! Giải thêm 1 câu và viết số để phá bong bóng đuổi Phù Thủy nhé!'
    },
    shuffle_cards: {
        key: 'shuffle_cards',
        icon: '🪄',
        name: 'Bùa Đảo Thẻ Số',
        badgeText: '🪄 Đảo thẻ số!',
        witchBubbleIntro: 'Hô biến! Đảo lộn các thẻ số nào~ 🪄',
        alertText: '🧙‍♀️ Phù Thủy tung Bùa Đảo Thẻ Số! Bé nhìn kĩ số nhé!',
        introSpeech: 'Hihi! Cô Phù Thủy tinh nghịch vừa đảo lộn thứ tự các thẻ số rồi! Bé nhìn thật kĩ chữ số và phá 2 khiên phép nhé!',
        phase2Banner: '💥 Vỡ khiên 1/2 rồi! Thẻ số vẫn đang bị phép thuật đảo — bé nhìn kĩ thêm 1 câu nữa nhé!'
    },
    sparkle_fog: {
        key: 'sparkle_fog',
        icon: '🔮',
        name: 'Bùa Mây Tím Lấp Lánh',
        badgeText: '🔮 Mây Tím Phép Thuật',
        witchBubbleIntro: 'Hihi! Phá 2 khiên phép mới đi qua được! 🔮',
        alertText: '🧙‍♀️ Bất ngờ! Cô Phù Thủy Kẹo Tím chặn đường rồi!',
        introSpeech: 'Úi chà! Cô Phù Thủy Kẹo Tím bay xuống chặn đường rồi! Bé giải 2 bài tập để phá 2 khiên phép cho Phù Thủy bay đi nhé!',
        phase2Banner: '💥 Vỡ khiên 1/2 rồi! Còn đúng 1 khiên phép nữa thôi — cố lên bé ơi!'
    }
};

function getWitchSpellConfig(spellKey) {
    return WITCH_SPELLS[spellKey] || WITCH_SPELLS.sparkle_fog;
}

const WITCH_QUOTES = {
    shield1Hit: [
        'Ái chà! Vỡ 1 khiên rồi! 😮✨',
        'Ui da! Bé giỏi quá vậy! 😮🪄',
        'Ối! Còn 1 khiên nữa thôi! 💫'
    ],
    wrongZap: [
        'Hihi! Chưa phá được phép đâu~ 🪄',
        'Úm ba la! Thử lại nhé bé ơi~ ✨',
        'Hihi! Nhìn thật kĩ nào~ 🔮'
    ],
    defeated: [
        'Hihi! Bé giỏi quá, cô bay đây~ ✨',
        'Tuyệt quá! Cô thua bé rồi~ 🌟'
    ]
};

// Nhân vật Cô Phù Thủy Cổ Tích dễ thương cưỡi chổi bay hướng về bên trái (đối diện Công Chúa / Hoàng Tử)
function buildSceneWitchSVG() {
    return `
        <svg viewBox="0 0 144 134" class="w-full h-auto drop-shadow-md overflow-visible">
            <defs>
                <linearGradient id="witchDressGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#A855F7"/>
                    <stop offset="55%" stop-color="#7E22CE"/>
                    <stop offset="100%" stop-color="#581C87"/>
                </linearGradient>
                <linearGradient id="witchHatGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#9333EA"/>
                    <stop offset="100%" stop-color="#4C1D95"/>
                </linearGradient>
                <linearGradient id="broomWoodGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#F59E0B"/>
                    <stop offset="100%" stop-color="#B45309"/>
                </linearGradient>
            </defs>

            <!-- Bóng tím dịu nhẹ dưới mặt đất -->
            <ellipse class="witch-shadow" cx="72" cy="126" rx="28" ry="5.5" fill="#581C87" opacity="0.22"/>

            <g class="witch-float-group">
                <!-- Đuôi chổi phép thuật màu vàng mật ong & dây ruy-băng tím -->
                <g class="witch-broom">
                    <path d="M 16 93 Q 66 86 112 96" fill="none" stroke="url(#broomWoodGrad)" stroke-width="6.5" stroke-linecap="round"/>
                    <path d="M 102 94 L 132 82 C 138 89 138 103 130 110 L 102 99 Z"
                        fill="#FDE047" stroke="#D97706" stroke-width="2" stroke-linejoin="round"/>
                    <path d="M 110 92 L 132 88 M 110 96 L 134 97 M 109 100 L 130 105"
                        stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round"/>
                    <rect x="99" y="89" width="7" height="14" rx="3" transform="rotate(-12 102 96)" fill="#EC4899" stroke="#FFFFFF" stroke-width="1.3"/>
                    <!-- Hạt sao đuôi chổi -->
                    <circle class="witch-trail-star" cx="136" cy="84" r="3" fill="#FDE047"/>
                    <circle class="witch-trail-star" cx="140" cy="100" r="2.2" fill="#E879F9"/>
                </g>

                <!-- Áo choàng tím sao vàng bay phấp phới phía sau -->
                <g class="witch-cape">
                    <path d="M 76 56 C 102 58 118 70 116 88 C 102 94 86 90 74 82 Z"
                        fill="#C084FC" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
                    <circle cx="98" cy="72" r="2.2" fill="#FEF08A"/>
                    <circle cx="106" cy="80" r="1.8" fill="#FEF08A"/>
                </g>

                <!-- Thân váy phù thủy bồng bềnh & đôi giày tím xinh -->
                <g class="witch-body">
                    <!-- Đôi giày nhỏ xinh gác trên chổi -->
                    <ellipse cx="64" cy="94" rx="7" ry="4.5" fill="#4C1D95" stroke="#FFFFFF" stroke-width="1.5"/>
                    <ellipse cx="77" cy="96" rx="7" ry="4.5" fill="#581C87" stroke="#FFFFFF" stroke-width="1.5"/>
                    <!-- Váy phù thủy tím viền vàng ngôi sao -->
                    <path d="M 56 64 Q 44 82 44 92 Q 70 98 94 90 Q 88 78 78 64 Z"
                        fill="url(#witchDressGrad)" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                    <path d="M 55 68 Q 68 72 80 68" fill="none" stroke="#FFD166" stroke-width="4" stroke-linecap="round"/>
                    <polygon points="68,75 69.8,79 74,79.4 70.8,82 71.8,86 68,83.8 64.2,86 65.2,82 62,79.4 66.2,79" fill="#FEF08A"/>
                </g>

                <!-- Tay cầm đũa phép ngôi sao vẫy về phía trước (bên trái) -->
                <g class="witch-wand-arm">
                    <path d="M 56 68 Q 42 70 34 62" fill="none" stroke="#FFE4C4" stroke-width="6.5" stroke-linecap="round"/>
                    <circle cx="56" cy="68" r="6" fill="#A855F7" stroke="#FFFFFF" stroke-width="1.4"/>
                    <circle cx="33" cy="61" r="4.2" fill="#FFE4C4"/>
                    <!-- Đũa phép sao vàng phát sáng -->
                    <line x1="33" y1="62" x2="14" y2="44" stroke="#92400E" stroke-width="3.6" stroke-linecap="round"/>
                    <g class="witch-wand-star" transform="translate(13, 42)">
                        <circle cx="0" cy="0" r="11" fill="#FDE047" opacity="0.35"/>
                        <polygon points="0,-10 2.8,-3 10,-2.4 4.4,2.2 6.2,9.4 0,5.4 -6.2,9.4 -4.4,2.2 -10,-2.4 -2.8,-3"
                            fill="#FFD166" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/>
                    </g>
                </g>

                <!-- Đầu & Khuôn mặt chibi dễ thương (mái tóc tím hồng xoăn nhẹ) -->
                <g class="witch-head">
                    <!-- Tóc sau mềm mại -->
                    <path d="M 52 34 C 42 46 46 66 58 68 C 72 72 90 64 90 48 C 90 36 80 28 68 28 Z"
                        fill="#F472B6" stroke="#BE185D" stroke-width="1.5"/>
                    <!-- Khuôn mặt tròn bầu bĩnh -->
                    <circle cx="66" cy="48" r="17.5" fill="#FFE8D6" stroke="#F5C6A5" stroke-width="1.5"/>
                    <!-- Tóc mái đáng yêu -->
                    <path d="M 49 44 Q 55 32 69 32 Q 81 33 84 44 Q 76 38 68 41 Q 59 37 49 44 Z"
                        fill="#F472B6" stroke="#BE185D" stroke-width="1.2"/>
                    <!-- Má ửng hồng -->
                    <ellipse cx="55" cy="53" rx="4" ry="2.2" fill="#FF85A8" opacity="0.7"/>
                    <ellipse cx="74" cy="53" rx="4" ry="2.2" fill="#FF85A8" opacity="0.7"/>

                    <!-- Đôi mắt bình thường tinh nghịch long lanh -->
                    <g class="witch-eyes-normal">
                        <circle cx="59" cy="48" r="3.4" fill="#3B0764"/>
                        <circle cx="58" cy="46.8" r="1.2" fill="#FFFFFF"/>
                        <circle cx="71" cy="48" r="3.4" fill="#3B0764"/>
                        <circle cx="70" cy="46.8" r="1.2" fill="#FFFFFF"/>
                        <path d="M 55 43 Q 59 41 62 43.5" fill="none" stroke="#7E22CE" stroke-width="1.6" stroke-linecap="round"/>
                        <path d="M 68 43.5 Q 71 41 75 43" fill="none" stroke="#7E22CE" stroke-width="1.6" stroke-linecap="round"/>
                    </g>

                    <!-- Đôi mắt ngạc nhiên tròn xoe khi vỡ khiên 1 -->
                    <g class="witch-eyes-surprised">
                        <circle cx="59" cy="48" r="4.2" fill="#FFFFFF" stroke="#3B0764" stroke-width="1.6"/>
                        <circle cx="59" cy="48" r="1.8" fill="#3B0764"/>
                        <circle cx="71" cy="48" r="4.2" fill="#FFFFFF" stroke="#3B0764" stroke-width="1.6"/>
                        <circle cx="71" cy="48" r="1.8" fill="#3B0764"/>
                    </g>

                    <!-- Đôi mắt cười híp vui vẻ khi bay đi -->
                    <g class="witch-eyes-happy">
                        <path d="M 55 49 Q 59 44 63 49" fill="none" stroke="#3B0764" stroke-width="2.4" stroke-linecap="round"/>
                        <path d="M 67 49 Q 71 44 75 49" fill="none" stroke="#3B0764" stroke-width="2.4" stroke-linecap="round"/>
                    </g>

                    <!-- Miệng cười tinh nghịch / há hốc dễ thương -->
                    <path class="witch-mouth-giggle" d="M 61 55 Q 65 60 69 55" fill="none" stroke="#9D174D" stroke-width="2.2" stroke-linecap="round"/>
                    <circle class="witch-mouth-oops" cx="65" cy="57" r="3.2" fill="#F43F5E" stroke="#9D174D" stroke-width="1.2"/>

                    <!-- Chiếc mũ Phù Thủy chóp cong ngôi sao vàng cổ tích -->
                    <g class="witch-hat">
                        <ellipse cx="68" cy="33" rx="28" ry="6.5" transform="rotate(-7 68 33)" fill="#6B21A8" stroke="#FFFFFF" stroke-width="2"/>
                        <path d="M 50 32 C 54 14 68 4 86 6 C 78 13 80 22 86 30 Z"
                            fill="url(#witchHatGrad)" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
                        <path d="M 51 31 Q 68 27 84 29" fill="none" stroke="#FFD166" stroke-width="4" stroke-linecap="round"/>
                        <rect x="64" y="25" width="7.5" height="6.5" rx="1.8" fill="#FEF08A" stroke="#D97706" stroke-width="1.3"/>
                        <!-- Ngôi sao nhỏ đung đưa ở chóp mũ -->
                        <circle cx="87" cy="7" r="3.2" fill="#FDE047" stroke="#FFFFFF" stroke-width="1.2"/>
                    </g>
                </g>
            </g>
        </svg>
    `;
}

// Trả về bài tập đang hoạt động của chặng hiện tại (hỗ trợ Phù Thủy 2 lớp khiên: Đợt 1 & Đợt 2)
function getActiveStageExerciseTask(task = state.queue[0]) {
    if (!task) return null;
    if (task.encounterType === 'witch' && (task.witchShieldsLeft || 0) > 1) {
        return {
            num: task.witchPhase1Num != null ? task.witchPhase1Num : task.num,
            subject: task.subject || 'math',
            isRetry: task.isRetry,
            obsIdx: task.obsIdx,
            themeIdx: task.witchPhase1ThemeIdx != null ? task.witchPhase1ThemeIdx : task.themeIdx,
            modeKey: task.witchPhase1ModeKey || task.modeKey || 'classic',
            stageId: task.stageId || null,
            sourceStageId: task.witchPhase1SourceStageId !== undefined ? task.witchPhase1SourceStageId : (task.sourceStageId || null),
            vnScope: task.vnScope || null,
            vnCustomSymbols: Array.isArray(task.vnCustomSymbols) ? task.vnCustomSymbols : null,
            vnPayload: task.witchPhase1VnPayload !== undefined ? task.witchPhase1VnPayload : null,
            variantSeed: task.witchPhase1Seed != null ? task.witchPhase1Seed : (task.variantSeed || 0) + 17,
            encounterType: 'witch',
            witchSpellKey: task.witchSpellKey,
            witchShieldsLeft: task.witchShieldsLeft,
            witchMaxShields: task.witchMaxShields || 2,
            isWitchPhase1: true
        };
    }
    return task;
}
