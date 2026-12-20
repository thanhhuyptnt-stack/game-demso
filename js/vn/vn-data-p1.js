/* =========================================================================
 * DỮ LIỆU TIẾNG VIỆT PHẦN 1 — HỌC PHẦN 1 (CHẶNG 1 → CHẶNG 5 + KIỂM TRA 1)
 * Nguồn: Tập Đánh Vần Tiếng Việt (Thanh Hương, NXB Hà Nội 2026)
 * Phạm vi: tr. 3–19 (12 Nguyên âm, 5 Dấu thanh, 15 Phụ âm đơn b→x)
 *        + Phần II Luyện Đọc tr. 101–108, 112 (kèm làm quen phụ âm p)
 * ========================================================================= */
(function () {
    if (typeof VnDataRegistry === 'undefined') return;

    const VOWELS_P1 = [
        {
            id: 'a', symbol: 'a', readAs: 'a', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'a_group',
            toneForms: { ngang: 'a', sac: 'á', huyen: 'à', hoi: 'ả', nga: 'ã', nang: 'ạ' },
            keyword: { word: 'ca', artKey: 'cup' }
        },
        {
            id: 'ă', symbol: 'ă', readAs: 'á', hasTones: false, bookPage: 3, stageId: 'vn_u1_s1', group: 'a_group',
            note: 'Nguyên âm ă luôn đi kèm âm cuối (không đứng mở 1 mình có dấu)',
            keyword: { word: 'bé ăn', artKey: 'eat_baby' }
        },
        {
            id: 'â', symbol: 'â', readAs: 'ớ', hasTones: false, bookPage: 3, stageId: 'vn_u1_s1', group: 'a_group',
            note: 'Nguyên âm â luôn đi kèm âm cuối (không đứng mở 1 mình có dấu)',
            keyword: { word: 'ấm trà', artKey: 'teapot' }
        },
        {
            id: 'e', symbol: 'e', readAs: 'e', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'e_group',
            toneForms: { ngang: 'e', sac: 'é', huyen: 'è', hoi: 'ẻ', nga: 'ẽ', nang: 'ẹ' },
            keyword: { word: 'em bé', artKey: 'baby' }
        },
        {
            id: 'ê', symbol: 'ê', readAs: 'ê', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'e_group',
            toneForms: { ngang: 'ê', sac: 'ế', huyen: 'ề', hoi: 'ể', nga: 'ễ', nang: 'ệ' },
            keyword: { word: 'con bê', artKey: 'cow_calf' }
        },
        {
            id: 'i', symbol: 'i', readAs: 'i', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'i_group',
            toneForms: { ngang: 'i', sac: 'í', huyen: 'ì', hoi: 'ỉ', nga: 'ĩ', nang: 'ị' },
            keyword: { word: 'viên bi', artKey: 'marble' }
        },
        {
            id: 'o', symbol: 'o', readAs: 'o', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'o_group',
            toneForms: { ngang: 'o', sac: 'ó', huyen: 'ò', hoi: 'ỏ', nga: 'õ', nang: 'ọ' },
            keyword: { word: 'cái lọ', artKey: 'vase' }
        },
        {
            id: 'ô', symbol: 'ô', readAs: 'ô', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'o_group',
            toneForms: { ngang: 'ô', sac: 'ố', huyen: 'ồ', hoi: 'ổ', nga: 'ỗ', nang: 'ộ' },
            keyword: { word: 'ô tô', artKey: 'car' }
        },
        {
            id: 'ơ', symbol: 'ơ', readAs: 'ơ', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'o_group',
            toneForms: { ngang: 'ơ', sac: 'ớ', huyen: 'ờ', hoi: 'ở', nga: 'ỡ', nang: 'ợ' },
            keyword: { word: 'cái nơ', artKey: 'bow' }
        },
        {
            id: 'u', symbol: 'u', readAs: 'u', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'u_group',
            toneForms: { ngang: 'u', sac: 'ú', huyen: 'ù', hoi: 'ủ', nga: 'ũ', nang: 'ụ' },
            keyword: { word: 'nụ hoa', artKey: 'flower_bud' }
        },
        {
            id: 'ư', symbol: 'ư', readAs: 'ư', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'u_group',
            toneForms: { ngang: 'ư', sac: 'ứ', huyen: 'ừ', hoi: 'ử', nga: 'ữ', nang: 'ự' },
            keyword: { word: 'sư tử', artKey: 'lion' }
        },
        {
            id: 'y', symbol: 'y', readAs: 'i', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'i_group',
            toneForms: { ngang: 'y', sac: 'ý', huyen: 'ỳ', hoi: 'ỷ', nga: 'ỹ', nang: 'ỵ' },
            keyword: { word: 'y tá', artKey: 'nurse' }
        }
    ];

    // 15 Phụ âm đơn (tr. 5–19) + làm quen p (tr. 112)
    const CONSONANTS_P1 = [
        /* -------------------- CHẶNG 2: b, c, d, đ (tr. 5–8) -------------------- */
        {
            id: 'b', symbol: 'b', readAs: 'bờ', isDigraph: false, bookPage: 5, readPage: 101, stageId: 'vn_u1_s2',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
            keyword: { word: 'bò', spell: ['bờ', 'o', 'bo', 'huyền', 'bò'], artKey: 'cow' },
            sampleSyllables: [
                { text: 'ba', onset: 'b', rime: 'a', tone: 'ngang', base: 'ba' },
                { text: 'bà', onset: 'b', rime: 'a', tone: 'huyen', base: 'ba', artKey: 'grandma_baby' },
                { text: 'bò', onset: 'b', rime: 'o', tone: 'huyen', base: 'bo', artKey: 'cow' },
                { text: 'bó', onset: 'b', rime: 'o', tone: 'sac', base: 'bo', artKey: 'bundle_grass' },
                { text: 'bố', onset: 'b', rime: 'ô', tone: 'sac', base: 'bô', artKey: 'family' },
                { text: 'bờ', onset: 'b', rime: 'ơ', tone: 'huyen', base: 'bơ', artKey: 'river_dike' },
                { text: 'bé', onset: 'b', rime: 'e', tone: 'sac', base: 'be', artKey: 'baby' },
                { text: 'bê', onset: 'b', rime: 'ê', tone: 'ngang', base: 'bê', artKey: 'cow_calf' },
                { text: 'bế', onset: 'b', rime: 'ê', tone: 'sac', base: 'bê', artKey: 'grandma_baby' },
                { text: 'bể', onset: 'b', rime: 'ê', tone: 'hoi', base: 'bê', artKey: 'fish_tank' },
                { text: 'bi', onset: 'b', rime: 'i', tone: 'ngang', base: 'bi', artKey: 'marble' },
                { text: 'bí', onset: 'b', rime: 'i', tone: 'sac', base: 'bi', artKey: 'pumpkin' }
            ]
        },
        {
            id: 'c', symbol: 'c', readAs: 'cờ', isDigraph: false, bookPage: 6, readPage: 101, stageId: 'vn_u1_s2',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'u', 'ư'],
            ruleNote: 'Phụ âm c không ghép được với e, ê, i, y',
            keyword: { word: 'cá', spell: ['cờ', 'a', 'ca', 'sắc', 'cá'], artKey: 'fish' },
            sampleSyllables: [
                { text: 'ca', onset: 'c', rime: 'a', tone: 'ngang', base: 'ca', artKey: 'cup' },
                { text: 'cá', onset: 'c', rime: 'a', tone: 'sac', base: 'ca', artKey: 'fish' },
                { text: 'cà', onset: 'c', rime: 'a', tone: 'huyen', base: 'ca', artKey: 'pickled_jar' },
                { text: 'cò', onset: 'c', rime: 'o', tone: 'huyen', base: 'co', artKey: 'stork' },
                { text: 'cỏ', onset: 'c', rime: 'o', tone: 'hoi', base: 'co', artKey: 'bundle_grass' },
                { text: 'có', onset: 'c', rime: 'o', tone: 'sac', base: 'co' },
                { text: 'cô', onset: 'c', rime: 'ô', tone: 'ngang', base: 'cô' },
                { text: 'cổ', onset: 'c', rime: 'ô', tone: 'hoi', base: 'cô', artKey: 'stork' },
                { text: 'cờ', onset: 'c', rime: 'ơ', tone: 'huyen', base: 'cơ', artKey: 'flag_vn' },
                { text: 'củ', onset: 'c', rime: 'u', tone: 'hoi', base: 'cu', artKey: 'taro_root' },
                { text: 'cụ', onset: 'c', rime: 'u', tone: 'nang', base: 'cu' }
            ]
        },
        {
            id: 'd', symbol: 'd', readAs: 'dờ', isDigraph: false, bookPage: 7, readPage: 102, stageId: 'vn_u1_s2',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
            ruleNote: 'Phân biệt nét thẳng không gạch ngang của d với chữ đ',
            keyword: { word: 'dê', spell: ['dờ', 'ê', 'dê'], artKey: 'goat' },
            sampleSyllables: [
                { text: 'da', onset: 'd', rime: 'a', tone: 'ngang', base: 'da' },
                { text: 'dạ', onset: 'd', rime: 'a', tone: 'nang', base: 'da' },
                { text: 'dò', onset: 'd', rime: 'o', tone: 'huyen', base: 'do' },
                { text: 'dỗ', onset: 'd', rime: 'ô', tone: 'nga', base: 'dô', artKey: 'grandma_baby' },
                { text: 'dở', onset: 'd', rime: 'ơ', tone: 'hoi', base: 'dơ' },
                { text: 'dè', onset: 'd', rime: 'e', tone: 'huyen', base: 'de' },
                { text: 'dê', onset: 'd', rime: 'ê', tone: 'ngang', base: 'dê', artKey: 'goat' },
                { text: 'dế', onset: 'd', rime: 'ê', tone: 'sac', base: 'dê', artKey: 'cricket' },
                { text: 'dễ', onset: 'd', rime: 'ê', tone: 'nga', base: 'dê' },
                { text: 'dì', onset: 'd', rime: 'i', tone: 'huyen', base: 'di' },
                { text: 'dù', onset: 'd', rime: 'u', tone: 'huyen', base: 'du', artKey: 'umbrella' },
                { text: 'dữ', onset: 'd', rime: 'ư', tone: 'nga', base: 'dư', artKey: 'tiger' }
            ]
        },
        {
            id: 'đ', symbol: 'đ', readAs: 'đờ', isDigraph: false, bookPage: 8, readPage: 102, stageId: 'vn_u1_s2',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
            // Giữ đúng quy ước lọc bỏ ô nhạy cảm của sách tr. 8: hàng 'đi' chỉ dùng 'đi'; hàng 'đu' bỏ 'đù, đụ'!
            blockedSyllables: ['đí', 'đì', 'đỉ', 'đĩ', 'đị', 'đù', 'đụ'],
            ruleNote: 'Bảng chữ đ (tr. 8): hàng đi chỉ dùng tiếng "đi", hàng đu bỏ các ô không dùng cho trẻ nhỏ',
            keyword: { word: 'đỗ', spell: ['đờ', 'ô', 'đô', 'ngã', 'đỗ'], artKey: 'pod_bean' },
            sampleSyllables: [
                { text: 'đa', onset: 'đ', rime: 'a', tone: 'ngang', base: 'đa', artKey: 'leaf' },
                { text: 'đá', onset: 'đ', rime: 'a', tone: 'sac', base: 'đa' },
                { text: 'đà', onset: 'đ', rime: 'a', tone: 'huyen', base: 'đa', artKey: 'lizard' },
                { text: 'đò', onset: 'đ', rime: 'o', tone: 'huyen', base: 'đo', artKey: 'bamboo_boat' },
                { text: 'đỏ', onset: 'đ', rime: 'o', tone: 'hoi', base: 'đo', artKey: 'pumpkin' },
                { text: 'đỗ', onset: 'đ', rime: 'ô', tone: 'nga', base: 'đô', artKey: 'pod_bean' },
                { text: 'đổ', onset: 'đ', rime: 'ô', tone: 'hoi', base: 'đô' },
                { text: 'đỡ', onset: 'đ', rime: 'ơ', tone: 'nga', base: 'đơ' },
                { text: 'đẻ', onset: 'đ', rime: 'e', tone: 'hoi', base: 'đe', artKey: 'hen_nest' },
                { text: 'đê', onset: 'đ', rime: 'ê', tone: 'ngang', base: 'đê', artKey: 'river_dike' },
                { text: 'đi', onset: 'đ', rime: 'i', tone: 'ngang', base: 'đi', artKey: 'walking_kid' },
                { text: 'đu', onset: 'đ', rime: 'u', tone: 'ngang', base: 'đu', artKey: 'papaya' },
                { text: 'đủ', onset: 'đ', rime: 'u', tone: 'hoi', base: 'đu', artKey: 'papaya' }
            ]
        },

        /* -------------------- CHẶNG 3: g, h, k, l (tr. 9–12) -------------------- */
        {
            id: 'g', symbol: 'g', readAs: 'gờ', isDigraph: false, bookPage: 9, readPage: 103, stageId: 'vn_u1_s3',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'u', 'ư'],
            ruleNote: 'Phụ âm g không ghép được với e, ê, i, y',
            keyword: { word: 'gà', spell: ['gờ', 'a', 'ga', 'huyền', 'gà'], artKey: 'chicken' },
            sampleSyllables: [
                { text: 'ga', onset: 'g', rime: 'a', tone: 'ngang', base: 'ga' },
                { text: 'gà', onset: 'g', rime: 'a', tone: 'huyen', base: 'ga', artKey: 'chicken' },
                { text: 'gõ', onset: 'g', rime: 'o', tone: 'nga', base: 'go' },
                { text: 'gô', onset: 'g', rime: 'ô', tone: 'ngang', base: 'gô', artKey: 'chicken' },
                { text: 'gỗ', onset: 'g', rime: 'ô', tone: 'nga', base: 'gô', artKey: 'old_log' },
                { text: 'gờ', onset: 'g', rime: 'ơ', tone: 'huyen', base: 'gơ' },
                { text: 'gỡ', onset: 'g', rime: 'ơ', tone: 'nga', base: 'gơ' },
                { text: 'gụ', onset: 'g', rime: 'u', tone: 'nang', base: 'gu', artKey: 'old_log' },
                { text: 'gù', onset: 'g', rime: 'u', tone: 'huyen', base: 'gu' }
            ]
        },
        {
            id: 'h', symbol: 'h', readAs: 'hờ', isDigraph: false, bookPage: 10, readPage: 103, stageId: 'vn_u1_s3',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
            keyword: { word: 'hổ', spell: ['hờ', 'ô', 'hô', 'hỏi', 'hổ'], artKey: 'tiger' },
            sampleSyllables: [
                { text: 'ha', onset: 'h', rime: 'a', tone: 'ngang', base: 'ha' },
                { text: 'hà', onset: 'h', rime: 'a', tone: 'huyen', base: 'ha' },
                { text: 'hả', onset: 'h', rime: 'a', tone: 'hoi', base: 'ha' },
                { text: 'ho', onset: 'h', rime: 'o', tone: 'ngang', base: 'ho' },
                { text: 'hồ', onset: 'h', rime: 'ô', tone: 'huyen', base: 'hô', artKey: 'fish_pond' },
                { text: 'hổ', onset: 'h', rime: 'ô', tone: 'hoi', base: 'hô', artKey: 'tiger' },
                { text: 'hở', onset: 'h', rime: 'ơ', tone: 'hoi', base: 'hơ' },
                { text: 'hè', onset: 'h', rime: 'e', tone: 'huyen', base: 'he', artKey: 'cicada' },
                { text: 'hẹ', onset: 'h', rime: 'e', tone: 'nang', base: 'he', artKey: 'chive_leaf' },
                { text: 'hé', onset: 'h', rime: 'e', tone: 'sac', base: 'he' },
                { text: 'hê', onset: 'h', rime: 'ê', tone: 'ngang', base: 'hê' },
                { text: 'hi', onset: 'h', rime: 'i', tone: 'ngang', base: 'hi' },
                { text: 'hú', onset: 'h', rime: 'u', tone: 'sac', base: 'hu' }
            ]
        },
        {
            id: 'k', symbol: 'k', readAs: 'ca', isDigraph: false, bookPage: 11, readPage: 104, stageId: 'vn_u1_s3',
            allowedVowels: ['e', 'ê', 'i', 'y'],
            ruleNote: 'Phụ âm k không ghép được với a, o, ô, ơ — chỉ đi với e, ê, i, y',
            keyword: { word: 'kẻ', spell: ['ca', 'e', 'ke', 'hỏi', 'kẻ'], artKey: 'ruler' },
            sampleSyllables: [
                { text: 'ke', onset: 'k', rime: 'e', tone: 'ngang', base: 'ke', artKey: 'ruler' },
                { text: 'kẻ', onset: 'k', rime: 'e', tone: 'hoi', base: 'ke', artKey: 'ruler' },
                { text: 'kẽ', onset: 'k', rime: 'e', tone: 'nga', base: 'ke' },
                { text: 'kê', onset: 'k', rime: 'ê', tone: 'ngang', base: 'kê' },
                { text: 'kể', onset: 'k', rime: 'ê', tone: 'hoi', base: 'kê' },
                { text: 'kệ', onset: 'k', rime: 'ê', tone: 'nang', base: 'kê', artKey: 'wood_shelf' },
                { text: 'kì', onset: 'k', rime: 'i', tone: 'huyen', base: 'ki', artKey: 'lizard' },
                { text: 'kĩ', onset: 'k', rime: 'i', tone: 'nga', base: 'ki' },
                { text: 'kí', onset: 'k', rime: 'i', tone: 'sac', base: 'ki' },
                { text: 'kỳ', onset: 'k', rime: 'y', tone: 'huyen', base: 'ky' }
            ]
        },
        {
            id: 'l', symbol: 'l', readAs: 'lờ', isDigraph: false, bookPage: 12, readPage: 104, stageId: 'vn_u1_s3',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư', 'y'],
            keyword: { word: 'lê', spell: ['lờ', 'ê', 'lê'], artKey: 'pear' },
            sampleSyllables: [
                { text: 'la', onset: 'l', rime: 'a', tone: 'ngang', base: 'la' },
                { text: 'lá', onset: 'l', rime: 'a', tone: 'sac', base: 'la', artKey: 'leaf' },
                { text: 'lạ', onset: 'l', rime: 'a', tone: 'nang', base: 'la' },
                { text: 'lo', onset: 'l', rime: 'o', tone: 'ngang', base: 'lo' },
                { text: 'lò', onset: 'l', rime: 'o', tone: 'huyen', base: 'lo', artKey: 'spring_coil' },
                { text: 'lọ', onset: 'l', rime: 'o', tone: 'nang', base: 'lo', artKey: 'pickled_jar' },
                { text: 'lơ', onset: 'l', rime: 'ơ', tone: 'ngang', base: 'lơ' },
                { text: 'lê', onset: 'l', rime: 'ê', tone: 'ngang', base: 'lê', artKey: 'pear' },
                { text: 'lề', onset: 'l', rime: 'ê', tone: 'huyen', base: 'lê' },
                { text: 'lì', onset: 'l', rime: 'i', tone: 'huyen', base: 'li', artKey: 'envelope' },
                { text: 'ly', onset: 'l', rime: 'y', tone: 'ngang', base: 'ly', artKey: 'cup' }
            ]
        },

        /* -------------------- CHẶNG 4: m, n, r, s (tr. 13–16) -------------------- */
        {
            id: 'm', symbol: 'm', readAs: 'mờ', isDigraph: false, bookPage: 13, readPage: 105, stageId: 'vn_u1_s4',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'y'],
            ruleNote: 'Phân biệt trực quan 3 chân của chữ m với 2 chân của chữ n',
            keyword: { word: 'mẹ', spell: ['mờ', 'e', 'me', 'nặng', 'mẹ'], artKey: 'family' },
            sampleSyllables: [
                { text: 'má', onset: 'm', rime: 'a', tone: 'sac', base: 'ma', artKey: 'family' },
                { text: 'mạ', onset: 'm', rime: 'a', tone: 'nang', base: 'ma', artKey: 'rice_seedling' },
                { text: 'mỏ', onset: 'm', rime: 'o', tone: 'hoi', base: 'mo' },
                { text: 'mơ', onset: 'm', rime: 'ơ', tone: 'ngang', base: 'mơ' },
                { text: 'mở', onset: 'm', rime: 'ơ', tone: 'hoi', base: 'mơ' },
                { text: 'me', onset: 'm', rime: 'e', tone: 'ngang', base: 'me', artKey: 'tamarind_leaf' },
                { text: 'mè', onset: 'm', rime: 'e', tone: 'huyen', base: 'me', artKey: 'fish' },
                { text: 'mẹ', onset: 'm', rime: 'e', tone: 'nang', base: 'me', artKey: 'family' },
                { text: 'mê', onset: 'm', rime: 'ê', tone: 'ngang', base: 'mê' },
                { text: 'mì', onset: 'm', rime: 'i', tone: 'huyen', base: 'mi' },
                { text: 'mũ', onset: 'm', rime: 'u', tone: 'nga', base: 'mu', artKey: 'wool_hat' }
            ]
        },
        {
            id: 'n', symbol: 'n', readAs: 'nờ', isDigraph: false, bookPage: 14, readPage: 105, stageId: 'vn_u1_s4',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
            ruleNote: 'Tránh nhầm phát âm n / l (na – lê, nơ – lọ)',
            keyword: { word: 'na', spell: ['nờ', 'a', 'na'], artKey: 'custard_apple' },
            sampleSyllables: [
                { text: 'na', onset: 'n', rime: 'a', tone: 'ngang', base: 'na', artKey: 'custard_apple' },
                { text: 'ná', onset: 'n', rime: 'a', tone: 'sac', base: 'na' },
                { text: 'no', onset: 'n', rime: 'o', tone: 'ngang', base: 'no' },
                { text: 'nô', onset: 'n', rime: 'ô', tone: 'ngang', base: 'nô', artKey: 'boat' },
                { text: 'nơ', onset: 'n', rime: 'ơ', tone: 'ngang', base: 'nơ', artKey: 'bow' },
                { text: 'nở', onset: 'n', rime: 'ơ', tone: 'hoi', base: 'nơ', artKey: 'flower' },
                { text: 'nê', onset: 'n', rime: 'ê', tone: 'ngang', base: 'nê' },
                { text: 'nỉ', onset: 'n', rime: 'i', tone: 'hoi', base: 'ni', artKey: 'wool_hat' },
                { text: 'nụ', onset: 'n', rime: 'u', tone: 'nang', base: 'nu', artKey: 'flower_bud' },
                { text: 'nữ', onset: 'n', rime: 'ư', tone: 'nga', base: 'nư' }
            ]
        },
        {
            id: 'r', symbol: 'r', readAs: 'rờ', isDigraph: false, bookPage: 15, readPage: 106, stageId: 'vn_u1_s4',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
            keyword: { word: 'rổ', spell: ['rờ', 'ô', 'rô', 'hỏi', 'rổ'], artKey: 'woven_basket' },
            sampleSyllables: [
                { text: 'ra', onset: 'r', rime: 'a', tone: 'ngang', base: 'ra' },
                { text: 'rá', onset: 'r', rime: 'a', tone: 'sac', base: 'ra', artKey: 'woven_basket' },
                { text: 'rạ', onset: 'r', rime: 'a', tone: 'nang', base: 'ra', artKey: 'straw_bundle' },
                { text: 'rõ', onset: 'r', rime: 'o', tone: 'nga', base: 'ro' },
                { text: 'rô', onset: 'r', rime: 'ô', tone: 'ngang', base: 'rô', artKey: 'fish' },
                { text: 'rổ', onset: 'r', rime: 'ô', tone: 'hoi', base: 'rô', artKey: 'woven_basket' },
                { text: 'rẻ', onset: 'r', rime: 'e', tone: 'hoi', base: 're' },
                { text: 'rễ', onset: 'r', rime: 'ê', tone: 'nga', base: 'rê', artKey: 'tree_roots' },
                { text: 'ru', onset: 'r', rime: 'u', tone: 'ngang', base: 'ru' },
                { text: 'rủ', onset: 'r', rime: 'u', tone: 'hoi', base: 'ru' }
            ]
        },
        {
            id: 's', symbol: 's', readAs: 'sờ', isDigraph: false, bookPage: 16, readPage: 106, stageId: 'vn_u1_s4',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư', 'y'],
            keyword: { word: 'su su', spell: ['sờ', 'u', 'su'], artKey: 'chayote' },
            sampleSyllables: [
                { text: 'sa', onset: 's', rime: 'a', tone: 'ngang', base: 'sa', artKey: 'sapa_mountain' },
                { text: 'sả', onset: 's', rime: 'a', tone: 'hoi', base: 'sa', artKey: 'lemongrass' },
                { text: 'sò', onset: 's', rime: 'o', tone: 'huyen', base: 'so', artKey: 'shell' },
                { text: 'sô', onset: 's', rime: 'ô', tone: 'ngang', base: 'sô', artKey: 'chocolate' },
                { text: 'số', onset: 's', rime: 'ô', tone: 'sac', base: 'sô', artKey: 'lottery_ticket' },
                { text: 'sổ', onset: 's', rime: 'ô', tone: 'hoi', base: 'sô', artKey: 'red_book' },
                { text: 'sợ', onset: 's', rime: 'ơ', tone: 'nang', base: 'sơ' },
                { text: 'sẻ', onset: 's', rime: 'e', tone: 'hoi', base: 'se', artKey: 'sparrow' },
                { text: 'sĩ', onset: 's', rime: 'i', tone: 'nga', base: 'si' },
                { text: 'su', onset: 's', rime: 'u', tone: 'ngang', base: 'su', artKey: 'chayote' },
                { text: 'sư', onset: 's', rime: 'ư', tone: 'ngang', base: 'sư', artKey: 'lion' }
            ]
        },

        /* -------------------- CHẶNG 5: t, v, x + làm quen p (tr. 17–19, 112) -------------------- */
        {
            id: 't', symbol: 't', readAs: 'tờ', isDigraph: false, bookPage: 17, readPage: 107, stageId: 'vn_u1_s5',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư', 'y'],
            keyword: { word: 'tủ', spell: ['tờ', 'u', 'tu', 'hỏi', 'tủ'], artKey: 'wooden_cabinet' },
            sampleSyllables: [
                { text: 'tá', onset: 't', rime: 'a', tone: 'sac', base: 'ta', artKey: 'nurse' },
                { text: 'to', onset: 't', rime: 'o', tone: 'ngang', base: 'to' },
                { text: 'tò', onset: 't', rime: 'o', tone: 'huyen', base: 'to', artKey: 'wasp' },
                { text: 'tô', onset: 't', rime: 'ô', tone: 'ngang', base: 'tô', artKey: 'car' },
                { text: 'tổ', onset: 't', rime: 'ô', tone: 'hoi', base: 'tô', artKey: 'nest' },
                { text: 'tờ', onset: 't', rime: 'ơ', tone: 'huyen', base: 'tơ', artKey: 'lottery_ticket' },
                { text: 'tê', onset: 't', rime: 'ê', tone: 'ngang', base: 'tê', artKey: 'pate' },
                { text: 'tí', onset: 't', rime: 'i', tone: 'sac', base: 'ti' },
                { text: 'tỉ', onset: 't', rime: 'i', tone: 'hoi', base: 'ti' },
                { text: 'tủ', onset: 't', rime: 'u', tone: 'hoi', base: 'tu', artKey: 'wooden_cabinet' },
                { text: 'từ', onset: 't', rime: 'ư', tone: 'huyen', base: 'tư', artKey: 'taro_root' },
                { text: 'tử', onset: 't', rime: 'ư', tone: 'hoi', base: 'tư', artKey: 'lion' }
            ]
        },
        {
            id: 'v', symbol: 'v', readAs: 'vờ', isDigraph: false, bookPage: 18, readPage: 107, stageId: 'vn_u1_s5',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư', 'y'],
            keyword: { word: 've', spell: ['vờ', 'e', 've'], artKey: 'cicada' },
            sampleSyllables: [
                { text: 'và', onset: 'v', rime: 'a', tone: 'huyen', base: 'va' },
                { text: 'vò', onset: 'v', rime: 'o', tone: 'huyen', base: 'vo', artKey: 'wasp' },
                { text: 'vỏ', onset: 'v', rime: 'o', tone: 'hoi', base: 'vo', artKey: 'shell' },
                { text: 'vỗ', onset: 'v', rime: 'ô', tone: 'nga', base: 'vô' },
                { text: 'vở', onset: 'v', rime: 'ơ', tone: 'hoi', base: 'vơ', artKey: 'book' },
                { text: 've', onset: 'v', rime: 'e', tone: 'ngang', base: 've', artKey: 'cicada' },
                { text: 'vé', onset: 'v', rime: 'e', tone: 'sac', base: 've', artKey: 'lottery_ticket' },
                { text: 'vẽ', onset: 'v', rime: 'e', tone: 'nga', base: 've', artKey: 'pencil' },
                { text: 'về', onset: 'v', rime: 'ê', tone: 'huyen', base: 'vê' },
                { text: 'vù', onset: 'v', rime: 'u', tone: 'huyen', base: 'vu' }
            ]
        },
        {
            id: 'x', symbol: 'x', readAs: 'xờ', isDigraph: false, bookPage: 19, readPage: 108, stageId: 'vn_u1_s5',
            allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
            ruleNote: 'Phân biệt âm x (xô, xe bò) với âm s (su su, củ sả)',
            keyword: { word: 'xô', spell: ['xờ', 'ô', 'xô'], artKey: 'bucket' },
            sampleSyllables: [
                { text: 'xa', onset: 'x', rime: 'a', tone: 'ngang', base: 'xa' },
                { text: 'xo', onset: 'x', rime: 'o', tone: 'ngang', base: 'xo', artKey: 'spring_coil' },
                { text: 'xô', onset: 'x', rime: 'ô', tone: 'ngang', base: 'xô', artKey: 'bucket' },
                { text: 'xe', onset: 'x', rime: 'e', tone: 'ngang', base: 'xe', artKey: 'ox_cart' },
                { text: 'xé', onset: 'x', rime: 'e', tone: 'sac', base: 'xe' },
                { text: 'xì', onset: 'x', rime: 'i', tone: 'huyen', base: 'xi', artKey: 'envelope' },
                { text: 'xu', onset: 'x', rime: 'u', tone: 'ngang', base: 'xu' }
            ]
        },
        {
            id: 'p', symbol: 'p', readAs: 'pờ', isDigraph: false, bookPage: 112, readPage: 112, stageId: 'vn_u1_s5',
            allowedVowels: ['a', 'i', 'ô'],
            ruleNote: 'Làm quen phụ âm p trong các từ quen thuộc Phần II tr. 112 (pin, pa tê, Sa Pa)',
            keyword: { word: 'pa tê', spell: ['pờ', 'a', 'pa'], artKey: 'pate' },
            sampleSyllables: [
                { text: 'pa', onset: 'p', rime: 'a', tone: 'ngang', base: 'pa', artKey: 'pate' },
                { text: 'pí', onset: 'p', rime: 'i', tone: 'sac', base: 'pi', artKey: 'car' },
                { text: 'pô', onset: 'p', rime: 'ô', tone: 'ngang', base: 'pô', artKey: 'car' }
            ]
        }
    ];

    // Toàn bộ kho từ tranh & từ ghép Phần II (tr. 101–108, 112)
    const WORDS_P1 = [
        // Chặng 2: b, c, d, đ (tr. 101–102)
        { id: 'p1_w_bebi', word: 'bé bi', syllables: ['bé', 'bi'], focus: 'b', stageId: 'vn_u1_s2', bookPage: 101, artKey: 'baby_bi', distractors: ['bò bê', 'bà ba', 'be bé'] },
        { id: 'p1_w_bobe', word: 'bò bê', syllables: ['bò', 'bê'], focus: 'b', stageId: 'vn_u1_s2', bookPage: 101, artKey: 'cow_calf', distractors: ['bà ba', 'bé bi', 'bó cỏ'] },
        { id: 'p1_w_baba', word: 'bà ba', syllables: ['bà', 'ba'], focus: 'b', stageId: 'vn_u1_s2', bookPage: 101, artKey: 'baba_shirt', distractors: ['bò bê', 'bé bi', 'bề bề'] },
        { id: 'p1_w_bebe', word: 'bề bề', syllables: ['bề', 'bề'], focus: 'b', stageId: 'vn_u1_s2', bookPage: 101, artKey: 'mantis_shrimp', distractors: ['bò bê', 'bà ba', 'bể cá'] },
        { id: 'p1_w_caco', word: 'cá cờ', syllables: ['cá', 'cờ'], focus: 'c', stageId: 'vn_u1_s2', bookPage: 101, artKey: 'flag_fish', distractors: ['cổ cò', 'bó cỏ', 'bể cá'] },
        { id: 'p1_w_coco', word: 'cổ cò', syllables: ['cổ', 'cò'], focus: 'c', stageId: 'vn_u1_s2', bookPage: 101, artKey: 'stork', distractors: ['cá cờ', 'bó cỏ', 'cụ cố'] },
        { id: 'p1_w_beca', word: 'bể cá', syllables: ['bể', 'cá'], focus: 'c', stageId: 'vn_u1_s2', bookPage: 101, artKey: 'fish_tank', distractors: ['cá cờ', 'bó cỏ', 'bò bê'] },
        { id: 'p1_w_boco', word: 'bó cỏ', syllables: ['bó', 'cỏ'], focus: 'c', stageId: 'vn_u1_s2', bookPage: 101, artKey: 'bundle_grass', distractors: ['cổ cò', 'cá cờ', 'bờ đê'] },
        { id: 'p1_w_dade', word: 'da dê', syllables: ['da', 'dê'], focus: 'd', stageId: 'vn_u1_s2', bookPage: 102, artKey: 'goat', distractors: ['da bò', 'ô dù', 'đu đủ'] },
        { id: 'p1_w_odu', word: 'ô dù', syllables: ['ô', 'dù'], focus: 'd', stageId: 'vn_u1_s2', bookPage: 102, artKey: 'umbrella', distractors: ['ô tô', 'đu đủ', 'da dê'] },
        { id: 'p1_w_dudu', word: 'đu đủ', syllables: ['đu', 'đủ'], focus: 'đ', stageId: 'vn_u1_s2', bookPage: 102, artKey: 'papaya', distractors: ['bí đỏ', 'đi đò', 'ô dù'] },
        { id: 'p1_w_bido', word: 'bí đỏ', syllables: ['bí', 'đỏ'], focus: 'đ', stageId: 'vn_u1_s2', bookPage: 102, artKey: 'pumpkin', distractors: ['đu đủ', 'đo đỏ', 'bờ đê'] },
        { id: 'p1_w_dido', word: 'đi đò', syllables: ['đi', 'đò'], focus: 'đ', stageId: 'vn_u1_s2', bookPage: 102, artKey: 'bamboo_boat', distractors: ['đi bộ', 'bí đỏ', 'đu đủ'] },
        { id: 'p1_w_bode', word: 'bờ đê', syllables: ['bờ', 'đê'], focus: 'đ', stageId: 'vn_u1_s2', bookPage: 102, artKey: 'river_dike', distractors: ['bò bê', 'bể cá', 'bó cỏ'] },
        { id: 'p1_w_dibo', word: 'đi bộ', syllables: ['đi', 'bộ'], focus: 'đ', stageId: 'vn_u1_s2', bookPage: 102, artKey: 'walking_kid', distractors: ['đi đò', 'bờ đê', 'bí đỏ'] },

        // Chặng 3: g, h, k, l (tr. 103–104)
        { id: 'p1_w_gago', word: 'gà gô', syllables: ['gà', 'gô'], focus: 'g', stageId: 'vn_u1_s3', bookPage: 103, artKey: 'chicken', distractors: ['ổ gà', 'gỗ gụ', 'hổ dữ'] },
        { id: 'p1_w_oga', word: 'ổ gà', syllables: ['ổ', 'gà'], focus: 'g', stageId: 'vn_u1_s3', bookPage: 103, artKey: 'hen_nest', distractors: ['gà gô', 'gà đẻ', 'hồ cá'] },
        { id: 'p1_w_gogu', word: 'gỗ gụ', syllables: ['gỗ', 'gụ'], focus: 'g', stageId: 'vn_u1_s3', bookPage: 103, artKey: 'old_log', distractors: ['gà gô', 'kệ gỗ', 'tủ gỗ'] },
        { id: 'p1_w_hoca', word: 'hồ cá', syllables: ['hồ', 'cá'], focus: 'h', stageId: 'vn_u1_s3', bookPage: 103, artKey: 'fish_pond', distractors: ['bể cá', 'hổ dữ', 'cá cờ'] },
        { id: 'p1_w_hodu', word: 'hổ dữ', syllables: ['hổ', 'dữ'], focus: 'h', stageId: 'vn_u1_s3', bookPage: 103, artKey: 'tiger', distractors: ['hồ cá', 'gà gô', 'sư tử'] },
        { id: 'p1_w_eke', word: 'ê ke', syllables: ['ê', 'ke'], focus: 'k', stageId: 'vn_u1_s3', bookPage: 104, artKey: 'ruler', distractors: ['kệ gỗ', 'kì đà', 'cũ kĩ'] },
        { id: 'p1_w_kego', word: 'kệ gỗ', syllables: ['kệ', 'gỗ'], focus: 'k', stageId: 'vn_u1_s3', bookPage: 104, artKey: 'wood_shelf', distractors: ['ê ke', 'gỗ gụ', 'tủ gỗ'] },
        { id: 'p1_w_kida', word: 'kì đà', syllables: ['kì', 'đà'], focus: 'k', stageId: 'vn_u1_s3', bookPage: 104, artKey: 'lizard', distractors: ['cũ kĩ', 'kệ gỗ', 'lá đa'] },
        { id: 'p1_w_laco', word: 'lá cờ', syllables: ['lá', 'cờ'], focus: 'l', stageId: 'vn_u1_s3', bookPage: 104, artKey: 'flag_vn', distractors: ['lọ cà', 'cá cờ', 'lá đa'] },
        { id: 'p1_w_loca', word: 'lọ cà', syllables: ['lọ', 'cà'], focus: 'l', stageId: 'vn_u1_s3', bookPage: 104, artKey: 'pickled_jar', distractors: ['lá cờ', 'lá hẹ', 'hồ cá'] },
        { id: 'p1_w_lada', word: 'lá đa', syllables: ['lá', 'đa'], focus: 'l', stageId: 'vn_u1_s3', bookPage: 104, artKey: 'leaf', distractors: ['lá cờ', 'lá hẹ', 'kì đà'] },
        { id: 'p1_w_lahe', word: 'lá hẹ', syllables: ['lá', 'hẹ'], focus: 'l', stageId: 'vn_u1_s3', bookPage: 104, artKey: 'chive_leaf', distractors: ['lá đa', 'lá cờ', 'lề hè'] },

        // Chặng 4: m, n, r, s (tr. 105–106)
        { id: 'p1_w_bome', word: 'bố mẹ', syllables: ['bố', 'mẹ'], focus: 'm', stageId: 'vn_u1_s4', bookPage: 105, artKey: 'family', distractors: ['ba má', 'bà ba', 'bé bi'] },
        { id: 'p1_w_lame', word: 'lá me', syllables: ['lá', 'me'], focus: 'm', stageId: 'vn_u1_s4', bookPage: 105, artKey: 'tamarind_leaf', distractors: ['lá đa', 'lá hẹ', 'cá mè'] },
        { id: 'p1_w_boma', word: 'bó mạ', syllables: ['bó', 'mạ'], focus: 'm', stageId: 'vn_u1_s4', bookPage: 105, artKey: 'rice_seedling', distractors: ['bó cỏ', 'bó rạ', 'ba má'] },
        { id: 'p1_w_nodo', word: 'nơ đỏ', syllables: ['nơ', 'đỏ'], focus: 'n', stageId: 'vn_u1_s4', bookPage: 105, artKey: 'bow', distractors: ['bí đỏ', 'sổ đỏ', 'ca nô'] },
        { id: 'p1_w_cano', word: 'ca nô', syllables: ['ca', 'nô'], focus: 'n', stageId: 'vn_u1_s4', bookPage: 105, artKey: 'boat', distractors: ['ô tô', 'nơ đỏ', 'no nê'] },
        { id: 'p1_w_muni', word: 'mũ nỉ', syllables: ['mũ', 'nỉ'], focus: 'n', stageId: 'vn_u1_s4', bookPage: 105, artKey: 'wool_hat', distractors: ['nơ đỏ', 'ca nô', 'bố mẹ'] },
        { id: 'p1_w_caro', word: 'cá rô', syllables: ['cá', 'rô'], focus: 'r', stageId: 'vn_u1_s4', bookPage: 106, artKey: 'fish', distractors: ['cá cờ', 'cá mè', 'rổ rá'] },
        { id: 'p1_w_rora', word: 'rổ rá', syllables: ['rổ', 'rá'], focus: 'r', stageId: 'vn_u1_s4', bookPage: 106, artKey: 'woven_basket', distractors: ['cá rô', 'bó rạ', 'bộ rễ'] },
        { id: 'p1_w_bora', word: 'bó rạ', syllables: ['bó', 'rạ'], focus: 'r', stageId: 'vn_u1_s4', bookPage: 106, artKey: 'straw_bundle', distractors: ['bó mạ', 'bó cỏ', 'rổ rá'] },
        { id: 'p1_w_bore', word: 'bộ rễ', syllables: ['bộ', 'rễ'], focus: 'r', stageId: 'vn_u1_s4', bookPage: 106, artKey: 'tree_roots', distractors: ['bờ đê', 'rổ rá', 'bó rạ'] },
        { id: 'p1_w_susu', word: 'su su', syllables: ['su', 'su'], focus: 's', stageId: 'vn_u1_s4', bookPage: 106, artKey: 'chayote', distractors: ['củ sả', 'se sẻ', 'sư tử'] },
        { id: 'p1_w_cusa', word: 'củ sả', syllables: ['củ', 'sả'], focus: 's', stageId: 'vn_u1_s4', bookPage: 106, artKey: 'lemongrass', distractors: ['củ từ', 'su su', 'sổ đỏ'] },
        { id: 'p1_w_sese', word: 'se sẻ', syllables: ['se', 'sẻ'], focus: 's', stageId: 'vn_u1_s4', bookPage: 106, artKey: 'sparrow', distractors: ['su su', 'sổ đỏ', 'củ sả'] },
        { id: 'p1_w_sodo', word: 'sổ đỏ', syllables: ['sổ', 'đỏ'], focus: 's', stageId: 'vn_u1_s4', bookPage: 106, artKey: 'red_book', distractors: ['bí đỏ', 'nơ đỏ', 'sĩ số'] },

        // Chặng 5: t, v, x + p (tr. 107–108, 112)
        { id: 'p1_w_cutu', word: 'củ từ', syllables: ['củ', 'từ'], focus: 't', stageId: 'vn_u1_s5', bookPage: 107, artKey: 'taro_root', distractors: ['củ sả', 'sư tử', 'tủ gỗ'] },
        { id: 'p1_w_sutu', word: 'sư tử', syllables: ['sư', 'tử'], focus: 't', stageId: 'vn_u1_s5', bookPage: 107, artKey: 'lion', distractors: ['củ từ', 'hổ dữ', 'tu hú'] },
        { id: 'p1_w_tugo', word: 'tủ gỗ', syllables: ['tủ', 'gỗ'], focus: 't', stageId: 'vn_u1_s5', bookPage: 107, artKey: 'wooden_cabinet', distractors: ['kệ gỗ', 'gỗ gụ', 'củ từ'] },
        { id: 'p1_w_voso', word: 'vỏ sò', syllables: ['vỏ', 'sò'], focus: 'v', stageId: 'vn_u1_s5', bookPage: 107, artKey: 'shell', distractors: ['tò vò', 've ve', 'vé số'] },
        { id: 'p1_w_tovo', word: 'tò vò', syllables: ['tò', 'vò'], focus: 'v', stageId: 'vn_u1_s5', bookPage: 107, artKey: 'wasp', distractors: ['vỏ sò', 've ve', 'xe bò'] },
        { id: 'p1_w_veso', word: 'vé số', syllables: ['vé', 'số'], focus: 'v', stageId: 'vn_u1_s5', bookPage: 107, artKey: 'lottery_ticket', distractors: ['vỏ sò', 'sổ đỏ', 've ve'] },
        { id: 'p1_w_lixi', word: 'lì xì', syllables: ['lì', 'xì'], focus: 'x', stageId: 'vn_u1_s5', bookPage: 108, artKey: 'envelope', distractors: ['lá cờ', 'lò xo', 'xe bò'] },
        { id: 'p1_w_xebo', word: 'xe bò', syllables: ['xe', 'bò'], focus: 'x', stageId: 'vn_u1_s5', bookPage: 108, artKey: 'ox_cart', distractors: ['xe cộ', 'ô tô', 'lò xo'] },
        { id: 'p1_w_loxo', word: 'lò xo', syllables: ['lò', 'xo'], focus: 'x', stageId: 'vn_u1_s5', bookPage: 108, artKey: 'spring_coil', distractors: ['lì xì', 'xe bò', 'xa xa'] },
        { id: 'p1_w_pin', word: 'pin', syllables: ['pin'], focus: 'p', stageId: 'vn_u1_s5', bookPage: 112, artKey: 'battery', distractors: ['pa tê', 'Sa Pa', 'bí đỏ'] },
        { id: 'p1_w_pate', word: 'pa tê', syllables: ['pa', 'tê'], focus: 'p', stageId: 'vn_u1_s5', bookPage: 112, artKey: 'pate', distractors: ['tỉ tê', 'Sa Pa', 'ô tô'] },
        { id: 'p1_w_sapa', word: 'Sa Pa', syllables: ['Sa', 'Pa'], focus: 'p', stageId: 'vn_u1_s5', bookPage: 112, artKey: 'sapa_mountain', distractors: ['pa tê', 'su su', 'củ sả'] },
        { id: 'p1_w_socola', word: 'sô cô la', syllables: ['sô', 'cô', 'la'], focus: 's', stageId: 'vn_u1_s4', bookPage: 106, artKey: 'chocolate', distractors: ['su su', 'ca nô', 'pa tê'] }
    ];

    // Bộ câu hỏi Luật Chính Tả Vàng c / k (tr. 6 & tr. 11 — Chặng 3 & Kiểm tra 1)
    const SPELLING_RULES_P1 = [
        {
            id: 'p1_sr_ck_ke', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
            ruleHint: 'Chữ k chỉ chơi thân với e, ê, i, y; còn a, o, ô, ơ, u, ư đi với chữ c!',
            promptTemplate: 'ê _e', fullWord: 'ê ke', correctChoice: 'k', choices: ['c', 'k'],
            artKey: 'ruler', stageId: 'vn_u1_s3', bookPage: 11
        },
        {
            id: 'p1_sr_ck_kego', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
            ruleHint: 'Trước nguyên âm ê, bé luôn dùng chữ k nhé!',
            promptTemplate: '_ệ gỗ', fullWord: 'kệ gỗ', correctChoice: 'k', choices: ['c', 'k'],
            artKey: 'wood_shelf', stageId: 'vn_u1_s3', bookPage: 11
        },
        {
            id: 'p1_sr_ck_cuki_k', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
            ruleHint: 'Trước nguyên âm i, bé luôn dùng chữ k nhé (cũ kĩ)!',
            promptTemplate: 'cũ _ĩ', fullWord: 'cũ kĩ', correctChoice: 'k', choices: ['c', 'k'],
            artKey: 'wood_shelf', stageId: 'vn_u1_s3', bookPage: 11
        },
        {
            id: 'p1_sr_ck_cuki_c', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
            ruleHint: 'Trước nguyên âm u, bé dùng chữ c nhé (cũ kĩ — câu kép cả c lẫn k)!',
            promptTemplate: '_ũ kĩ', fullWord: 'cũ kĩ', correctChoice: 'c', choices: ['c', 'k'],
            artKey: 'wood_shelf', stageId: 'vn_u1_s3', bookPage: 11
        },
        {
            id: 'p1_sr_ck_kida', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
            ruleHint: 'Trước nguyên âm i, bé luôn dùng chữ k nhé (kì đà)!',
            promptTemplate: '_ì đà', fullWord: 'kì đà', correctChoice: 'k', choices: ['c', 'k'],
            artKey: 'lizard', stageId: 'vn_u1_s3', bookPage: 11
        },
        {
            id: 'p1_sr_ck_ke_thuoc', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
            ruleHint: 'Trước nguyên âm e, bé luôn dùng chữ k nhé (kẻ)!',
            promptTemplate: '_ẻ', fullWord: 'kẻ', correctChoice: 'k', choices: ['c', 'k'],
            artKey: 'ruler', stageId: 'vn_u1_s3', bookPage: 11
        },
        {
            id: 'p1_sr_ck_caco', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
            ruleHint: 'Trước nguyên âm a, bé dùng chữ c nhé (cá cờ)!',
            promptTemplate: '_á cờ', fullWord: 'cá cờ', correctChoice: 'c', choices: ['c', 'k'],
            artKey: 'flag_fish', stageId: 'vn_u1_s3', bookPage: 6
        },
        {
            id: 'p1_sr_ck_coco', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
            ruleHint: 'Trước nguyên âm ô và o, bé dùng chữ c nhé (cổ cò)!',
            promptTemplate: '_ổ cò', fullWord: 'cổ cò', correctChoice: 'c', choices: ['c', 'k'],
            artKey: 'stork', stageId: 'vn_u1_s3', bookPage: 6
        },
        {
            id: 'p1_sr_ck_boco', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
            ruleHint: 'Trước nguyên âm o, bé dùng chữ c nhé (bó cỏ)!',
            promptTemplate: 'bó _ỏ', fullWord: 'bó cỏ', correctChoice: 'c', choices: ['c', 'k'],
            artKey: 'bundle_grass', stageId: 'vn_u1_s3', bookPage: 6
        },
        {
            id: 'p1_sr_ck_cano', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
            ruleHint: 'Trước nguyên âm a, bé dùng chữ c nhé (ca nô)!',
            promptTemplate: '_a nô', fullWord: 'ca nô', correctChoice: 'c', choices: ['c', 'k'],
            artKey: 'boat', stageId: 'vn_u1_s3', bookPage: 6
        }
    ];

    // Trọn bộ câu luyện đọc Phần II (tr. 101–108, 112) đúng từng câu trong VN_PHAN1_TR3_19.md
    const SENTENCES_P1 = [
        // Chặng 2: b, c, d, đ (tr. 101–102)
        {
            id: 'p1_s_babe', text: 'Bà bế bé.', words: ['Bà', 'bế', 'bé.'],
            blankIdx: 1, blankAnswer: 'bế', blankDistractors: ['bò', 'bó'],
            stageId: 'vn_u1_s2', bookPage: 101, artKey: 'grandma_baby'
        },
        {
            id: 'p1_s_babebi', text: 'Bà bế bé Bi.', words: ['Bà', 'bế', 'bé', 'Bi.'],
            blankIdx: 1, blankAnswer: 'bế', blankDistractors: ['bò', 'bó'],
            stageId: 'vn_u1_s2', bookPage: 101, artKey: 'grandma_baby'
        },
        {
            id: 'p1_s_bobebo', text: 'Bố bế bé Bo.', words: ['Bố', 'bế', 'bé', 'Bo.'],
            blankIdx: 1, blankAnswer: 'bế', blankDistractors: ['bê', 'bò'],
            stageId: 'vn_u1_s2', bookPage: 101, artKey: 'family'
        },
        {
            id: 'p1_s_bobecoboco', text: 'Bò bê có bó cỏ.', words: ['Bò', 'bê', 'có', 'bó', 'cỏ.'],
            blankIdx: 4, blankAnswer: 'cỏ.', blankDistractors: ['cá.', 'cổ.'],
            stageId: 'vn_u1_s2', bookPage: 101, artKey: 'cow_calf'
        },
        {
            id: 'p1_s_cococobecobi', text: 'Cô có cờ, bé có bi.', words: ['Cô', 'có', 'cờ,', 'bé', 'có', 'bi.'],
            blankIdx: 2, blankAnswer: 'cờ,', blankDistractors: ['cò,', 'cỏ,'],
            stageId: 'vn_u1_s2', bookPage: 101, artKey: 'flag_vn'
        },
        {
            id: 'p1_s_bobecabivabo', text: 'Bố bế cả Bi và Bo.', words: ['Bố', 'bế', 'cả', 'Bi', 'và', 'Bo.'],
            blankIdx: 1, blankAnswer: 'bế', blankDistractors: ['bó', 'bò'],
            stageId: 'vn_u1_s2', bookPage: 101, artKey: 'family'
        },
        {
            id: 'p1_s_dibabebe', text: 'Dì Ba bế bé.', words: ['Dì', 'Ba', 'bế', 'bé.'],
            blankIdx: 0, blankAnswer: 'Dì', blankDistractors: ['Đi', 'Bi'],
            stageId: 'vn_u1_s2', bookPage: 102, artKey: 'grandma_baby'
        },
        {
            id: 'p1_s_badobe', text: 'Bà dỗ bé.', words: ['Bà', 'dỗ', 'bé.'],
            blankIdx: 1, blankAnswer: 'dỗ', blankDistractors: ['đỗ', 'dê'],
            stageId: 'vn_u1_s2', bookPage: 102, artKey: 'grandma_baby'
        },
        {
            id: 'p1_s_bodecobaboco', text: 'Bò, dê có ba bó cỏ.', words: ['Bò,', 'dê', 'có', 'ba', 'bó', 'cỏ.'],
            blankIdx: 1, blankAnswer: 'dê', blankDistractors: ['dế', 'đê'],
            stageId: 'vn_u1_s2', bookPage: 102, artKey: 'goat'
        },
        {
            id: 'p1_s_bedibo', text: 'Bé đi bộ.', words: ['Bé', 'đi', 'bộ.'],
            blankIdx: 2, blankAnswer: 'bộ.', blankDistractors: ['bò.', 'bố.'],
            stageId: 'vn_u1_s2', bookPage: 102, artKey: 'walking_kid'
        },
        {
            id: 'p1_s_dibadido', text: 'Dì Ba đi đò.', words: ['Dì', 'Ba', 'đi', 'đò.'],
            blankIdx: 3, blankAnswer: 'đò.', blankDistractors: ['đỏ.', 'đỗ.'],
            stageId: 'vn_u1_s2', bookPage: 102, artKey: 'bamboo_boat'
        },
        {
            id: 'p1_s_obodecode', text: 'Ở bờ đê có dế.', words: ['Ở', 'bờ', 'đê', 'có', 'dế.'],
            blankIdx: 4, blankAnswer: 'dế.', blankDistractors: ['dê.', 'đỗ.'],
            stageId: 'vn_u1_s2', bookPage: 102, artKey: 'cricket'
        },

        // Chặng 3: g, h, k, l (tr. 103–104)
        {
            id: 'p1_s_gagodibo', text: 'Gà gô đi bộ ở bờ đê.', words: ['Gà', 'gô', 'đi', 'bộ', 'ở', 'bờ', 'đê.'],
            blankIdx: 0, blankAnswer: 'Gà', blankDistractors: ['Cò', 'Hổ'],
            stageId: 'vn_u1_s3', bookPage: 103, artKey: 'chicken'
        },
        {
            id: 'p1_s_dibacoogade', text: 'Dì Ba có ổ gà đẻ.', words: ['Dì', 'Ba', 'có', 'ổ', 'gà', 'đẻ.'],
            blankIdx: 4, blankAnswer: 'gà', blankDistractors: ['cá', 'bò'],
            stageId: 'vn_u1_s3', bookPage: 103, artKey: 'hen_nest'
        },
        {
            id: 'p1_s_bebiho', text: 'Bé bị ho.', words: ['Bé', 'bị', 'ho.'],
            blankIdx: 2, blankAnswer: 'ho.', blankDistractors: ['hổ.', 'hồ.'],
            stageId: 'vn_u1_s3', bookPage: 103, artKey: 'baby'
        },
        {
            id: 'p1_s_obodecohoca', text: 'Ở bờ đê có hồ cá.', words: ['Ở', 'bờ', 'đê', 'có', 'hồ', 'cá.'],
            blankIdx: 4, blankAnswer: 'hồ', blankDistractors: ['hổ', 'ho'],
            stageId: 'vn_u1_s3', bookPage: 103, artKey: 'fish_pond'
        },
        {
            id: 'p1_s_ohococadokila', text: 'Ở hồ có cá đỏ kì lạ.', words: ['Ở', 'hồ', 'có', 'cá', 'đỏ', 'kì', 'lạ.'],
            blankIdx: 5, blankAnswer: 'kì', blankDistractors: ['cì', 'kể'],
            stageId: 'vn_u1_s3', bookPage: 104, artKey: 'fish_pond'
        },
        {
            id: 'p1_s_bocokegodacuki', text: 'Bố có kệ gỗ đã cũ kĩ.', words: ['Bố', 'có', 'kệ', 'gỗ', 'đã', 'cũ', 'kĩ.'],
            blankIdx: 2, blankAnswer: 'kệ', blankDistractors: ['cệ', 'kẻ'],
            stageId: 'vn_u1_s3', bookPage: 104, artKey: 'wood_shelf'
        },
        {
            id: 'p1_s_becolaco', text: 'Bé có lá cờ.', words: ['Bé', 'có', 'lá', 'cờ.'],
            blankIdx: 3, blankAnswer: 'cờ.', blankDistractors: ['cò.', 'cỏ.'],
            stageId: 'vn_u1_s3', bookPage: 104, artKey: 'flag_vn'
        },
        {
            id: 'p1_s_belacaobode', text: 'Bé la cà ở bờ đê.', words: ['Bé', 'la', 'cà', 'ở', 'bờ', 'đê.'],
            blankIdx: 1, blankAnswer: 'la', blankDistractors: ['lá', 'lạ'],
            stageId: 'vn_u1_s3', bookPage: 104, artKey: 'river_dike'
        },
        {
            id: 'p1_s_bacoloca', text: 'Bà có lọ cà.', words: ['Bà', 'có', 'lọ', 'cà.'],
            blankIdx: 2, blankAnswer: 'lọ', blankDistractors: ['lá', 'lò'],
            stageId: 'vn_u1_s3', bookPage: 104, artKey: 'pickled_jar'
        },

        // Chặng 4: m, n, r, s (tr. 105–106)
        {
            id: 'p1_s_mebebe', text: 'Mẹ bế bé.', words: ['Mẹ', 'bế', 'bé.'],
            blankIdx: 0, blankAnswer: 'Mẹ', blankDistractors: ['Me', 'Mè'],
            stageId: 'vn_u1_s4', bookPage: 105, artKey: 'family'
        },
        {
            id: 'p1_s_mecocamebecocaco', text: 'Mẹ có cá mè, bé có cá cờ.', words: ['Mẹ', 'có', 'cá', 'mè,', 'bé', 'có', 'cá', 'cờ.'],
            blankIdx: 3, blankAnswer: 'mè,', blankDistractors: ['mẹ,', 'me,'],
            stageId: 'vn_u1_s4', bookPage: 105, artKey: 'flag_fish'
        },
        {
            id: 'p1_s_beconodo', text: 'Bé có nơ đỏ.', words: ['Bé', 'có', 'nơ', 'đỏ.'],
            blankIdx: 2, blankAnswer: 'nơ', blankDistractors: ['na', 'no'],
            stageId: 'vn_u1_s4', bookPage: 105, artKey: 'bow'
        },
        {
            id: 'p1_s_bodicanomebebe', text: 'Bố đi ca nô, mẹ bế bé đi bộ.', words: ['Bố', 'đi', 'ca', 'nô,', 'mẹ', 'bế', 'bé', 'đi', 'bộ.'],
            blankIdx: 3, blankAnswer: 'nô,', blankDistractors: ['no,', 'nơ,'],
            stageId: 'vn_u1_s4', bookPage: 105, artKey: 'boat'
        },
        {
            id: 'p1_s_mecomuni', text: 'Mẹ có mũ nỉ.', words: ['Mẹ', 'có', 'mũ', 'nỉ.'],
            blankIdx: 2, blankAnswer: 'mũ', blankDistractors: ['mẹ', 'me'],
            stageId: 'vn_u1_s4', bookPage: 105, artKey: 'wool_hat'
        },
        {
            id: 'p1_s_mecocaro', text: 'Mẹ có cá rô.', words: ['Mẹ', 'có', 'cá', 'rô.'],
            blankIdx: 3, blankAnswer: 'rô.', blankDistractors: ['rổ.', 'rạ.'],
            stageId: 'vn_u1_s4', bookPage: 106, artKey: 'fish'
        },
        {
            id: 'p1_s_bobeberabode', text: 'Bố bế bé ra bờ đê.', words: ['Bố', 'bế', 'bé', 'ra', 'bờ', 'đê.'],
            blankIdx: 3, blankAnswer: 'ra', blankDistractors: ['rá', 'rạ'],
            stageId: 'vn_u1_s4', bookPage: 106, artKey: 'river_dike'
        },
        {
            id: 'p1_s_ohococaro', text: 'Ở hồ có cá rô, có cả cá cờ.', words: ['Ở', 'hồ', 'có', 'cá', 'rô,', 'có', 'cả', 'cá', 'cờ.'],
            blankIdx: 4, blankAnswer: 'rô,', blankDistractors: ['rổ,', 'rễ,'],
            stageId: 'vn_u1_s4', bookPage: 106, artKey: 'fish_pond'
        },
        {
            id: 'p1_s_mecorosusu', text: 'Mẹ có rổ su su.', words: ['Mẹ', 'có', 'rổ', 'su', 'su.'],
            blankIdx: 2, blankAnswer: 'rổ', blankDistractors: ['rô', 'rạ'],
            stageId: 'vn_u1_s4', bookPage: 106, artKey: 'chayote'
        },
        {
            id: 'p1_s_becosocola', text: 'Bé có sô cô la.', words: ['Bé', 'có', 'sô', 'cô', 'la.'],
            blankIdx: 2, blankAnswer: 'sô', blankDistractors: ['số', 'sổ'],
            stageId: 'vn_u1_s4', bookPage: 106, artKey: 'chocolate'
        },

        // Chặng 5: t, v, x + p (tr. 107–108, 112)
        {
            id: 'p1_s_becobecabeti', text: 'Bé có bể cá bé tí.', words: ['Bé', 'có', 'bể', 'cá', 'bé', 'tí.'],
            blankIdx: 5, blankAnswer: 'tí.', blankDistractors: ['tủ.', 'to.'],
            stageId: 'vn_u1_s5', bookPage: 107, artKey: 'fish_tank'
        },
        {
            id: 'p1_s_mecotugoto', text: 'Mẹ có tủ gỗ to.', words: ['Mẹ', 'có', 'tủ', 'gỗ', 'to.'],
            blankIdx: 2, blankAnswer: 'tủ', blankDistractors: ['tô', 'tờ'],
            stageId: 'vn_u1_s5', bookPage: 107, artKey: 'wooden_cabinet'
        },
        {
            id: 'p1_s_bocotugobe', text: 'Bố có tủ gỗ bé.', words: ['Bố', 'có', 'tủ', 'gỗ', 'bé.'],
            blankIdx: 2, blankAnswer: 'tủ', blankDistractors: ['từ', 'tử'],
            stageId: 'vn_u1_s5', bookPage: 107, artKey: 'wooden_cabinet'
        },
        {
            id: 'p1_s_bevesutu', text: 'Bé vẽ sư tử.', words: ['Bé', 'vẽ', 'sư', 'tử.'],
            blankIdx: 1, blankAnswer: 'vẽ', blankDistractors: ['ve', 'về'],
            stageId: 'vn_u1_s5', bookPage: 107, artKey: 'lion'
        },
        {
            id: 'p1_s_veveheve', text: 'Ve ve, hè về.', words: ['Ve', 've,', 'hè', 'về.'],
            blankIdx: 3, blankAnswer: 'về.', blankDistractors: ['ve.', 'vẽ.'],
            stageId: 'vn_u1_s5', bookPage: 107, artKey: 'cicada'
        },
        {
            id: 'p1_s_bocotoveso', text: 'Bố có tờ vé số.', words: ['Bố', 'có', 'tờ', 'vé', 'số.'],
            blankIdx: 3, blankAnswer: 'vé', blankDistractors: ['ve', 'vẽ'],
            stageId: 'vn_u1_s5', bookPage: 107, artKey: 'lottery_ticket'
        },
        {
            id: 'p1_s_bocoxedacu', text: 'Bố có xe đã cũ.', words: ['Bố', 'có', 'xe', 'đã', 'cũ.'],
            blankIdx: 2, blankAnswer: 'xe', blankDistractors: ['xô', 'xa'],
            stageId: 'vn_u1_s5', bookPage: 108, artKey: 'ox_cart'
        },
        {
            id: 'p1_s_xaxacototovo', text: 'Xa xa có tổ tò vò.', words: ['Xa', 'xa', 'có', 'tổ', 'tò', 'vò.'],
            blankIdx: 3, blankAnswer: 'tổ', blankDistractors: ['tủ', 'tô'],
            stageId: 'vn_u1_s5', bookPage: 108, artKey: 'wasp'
        },
        {
            id: 'p1_s_pipapipo', text: 'Pí pa pí pô, bé đi ô tô.', words: ['Pí', 'pa', 'pí', 'pô,', 'bé', 'đi', 'ô', 'tô.'],
            blankIdx: 7, blankAnswer: 'tô.', blankDistractors: ['tủ.', 'to.'],
            stageId: 'vn_u1_s5', bookPage: 112, artKey: 'car'
        }
    ];

    // Cổng Kiểm Tra Học phần 1 (vn_u1_assess — 10 câu cố định phủ 6 chuẩn đầu ra + Vòng Ôn Bổ Sung màu cam)
    const ASSESS_U1 = {
        items: [
            // 1. vn1_vowels_tones: 12 Nguyên âm & 5 Dấu thanh (tr. 3–4)
            { modeKey: 'vn_listen_letter', assessmentCat: 'vn1_vowels_tones', vnPayload: { kind: 'vowel', symbol: 'ă' } },
            { modeKey: 'vn_tone_match', assessmentCat: 'vn1_vowels_tones', vnPayload: { text: 'ỏ', onset: '', rime: 'o', base: 'o', tone: 'hoi' } },
            // 2. vn1_blend_bcd: Ghép & đánh vần cụm b, c, d, đ (tr. 5–8)
            { modeKey: 'vn_blend_syllable', assessmentCat: 'vn1_blend_bcd', vnPayload: { text: 'đỗ', onset: 'đ', rime: 'ô', base: 'đô', tone: 'nga', artKey: 'pod_bean' } },
            { modeKey: 'vn_tone_match', assessmentCat: 'vn1_blend_bcd', vnPayload: { text: 'bò', onset: 'b', rime: 'o', base: 'bo', tone: 'huyen', artKey: 'cow' } },
            // 3. vn1_rule_ck: Luật chính tả c / k (tr. 6, 11)
            { modeKey: 'vn_spelling_rule', assessmentCat: 'vn1_rule_ck', vnPayload: { fullWord: 'kệ gỗ' } },
            { modeKey: 'vn_spelling_rule', assessmentCat: 'vn1_rule_ck', vnPayload: { fullWord: 'cá cờ' } },
            // 4. vn1_blend_ghlm: Ghép & đọc từ cụm g, h, l, m, n, r, s (tr. 9–16)
            { modeKey: 'vn_word_to_pic', assessmentCat: 'vn1_blend_ghlm', vnPayload: { word: 'hổ dữ' } },
            { modeKey: 'vn_pic_to_word', assessmentCat: 'vn1_blend_ghlm', vnPayload: { word: 'ca nô' } },
            // 5. vn1_blend_tvx: Đọc từ & xếp câu cụm t, v, x, p (tr. 17–19, 112)
            {
                modeKey: 'vn_build_word', assessmentCat: 'vn1_blend_tvx',
                vnPayload: { variant: 'fill_sentence', text: 'Ve ve, hè về.', words: ['Ve', 've,', 'hè', 'về.'], blankIdx: 3, blankAnswer: 'về.', blankDistractors: ['ve.', 'vẽ.'], artKey: 'cicada' }
            },
            // 6. vn1_oral_read: Đọc thành tiếng câu ngắn cùng Bố Mẹ (tr. 101–108)
            {
                modeKey: 'vn_read_aloud', assessmentCat: 'vn1_oral_read',
                vnPayload: { text: 'Ở hồ có cá rô, có cả cá cờ. Bố đi ca nô, mẹ bế bé đi bộ.', artKey: 'fish_pond', bookPage: 106 }
            }
        ],
        practiceByCat: {
            vn1_vowels_tones: [
                { modeKey: 'vn_tone_match', vnPayload: { variant: 'face_hint', tone: 'nga' } },
                { modeKey: 'vn_listen_letter', vnPayload: { kind: 'vowel', symbol: 'ư' } }
            ],
            vn1_blend_bcd: [
                { modeKey: 'vn_blend_syllable', vnPayload: { text: 'cá', onset: 'c', rime: 'a', base: 'ca', tone: 'sac', artKey: 'fish' } },
                { modeKey: 'vn_blend_syllable', vnPayload: { text: 'dê', onset: 'd', rime: 'ê', base: 'dê', tone: 'ngang', artKey: 'goat' } }
            ],
            vn1_rule_ck: [
                { modeKey: 'vn_spelling_rule', vnPayload: { fullWord: 'ê ke' } },
                { modeKey: 'vn_spelling_rule', vnPayload: { fullWord: 'cổ cò' } }
            ],
            vn1_blend_ghlm: [
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'gà gô' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'su su' } }
            ],
            vn1_blend_tvx: [
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'vỏ sò' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'xe bò' } }
            ],
            vn1_oral_read: [
                { modeKey: 'vn_read_aloud', vnPayload: { text: 'Bà bế bé Bi. Bò bê có bó cỏ.', artKey: 'grandma_baby', bookPage: 101 } }
            ]
        }
    };

    VnDataRegistry.registerPart('p1', {
        vowels: VOWELS_P1,
        consonants: CONSONANTS_P1,
        rimes: [],
        words: WORDS_P1,
        spellingRules: SPELLING_RULES_P1,
        sentences: SENTENCES_P1,
        stories: [],
        assessments: {
            vn_u1_assess: ASSESS_U1
        }
    });
})();
