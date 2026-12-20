/* =========================================================================
 * LỘ TRÌNH TIẾNG VIỆT TRỌN BỘ 124 TRANG SÁCH (4 HỌC PHẦN • 15 CHẶNG + 4 KIỂM TRA + GÓC TRUYỆN)
 * - Đồng bộ chuẩn với docs/KIEN_TRUC_TIENG_VIET.md và docs/VN_PHAN1_TR3_19.md..PHAN5
 * - Bộ sinh câu hỏi cho cả 🏰 Về Lâu Đài (Lộ trình & Tự do) và ⚔️ Đối Kháng (Deterministic)
 * ========================================================================= */
const VN_ROADMAP_UNITS = [
    {
        unit: 1,
        icon: '🌱',
        shortLabel: 'Học phần 1',
        title: 'Học phần 1: Chặng 1–5',
        subtitle: '12 Nguyên âm, 5 Dấu thanh & 15 Phụ âm đơn + Luật c/k (tr. 3–19 & Đọc 101–108, 112)',
        requiredParts: ['p1']
    },
    {
        unit: 2,
        icon: '🌿',
        shortLabel: 'Học phần 2',
        title: 'Học phần 2: Chặng 6–8',
        subtitle: '11 Phụ âm ghép & Luật Chính tả vàng g/gh, ng/ngh, qu (tr. 20–30 & Đọc 108–114)',
        requiredParts: ['p2']
    },
    {
        unit: 3,
        icon: '🌈',
        shortLabel: 'Học phần 3',
        title: 'Học phần 3: Chặng 9–13',
        subtitle: 'Vần 2 chữ (Mở & Đóng), Luật 2 dấu vần tắc & 4 Truyện ngắn (tr. 31, 33–73, 115–123)',
        requiredParts: ['p3', 'p4']
    },
    {
        unit: 4,
        icon: '👑',
        shortLabel: 'Học phần 4',
        title: 'Học phần 4: Chặng 14–15',
        subtitle: 'Vần phức 3–4 chữ cái (iê/ươ/uô, âm đệm) & Cổng Tốt Nghiệp Lớp 1 (tr. 32, 74–99)',
        requiredParts: ['p5']
    }
];

const VN_FREE_SCOPES = [
    { key: 'vowels_tones', icon: '🔤', label: 'Nguyên âm & Dấu', sub: 'tr. 3–4', requiredPart: 'p1' },
    { key: 'single_cons', icon: '🌱', label: 'Phụ âm đơn', sub: 'tr. 5–19', requiredPart: 'p1' },
    { key: 'digraphs', icon: '🌿', label: 'Phụ âm ghép', sub: 'tr. 20–30', requiredPart: 'p2' },
    { key: 'open_rimes', icon: '🌈', label: 'Vần mở 2 chữ', sub: 'tr. 33–45', requiredPart: 'p3' },
    { key: 'closed_rimes', icon: '🎵', label: 'Vần đóng 2 chữ', sub: 'tr. 46–73', requiredPart: 'p4' },
    { key: 'complex_rimes', icon: '👑', label: 'Vần phức 3–4 chữ', sub: 'tr. 74–99', requiredPart: 'p5' },
    { key: 'all_available', icon: '📚', label: 'Tất cả đã mở', sub: 'Tổng hợp', requiredPart: null },
    { key: 'custom', icon: '🎯', label: 'Tự chọn chữ', sub: 'Chọn riêng chữ cái', requiredPart: null }
];

const VN_CUSTOM_PICK_SYMBOLS = [
    // 12 Nguyên âm
    'a', 'ă', 'â', 'e', 'ê', 'i', 'o', 'ô', 'ơ', 'u', 'ư', 'y',
    // 16 Phụ âm đơn (kèm p)
    'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'x',
    // 11 Phụ âm ghép (Học phần 2 — tr. 20–30)
    'ch', 'gh', 'gi', 'kh', 'ng', 'ngh', 'nh', 'ph', 'qu', 'th', 'tr'
];

const VN_ROADMAP_STAGES = [
    /* =================== HỌC PHẦN 1: CHẶNG 1 → 5 + KIỂM TRA 1 =================== */
    {
        id: 'vn_u1_s1',
        subject: 'vn',
        unit: 1,
        stageNumber: 1,
        isAssessment: false,
        icon: '🔤',
        title: 'Chặng 1: 12 Nguyên âm & 5 Dấu thanh (Mẹo khuôn mặt)',
        shortTitle: 'Chặng 1 • Nguyên âm & Dấu thanh',
        lessonsLabel: 'Phần I • Nền tảng',
        bookPages: 'tr. 3–4',
        skillTag: '12 nguyên âm • 5 dấu thanh',
        description: 'Làm quen 12 nguyên âm (a/ă/â, o/ô/ơ, e/ê, u/ư, i/y), khuôn mặt mẹo nhớ 5 dấu thanh tr.4 và đội mũ dấu lên 10 nguyên âm!',
        defaultQuestionCount: 8,
        modes: ['vn_listen_letter', 'vn_tone_match'],
        reviewModes: [],
        duelModes: ['vn_listen_letter', 'vn_tone_match'],
        rewardBadge: '🔤 Người Bạn Của Nguyên Âm & Dấu Thanh'
    },
    {
        id: 'vn_u1_s2',
        subject: 'vn',
        unit: 1,
        stageNumber: 2,
        isAssessment: false,
        icon: '🌱',
        title: 'Chặng 2: Phụ âm b, c, d, đ & Đọc câu đầu tiên',
        shortTitle: 'Chặng 2 • Phụ âm b, c, d, đ',
        lessonsLabel: 'Phần I + Luyện đọc',
        bookPages: 'tr. 5–8 & 101–102',
        skillTag: 'b, c, d, đ • Đọc câu đầu tiên',
        description: 'Ghép tiếng & đánh vần cụm b, c, d, đ (bò bê, cá cờ, ô dù, đu đủ, bí đỏ) và đọc ngay những câu đầu tiên như "Bà bế bé Bi"!',
        defaultQuestionCount: 8,
        modes: ['vn_listen_letter', 'vn_tone_match', 'vn_blend_syllable', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word'],
        reviewModes: ['vn_listen_letter', 'vn_tone_match'],
        reviewSourceStages: ['vn_u1_s1'],
        duelModes: ['vn_listen_letter', 'vn_tone_match', 'vn_blend_syllable', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '🌱 Hiệp Sĩ Đánh Vần Đầu Tiên'
    },
    {
        id: 'vn_u1_s3',
        subject: 'vn',
        unit: 1,
        stageNumber: 3,
        isAssessment: false,
        icon: '🌻',
        title: 'Chặng 3: Phụ âm g, h, k, l & Luật chính tả c / k',
        shortTitle: 'Chặng 3 • g, h, k, l & Luật c/k',
        lessonsLabel: 'Phần I + Luyện đọc',
        bookPages: 'tr. 9–12 & 103–104',
        skillTag: 'g, h, k, l • Phá bùa c / k',
        description: 'Chinh phục cụm g, h, k, l (gà gô, hổ dữ, ê ke, kệ gỗ, lá cờ) và phá bùa Luật chính tả vàng c / k!',
        defaultQuestionCount: 8,
        modes: ['vn_blend_syllable', 'vn_spelling_rule', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word'],
        reviewModes: ['vn_blend_syllable', 'vn_word_to_pic'],
        reviewSourceStages: ['vn_u1_s2'],
        duelModes: ['vn_spelling_rule', 'vn_tone_match', 'vn_blend_syllable', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '🛡️ Thủ Lĩnh Luật C – K'
    },
    {
        id: 'vn_u1_s4',
        subject: 'vn',
        unit: 1,
        stageNumber: 4,
        isAssessment: false,
        icon: '🌼',
        title: 'Chặng 4: Phụ âm m, n, r, s & Câu 2 mệnh đề',
        shortTitle: 'Chặng 4 • Phụ âm m, n, r, s',
        lessonsLabel: 'Phần I + Luyện đọc',
        bookPages: 'tr. 13–16 & 105–106',
        skillTag: 'm, n, r, s • Từ ghép gia đình',
        description: 'Làm quen cụm m, n, r, s (bố mẹ, nơ đỏ, ca nô, rổ rá, su su), phân biệt m/n và đọc câu hai vế gần gũi!',
        defaultQuestionCount: 8,
        modes: ['vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word'],
        reviewModes: ['vn_spelling_rule', 'vn_word_to_pic'],
        reviewSourceStages: ['vn_u1_s3'],
        duelModes: ['vn_listen_letter', 'vn_tone_match', 'vn_blend_syllable', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '🌼 Thám Hiểm Gia Đình & Thiên Nhiên'
    },
    {
        id: 'vn_u1_s5',
        subject: 'vn',
        unit: 1,
        stageNumber: 5,
        isAssessment: false,
        icon: '🌸',
        title: 'Chặng 5: Hoàn tất Phụ âm đơn t, v, x (+ Làm quen p)',
        shortTitle: 'Chặng 5 • Phụ âm t, v, x, p',
        lessonsLabel: 'Phần I + Luyện đọc',
        bookPages: 'tr. 17–19 & 107–108, 112',
        skillTag: 't, v, x, p • Đọc to cùng bố mẹ',
        description: 'Hoàn thành cụm t, v, x (sư tử, vỏ sò, tò vò, xe bò, lì xì) cùng từ quen thuộc với p (pa tê, pin) và tập đọc to cùng bố mẹ!',
        defaultQuestionCount: 10,
        modes: ['vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word', 'vn_read_aloud'],
        reviewModes: ['vn_spelling_rule', 'vn_blend_syllable', 'vn_word_to_pic'],
        reviewRatio: 0.25,
        reviewSourceStages: ['vn_u1_s2', 'vn_u1_s3', 'vn_u1_s4'],
        duelModes: ['vn_listen_letter', 'vn_tone_match', 'vn_blend_syllable', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '🌸 Quán Quân 16 Phụ Âm Đơn'
    },
    {
        id: 'vn_u1_assess',
        subject: 'vn',
        unit: 1,
        stageNumber: 6,
        isAssessment: true,
        icon: '🏆',
        title: 'Cổng Kiểm Tra Học phần 1 (tr. 3–19 & Đọc 101–108)',
        shortTitle: '🏆 Kiểm tra Học phần 1 (6 chuẩn)',
        lessonsLabel: 'Tổng hợp Học phần 1',
        bookPages: 'tr. 3–19, 101–108',
        skillTag: '6 chuẩn đầu ra + Vòng Ôn cam',
        description: 'Kiểm tra 6 chuẩn nền tảng Học phần 1 (Nguyên âm & Dấu, b/c/d/đ, Luật c/k, g/h/l/m/n/r/s, t/v/x/p & Đọc to) — tự gom phần yếu vào vòng Ôn cam!',
        defaultQuestionCount: 10,
        practiceLessonLabel: 'Ôn Học phần 1',
        modes: ['vn_listen_letter', 'vn_tone_match', 'vn_blend_syllable', 'vn_spelling_rule', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word', 'vn_read_aloud'],
        reviewModes: [],
        duelModes: ['vn_listen_letter', 'vn_tone_match', 'vn_blend_syllable', 'vn_spelling_rule', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '🏆 Quán Quân Nền Tảng Tiếng Việt — Học phần 1!',
        assessmentCategories: [
            { key: 'vn1_vowels_tones', label: '1. Nhận biết 12 Nguyên âm & 5 Dấu thanh (tr. 3–4)' },
            { key: 'vn1_blend_bcd', label: '2. Ghép & đánh vần cụm b, c, d, đ (tr. 5–8)' },
            { key: 'vn1_rule_ck', label: '3. Vận dụng đúng Luật chính tả c / k (tr. 6, 11)' },
            { key: 'vn1_blend_ghlm', label: '4. Ghép & đọc từ cụm g, h, l, m, n, r, s (tr. 9–16)' },
            { key: 'vn1_blend_tvx', label: '5. Đọc từ & xếp câu cụm t, v, x, p (tr. 17–19, 112)' },
            { key: 'vn1_oral_read', label: '6. Đọc thành tiếng câu ngắn cùng Bố Mẹ (tr. 101–108)' }
        ]
    },

    /* =================== HỌC PHẦN 2: CHẶNG 6 → 8 + KIỂM TRA 2 =================== */
    {
        id: 'vn_u2_s6',
        subject: 'vn',
        unit: 2,
        stageNumber: 6,
        isAssessment: false,
        icon: '🐾',
        title: 'Chặng 6: 5 Phụ âm ghép phổ biến ch, nh, kh, th, tr',
        shortTitle: 'Chặng 6 • ch, nh, kh, th, tr',
        lessonsLabel: 'Phần I + Luyện đọc',
        bookPages: 'tr. 20, 25, 26, 29, 30 & 108, 111, 114',
        skillTag: '5 chữ ghép đầu tiên • Câu dài',
        description: 'Làm quen 5 phụ âm ghép thân thiện nhất: ch, nh, kh, th, tr (chó xù, nho đỏ, chú khỉ, chú thỏ, lá tre) và đọc câu dài 2–3 vế!',
        defaultQuestionCount: 8,
        modes: ['vn_listen_letter', 'vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word'],
        reviewModes: ['vn_spelling_rule', 'vn_word_to_pic'],
        reviewRatio: 0.2,
        reviewSourceStages: ['vn_u1_s3', 'vn_u1_s5'],
        duelModes: ['vn_listen_letter', 'vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '🐾 Người Bạn Của Chữ Ghép'
    },
    {
        id: 'vn_u2_s7',
        subject: 'vn',
        unit: 2,
        stageNumber: 7,
        isAssessment: false,
        icon: '🎁',
        title: 'Chặng 7: Phụ âm ghép gi, ph, qu & Luật qu',
        shortTitle: 'Chặng 7 • gi, ph, qu & Luật qu',
        lessonsLabel: 'Phần I + Luyện đọc',
        bookPages: 'tr. 22, 27, 28 & 109, 112, 113',
        skillTag: 'gi, ph, qu • Phá bùa Luật qu',
        description: 'Ghép tiếng với gi, ph, qu (giỏ cá, phở bò, cà phê, quả khế, tổ quạ), nắm chắc Luật qu và phân biệt gi/g, ph/p!',
        defaultQuestionCount: 8,
        modes: ['vn_blend_syllable', 'vn_spelling_rule', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word'],
        reviewModes: ['vn_word_to_pic', 'vn_blend_syllable'],
        reviewRatio: 0.2,
        reviewSourceStages: ['vn_u2_s6'],
        duelModes: ['vn_spelling_rule', 'vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '🎁 Hiệp Sĩ Chợ Quê'
    },
    {
        id: 'vn_u2_s8',
        subject: 'vn',
        unit: 2,
        stageNumber: 8,
        isAssessment: false,
        icon: '🛡️',
        title: 'Chặng 8: Cặp Chính tả vàng g / gh & ng / ngh',
        shortTitle: 'Chặng 8 • Luật g/gh & ng/ngh',
        lessonsLabel: 'Phần I + Luyện đọc',
        bookPages: 'tr. 21, 23, 24 & 109–110',
        skillTag: 'Phá bùa Phù Thủy e, ê, i',
        description: 'Chuyên đề phá bùa chính tả g/gh & ng/ngh (trước e, ê, i thêm chữ h) đấu Phù Thủy 2 khiên với cặp từ kinh điển "ghế gỗ" & "gồ ghề"!',
        defaultQuestionCount: 10,
        modes: ['vn_spelling_rule', 'vn_blend_syllable', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word', 'vn_read_aloud'],
        reviewModes: ['vn_spelling_rule'],
        reviewRatio: 0.25,
        reviewSourceStages: ['vn_u1_s3'],
        duelModes: ['vn_spelling_rule', 'vn_blend_syllable', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '🛡️ Bậc Thầy Chính Tả Hoàng Gia'
    },
    {
        id: 'vn_u2_assess',
        subject: 'vn',
        unit: 2,
        stageNumber: 9,
        isAssessment: true,
        icon: '🏆',
        title: 'Cổng Kiểm Tra Học phần 2 (11 Phụ âm ghép & Luật Chính tả)',
        shortTitle: '🏆 Kiểm tra Học phần 2 (6 chuẩn)',
        lessonsLabel: 'Tổng hợp Học phần 2',
        bookPages: 'tr. 20–30, 108–114',
        skillTag: '11 phụ âm ghép • 6 chuẩn + Ôn cam',
        description: 'Kiểm tra 6 chuẩn đầu ra Học phần 2 (11 chữ ghép, ch/nh/kh/th/tr, gi/ph/qu + Luật qu, g/gh, ng/ngh & Đọc câu dài) — tự gom phần yếu vào vòng Ôn cam!',
        defaultQuestionCount: 11,
        practiceLessonLabel: 'Ôn Học phần 2',
        modes: ['vn_listen_letter', 'vn_blend_syllable', 'vn_spelling_rule', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word', 'vn_read_aloud'],
        reviewModes: [],
        duelModes: ['vn_spelling_rule', 'vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '🏆 Quán Quân 11 Phụ Âm Ghép — Học phần 2!',
        assessmentCategories: [
            { key: 'vn2_digraph_id', label: '1. Nhận diện & đọc đúng 11 phụ âm ghép (tr. 20–30)' },
            { key: 'vn2_blend_chnh', label: '2. Ghép & đọc từ nhóm ch, nh, kh, th, tr' },
            { key: 'vn2_blend_giphqu', label: '3. Ghép & đọc từ nhóm gi, ph, qu + Luật qu' },
            { key: 'vn2_rule_ggh', label: '4. Thành thạo cặp Chính tả g / gh (tr. 9, 21)' },
            { key: 'vn2_rule_ngngh', label: '5. Thành thạo cặp Chính tả ng / ngh (tr. 23–24)' },
            { key: 'vn2_oral_read', label: '6. Đọc trơn câu dài chứa chữ ghép cùng Bố Mẹ (tr. 108–114)' }
        ]
    },

    /* =================== HỌC PHẦN 3: CHẶNG 9 → 13 + GÓC TRUYỆN + KIỂM TRA 3 =================== */
    {
        id: 'vn_u3_s9',
        subject: 'vn',
        unit: 3,
        stageNumber: 9,
        requiredPart: 'p3',
        isAssessment: false,
        icon: '⛵',
        title: 'Chặng 9: Vần mở đuôi a, i, y (ia, oa, ua, ưa, ai..uy)',
        shortTitle: 'Chặng 9 • Vần mở đuôi a, i, y',
        lessonsLabel: 'Phần Ghép Vần + Đọc',
        bookPages: 'tr. 31, 33–40 & 115–120',
        skillTag: '13 vần mở • Lưu ý ưi chỉ dấu hỏi',
        description: 'Chuyển sang đánh vần theo khối Vần (phụ âm xanh + vần đỏ): ia, oa, ua, ưa, ai..ưi, ay, ây, uy!',
        defaultQuestionCount: 10,
        modes: ['vn_listen_letter', 'vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word'],
        reviewModes: ['vn_spelling_rule', 'vn_word_to_pic'],
        reviewRatio: 0.2,
        reviewSourceStages: ['vn_u2_s8', 'vn_u2_s7'],
        duelModes: ['vn_listen_letter', 'vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '⛵ Nhà Thám Hiểm Vần Mở'
    },
    {
        id: 'vn_u3_s10',
        subject: 'vn',
        unit: 3,
        stageNumber: 10,
        requiredPart: 'p3',
        isAssessment: false,
        icon: '🍓',
        title: 'Chặng 10: Vần mở đuôi o, u (ao, eo, au, âu, êu, iu, ưu)',
        shortTitle: 'Chặng 10 • Vần mở đuôi o, u',
        lessonsLabel: 'Phần Ghép Vần + Đọc',
        bookPages: 'tr. 41–45 & 121–123',
        skillTag: '7 vần mở ao..ưu + Đọc to',
        description: 'Hoàn thiện 20 vần mở 2 chữ với ao, eo, au (5 thanh), âu, êu, iu, ưu (táo, mèo, dưa hấu, dâu tây, con cừu…)!',
        defaultQuestionCount: 10,
        modes: ['vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word', 'vn_read_aloud'],
        reviewModes: ['vn_listen_letter', 'vn_word_to_pic'],
        reviewRatio: 0.2,
        reviewSourceStages: ['vn_u3_s9'],
        duelModes: ['vn_listen_letter', 'vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '⭐ Ngôi Sao Đọc Trơn'
    },
    {
        id: 'vn_u3_stories',
        subject: 'vn',
        unit: 3,
        stageNumber: 10.5,
        requiredPart: 'p3',
        isAssessment: false,
        isBonusStage: true,
        icon: '📖',
        title: 'Góc Truyện Ngắn: Gà gáy, Mèo dạy Hổ, Xào rau, Chạy thi',
        shortTitle: '📖 Góc Truyện Ngắn (Bonus)',
        lessonsLabel: 'Phần II • Truyện đọc',
        bookPages: 'tr. 115–123',
        skillTag: 'Đọc từng câu + Đọc hiểu 3 hình • Không Phù Thủy',
        description: 'Thư giãn cùng 4 truyện ngắn siêu vui của sách gốc (Gà gáy, Mèo dạy Hổ, Xào rau, Chạy thi) và 5 đoạn văn kèm câu hỏi đọc hiểu!',
        defaultQuestionCount: 5,
        modes: ['vn_read_aloud'],
        reviewModes: [],
        duelModes: [],
        rewardBadge: '📖 Nhà Kể Chuyện Hoàng Gia'
    },
    {
        id: 'vn_u3_s11',
        subject: 'vn',
        unit: 3,
        stageNumber: 11,
        requiredPart: 'p4',
        isAssessment: false,
        icon: '🎵',
        title: 'Chặng 11: Vần đóng vang đuôi n, m (an..un, am..um)',
        shortTitle: 'Chặng 11 • Vần vang đuôi n, m',
        lessonsLabel: 'Phần Ghép Vần Đóng',
        bookPages: 'tr. 46–55',
        skillTag: '20 vần vang • Đủ 6 thanh',
        description: 'Chinh phục 20 vần đóng âm cuối vang n và m (cái bàn, con rắn, quạt trần, quả cam, bát cơm, tôm hùm) với đủ 6 thanh điệu!',
        defaultQuestionCount: 10,
        modes: ['vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word'],
        reviewModes: ['vn_word_to_pic', 'vn_blend_syllable'],
        reviewRatio: 0.2,
        reviewSourceStages: ['vn_u3_s9', 'vn_u3_s10'],
        duelModes: ['vn_listen_letter', 'vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '🎵 Chiến Binh Âm Vang N – M'
    },
    {
        id: 'vn_u3_s12',
        subject: 'vn',
        unit: 3,
        stageNumber: 12,
        requiredPart: 'p4',
        isAssessment: false,
        icon: '🔒',
        title: 'Chặng 12: Vần đóng tắc đuôi c, t, p (Chỉ 2 dấu Sắc & Nặng!)',
        shortTitle: 'Chặng 12 • Vần tắc c, t, p (2 dấu)',
        lessonsLabel: 'Phần Ghép Vần Đóng',
        bookPages: 'tr. 56–65',
        skillTag: '29 vần tắc • Mini-game Luật 2 dấu',
        description: 'Khám phá quy luật vàng: Vần kết thúc bằng c, t, p chỉ đi cùng 2 dấu Sắc & Nặng — phá bùa dấu giả đấu Cô Phù Thủy!',
        defaultQuestionCount: 10,
        modes: ['vn_spelling_rule', 'vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word'],
        reviewModes: ['vn_blend_syllable', 'vn_word_to_pic'],
        reviewRatio: 0.2,
        reviewSourceStages: ['vn_u3_s11'],
        duelModes: ['vn_spelling_rule', 'vn_tone_match', 'vn_blend_syllable', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '⚡ Hiệp Sĩ Vần Tắc Hai Dấu'
    },
    {
        id: 'vn_u3_s13',
        subject: 'vn',
        unit: 3,
        stageNumber: 13,
        requiredPart: 'p4',
        isAssessment: false,
        icon: '🐸',
        title: 'Chặng 13: Vần đóng đuôi ghép ch (2 dấu), nh, ng (6 dấu)',
        shortTitle: 'Chặng 13 • Đuôi ch, nh, ng',
        lessonsLabel: 'Phần Ghép Vần Đóng',
        bookPages: 'tr. 66–73',
        skillTag: 'ach/êch/ich • anh/ênh/inh • ang..ưng',
        description: 'Hoàn tất trọn bộ 62 vần đóng 2 chữ cái với 3 đuôi ghép ch (ach/êch/ich chỉ 2 dấu Sắc/Nặng), nh và ng!',
        defaultQuestionCount: 10,
        modes: ['vn_spelling_rule', 'vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word'],
        reviewModes: ['vn_spelling_rule', 'vn_tone_match'],
        reviewRatio: 0.2,
        reviewSourceStages: ['vn_u3_s12'],
        duelModes: ['vn_spelling_rule', 'vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '👑 Bậc Thầy Vần 2 Chữ Cái'
    },
    {
        id: 'vn_u3_assess',
        subject: 'vn',
        unit: 3,
        stageNumber: 14,
        requiredPart: 'p4',
        isAssessment: true,
        icon: '🏆',
        title: 'Cổng Kiểm Tra Học phần 3 (Toàn bộ Vần 2 chữ cái)',
        shortTitle: '🏆 Kiểm tra Học phần 3 (7 chuẩn)',
        lessonsLabel: 'Tổng hợp Học phần 3',
        bookPages: 'tr. 31, 33–73, 115–123',
        skillTag: 'Vần mở + Vần đóng • 7 chuẩn + Ôn cam',
        description: 'Tổng kiểm tra 7 chuẩn đầu ra toàn Học phần 3 (20 vần mở, 62 vần đóng, Luật 2 dấu vần tắc, xếp từ & đọc truyện) — tự gom phần yếu vào vòng Ôn cam!',
        defaultQuestionCount: 12,
        practiceLessonLabel: 'Ôn Học phần 3',
        modes: ['vn_blend_syllable', 'vn_tone_match', 'vn_spelling_rule', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word', 'vn_read_aloud'],
        reviewModes: [],
        duelModes: ['vn_spelling_rule', 'vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '🏆 Quán Quân Vần 2 Chữ Cái — Học phần 3!',
        assessmentCategories: [
            { key: 'vn3_open_aiy', label: '1. Đọc & ghép vần mở đuôi a, i, y (tr. 33–40)' },
            { key: 'vn3_open_ou', label: '2. Đọc & ghép vần mở đuôi o, u (tr. 41–45)' },
            { key: 'vn3_close_nm', label: '3. Vần đóng vang n, m (tr. 46–55)' },
            { key: 'vn3_close_ctp', label: '4. Vần đóng tắc c, t, p & Luật 2 dấu (tr. 56–65)' },
            { key: 'vn3_close_chnhng', label: '5. Vần đóng đuôi ghép ch, nh, ng (tr. 66–73)' },
            { key: 'vn3_build_word', label: '6. Xếp từ ghép chứa vần 2 chữ (tr. 46–73)' },
            { key: 'vn3_oral_story', label: '7. Đọc thành tiếng đoạn truyện ngắn cùng Bố Mẹ (tr. 120–123)' }
        ]
    },

    /* =================== HỌC PHẦN 4: CHẶNG 14 → 15 + TỐT NGHIỆP =================== */
    {
        id: 'vn_u4_s14',
        subject: 'vn',
        unit: 4,
        stageNumber: 14,
        requiredPart: 'p5',
        isAssessment: false,
        icon: '🦋',
        title: 'Chặng 14: Nguyên âm đôi iê (yê), ươ, uô (21 vần cốt lõi)',
        shortTitle: 'Chặng 14 • Nguyên âm đôi iê, ươ, uô',
        lessonsLabel: 'Vần Phức 3–4 chữ',
        bookPages: 'tr. 32, 76–84',
        skillTag: '21 vần nguyên âm đôi • Luật iê/yê',
        description: 'Làm chủ 3 cặp nguyên âm đôi iê/yê, ươ, uô (con kiến, quả bưởi, ngôi trường, quả chuông, thuyền buồm…), luật iê/yê & 2 dấu vần tắc!',
        defaultQuestionCount: 10,
        modes: ['vn_blend_syllable', 'vn_tone_match', 'vn_spelling_rule', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word'],
        reviewModes: ['vn_spelling_rule', 'vn_word_to_pic'],
        reviewRatio: 0.2,
        reviewSourceStages: ['vn_u3_s12', 'vn_u3_s13'],
        duelModes: ['vn_blend_syllable', 'vn_tone_match', 'vn_spelling_rule', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '🦋 Hoàng Gia Nguyên Âm Đôi'
    },
    {
        id: 'vn_u4_s15',
        subject: 'vn',
        unit: 4,
        stageNumber: 15,
        requiredPart: 'p5',
        isAssessment: false,
        icon: '💎',
        title: 'Chặng 15: Vần có âm đệm o/u & Vần mở rộng (oe, uê, uâ, oa, uy, uyê…)',
        shortTitle: 'Chặng 15 • Âm đệm & Vần mở rộng',
        lessonsLabel: 'Vần Phức 3–4 chữ',
        bookPages: 'tr. 74–75, 85–99',
        skillTag: '35 vần âm đệm • Trọng số 75/25',
        description: 'Hoàn thiện 35 vần âm đệm o/u với trọng số thông minh 75% vần chính có tranh / 25% vần hiếm (hoa huệ, quả xoài, xe buýt, bóng chuyền, cái xoong…)!',
        defaultQuestionCount: 10,
        modes: ['vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word', 'vn_read_aloud'],
        reviewModes: ['vn_blend_syllable', 'vn_word_to_pic'],
        reviewRatio: 0.2,
        reviewSourceStages: ['vn_u4_s14'],
        duelModes: ['vn_blend_syllable', 'vn_tone_match', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '💎 Chinh Phục Trọn Bộ 124 Trang Sách'
    },
    {
        id: 'vn_u4_assess',
        subject: 'vn',
        unit: 4,
        stageNumber: 16,
        requiredPart: 'p5',
        isAssessment: true,
        isFinalCourseAssessment: true,
        icon: '🎓',
        title: 'Cổng Tốt Nghiệp Tiếng Việt — Sẵn Sàng Lớp 1',
        shortTitle: '🎓 Tốt nghiệp Tiếng Việt (8 chuẩn)',
        lessonsLabel: 'Tổng hợp Toàn khóa',
        bookPages: 'tr. 3–123',
        skillTag: 'Toàn sách • 4 Trụ cột Lớp 1',
        description: 'Đánh giá toàn diện 4 Học phần (14 câu cố định • 8 chuẩn tổng hợp + 4 Trụ cột Sẵn Sàng Lớp 1 Tiếng Việt) để mở khóa Vương Miện Đọc Thông Thạo 🎓👑!',
        defaultQuestionCount: 14,
        practiceLessonLabel: 'Ôn Tốt Nghiệp',
        modes: ['vn_listen_letter', 'vn_tone_match', 'vn_blend_syllable', 'vn_spelling_rule', 'vn_word_to_pic', 'vn_pic_to_word', 'vn_build_word', 'vn_read_aloud'],
        reviewModes: [],
        duelModes: ['vn_listen_letter', 'vn_tone_match', 'vn_blend_syllable', 'vn_spelling_rule', 'vn_word_to_pic', 'vn_pic_to_word'],
        rewardBadge: '🎓👑 VƯƠNG MIỆN ĐỌC THÔNG THẠO TIẾNG VIỆT — SẴN SÀNG LỚP 1!',
        readinessPillars: [
            { label: '🔤 1. Nhận diện chữ cái & 5 dấu thanh (29 chữ, 11 chữ ghép, 6 thanh)', catKeys: ['vn4_v2_open_close'] },
            { label: '🛡️ 2. Luật chính tả chuẩn (c/k, g/gh, ng/ngh, qu & vần tắc 2 dấu)', catKeys: ['vn4_rules_gold'] },
            { label: '🧩 3. Đánh vần trơn mọi nhóm vần (Mở, Đóng, iê/ươ/uô & Âm đệm)', catKeys: ['vn4_v2_open_close', 'vn4_ie_ye', 'vn4_uo_horn', 'vn4_uo_hat', 'vn4_glide_oa_uy'] },
            { label: '📖 4. Đọc hiểu câu & truyện ngắn (4–6 câu thành tiếng)', catKeys: ['vn4_build_sentence', 'vn4_oral_grad'] }
        ],
        assessmentCategories: [
            { key: 'vn4_rules_gold', label: '1. Luật chính tả vàng (c/k, g/gh, ng/ngh, qu & vần tắc)' },
            { key: 'vn4_v2_open_close', label: '2. Tổng hợp vần 2 chữ (mở & đóng tr. 33–73)' },
            { key: 'vn4_ie_ye', label: '3. Nguyên âm đôi iê / yê (tr. 32, 76–78)' },
            { key: 'vn4_uo_horn', label: '4. Nguyên âm đôi ươ (tr. 79–81)' },
            { key: 'vn4_uo_hat', label: '5. Nguyên âm đôi uô (tr. 82–84)' },
            { key: 'vn4_glide_oa_uy', label: '6. Nhóm âm đệm oa, uy, uyê, uâ, oă (tr. 74–75, 85–99)' },
            { key: 'vn4_build_sentence', label: '7. Ghép từ & điền câu đọc hiểu ngắn' },
            { key: 'vn4_oral_grad', label: '8. Đọc trơn truyện ngắn thành tiếng cùng Bố Mẹ (tr. 121–123)' }
        ]
    }
];

const VnRoadmap = (function () {
    const VISUAL_PRIORITY_DUEL_MODES = [
        'vn_word_to_pic',
        'vn_pic_to_word',
        'vn_tone_match',
        'vn_blend_syllable',
        'vn_spelling_rule'
    ];

    function isUnitAvailable(unitObj) {
        if (!unitObj) return false;
        const req = unitObj.requiredParts || [];
        if (!req.length) return true;
        if (typeof VnDataRegistry === 'undefined') return false;
        return req.some(pid => VnDataRegistry.hasPart(pid));
    }

    function getUnits() {
        return VN_ROADMAP_UNITS.map(u => ({
            ...u,
            available: isUnitAvailable(u)
        }));
    }

    function getStageById(stageId) {
        return VN_ROADMAP_STAGES.find(s => s.id === stageId) || null;
    }

    function getStagesByUnit(unit = 1) {
        return VN_ROADMAP_STAGES.filter(s => s.unit === unit);
    }

    function isStageAvailable(stageOrId) {
        const st = typeof stageOrId === 'string' ? getStageById(stageOrId) : stageOrId;
        if (!st) return false;
        if (!st.requiredPart) return true;
        return typeof VnDataRegistry !== 'undefined' && VnDataRegistry.hasPart(st.requiredPart);
    }

    function getNextStageAfter(stageId) {
        if (!stageId) return null;
        const seq = VN_ROADMAP_STAGES.filter(s => !s.isBonusStage).map(s => s.id);
        const idx = seq.indexOf(stageId);
        if (idx < 0 || idx >= seq.length - 1) return null;
        const nextSt = getStageById(seq[idx + 1]);
        if (!nextSt || !isStageAvailable(nextSt)) return null;
        const unitMeta = getUnits().find(u => u.unit === nextSt.unit);
        return (unitMeta && unitMeta.available) ? nextSt : null;
    }

    function getScopeInfo(scopeKey) {
        return VN_FREE_SCOPES.find(s => s.key === scopeKey) || VN_FREE_SCOPES[0];
    }

    function isScopeAvailable(scopeKey) {
        const info = getScopeInfo(scopeKey);
        if (!info || !info.requiredPart) return true;
        return typeof VnDataRegistry !== 'undefined' && VnDataRegistry.hasPart(info.requiredPart);
    }

    function buildModeBag(count, pool) {
        const safePool = Array.isArray(pool) && pool.length ? pool : ['vn_listen_letter'];
        if (safePool.length === 1) {
            return Array.from({ length: count }, () => safePool[0]);
        }
        const out = [];
        let bag = [];
        while (out.length < count) {
            if (!bag.length) {
                bag = [...safePool];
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

    // Tạo bộ 10 câu cố định cho Cổng Kiểm Tra Học phần 1 (vn_u1_assess) bám sát VN_PHAN1_TR3_19.md §4
    function buildUnit1AssessmentItems() {
        const registered = typeof VnDataRegistry !== 'undefined' ? VnDataRegistry.getAssessmentBlueprint('vn_u1_assess') : null;
        if (registered && Array.isArray(registered.items) && registered.items.length) {
            return registered.items;
        }
        return [
            { modeKey: 'vn_listen_letter', assessmentCat: 'vn1_vowels_tones', vnPayload: { kind: 'vowel', symbol: 'ă' } },
            { modeKey: 'vn_tone_match', assessmentCat: 'vn1_vowels_tones', vnPayload: { variant: 'face_hint', tone: 'hoi' } },
            { modeKey: 'vn_blend_syllable', assessmentCat: 'vn1_blend_bcd', vnPayload: { text: 'đỗ', onset: 'đ', rime: 'ô', base: 'đô', tone: 'nga', artKey: 'pod_bean' } },
            { modeKey: 'vn_tone_match', assessmentCat: 'vn1_blend_bcd', vnPayload: { text: 'bò', onset: 'b', rime: 'o', base: 'bo', tone: 'huyen', artKey: 'cow' } },
            { modeKey: 'vn_spelling_rule', assessmentCat: 'vn1_rule_ck', vnPayload: { fullWord: 'kệ gỗ' } },
            { modeKey: 'vn_spelling_rule', assessmentCat: 'vn1_rule_ck', vnPayload: { fullWord: 'cá cờ' } },
            { modeKey: 'vn_word_to_pic', assessmentCat: 'vn1_blend_ghlm', vnPayload: { word: 'hổ dữ' } },
            { modeKey: 'vn_pic_to_word', assessmentCat: 'vn1_blend_ghlm', vnPayload: { word: 'ca nô' } },
            { modeKey: 'vn_build_word', assessmentCat: 'vn1_blend_tvx', vnPayload: { variant: 'fill_sentence', text: 'Ve ve, hè về.', words: ['Ve', 've,', 'hè', 'về'], blankIdx: 3, blankAnswer: 'về', blankDistractors: ['ve', 'vẽ'], artKey: 'cicada' } },
            { modeKey: 'vn_read_aloud', assessmentCat: 'vn1_oral_read', vnPayload: { text: 'Ở hồ có cá rô, có cả cá cờ.', artKey: 'fish', bookPage: 106 } }
        ];
    }

    function buildStageTasks(stageCfg, targetCount, orderMode) {
        const baseSeed = Math.floor(Math.random() * 1000) + 1;
        const obsLen = typeof OBSTACLE_DESIGNS !== 'undefined' ? OBSTACLE_DESIGNS.length : 10;

        // 1. Cổng Kiểm Tra (vn_u1_assess .. vn_u4_assess)
        if (stageCfg.isAssessment) {
            const registered = typeof VnDataRegistry !== 'undefined' ? VnDataRegistry.getAssessmentBlueprint(stageCfg.id) : null;
            let rawItems = null;
            if (registered && Array.isArray(registered.items) && registered.items.length) {
                rawItems = registered.items;
            } else if (stageCfg.id === 'vn_u1_assess') {
                rawItems = buildUnit1AssessmentItems();
            } else {
                const cats = stageCfg.assessmentCategories || [];
                const modes = stageCfg.modes || ['vn_word_to_pic'];
                rawItems = cats.map((c, idx) => ({
                    modeKey: modes[idx % modes.length],
                    assessmentCat: c.key,
                    vnPayload: null
                }));
            }

            return rawItems.map((item, idx) => ({
                num: idx + 1,
                subject: 'vn',
                isRetry: false,
                obsIdx: (idx * 3 + 1) % obsLen,
                themeIdx: typeof pickRandomFreshThemeIdx === 'function' ? pickRandomFreshThemeIdx() : (idx % 10),
                modeKey: item.modeKey,
                stageId: stageCfg.id,
                assessmentCat: item.assessmentCat || null,
                vnPayload: item.vnPayload || null,
                forceTrace: false,
                variantSeed: baseSeed + idx * 23,
                encounterType: 'normal',
                hazardKey: null,
                witchSpellKey: null
            }));
        }

        // 1B. Chặng Thưởng Góc Truyện Ngắn (vn_u3_stories — 5 đoạn văn + 4 truyện ngắn tr. 115–123, KHÔNG Phù Thủy!)
        if (stageCfg.id === 'vn_u3_stories') {
            const allStories = typeof VnDataRegistry !== 'undefined' ? VnDataRegistry.getStories() : [];
            const count = typeof clampQuestionCount === 'function'
                ? clampQuestionCount(targetCount || stageCfg.defaultQuestionCount || 5)
                : (targetCount || stageCfg.defaultQuestionCount || 5);
            let ordered = [...allStories];
            if (orderMode !== 'sequential' && ordered.length > 0) {
                // Ưu tiên 4 truyện ngắn có tựa (Gà gáy, Mèo dạy Hổ, Xào rau, Chạy thi) + xoay vòng 5 đoạn văn!
                const named = ordered.filter(s => s.isNamedStory);
                const passages = ordered.filter(s => !s.isNamedStory);
                const rot = baseSeed % Math.max(1, passages.length);
                const rotatedPassages = passages.length ? [...passages.slice(rot), ...passages.slice(0, rot)] : [];
                ordered = [...named, ...rotatedPassages];
            }
            const tasks = [];
            for (let i = 0; i < count; i++) {
                const story = ordered.length ? ordered[i % ordered.length] : null;
                tasks.push({
                    num: i + 1,
                    subject: 'vn',
                    isRetry: false,
                    obsIdx: (i * 2 + 1) % obsLen,
                    themeIdx: typeof pickRandomFreshThemeIdx === 'function' ? pickRandomFreshThemeIdx() : (i % 10),
                    modeKey: 'vn_read_aloud',
                    stageId: stageCfg.id,
                    vnPayload: story,
                    forceTrace: false,
                    variantSeed: baseSeed + i * 29,
                    encounterType: 'normal',
                    hazardKey: null,
                    witchSpellKey: null
                });
            }
            return tasks;
        }

        // 2. Chặng thường hoặc Góc Truyện Ngắn
        const count = typeof clampQuestionCount === 'function'
            ? clampQuestionCount(targetCount || stageCfg.defaultQuestionCount || 8)
            : (targetCount || stageCfg.defaultQuestionCount || 8);

        const primaryPool = (stageCfg.modes || []).filter(m => typeof ExerciseRegistry !== 'undefined' && ExerciseRegistry.has(m));
        const reviewPool = (stageCfg.reviewModes || []).filter(m => typeof ExerciseRegistry !== 'undefined' && ExerciseRegistry.has(m));
        const reviewRatio = typeof stageCfg.reviewRatio === 'number' ? stageCfg.reviewRatio : 0.2;
        const reviewCount = reviewPool.length && count >= 5 ? Math.max(1, Math.round(count * reviewRatio)) : 0;
        const primaryCount = count - reviewCount;

        const primaryBag = buildModeBag(primaryCount, primaryPool.length ? primaryPool : ['vn_listen_letter']);
        const reviewBag = reviewCount > 0 ? buildModeBag(reviewCount, reviewPool) : [];
        const revSources = Array.isArray(stageCfg.reviewSourceStages) ? stageCfg.reviewSourceStages : [];

        const finalModes = [];
        let pIdx = 0;
        let rIdx = 0;
        for (let i = 0; i < count; i++) {
            const placeReview = rIdx < reviewBag.length && (
                i === 2 ||
                (reviewCount >= 2 && i === Math.floor(count * 0.6)) ||
                (reviewCount >= 3 && i === count - 2)
            );
            if (placeReview) {
                const modeKey = reviewBag[rIdx];
                const srcStage = revSources.length ? revSources[rIdx % revSources.length] : null;
                rIdx++;
                finalModes.push({ modeKey, isReview: true, sourceStageId: srcStage });
            } else if (pIdx < primaryBag.length) {
                finalModes.push({ modeKey: primaryBag[pIdx++], isReview: false, sourceStageId: null });
            } else if (rIdx < reviewBag.length) {
                const modeKey = reviewBag[rIdx];
                const srcStage = revSources.length ? revSources[rIdx % revSources.length] : null;
                rIdx++;
                finalModes.push({ modeKey, isReview: true, sourceStageId: srcStage });
            }
        }

        // Riêng Chặng 1 (vn_u1_s1): đảm bảo đan xen đủ 3 kiểu bài tr.3–4 (Nguyên âm dễ nhầm, Khuôn mặt 5 dấu, Đội dấu lên 10 nguyên âm)
        const s1ToneKinds = ['face_hint', 'vowel_tone'];
        let s1ToneIdx = 0;

        const rawTasks = finalModes.map((entry, idx) => {
            let vnPayload = null;
            if (stageCfg.id === 'vn_u1_s1' && entry.modeKey === 'vn_tone_match') {
                vnPayload = { variant: s1ToneKinds[s1ToneIdx++ % 2] };
            }
            return {
                num: idx + 1,
                subject: 'vn',
                isRetry: false,
                isSpiralReview: entry.isReview,
                sourceStageId: entry.sourceStageId || null,
                vnPayload,
                obsIdx: (idx * 2 + 1) % obsLen,
                themeIdx: typeof pickRandomFreshThemeIdx === 'function' ? pickRandomFreshThemeIdx() : (idx % 10),
                modeKey: entry.modeKey,
                stageId: stageCfg.id,
                variantSeed: orderMode === 'sequential' ? (idx + 1) : (baseSeed + idx * 17)
            };
        });

        if (stageCfg.isBonusStage) {
            return rawTasks.map(t => ({
                ...t,
                encounterType: 'normal',
                hazardKey: null,
                witchSpellKey: null
            }));
        }

        // Cặp câu Trùm Phá Bùa Chính Tả đấu Cô Phù Thủy 2 khiên (ghế gỗ, gồ ghề, nghi ngờ, luật qu, cũ kĩ!)
        const SPELLING_WITCH_BOSS_PAIRS = {
            vn_u1_s3: [
                { phase1: { id: 'p1_sr_ck_cuki_c' }, phase2: { id: 'p1_sr_ck_cuki_k' } },
                { phase1: { id: 'p1_sr_ck_kego' }, phase2: { id: 'p1_sr_ck_caco' } }
            ],
            vn_u2_s7: [
                { phase1: { id: 'p2_sr_qu_a' }, phase2: { id: 'p2_sr_qu_quakhe' } },
                { phase1: { id: 'p2_sr_gi_gioca' }, phase2: { id: 'p2_sr_ph_phobo' } }
            ],
            vn_u2_s8: [
                { phase1: { id: 'p2_sr_ggh_ghego_gh' }, phase2: { id: 'p2_sr_ggh_ghego_g' } },
                { phase1: { id: 'p2_sr_ggh_goghe_g' }, phase2: { id: 'p2_sr_ggh_goghe_gh' } },
                { phase1: { id: 'p2_sr_ngngh_nghingo_ngh' }, phase2: { id: 'p2_sr_ngngh_nghingo_ng' } }
            ],
            vn_u3_s12: [
                { phase1: { id: 'p4_sr_twotones_oc' }, phase2: { id: 'p4_sr_valid_coc' } },
                { phase1: { id: 'p4_sr_twotones_ot' }, phase2: { id: 'p4_sr_valid_vit' } },
                { phase1: { id: 'p4_sr_twotones_ap' }, phase2: { id: 'p4_sr_valid_dep' } }
            ],
            vn_u3_s13: [
                { phase1: { id: 'p4_sr_twotones_ech' }, phase2: { id: 'p4_sr_valid_ech' } },
                { phase1: { id: 'p4_sr_coda_xanh' }, phase2: { id: 'p4_sr_coda_dongho' } }
            ],
            vn_u4_s14: [
                { phase1: { id: 'p5_sr_ieye_yen' }, phase2: { id: 'p5_sr_ieye_kien' } },
                { phase1: { id: 'p5_sr_twotones_uoc' }, phase2: { id: 'p5_sr_valid_nuoc' } }
            ]
        };

        // Tránh ghép Phù Thủy lên thẻ Đọc to cùng Bố Mẹ (vn_read_aloud) & gắn Boss Phá Bùa Chính Tả 2 khiên
        const encounterModes = primaryPool.filter(m => m !== 'vn_read_aloud');
        if (typeof assignJourneyEncounters === 'function') {
            const assigned = assignJourneyEncounters(rawTasks, [1, 2, 3, 4, 5], encounterModes.length ? encounterModes : primaryPool);
            const bossPairs = SPELLING_WITCH_BOSS_PAIRS[stageCfg.id] || null;
            let bossIdx = 0;

            const decorated = assigned.map(t => {
                if (t.modeKey === 'vn_read_aloud' && t.encounterType === 'witch') {
                    return { ...t, encounterType: 'normal', witchSpellKey: null, witchShieldsLeft: 0 };
                }
                if (t.encounterType === 'witch') {
                    if (bossPairs && bossPairs.length) {
                        const pair = bossPairs[bossIdx++ % bossPairs.length];
                        return {
                            ...t,
                            modeKey: 'vn_spelling_rule',
                            sourceStageId: null,
                            vnPayload: pair.phase2,
                            witchPhase1ModeKey: 'vn_spelling_rule',
                            witchPhase1SourceStageId: null,
                            witchPhase1VnPayload: pair.phase1
                        };
                    }
                    if (t.witchPhase1ModeKey === 'vn_read_aloud') {
                        return { ...t, witchPhase1ModeKey: encounterModes[0] || 'vn_word_to_pic' };
                    }
                }
                return t;
            });

            // Với chặng chuyên đề Chính tả (Chặng 3, 7, 8), đảm bảo có ít nhất 1 Phù Thủy Phá Bùa nếu bật Bất Ngờ
            const encountersOn = typeof state === 'undefined' || state.adventureEncountersEnabled !== false;
            if (encountersOn && bossPairs && bossPairs.length && !decorated.some(t => t.encounterType === 'witch') && decorated.length >= 2) {
                const slot = decorated.findIndex((t, i) => i >= 1 && t.modeKey !== 'vn_read_aloud');
                if (slot >= 1) {
                    const pair = bossPairs[0];
                    decorated[slot] = {
                        ...decorated[slot],
                        encounterType: 'witch',
                        hazardKey: null,
                        witchSpellKey: 'bubble_pet',
                        witchMaxShields: 2,
                        witchShieldsLeft: 2,
                        modeKey: 'vn_spelling_rule',
                        sourceStageId: null,
                        vnPayload: pair.phase2,
                        witchPhase1ModeKey: 'vn_spelling_rule',
                        witchPhase1SourceStageId: null,
                        witchPhase1VnPayload: pair.phase1,
                        witchPhase1Seed: (decorated[slot].variantSeed || 1) + 31
                    };
                }
            }
            return decorated;
        }
        return rawTasks;
    }

    function buildAdditionalPracticeTasks(assessId, weakKeys) {
        const stageCfg = getStageById(assessId);
        if (!stageCfg || !Array.isArray(stageCfg.assessmentCategories)) return [];
        const baseSeed = Math.floor(Math.random() * 1000) + 1;
        const obsLen = typeof OBSTACLE_DESIGNS !== 'undefined' ? OBSTACLE_DESIGNS.length : 10;
        const cats = stageCfg.assessmentCategories.filter(c => weakKeys.includes(c.key));
        if (!cats.length) return [];

        const registered = typeof VnDataRegistry !== 'undefined' ? VnDataRegistry.getAssessmentBlueprint(assessId) : null;
        const tasks = [];
        const pushItem = (item) => {
            tasks.push({
                num: tasks.length + 1,
                subject: 'vn',
                isRetry: false,
                obsIdx: (tasks.length * 2) % obsLen,
                themeIdx: typeof pickRandomFreshThemeIdx === 'function' ? pickRandomFreshThemeIdx() : (tasks.length % 10),
                modeKey: item.modeKey,
                stageId: `${assessId}_practice`,
                assessmentCat: item.assessmentCat,
                vnPayload: item.vnPayload || null,
                forceTrace: false,
                variantSeed: baseSeed + tasks.length * 19,
                encounterType: 'normal',
                hazardKey: null,
                witchSpellKey: null
            });
        };

        cats.forEach(cat => {
            if (registered && registered.practiceByCat && Array.isArray(registered.practiceByCat[cat.key])) {
                registered.practiceByCat[cat.key].forEach(it => pushItem({ ...it, assessmentCat: cat.key }));
                return;
            }
            if (assessId === 'vn_u1_assess') {
                if (cat.key === 'vn1_vowels_tones') {
                    pushItem({ modeKey: 'vn_tone_match', assessmentCat: cat.key, vnPayload: { variant: 'face_hint', tone: 'nga' } });
                    pushItem({ modeKey: 'vn_listen_letter', assessmentCat: cat.key, vnPayload: { kind: 'vowel', symbol: 'ư' } });
                    return;
                }
                if (cat.key === 'vn1_blend_bcd') {
                    pushItem({ modeKey: 'vn_blend_syllable', assessmentCat: cat.key, vnPayload: { text: 'cá', onset: 'c', rime: 'a', base: 'ca', tone: 'sac', artKey: 'fish' } });
                    pushItem({ modeKey: 'vn_blend_syllable', assessmentCat: cat.key, vnPayload: { text: 'dê', onset: 'd', rime: 'ê', base: 'dê', tone: 'ngang', artKey: 'goat' } });
                    return;
                }
                if (cat.key === 'vn1_rule_ck') {
                    pushItem({ modeKey: 'vn_spelling_rule', assessmentCat: cat.key, vnPayload: { fullWord: 'ê ke' } });
                    pushItem({ modeKey: 'vn_spelling_rule', assessmentCat: cat.key, vnPayload: { fullWord: 'cổ cò' } });
                    return;
                }
                if (cat.key === 'vn1_blend_ghlm') {
                    pushItem({ modeKey: 'vn_word_to_pic', assessmentCat: cat.key, vnPayload: { word: 'gà gô' } });
                    pushItem({ modeKey: 'vn_pic_to_word', assessmentCat: cat.key, vnPayload: { word: 'nơ đỏ' } });
                    return;
                }
                if (cat.key === 'vn1_blend_tvx') {
                    pushItem({ modeKey: 'vn_word_to_pic', assessmentCat: cat.key, vnPayload: { word: 'vỏ sò' } });
                    pushItem({ modeKey: 'vn_pic_to_word', assessmentCat: cat.key, vnPayload: { word: 'xe bò' } });
                    return;
                }
                if (cat.key === 'vn1_oral_read') {
                    pushItem({ modeKey: 'vn_read_aloud', assessmentCat: cat.key, vnPayload: { text: 'Bà bế bé Bi. Bò bê có bó cỏ.', artKey: 'grandma_baby', bookPage: 101 } });
                    return;
                }
            }
            pushItem({ modeKey: 'vn_word_to_pic', assessmentCat: cat.key, vnPayload: null });
        });

        return tasks;
    }

    function buildFreePickTasks({ selectedModes, scopeKey = 'vowels_tones', customSymbols = [], questionCount = 8, orderMode = 'random' } = {}) {
        const count = typeof clampQuestionCount === 'function' ? clampQuestionCount(questionCount) : (questionCount || 8);
        const allVnKeys = typeof ExerciseRegistry !== 'undefined'
            ? ExerciseRegistry.getFreePickKeysBySubject('vn')
            : ['vn_listen_letter', 'vn_tone_match'];
        const cleanModes = (Array.isArray(selectedModes) ? selectedModes : allVnKeys).filter(k => allVnKeys.includes(k));
        const pool = cleanModes.length ? cleanModes : allVnKeys;
        const modeBag = buildModeBag(count, pool);
        const baseSeed = Math.floor(Math.random() * 1000) + 1;
        const obsLen = typeof OBSTACLE_DESIGNS !== 'undefined' ? OBSTACLE_DESIGNS.length : 10;

        const rawTasks = modeBag.map((modeKey, idx) => ({
            num: idx + 1,
            subject: 'vn',
            isRetry: false,
            obsIdx: (idx * 2 + 1) % obsLen,
            themeIdx: typeof pickRandomFreshThemeIdx === 'function' ? pickRandomFreshThemeIdx() : (idx % 10),
            modeKey,
            stageId: null,
            vnScope: scopeKey || 'all_available',
            vnCustomSymbols: Array.isArray(customSymbols) ? [...customSymbols] : [],
            variantSeed: orderMode === 'sequential' ? (idx + 1) : (baseSeed + idx * 17)
        }));

        const encounterPool = pool.filter(m => m !== 'vn_read_aloud');
        if (typeof assignJourneyEncounters === 'function') {
            const assigned = assignJourneyEncounters(rawTasks, [1, 2, 3, 4, 5], encounterPool.length ? encounterPool : pool);
            return assigned.map(t => {
                if (t.modeKey === 'vn_read_aloud' && t.encounterType === 'witch') {
                    return { ...t, encounterType: 'normal', witchSpellKey: null, witchShieldsLeft: 0 };
                }
                if (t.encounterType === 'witch' && t.witchPhase1ModeKey === 'vn_read_aloud') {
                    return { ...t, witchPhase1ModeKey: encounterPool[0] || 'vn_word_to_pic' };
                }
                return t;
            });
        }
        return rawTasks;
    }

    // Tạo câu hỏi Đối Kháng Tiếng Việt (deterministic theo seed cho chế độ shared, lọc âm thanh cho parallel!)
    function createDuelTask({
        side = 'left',
        setupTab = 'roadmap',
        stageId = 'vn_u1_s1',
        freeScopeKey = 'vowels_tones',
        customSymbols = [],
        selectedModes = [],
        battleFormat = 'parallel',
        seed = 1,
        lastMode = null
    } = {}) {
        const rand = typeof ExerciseRegistry !== 'undefined'
            ? ExerciseRegistry.createRng(seed)
            : () => Math.random();

        const duelEligible = typeof ExerciseRegistry !== 'undefined'
            ? ExerciseRegistry.getDuelReadyKeysBySubject('vn')
            : ['vn_listen_letter', 'vn_tone_match'];

        let modePool = (Array.isArray(selectedModes) ? selectedModes : []).filter(m => duelEligible.includes(m));
        if (!modePool.length) {
            const st = setupTab === 'roadmap' ? getStageById(stageId) : null;
            modePool = (st && Array.isArray(st.duelModes) && st.duelModes.length)
                ? st.duelModes.filter(m => duelEligible.includes(m))
                : duelEligible;
        }

        // Chính sách âm thanh Parallel: ưu tiên các dạng trực quan bằng tranh/chữ để 2 bên không xung đột TTS
        if (battleFormat === 'parallel') {
            const visualOnly = modePool.filter(m => VISUAL_PRIORITY_DUEL_MODES.includes(m));
            if (visualOnly.length) {
                modePool = visualOnly;
            }
        }

        let pickPool = modePool;
        if (modePool.length > 1 && lastMode) {
            const noRepeat = modePool.filter(m => m !== lastMode);
            if (noRepeat.length) pickPool = noRepeat;
        }
        const modeKey = pickPool[Math.floor(rand() * pickPool.length)] || duelEligible[0];

        return {
            num: 1,
            subject: 'vn',
            modeKey,
            stageId: setupTab === 'roadmap' ? stageId : null,
            vnScope: setupTab === 'free' ? (freeScopeKey || 'all_available') : null,
            vnCustomSymbols: setupTab === 'free' && Array.isArray(customSymbols) ? [...customSymbols] : [],
            themeIdx: Math.floor(rand() * 10),
            obsIdx: Math.floor(rand() * 10),
            variantSeed: Math.floor(rand() * 10000) + 1,
            levelNumbers: [1, 2, 3, 4, 5]
        };
    }

    return {
        getUnits,
        getStageById,
        getStagesByUnit,
        isStageAvailable,
        getNextStageAfter,
        getScopeInfo,
        isScopeAvailable,
        buildStageTasks,
        buildAdditionalPracticeTasks,
        buildFreePickTasks,
        createDuelTask
    };
})();
