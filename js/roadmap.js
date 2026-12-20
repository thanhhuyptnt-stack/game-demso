/* =========================================================================
 * CẤU HÌNH LỘ TRÌNH MATH K TRỌN BỘ 120 BÀI (UNIT 1 + UNIT 2 + UNIT 3)
 * ========================================================================= */
const ROADMAP_UNITS = [
    {
        unit: 1,
        icon: '🌱',
        shortLabel: 'Unit 1',
        title: 'Unit 1: Chặng 1–5',
        subtitle: 'Số 0–20, Khung 10, Thanh chục, Cộng sơ khai & Hình 2D (L1–40)',
        available: true
    },
    {
        unit: 2,
        icon: '🌈',
        shortLabel: 'Unit 2',
        title: 'Unit 2: Chặng 6–9',
        subtitle: 'Số 20–100, Đồng hồ, Lịch, Biểu đồ & Quy luật (L41–80)',
        available: true
    },
    {
        unit: 3,
        icon: '👑',
        shortLabel: 'Unit 3',
        title: 'Unit 3: Chặng 10–13',
        subtitle: 'Đếm cách 2/5, Chẵn–Lẻ, Phép trừ, Hình 3D & Tiền xu (L81–120)',
        available: true
    }
];

const ROADMAP_STAGES = [
    {
        id: 'u1_s1',
        unit: 1,
        stageNumber: 1,
        isAssessment: false,
        icon: '🌱',
        title: 'Chặng 1: Số 1–5, Khung 10 ô & Không gian',
        shortTitle: 'Chặng 1 • Số 1–5 & Khung 10',
        lessonsLabel: 'Lessons 1–6',
        bookPages: 'tr. 2–13',
        skillTag: 'Số 1–5 • 8 dạng nền tảng',
        description: 'Đếm hình, Khung 10 ô, trồng hoa & tô lá, tìm trong tranh, nhiều–ít, thứ tự 1–2–3 & vị trí không gian.',
        defaultLevelKey: '1-5',
        defaultNumbers: [1, 2, 3, 4, 5],
        defaultQuestionCount: 6,
        modes: [
            'classic',
            'ten_frame_count',
            'ten_frame_make',
            'make_quantity',
            'scene_count',
            'compare_more_less',
            'order_sequence',
            'position_spatial'
        ],
        reviewModes: [],
        duelModes: [
            'classic',
            'ten_frame_count',
            'ten_frame_make',
            'make_quantity',
            'scene_count',
            'compare_more_less',
            'order_sequence',
            'position_spatial'
        ],
        rewardBadge: '🌱 Nhà Thám Hiểm Nền Tảng'
    },
    {
        id: 'u1_s2',
        unit: 1,
        stageNumber: 2,
        isAssessment: false,
        icon: '🌿',
        title: 'Chặng 2: Số 6–11, Tìm Cặp, Thứ Tự & Thanh Chục',
        shortTitle: 'Chặng 2 • Thanh chục & Dấu +',
        lessonsLabel: 'Lessons 7–14',
        bookPages: 'tr. 14–27',
        skillTag: 'Số 1–11 • 6 dạng + Thưởng',
        description: 'Tìm cặp giống hệt, số thứ tự 1st–5th, Thanh chục 10 ô, đếm nối tiếp từ 6/10, làm quen dấu +, = và điền số khuyết.',
        defaultLevelKey: 'custom',
        defaultNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        defaultQuestionCount: 8,
        modes: [
            'matching_pairs',
            'ordinal_numbers',
            'ten_sticks',
            'count_on_group',
            'addition_basic',
            'order_sequence'
        ],
        reviewModes: ['classic', 'ten_frame_count'],
        duelModes: [
            'matching_pairs',
            'ordinal_numbers',
            'ten_sticks',
            'count_on_group',
            'addition_basic'
        ],
        rewardBadge: '🌿 Nhà Thám Hiểm Thanh Chục'
    },
    {
        id: 'u1_s3',
        unit: 1,
        stageNumber: 3,
        isAssessment: false,
        icon: '🌻',
        title: 'Chặng 3: Số 0 & 12, Cộng Ngang & Gạch Đếm',
        shortTitle: 'Chặng 3 • Số 0, Cộng & Gạch đếm',
        lessonsLabel: 'Lessons 15–24',
        bookPages: 'tr. 28–45',
        skillTag: 'Số 0–12 • Cộng, Gạch đếm, 4 cách',
        description: 'Hiểu số 0 & cộng với 0, phép cộng ngang có hình, gạch đếm tự bó 5, đa biểu diễn 4 cách & tòa nhà 10 ô.',
        defaultLevelKey: '0-12',
        defaultNumbers: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        defaultQuestionCount: 8,
        modes: [
            'addition_basic',
            'tally_marks',
            'multi_rep_number',
            'ten_sticks',
            'count_on_group',
            'classic',
            'scene_count'
        ],
        reviewModes: ['ten_frame_count', 'ordinal_numbers'],
        duelModes: [
            'addition_basic',
            'tally_marks',
            'multi_rep_number',
            'ten_sticks',
            'count_on_group'
        ],
        rewardBadge: '🌻 Bậc Thầy Gạch Đếm & Phép Cộng'
    },
    {
        id: 'u1_s4',
        unit: 1,
        stageNumber: 4,
        isAssessment: false,
        icon: '🌼',
        title: 'Chặng 4: Số Teen 13–19, 7 Thứ, Trục Số & Tạo 5',
        shortTitle: 'Chặng 4 • 13–19, 7 Thứ & Trục số',
        lessonsLabel: 'Lessons 25–30',
        bookPages: 'tr. 46–57',
        skillTag: 'Số 0–19 • Trục số, Tạo 5, ±1',
        description: 'Cấu tạo 13–19 (10+?), 7 thứ trong tuần, chú ếch nhảy trục số, các cách tạo thành 5 & thêm 1 / bớt 1.',
        defaultLevelKey: 'custom',
        defaultNumbers: [0, 1, 2, 3, 4, 5, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
        defaultQuestionCount: 8,
        modes: [
            'ten_sticks',
            'days_of_week',
            'number_line_hop',
            'number_bonds',
            'one_more_less',
            'count_on_group',
            'addition_basic'
        ],
        reviewModes: ['tally_marks', 'order_sequence'],
        duelModes: [
            'ten_sticks',
            'days_of_week',
            'number_line_hop',
            'number_bonds',
            'one_more_less',
            'count_on_group'
        ],
        rewardBadge: '🌼 Hiệp Sĩ Trục Số Tuổi Teen'
    },
    {
        id: 'u1_s5',
        unit: 1,
        stageNumber: 5,
        isAssessment: false,
        icon: '👑',
        title: 'Chặng 5: Hình 2D, Tách–Gộp, Chục–Đơn vị & Đo Dài',
        shortTitle: 'Chặng 5 • Hình 2D, Bonds & Đo dài',
        lessonsLabel: 'Lessons 31–38',
        bookPages: 'tr. 58–73',
        skillTag: 'Số 0–19 • Hình 2D, Chục–Đơn vị',
        description: 'Hình 2D & Origami, lưới chấm 3×3, tách–gộp Whole/Part & tạo 4, cộng dọc & Kangaroo Hop, bảng Chục–Đơn vị & đo chấm.',
        defaultLevelKey: 'custom',
        defaultNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 11, 12, 13, 14, 15, 16, 17, 18, 19],
        defaultQuestionCount: 10,
        modes: [
            'shapes_spatial',
            'number_bonds',
            'place_value_teens',
            'measure_length',
            'number_line_hop',
            'addition_basic',
            'one_more_less'
        ],
        reviewModes: ['days_of_week', 'tally_marks'],
        duelModes: [
            'shapes_spatial',
            'number_bonds',
            'place_value_teens',
            'measure_length',
            'number_line_hop',
            'one_more_less'
        ],
        rewardBadge: '👑 Thủ Lĩnh Hình Học & Tách–Gộp'
    },
    {
        id: 'u1_bonus',
        unit: 1,
        stageNumber: 5.5,
        isAssessment: false,
        isBonusStage: true,
        icon: '🧩',
        title: 'Góc Thưởng Unit 1: Tô Màu Theo Số & Mê Cung Số',
        shortTitle: 'Góc Thưởng • Tô màu & Mê cung',
        lessonsLabel: 'L12, L13, L26, L34',
        bookPages: 'tr. 23, 25, 49, 65',
        skillTag: 'Mini-game thư giãn • Về Lâu Đài',
        description: 'Tô màu sa mạc xương rồng theo số 1–5 và vượt mê cung đường số 1–11 & 12–19 để giải cứu kho báu!',
        defaultLevelKey: '1-10',
        defaultNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        defaultQuestionCount: 4,
        modes: ['bonus_puzzles'],
        reviewModes: [],
        duelModes: [],
        rewardBadge: '🎨 Nghệ Sĩ Mê Cung Hoàng Gia'
    },
    {
        id: 'u1_assess',
        unit: 1,
        stageNumber: 6,
        isAssessment: true,
        icon: '🏆',
        title: 'Cổng Kiểm Tra Unit 1 (Lessons 39–40)',
        shortTitle: '🏆 Kiểm tra Unit 1 (6 kỹ năng)',
        lessonsLabel: 'Lessons 39–40',
        bookPages: 'tr. 74–76',
        skillTag: 'Số 0–20 • 6 chuẩn đầu ra + Ôn cam',
        description: 'Kiểm tra tổng hợp 6 chuẩn Unit 1 (Viết 1–11, Cộng, Gạch đếm, ±1 dải 12–20, Đếm 1–80 cùng bố mẹ, 7 Thứ) — tự tạo vòng Ôn bổ sung cho phần sai!',
        defaultLevelKey: '0-20',
        defaultNumbers: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
        defaultQuestionCount: 10,
        modes: ['classic', 'addition_basic', 'tally_marks', 'one_more_less', 'oral_count_80', 'days_of_week'],
        reviewModes: [],
        duelModes: ['addition_basic', 'tally_marks', 'one_more_less', 'days_of_week', 'place_value_teens', 'number_bonds'],
        rewardBadge: '🏆 Quán Quân Chinh Phục Unit 1 Math K!',
        assessmentCategories: [
            {
                key: 'u1_write_1_11',
                label: '1. Nhận biết & Tập viết số 1–11',
                practiceModes: ['classic', 'ten_sticks'],
                practiceNums: [4, 6, 7, 8, 9, 10, 11]
            },
            {
                key: 'u1_add_basic',
                label: '2. Phép cộng cơ bản (0+2, 3+2, 4+1, 1+3)',
                practiceModes: ['addition_basic'],
                practiceNums: [2, 3, 4, 5]
            },
            {
                key: 'u1_tally_5',
                label: '3. Gạch đếm đến 5 (Tally Marks)',
                practiceModes: ['tally_marks'],
                practiceNums: [2, 3, 4, 5]
            },
            {
                key: 'u1_teens_pm1',
                label: '4. Số 12–20 & Thêm 1 / Bớt 1',
                practiceModes: ['one_more_less', 'place_value_teens'],
                practiceNums: [12, 13, 14, 15, 16, 17, 18, 19]
            },
            {
                key: 'u1_oral_80',
                label: '5. Đếm miệng 1–80 cùng Bố/Mẹ',
                practiceModes: ['oral_count_80'],
                practiceNums: [10, 20]
            },
            {
                key: 'u1_days_week',
                label: '6. Thứ tự 7 ngày trong tuần',
                practiceModes: ['days_of_week'],
                practiceNums: [1, 2, 3, 4, 5, 6, 7]
            }
        ]
    },
    /* =================== UNIT 2: CHẶNG 6 → CHẶNG 9 + KIỂM TRA (LESSONS 41–80) =================== */
    {
        id: 'u2_s6',
        unit: 2,
        stageNumber: 6,
        isAssessment: false,
        icon: '🌾',
        title: 'Chặng 6: Gạch Đếm 10, Số 20–40, Tam Giác, Bảng Trăm & Phân Loại',
        shortTitle: 'Chặng 6 • Bảng trăm, Cách 10 & Phân loại',
        lessonsLabel: 'Lessons 41–50',
        bookPages: 'tr. 78–95',
        skillTag: 'Đọc 0–100 • Viết 0–19 • 8 dạng',
        description: 'Gạch đếm đến 10 (2 bó 5), bản đồ số 20–40, săn Tam giác chuẩn vs hình bẫy, Bảng trăm 1–100, ném đá cách 10, bảng phấn Chục–Đơn vị, thứ tự 1st–6th & phân loại Màu/Hình.',
        defaultLevelKey: '0-20',
        defaultNumbers: [4, 6, 7, 8, 9, 10, 12, 14, 16, 18, 19],
        defaultQuestionCount: 8,
        modes: [
            'tally_marks',
            'large_numbers_id',
            'shapes_spatial',
            'hundreds_chart',
            'skip_counting_10s',
            'place_value_chalkboard',
            'ordinal_numbers',
            'sorting_classify'
        ],
        reviewModes: ['addition_basic', 'one_more_less', 'bonus_puzzles'],
        duelModes: [
            'tally_marks',
            'large_numbers_id',
            'shapes_spatial',
            'hundreds_chart',
            'skip_counting_10s',
            'place_value_chalkboard',
            'ordinal_numbers',
            'sorting_classify'
        ],
        rewardBadge: '🌾 Nhà Thám Hiểm Bảng Trăm 1–100'
    },
    {
        id: 'u2_s7',
        unit: 2,
        stageNumber: 7,
        isAssessment: false,
        icon: '⏰',
        title: 'Chặng 7: Đồng Hồ Giờ Đúng, Số 20, Trái–Phải, Lời Văn & Bằng (=, ≠)',
        shortTitle: 'Chặng 7 • Đồng hồ, Trái–Phải & = / ≠',
        lessonsLabel: 'Lessons 51–62',
        bookPages: 'tr. 96–124',
        skillTag: 'Viết 0–20 • Đồng hồ & Toán lời văn',
        description: 'Mặt đồng hồ 1–12, đọc & xoay kim giờ đúng X:00, tập viết số 20, mẹo tay trái chữ L, toán cộng có lời văn Kate–Sarah & Caleb, ghép Pattern Blocks và Bằng (=) / Không bằng (≠).',
        defaultLevelKey: '0-20',
        defaultNumbers: [3, 5, 8, 10, 12, 15, 17, 18, 19, 20],
        defaultQuestionCount: 8,
        modes: [
            'clock_time',
            'right_and_left',
            'addition_stories',
            'pattern_blocks',
            'equal_not_equal',
            'large_numbers_id',
            'one_more_less'
        ],
        reviewModes: ['addition_basic', 'skip_counting_10s', 'bonus_puzzles'],
        duelModes: [
            'clock_time',
            'right_and_left',
            'addition_stories',
            'pattern_blocks',
            'equal_not_equal',
            'large_numbers_id',
            'one_more_less'
        ],
        rewardBadge: '⏰ Bậc Thầy Đồng Hồ & Cán Cân Phép Thuật'
    },
    {
        id: 'u2_s8',
        unit: 2,
        stageNumber: 8,
        isAssessment: false,
        icon: '🚀',
        title: 'Chặng 8: Đếm Ngược 10→1, Quy Luật Lặp, Số 40–60 & Tách–Gộp 6, 7',
        shortTitle: 'Chặng 8 • Tên lửa 10→1 & Quy luật lặp',
        lessonsLabel: 'Lessons 63–71',
        bookPages: 'tr. 125–143',
        skillTag: 'Số 40–60 • Đếm ngược & Quy luật',
        description: 'Phóng tên lửa đếm ngược 10→1, quy luật màu/hình AB–ABC–ABB–AAB & tìm khối lặp gốc, bản đồ Hawaii 40–60, bảng phấn Chục–Đơn vị nâng cao, tách số 6–7 nhiều cách & xếp hàng động.',
        defaultLevelKey: '0-20',
        defaultNumbers: [2, 4, 6, 7, 8, 10, 15, 18, 19, 20],
        defaultQuestionCount: 8,
        modes: [
            'counting_backward',
            'patterns_visual',
            'large_numbers_id',
            'place_value_chalkboard',
            'ordinal_numbers',
            'number_bonds',
            'clock_time',
            'right_and_left'
        ],
        reviewModes: ['hundreds_chart', 'addition_basic', 'shapes_spatial'],
        duelModes: [
            'counting_backward',
            'patterns_visual',
            'large_numbers_id',
            'place_value_chalkboard',
            'ordinal_numbers',
            'number_bonds',
            'clock_time',
            'right_and_left'
        ],
        rewardBadge: '🚀 Phi Hành Gia Quy Luật Vũ Trụ'
    },
    {
        id: 'u2_s9',
        unit: 2,
        stageNumber: 9,
        isAssessment: false,
        icon: '📊',
        title: 'Chặng 9: Lịch, Biểu Đồ, Tìm Cặp 3 Tiêu Chí, Ước Lượng & Cộng Dọc Domino',
        shortTitle: 'Chặng 9 • Lịch, Biểu đồ & Domino dọc',
        lessonsLabel: 'Lessons 72–78',
        bookPages: 'tr. 144–157',
        skillTag: 'Biểu đồ, Ước lượng & Cộng dọc ≤ 10',
        description: 'Lịch tháng & Hôm nay–Hôm qua, đọc biểu đồ ngang Cá & dựng biểu đồ cột San hô, khớp 3 tiêu chí Màu–Hình–Cỡ, ước lượng nhanh, phép cộng đặt tính dọc Domino & quy luật số lặp.',
        defaultLevelKey: '0-20',
        defaultNumbers: [2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20],
        defaultQuestionCount: 10,
        modes: [
            'calendar_basic',
            'bar_graphs',
            'matching_pairs',
            'estimating_quantity',
            'vertical_addition_domino',
            'number_patterns',
            'large_numbers_id'
        ],
        reviewModes: ['place_value_chalkboard', 'clock_time', 'tally_marks', 'addition_basic'],
        duelModes: [
            'calendar_basic',
            'bar_graphs',
            'matching_pairs',
            'estimating_quantity',
            'vertical_addition_domino',
            'number_patterns',
            'large_numbers_id'
        ],
        rewardBadge: '📊 Nhà Khoa Học Dữ Liệu & Domino'
    },
    {
        id: 'u2_assess',
        unit: 2,
        stageNumber: 10,
        isAssessment: true,
        icon: '🏆',
        title: 'Cổng Kiểm Tra Unit 2 (Lessons 79–80)',
        shortTitle: '🏆 Kiểm tra Unit 2 (8 kỹ năng)',
        lessonsLabel: 'Lessons 79–80',
        bookPages: 'tr. 158–160',
        skillTag: 'Số 0–100 • 8 chuẩn đầu ra + Ôn cam L80',
        description: 'Kiểm tra tổng hợp 8 chuẩn Unit 2 (Trái–Phải, 8 hình màu 20–62, Viết 20 & Đếm 80–100, Số chẵn gợi ý, Bảng Chục–Đơn vị 31/13, Thứ tự 1st–5th, Đặt kim 3:00 & Cộng dọc 3+3, 6+4)!',
        defaultLevelKey: '0-20',
        defaultNumbers: [0, 2, 3, 4, 5, 6, 8, 10, 13, 15, 20],
        defaultQuestionCount: 14,
        modes: ['right_and_left', 'u2_assess_oral', 'classic', 'tally_marks', 'skip_counting_10s', 'counting_backward', 'place_value_chalkboard', 'ordinal_numbers', 'clock_time', 'vertical_addition_domino'],
        reviewModes: [],
        duelModes: ['right_and_left', 'place_value_chalkboard', 'clock_time', 'vertical_addition_domino', 'counting_backward', 'skip_counting_10s', 'patterns_visual', 'bar_graphs'],
        rewardBadge: '🏆 Quán Quân Chinh Phục Unit 2 Math K!',
        practiceLessonLabel: 'Lesson 80',
        assessmentCategories: [
            {
                key: 'u2_left_right',
                label: '1. Oral — Phân biệt Trái & Phải',
                practiceModes: ['right_and_left'],
                practiceNums: [1, 2]
            },
            {
                key: 'u2_shapes_nums_62',
                label: '2. Oral — 8 Hình 2D, Màu sắc & Số 20–62',
                practiceModes: ['u2_assess_oral'],
                practiceNums: [20, 58]
            },
            {
                key: 'u2_oral_20_100',
                label: '3. Oral — Viết 20, 10 gạch, Cách 10, 10→1 & Đếm 80–100',
                practiceModes: ['tally_marks', 'skip_counting_10s'],
                practiceNums: [10, 20]
            },
            {
                key: 'u2_even_intro',
                label: '4. Oral — Làm quen Số chẵn (gợi ý 0, 2, 4, 6, 8)',
                practiceModes: ['u2_assess_oral'],
                practiceNums: [2]
            },
            {
                key: 'u2_place_value',
                label: '5. Viết — Hàng Chục & Đơn vị (bẫy đảo số 31/13, 20/12)',
                practiceModes: ['place_value_chalkboard'],
                practiceNums: [20, 13]
            },
            {
                key: 'u2_ordinal',
                label: '6. Viết — Số thứ tự 1st–5th',
                practiceModes: ['ordinal_numbers'],
                practiceNums: [2, 4, 5]
            },
            {
                key: 'u2_clock_hands',
                label: '7. Viết — Đặt kim Đồng hồ giờ đúng (3:00 / 6:00)',
                practiceModes: ['clock_time'],
                practiceNums: [6]
            },
            {
                key: 'u2_vertical_add',
                label: '8. Viết — Phép cộng đặt tính dọc (3+3, 6+4 / 4+2, 3+5)',
                practiceModes: ['vertical_addition_domino'],
                practiceNums: [6, 8]
            }
        ]
    },
    /* =================== UNIT 3: CHẶNG 10 → CHẶNG 13 + TỐT NGHIỆP MATH K (L81–120) =================== */
    {
        id: 'u3_s10',
        unit: 3,
        stageNumber: 10,
        isAssessment: false,
        icon: '⚖️',
        title: 'Chặng 10: Đếm Cách 2, Chẵn–Lẻ, Nặng–Nhẹ, Cộng Gấp Đôi & Xu 1/5',
        shortTitle: 'Chặng 10 • Cách 2, Chẵn–Lẻ & Gấp đôi',
        lessonsLabel: 'Lessons 81–91',
        bookPages: 'tr. 162–183',
        skillTag: 'Số 60–80 • Đếm ngược 20→1 • 8 dạng',
        description: 'Đếm cách 2 (2→20), nối chấm mở tranh, so sánh số tới 80, cân nặng–nhẹ, Số Chẵn & Lẻ, cộng gấp đôi 1+1→4+4, xu 1/5, Lịch Ngày mai, bản đồ Tàu–Phà 60–80 & đếm ngược 20→1.',
        defaultLevelKey: '0-20',
        defaultNumbers: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
        defaultQuestionCount: 8,
        modes: [
            'skip_counting_2s',
            'compare_numbers_u3',
            'heavier_lighter',
            'even_and_odd',
            'doubles_addition',
            'coins_money',
            'large_numbers_id',
            'counting_backward'
        ],
        reviewModes: ['calendar_basic', 'dot_to_dot', 'vertical_addition_domino'],
        duelModes: [
            'skip_counting_2s',
            'compare_numbers_u3',
            'heavier_lighter',
            'even_and_odd',
            'doubles_addition',
            'coins_money',
            'large_numbers_id',
            'counting_backward'
        ],
        rewardBadge: '⚖️ Hiệp Sĩ Chẵn–Lẻ & Gấp Đôi'
    },
    {
        id: 'u3_s11',
        unit: 3,
        stageNumber: 11,
        isAssessment: false,
        icon: '➖',
        title: 'Chặng 11: Đếm Cách 5, Phép Trừ, Đồng 10, Chia Đôi (1/2) & Đo cm/in',
        shortTitle: 'Chặng 11 • Cách 5, Phép trừ & Chia đôi',
        lessonsLabel: 'Lessons 92–102',
        bookPages: 'tr. 184–205',
        skillTag: 'Phép trừ 0–6 • Chia đôi & Đo thước',
        description: 'Đếm nhảy cách 5 (5→50/100), Phép trừ gạch bỏ tổ chim / 5 ngón / trừ với 0, đồng 10 xu/Dime, chia đôi 1 vật & chia đều nhóm cho 2 bạn, đo thước cm & inch, tách số 8–9 & thang 6 bậc.',
        defaultLevelKey: '0-20',
        defaultNumbers: [1, 2, 3, 4, 5, 6, 8, 9, 10],
        defaultQuestionCount: 8,
        modes: [
            'skip_counting_5s',
            'subtraction_basic',
            'coins_money',
            'dividing_in_half',
            'measure_standard',
            'number_bonds',
            'ordinal_numbers'
        ],
        reviewModes: ['dot_to_dot', 'heavier_lighter', 'even_and_odd'],
        duelModes: [
            'skip_counting_5s',
            'subtraction_basic',
            'coins_money',
            'dividing_in_half',
            'measure_standard',
            'ordinal_numbers'
        ],
        rewardBadge: '➖ Bậc Thầy Phép Trừ & Chia Đôi 1/2'
    },
    {
        id: 'u3_s12',
        unit: 3,
        stageNumber: 12,
        isAssessment: false,
        icon: '🧊',
        title: 'Chặng 12: Tạo Thành 10, Thể Tích, Hình 2D–3D, Hình Cầu & 4 Mùa',
        shortTitle: 'Chặng 12 • Tạo 10, Hình 3D & 4 Mùa',
        lessonsLabel: 'Lessons 103–111',
        bookPages: 'tr. 206–227',
        skillTag: 'Tạo 10 • Hình 3D • Số 80–100 & Trục 23',
        description: 'Ngôi nhà 10 cửa sổ & 10 ngón tay tạo 10, Hồ Trượt Băng phép trừ, Thể tích chất lỏng, Hình 2D phẳng vs 3D khối nổi + Săn Hình cầu, 4 Mùa Xuân–Hạ–Thu–Đông, đường bay 80–100 & nhảy trục tới 23.',
        defaultLevelKey: '0-20',
        defaultNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        defaultQuestionCount: 10,
        modes: [
            'making_10',
            'comparing_volume',
            'shapes_2d_3d',
            'seasons_year',
            'subtraction_basic',
            'number_line_hop',
            'large_numbers_id'
        ],
        reviewModes: ['dot_to_dot', 'measure_standard', 'calendar_basic'],
        duelModes: [
            'making_10',
            'comparing_volume',
            'shapes_2d_3d',
            'seasons_year',
            'subtraction_basic',
            'large_numbers_id'
        ],
        rewardBadge: '🧊 Kiến Trúc Sư Tạo 10 & Khối 3D'
    },
    {
        id: 'u3_s13',
        unit: 3,
        stageNumber: 13,
        isAssessment: false,
        icon: '🦋',
        title: 'Chặng 13: Toán Trừ Lời Văn, Đối Xứng, AM/PM, Quầy Nước Chanh & Lịch',
        shortTitle: 'Chặng 13 • Đối xứng, AM/PM & Nước chanh',
        lessonsLabel: 'Lessons 112–118',
        bookPages: 'tr. 228–247',
        skillTag: 'Tổng hợp toàn khóa Math K 0–100',
        description: 'Toán trừ có lời văn khủng long Will, tính Đối xứng gương & cánh bọ rùa, Đồng hồ AM/PM ngày–đêm, thanh toán Quầy nước chanh, đọc cột Thứ trên lịch & quy luật kép Hình+Màu.',
        defaultLevelKey: '0-20',
        defaultNumbers: [2, 4, 6, 8, 10, 12, 15, 18, 19, 20],
        defaultQuestionCount: 10,
        modes: [
            'subtraction_stories',
            'symmetry_mirror',
            'clock_time',
            'coins_money',
            'calendar_basic',
            'patterns_visual',
            'one_more_less'
        ],
        reviewModes: ['counting_backward', 'subtraction_basic', 'dividing_in_half'],
        duelModes: [
            'subtraction_stories',
            'symmetry_mirror',
            'clock_time',
            'coins_money',
            'patterns_visual',
            'counting_backward'
        ],
        rewardBadge: '🦋 Ngôi Sao Lễ Diễu Hành Math K'
    },
    {
        id: 'u3_assess',
        unit: 3,
        stageNumber: 14,
        isAssessment: true,
        isFinalCourseAssessment: true,
        icon: '🎓',
        title: 'Cổng Tốt Nghiệp Cuối Khóa Math K (Lessons 119–120)',
        shortTitle: '🎓 Tốt nghiệp Math K (9 chuẩn + Math 1)',
        lessonsLabel: 'Lessons 119–120',
        bookPages: 'tr. 248–253',
        skillTag: 'Toàn khóa 0–100 • 4 Trụ cột lên Lớp 1',
        description: 'Đánh giá toàn diện cuối khóa Math K (9 hạng mục chuẩn + 4 Trụ cột sẵn sàng lên Math 1: Đếm 1–100, Cộng 1 chữ số, Đếm cách 2 tới 10 & Màu sắc) để mở khóa Vương Miện Tốt Nghiệp 🎓👑!',
        defaultLevelKey: '0-20',
        defaultNumbers: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 19, 20],
        defaultQuestionCount: 16,
        modes: ['u3_assess_oral', 'skip_counting_5s', 'coins_money', 'clock_time', 'ordinal_numbers', 'subtraction_basic', 'shapes_2d_3d', 'even_and_odd', 'comparing_volume', 'doubles_addition', 'addition_basic', 'one_more_less', 'skip_counting_2s'],
        reviewModes: [],
        duelModes: ['skip_counting_2s', 'skip_counting_5s', 'even_and_odd', 'subtraction_basic', 'shapes_2d_3d', 'comparing_volume', 'doubles_addition', 'making_10', 'symmetry_mirror'],
        rewardBadge: '🎓👑 VƯƠNG MIỆN TỐT NGHIỆP MATH K — SẴN SÀNG LÊN LỚP 1!',
        practiceLessonLabel: 'Lesson 120',
        readinessPillars: [
            { label: '1. Đếm thành thạo 1 → 100', catKeys: ['u3_oral_core'] },
            { label: '2. Phép cộng các số 1 chữ số', catKeys: ['u3_doubles_add'] },
            { label: '3. Đếm nhảy cách 2 đến 10', catKeys: ['u3_pm1_count2s'] },
            { label: '4. Nhận biết màu sắc cơ bản', catKeys: ['u3_oral_core'] }
        ],
        assessmentCategories: [
            {
                key: 'u3_oral_core',
                label: '1. Oral — Màu sắc, Hình 20–97, Đếm 1–100, Cách 5 & Đồng xu',
                practiceModes: ['u3_assess_oral', 'skip_counting_5s', 'coins_money'],
                practiceNums: [20, 58, 97]
            },
            {
                key: 'u3_clock_hour',
                label: '2. Đọc Đồng hồ giờ đúng (Analog ↔ Digital)',
                practiceModes: ['clock_time'],
                practiceNums: [6, 8, 10]
            },
            {
                key: 'u3_ordinal',
                label: '3. Số thứ tự (Ordinal Numbers 1st–6th)',
                practiceModes: ['ordinal_numbers'],
                practiceNums: [2, 4, 5, 6]
            },
            {
                key: 'u3_subtraction',
                label: '4. Phép trừ gạch bỏ (5−4, 4−1, 6−1 / L120: 3−1, 5−0, 4−3)',
                practiceModes: ['subtraction_basic'],
                practiceNums: [1, 2, 5]
            },
            {
                key: 'u3_shapes_2d3d',
                label: '5. Phân biệt Hình 2D phẳng & Khối 3D nổi',
                practiceModes: ['shapes_2d_3d'],
                practiceNums: [1, 2]
            },
            {
                key: 'u3_even_odd',
                label: '6. Số Chẵn & Số Lẻ (khoanh mọi số chẵn)',
                practiceModes: ['even_and_odd'],
                practiceNums: [2, 8, 10]
            },
            {
                key: 'u3_volume',
                label: '7. So sánh Thể tích chất lỏng (= / ≠ & xếp 1st–3rd)',
                practiceModes: ['comparing_volume'],
                practiceNums: [1, 2, 3]
            },
            {
                key: 'u3_doubles_add',
                label: '8. Cộng dọc Gấp đôi & Cộng ngang (tới 19)',
                practiceModes: ['doubles_addition', 'addition_basic'],
                practiceNums: [4, 6, 8, 19]
            },
            {
                key: 'u3_pm1_count2s',
                label: '9. Thêm/Bớt 1 (19, 14, 12) & Đếm cách 2 đến 10',
                practiceModes: ['one_more_less', 'skip_counting_2s'],
                practiceNums: [12, 14, 19]
            }
        ]
    }
];

function getRoadmapStageById(stageId) {
    if (typeof stageId === 'string' && stageId.startsWith('vn_') && typeof VnRoadmap !== 'undefined') {
        return VnRoadmap.getStageById(stageId);
    }
    return ROADMAP_STAGES.find(s => s.id === stageId) || null;
}

function getRoadmapStagesByUnit(unit = 1, subject = 'math') {
    if (subject === 'vn' && typeof VnRoadmap !== 'undefined') {
        return VnRoadmap.getStagesByUnit(unit);
    }
    return ROADMAP_STAGES.filter(s => s.unit === unit);
}

// Xây dựng danh sách câu hỏi có tỉ lệ ôn xoắn ốc ~20% cho 1 Chặng hoặc bộ câu chuẩn cho Cổng Kiểm Tra Unit 1
function buildRoadmapStageTasks(stageCfg, targetCount, orderMode) {
    if (stageCfg && typeof stageCfg.id === 'string' && stageCfg.id.startsWith('vn_') && typeof VnRoadmap !== 'undefined') {
        return VnRoadmap.buildStageTasks(stageCfg, targetCount, orderMode);
    }
    const baseSeed = Math.floor(Math.random() * 1000);

    // 1. Cổng Kiểm Tra Unit 1 (Lessons 39–40): nạp đúng 6 hạng mục tiêu chuẩn
    if (stageCfg.id === 'u1_assess') {
        const writePairs = [
            { num: 7, modeKey: 'classic', assessmentCat: 'u1_write_1_11', forceTrace: true },
            { num: 11, modeKey: 'ten_sticks', subModeHint: 'ten_stick_read', assessmentCat: 'u1_write_1_11', forceTrace: true }
        ];
        const addPairs = [
            { num: 2, modeKey: 'addition_basic', subModeHint: 'add_assess_plain', customPair: [0, 2], assessmentCat: 'u1_add_basic' },
            { num: 5, modeKey: 'addition_basic', subModeHint: 'add_assess_plain', customPair: [3, 2], assessmentCat: 'u1_add_basic' },
            { num: 4, modeKey: 'addition_basic', subModeHint: 'add_assess_plain', customPair: [1, 3], assessmentCat: 'u1_add_basic' }
        ];
        const tallyPairs = [
            { num: 5, modeKey: 'tally_marks', subModeHint: 'tally_make', assessmentCat: 'u1_tally_5' },
            { num: 4, modeKey: 'tally_marks', subModeHint: 'tally_add', customPair: [2, 2], assessmentCat: 'u1_tally_5' }
        ];
        const pm1Pairs = [
            { num: 13, modeKey: 'one_more_less', subModeHint: 'snowflake_neighbors', assessmentCat: 'u1_teens_pm1', forceTrace: true },
            { num: 18, modeKey: 'one_more_less', subModeHint: 'snowflake_neighbors', assessmentCat: 'u1_teens_pm1', forceTrace: true }
        ];
        const oralItem = { num: 20, modeKey: 'oral_count_80', assessmentCat: 'u1_oral_80' };
        const dayItem = { num: 7, modeKey: 'days_of_week', subModeHint: 'days_next', assessmentCat: 'u1_days_week' };

        const rawItems = [
            ...writePairs,
            ...addPairs,
            ...tallyPairs,
            ...pm1Pairs,
            oralItem,
            dayItem
        ];

        return rawItems.map((item, idx) => ({
            num: item.num,
            isRetry: false,
            obsIdx: (idx * 3 + Math.abs(item.num)) % OBSTACLE_DESIGNS.length,
            themeIdx: pickRandomFreshThemeIdx(),
            modeKey: item.modeKey,
            subModeHint: item.subModeHint || null,
            customPair: item.customPair || null,
            stageId: 'u1_assess',
            assessmentCat: item.assessmentCat,
            forceTrace: Boolean(item.forceTrace),
            variantSeed: baseSeed + idx * 17,
            encounterType: 'normal',
            hazardKey: null,
            witchSpellKey: null
        }));
    }

    // 1B. Cổng Kiểm Tra Unit 2 (Lessons 79–80 — Book p.158–160): nạp đúng 8 hạng mục tiêu chuẩn!
    if (stageCfg.id === 'u2_assess') {
        const rawItems = [
            { num: 1, modeKey: 'right_and_left', subModeHint: 'rl_hand_and_fork', forcedSide: 'right', assessmentCat: 'u2_left_right' },
            { num: 2, modeKey: 'right_and_left', subModeHint: 'rl_scene_relative', forcedSide: 'left', assessmentCat: 'u2_left_right' },
            { num: 58, modeKey: 'u2_assess_oral', subModeHint: 'shape_color_num_8', assessmentCat: 'u2_shapes_nums_62' },
            { num: 20, modeKey: 'classic', assessmentCat: 'u2_oral_20_100', forceTrace: true },
            { num: 10, modeKey: 'tally_marks', subModeHint: 'tally_make_10', assessmentCat: 'u2_oral_20_100' },
            { num: 10, modeKey: 'skip_counting_10s', subModeHint: 'skipping_stones', assessmentCat: 'u2_oral_20_100' },
            { num: 10, modeKey: 'counting_backward', subModeHint: 'rocket_countdown', assessmentCat: 'u2_oral_20_100' },
            { num: 20, modeKey: 'u2_assess_oral', subModeHint: 'oral_count_80_100', assessmentCat: 'u2_oral_20_100' },
            { num: 2, modeKey: 'u2_assess_oral', subModeHint: 'oral_even_preview', assessmentCat: 'u2_even_intro' },
            { num: 31, modeKey: 'place_value_chalkboard', subModeHint: 'pv_assess_mc', customPair: [3, 1], assessmentCat: 'u2_place_value' },
            { num: 41, modeKey: 'place_value_chalkboard', subModeHint: 'pv_assess_mc', customPair: [4, 1], assessmentCat: 'u2_place_value' },
            { num: 4, modeKey: 'ordinal_numbers', subModeHint: 'ordinal_find', assessmentCat: 'u2_ordinal' },
            { num: 3, modeKey: 'clock_time', subModeHint: 'clock_set_hands', forcedHour: 3, assessmentCat: 'u2_clock_hands' },
            { num: 6, modeKey: 'vertical_addition_domino', subModeHint: 'domino_vertical_add', customPair: [3, 3], noDominoHint: true, assessmentCat: 'u2_vertical_add' },
            { num: 10, modeKey: 'vertical_addition_domino', subModeHint: 'domino_vertical_add', customPair: [6, 4], noDominoHint: true, assessmentCat: 'u2_vertical_add' }
        ];

        return rawItems.map((item, idx) => ({
            num: item.num,
            isRetry: false,
            obsIdx: (idx * 3 + Math.abs(item.num)) % OBSTACLE_DESIGNS.length,
            themeIdx: pickRandomFreshThemeIdx(),
            modeKey: item.modeKey,
            subModeHint: item.subModeHint || null,
            customPair: item.customPair || null,
            forcedHour: item.forcedHour || null,
            forcedSide: item.forcedSide || null,
            noDominoHint: Boolean(item.noDominoHint),
            stageId: 'u2_assess',
            assessmentCat: item.assessmentCat,
            forceTrace: Boolean(item.forceTrace),
            variantSeed: baseSeed + idx * 17,
            encounterType: 'normal',
            hazardKey: null,
            witchSpellKey: null
        }));
    }

    // 1C. Cổng Tốt Nghiệp Cuối Khóa Math K (Lessons 119–120 — Book p.248–253): nạp đủ 9 phần chuẩn!
    if (stageCfg.id === 'u3_assess') {
        const rawItems = [
            { num: 97, modeKey: 'u3_assess_oral', subModeHint: 'u3_shape_color_num_8', assessmentCat: 'u3_oral_core' },
            { num: 50, modeKey: 'skip_counting_5s', subModeHint: 'count5s_chart', assessmentCat: 'u3_oral_core' },
            { num: 10, modeKey: 'coins_money', subModeHint: 'coin_identify', assessmentCat: 'u3_oral_core' },
            { num: 20, modeKey: 'u3_assess_oral', subModeHint: 'u3_oral_1_100', assessmentCat: 'u3_oral_core' },
            { num: 8, modeKey: 'clock_time', subModeHint: 'clock_read_to_digital', forcedHour: 8, assessmentCat: 'u3_clock_hour' },
            { num: 5, modeKey: 'ordinal_numbers', subModeHint: 'ordinal_find', assessmentCat: 'u3_ordinal' },
            { num: 1, modeKey: 'subtraction_basic', subModeHint: 'sub_crossout', customPair: [5, 4], assessmentCat: 'u3_subtraction' },
            { num: 5, modeKey: 'subtraction_basic', subModeHint: 'sub_crossout', customPair: [6, 1], assessmentCat: 'u3_subtraction' },
            { num: 2, modeKey: 'shapes_2d_3d', subModeHint: 'sort_2d_3d', assessmentCat: 'u3_shapes_2d3d' },
            { num: 8, modeKey: 'even_and_odd', subModeHint: 'even_odd_sort', customNums: [8, 6, 5, 10, 0, 12, 2, 3], forceEven: true, assessmentCat: 'u3_even_odd' },
            { num: 1, modeKey: 'comparing_volume', subModeHint: 'volume_eq_neq', assessmentCat: 'u3_volume' },
            { num: 2, modeKey: 'comparing_volume', subModeHint: 'volume_rank_3', assessmentCat: 'u3_volume' },
            { num: 6, modeKey: 'doubles_addition', subModeHint: 'doubles_vertical', customPair: [3, 3], noDominoHint: true, assessmentCat: 'u3_doubles_add' },
            { num: 7, modeKey: 'addition_basic', subModeHint: 'add_assess_plain', customPair: [4, 3], assessmentCat: 'u3_doubles_add' },
            { num: 19, modeKey: 'one_more_less', subModeHint: 'snowflake_neighbors', assessmentCat: 'u3_pm1_count2s' },
            { num: 6, modeKey: 'skip_counting_2s', subModeHint: 'count2s_assess_10', assessmentCat: 'u3_pm1_count2s' }
        ];

        return rawItems.map((item, idx) => ({
            num: item.num,
            isRetry: false,
            obsIdx: (idx * 3 + Math.abs(item.num)) % OBSTACLE_DESIGNS.length,
            themeIdx: pickRandomFreshThemeIdx(),
            modeKey: item.modeKey,
            subModeHint: item.subModeHint || null,
            customPair: item.customPair || null,
            customNums: item.customNums || null,
            forceEven: item.forceEven,
            forcedHour: item.forcedHour || null,
            noDominoHint: Boolean(item.noDominoHint),
            stageId: 'u3_assess',
            assessmentCat: item.assessmentCat,
            forceTrace: Boolean(item.forceTrace),
            variantSeed: baseSeed + idx * 17,
            encounterType: 'normal',
            hazardKey: null,
            witchSpellKey: null
        }));
    }

    // 2. Chặng thường: 75-80% kiến thức chính của Chặng + 20-25% ôn xoắn ốc (reviewModes)
    const count = clampQuestionCount(targetCount || stageCfg.defaultQuestionCount || 8);
    const nums = buildNumberSequenceForQueue(stageCfg.defaultNumbers, count, orderMode);

    const primaryPool = stageCfg.modes.filter(m => typeof EXERCISE_MODES !== 'undefined' && EXERCISE_MODES[m]);
    const reviewPool = (stageCfg.reviewModes || []).filter(m => typeof EXERCISE_MODES !== 'undefined' && EXERCISE_MODES[m]);
    const reviewCount = reviewPool.length && count >= 5 ? Math.max(1, Math.round(count * 0.22)) : 0;
    const primaryCount = count - reviewCount;

    const primaryBag = buildExerciseModeBag(primaryCount, primaryPool.length ? primaryPool : ['classic']);
    const reviewBag = reviewCount > 0 ? buildExerciseModeBag(reviewCount, reviewPool) : [];

    // Đan xen các câu Review đều vào giữa hành trình (không dồn cục)
    const finalModes = [];
    let pIdx = 0;
    let rIdx = 0;
    for (let i = 0; i < count; i++) {
        const shouldPlaceReview = rIdx < reviewBag.length && (i === 2 || (reviewCount > 1 && i === Math.floor(count * 0.65)));
        if (shouldPlaceReview) {
            finalModes.push({ modeKey: reviewBag[rIdx++], isReview: true });
        } else if (pIdx < primaryBag.length) {
            finalModes.push({ modeKey: primaryBag[pIdx++], isReview: false });
        } else if (rIdx < reviewBag.length) {
            finalModes.push({ modeKey: reviewBag[rIdx++], isReview: true });
        }
    }

    const rawTasks = nums.map((num, idx) => {
        const entry = finalModes[idx] || { modeKey: primaryPool[0] || 'classic', isReview: false };
        let safeNum = num;
        // Bảo đảm các mode Chặng 1 ôn tập không bị kẹt số quá 10 nếu mode chỉ hỗ trợ 1-10
        if (['ten_frame_count', 'ten_frame_make', 'make_quantity', 'compare_more_less', 'position_spatial'].includes(entry.modeKey)) {
            if (safeNum > 10) safeNum = ((safeNum - 1) % 10) + 1;
            if (safeNum < 1 && entry.modeKey !== 'ten_frame_count') safeNum = 1;
        }
        return {
            num: safeNum,
            isRetry: false,
            isSpiralReview: entry.isReview,
            obsIdx: (((safeNum - 1) + idx) % OBSTACLE_DESIGNS.length + OBSTACLE_DESIGNS.length) % OBSTACLE_DESIGNS.length,
            themeIdx: pickRandomFreshThemeIdx(),
            modeKey: entry.modeKey,
            stageId: stageCfg.id,
            variantSeed: baseSeed + idx * 13
        };
    });

    // Chặng thưởng mini-game không kèm Phù Thủy để bé tô màu / đi mê cung thư giãn
    if (stageCfg.isBonusStage) {
        return rawTasks.map(t => ({
            ...t,
            encounterType: 'normal',
            hazardKey: null,
            witchSpellKey: null
        }));
    }

    return assignJourneyEncounters(rawTasks, stageCfg.defaultNumbers, primaryPool);
}

// Tạo vòng Ôn Bổ Sung màu cam (Lesson 40 hoặc Lesson 80 — Additional Practice) chỉ gồm các hạng mục vừa sai
function buildAdditionalPracticeTasks(assessId, weakKeys) {
    if (typeof assessId === 'string' && assessId.startsWith('vn_') && typeof VnRoadmap !== 'undefined') {
        return VnRoadmap.buildAdditionalPracticeTasks(assessId, weakKeys);
    }
    const stageCfg = getRoadmapStageById(assessId);
    if (!stageCfg || !Array.isArray(stageCfg.assessmentCategories)) return [];
    const baseSeed = Math.floor(Math.random() * 1000);
    const cats = stageCfg.assessmentCategories.filter(c => weakKeys.includes(c.key));
    if (!cats.length) return [];

    const tasks = [];
    const pushTask = (item) => {
        tasks.push({
            num: item.num,
            isRetry: false,
            obsIdx: (tasks.length * 2) % OBSTACLE_DESIGNS.length,
            themeIdx: pickRandomFreshThemeIdx(),
            modeKey: item.modeKey,
            subModeHint: item.subModeHint || null,
            customPair: item.customPair || null,
            customNums: item.customNums || null,
            forceEven: item.forceEven,
            forcedHour: item.forcedHour || null,
            forcedSide: item.forcedSide || null,
            noDominoHint: Boolean(item.noDominoHint),
            stageId: `${assessId}_practice`,
            assessmentCat: item.assessmentCat,
            forceTrace: Boolean(item.forceTrace),
            variantSeed: baseSeed + tasks.length * 19,
            encounterType: 'normal',
            hazardKey: null,
            witchSpellKey: null
        });
    };

    cats.forEach((cat, cIdx) => {
        if (assessId === 'u3_assess') {
            // Đề Ôn Bổ Sung Lesson 120 bám sát Book p.248–253 (3-1, 5-0, 4-3; [9,8,2,12,10,3,5,7]; 12 ±1; 6:00...)
            if (cat.key === 'u3_oral_core') {
                pushTask({ num: 89, modeKey: 'u3_assess_oral', subModeHint: 'u3_shape_color_num_8', assessmentCat: cat.key });
                pushTask({ num: 20, modeKey: 'u3_assess_oral', subModeHint: 'u3_oral_1_100', assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u3_clock_hour') {
                pushTask({ num: 6, modeKey: 'clock_time', subModeHint: 'clock_read_to_digital', forcedHour: 6, assessmentCat: cat.key });
                pushTask({ num: 3, modeKey: 'clock_time', subModeHint: 'clock_read_to_digital', forcedHour: 3, assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u3_ordinal') {
                pushTask({ num: 4, modeKey: 'ordinal_numbers', subModeHint: 'ordinal_find', assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u3_subtraction') {
                pushTask({ num: 2, modeKey: 'subtraction_basic', subModeHint: 'sub_crossout', customPair: [3, 1], assessmentCat: cat.key });
                pushTask({ num: 5, modeKey: 'subtraction_basic', subModeHint: 'sub_crossout', customPair: [5, 0], assessmentCat: cat.key });
                pushTask({ num: 1, modeKey: 'subtraction_basic', subModeHint: 'sub_crossout', customPair: [4, 3], assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u3_shapes_2d3d') {
                pushTask({ num: 1, modeKey: 'shapes_2d_3d', subModeHint: 'sort_2d_3d', assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u3_even_odd') {
                pushTask({ num: 8, modeKey: 'even_and_odd', subModeHint: 'even_odd_sort', customNums: [9, 8, 2, 12, 10, 3, 5, 7], forceEven: true, assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u3_volume') {
                pushTask({ num: 1, modeKey: 'comparing_volume', subModeHint: 'volume_eq_neq', assessmentCat: cat.key });
                pushTask({ num: 2, modeKey: 'comparing_volume', subModeHint: 'volume_rank_3', assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u3_doubles_add') {
                pushTask({ num: 8, modeKey: 'doubles_addition', subModeHint: 'doubles_vertical', customPair: [4, 4], noDominoHint: true, assessmentCat: cat.key });
                pushTask({ num: 9, modeKey: 'addition_basic', subModeHint: 'add_assess_plain', customPair: [5, 4], assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u3_pm1_count2s') {
                pushTask({ num: 12, modeKey: 'one_more_less', subModeHint: 'snowflake_neighbors', assessmentCat: cat.key });
                pushTask({ num: 8, modeKey: 'skip_counting_2s', subModeHint: 'count2s_assess_10', assessmentCat: cat.key });
                return;
            }
        }
        if (assessId === 'u2_assess') {
            // Đề Ôn Bổ Sung Lesson 80 bám sát Book p.159–160 (20 vs 12, 6:00, 4+2 & 3+5...)
            if (cat.key === 'u2_place_value') {
                pushTask({ num: 20, modeKey: 'place_value_chalkboard', subModeHint: 'pv_assess_mc', customPair: [2, 0], assessmentCat: cat.key });
                pushTask({ num: 13, modeKey: 'place_value_chalkboard', subModeHint: 'pv_assess_mc', customPair: [1, 3], assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u2_clock_hands') {
                pushTask({ num: 6, modeKey: 'clock_time', subModeHint: 'clock_set_hands', forcedHour: 6, assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u2_vertical_add') {
                pushTask({ num: 6, modeKey: 'vertical_addition_domino', subModeHint: 'domino_vertical_add', customPair: [4, 2], noDominoHint: true, assessmentCat: cat.key });
                pushTask({ num: 8, modeKey: 'vertical_addition_domino', subModeHint: 'domino_vertical_add', customPair: [3, 5], noDominoHint: true, assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u2_shapes_nums_62') {
                pushTask({ num: 45, modeKey: 'u2_assess_oral', subModeHint: 'shape_color_num_8', assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u2_even_intro') {
                pushTask({ num: 2, modeKey: 'u2_assess_oral', subModeHint: 'oral_even_preview', assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u2_oral_20_100') {
                pushTask({ num: 10, modeKey: 'tally_marks', subModeHint: 'tally_make_10', assessmentCat: cat.key });
                pushTask({ num: 20, modeKey: 'u2_assess_oral', subModeHint: 'oral_count_80_100', assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u2_left_right') {
                pushTask({ num: 1, modeKey: 'right_and_left', subModeHint: 'rl_hand_and_fork', forcedSide: 'left', assessmentCat: cat.key });
                pushTask({ num: 2, modeKey: 'right_and_left', subModeHint: 'rl_scene_relative', forcedSide: 'right', assessmentCat: cat.key });
                return;
            }
            if (cat.key === 'u2_ordinal') {
                pushTask({ num: 3, modeKey: 'ordinal_numbers', subModeHint: 'ordinal_find', assessmentCat: cat.key });
                pushTask({ num: 5, modeKey: 'ordinal_numbers', subModeHint: 'ordinal_find', assessmentCat: cat.key });
                return;
            }
        }

        const countPerCat = cat.key === 'u1_oral_80' ? 1 : 2;
        for (let k = 0; k < countPerCat; k++) {
            const modeKey = cat.practiceModes[k % cat.practiceModes.length];
            const numPool = cat.practiceNums || [1, 2, 3, 4, 5];
            const num = numPool[(cIdx * 3 + k * 2 + baseSeed) % numPool.length];
            pushTask({
                num,
                modeKey,
                assessmentCat: cat.key,
                forceTrace: cat.key === 'u1_write_1_11' || cat.key === 'u1_teens_pm1'
            });
        }
    });
    return tasks;
}
