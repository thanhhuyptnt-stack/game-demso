/* =========================================================================
 * DỮ LIỆU TIẾNG VIỆT PHẦN 2 — HỌC PHẦN 2 (CHẶNG 6 → CHẶNG 8 + KIỂM TRA 2)
 * Nguồn: Tập Đánh Vần Tiếng Việt (Thanh Hương, NXB Hà Nội 2026)
 * Phạm vi: tr. 20–30 (11 Phụ âm ghép: ch, nh, kh, th, tr, gi, ph, qu, gh, ng, ngh)
 *        + Bộ ba Luật Chính Tả Vàng (c/k, g/gh, ng/ngh) + Luật qu
 *        + Phần II Luyện Đọc tr. 108–114
 * ========================================================================= */
(function () {
    if (typeof VnDataRegistry === 'undefined') return;

    // 11 Phụ âm ghép chia thành 3 chặng sư phạm sáng rõ (Chặng 6, Chặng 7, Chặng 8)
    const CONSONANTS_P2 = [
        /* -------------------- CHẶNG 6: 5 CHỮ GHÉP PHỔ BIẾN (ch, nh, kh, th, tr) -------------------- */
        {
            id: 'ch', symbol: 'ch', readAs: 'chờ', isDigraph: true, bookPage: 20, readPage: 108, stageId: 'vn_u2_s6',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
            ruleNote: 'Hai chữ c + h đứng liền nhau đọc thành MỘT âm đầu "chờ"!',
            keyword: { word: 'chó', spell: ['chờ', 'o', 'cho', 'sắc', 'chó'], artKey: 'dog' },
            sampleSyllables: [
                { text: 'cha', onset: 'ch', rime: 'a', tone: 'ngang', base: 'cha', artKey: 'family' },
                { text: 'chả', onset: 'ch', rime: 'a', tone: 'hoi', base: 'cha', artKey: 'cinnamon_pork' },
                { text: 'cho', onset: 'ch', rime: 'o', tone: 'ngang', base: 'cho' },
                { text: 'chó', onset: 'ch', rime: 'o', tone: 'sac', base: 'cho', artKey: 'dog' },
                { text: 'chỗ', onset: 'ch', rime: 'ô', tone: 'nga', base: 'chô', artKey: 'house' },
                { text: 'chợ', onset: 'ch', rime: 'ơ', tone: 'nang', base: 'chơ', artKey: 'market' },
                { text: 'chở', onset: 'ch', rime: 'ơ', tone: 'hoi', base: 'chơ' },
                { text: 'che', onset: 'ch', rime: 'e', tone: 'ngang', base: 'che', artKey: 'umbrella' },
                { text: 'chỉ', onset: 'ch', rime: 'i', tone: 'hoi', base: 'chi', artKey: 'spinning_wheel' },
                { text: 'chú', onset: 'ch', rime: 'u', tone: 'sac', base: 'chu' },
                { text: 'chữ', onset: 'ch', rime: 'ư', tone: 'nga', base: 'chư', artKey: 'book' }
            ]
        },
        {
            id: 'nh', symbol: 'nh', readAs: 'nhờ', isDigraph: true, bookPage: 25, readPage: 111, stageId: 'vn_u2_s6',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
            ruleNote: 'Hai chữ n + h ghép thành âm "nhờ" (như chùm nho tím), phân biệt với n đơn!',
            keyword: { word: 'nho', spell: ['nhờ', 'o', 'nho'], artKey: 'grape' },
            sampleSyllables: [
                { text: 'nha', onset: 'nh', rime: 'a', tone: 'ngang', base: 'nha', artKey: 'dentist' },
                { text: 'nhà', onset: 'nh', rime: 'a', tone: 'huyen', base: 'nha', artKey: 'house' },
                { text: 'nho', onset: 'nh', rime: 'o', tone: 'ngang', base: 'nho', artKey: 'grape' },
                { text: 'nhỏ', onset: 'nh', rime: 'o', tone: 'hoi', base: 'nho', artKey: 'grape' },
                { text: 'nhớ', onset: 'nh', rime: 'ơ', tone: 'sac', base: 'nhơ', artKey: 'house' },
                { text: 'nhè', onset: 'nh', rime: 'e', tone: 'huyen', base: 'nhe' },
                { text: 'nhẹ', onset: 'nh', rime: 'e', tone: 'nang', base: 'nhe', artKey: 'flower' },
                { text: 'nhì', onset: 'nh', rime: 'i', tone: 'huyen', base: 'nhi' },
                { text: 'nhủ', onset: 'nh', rime: 'u', tone: 'hoi', base: 'nhu' },
                { text: 'như', onset: 'nh', rime: 'ư', tone: 'ngang', base: 'như' }
            ]
        },
        {
            id: 'kh', symbol: 'kh', readAs: 'khờ', isDigraph: true, bookPage: 26, readPage: 111, stageId: 'vn_u2_s6',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
            ruleNote: 'Khác chữ k đơn: chữ ghép kh ghép được với cả a, o, ô, ơ, u, ư (cá kho, lá khô)!',
            keyword: { word: 'khỉ', spell: ['khờ', 'i', 'khi', 'hỏi', 'khỉ'], artKey: 'monkey' },
            sampleSyllables: [
                { text: 'khá', onset: 'kh', rime: 'a', tone: 'sac', base: 'kha' },
                { text: 'kho', onset: 'kh', rime: 'o', tone: 'ngang', base: 'kho', artKey: 'braised_fish' },
                { text: 'khô', onset: 'kh', rime: 'ô', tone: 'ngang', base: 'khô', artKey: 'dry_leaf' },
                { text: 'khổ', onset: 'kh', rime: 'ô', tone: 'hoi', base: 'khô' },
                { text: 'khe', onset: 'kh', rime: 'e', tone: 'ngang', base: 'khe' },
                { text: 'khẽ', onset: 'kh', rime: 'e', tone: 'nga', base: 'khe' },
                { text: 'khế', onset: 'kh', rime: 'ê', tone: 'sac', base: 'khê', artKey: 'starfruit' },
                { text: 'khệ', onset: 'kh', rime: 'ê', tone: 'nang', base: 'khê' },
                { text: 'khỉ', onset: 'kh', rime: 'i', tone: 'hoi', base: 'khi', artKey: 'monkey' },
                { text: 'khu', onset: 'kh', rime: 'u', tone: 'ngang', base: 'khu' }
            ]
        },
        {
            id: 'th', symbol: 'th', readAs: 'thờ', isDigraph: true, bookPage: 29, readPage: 114, stageId: 'vn_u2_s6',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
            ruleNote: 'Phân biệt chữ ghép th (thỏ, thợ nề) với chữ t đơn (tủ, sư tử)!',
            keyword: { word: 'thỏ', spell: ['thờ', 'o', 'tho', 'hỏi', 'thỏ'], artKey: 'rabbit' },
            sampleSyllables: [
                { text: 'thả', onset: 'th', rime: 'a', tone: 'hoi', base: 'tha' },
                { text: 'thỏ', onset: 'th', rime: 'o', tone: 'hoi', base: 'tho', artKey: 'rabbit' },
                { text: 'thơ', onset: 'th', rime: 'ơ', tone: 'ngang', base: 'thơ', artKey: 'book' },
                { text: 'thợ', onset: 'th', rime: 'ơ', tone: 'nang', base: 'thơ', artKey: 'mason' },
                { text: 'thẻ', onset: 'th', rime: 'e', tone: 'hoi', base: 'the' },
                { text: 'thế', onset: 'th', rime: 'ê', tone: 'sac', base: 'thê' },
                { text: 'thi', onset: 'th', rime: 'i', tone: 'ngang', base: 'thi', artKey: 'artist' },
                { text: 'thú', onset: 'th', rime: 'u', tone: 'sac', base: 'thu', artKey: 'zoo' },
                { text: 'thủ', onset: 'th', rime: 'u', tone: 'hoi', base: 'thu', artKey: 'city' },
                { text: 'thư', onset: 'th', rime: 'ư', tone: 'ngang', base: 'thư', artKey: 'letter' }
            ]
        },
        {
            id: 'tr', symbol: 'tr', readAs: 'trờ', isDigraph: true, bookPage: 30, readPage: 114, stageId: 'vn_u2_s6',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
            ruleNote: 'So sánh tr (lá tre, cá trê) với ch (chú chó) qua nghĩa tranh minh họa!',
            keyword: { word: 'tre', spell: ['trờ', 'e', 'tre'], artKey: 'bamboo_leaf' },
            sampleSyllables: [
                { text: 'trà', onset: 'tr', rime: 'a', tone: 'huyen', base: 'tra', artKey: 'tea' },
                { text: 'trả', onset: 'tr', rime: 'a', tone: 'hoi', base: 'tra' },
                { text: 'trò', onset: 'tr', rime: 'o', tone: 'huyen', base: 'tro' },
                { text: 'trọ', onset: 'tr', rime: 'o', tone: 'nang', base: 'tro', artKey: 'house' },
                { text: 'trở', onset: 'tr', rime: 'ơ', tone: 'hoi', base: 'trơ' },
                { text: 'tre', onset: 'tr', rime: 'e', tone: 'ngang', base: 'tre', artKey: 'bamboo_leaf' },
                { text: 'trẻ', onset: 'tr', rime: 'e', tone: 'hoi', base: 'tre', artKey: 'school' },
                { text: 'trê', onset: 'tr', rime: 'ê', tone: 'ngang', base: 'trê', artKey: 'catfish' },
                { text: 'trễ', onset: 'tr', rime: 'ê', tone: 'nga', base: 'trê', artKey: 'clock' },
                { text: 'trụ', onset: 'tr', rime: 'u', tone: 'nang', base: 'tru', artKey: 'rocket' }
            ]
        },

        /* -------------------- CHẶNG 7: 3 CHỮ GHÉP ĐẶC BIỆT (gi, ph, qu & LUẬT qu) -------------------- */
        {
            id: 'gi', symbol: 'gi', readAs: 'di', isDigraph: true, bookPage: 22, readPage: 109, stageId: 'vn_u2_s7',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'u', 'ư'],
            ruleNote: 'Không viết 2 chữ i liên tiếp; phân biệt gi (giỏ cá, cụ già) với g (gà gô) và d (dê)!',
            keyword: { word: 'gió', spell: ['di', 'o', 'gio', 'sắc', 'gió'], artKey: 'wind' },
            sampleSyllables: [
                { text: 'già', onset: 'gi', rime: 'a', tone: 'huyen', base: 'gia', artKey: 'elder' },
                { text: 'giả', onset: 'gi', rime: 'a', tone: 'hoi', base: 'gia' },
                { text: 'giá', onset: 'gi', rime: 'a', tone: 'sac', base: 'gia', artKey: 'bean_sprouts' },
                { text: 'giã', onset: 'gi', rime: 'a', tone: 'nga', base: 'gia', artKey: 'pork_roll' },
                { text: 'gió', onset: 'gi', rime: 'o', tone: 'sac', base: 'gio', artKey: 'wind' },
                { text: 'giò', onset: 'gi', rime: 'o', tone: 'huyen', base: 'gio', artKey: 'pork_roll' },
                { text: 'giỏ', onset: 'gi', rime: 'o', tone: 'hoi', base: 'gio', artKey: 'fish_basket' },
                { text: 'giỗ', onset: 'gi', rime: 'ô', tone: 'nga', base: 'giô' },
                { text: 'giờ', onset: 'gi', rime: 'ơ', tone: 'huyen', base: 'giơ', artKey: 'clock' },
                { text: 'giữ', onset: 'gi', rime: 'ư', tone: 'nga', base: 'giư' }
            ]
        },
        {
            id: 'ph', symbol: 'ph', readAs: 'phờ', isDigraph: true, bookPage: 27, readPage: 112, stageId: 'vn_u2_s7',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
            ruleNote: 'Phân biệt phụ âm ghép ph (phở bò, cà phê) với chữ p đơn (pa tê, pin)!',
            keyword: { word: 'phở', spell: ['phờ', 'ơ', 'phơ', 'hỏi', 'phở'], artKey: 'pho_bowl' },
            sampleSyllables: [
                { text: 'pha', onset: 'ph', rime: 'a', tone: 'ngang', base: 'pha', artKey: 'crystal_glass' },
                { text: 'phá', onset: 'ph', rime: 'a', tone: 'sac', base: 'pha' },
                { text: 'phà', onset: 'ph', rime: 'a', tone: 'huyen', base: 'pha', artKey: 'boat' },
                { text: 'phố', onset: 'ph', rime: 'ô', tone: 'sac', base: 'phô', artKey: 'old_town' },
                { text: 'phở', onset: 'ph', rime: 'ơ', tone: 'hoi', base: 'phơ', artKey: 'pho_bowl' },
                { text: 'phê', onset: 'ph', rime: 'ê', tone: 'ngang', base: 'phê', artKey: 'coffee' },
                { text: 'phi', onset: 'ph', rime: 'i', tone: 'ngang', base: 'phi', artKey: 'airplane' },
                { text: 'phủ', onset: 'ph', rime: 'u', tone: 'hoi', base: 'phu' },
                { text: 'phú', onset: 'ph', rime: 'u', tone: 'sac', base: 'phu' }
            ]
        },
        {
            id: 'qu', symbol: 'qu', readAs: 'quờ', isDigraph: true, bookPage: 28, readPage: 113, stageId: 'vn_u2_s7',
            allowedVowels: ['a', 'ơ', 'e', 'ê', 'y'],
            ruleNote: 'Khung xanh tr. 28: qu KHÔNG ghép được với o, ô, i! Chữ q luôn luôn đi cùng chữ u.',
            keyword: { word: 'quà', spell: ['quờ', 'a', 'qua', 'huyền', 'quà'], artKey: 'gift' },
            sampleSyllables: [
                { text: 'qua', onset: 'qu', rime: 'a', tone: 'ngang', base: 'qua', artKey: 'bamboo_boat' },
                { text: 'quà', onset: 'qu', rime: 'a', tone: 'huyen', base: 'qua', artKey: 'gift' },
                { text: 'quả', onset: 'qu', rime: 'a', tone: 'hoi', base: 'qua', artKey: 'starfruit' },
                { text: 'quạ', onset: 'qu', rime: 'a', tone: 'nang', base: 'qua', artKey: 'crow_nest' },
                { text: 'quá', onset: 'qu', rime: 'a', tone: 'sac', base: 'qua' },
                { text: 'que', onset: 'qu', rime: 'e', tone: 'ngang', base: 'que' },
                { text: 'quê', onset: 'qu', rime: 'ê', tone: 'ngang', base: 'quê', artKey: 'house' },
                { text: 'quế', onset: 'qu', rime: 'ê', tone: 'sac', base: 'quê', artKey: 'cinnamon_pork' },
                { text: 'quý', onset: 'qu', rime: 'y', tone: 'sac', base: 'quy', artKey: 'star' }
            ]
        },

        /* -------------------- CHẶNG 8: CẶP CHÍNH TẢ VÀNG (gh, ng, ngh) -------------------- */
        {
            id: 'gh', symbol: 'gh', readAs: 'gờ', isDigraph: true, bookPage: 21, readPage: 109, stageId: 'vn_u2_s8',
            allowedVowels: ['e', 'ê', 'i'],
            ruleNote: 'Khung xanh tr. 21: gh CHỈ ghép được với 3 nguyên âm e, ê, i!',
            keyword: { word: 'ghế', spell: ['gờ', 'ê', 'ghê', 'sắc', 'ghế'], artKey: 'chair' },
            sampleSyllables: [
                { text: 'ghe', onset: 'gh', rime: 'e', tone: 'ngang', base: 'ghe', artKey: 'bamboo_boat' },
                { text: 'ghé', onset: 'gh', rime: 'e', tone: 'sac', base: 'ghe' },
                { text: 'ghẹ', onset: 'gh', rime: 'e', tone: 'nang', base: 'ghe', artKey: 'crab' },
                { text: 'ghế', onset: 'gh', rime: 'ê', tone: 'sac', base: 'ghê', artKey: 'chair' },
                { text: 'ghề', onset: 'gh', rime: 'ê', tone: 'huyen', base: 'ghê', artKey: 'bumpy_road' },
                { text: 'ghi', onset: 'gh', rime: 'i', tone: 'ngang', base: 'ghi', artKey: 'guitar' }
            ]
        },
        {
            id: 'ng', symbol: 'ng', readAs: 'ngờ', isDigraph: true, bookPage: 23, readPage: 110, stageId: 'vn_u2_s8',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'u', 'ư'],
            ruleNote: 'Khung xanh tr. 23: ng KHÔNG ghép được với e, ê, i!',
            keyword: { word: 'ngô', spell: ['ngờ', 'ô', 'ngô'], artKey: 'corn' },
            sampleSyllables: [
                { text: 'nga', onset: 'ng', rime: 'a', tone: 'ngang', base: 'nga' },
                { text: 'ngã', onset: 'ng', rime: 'a', tone: 'nga', base: 'nga', artKey: 'crossroads' },
                { text: 'ngõ', onset: 'ng', rime: 'o', tone: 'nga', base: 'ngo', artKey: 'house' },
                { text: 'ngô', onset: 'ng', rime: 'ô', tone: 'ngang', base: 'ngô', artKey: 'corn' },
                { text: 'ngổ', onset: 'ng', rime: 'ô', tone: 'hoi', base: 'ngô', artKey: 'herb_ngo' },
                { text: 'ngờ', onset: 'ng', rime: 'ơ', tone: 'huyen', base: 'ngơ', artKey: 'owl' },
                { text: 'ngỡ', onset: 'ng', rime: 'ơ', tone: 'nga', base: 'ngơ' },
                { text: 'ngủ', onset: 'ng', rime: 'u', tone: 'hoi', base: 'ngu', artKey: 'sleep' },
                { text: 'ngừ', onset: 'ng', rime: 'ư', tone: 'huyen', base: 'ngư', artKey: 'tuna_fish' }
            ]
        },
        {
            id: 'ngh', symbol: 'ngh', readAs: 'ngờ', isDigraph: true, bookPage: 24, readPage: 110, stageId: 'vn_u2_s8',
            allowedVowels: ['e', 'ê', 'i'],
            ruleNote: 'Khung xanh tr. 24: ngh CHỈ ghép được với 3 nguyên âm e, ê, i!',
            keyword: { word: 'nghệ', spell: ['ngờ', 'ê', 'nghê', 'nặng', 'nghệ'], artKey: 'turmeric' },
            sampleSyllables: [
                { text: 'nghe', onset: 'ngh', rime: 'e', tone: 'ngang', base: 'nghe' },
                { text: 'nghé', onset: 'ngh', rime: 'e', tone: 'sac', base: 'nghe', artKey: 'calf_buffalo' },
                { text: 'nghề', onset: 'ngh', rime: 'ê', tone: 'huyen', base: 'nghê', artKey: 'mason' },
                { text: 'nghệ', onset: 'ngh', rime: 'ê', tone: 'nang', base: 'nghê', artKey: 'turmeric' },
                { text: 'nghi', onset: 'ngh', rime: 'i', tone: 'ngang', base: 'nghi', artKey: 'owl' },
                { text: 'nghỉ', onset: 'ngh', rime: 'i', tone: 'hoi', base: 'nghi', artKey: 'beach' },
                { text: 'nghĩ', onset: 'ngh', rime: 'i', tone: 'nga', base: 'nghi' }
            ]
        }
    ];

    // Toàn bộ kho từ tranh & từ ghép Phần II (tr. 108–114)
    const WORDS_P2 = [
        // Chặng 6: ch, nh, kh, th, tr (tr. 108, 111, 114)
        { id: 'p2_w_choxu', word: 'chó xù', syllables: ['chó', 'xù'], focus: 'ch', stageId: 'vn_u2_s6', bookPage: 108, artKey: 'poodle_dog', distractors: ['chú chó', 'chú thỏ', 'chú khỉ'] },
        { id: 'p2_w_xechi', word: 'xe chỉ', syllables: ['xe', 'chỉ'], focus: 'ch', stageId: 'vn_u2_s6', bookPage: 108, artKey: 'spinning_wheel', distractors: ['xe bò', 'chó xù', 'lá tre'] },
        { id: 'p2_w_chucho', word: 'chú chó', syllables: ['chú', 'chó'], focus: 'ch', stageId: 'vn_u2_s6', bookPage: 108, artKey: 'dog', distractors: ['chó xù', 'chú thỏ', 'chú khỉ'] },
        { id: 'p2_w_checho', word: 'che chở', syllables: ['che', 'chở'], focus: 'ch', stageId: 'vn_u2_s6', bookPage: 108, artKey: 'umbrella', distractors: ['chỗ ở', 'chú chó', 'khe khẽ'] },
        { id: 'p2_w_choo', word: 'chỗ ở', syllables: ['chỗ', 'ở'], focus: 'ch', stageId: 'vn_u2_s6', bookPage: 108, artKey: 'house', distractors: ['che chở', 'nhớ nhà', 'nhà trọ'] },
        { id: 'p2_w_chaxu', word: 'cha xứ', syllables: ['cha', 'xứ'], focus: 'ch', stageId: 'vn_u2_s6', bookPage: 108, artKey: 'elder', distractors: ['cụ già', 'chú chó', 'nha sĩ'] },

        { id: 'p2_w_nhasi', word: 'nha sĩ', syllables: ['nha', 'sĩ'], focus: 'nh', stageId: 'vn_u2_s6', bookPage: 111, artKey: 'dentist', distractors: ['nghệ sĩ', 'nho đỏ', 'nhớ nhà'] },
        { id: 'p2_w_nhodo', word: 'nho đỏ', syllables: ['nho', 'đỏ'], focus: 'nh', stageId: 'vn_u2_s6', bookPage: 111, artKey: 'grape', distractors: ['nho nhỏ', 'bí đỏ', 'nơ đỏ'] },
        { id: 'p2_w_nhonho', word: 'nho nhỏ', syllables: ['nho', 'nhỏ'], focus: 'nh', stageId: 'vn_u2_s6', bookPage: 111, artKey: 'grape', distractors: ['nho đỏ', 'nhè nhẹ', 'nhớ nhà'] },
        { id: 'p2_w_nhenhe', word: 'nhè nhẹ', syllables: ['nhè', 'nhẹ'], focus: 'nh', stageId: 'vn_u2_s6', bookPage: 111, artKey: 'flower', distractors: ['khe khẽ', 'nho nhỏ', 'nhà trẻ'] },
        { id: 'p2_w_nhonha', word: 'nhớ nhà', syllables: ['nhớ', 'nhà'], focus: 'nh', stageId: 'vn_u2_s6', bookPage: 111, artKey: 'house', distractors: ['nhà trẻ', 'nhà trọ', 'nho nhỏ'] },

        { id: 'p2_w_lakho', word: 'lá khô', syllables: ['lá', 'khô'], focus: 'kh', stageId: 'vn_u2_s6', bookPage: 111, artKey: 'dry_leaf', distractors: ['lá tre', 'lá thư', 'cá kho'] },
        { id: 'p2_w_chukhi', word: 'chú khỉ', syllables: ['chú', 'khỉ'], focus: 'kh', stageId: 'vn_u2_s6', bookPage: 111, artKey: 'monkey', distractors: ['chú thỏ', 'chú chó', 'lá khô'] },
        { id: 'p2_w_khekhe', word: 'khe khẽ', syllables: ['khe', 'khẽ'], focus: 'kh', stageId: 'vn_u2_s6', bookPage: 111, artKey: 'leaf', distractors: ['nhè nhẹ', 'khổ sở', 'cá kho'] },
        { id: 'p2_w_khoso', word: 'khổ sở', syllables: ['khổ', 'sở'], focus: 'kh', stageId: 'vn_u2_s6', bookPage: 111, artKey: 'cloud', distractors: ['sở thú', 'khe khẽ', 'lá khô'] },
        { id: 'p2_w_cakho', word: 'cá kho', syllables: ['cá', 'kho'], focus: 'kh', stageId: 'vn_u2_s6', bookPage: 111, artKey: 'braised_fish', distractors: ['cá trê', 'cá rô', 'lá khô'] },

        { id: 'p2_w_thone', word: 'thợ nề', syllables: ['thợ', 'nề'], focus: 'th', stageId: 'vn_u2_s6', bookPage: 114, artKey: 'mason', distractors: ['thơ ca', 'thủ thỉ', 'nha sĩ'] },
        { id: 'p2_w_chutho', word: 'chú thỏ', syllables: ['chú', 'thỏ'], focus: 'th', stageId: 'vn_u2_s6', bookPage: 114, artKey: 'rabbit', distractors: ['chú khỉ', 'chú chó', 'sở thú'] },
        { id: 'p2_w_thoca', word: 'thơ ca', syllables: ['thơ', 'ca'], focus: 'th', stageId: 'vn_u2_s6', bookPage: 114, artKey: 'book', distractors: ['thợ nề', 'lá thư', 'thủ thỉ'] },
        { id: 'p2_w_thuthi', word: 'thủ thỉ', syllables: ['thủ', 'thỉ'], focus: 'th', stageId: 'vn_u2_s6', bookPage: 114, artKey: 'grandma_baby', distractors: ['thơ ca', 'sở thú', 'chú thỏ'] },
        { id: 'p2_w_lathu', word: 'lá thư', syllables: ['lá', 'thư'], focus: 'th', stageId: 'vn_u2_s6', bookPage: 114, artKey: 'letter', distractors: ['lá tre', 'lá khô', 'lá cờ'] },
        { id: 'p2_w_sothu', word: 'sở thú', syllables: ['sở', 'thú'], focus: 'th', stageId: 'vn_u2_s6', bookPage: 114, artKey: 'zoo', distractors: ['khổ sở', 'thủ thỉ', 'chú thỏ'] },

        { id: 'p2_w_latre', word: 'lá tre', syllables: ['lá', 'tre'], focus: 'tr', stageId: 'vn_u2_s6', bookPage: 114, artKey: 'bamboo_leaf', distractors: ['lá khô', 'lá thư', 'cá trê'] },
        { id: 'p2_w_catre', word: 'cá trê', syllables: ['cá', 'trê'], focus: 'tr', stageId: 'vn_u2_s6', bookPage: 114, artKey: 'catfish', distractors: ['cá kho', 'cá rô', 'lá tre'] },
        { id: 'p2_w_nhatre', word: 'nhà trẻ', syllables: ['nhà', 'trẻ'], focus: 'tr', stageId: 'vn_u2_s6', bookPage: 114, artKey: 'school', distractors: ['nhà trọ', 'nhớ nhà', 'lá tre'] },
        { id: 'p2_w_nhatro', word: 'nhà trọ', syllables: ['nhà', 'trọ'], focus: 'tr', stageId: 'vn_u2_s6', bookPage: 114, artKey: 'house', distractors: ['nhà trẻ', 'nhớ nhà', 'vũ trụ'] },
        { id: 'p2_w_vutru', word: 'vũ trụ', syllables: ['vũ', 'trụ'], focus: 'tr', stageId: 'vn_u2_s6', bookPage: 114, artKey: 'rocket', distractors: ['nhà trọ', 'pha trà', 'sở thú'] },
        { id: 'p2_w_phatra', word: 'pha trà', syllables: ['pha', 'trà'], focus: 'tr', stageId: 'vn_u2_s6', bookPage: 114, artKey: 'tea', distractors: ['pha lê', 'cà phê', 'cá trê'] },

        // Chặng 7: gi, ph, qu (tr. 109, 112, 113)
        { id: 'p2_w_gioca', word: 'giỏ cá', syllables: ['giỏ', 'cá'], focus: 'gi', stageId: 'vn_u2_s7', bookPage: 109, artKey: 'fish_basket', distractors: ['cá quả', 'giá đỗ', 'giã giò'] },
        { id: 'p2_w_cugia', word: 'cụ già', syllables: ['cụ', 'già'], focus: 'gi', stageId: 'vn_u2_s7', bookPage: 109, artKey: 'elder', distractors: ['giỏ cá', 'giả da', 'quà quê'] },
        { id: 'p2_w_giagio', word: 'giã giò', syllables: ['giã', 'giò'], focus: 'gi', stageId: 'vn_u2_s7', bookPage: 109, artKey: 'pork_roll', distractors: ['giỏ cá', 'giá đỗ', 'giả da'] },
        { id: 'p2_w_giada', word: 'giả da', syllables: ['giả', 'da'], focus: 'gi', stageId: 'vn_u2_s7', bookPage: 109, artKey: 'shoe', distractors: ['giã giò', 'cụ già', 'giá đỗ'] },
        { id: 'p2_w_giado', word: 'giá đỗ', syllables: ['giá', 'đỗ'], focus: 'gi', stageId: 'vn_u2_s7', bookPage: 109, artKey: 'bean_sprouts', distractors: ['giỏ cá', 'giã giò', 'quả khế'] },

        { id: 'p2_w_phobo', word: 'phở bò', syllables: ['phở', 'bò'], focus: 'ph', stageId: 'vn_u2_s7', bookPage: 112, artKey: 'pho_bowl', distractors: ['cà phê', 'phố cổ', 'chả quế'] },
        { id: 'p2_w_caphe', word: 'cà phê', syllables: ['cà', 'phê'], focus: 'ph', stageId: 'vn_u2_s7', bookPage: 112, artKey: 'coffee', distractors: ['phở bò', 'pha lê', 'pha trà'] },
        { id: 'p2_w_phoxa', word: 'phố xá', syllables: ['phố', 'xá'], focus: 'ph', stageId: 'vn_u2_s7', bookPage: 112, artKey: 'city', distractors: ['phố cổ', 'phi cơ', 'phở bò'] },
        { id: 'p2_w_phoco', word: 'phố cổ', syllables: ['phố', 'cổ'], focus: 'ph', stageId: 'vn_u2_s7', bookPage: 112, artKey: 'old_town', distractors: ['phố xá', 'chợ quê', 'quà quê'] },
        { id: 'p2_w_phale', word: 'pha lê', syllables: ['pha', 'lê'], focus: 'ph', stageId: 'vn_u2_s7', bookPage: 112, artKey: 'crystal_glass', distractors: ['cà phê', 'pha trà', 'phi cơ'] },
        { id: 'p2_w_phico', word: 'phi cơ', syllables: ['phi', 'cơ'], focus: 'ph', stageId: 'vn_u2_s7', bookPage: 112, artKey: 'airplane', distractors: ['phố cổ', 'pha lê', 'phở bò'] },

        { id: 'p2_w_quakhe', word: 'quả khế', syllables: ['quả', 'khế'], focus: 'qu', stageId: 'vn_u2_s7', bookPage: 113, artKey: 'starfruit', distractors: ['quà quê', 'chả quế', 'tổ quạ'] },
        { id: 'p2_w_toqua', word: 'tổ quạ', syllables: ['tổ', 'quạ'], focus: 'qu', stageId: 'vn_u2_s7', bookPage: 113, artKey: 'crow_nest', distractors: ['quả khế', 'cá quả', 'quà quê'] },
        { id: 'p2_w_quaque', word: 'quà quê', syllables: ['quà', 'quê'], focus: 'qu', stageId: 'vn_u2_s7', bookPage: 113, artKey: 'gift', distractors: ['quả khế', 'chả quế', 'chợ quê'] },
        { id: 'p2_w_caqua', word: 'cá quả', syllables: ['cá', 'quả'], focus: 'qu', stageId: 'vn_u2_s7', bookPage: 113, artKey: 'fish', distractors: ['giỏ cá', 'quả khế', 'tổ quạ'] },
        { id: 'p2_w_chaque', word: 'chả quế', syllables: ['chả', 'quế'], focus: 'qu', stageId: 'vn_u2_s7', bookPage: 113, artKey: 'cinnamon_pork', distractors: ['quà quê', 'quả khế', 'phở bò'] },

        // Chặng 8: gh, ng, ngh (tr. 109–110)
        { id: 'p2_w_ghego', word: 'ghế gỗ', syllables: ['ghế', 'gỗ'], focus: 'gh', stageId: 'vn_u2_s8', bookPage: 109, artKey: 'chair', distractors: ['ghế đá', 'gồ ghề', 'ghi ta'] },
        { id: 'p2_w_ghita', word: 'ghi ta', syllables: ['ghi', 'ta'], focus: 'gh', stageId: 'vn_u2_s8', bookPage: 109, artKey: 'guitar', distractors: ['ghế gỗ', 'ghế đá', 'nghệ sĩ'] },
        { id: 'p2_w_goghe', word: 'gồ ghề', syllables: ['gồ', 'ghề'], focus: 'gh', stageId: 'vn_u2_s8', bookPage: 109, artKey: 'bumpy_road', distractors: ['ghế gỗ', 'ghế đá', 'nghi ngờ'] },
        { id: 'p2_w_gheda', word: 'ghế đá', syllables: ['ghế', 'đá'], focus: 'gh', stageId: 'vn_u2_s8', bookPage: 109, artKey: 'stone_bench', distractors: ['ghế gỗ', 'gồ ghề', 'ghi ta'] },

        { id: 'p2_w_cangu', word: 'cá ngừ', syllables: ['cá', 'ngừ'], focus: 'ng', stageId: 'vn_u2_s8', bookPage: 110, artKey: 'tuna_fish', distractors: ['bí ngô', 'cá trê', 'cá quả'] },
        { id: 'p2_w_bingo', word: 'bí ngô', syllables: ['bí', 'ngô'], focus: 'ng', stageId: 'vn_u2_s8', bookPage: 110, artKey: 'pumpkin', distractors: ['cá ngừ', 'lá ngổ', 'củ nghệ'] },
        { id: 'p2_w_ngaba', word: 'ngã ba', syllables: ['ngã', 'ba'], focus: 'ng', stageId: 'vn_u2_s8', bookPage: 110, artKey: 'crossroads', distractors: ['bí ngô', 'lá ngổ', 'ghế đá'] },
        { id: 'p2_w_lango', word: 'lá ngổ', syllables: ['lá', 'ngổ'], focus: 'ng', stageId: 'vn_u2_s8', bookPage: 110, artKey: 'herb_ngo', distractors: ['củ nghệ', 'bí ngô', 'lá tre'] },
        { id: 'p2_w_ngungo', word: 'ngu ngơ', syllables: ['ngu', 'ngơ'], focus: 'ng', stageId: 'vn_u2_s8', bookPage: 110, artKey: 'owl', distractors: ['bỡ ngỡ', 'nghi ngờ', 'ngã ba'] },
        { id: 'p2_w_bongo', word: 'bỡ ngỡ', syllables: ['bỡ', 'ngỡ'], focus: 'ng', stageId: 'vn_u2_s8', bookPage: 110, artKey: 'baby', distractors: ['ngu ngơ', 'nghi ngờ', 'bí ngô'] },

        { id: 'p2_w_cunghe', word: 'củ nghệ', syllables: ['củ', 'nghệ'], focus: 'ngh', stageId: 'vn_u2_s8', bookPage: 110, artKey: 'turmeric', distractors: ['nghệ sĩ', 'nghé tơ', 'lá ngổ'] },
        { id: 'p2_w_nghesi', word: 'nghệ sĩ', syllables: ['nghệ', 'sĩ'], focus: 'ngh', stageId: 'vn_u2_s8', bookPage: 110, artKey: 'violin_artist', distractors: ['nha sĩ', 'củ nghệ', 'ghi ta'] },
        { id: 'p2_w_nghihe', word: 'nghỉ hè', syllables: ['nghỉ', 'hè'], focus: 'ngh', stageId: 'vn_u2_s8', bookPage: 110, artKey: 'beach', distractors: ['nghi ngờ', 'nghé tơ', 'củ nghệ'] },
        { id: 'p2_w_nghingo', word: 'nghi ngờ', syllables: ['nghi', 'ngờ'], focus: 'ngh', stageId: 'vn_u2_s8', bookPage: 110, artKey: 'owl', distractors: ['nghỉ hè', 'ngu ngơ', 'gồ ghề'] },
        { id: 'p2_w_ngheto', word: 'nghé tơ', syllables: ['nghé', 'tơ'], focus: 'ngh', stageId: 'vn_u2_s8', bookPage: 110, artKey: 'calf_buffalo', distractors: ['củ nghệ', 'nghỉ hè', 'bí ngô'] }
    ];

    // Bộ câu hỏi Phá Bùa Chính Tả Phần 2 (Luật qu + phân biệt gi/ph + Bộ ba vàng c/k, g/gh, ng/ngh)
    const SPELLING_RULES_P2 = [
        /* -------------------- CHẶNG 7: LUẬT qu & PHÂN BIỆT gi/g, ph/p -------------------- */
        {
            id: 'p2_sr_qu_a', ruleKey: 'qu', ruleTitle: 'Luật chữ ghép qu (tr. 28)',
            ruleHint: 'Khung xanh tr. 28: qu chỉ ghép với a, e, ê, ơ, y — KHÔNG ghép với o, ô, i!',
            promptTemplate: 'qu + _', fullWord: 'qua', displaySolvedText: 'qu + a = qua',
            correctChoice: 'a', choices: ['a', 'o', 'ô', 'i'], choiceKind: 'vowel',
            promptBanner: '🛡️ Luật qu (tr. 28): Chọn nguyên âm ghép ĐƯỢC với chữ qu!',
            promptSpeech: 'Luật chữ qu: Chữ qu ghép được với nguyên âm nào trong bốn chữ bên dưới?',
            artKey: 'gift', stageId: 'vn_u2_s7', bookPage: 28
        },
        {
            id: 'p2_sr_qu_ê', ruleKey: 'qu', ruleTitle: 'Luật chữ ghép qu (tr. 28)',
            ruleHint: 'qu ghép được với ê (quê, chả quế) — KHÔNG ghép với o, ô, i!',
            promptTemplate: 'qu + _', fullWord: 'quê', displaySolvedText: 'qu + ê = quê',
            correctChoice: 'ê', choices: ['ê', 'o', 'ô', 'i'], choiceKind: 'vowel',
            promptBanner: '🛡️ Luật qu (tr. 28): Chọn nguyên âm ghép ĐƯỢC với chữ qu!',
            promptSpeech: 'Luật chữ qu: Nguyên âm nào ghép được với chữ qu tạo thành tiếng quê?',
            artKey: 'house', stageId: 'vn_u2_s7', bookPage: 28
        },
        {
            id: 'p2_sr_qu_y', ruleKey: 'qu', ruleTitle: 'Luật chữ ghép qu (tr. 28)',
            ruleHint: 'qu ghép với y (quý), KHÔNG ghép với i, o, ô trong sách này!',
            promptTemplate: 'qu + _', fullWord: 'quý', displaySolvedText: 'qu + ý = quý',
            correctChoice: 'ý', choices: ['ý', 'ó', 'ố', 'í'], choiceKind: 'vowel',
            promptBanner: '🛡️ Luật qu (tr. 28): Chọn nguyên âm ghép ĐƯỢC với chữ qu để viết tiếng "quý"!',
            promptSpeech: 'Luật chữ qu: Chọn chữ đúng ghép với qu để tạo thành tiếng quý nhé!',
            artKey: 'star', stageId: 'vn_u2_s7', bookPage: 28
        },
        {
            id: 'p2_sr_qu_quaque', ruleKey: 'qu', ruleTitle: 'Luật chữ ghép qu (tr. 28)',
            ruleHint: 'Trong tiếng Việt, chữ q LUÔN đi cùng chữ u thành qu (không bao giờ đứng 1 mình)!',
            promptTemplate: '_à quê', fullWord: 'quà quê', correctChoice: 'qu', choices: ['qu', 'q', 'c'],
            artKey: 'gift', stageId: 'vn_u2_s7', bookPage: 28
        },
        {
            id: 'p2_sr_qu_quakhe', ruleKey: 'qu', ruleTitle: 'Luật chữ ghép qu (tr. 28)',
            ruleHint: 'Chữ q luôn đi cùng u thành qu: quả khế!',
            promptTemplate: '_ả khế', fullWord: 'quả khế', correctChoice: 'qu', choices: ['qu', 'q', 'g'],
            artKey: 'starfruit', stageId: 'vn_u2_s7', bookPage: 113
        },
        {
            id: 'p2_sr_qu_chaque', ruleKey: 'qu', ruleTitle: 'Luật chữ ghép qu (tr. 28)',
            ruleHint: 'Trước ê tạo tiếng "quế", ta dùng phụ âm ghép qu!',
            promptTemplate: 'chả _ế', fullWord: 'chả quế', correctChoice: 'qu', choices: ['qu', 'q', 'k'],
            artKey: 'cinnamon_pork', stageId: 'vn_u2_s7', bookPage: 113
        },
        {
            id: 'p2_sr_gi_gioca', ruleKey: 'gi_g', ruleTitle: 'Phân biệt gi / g',
            ruleHint: 'Nghe âm "di" trong "giỏ cá" → viết phụ âm ghép gi (khác g trong gà gô)!',
            promptTemplate: '_ỏ cá', fullWord: 'giỏ cá', correctChoice: 'gi', choices: ['gi', 'g'],
            artKey: 'fish_basket', stageId: 'vn_u2_s7', bookPage: 109
        },
        {
            id: 'p2_sr_ph_phobo', ruleKey: 'ph_p', ruleTitle: 'Phân biệt ph / p',
            ruleHint: 'Nghe âm "phờ" trong "phở bò" → viết chữ ghép ph (có chữ h)!',
            promptTemplate: '_ở bò', fullWord: 'phở bò', correctChoice: 'ph', choices: ['ph', 'p'],
            artKey: 'pho_bowl', stageId: 'vn_u2_s7', bookPage: 112
        },
        {
            id: 'p2_sr_ph_caphe', ruleKey: 'ph_p', ruleTitle: 'Phân biệt ph / p',
            ruleHint: 'Nghe âm "phờ" trong "cà phê" → viết chữ ghép ph!',
            promptTemplate: 'cà _ê', fullWord: 'cà phê', correctChoice: 'ph', choices: ['ph', 'p'],
            artKey: 'coffee', stageId: 'vn_u2_s7', bookPage: 112
        },

        /* -------------------- CHẶNG 8: BỘ BA CHÍNH TẢ VÀNG g/gh, ng/ngh (+ TỔNG HỢP c/k) -------------------- */
        // Cặp câu trùm kinh điển 1: ghế gỗ (có cả gh lẫn g!)
        {
            id: 'p2_sr_ggh_ghego_gh', ruleKey: 'g_gh', ruleTitle: 'Luật chính tả g / gh',
            ruleHint: 'Khung xanh tr. 21: Trước e, ê, i bé LUÔN thêm chữ h → dùng gh (ghế)!',
            promptTemplate: '_ế gỗ', fullWord: 'ghế gỗ', correctChoice: 'gh', choices: ['g', 'gh'],
            artKey: 'chair', stageId: 'vn_u2_s8', bookPage: 21
        },
        {
            id: 'p2_sr_ggh_ghego_g', ruleKey: 'g_gh', ruleTitle: 'Luật chính tả g / gh',
            ruleHint: 'Trước ô (không phải e, ê, i) bé dùng chữ g đơn → gỗ (ghế gỗ)!',
            promptTemplate: 'ghế _ỗ', fullWord: 'ghế gỗ', correctChoice: 'g', choices: ['g', 'gh'],
            artKey: 'chair', stageId: 'vn_u2_s8', bookPage: 109
        },
        // Cặp câu trùm kinh điển 2: gồ ghề (có cả g lẫn gh!)
        {
            id: 'p2_sr_ggh_goghe_g', ruleKey: 'g_gh', ruleTitle: 'Luật chính tả g / gh',
            ruleHint: 'Trước nguyên âm ô, bé dùng g đơn → gồ (gồ ghề)!',
            promptTemplate: '_ồ ghề', fullWord: 'gồ ghề', correctChoice: 'g', choices: ['g', 'gh'],
            artKey: 'bumpy_road', stageId: 'vn_u2_s8', bookPage: 109
        },
        {
            id: 'p2_sr_ggh_goghe_gh', ruleKey: 'g_gh', ruleTitle: 'Luật chính tả g / gh',
            ruleHint: 'Trước nguyên âm ê, bé LUÔN dùng gh → ghề (gồ ghề)!',
            promptTemplate: 'gồ _ề', fullWord: 'gồ ghề', correctChoice: 'gh', choices: ['g', 'gh'],
            artKey: 'bumpy_road', stageId: 'vn_u2_s8', bookPage: 109
        },
        {
            id: 'p2_sr_ggh_ghita', ruleKey: 'g_gh', ruleTitle: 'Luật chính tả g / gh',
            ruleHint: 'Trước nguyên âm i, bé LUÔN dùng gh → ghi ta!',
            promptTemplate: '_i ta', fullWord: 'ghi ta', correctChoice: 'gh', choices: ['g', 'gh'],
            artKey: 'guitar', stageId: 'vn_u2_s8', bookPage: 109
        },
        {
            id: 'p2_sr_ggh_gheda', ruleKey: 'g_gh', ruleTitle: 'Luật chính tả g / gh',
            ruleHint: 'Trước nguyên âm ê, bé dùng gh → ghế đá!',
            promptTemplate: '_ế đá', fullWord: 'ghế đá', correctChoice: 'gh', choices: ['g', 'gh'],
            artKey: 'stone_bench', stageId: 'vn_u2_s8', bookPage: 109
        },
        {
            id: 'p2_sr_ggh_gago', ruleKey: 'g_gh', ruleTitle: 'Luật chính tả g / gh',
            ruleHint: 'Trước nguyên âm a, bé dùng g đơn → gà gô!',
            promptTemplate: '_à gô', fullWord: 'gà gô', correctChoice: 'g', choices: ['g', 'gh'],
            artKey: 'chicken', stageId: 'vn_u2_s8', bookPage: 9
        },
        {
            id: 'p2_sr_ggh_gogu', ruleKey: 'g_gh', ruleTitle: 'Luật chính tả g / gh',
            ruleHint: 'Trước nguyên âm ô, bé dùng g đơn → gỗ gụ!',
            promptTemplate: '_ỗ gụ', fullWord: 'gỗ gụ', correctChoice: 'g', choices: ['g', 'gh'],
            artKey: 'old_log', stageId: 'vn_u2_s8', bookPage: 103
        },

        // Cặp ng / ngh (tr. 23–24)
        {
            id: 'p2_sr_ngngh_cunghe', ruleKey: 'ng_ngh', ruleTitle: 'Luật chính tả ng / ngh',
            ruleHint: 'Khung xanh tr. 24: Trước e, ê, i bé LUÔN thêm chữ h → dùng ngh (củ nghệ)!',
            promptTemplate: 'củ _ệ', fullWord: 'củ nghệ', correctChoice: 'ngh', choices: ['ng', 'ngh'],
            artKey: 'turmeric', stageId: 'vn_u2_s8', bookPage: 24
        },
        {
            id: 'p2_sr_ngngh_nghihe', ruleKey: 'ng_ngh', ruleTitle: 'Luật chính tả ng / ngh',
            ruleHint: 'Trước nguyên âm i, bé LUÔN dùng ngh → nghỉ hè!',
            promptTemplate: '_ỉ hè', fullWord: 'nghỉ hè', correctChoice: 'ngh', choices: ['ng', 'ngh'],
            artKey: 'beach', stageId: 'vn_u2_s8', bookPage: 110
        },
        {
            id: 'p2_sr_ngngh_ngheto', ruleKey: 'ng_ngh', ruleTitle: 'Luật chính tả ng / ngh',
            ruleHint: 'Trước nguyên âm e, bé LUÔN dùng ngh → nghé tơ!',
            promptTemplate: '_é tơ', fullWord: 'nghé tơ', correctChoice: 'ngh', choices: ['ng', 'ngh'],
            artKey: 'calf_buffalo', stageId: 'vn_u2_s8', bookPage: 110
        },
        {
            id: 'p2_sr_ngngh_nghesi', ruleKey: 'ng_ngh', ruleTitle: 'Luật chính tả ng / ngh',
            ruleHint: 'Trước nguyên âm ê, bé LUÔN dùng ngh → nghệ sĩ!',
            promptTemplate: '_ệ sĩ', fullWord: 'nghệ sĩ', correctChoice: 'ngh', choices: ['ng', 'ngh'],
            artKey: 'violin_artist', stageId: 'vn_u2_s8', bookPage: 110
        },
        {
            id: 'p2_sr_ngngh_bingo', ruleKey: 'ng_ngh', ruleTitle: 'Luật chính tả ng / ngh',
            ruleHint: 'Khung xanh tr. 23: Trước ô (không phải e, ê, i) bé dùng ng đơn → bí ngô!',
            promptTemplate: 'bí _ô', fullWord: 'bí ngô', correctChoice: 'ng', choices: ['ng', 'ngh'],
            artKey: 'pumpkin', stageId: 'vn_u2_s8', bookPage: 23
        },
        {
            id: 'p2_sr_ngngh_cangu', ruleKey: 'ng_ngh', ruleTitle: 'Luật chính tả ng / ngh',
            ruleHint: 'Trước nguyên âm ư, bé dùng ng đơn → cá ngừ!',
            promptTemplate: 'cá _ừ', fullWord: 'cá ngừ', correctChoice: 'ng', choices: ['ng', 'ngh'],
            artKey: 'tuna_fish', stageId: 'vn_u2_s8', bookPage: 110
        },
        {
            id: 'p2_sr_ngngh_ngaba', ruleKey: 'ng_ngh', ruleTitle: 'Luật chính tả ng / ngh',
            ruleHint: 'Trước nguyên âm a, bé dùng ng đơn → ngã ba!',
            promptTemplate: '_ã ba', fullWord: 'ngã ba', correctChoice: 'ng', choices: ['ng', 'ngh'],
            artKey: 'crossroads', stageId: 'vn_u2_s8', bookPage: 110
        },
        {
            id: 'p2_sr_ngngh_bengu', ruleKey: 'ng_ngh', ruleTitle: 'Luật chính tả ng / ngh',
            ruleHint: 'Trước nguyên âm u, bé dùng ng đơn → bé ngủ!',
            promptTemplate: 'bé _ủ', fullWord: 'bé ngủ', correctChoice: 'ng', choices: ['ng', 'ngh'],
            artKey: 'sleep', stageId: 'vn_u2_s8', bookPage: 110
        },
        {
            id: 'p2_sr_ngngh_lango', ruleKey: 'ng_ngh', ruleTitle: 'Luật chính tả ng / ngh',
            ruleHint: 'Trước nguyên âm ô, bé dùng ng đơn → lá ngổ!',
            promptTemplate: 'lá _ổ', fullWord: 'lá ngổ', correctChoice: 'ng', choices: ['ng', 'ngh'],
            artKey: 'herb_ngo', stageId: 'vn_u2_s8', bookPage: 110
        },
        // Cặp câu kép ng/ngh trong cùng 1 từ: nghi ngờ!
        {
            id: 'p2_sr_ngngh_nghingo_ngh', ruleKey: 'ng_ngh', ruleTitle: 'Luật chính tả ng / ngh',
            ruleHint: 'Trước nguyên âm i, bé dùng ngh → nghi (nghi ngờ)!',
            promptTemplate: '_i ngờ', fullWord: 'nghi ngờ', correctChoice: 'ngh', choices: ['ng', 'ngh'],
            artKey: 'owl', stageId: 'vn_u2_s8', bookPage: 110
        },
        {
            id: 'p2_sr_ngngh_nghingo_ng', ruleKey: 'ng_ngh', ruleTitle: 'Luật chính tả ng / ngh',
            ruleHint: 'Trước nguyên âm ơ, bé dùng ng đơn → ngờ (nghi ngờ)!',
            promptTemplate: 'nghi _ờ', fullWord: 'nghi ngờ', correctChoice: 'ng', choices: ['ng', 'ngh'],
            artKey: 'owl', stageId: 'vn_u2_s8', bookPage: 110
        },

        // Tổng hợp thêm c/k trong Chặng 8 để hoàn chỉnh trọn Bộ ba luật e, ê, i!
        {
            id: 'p2_sr_ck_keghe', ruleKey: 'ck', ruleTitle: 'Bộ ba luật c / k (trước e, ê, i)',
            ruleHint: 'Trước nguyên âm ê, bé dùng chữ k → kê ghế!',
            promptTemplate: '_ê ghế', fullWord: 'kê ghế', correctChoice: 'k', choices: ['c', 'k'],
            artKey: 'chair', stageId: 'vn_u2_s8', bookPage: 109
        },
        {
            id: 'p2_sr_ck_cangu', ruleKey: 'ck', ruleTitle: 'Bộ ba luật c / k (trước e, ê, i)',
            ruleHint: 'Trước nguyên âm a, bé dùng chữ c → cá ngừ!',
            promptTemplate: '_á ngừ', fullWord: 'cá ngừ', correctChoice: 'c', choices: ['c', 'k'],
            artKey: 'tuna_fish', stageId: 'vn_u2_s8', bookPage: 110
        }
    ];

    // Toàn bộ 32 câu luyện đọc & điền từ Phần II (tr. 108–114)
    const SENTENCES_P2 = [
        // Chặng 6: ch, nh, kh, th, tr (tr. 108, 111, 114)
        {
            id: 'p2_s_becochuchoxu', text: 'Bé có chú chó xù.',
            words: ['Bé', 'có', 'chú', 'chó', 'xù.'],
            blankIdx: 3, blankAnswer: 'chó', blankDistractors: ['chợ', 'chở'],
            stageId: 'vn_u2_s6', bookPage: 108, artKey: 'poodle_dog'
        },
        {
            id: 'p2_s_bochomevabedicho', text: 'Bố chở mẹ và bé đi chợ.',
            words: ['Bố', 'chở', 'mẹ', 'và', 'bé', 'đi', 'chợ.'],
            blankIdx: 6, blankAnswer: 'chợ.', blankDistractors: ['chờ.', 'chó.'],
            stageId: 'vn_u2_s6', bookPage: 108, artKey: 'market'
        },
        {
            id: 'p2_s_badichovecorocato', text: 'Bà đi chợ về có rổ cá to.',
            words: ['Bà', 'đi', 'chợ', 'về', 'có', 'rổ', 'cá', 'to.'],
            blankIdx: 2, blankAnswer: 'chợ', blankDistractors: ['chở', 'chỗ'],
            stageId: 'vn_u2_s6', bookPage: 108, artKey: 'woven_basket'
        },
        {
            id: 'p2_s_bedinhenhe', text: 'Bé đi nhè nhẹ.',
            words: ['Bé', 'đi', 'nhè', 'nhẹ.'],
            blankIdx: 3, blankAnswer: 'nhẹ.', blankDistractors: ['nhà.', 'nho.'],
            stageId: 'vn_u2_s6', bookPage: 111, artKey: 'walking_kid'
        },
        {
            id: 'p2_s_nhabeongonho', text: 'Nhà bé ở ngõ nhỏ.',
            words: ['Nhà', 'bé', 'ở', 'ngõ', 'nhỏ.'],
            blankIdx: 4, blankAnswer: 'nhỏ.', blankDistractors: ['nho.', 'nhà.'],
            stageId: 'vn_u2_s6', bookPage: 111, artKey: 'house'
        },
        {
            id: 'p2_s_bodixabonhonha', text: 'Bố đi xa, bố nhớ nhà, bố nhớ mẹ và bé.',
            words: ['Bố', 'đi', 'xa,', 'bố', 'nhớ', 'nhà,', 'bố', 'nhớ', 'mẹ', 'và', 'bé.'],
            blankIdx: 4, blankAnswer: 'nhớ', blankDistractors: ['nhỏ', 'nho'],
            stageId: 'vn_u2_s6', bookPage: 111, artKey: 'family'
        },
        {
            id: 'p2_s_bevechukhi', text: 'Bé vẽ chú khỉ.',
            words: ['Bé', 'vẽ', 'chú', 'khỉ.'],
            blankIdx: 3, blankAnswer: 'khỉ.', blankDistractors: ['khế.', 'khô.'],
            stageId: 'vn_u2_s6', bookPage: 111, artKey: 'monkey'
        },
        {
            id: 'p2_s_bekhenebebocovechobo', text: 'Bé khệ nệ bê bó cỏ về cho bò.',
            words: ['Bé', 'khệ', 'nệ', 'bê', 'bó', 'cỏ', 'về', 'cho', 'bò.'],
            blankIdx: 1, blankAnswer: 'khệ', blankDistractors: ['khế', 'khô'],
            stageId: 'vn_u2_s6', bookPage: 111, artKey: 'bundle_grass'
        },
        {
            id: 'p2_s_chingakechobenghe', text: 'Chị Nga kể cho bé nghe về kì nghỉ hè ở Sa Pa.',
            words: ['Chị', 'Nga', 'kể', 'cho', 'bé', 'nghe', 'về', 'kì', 'nghỉ', 'hè', 'ở', 'Sa', 'Pa.'],
            blankIdx: 2, blankAnswer: 'kể', blankDistractors: ['khế', 'khỉ'],
            stageId: 'vn_u2_s6', bookPage: 111, artKey: 'sapa_mountain'
        },
        {
            id: 'p2_s_bedithive', text: 'Bé đi thi vẽ.',
            words: ['Bé', 'đi', 'thi', 'vẽ.'],
            blankIdx: 2, blankAnswer: 'thi', blankDistractors: ['thư', 'thỏ'],
            stageId: 'vn_u2_s6', bookPage: 114, artKey: 'artist'
        },
        {
            id: 'p2_s_nghihemechedisothu', text: 'Nghỉ hè, mẹ cho bé đi sở thú ở thủ đô.',
            words: ['Nghỉ', 'hè,', 'mẹ', 'cho', 'bé', 'đi', 'sở', 'thú', 'ở', 'thủ', 'đô.'],
            blankIdx: 7, blankAnswer: 'thú', blankDistractors: ['thư', 'thỏ'],
            stageId: 'vn_u2_s6', bookPage: 114, artKey: 'zoo'
        },
        {
            id: 'p2_s_osothucosutucoho', text: 'Ở sở thú có sư tử, có hổ và có cả khỉ.',
            words: ['Ở', 'sở', 'thú', 'có', 'sư', 'tử,', 'có', 'hổ', 'và', 'có', 'cả', 'khỉ.'],
            blankIdx: 11, blankAnswer: 'khỉ.', blankDistractors: ['khế.', 'khô.'],
            stageId: 'vn_u2_s6', bookPage: 114, artKey: 'zoo'
        },
        {
            id: 'p2_s_medixavebethuthi', text: 'Mẹ đi xa về, bé thủ thỉ: Mẹ à, bé nhớ mẹ!',
            words: ['Mẹ', 'đi', 'xa', 'về,', 'bé', 'thủ', 'thỉ:', 'Mẹ', 'à,', 'bé', 'nhớ', 'mẹ!'],
            blankIdx: 5, blankAnswer: 'thủ', blankDistractors: ['thú', 'thư'],
            stageId: 'vn_u2_s6', bookPage: 114, artKey: 'family'
        },
        {
            id: 'p2_s_bochobedinhatre', text: 'Bố chở bé đi nhà trẻ, bố chớ đi trễ giờ.',
            words: ['Bố', 'chở', 'bé', 'đi', 'nhà', 'trẻ,', 'bố', 'chớ', 'đi', 'trễ', 'giờ.'],
            blankIdx: 5, blankAnswer: 'trẻ,', blankDistractors: ['tre,', 'trê,'],
            stageId: 'vn_u2_s6', bookPage: 114, artKey: 'school'
        },

        // Chặng 7: gi, ph, qu (tr. 109, 112, 113)
        {
            id: 'p2_s_badichovecogiocaro', text: 'Bà đi chợ về có giỏ cá rô.',
            words: ['Bà', 'đi', 'chợ', 'về', 'có', 'giỏ', 'cá', 'rô.'],
            blankIdx: 5, blankAnswer: 'giỏ', blankDistractors: ['gió', 'giò'],
            stageId: 'vn_u2_s7', bookPage: 109, artKey: 'fish_basket'
        },
        {
            id: 'p2_s_mecorogiado', text: 'Mẹ có rổ giá đỗ.',
            words: ['Mẹ', 'có', 'rổ', 'giá', 'đỗ.'],
            blankIdx: 3, blankAnswer: 'giá', blankDistractors: ['già', 'giả'],
            stageId: 'vn_u2_s7', bookPage: 109, artKey: 'bean_sprouts'
        },
        {
            id: 'p2_s_bovamedigiocu', text: 'Bố và mẹ đi giỗ cụ.',
            words: ['Bố', 'và', 'mẹ', 'đi', 'giỗ', 'cụ.'],
            blankIdx: 4, blankAnswer: 'giỗ', blankDistractors: ['giỏ', 'giò'],
            stageId: 'vn_u2_s7', bookPage: 109, artKey: 'elder'
        },
        {
            id: 'p2_s_mephacaphechobo', text: 'Mẹ pha cà phê cho bố.',
            words: ['Mẹ', 'pha', 'cà', 'phê', 'cho', 'bố.'],
            blankIdx: 3, blankAnswer: 'phê', blankDistractors: ['phở', 'phố'],
            stageId: 'vn_u2_s7', bookPage: 112, artKey: 'coffee'
        },
        {
            id: 'p2_s_mevabedichophoco', text: 'Mẹ và bé đi chợ ở phố cổ.',
            words: ['Mẹ', 'và', 'bé', 'đi', 'chợ', 'ở', 'phố', 'cổ.'],
            blankIdx: 6, blankAnswer: 'phố', blankDistractors: ['phở', 'phà'],
            stageId: 'vn_u2_s7', bookPage: 112, artKey: 'old_town'
        },
        {
            id: 'p2_s_ophococnhatokenhanho', text: 'Ở phố cổ có nhà to kề nhà nhỏ.',
            words: ['Ở', 'phố', 'cổ', 'có', 'nhà', 'to', 'kề', 'nhà', 'nhỏ.'],
            blankIdx: 1, blankAnswer: 'phố', blankDistractors: ['phở', 'phê'],
            stageId: 'vn_u2_s7', bookPage: 112, artKey: 'old_town'
        },
        {
            id: 'p2_s_mevabedichoque', text: 'Mẹ và bé đi chợ quê.',
            words: ['Mẹ', 'và', 'bé', 'đi', 'chợ', 'quê.'],
            blankIdx: 5, blankAnswer: 'quê.', blankDistractors: ['quà.', 'quế.'],
            stageId: 'vn_u2_s7', bookPage: 113, artKey: 'market'
        },
        {
            id: 'p2_s_medichovecoquachobe', text: 'Mẹ đi chợ về có quà cho bé, có quả na, quả lê, quả đu đủ và có cả chả quế.',
            words: ['Mẹ', 'đi', 'chợ', 'về', 'có', 'quà', 'cho', 'bé,', 'có', 'quả', 'na,', 'quả', 'lê,', 'quả', 'đu', 'đủ', 'và', 'có', 'cả', 'chả', 'quế.'],
            blankIdx: 5, blankAnswer: 'quà', blankDistractors: ['quả', 'quạ'],
            stageId: 'vn_u2_s7', bookPage: 113, artKey: 'gift'
        },
        {
            id: 'p2_s_bomechobediquadoveque', text: 'Bố mẹ cho bé đi qua đò để về quê.',
            words: ['Bố', 'mẹ', 'cho', 'bé', 'đi', 'qua', 'đò', 'để', 'về', 'quê.'],
            blankIdx: 5, blankAnswer: 'qua', blankDistractors: ['quà', 'quả'],
            stageId: 'vn_u2_s7', bookPage: 113, artKey: 'bamboo_boat'
        },
        {
            id: 'p2_s_oquecobacodiba', text: 'Ở quê có bà, có dì ba và có cả bé Bo.',
            words: ['Ở', 'quê', 'có', 'bà,', 'có', 'dì', 'ba', 'và', 'có', 'cả', 'bé', 'Bo.'],
            blankIdx: 1, blankAnswer: 'quê', blankDistractors: ['quế', 'que'],
            stageId: 'vn_u2_s7', bookPage: 113, artKey: 'house'
        },

        // Chặng 8: gh, ng, ngh (tr. 109–110)
        {
            id: 'p2_s_obohocogheda', text: 'Ở bờ hồ có ghế đá.',
            words: ['Ở', 'bờ', 'hồ', 'có', 'ghế', 'đá.'],
            blankIdx: 4, blankAnswer: 'ghế', blankDistractors: ['ghé', 'ghề'],
            stageId: 'vn_u2_s8', bookPage: 109, artKey: 'stone_bench'
        },
        {
            id: 'p2_s_bacoghegodacuki', text: 'Bà có ghế gỗ đã cũ kĩ.',
            words: ['Bà', 'có', 'ghế', 'gỗ', 'đã', 'cũ', 'kĩ.'],
            blankIdx: 2, blankAnswer: 'ghế', blankDistractors: ['gỗ', 'ghề'],
            stageId: 'vn_u2_s8', bookPage: 109, artKey: 'chair'
        },
        {
            id: 'p2_s_bekeghechoba', text: 'Bé kê ghế cho bà.',
            words: ['Bé', 'kê', 'ghế', 'cho', 'bà.'],
            blankIdx: 2, blankAnswer: 'ghế', blankDistractors: ['gỗ', 'ghe'],
            stageId: 'vn_u2_s8', bookPage: 109, artKey: 'chair'
        },
        {
            id: 'p2_s_merubengu', text: 'Mẹ ru bé ngủ.',
            words: ['Mẹ', 'ru', 'bé', 'ngủ.'],
            blankIdx: 3, blankAnswer: 'ngủ.', blankDistractors: ['ngô.', 'ngừ.'],
            stageId: 'vn_u2_s8', bookPage: 110, artKey: 'sleep'
        },
        {
            id: 'p2_s_mechobevachingadiracho', text: 'Mẹ chở bé và chị Nga đi ra chợ.',
            words: ['Mẹ', 'chở', 'bé', 'và', 'chị', 'Nga', 'đi', 'ra', 'chợ.'],
            blankIdx: 5, blankAnswer: 'Nga', blankDistractors: ['Ngô', 'Nghé'],
            stageId: 'vn_u2_s8', bookPage: 110, artKey: 'market'
        },
        {
            id: 'p2_s_obodecochungheto', text: 'Ở bờ đê có chú nghé tơ.',
            words: ['Ở', 'bờ', 'đê', 'có', 'chú', 'nghé', 'tơ.'],
            blankIdx: 5, blankAnswer: 'nghé', blankDistractors: ['nghệ', 'nghỉ'],
            stageId: 'vn_u2_s8', bookPage: 110, artKey: 'calf_buffalo'
        },
        {
            id: 'p2_s_bomechobedinghihesapa', text: 'Bố mẹ cho bé và chị Nga đi nghỉ hè ở Sa Pa.',
            words: ['Bố', 'mẹ', 'cho', 'bé', 'và', 'chị', 'Nga', 'đi', 'nghỉ', 'hè', 'ở', 'Sa', 'Pa.'],
            blankIdx: 8, blankAnswer: 'nghỉ', blankDistractors: ['nghệ', 'nghé'],
            stageId: 'vn_u2_s8', bookPage: 110, artKey: 'sapa_mountain'
        },
        {
            id: 'p2_s_badichovecogiocalangocunghe', text: 'Bà đi chợ về có giỏ cá, lá ngổ, củ sả, củ nghệ và có cả giò chả.',
            words: ['Bà', 'đi', 'chợ', 'về', 'có', 'giỏ', 'cá,', 'lá', 'ngổ,', 'củ', 'sả,', 'củ', 'nghệ', 'và', 'có', 'cả', 'giò', 'chả.'],
            blankIdx: 12, blankAnswer: 'nghệ', blankDistractors: ['nghé', 'nghỉ'],
            stageId: 'vn_u2_s8', bookPage: 110, artKey: 'turmeric'
        }
    ];

    // 🏆 Cổng Kiểm Tra Học phần 2 (vn_u2_assess — bám sát docs/VN_PHAN2_TR20_30.md §3 + Vòng Ôn Bổ Sung cam)
    const ASSESS_U2 = {
        items: [
            // 1. vn2_digraph_id: Nhận diện & đọc đúng 11 phụ âm ghép (tr. 20–30)
            {
                modeKey: 'vn_listen_letter', assessmentCat: 'vn2_digraph_id',
                vnPayload: { kind: 'consonant', symbol: 'nh', choices: ['nh', 'ch', 'th', 'kh', 'ph'] }
            },
            {
                modeKey: 'vn_listen_letter', assessmentCat: 'vn2_digraph_id',
                vnPayload: { kind: 'consonant', symbol: 'ngh', choices: ['ng', 'ngh', 'gh', 'nh', 'kh'] }
            },
            // 2. vn2_blend_chnh: Ghép & đọc từ nhóm ch, nh, kh, th, tr
            {
                modeKey: 'vn_blend_syllable', assessmentCat: 'vn2_blend_chnh',
                vnPayload: { text: 'chó', onset: 'ch', rime: 'o', base: 'cho', tone: 'sac', artKey: 'dog' }
            },
            {
                modeKey: 'vn_word_to_pic', assessmentCat: 'vn2_blend_chnh',
                vnPayload: { word: 'chú thỏ' }
            },
            // 3. vn2_blend_giphqu: Ghép & đọc từ nhóm gi, ph, qu + Luật qu
            {
                modeKey: 'vn_word_to_pic', assessmentCat: 'vn2_blend_giphqu',
                vnPayload: { word: 'quả khế' }
            },
            {
                modeKey: 'vn_spelling_rule', assessmentCat: 'vn2_blend_giphqu',
                vnPayload: { id: 'p2_sr_qu_a' }
            },
            // 4. vn2_rule_ggh: Thành thạo cặp Chính tả g / gh (tr. 9, 21)
            {
                modeKey: 'vn_spelling_rule', assessmentCat: 'vn2_rule_ggh',
                vnPayload: { id: 'p2_sr_ggh_ghego_gh' }
            },
            {
                modeKey: 'vn_spelling_rule', assessmentCat: 'vn2_rule_ggh',
                vnPayload: { id: 'p2_sr_ggh_ghego_g' }
            },
            // 5. vn2_rule_ngngh: Thành thạo cặp Chính tả ng / ngh (tr. 23–24)
            {
                modeKey: 'vn_spelling_rule', assessmentCat: 'vn2_rule_ngngh',
                vnPayload: { id: 'p2_sr_ngngh_cunghe' }
            },
            {
                modeKey: 'vn_spelling_rule', assessmentCat: 'vn2_rule_ngngh',
                vnPayload: { id: 'p2_sr_ngngh_bingo' }
            },
            // 6. vn2_oral_read: Đọc trơn câu dài chứa chữ ghép cùng Bố Mẹ (tr. 108–114)
            {
                modeKey: 'vn_read_aloud', assessmentCat: 'vn2_oral_read',
                vnPayload: {
                    text: 'Bố chở bé đi nhà trẻ, bố chớ đi trễ giờ. Bà đi chợ về có giỏ cá, lá ngổ, củ sả, củ nghệ và có cả giò chả.',
                    artKey: 'turmeric',
                    bookPage: 114
                }
            }
        ],
        practiceByCat: {
            vn2_digraph_id: [
                { modeKey: 'vn_listen_letter', vnPayload: { kind: 'consonant', symbol: 'tr', choices: ['tr', 'ch', 'th', 'nh', 'kh'] } },
                { modeKey: 'vn_listen_letter', vnPayload: { kind: 'consonant', symbol: 'qu', choices: ['qu', 'ph', 'gi', 'gh', 'ng'] } }
            ],
            vn2_blend_chnh: [
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'nho đỏ' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'chú khỉ' } }
            ],
            vn2_blend_giphqu: [
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'giỏ cá' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'cà phê' } },
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'quà quê' } }
            ],
            vn2_rule_ggh: [
                { modeKey: 'vn_spelling_rule', vnPayload: { id: 'p2_sr_ggh_goghe_gh' } },
                { modeKey: 'vn_spelling_rule', vnPayload: { id: 'p2_sr_ggh_gago' } }
            ],
            vn2_rule_ngngh: [
                { modeKey: 'vn_spelling_rule', vnPayload: { id: 'p2_sr_ngngh_nghihe' } },
                { modeKey: 'vn_spelling_rule', vnPayload: { id: 'p2_sr_ngngh_cangu' } }
            ],
            vn2_oral_read: [
                {
                    modeKey: 'vn_read_aloud',
                    vnPayload: {
                        text: 'Bà có ghế gỗ đã cũ kĩ. Bé kê ghế cho bà.',
                        artKey: 'chair',
                        bookPage: 109
                    }
                }
            ]
        }
    };

    VnDataRegistry.registerPart('p2', {
        vowels: [],
        consonants: CONSONANTS_P2,
        rimes: [],
        words: WORDS_P2,
        spellingRules: SPELLING_RULES_P2,
        sentences: SENTENCES_P2,
        stories: [],
        assessments: {
            vn_u2_assess: ASSESS_U2
        }
    });
})();
