/* =========================================================================
 * KHO DỮ LIỆU ĐỘNG TIẾNG VIỆT (VN DATA REGISTRY)
 * - Cho phép các gói vn-data-p1.js .. vn-data-p5.js tự đăng ký khi nạp script
 * - Tích hợp sẵn bộ dữ liệu cốt lõi (tr. 3–4 + mẫu đại diện Chặng 1–5) để
 *   Sprint VN-0 vận hành trọn vẹn cả 8 dạng bài mà không bao giờ thiếu dữ liệu
 * ========================================================================= */
const VnDataRegistry = (function () {
    const loadedParts = {
        p1: false,
        p2: false,
        p3: false,
        p4: false,
        p5: false
    };

    const partData = {};

    // Dữ liệu nền tảng sẵn có cho Sprint VN-0 (tr. 3–4 + mẫu đại diện Học phần 1)
    // Khi vn-data-p1.js được nạp ở Sprint VN-1, phần 'p1' sẽ thay thế hoàn toàn coreSeed!
    const CORE_SEED = {
        vowels: [
            { id: 'a', symbol: 'a', readAs: 'a', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'a_group', keyword: { word: 'ca', artKey: 'cup' } },
            { id: 'ă', symbol: 'ă', readAs: 'á', hasTones: false, bookPage: 3, stageId: 'vn_u1_s1', group: 'a_group', keyword: { word: 'bé ăn', artKey: 'eat_baby' } },
            { id: 'â', symbol: 'â', readAs: 'ớ', hasTones: false, bookPage: 3, stageId: 'vn_u1_s1', group: 'a_group', keyword: { word: 'ấm trà', artKey: 'teapot' } },
            { id: 'e', symbol: 'e', readAs: 'e', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'e_group', keyword: { word: 'em bé', artKey: 'baby' } },
            { id: 'ê', symbol: 'ê', readAs: 'ê', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'e_group', keyword: { word: 'con bê', artKey: 'cow_calf' } },
            { id: 'i', symbol: 'i', readAs: 'i', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'i_group', keyword: { word: 'viên bi', artKey: 'marble' } },
            { id: 'o', symbol: 'o', readAs: 'o', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'o_group', keyword: { word: 'cái lọ', artKey: 'vase' } },
            { id: 'ô', symbol: 'ô', readAs: 'ô', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'o_group', keyword: { word: 'ô tô', artKey: 'car' } },
            { id: 'ơ', symbol: 'ơ', readAs: 'ơ', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'o_group', keyword: { word: 'cái nơ', artKey: 'bow' } },
            { id: 'u', symbol: 'u', readAs: 'u', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'u_group', keyword: { word: 'nụ hoa', artKey: 'flower_bud' } },
            { id: 'ư', symbol: 'ư', readAs: 'ư', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'u_group', keyword: { word: 'sư tử', artKey: 'lion' } },
            { id: 'y', symbol: 'y', readAs: 'i', hasTones: true, bookPage: 3, stageId: 'vn_u1_s1', group: 'i_group', keyword: { word: 'y tá', artKey: 'nurse' } }
        ],

        consonants: [
            {
                id: 'b', symbol: 'b', readAs: 'bờ', isDigraph: false, bookPage: 5, readPage: 101, stageId: 'vn_u1_s2',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
                keyword: { word: 'bò', spell: ['bờ', 'o', 'bo', 'huyền', 'bò'], artKey: 'cow' },
                sampleSyllables: [
                    { text: 'bà', onset: 'b', rime: 'a', tone: 'huyen', base: 'ba' },
                    { text: 'bò', onset: 'b', rime: 'o', tone: 'huyen', base: 'bo', artKey: 'cow' },
                    { text: 'bé', onset: 'b', rime: 'e', tone: 'sac', base: 'be', artKey: 'baby' },
                    { text: 'bế', onset: 'b', rime: 'ê', tone: 'sac', base: 'bê' },
                    { text: 'bi', onset: 'b', rime: 'i', tone: 'ngang', base: 'bi', artKey: 'marble' },
                    { text: 'bố', onset: 'b', rime: 'ô', tone: 'sac', base: 'bô' }
                ]
            },
            {
                id: 'c', symbol: 'c', readAs: 'cờ', isDigraph: false, bookPage: 6, readPage: 101, stageId: 'vn_u1_s2',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'u', 'ư'],
                ruleNote: 'Phụ âm c không ghép được với e, ê, i, y',
                keyword: { word: 'cá', spell: ['cờ', 'a', 'ca', 'sắc', 'cá'], artKey: 'fish' },
                sampleSyllables: [
                    { text: 'cá', onset: 'c', rime: 'a', tone: 'sac', base: 'ca', artKey: 'fish' },
                    { text: 'cò', onset: 'c', rime: 'o', tone: 'huyen', base: 'co', artKey: 'stork' },
                    { text: 'cỏ', onset: 'c', rime: 'o', tone: 'hoi', base: 'co', artKey: 'bundle_grass' },
                    { text: 'cờ', onset: 'c', rime: 'ơ', tone: 'huyen', base: 'cơ', artKey: 'flag_vn' }
                ]
            },
            {
                id: 'd', symbol: 'd', readAs: 'dờ', isDigraph: false, bookPage: 7, readPage: 102, stageId: 'vn_u1_s2',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
                keyword: { word: 'dê', spell: ['dờ', 'ê', 'dê'], artKey: 'goat' },
                sampleSyllables: [
                    { text: 'dê', onset: 'd', rime: 'ê', tone: 'ngang', base: 'dê', artKey: 'goat' },
                    { text: 'dế', onset: 'd', rime: 'ê', tone: 'sac', base: 'dê', artKey: 'cricket' },
                    { text: 'dù', onset: 'd', rime: 'u', tone: 'huyen', base: 'du', artKey: 'umbrella' },
                    { text: 'dỗ', onset: 'd', rime: 'ô', tone: 'nga', base: 'dô' }
                ]
            },
            {
                id: 'đ', symbol: 'đ', readAs: 'đờ', isDigraph: false, bookPage: 8, readPage: 102, stageId: 'vn_u1_s2',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
                keyword: { word: 'đỗ', spell: ['đờ', 'ô', 'đô', 'ngã', 'đỗ'], artKey: 'pod_bean' },
                sampleSyllables: [
                    { text: 'đỗ', onset: 'đ', rime: 'ô', tone: 'nga', base: 'đô', artKey: 'pod_bean' },
                    { text: 'đỏ', onset: 'đ', rime: 'o', tone: 'hoi', base: 'đo' },
                    { text: 'đi', onset: 'đ', rime: 'i', tone: 'ngang', base: 'đi' },
                    { text: 'đò', onset: 'đ', rime: 'o', tone: 'huyen', base: 'đo', artKey: 'boat' }
                ]
            },
            {
                id: 'g', symbol: 'g', readAs: 'gờ', isDigraph: false, bookPage: 9, readPage: 103, stageId: 'vn_u1_s3',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'u', 'ư'],
                ruleNote: 'Phụ âm g không ghép được với e, ê, i, y',
                keyword: { word: 'gà', spell: ['gờ', 'a', 'ga', 'huyền', 'gà'], artKey: 'chicken' },
                sampleSyllables: [
                    { text: 'gà', onset: 'g', rime: 'a', tone: 'huyen', base: 'ga', artKey: 'chicken' },
                    { text: 'gỗ', onset: 'g', rime: 'ô', tone: 'nga', base: 'gô', artKey: 'wood_shelf' }
                ]
            },
            {
                id: 'h', symbol: 'h', readAs: 'hờ', isDigraph: false, bookPage: 10, readPage: 103, stageId: 'vn_u1_s3',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
                keyword: { word: 'hổ', spell: ['hờ', 'ô', 'hô', 'hỏi', 'hổ'], artKey: 'tiger' },
                sampleSyllables: [
                    { text: 'hổ', onset: 'h', rime: 'ô', tone: 'hoi', base: 'hô', artKey: 'tiger' },
                    { text: 'hồ', onset: 'h', rime: 'ô', tone: 'huyen', base: 'hô', artKey: 'lake' }
                ]
            },
            {
                id: 'k', symbol: 'k', readAs: 'ca', isDigraph: false, bookPage: 11, readPage: 104, stageId: 'vn_u1_s3',
                allowedVowels: ['e', 'ê', 'i', 'y'],
                ruleNote: 'Chữ k chỉ đi cùng nguyên âm e, ê, i, y',
                keyword: { word: 'kẻ', spell: ['ca', 'e', 'ke', 'hỏi', 'kẻ'], artKey: 'ruler' },
                sampleSyllables: [
                    { text: 'kẻ', onset: 'k', rime: 'e', tone: 'hoi', base: 'ke', artKey: 'ruler' },
                    { text: 'kệ', onset: 'k', rime: 'ê', tone: 'nang', base: 'kê', artKey: 'wood_shelf' },
                    { text: 'kì', onset: 'k', rime: 'i', tone: 'huyen', base: 'ki', artKey: 'lizard' }
                ]
            },
            {
                id: 'l', symbol: 'l', readAs: 'lờ', isDigraph: false, bookPage: 12, readPage: 104, stageId: 'vn_u1_s3',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư', 'y'],
                keyword: { word: 'lê', spell: ['lờ', 'ê', 'lê'], artKey: 'pear' },
                sampleSyllables: [
                    { text: 'lê', onset: 'l', rime: 'ê', tone: 'ngang', base: 'lê', artKey: 'pear' },
                    { text: 'lá', onset: 'l', rime: 'a', tone: 'sac', base: 'la', artKey: 'leaf' },
                    { text: 'lọ', onset: 'l', rime: 'o', tone: 'nang', base: 'lo', artKey: 'vase' }
                ]
            },
            {
                id: 'm', symbol: 'm', readAs: 'mờ', isDigraph: false, bookPage: 13, readPage: 105, stageId: 'vn_u1_s4',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'y'],
                keyword: { word: 'mẹ', spell: ['mờ', 'e', 'me', 'nặng', 'mẹ'], artKey: 'family' },
                sampleSyllables: [
                    { text: 'mẹ', onset: 'm', rime: 'e', tone: 'nang', base: 'me', artKey: 'family' },
                    { text: 'me', onset: 'm', rime: 'e', tone: 'ngang', base: 'me', artKey: 'leaf' }
                ]
            },
            {
                id: 'n', symbol: 'n', readAs: 'nờ', isDigraph: false, bookPage: 14, readPage: 105, stageId: 'vn_u1_s4',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
                keyword: { word: 'na', spell: ['nờ', 'a', 'na'], artKey: 'custard_apple' },
                sampleSyllables: [
                    { text: 'na', onset: 'n', rime: 'a', tone: 'ngang', base: 'na', artKey: 'custard_apple' },
                    { text: 'nơ', onset: 'n', rime: 'ơ', tone: 'ngang', base: 'nơ', artKey: 'bow' }
                ]
            },
            {
                id: 'r', symbol: 'r', readAs: 'rờ', isDigraph: false, bookPage: 15, readPage: 106, stageId: 'vn_u1_s4',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
                keyword: { word: 'rổ', spell: ['rờ', 'ô', 'rô', 'hỏi', 'rổ'], artKey: 'woven_basket' },
                sampleSyllables: [
                    { text: 'rổ', onset: 'r', rime: 'ô', tone: 'hoi', base: 'rô', artKey: 'woven_basket' },
                    { text: 'rô', onset: 'r', rime: 'ô', tone: 'ngang', base: 'rô', artKey: 'fish' }
                ]
            },
            {
                id: 's', symbol: 's', readAs: 'sờ', isDigraph: false, bookPage: 16, readPage: 106, stageId: 'vn_u1_s4',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư', 'y'],
                keyword: { word: 'su su', spell: ['sờ', 'u', 'su'], artKey: 'chayote' },
                sampleSyllables: [
                    { text: 'su', onset: 's', rime: 'u', tone: 'ngang', base: 'su', artKey: 'chayote' },
                    { text: 'sả', onset: 's', rime: 'a', tone: 'hoi', base: 'sa', artKey: 'lemongrass' }
                ]
            },
            {
                id: 't', symbol: 't', readAs: 'tờ', isDigraph: false, bookPage: 17, readPage: 107, stageId: 'vn_u1_s5',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư', 'y'],
                keyword: { word: 'tủ', spell: ['tờ', 'u', 'tu', 'hỏi', 'tủ'], artKey: 'cabinet' },
                sampleSyllables: [
                    { text: 'tủ', onset: 't', rime: 'u', tone: 'hoi', base: 'tu', artKey: 'cabinet' },
                    { text: 'tử', onset: 't', rime: 'ư', tone: 'hoi', base: 'tư', artKey: 'lion' }
                ]
            },
            {
                id: 'v', symbol: 'v', readAs: 'vờ', isDigraph: false, bookPage: 18, readPage: 107, stageId: 'vn_u1_s5',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư', 'y'],
                keyword: { word: 've', spell: ['vờ', 'e', 've'], artKey: 'cicada' },
                sampleSyllables: [
                    { text: 've', onset: 'v', rime: 'e', tone: 'ngang', base: 've', artKey: 'cicada' },
                    { text: 'vỏ', onset: 'v', rime: 'o', tone: 'hoi', base: 'vo', artKey: 'shell' }
                ]
            },
            {
                id: 'x', symbol: 'x', readAs: 'xờ', isDigraph: false, bookPage: 19, readPage: 108, stageId: 'vn_u1_s5',
                allowedVowels: ['a', 'o', 'ô', 'ơ', 'e', 'ê', 'i', 'u', 'ư'],
                keyword: { word: 'xô', spell: ['xờ', 'ô', 'xô'], artKey: 'bucket' },
                sampleSyllables: [
                    { text: 'xô', onset: 'x', rime: 'ô', tone: 'ngang', base: 'xô', artKey: 'bucket' },
                    { text: 'xe', onset: 'x', rime: 'e', tone: 'ngang', base: 'xe', artKey: 'ox_cart' }
                ]
            },
            {
                id: 'p', symbol: 'p', readAs: 'pờ', isDigraph: false, bookPage: 112, readPage: 112, stageId: 'vn_u1_s5',
                allowedVowels: ['a', 'i', 'ô'],
                keyword: { word: 'pa tê', spell: ['pờ', 'a', 'pa'], artKey: 'pate' },
                sampleSyllables: [
                    { text: 'pa', onset: 'p', rime: 'a', tone: 'ngang', base: 'pa', artKey: 'pate' }
                ]
            }
        ],

        rimes: [],

        words: [
            { id: 'w_bobe', word: 'bò bê', syllables: ['bò', 'bê'], focus: 'b', stageId: 'vn_u1_s2', bookPage: 101, artKey: 'cow_calf', distractors: ['bà ba', 'bé bi', 'cá cờ'] },
            { id: 'w_caco', word: 'cá cờ', syllables: ['cá', 'cờ'], focus: 'c', stageId: 'vn_u1_s2', bookPage: 101, artKey: 'fish', distractors: ['cổ cò', 'bó cỏ', 'bể cá'] },
            { id: 'w_boco', word: 'bó cỏ', syllables: ['bó', 'cỏ'], focus: 'c', stageId: 'vn_u1_s2', bookPage: 101, artKey: 'bundle_grass', distractors: ['bò bê', 'cá cờ', 'cổ cò'] },
            { id: 'w_beca', word: 'bể cá', syllables: ['bể', 'cá'], focus: 'c', stageId: 'vn_u1_s2', bookPage: 101, artKey: 'fish_tank', distractors: ['bó cỏ', 'cá cờ', 'bò bê'] },
            { id: 'w_odu', word: 'ô dù', syllables: ['ô', 'dù'], focus: 'd', stageId: 'vn_u1_s2', bookPage: 102, artKey: 'umbrella', distractors: ['ô tô', 'da dê', 'đu đủ'] },
            { id: 'w_dudu', word: 'đu đủ', syllables: ['đu', 'đủ'], focus: 'đ', stageId: 'vn_u1_s2', bookPage: 102, artKey: 'papaya', distractors: ['bí đỏ', 'ô dù', 'đi đò'] },
            { id: 'w_bido', word: 'bí đỏ', syllables: ['bí', 'đỏ'], focus: 'đ', stageId: 'vn_u1_s2', bookPage: 102, artKey: 'pumpkin', distractors: ['đu đủ', 'đi bộ', 'bờ đê'] },
            { id: 'w_gago', word: 'gà gô', syllables: ['gà', 'gô'], focus: 'g', stageId: 'vn_u1_s3', bookPage: 103, artKey: 'chicken', distractors: ['gỗ gụ', 'hổ dữ', 'cổ cò'] },
            { id: 'w_hodu', word: 'hổ dữ', syllables: ['hổ', 'dữ'], focus: 'h', stageId: 'vn_u1_s3', bookPage: 103, artKey: 'tiger', distractors: ['hồ cá', 'gà gô', 'sư tử'] },
            { id: 'w_eke', word: 'ê ke', syllables: ['ê', 'ke'], focus: 'k', stageId: 'vn_u1_s3', bookPage: 104, artKey: 'ruler', distractors: ['kệ gỗ', 'cũ kĩ', 'kì đà'] },
            { id: 'w_kego', word: 'kệ gỗ', syllables: ['kệ', 'gỗ'], focus: 'k', stageId: 'vn_u1_s3', bookPage: 104, artKey: 'wood_shelf', distractors: ['ê ke', 'tủ gỗ', 'gà gô'] },
            { id: 'w_laco', word: 'lá cờ', syllables: ['lá', 'cờ'], focus: 'l', stageId: 'vn_u1_s3', bookPage: 104, artKey: 'flag_vn', distractors: ['lọ cà', 'cá cờ', 'lá đa'] },
            { id: 'w_bome', word: 'bố mẹ', syllables: ['bố', 'mẹ'], focus: 'm', stageId: 'vn_u1_s4', bookPage: 105, artKey: 'family', distractors: ['ba má', 'bà bế', 'bé bi'] },
            { id: 'w_nodo', word: 'nơ đỏ', syllables: ['nơ', 'đỏ'], focus: 'n', stageId: 'vn_u1_s4', bookPage: 105, artKey: 'bow', distractors: ['bí đỏ', 'ca nô', 'lá đỏ'] },
            { id: 'w_cano', word: 'ca nô', syllables: ['ca', 'nô'], focus: 'n', stageId: 'vn_u1_s4', bookPage: 105, artKey: 'boat', distractors: ['ô tô', 'nơ đỏ', 'rổ rá'] },
            { id: 'w_rora', word: 'rổ rá', syllables: ['rổ', 'rá'], focus: 'r', stageId: 'vn_u1_s4', bookPage: 106, artKey: 'woven_basket', distractors: ['cá rô', 'bó rạ', 'su su'] },
            { id: 'w_susu', word: 'su su', syllables: ['su', 'su'], focus: 's', stageId: 'vn_u1_s4', bookPage: 106, artKey: 'chayote', distractors: ['củ sả', 'se sẻ', 'sư tử'] },
            { id: 'w_sutu', word: 'sư tử', syllables: ['sư', 'tử'], focus: 't', stageId: 'vn_u1_s5', bookPage: 107, artKey: 'lion', distractors: ['hổ dữ', 'củ từ', 'tủ gỗ'] },
            { id: 'w_voso', word: 'vỏ sò', syllables: ['vỏ', 'sò'], focus: 'v', stageId: 'vn_u1_s5', bookPage: 107, artKey: 'shell', distractors: ['tò vò', 've ve', 'xô đỏ'] },
            { id: 'w_tovo', word: 'tò vò', syllables: ['tò', 'vò'], focus: 'v', stageId: 'vn_u1_s5', bookPage: 107, artKey: 'wasp', distractors: ['vỏ sò', 've ve', 'cá rô'] },
            { id: 'w_xebo', word: 'xe bò', syllables: ['xe', 'bò'], focus: 'x', stageId: 'vn_u1_s5', bookPage: 108, artKey: 'ox_cart', distractors: ['xe cộ', 'ô tô', 'ca nô'] },
            { id: 'w_lixi', word: 'lì xì', syllables: ['lì', 'xì'], focus: 'x', stageId: 'vn_u1_s5', bookPage: 108, artKey: 'envelope', distractors: ['lá cờ', 'xe bò', 'pa tê'] },
            { id: 'w_pate', word: 'pa tê', syllables: ['pa', 'tê'], focus: 'p', stageId: 'vn_u1_s5', bookPage: 112, artKey: 'pate', distractors: ['tỉ tê', 'cà phê', 'ô tô'] }
        ],

        spellingRules: [
            {
                id: 'sr_ck_ke', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
                ruleHint: 'Chữ k chỉ đi cùng e, ê, i, y; còn a, o, ô, ơ, u, ư đi cùng chữ c!',
                promptTemplate: 'ê _e', fullWord: 'ê ke', correctChoice: 'k', choices: ['c', 'k'],
                artKey: 'ruler', stageId: 'vn_u1_s3', bookPage: 11
            },
            {
                id: 'sr_ck_kego', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
                ruleHint: 'Trước nguyên âm ê, bé dùng chữ k nhé!',
                promptTemplate: '_ệ gỗ', fullWord: 'kệ gỗ', correctChoice: 'k', choices: ['c', 'k'],
                artKey: 'wood_shelf', stageId: 'vn_u1_s3', bookPage: 11
            },
            {
                id: 'sr_ck_caco', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
                ruleHint: 'Trước nguyên âm a, bé dùng chữ c nhé!',
                promptTemplate: '_á cờ', fullWord: 'cá cờ', correctChoice: 'c', choices: ['c', 'k'],
                artKey: 'fish', stageId: 'vn_u1_s3', bookPage: 6
            },
            {
                id: 'sr_ck_coco', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
                ruleHint: 'Trước nguyên âm ô và o, bé dùng chữ c nhé!',
                promptTemplate: '_ổ cò', fullWord: 'cổ cò', correctChoice: 'c', choices: ['c', 'k'],
                artKey: 'stork', stageId: 'vn_u1_s3', bookPage: 6
            },
            {
                id: 'sr_ck_kida', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
                ruleHint: 'Trước nguyên âm i, bé dùng chữ k nhé!',
                promptTemplate: '_ì đà', fullWord: 'kì đà', correctChoice: 'k', choices: ['c', 'k'],
                artKey: 'lizard', stageId: 'vn_u1_s3', bookPage: 11
            },
            {
                id: 'sr_ck_boco', ruleKey: 'ck', ruleTitle: 'Luật chính tả c / k',
                ruleHint: 'Trước nguyên âm o, bé dùng chữ c nhé!',
                promptTemplate: 'bó _ỏ', fullWord: 'bó cỏ', correctChoice: 'c', choices: ['c', 'k'],
                artKey: 'bundle_grass', stageId: 'vn_u1_s3', bookPage: 6
            }
        ],

        sentences: [
            {
                id: 's_babebi', text: 'Bà bế bé Bi.', words: ['Bà', 'bế', 'bé', 'Bi'],
                blankIdx: 1, blankAnswer: 'bế', blankDistractors: ['bò', 'bó'],
                stageId: 'vn_u1_s2', bookPage: 101, artKey: 'grandma_baby'
            },
            {
                id: 's_bobecoboco', text: 'Bò bê có bó cỏ.', words: ['Bò', 'bê', 'có', 'bó', 'cỏ'],
                blankIdx: 4, blankAnswer: 'cỏ', blankDistractors: ['cá', 'cổ'],
                stageId: 'vn_u1_s2', bookPage: 101, artKey: 'cow_calf'
            },
            {
                id: 's_obodecode', text: 'Ở bờ đê có dế.', words: ['Ở', 'bờ', 'đê', 'có', 'dế'],
                blankIdx: 4, blankAnswer: 'dế', blankDistractors: ['dê', 'đỗ'],
                stageId: 'vn_u1_s2', bookPage: 102, artKey: 'cricket'
            },
            {
                id: 's_becolaco', text: 'Bé có lá cờ.', words: ['Bé', 'có', 'lá', 'cờ'],
                blankIdx: 3, blankAnswer: 'cờ', blankDistractors: ['cò', 'cỏ'],
                stageId: 'vn_u1_s3', bookPage: 104, artKey: 'flag_vn'
            },
            {
                id: 's_gagodibo', text: 'Gà gô đi bộ ở bờ đê.', words: ['Gà', 'gô', 'đi', 'bộ', 'ở', 'bờ', 'đê'],
                blankIdx: 0, blankAnswer: 'Gà', blankDistractors: ['Cò', 'Hổ'],
                stageId: 'vn_u1_s3', bookPage: 103, artKey: 'chicken'
            },
            {
                id: 's_beconodo', text: 'Bé có nơ đỏ.', words: ['Bé', 'có', 'nơ', 'đỏ'],
                blankIdx: 2, blankAnswer: 'nơ', blankDistractors: ['na', 'cờ'],
                stageId: 'vn_u1_s4', bookPage: 105, artKey: 'bow'
            },
            {
                id: 's_mecorosusu', text: 'Mẹ có rổ su su.', words: ['Mẹ', 'có', 'rổ', 'su', 'su'],
                blankIdx: 2, blankAnswer: 'rổ', blankDistractors: ['cờ', 'lọ'],
                stageId: 'vn_u1_s4', bookPage: 106, artKey: 'chayote'
            },
            {
                id: 's_ohococaro', text: 'Ở hồ có cá rô, có cả cá cờ.', words: ['Ở', 'hồ', 'có', 'cá', 'rô,', 'có', 'cả', 'cá', 'cờ.'],
                blankIdx: 3, blankAnswer: 'cá', blankDistractors: ['bò', 'gà'],
                stageId: 'vn_u1_s4', bookPage: 106, artKey: 'fish'
            },
            {
                id: 's_veveheve', text: 'Ve ve, hè về.', words: ['Ve', 've,', 'hè', 'về'],
                blankIdx: 3, blankAnswer: 'về', blankDistractors: ['ve', 'vẽ'],
                stageId: 'vn_u1_s5', bookPage: 107, artKey: 'cicada'
            },
            {
                id: 's_bevesutu', text: 'Bé vẽ sư tử.', words: ['Bé', 'vẽ', 'sư', 'tử'],
                blankIdx: 1, blankAnswer: 'vẽ', blankDistractors: ['ve', 'về'],
                stageId: 'vn_u1_s5', bookPage: 107, artKey: 'lion'
            },
            {
                id: 's_bodicanomebebe', text: 'Bố đi ca nô, mẹ bế bé đi bộ.', words: ['Bố', 'đi', 'ca', 'nô,', 'mẹ', 'bế', 'bé', 'đi', 'bộ.'],
                blankIdx: 5, blankAnswer: 'bế', blankDistractors: ['bò', 'bé'],
                stageId: 'vn_u1_s5', bookPage: 105, artKey: 'boat'
            }
        ],

        stories: [],
        assessments: {}
    };

    function registerPart(partId, payload) {
        if (!partId || !payload || typeof payload !== 'object') return;
        partData[partId] = payload;
        if (Object.prototype.hasOwnProperty.call(loadedParts, partId)) {
            loadedParts[partId] = true;
        }
    }

    function hasPart(partId) {
        return Boolean(loadedParts[partId]);
    }

    function getLoadedParts() {
        return Object.keys(loadedParts).filter(k => loadedParts[k]);
    }

    // Gom dữ liệu từ các phần đã nạp; nếu p1 chưa nạp thì tự động dùng CORE_SEED cho Phần 1
    function collectList(field) {
        const out = [];
        const partsToRead = [];
        if (!loadedParts.p1) {
            partsToRead.push(CORE_SEED);
        }
        ['p1', 'p2', 'p3', 'p4', 'p5'].forEach(pid => {
            if (loadedParts[pid] && partData[pid]) {
                partsToRead.push(partData[pid]);
            }
        });
        // Thêm bất kỳ gói tùy chỉnh nào khác
        Object.keys(partData).forEach(pid => {
            if (!['p1', 'p2', 'p3', 'p4', 'p5'].includes(pid) && partData[pid]) {
                partsToRead.push(partData[pid]);
            }
        });

        partsToRead.forEach(src => {
            if (Array.isArray(src[field])) {
                src[field].forEach(item => out.push(item));
            }
        });
        return out;
    }

    function filterByCriteria(list, criteria = {}) {
        if (!criteria || (!criteria.stageId && !criteria.stageIds && !criteria.scopeKey && !criteria.customSymbols)) {
            return list;
        }
        let filtered = list;
        if (criteria.stageId) {
            filtered = filtered.filter(it => it.stageId === criteria.stageId);
        } else if (Array.isArray(criteria.stageIds) && criteria.stageIds.length) {
            const set = new Set(criteria.stageIds);
            filtered = filtered.filter(it => set.has(it.stageId));
        }

        if (criteria.scopeKey && criteria.scopeKey !== 'all_available') {
            const stageGroups = {
                vowels_tones: ['vn_u1_s1'],
                single_cons: ['vn_u1_s2', 'vn_u1_s3', 'vn_u1_s4', 'vn_u1_s5'],
                digraphs: ['vn_u2_s6', 'vn_u2_s7', 'vn_u2_s8'],
                open_rimes: ['vn_u3_s9', 'vn_u3_s10', 'vn_u3_stories'],
                closed_rimes: ['vn_u3_s11', 'vn_u3_s12', 'vn_u3_s13'],
                complex_rimes: ['vn_u4_s14', 'vn_u4_s15']
            };
            const allowedStages = stageGroups[criteria.scopeKey];
            if (allowedStages) {
                const set = new Set(allowedStages);
                filtered = filtered.filter(it => set.has(it.stageId));
            }
        }

        if (criteria.scopeKey === 'custom' && Array.isArray(criteria.customSymbols) && criteria.customSymbols.length) {
            const symSet = new Set(criteria.customSymbols.map(s => String(s).toLowerCase()));
            const matched = filtered.filter(it => {
                if (it.symbol && symSet.has(String(it.symbol).toLowerCase())) return true;
                if (it.focus && symSet.has(String(it.focus).toLowerCase())) return true;
                if (it.rime && symSet.has(String(it.rime).toLowerCase())) return true;
                if (it.correctChoice && symSet.has(String(it.correctChoice).toLowerCase())) return true;
                if (it.word) {
                    const lowerW = it.word.toLowerCase();
                    for (const s of symSet) {
                        if (lowerW.includes(s)) return true;
                    }
                }
                return false;
            });
            if (matched.length) filtered = matched;
        }

        return filtered;
    }

    function getVowels(criteria) {
        const all = collectList('vowels');
        const sub = filterByCriteria(all, criteria);
        return sub.length ? sub : all;
    }

    function getTonedVowels() {
        return getVowels().filter(v => v.hasTones !== false);
    }

    function getConsonants(criteria) {
        const all = collectList('consonants');
        const sub = filterByCriteria(all, criteria);
        return sub.length ? sub : all;
    }

    function getRimes(criteria) {
        const all = collectList('rimes');
        const sub = filterByCriteria(all, criteria);
        return sub.length ? sub : all;
    }

    function getWords(criteria) {
        const all = collectList('words');
        const sub = filterByCriteria(all, criteria);
        return sub.length ? sub : all;
    }

    function getSpellingRules(criteria) {
        const all = collectList('spellingRules');
        const sub = filterByCriteria(all, criteria);
        return sub.length ? sub : all;
    }

    function getSentences(criteria) {
        const all = collectList('sentences');
        const sub = filterByCriteria(all, criteria);
        return sub.length ? sub : all;
    }

    function getStories() {
        return collectList('stories');
    }

    function getAssessmentBlueprint(assessId) {
        const parts = ['p5', 'p4', 'p3', 'p2', 'p1'];
        for (let i = 0; i < parts.length; i++) {
            const pid = parts[i];
            if (loadedParts[pid] && partData[pid] && partData[pid].assessments && partData[pid].assessments[assessId]) {
                return partData[pid].assessments[assessId];
            }
        }
        return null;
    }

    // Gom tất cả các tiếng mẫu có thể ghép / đội mũ dấu thanh cho 1 chặng hoặc phạm vi
    function getSyllables(criteria = {}) {
        const hasSpecificCriteria = Boolean(
            criteria && (
                criteria.stageId ||
                (Array.isArray(criteria.stageIds) && criteria.stageIds.length) ||
                (criteria.scopeKey && criteria.scopeKey !== 'all_available')
            )
        );
        const allCons = collectList('consonants');
        const allRimes = collectList('rimes');
        const matchedCons = hasSpecificCriteria ? filterByCriteria(allCons, criteria) : allCons;
        const matchedRimes = hasSpecificCriteria ? filterByCriteria(allRimes, criteria) : allRimes;
        // Chỉ fallback sang toàn kho khi CẢ hai danh sách đều rỗng (tránh trộn phụ âm P1–P2 vào chặng vần P3–P5 và ngược lại!)
        const cons = (matchedCons.length || matchedRimes.length) ? matchedCons : allCons;
        const rimes = (matchedCons.length || matchedRimes.length) ? matchedRimes : allRimes;
        const out = [];

        cons.forEach(c => {
            const blocked = new Set(Array.isArray(c.blockedSyllables) ? c.blockedSyllables.map(x => String(x).toLowerCase()) : []);
            if (Array.isArray(c.sampleSyllables)) {
                c.sampleSyllables.forEach(syl => {
                    if (syl && syl.text && blocked.has(String(syl.text).toLowerCase())) return;
                    out.push({
                        ...syl,
                        stageId: c.stageId,
                        isRimeMode: false,
                        allowedTones: ['ngang', 'sac', 'huyen', 'hoi', 'nga', 'nang']
                    });
                });
            }
        });

        rimes.forEach(r => {
            if (Array.isArray(r.words)) {
                r.words.forEach(w => {
                    const baseRime = r.rime;
                    const base = `${w.onset || ''}${baseRime}`;
                    out.push({
                        text: w.text,
                        onset: w.onset || '',
                        rime: baseRime,
                        tone: w.tone || (typeof VnSpeech !== 'undefined' ? VnSpeech.detectTone(w.text) : 'ngang'),
                        base,
                        artKey: w.artKey || (r.keyword && r.keyword.artKey) || null,
                        stageId: r.stageId,
                        priority: r.priority || 'primary',
                        isRimeMode: true,
                        allowedTones: Array.isArray(r.allowedTones) ? r.allowedTones : ['ngang', 'sac', 'huyen', 'hoi', 'nga', 'nang']
                    });
                });
            }
        });

        return out;
    }

    return {
        registerPart,
        hasPart,
        getLoadedParts,
        getVowels,
        getTonedVowels,
        getConsonants,
        getRimes,
        getWords,
        getSpellingRules,
        getSentences,
        getStories,
        getSyllables,
        getAssessmentBlueprint
    };
})();
