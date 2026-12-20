/* =========================================================================
 * DỮ LIỆU TIẾNG VIỆT PHẦN 3 — HỌC PHẦN 3A (CHẶNG 9, CHẶNG 10 & GÓC TRUYỆN NGẮN)
 * Nguồn: Tập Đánh Vần Tiếng Việt (Thanh Hương, NXB Hà Nội 2026)
 * Phạm vi: tr. 31, 33–45 (20 Vần mở 2 chữ cái đuôi a, i, y, o, u)
 *        + Phần II Luyện Đọc, 5 Đoạn văn & 4 Truyện ngắn tr. 115–123
 * ========================================================================= */
(function () {
    if (typeof VnDataRegistry === 'undefined') return;

    const ALL_SIX_TONES = ['ngang', 'sac', 'huyen', 'hoi', 'nga', 'nang'];

    // 20 Vần Mở 2 chữ cái: Chặng 9 (13 vần đuôi a, i, y) + Chặng 10 (7 vần đuôi o, u)
    const RIMES_P3 = [
        /* ==================== CHẶNG 9: 13 VẦN MỞ ĐUÔI a, i, y ==================== */
        // Nhóm 1 — Đuôi a (tr. 33–35)
        {
            id: 'ia', rime: 'ia', nucleus: 'i', coda: 'a', groupCoda: 'a',
            bookPage: 34, readPage: 115, stageId: 'vn_u3_s9',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'ia', sac: 'ía', huyen: 'ìa', hoi: 'ỉa', nga: 'ĩa', nang: 'ịa' },
            keyword: { word: 'lá mía', targetSyllable: 'mía', artKey: 'sugarcane' },
            words: [
                { text: 'chia', onset: 'ch', rimeTone: 'ia', tone: 'ngang', artKey: 'gift' },
                { text: 'mía', onset: 'm', rimeTone: 'ía', tone: 'sac', artKey: 'sugarcane' },
                { text: 'bìa', onset: 'b', rimeTone: 'ìa', tone: 'huyen', artKey: 'notebook_cover' },
                { text: 'thìa', onset: 'th', rimeTone: 'ìa', tone: 'huyen', artKey: 'eat_baby' },
                { text: 'tỉa', onset: 't', rimeTone: 'ỉa', tone: 'hoi', artKey: 'leaf' },
                { text: 'đĩa', onset: 'đ', rimeTone: 'ĩa', tone: 'nga', artKey: 'porcelain_plate' },
                { text: 'địa', onset: 'đ', rimeTone: 'ịa', tone: 'nang', artKey: 'book' }
            ]
        },
        {
            id: 'oa', rime: 'oa', nucleus: 'o', coda: 'a', groupCoda: 'a',
            bookPage: 34, readPage: 115, stageId: 'vn_u3_s9',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'oa', sac: 'óa', huyen: 'òa', hoi: 'ỏa', nga: 'õa', nang: 'ọa' },
            keyword: { word: 'cái loa', targetSyllable: 'loa', artKey: 'megaphone' },
            words: [
                { text: 'hoa', onset: 'h', rimeTone: 'oa', tone: 'ngang', artKey: 'flower' },
                { text: 'loa', onset: 'l', rimeTone: 'oa', tone: 'ngang', artKey: 'megaphone' },
                { text: 'toa', onset: 't', rimeTone: 'oa', tone: 'ngang', artKey: 'train' },
                { text: 'khóa', onset: 'kh', rimeTone: 'óa', tone: 'sac', artKey: 'lock_key' },
                { text: 'xóa', onset: 'x', rimeTone: 'óa', tone: 'sac', artKey: 'pencil' },
                { text: 'hòa', onset: 'h', rimeTone: 'òa', tone: 'huyen', artKey: 'family' },
                { text: 'tòa', onset: 't', rimeTone: 'òa', tone: 'huyen', artKey: 'house' },
                { text: 'họa', onset: 'h', rimeTone: 'ọa', tone: 'nang', artKey: 'artist' }
            ]
        },
        {
            id: 'ua', rime: 'ua', nucleus: 'u', coda: 'a', groupCoda: 'a',
            bookPage: 35, readPage: 116, stageId: 'vn_u3_s9',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'ua', sac: 'úa', huyen: 'ùa', hoi: 'ủa', nga: 'ũa', nang: 'ụa' },
            keyword: { word: 'con cua', targetSyllable: 'cua', artKey: 'crab' },
            words: [
                { text: 'cua', onset: 'c', rimeTone: 'ua', tone: 'ngang', artKey: 'crab' },
                { text: 'chua', onset: 'ch', rimeTone: 'ua', tone: 'ngang', artKey: 'tomato' },
                { text: 'mua', onset: 'm', rimeTone: 'ua', tone: 'ngang', artKey: 'market' },
                { text: 'búa', onset: 'b', rimeTone: 'úa', tone: 'sac', artKey: 'hammer' },
                { text: 'lúa', onset: 'l', rimeTone: 'úa', tone: 'sac', artKey: 'rice_plant' },
                { text: 'múa', onset: 'm', rimeTone: 'úa', tone: 'sac' },
                { text: 'rùa', onset: 'r', rimeTone: 'ùa', tone: 'huyen', artKey: 'turtle' },
                { text: 'chùa', onset: 'ch', rimeTone: 'ùa', tone: 'huyen', artKey: 'house' },
                { text: 'đũa', onset: 'đ', rimeTone: 'ũa', tone: 'nga', artKey: 'pho_bowl' },
                { text: 'lụa', onset: 'l', rimeTone: 'ụa', tone: 'nang', artKey: 'pork_roll' }
            ]
        },
        {
            id: 'ưa', rime: 'ưa', nucleus: 'ư', coda: 'a', groupCoda: 'a',
            bookPage: 35, readPage: 116, stageId: 'vn_u3_s9',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'ưa', sac: 'ứa', huyen: 'ừa', hoi: 'ửa', nga: 'ữa', nang: 'ựa' },
            keyword: { word: 'quả dưa', targetSyllable: 'dưa', artKey: 'melon' },
            words: [
                { text: 'dưa', onset: 'd', rimeTone: 'ưa', tone: 'ngang', artKey: 'melon' },
                { text: 'mưa', onset: 'm', rimeTone: 'ưa', tone: 'ngang', artKey: 'rain' },
                { text: 'dứa', onset: 'd', rimeTone: 'ứa', tone: 'sac', artKey: 'pineapple' },
                { text: 'dừa', onset: 'd', rimeTone: 'ừa', tone: 'huyen', artKey: 'coconut' },
                { text: 'lửa', onset: 'l', rimeTone: 'ửa', tone: 'hoi', artKey: 'fire' },
                { text: 'cửa', onset: 'c', rimeTone: 'ửa', tone: 'hoi', artKey: 'house' },
                { text: 'rửa', onset: 'r', rimeTone: 'ửa', tone: 'hoi', artKey: 'wash_veggies' },
                { text: 'sữa', onset: 's', rimeTone: 'ữa', tone: 'nga', artKey: 'milk' },
                { text: 'ngựa', onset: 'ng', rimeTone: 'ựa', tone: 'nang', artKey: 'wood_horse' }
            ]
        },

        // Nhóm 2 — Đuôi i (tr. 36–38)
        {
            id: 'ai', rime: 'ai', nucleus: 'a', coda: 'i', groupCoda: 'i',
            bookPage: 37, readPage: 117, stageId: 'vn_u3_s9',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'ai', sac: 'ái', huyen: 'ài', hoi: 'ải', nga: 'ãi', nang: 'ại' },
            keyword: { word: 'học bài', targetSyllable: 'bài', artKey: 'book' },
            words: [
                { text: 'nai', onset: 'n', rimeTone: 'ai', tone: 'ngang', artKey: 'deer' },
                { text: 'mái', onset: 'm', rimeTone: 'ái', tone: 'sac', artKey: 'hen' },
                { text: 'lái', onset: 'l', rimeTone: 'ái', tone: 'sac', artKey: 'car' },
                { text: 'bài', onset: 'b', rimeTone: 'ài', tone: 'huyen', artKey: 'book' },
                { text: 'dài', onset: 'd', rimeTone: 'ài', tone: 'huyen', artKey: 'elephant' },
                { text: 'vải', onset: 'v', rimeTone: 'ải', tone: 'hoi', artKey: 'lychee' },
                { text: 'cải', onset: 'c', rimeTone: 'ải', tone: 'hoi', artKey: 'bok_choy' },
                { text: 'bãi', onset: 'b', rimeTone: 'ãi', tone: 'nga', artKey: 'bundle_grass' },
                { text: 'lại', onset: 'l', rimeTone: 'ại', tone: 'nang' }
            ]
        },
        {
            id: 'oi', rime: 'oi', nucleus: 'o', coda: 'i', groupCoda: 'i',
            bookPage: 37, readPage: 117, stageId: 'vn_u3_s9',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'oi', sac: 'ói', huyen: 'òi', hoi: 'ỏi', nga: 'õi', nang: 'ọi' },
            keyword: { word: 'cá voi', targetSyllable: 'voi', artKey: 'whale' },
            words: [
                { text: 'voi', onset: 'v', rimeTone: 'oi', tone: 'ngang', artKey: 'whale' },
                { text: 'gói', onset: 'g', rimeTone: 'ói', tone: 'sac', artKey: 'gift' },
                { text: 'ngói', onset: 'ng', rimeTone: 'ói', tone: 'sac', artKey: 'old_town' },
                { text: 'vòi', onset: 'v', rimeTone: 'òi', tone: 'huyen', artKey: 'elephant' },
                { text: 'còi', onset: 'c', rimeTone: 'òi', tone: 'huyen', artKey: 'megaphone' },
                { text: 'tỏi', onset: 't', rimeTone: 'ỏi', tone: 'hoi', artKey: 'garlic' },
                { text: 'giỏi', onset: 'gi', rimeTone: 'ỏi', tone: 'hoi', artKey: 'star' },
                { text: 'gọi', onset: 'g', rimeTone: 'ọi', tone: 'nang' }
            ]
        },
        {
            id: 'ôi', rime: 'ôi', nucleus: 'ô', coda: 'i', groupCoda: 'i',
            bookPage: 37, readPage: 118, stageId: 'vn_u3_s9',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'ôi', sac: 'ối', huyen: 'ồi', hoi: 'ổi', nga: 'ỗi', nang: 'ội' },
            keyword: { word: 'xe nôi', targetSyllable: 'nôi', artKey: 'baby_crib' },
            words: [
                { text: 'nôi', onset: 'n', rimeTone: 'ôi', tone: 'ngang', artKey: 'baby_crib' },
                { text: 'xôi', onset: 'x', rimeTone: 'ôi', tone: 'ngang', artKey: 'sticky_rice' },
                { text: 'gối', onset: 'g', rimeTone: 'ối', tone: 'sac', artKey: 'pillow' },
                { text: 'nồi', onset: 'n', rimeTone: 'ồi', tone: 'huyen', artKey: 'pot' },
                { text: 'đồi', onset: 'đ', rimeTone: 'ồi', tone: 'huyen', artKey: 'mountain' },
                { text: 'ổi', onset: '', rimeTone: 'ổi', tone: 'hoi', artKey: 'guava' },
                { text: 'chổi', onset: 'ch', rimeTone: 'ổi', tone: 'hoi', artKey: 'broom' },
                { text: 'đội', onset: 'đ', rimeTone: 'ội', tone: 'nang', artKey: 'soldier' }
            ]
        },
        {
            id: 'ơi', rime: 'ơi', nucleus: 'ơ', coda: 'i', groupCoda: 'i',
            bookPage: 38, readPage: 118, stageId: 'vn_u3_s9',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'ơi', sac: 'ới', huyen: 'ời', hoi: 'ởi', nga: 'ỡi', nang: 'ợi' },
            keyword: { word: 'con dơi', targetSyllable: 'dơi', artKey: 'bat' },
            words: [
                { text: 'dơi', onset: 'd', rimeTone: 'ơi', tone: 'ngang', artKey: 'bat' },
                { text: 'bơi', onset: 'b', rimeTone: 'ơi', tone: 'ngang', artKey: 'swim_ring' },
                { text: 'chơi', onset: 'ch', rimeTone: 'ơi', tone: 'ngang', artKey: 'toys' },
                { text: 'mới', onset: 'm', rimeTone: 'ới', tone: 'sac', artKey: 'dress' },
                { text: 'trời', onset: 'tr', rimeTone: 'ời', tone: 'huyen', artKey: 'sun' },
                { text: 'mời', onset: 'm', rimeTone: 'ời', tone: 'huyen' },
                { text: 'cởi', onset: 'c', rimeTone: 'ởi', tone: 'hoi' },
                { text: 'sợi', onset: 's', rimeTone: 'ợi', tone: 'nang', artKey: 'spinning_wheel' }
            ]
        },
        {
            id: 'ui', rime: 'ui', nucleus: 'u', coda: 'i', groupCoda: 'i',
            bookPage: 38, readPage: 119, stageId: 'vn_u3_s9',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'ui', sac: 'úi', huyen: 'ùi', hoi: 'ủi', nga: 'ũi', nang: 'ụi' },
            keyword: { word: 'cái túi', targetSyllable: 'túi', artKey: 'handbag' },
            words: [
                { text: 'vui', onset: 'v', rimeTone: 'ui', tone: 'ngang', artKey: 'toys' },
                { text: 'túi', onset: 't', rimeTone: 'úi', tone: 'sac', artKey: 'handbag' },
                { text: 'núi', onset: 'n', rimeTone: 'úi', tone: 'sac', artKey: 'mountain' },
                { text: 'múi', onset: 'm', rimeTone: 'úi', tone: 'sac', artKey: 'starfruit' },
                { text: 'đùi', onset: 'đ', rimeTone: 'ùi', tone: 'huyen', artKey: 'chicken' },
                { text: 'củi', onset: 'c', rimeTone: 'ủi', tone: 'hoi', artKey: 'firewood' },
                { text: 'bụi', onset: 'b', rimeTone: 'ụi', tone: 'nang', artKey: 'bundle_grass' }
            ]
        },
        {
            id: 'ưi', rime: 'ưi', nucleus: 'ư', coda: 'i', groupCoda: 'i',
            bookPage: 38, readPage: 119, stageId: 'vn_u3_s9',
            // QUAN TRỌNG (tr. 36): Vần ưi CHỈ có duy nhất dấu hỏi (ửi); 5 thanh còn lại bỏ trống!
            allowedTones: ['hoi'],
            toneForms: { hoi: 'ửi' },
            ruleNote: 'Lưu ý đặc biệt (tr. 36): Vần ưi trong tiếng Việt chỉ dùng dấu hỏi (ửi: khung cửi, gửi thư, ngửi hoa)!',
            keyword: { word: 'khung cửi', targetSyllable: 'cửi', artKey: 'loom' },
            words: [
                { text: 'cửi', onset: 'c', rimeTone: 'ửi', tone: 'hoi', artKey: 'loom' },
                { text: 'gửi', onset: 'g', rimeTone: 'ửi', tone: 'hoi', artKey: 'postbox' },
                { text: 'ngửi', onset: 'ng', rimeTone: 'ửi', tone: 'hoi', artKey: 'flower' }
            ]
        },

        // Nhóm 3 — Đuôi y (tr. 39–40)
        {
            id: 'ay', rime: 'ay', nucleus: 'a', coda: 'y', groupCoda: 'y',
            bookPage: 40, readPage: 120, stageId: 'vn_u3_s9',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'ay', sac: 'áy', huyen: 'ày', hoi: 'ảy', nga: 'ãy', nang: 'ạy' },
            keyword: { word: 'máy bay', targetSyllable: 'bay', artKey: 'airplane' },
            words: [
                { text: 'bay', onset: 'b', rimeTone: 'ay', tone: 'ngang', artKey: 'airplane' },
                { text: 'may', onset: 'm', rimeTone: 'ay', tone: 'ngang', artKey: 'dress' },
                { text: 'máy', onset: 'm', rimeTone: 'áy', tone: 'sac', artKey: 'airplane' },
                { text: 'váy', onset: 'v', rimeTone: 'áy', tone: 'sac', artKey: 'dress' },
                { text: 'gáy', onset: 'g', rimeTone: 'áy', tone: 'sac', artKey: 'chicken' },
                { text: 'cày', onset: 'c', rimeTone: 'ày', tone: 'huyen', artKey: 'tractor' },
                { text: 'nhảy', onset: 'nh', rimeTone: 'ảy', tone: 'hoi', artKey: 'running' },
                { text: 'chạy', onset: 'ch', rimeTone: 'ạy', tone: 'nang', artKey: 'running' },
                { text: 'dạy', onset: 'd', rimeTone: 'ạy', tone: 'nang', artKey: 'teacher' }
            ]
        },
        {
            id: 'ây', rime: 'ây', nucleus: 'â', coda: 'y', groupCoda: 'y',
            bookPage: 40, readPage: 120, stageId: 'vn_u3_s9',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'ây', sac: 'ấy', huyen: 'ầy', hoi: 'ẩy', nga: 'ẫy', nang: 'ậy' },
            keyword: { word: 'thợ xây', targetSyllable: 'xây', artKey: 'builder' },
            words: [
                { text: 'cây', onset: 'c', rimeTone: 'ây', tone: 'ngang', artKey: 'tree' },
                { text: 'mây', onset: 'm', rimeTone: 'ây', tone: 'ngang', artKey: 'cloud' },
                { text: 'xây', onset: 'x', rimeTone: 'ây', tone: 'ngang', artKey: 'builder' },
                { text: 'cấy', onset: 'c', rimeTone: 'ấy', tone: 'sac', artKey: 'rice_plant' },
                { text: 'giấy', onset: 'gi', rimeTone: 'ấy', tone: 'sac', artKey: 'notebook_cover' },
                { text: 'thầy', onset: 'th', rimeTone: 'ầy', tone: 'huyen', artKey: 'teacher' },
                { text: 'giầy', onset: 'gi', rimeTone: 'ầy', tone: 'huyen', artKey: 'shoe' },
                { text: 'vẫy', onset: 'v', rimeTone: 'ẫy', tone: 'nga' },
                { text: 'dậy', onset: 'd', rimeTone: 'ậy', tone: 'nang', artKey: 'sun' }
            ]
        },
        {
            id: 'uy', rime: 'uy', nucleus: 'u', coda: 'y', groupCoda: 'y',
            bookPage: 40, readPage: 120, stageId: 'vn_u3_s9',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'uy', sac: 'úy', huyen: 'ùy', hoi: 'ủy', nga: 'ũy', nang: 'ụy' },
            keyword: { word: 'tàu thủy', targetSyllable: 'thủy', artKey: 'ship_water' },
            words: [
                { text: 'huy', onset: 'h', rimeTone: 'uy', tone: 'ngang', artKey: 'star' },
                { text: 'tùy', onset: 't', rimeTone: 'ùy', tone: 'huyen' },
                { text: 'thủy', onset: 'th', rimeTone: 'ủy', tone: 'hoi', artKey: 'ship_water' },
                { text: 'lũy', onset: 'l', rimeTone: 'ũy', tone: 'nga', artKey: 'bamboo_leaf' }
            ]
        },

        /* ==================== CHẶNG 10: 7 VẦN MỞ ĐUÔI o, u ==================== */
        // Nhóm 4 — Đuôi o (tr. 41–42)
        {
            id: 'ao', rime: 'ao', nucleus: 'a', coda: 'o', groupCoda: 'o',
            bookPage: 42, readPage: 121, stageId: 'vn_u3_s10',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'ao', sac: 'áo', huyen: 'ào', hoi: 'ảo', nga: 'ão', nang: 'ạo' },
            keyword: { word: 'cái phao', targetSyllable: 'phao', artKey: 'swim_ring' },
            words: [
                { text: 'sao', onset: 's', rimeTone: 'ao', tone: 'ngang', artKey: 'star' },
                { text: 'phao', onset: 'ph', rimeTone: 'ao', tone: 'ngang', artKey: 'swim_ring' },
                { text: 'cao', onset: 'c', rimeTone: 'ao', tone: 'ngang', artKey: 'tree' },
                { text: 'táo', onset: 't', rimeTone: 'áo', tone: 'sac', artKey: 'apple' },
                { text: 'báo', onset: 'b', rimeTone: 'áo', tone: 'sac', artKey: 'newspaper' },
                { text: 'giáo', onset: 'gi', rimeTone: 'áo', tone: 'sac', artKey: 'teacher' },
                { text: 'đào', onset: 'đ', rimeTone: 'ào', tone: 'huyen', artKey: 'peach' },
                { text: 'chào', onset: 'ch', rimeTone: 'ào', tone: 'huyen', artKey: 'flag_vn' },
                { text: 'gạo', onset: 'g', rimeTone: 'ạo', tone: 'nang', artKey: 'rice' }
            ]
        },
        {
            id: 'eo', rime: 'eo', nucleus: 'e', coda: 'o', groupCoda: 'o',
            bookPage: 42, readPage: 121, stageId: 'vn_u3_s10',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'eo', sac: 'éo', huyen: 'èo', hoi: 'ẻo', nga: 'ẽo', nang: 'ẹo' },
            keyword: { word: 'con mèo', targetSyllable: 'mèo', artKey: 'cat' },
            words: [
                { text: 'heo', onset: 'h', rimeTone: 'eo', tone: 'ngang', artKey: 'pig' },
                { text: 'leo', onset: 'l', rimeTone: 'eo', tone: 'ngang', artKey: 'tree' },
                { text: 'kéo', onset: 'k', rimeTone: 'éo', tone: 'sac', artKey: 'scissors' },
                { text: 'khéo', onset: 'kh', rimeTone: 'éo', tone: 'sac', artKey: 'artist' },
                { text: 'mèo', onset: 'm', rimeTone: 'èo', tone: 'huyen', artKey: 'cat' },
                { text: 'trèo', onset: 'tr', rimeTone: 'èo', tone: 'huyen', artKey: 'tree' },
                { text: 'chèo', onset: 'ch', rimeTone: 'èo', tone: 'huyen', artKey: 'bamboo_boat' },
                { text: 'kẹo', onset: 'k', rimeTone: 'ẹo', tone: 'nang', artKey: 'candy' }
            ]
        },

        // Nhóm 5 — Đuôi u (tr. 43–45)
        {
            id: 'au', rime: 'au', nucleus: 'a', coda: 'u', groupCoda: 'u',
            bookPage: 44, readPage: 122, stageId: 'vn_u3_s10',
            // QUAN TRỌNG (tr. 43): Sách bỏ trống thanh Ngã ở bảng vần au!
            allowedTones: ['ngang', 'sac', 'huyen', 'hoi', 'nang'],
            toneForms: { ngang: 'au', sac: 'áu', huyen: 'àu', hoi: 'ảu', nang: 'ạu' },
            ruleNote: 'Lưu ý theo bảng tr. 43: Vần au dùng 5 thanh (bỏ trống thanh Ngã)!',
            keyword: { word: 'bó rau', targetSyllable: 'rau', artKey: 'bok_choy' },
            words: [
                { text: 'rau', onset: 'r', rimeTone: 'au', tone: 'ngang', artKey: 'bok_choy' },
                { text: 'cau', onset: 'c', rimeTone: 'au', tone: 'ngang', artKey: 'areca_palm' },
                { text: 'lau', onset: 'l', rimeTone: 'au', tone: 'ngang', artKey: 'house' },
                { text: 'cháu', onset: 'ch', rimeTone: 'áu', tone: 'sac', artKey: 'family' },
                { text: 'báu', onset: 'b', rimeTone: 'áu', tone: 'sac', artKey: 'gift' },
                { text: 'tàu', onset: 't', rimeTone: 'àu', tone: 'huyen', artKey: 'ship_water' },
                { text: 'màu', onset: 'm', rimeTone: 'àu', tone: 'huyen', artKey: 'artist' }
            ]
        },
        {
            id: 'âu', rime: 'âu', nucleus: 'â', coda: 'u', groupCoda: 'u',
            bookPage: 44, readPage: 122, stageId: 'vn_u3_s10',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'âu', sac: 'ấu', huyen: 'ầu', hoi: 'ẩu', nga: 'ẫu', nang: 'ậu' },
            keyword: { word: 'con trâu', targetSyllable: 'trâu', artKey: 'buffalo' },
            words: [
                { text: 'trâu', onset: 'tr', rimeTone: 'âu', tone: 'ngang', artKey: 'buffalo' },
                { text: 'dâu', onset: 'd', rimeTone: 'âu', tone: 'ngang', artKey: 'strawberry' },
                { text: 'râu', onset: 'r', rimeTone: 'âu', tone: 'ngang', artKey: 'corn' },
                { text: 'hấu', onset: 'h', rimeTone: 'ấu', tone: 'sac', artKey: 'watermelon' },
                { text: 'gấu', onset: 'g', rimeTone: 'ấu', tone: 'sac', artKey: 'bear' },
                { text: 'cầu', onset: 'c', rimeTone: 'ầu', tone: 'huyen', artKey: 'bridge' },
                { text: 'bầu', onset: 'b', rimeTone: 'ầu', tone: 'huyen', artKey: 'cloud' },
                { text: 'đậu', onset: 'đ', rimeTone: 'ậu', tone: 'nang', artKey: 'pod_bean' }
            ]
        },
        {
            id: 'êu', rime: 'êu', nucleus: 'ê', coda: 'u', groupCoda: 'u',
            bookPage: 44, readPage: 123, stageId: 'vn_u3_s10',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'êu', sac: 'ếu', huyen: 'ều', hoi: 'ểu', nga: 'ễu', nang: 'ệu' },
            keyword: { word: 'túp lều', targetSyllable: 'lều', artKey: 'tent' },
            words: [
                { text: 'nêu', onset: 'n', rimeTone: 'êu', tone: 'ngang', artKey: 'tet_pole' },
                { text: 'thêu', onset: 'th', rimeTone: 'êu', tone: 'ngang', artKey: 'pillow' },
                { text: 'kêu', onset: 'k', rimeTone: 'êu', tone: 'ngang' },
                { text: 'lều', onset: 'l', rimeTone: 'ều', tone: 'huyen', artKey: 'tent' },
                { text: 'phễu', onset: 'ph', rimeTone: 'ễu', tone: 'nga', artKey: 'funnel' }
            ]
        },
        {
            id: 'iu', rime: 'iu', nucleus: 'i', coda: 'u', groupCoda: 'u',
            bookPage: 45, readPage: 123, stageId: 'vn_u3_s10',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'iu', sac: 'íu', huyen: 'ìu', hoi: 'ỉu', nga: 'ĩu', nang: 'ịu' },
            keyword: { word: 'cái rìu', targetSyllable: 'rìu', artKey: 'axe' },
            words: [
                { text: 'líu', onset: 'l', rimeTone: 'íu', tone: 'sac', artKey: 'bird' },
                { text: 'xíu', onset: 'x', rimeTone: 'íu', tone: 'sac', artKey: 'baby' },
                { text: 'rìu', onset: 'r', rimeTone: 'ìu', tone: 'huyen', artKey: 'axe' },
                { text: 'trĩu', onset: 'tr', rimeTone: 'ĩu', tone: 'nga', artKey: 'fruit_tree' },
                { text: 'địu', onset: 'đ', rimeTone: 'ịu', tone: 'nang', artKey: 'grandma_baby' }
            ]
        },
        {
            id: 'ưu', rime: 'ưu', nucleus: 'ư', coda: 'u', groupCoda: 'u',
            bookPage: 45, readPage: 123, stageId: 'vn_u3_s10',
            allowedTones: ALL_SIX_TONES,
            toneForms: { ngang: 'ưu', sac: 'ứu', huyen: 'ừu', hoi: 'ửu', nga: 'ữu', nang: 'ựu' },
            keyword: { word: 'con cừu', targetSyllable: 'cừu', artKey: 'sheep' },
            words: [
                { text: 'cứu', onset: 'c', rimeTone: 'ứu', tone: 'sac', artKey: 'nurse' },
                { text: 'cừu', onset: 'c', rimeTone: 'ừu', tone: 'huyen', artKey: 'sheep' },
                { text: 'lựu', onset: 'l', rimeTone: 'ựu', tone: 'nang', artKey: 'pomegranate' }
            ]
        }
    ];

    // Kho từ tranh & từ ghép Phần II (tr. 115–123)
    const WORDS_P3 = [
        // Chặng 9: Đuôi a (ia, oa, ua, ưa — tr. 34–35, 115–116)
        { id: 'p3_w_lamia', word: 'lá mía', syllables: ['lá', 'mía'], focus: 'ia', stageId: 'vn_u3_s9', bookPage: 115, artKey: 'sugarcane', distractors: ['đĩa sứ', 'bìa vở', 'lá tre'] },
        { id: 'p3_w_diasu', word: 'đĩa sứ', syllables: ['đĩa', 'sứ'], focus: 'ia', stageId: 'vn_u3_s9', bookPage: 115, artKey: 'porcelain_plate', distractors: ['lá mía', 'bìa vở', 'đĩa xôi'] },
        { id: 'p3_w_biavo', word: 'bìa vở', syllables: ['bìa', 'vở'], focus: 'ia', stageId: 'vn_u3_s9', bookPage: 115, artKey: 'notebook_cover', distractors: ['lá mía', 'đĩa sứ', 'bài vở'] },
        { id: 'p3_w_cailoa', word: 'cái loa', syllables: ['cái', 'loa'], focus: 'oa', stageId: 'vn_u3_s9', bookPage: 34, artKey: 'megaphone', distractors: ['cái còi', 'chìa khóa', 'cua bể'] },
        { id: 'p3_w_chiakhoa', word: 'chìa khóa', syllables: ['chìa', 'khóa'], focus: 'oa', stageId: 'vn_u3_s9', bookPage: 34, artKey: 'lock_key', distractors: ['cái loa', 'đĩa sứ', 'cái kéo'] },
        { id: 'p3_w_cachua', word: 'cà chua', syllables: ['cà', 'chua'], focus: 'ua', stageId: 'vn_u3_s9', bookPage: 116, artKey: 'tomato', distractors: ['cua bể', 'quả dừa', 'quả dứa'] },
        { id: 'p3_w_cuabe', word: 'cua bể', syllables: ['cua', 'bể'], focus: 'ua', stageId: 'vn_u3_s9', bookPage: 116, artKey: 'crab', distractors: ['cà chua', 'rùa nhỏ', 'cá ngựa'] },
        { id: 'p3_w_nguago', word: 'ngựa gỗ', syllables: ['ngựa', 'gỗ'], focus: 'ưa', stageId: 'vn_u3_s9', bookPage: 116, artKey: 'wood_horse', distractors: ['cá ngựa', 'ghế gỗ', 'cua bể'] },
        { id: 'p3_w_quadua', word: 'quả dừa', syllables: ['quả', 'dừa'], focus: 'ưa', stageId: 'vn_u3_s9', bookPage: 116, artKey: 'coconut', distractors: ['quả dứa', 'dưa lê', 'quả vải'] },
        { id: 'p3_w_quaduath', word: 'quả dứa', syllables: ['quả', 'dứa'], focus: 'ưa', stageId: 'vn_u3_s9', bookPage: 116, artKey: 'pineapple', distractors: ['quả dừa', 'dưa lê', 'quả ổi'] },
        { id: 'p3_w_duale', word: 'dưa lê', syllables: ['dưa', 'lê'], focus: 'ưa', stageId: 'vn_u3_s9', bookPage: 116, artKey: 'melon', distractors: ['quả dừa', 'quả dứa', 'dưa hấu'] },
        { id: 'p3_w_cangua', word: 'cá ngựa', syllables: ['cá', 'ngựa'], focus: 'ưa', stageId: 'vn_u3_s9', bookPage: 116, artKey: 'seahorse', distractors: ['ngựa gỗ', 'cua bể', 'cá voi'] },

        // Chặng 9: Đuôi i (ai, oi, ôi, ơi, ui, ưi — tr. 37–38, 117–119)
        { id: 'p3_w_chuvoi', word: 'chú voi', syllables: ['chú', 'voi'], focus: 'oi', stageId: 'vn_u3_s9', bookPage: 117, artKey: 'elephant', distractors: ['cá voi', 'gà mái', 'củ tỏi'] },
        { id: 'p3_w_cavoi', word: 'cá voi', syllables: ['cá', 'voi'], focus: 'oi', stageId: 'vn_u3_s9', bookPage: 37, artKey: 'whale', distractors: ['chú voi', 'cá ngựa', 'cua bể'] },
        { id: 'p3_w_cutoi', word: 'củ tỏi', syllables: ['củ', 'tỏi'], focus: 'oi', stageId: 'vn_u3_s9', bookPage: 117, artKey: 'garlic', distractors: ['củ cải', 'quả vải', 'quả ổi'] },
        { id: 'p3_w_gamai', word: 'gà mái', syllables: ['gà', 'mái'], focus: 'ai', stageId: 'vn_u3_s9', bookPage: 117, artKey: 'hen', distractors: ['gà gáy', 'quả vải', 'chú voi'] },
        { id: 'p3_w_quavai', word: 'quả vải', syllables: ['quả', 'vải'], focus: 'ai', stageId: 'vn_u3_s9', bookPage: 117, artKey: 'lychee', distractors: ['quả ổi', 'quả dừa', 'củ tỏi'] },
        { id: 'p3_w_quaoi', word: 'quả ổi', syllables: ['quả', 'ổi'], focus: 'ôi', stageId: 'vn_u3_s9', bookPage: 118, artKey: 'guava', distractors: ['quả vải', 'quả dứa', 'cái chổi'] },
        { id: 'p3_w_caichoi', word: 'cái chổi', syllables: ['cái', 'chổi'], focus: 'ôi', stageId: 'vn_u3_s9', bookPage: 118, artKey: 'broom', distractors: ['quả ổi', 'xe nôi', 'cái gối'] },
        { id: 'p3_w_xenoi', word: 'xe nôi', syllables: ['xe', 'nôi'], focus: 'ôi', stageId: 'vn_u3_s9', bookPage: 37, artKey: 'baby_crib', distractors: ['đồ chơi', 'cái chổi', 'phao bơi'] },
        { id: 'p3_w_dochoi', word: 'đồ chơi', syllables: ['đồ', 'chơi'], focus: 'ơi', stageId: 'vn_u3_s9', bookPage: 118, artKey: 'toys', distractors: ['phao bơi', 'xe nôi', 'quả ổi'] },
        { id: 'p3_w_phaoboi', word: 'phao bơi', syllables: ['phao', 'bơi'], focus: 'ơi', stageId: 'vn_u3_s9', bookPage: 118, artKey: 'swim_ring', distractors: ['đồ chơi', 'cái loa', 'tàu thủy'] },
        { id: 'p3_w_condoi', word: 'con dơi', syllables: ['con', 'dơi'], focus: 'ơi', stageId: 'vn_u3_s9', bookPage: 38, artKey: 'bat', distractors: ['gà mái', 'chú voi', 'đồ chơi'] },
        { id: 'p3_w_caitui', word: 'cái túi', syllables: ['cái', 'túi'], focus: 'ui', stageId: 'vn_u3_s9', bookPage: 38, artKey: 'handbag', distractors: ['bó củi', 'gửi quà', 'đồi núi'] },
        { id: 'p3_w_bocui', word: 'bó củi', syllables: ['bó', 'củi'], focus: 'ui', stageId: 'vn_u3_s9', bookPage: 119, artKey: 'firewood', distractors: ['đồi núi', 'cái túi', 'khung cửi'] },
        { id: 'p3_w_doinui', word: 'đồi núi', syllables: ['đồi', 'núi'], focus: 'ui', stageId: 'vn_u3_s9', bookPage: 119, artKey: 'mountain', distractors: ['bó củi', 'cái túi', 'gửi thư'] },
        { id: 'p3_w_guithu', word: 'gửi thư', syllables: ['gửi', 'thư'], focus: 'ưi', stageId: 'vn_u3_s9', bookPage: 119, artKey: 'postbox', distractors: ['gửi quà', 'khung cửi', 'bó củi'] },
        { id: 'p3_w_guiqua', word: 'gửi quà', syllables: ['gửi', 'quà'], focus: 'ưi', stageId: 'vn_u3_s9', bookPage: 119, artKey: 'gift', distractors: ['gửi thư', 'cái túi', 'chia quà'] },
        { id: 'p3_w_khungcui', word: 'khung cửi', syllables: ['khung', 'cửi'], focus: 'ưi', stageId: 'vn_u3_s9', bookPage: 38, artKey: 'loom', distractors: ['bó củi', 'gửi thư', 'cái chổi'] },

        // Chặng 9: Đuôi y (ay, ây, uy — tr. 40, 120)
        { id: 'p3_w_maybay', word: 'máy bay', syllables: ['máy', 'bay'], focus: 'ay', stageId: 'vn_u3_s9', bookPage: 120, artKey: 'airplane', distractors: ['tàu thủy', 'cây lúa', 'gà gáy'] },
        { id: 'p3_w_gagay', word: 'gà gáy', syllables: ['gà', 'gáy'], focus: 'ay', stageId: 'vn_u3_s9', bookPage: 120, artKey: 'chicken', distractors: ['gà mái', 'máy bay', 'đôi giầy'] },
        { id: 'p3_w_caylua', word: 'cây lúa', syllables: ['cây', 'lúa'], focus: 'ây', stageId: 'vn_u3_s9', bookPage: 120, artKey: 'rice_plant', distractors: ['máy bay', 'lá mía', 'thợ xây'] },
        { id: 'p3_w_doigiay', word: 'đôi giầy', syllables: ['đôi', 'giầy'], focus: 'ây', stageId: 'vn_u3_s9', bookPage: 120, artKey: 'shoe', distractors: ['gà gáy', 'cây lúa', 'váy mới'] },
        { id: 'p3_w_thoxay', word: 'thợ xây', syllables: ['thợ', 'xây'], focus: 'ây', stageId: 'vn_u3_s9', bookPage: 40, artKey: 'builder', distractors: ['cây lúa', 'đôi giầy', 'máy bay'] },
        { id: 'p3_w_tauthuy', word: 'tàu thủy', syllables: ['tàu', 'thủy'], focus: 'uy', stageId: 'vn_u3_s9', bookPage: 40, artKey: 'ship_water', distractors: ['máy bay', 'phao bơi', 'cua bể'] },

        // Chặng 10: Đuôi o (ao, eo — tr. 42, 121)
        { id: 'p3_w_caikeo', word: 'cái kẹo', syllables: ['cái', 'kẹo'], focus: 'eo', stageId: 'vn_u3_s10', bookPage: 121, artKey: 'candy', distractors: ['cái kéo', 'quả táo', 'chú mèo'] },
        { id: 'p3_w_caikeoc', word: 'cái kéo', syllables: ['cái', 'kéo'], focus: 'eo', stageId: 'vn_u3_s10', bookPage: 121, artKey: 'scissors', distractors: ['cái kẹo', 'cái rìu', 'cái phễu'] },
        { id: 'p3_w_chumeo', word: 'chú mèo', syllables: ['chú', 'mèo'], focus: 'eo', stageId: 'vn_u3_s10', bookPage: 121, artKey: 'cat', distractors: ['con trâu', 'con cừu', 'ngôi sao'] },
        { id: 'p3_w_ngoisao', word: 'ngôi sao', syllables: ['ngôi', 'sao'], focus: 'ao', stageId: 'vn_u3_s10', bookPage: 121, artKey: 'star', distractors: ['quả táo', 'chú mèo', 'cái kẹo'] },
        { id: 'p3_w_quatao', word: 'quả táo', syllables: ['quả', 'táo'], focus: 'ao', stageId: 'vn_u3_s10', bookPage: 121, artKey: 'apple', distractors: ['trái đào', 'ngôi sao', 'dưa hấu'] },
        { id: 'p3_w_traidao', word: 'trái đào', syllables: ['trái', 'đào'], focus: 'ao', stageId: 'vn_u3_s10', bookPage: 121, artKey: 'peach', distractors: ['quả táo', 'dâu tây', 'quả lựu'] },
        { id: 'p3_w_tobao', word: 'tờ báo', syllables: ['tờ', 'báo'], focus: 'ao', stageId: 'vn_u3_s10', bookPage: 121, artKey: 'newspaper', distractors: ['quả táo', 'ngôi sao', 'cô giáo'] },

        // Chặng 10: Đuôi u (au, âu, êu, iu, ưu — tr. 44–45, 122–123)
        { id: 'p3_w_caycau', word: 'cây cau', syllables: ['cây', 'cau'], focus: 'au', stageId: 'vn_u3_s10', bookPage: 122, artKey: 'areca_palm', distractors: ['cây cầu', 'cây nêu', 'rau cải'] },
        { id: 'p3_w_raucai', word: 'rau cải', syllables: ['rau', 'cải'], focus: 'au', stageId: 'vn_u3_s10', bookPage: 122, artKey: 'bok_choy', distractors: ['cây cau', 'dưa hấu', 'dâu tây'] },
        { id: 'p3_w_duahau', word: 'dưa hấu', syllables: ['dưa', 'hấu'], focus: 'âu', stageId: 'vn_u3_s10', bookPage: 122, artKey: 'watermelon', distractors: ['dâu tây', 'quả táo', 'rau cải'] },
        { id: 'p3_w_dautay', word: 'dâu tây', syllables: ['dâu', 'tây'], focus: 'âu', stageId: 'vn_u3_s10', bookPage: 122, artKey: 'strawberry', distractors: ['dưa hấu', 'quả táo', 'cây cau'] },
        { id: 'p3_w_contrau', word: 'con trâu', syllables: ['con', 'trâu'], focus: 'âu', stageId: 'vn_u3_s10', bookPage: 44, artKey: 'buffalo', distractors: ['con cừu', 'chú mèo', 'cây cau'] },
        { id: 'p3_w_tupleu', word: 'túp lều', syllables: ['túp', 'lều'], focus: 'êu', stageId: 'vn_u3_s10', bookPage: 44, artKey: 'tent', distractors: ['cây nêu', 'cái phễu', 'cái rìu'] },
        { id: 'p3_w_cairiu', word: 'cái rìu', syllables: ['cái', 'rìu'], focus: 'iu', stageId: 'vn_u3_s10', bookPage: 123, artKey: 'axe', distractors: ['cái kéo', 'cái phễu', 'túp lều'] },
        { id: 'p3_w_triuqua', word: 'trĩu quả', syllables: ['trĩu', 'quả'], focus: 'iu', stageId: 'vn_u3_s10', bookPage: 123, artKey: 'fruit_tree', distractors: ['quả táo', 'cây nêu', 'quả lựu'] },
        { id: 'p3_w_caynêu', word: 'cây nêu', syllables: ['cây', 'nêu'], focus: 'êu', stageId: 'vn_u3_s10', bookPage: 123, artKey: 'tet_pole', distractors: ['cây cau', 'túp lều', 'trĩu quả'] },
        { id: 'p3_w_caipheu', word: 'cái phễu', syllables: ['cái', 'phễu'], focus: 'êu', stageId: 'vn_u3_s10', bookPage: 123, artKey: 'funnel', distractors: ['cái rìu', 'cái kẹo', 'cái kéo'] },
        { id: 'p3_w_concuu', word: 'con cừu', syllables: ['con', 'cừu'], focus: 'ưu', stageId: 'vn_u3_s10', bookPage: 45, artKey: 'sheep', distractors: ['con trâu', 'chú mèo', 'quả lựu'] },
        { id: 'p3_w_qualuu', word: 'quả lựu', syllables: ['quả', 'lựu'], focus: 'ưu', stageId: 'vn_u3_s10', bookPage: 45, artKey: 'pomegranate', distractors: ['quả táo', 'dưa hấu', 'con cừu'] }
    ];

    // Toàn bộ 34 câu luyện đọc & điền từ Phần II (tr. 115–123)
    const SENTENCES_P3 = [
        // Chặng 9: Đuôi a, i, y (tr. 115–120)
        {
            id: 'p3_s_viahe', text: 'Mẹ và bé đi bộ ở vỉa hè.',
            words: ['Mẹ', 'và', 'bé', 'đi', 'bộ', 'ở', 'vỉa', 'hè.'],
            blankIdx: 6, blankAnswer: 'vỉa', blankDistractors: ['bìa', 'đĩa'],
            stageId: 'vn_u3_s9', bookPage: 115, artKey: 'walking_kid'
        },
        {
            id: 'p3_s_vobiado', text: 'Bé có vở bìa đỏ.',
            words: ['Bé', 'có', 'vở', 'bìa', 'đỏ.'],
            blankIdx: 3, blankAnswer: 'bìa', blankDistractors: ['mía', 'đĩa'],
            stageId: 'vn_u3_s9', bookPage: 115, artKey: 'notebook_cover'
        },
        {
            id: 'p3_s_latiato', text: 'Bà có lá tía tô.',
            words: ['Bà', 'có', 'lá', 'tía', 'tô.'],
            blankIdx: 3, blankAnswer: 'tía', blankDistractors: ['mía', 'vỉa'],
            stageId: 'vn_u3_s9', bookPage: 115, artKey: 'herb_ngo'
        },
        {
            id: 'p3_s_niadodo', text: 'Mẹ có nia đỗ đỏ.',
            words: ['Mẹ', 'có', 'nia', 'đỗ', 'đỏ.'],
            blankIdx: 2, blankAnswer: 'nia', blankDistractors: ['đĩa', 'bìa'],
            stageId: 'vn_u3_s9', bookPage: 115, artKey: 'pod_bean'
        },
        {
            id: 'p3_s_lechua', text: 'Bố và mẹ đi lễ chùa.',
            words: ['Bố', 'và', 'mẹ', 'đi', 'lễ', 'chùa.'],
            blankIdx: 5, blankAnswer: 'chùa.', blankDistractors: ['cua.', 'rùa.'],
            stageId: 'vn_u3_s9', bookPage: 116, artKey: 'house'
        },
        {
            id: 'p3_s_nodua', text: 'Bé và chị nô đùa.',
            words: ['Bé', 'và', 'chị', 'nô', 'đùa.'],
            blankIdx: 4, blankAnswer: 'đùa.', blankDistractors: ['dừa.', 'lúa.'],
            stageId: 'vn_u3_s9', bookPage: 116, artKey: 'toys'
        },
        {
            id: 'p3_s_phinguago', text: 'Bé phi ngựa gỗ.',
            words: ['Bé', 'phi', 'ngựa', 'gỗ.'],
            blankIdx: 2, blankAnswer: 'ngựa', blankDistractors: ['cua', 'rùa'],
            stageId: 'vn_u3_s9', bookPage: 116, artKey: 'wood_horse'
        },
        {
            id: 'p3_s_ngutrua', text: 'Mẹ ru bé ngủ trưa.',
            words: ['Mẹ', 'ru', 'bé', 'ngủ', 'trưa.'],
            blankIdx: 4, blankAnswer: 'trưa.', blankDistractors: ['mưa.', 'dừa.'],
            stageId: 'vn_u3_s9', bookPage: 116, artKey: 'sleep'
        },
        {
            id: 'p3_s_chuvovoidai', text: 'Chú voi có cái vòi dài.',
            words: ['Chú', 'voi', 'có', 'cái', 'vòi', 'dài.'],
            blankIdx: 4, blankAnswer: 'vòi', blankDistractors: ['còi', 'tỏi'],
            stageId: 'vn_u3_s9', bookPage: 117, artKey: 'elephant'
        },
        {
            id: 'p3_s_dihoigia', text: 'Đi hỏi già, về nhà hỏi trẻ.',
            words: ['Đi', 'hỏi', 'già,', 'về', 'nhà', 'hỏi', 'trẻ.'],
            blankIdx: 1, blankAnswer: 'hỏi', blankDistractors: ['gọi', 'gói'],
            stageId: 'vn_u3_s9', bookPage: 117, artKey: 'elder'
        },
        {
            id: 'p3_s_traihe', text: 'Thứ tư, bé và chị Mai đi dự trại hè ở thủ đô.',
            words: ['Thứ', 'tư,', 'bé', 'và', 'chị', 'Mai', 'đi', 'dự', 'trại', 'hè', 'ở', 'thủ', 'đô.'],
            blankIdx: 8, blankAnswer: 'trại', blankDistractors: ['bài', 'cải'],
            stageId: 'vn_u3_s9', bookPage: 117, artKey: 'beach'
        },
        {
            id: 'p3_s_nhagatia', text: 'Nhà gà tía ở kề nhà gà mái.',
            words: ['Nhà', 'gà', 'tía', 'ở', 'kề', 'nhà', 'gà', 'mái.'],
            blankIdx: 7, blankAnswer: 'mái.', blankDistractors: ['bài.', 'vải.'],
            stageId: 'vn_u3_s9', bookPage: 117, artKey: 'hen'
        },
        {
            id: 'p3_s_muaxoixa', text: 'Trời mưa xối xả.',
            words: ['Trời', 'mưa', 'xối', 'xả.'],
            blankIdx: 2, blankAnswer: 'xối', blankDistractors: ['xôi', 'gối'],
            stageId: 'vn_u3_s9', bookPage: 118, artKey: 'rain'
        },
        {
            id: 'p3_s_thoixoi', text: 'Mẹ đi chợ mua lúa mới về thổi xôi.',
            words: ['Mẹ', 'đi', 'chợ', 'mua', 'lúa', 'mới', 'về', 'thổi', 'xôi.'],
            blankIdx: 8, blankAnswer: 'xôi.', blankDistractors: ['nồi.', 'ổi.'],
            stageId: 'vn_u3_s9', bookPage: 118, artKey: 'sticky_rice'
        },
        {
            id: 'p3_s_hoicho', text: 'Bố cho bé và chị Nga đi hội chợ.',
            words: ['Bố', 'cho', 'bé', 'và', 'chị', 'Nga', 'đi', 'hội', 'chợ.'],
            blankIdx: 7, blankAnswer: 'hội', blankDistractors: ['nội', 'đội'],
            stageId: 'vn_u3_s9', bookPage: 118, artKey: 'market'
        },
        {
            id: 'p3_s_banoimuadochoi', text: 'Bà nội mua đồ chơi cho bé và chị Nga.',
            words: ['Bà', 'nội', 'mua', 'đồ', 'chơi', 'cho', 'bé', 'và', 'chị', 'Nga.'],
            blankIdx: 4, blankAnswer: 'chơi', blankDistractors: ['bơi', 'mới'],
            stageId: 'vn_u3_s9', bookPage: 118, artKey: 'toys'
        },
        {
            id: 'p3_s_guithubodoi', text: 'Bé gửi thư cho chú bộ đội.',
            words: ['Bé', 'gửi', 'thư', 'cho', 'chú', 'bộ', 'đội.'],
            blankIdx: 1, blankAnswer: 'gửi', blankDistractors: ['cửi', 'ngửi'],
            stageId: 'vn_u3_s9', bookPage: 119, artKey: 'postbox'
        },
        {
            id: 'p3_s_thuagui', text: 'Bé thưa gửi lễ độ.',
            words: ['Bé', 'thưa', 'gửi', 'lễ', 'độ.'],
            blankIdx: 2, blankAnswer: 'gửi', blankDistractors: ['túi', 'núi'],
            stageId: 'vn_u3_s9', bookPage: 119, artKey: 'grandma_baby'
        },
        {
            id: 'p3_s_quenoico', text: 'Quê nội bé có đồi núi, có cả hồ cá.',
            words: ['Quê', 'nội', 'bé', 'có', 'đồi', 'núi,', 'có', 'cả', 'hồ', 'cá.'],
            blankIdx: 5, blankAnswer: 'núi,', blankDistractors: ['túi,', 'củi,'],
            stageId: 'vn_u3_s9', bookPage: 119, artKey: 'mountain'
        },
        {
            id: 'p3_s_canhavui', text: 'Cả nhà vui khi bố đi xa về.',
            words: ['Cả', 'nhà', 'vui', 'khi', 'bố', 'đi', 'xa', 'về.'],
            blankIdx: 2, blankAnswer: 'vui', blankDistractors: ['túi', 'củi'],
            stageId: 'vn_u3_s9', bookPage: 119, artKey: 'family'
        },
        {
            id: 'p3_s_vaymoi', text: 'Mẹ mua váy mới cho bé.',
            words: ['Mẹ', 'mua', 'váy', 'mới', 'cho', 'bé.'],
            blankIdx: 2, blankAnswer: 'váy', blankDistractors: ['máy', 'gáy'],
            stageId: 'vn_u3_s9', bookPage: 120, artKey: 'dress'
        },
        {
            id: 'p3_s_nhayday', text: 'Bé và chị chơi nhảy dây.',
            words: ['Bé', 'và', 'chị', 'chơi', 'nhảy', 'dây.'],
            blankIdx: 5, blankAnswer: 'dây.', blankDistractors: ['cây.', 'mây.'],
            stageId: 'vn_u3_s9', bookPage: 120, artKey: 'running'
        },
        {
            id: 'p3_s_mahayhay', text: 'Bé vừa ngủ dậy, má đỏ hây hây.',
            words: ['Bé', 'vừa', 'ngủ', 'dậy,', 'má', 'đỏ', 'hây', 'hây.'],
            blankIdx: 3, blankAnswer: 'dậy,', blankDistractors: ['cây,', 'mây,'],
            stageId: 'vn_u3_s9', bookPage: 120, artKey: 'baby_bi'
        },
        {
            id: 'p3_s_dimaybay', text: 'Ngày mai, bố cho bé đi máy bay.',
            words: ['Ngày', 'mai,', 'bố', 'cho', 'bé', 'đi', 'máy', 'bay.'],
            blankIdx: 7, blankAnswer: 'bay.', blankDistractors: ['cày.', 'chạy.'],
            stageId: 'vn_u3_s9', bookPage: 120, artKey: 'airplane'
        },

        // Chặng 10: Đuôi o, u (tr. 121–123)
        {
            id: 'p3_s_keobeteo', text: 'Chị Nga cho bé cái kẹo bé tẹo teo.',
            words: ['Chị', 'Nga', 'cho', 'bé', 'cái', 'kẹo', 'bé', 'tẹo', 'teo.'],
            blankIdx: 5, blankAnswer: 'kẹo', blankDistractors: ['kéo', 'mèo'],
            stageId: 'vn_u3_s10', bookPage: 121, artKey: 'candy'
        },
        {
            id: 'p3_s_mutaibeo', text: 'Chú bộ đội có mũ tai bèo.',
            words: ['Chú', 'bộ', 'đội', 'có', 'mũ', 'tai', 'bèo.'],
            blankIdx: 6, blankAnswer: 'bèo.', blankDistractors: ['mèo.', 'kẹo.'],
            stageId: 'vn_u3_s10', bookPage: 121, artKey: 'soldier'
        },
        {
            id: 'p3_s_caytaodo', text: 'Nhà bà nội có cây táo đỏ.',
            words: ['Nhà', 'bà', 'nội', 'có', 'cây', 'táo', 'đỏ.'],
            blankIdx: 5, blankAnswer: 'táo', blankDistractors: ['sao', 'báo'],
            stageId: 'vn_u3_s10', bookPage: 121, artKey: 'apple'
        },
        {
            id: 'p3_s_ngoisao', text: 'Lá cờ đỏ có ngôi sao.',
            words: ['Lá', 'cờ', 'đỏ', 'có', 'ngôi', 'sao.'],
            blankIdx: 5, blankAnswer: 'sao.', blankDistractors: ['táo.', 'phao.'],
            stageId: 'vn_u3_s10', bookPage: 121, artKey: 'flag_vn'
        },
        {
            id: 'p3_s_launha', text: 'Bé và chị lau nhà.',
            words: ['Bé', 'và', 'chị', 'lau', 'nhà.'],
            blankIdx: 3, blankAnswer: 'lau', blankDistractors: ['rau', 'cau'],
            stageId: 'vn_u3_s10', bookPage: 122, artKey: 'house'
        },
        {
            id: 'p3_s_raucaixao', text: 'Mẹ đi chợ mua rau cải về xào.',
            words: ['Mẹ', 'đi', 'chợ', 'mua', 'rau', 'cải', 'về', 'xào.'],
            blankIdx: 4, blankAnswer: 'rau', blankDistractors: ['cau', 'râu'],
            stageId: 'vn_u3_s10', bookPage: 122, artKey: 'bok_choy'
        },
        {
            id: 'p3_s_caycaumoi', text: 'Bố lái xe qua cây cầu mới xây.',
            words: ['Bố', 'lái', 'xe', 'qua', 'cây', 'cầu', 'mới', 'xây.'],
            blankIdx: 5, blankAnswer: 'cầu', blankDistractors: ['cau', 'bầu'],
            stageId: 'vn_u3_s10', bookPage: 122, artKey: 'bridge'
        },
        {
            id: 'p3_s_khauao', text: 'Bà nội ngồi khâu áo sau cửa sổ.',
            words: ['Bà', 'nội', 'ngồi', 'khâu', 'áo', 'sau', 'cửa', 'sổ.'],
            blankIdx: 3, blankAnswer: 'khâu', blankDistractors: ['lau', 'cau'],
            stageId: 'vn_u3_s10', bookPage: 122, artKey: 'spinning_wheel'
        },
        {
            id: 'p3_s_meotreocaycau', text: 'Chú mèo mà trèo cây cau.',
            words: ['Chú', 'mèo', 'mà', 'trèo', 'cây', 'cau.'],
            blankIdx: 5, blankAnswer: 'cau.', blankDistractors: ['cầu.', 'rau.'],
            stageId: 'vn_u3_s10', bookPage: 122, artKey: 'areca_palm'
        },
        {
            id: 'p3_s_diubedinhatre', text: 'Mẹ địu bé đi nhà trẻ.',
            words: ['Mẹ', 'địu', 'bé', 'đi', 'nhà', 'trẻ.'],
            blankIdx: 1, blankAnswer: 'địu', blankDistractors: ['rìu', 'lều'],
            stageId: 'vn_u3_s10', bookPage: 123, artKey: 'grandma_baby'
        },
        {
            id: 'p3_s_doigiaynhoxiu', text: 'Đôi giầy của bé nhỏ xíu.',
            words: ['Đôi', 'giầy', 'của', 'bé', 'nhỏ', 'xíu.'],
            blankIdx: 5, blankAnswer: 'xíu.', blankDistractors: ['rìu.', 'lều.'],
            stageId: 'vn_u3_s10', bookPage: 123, artKey: 'shoe'
        },
        {
            id: 'p3_s_leuvai', text: 'Mẹ mua cho bé lều vải.',
            words: ['Mẹ', 'mua', 'cho', 'bé', 'lều', 'vải.'],
            blankIdx: 4, blankAnswer: 'lều', blankDistractors: ['nêu', 'phễu'],
            stageId: 'vn_u3_s10', bookPage: 123, artKey: 'tent'
        }
    ];

    // Toàn văn 5 đoạn văn & 4 truyện ngắn nguyên bản sách (tr. 115–123) + Câu hỏi Đọc Hiểu 3 hình chọn
    const STORIES_P3 = [
        {
            id: 'p3_story_1_chiaqua',
            storyTitle: 'Đoạn văn 1: Chia quà (vần ia)',
            isNamedStory: false,
            focusRimes: ['ia'],
            bookPage: 115,
            stageId: 'vn_u3_stories',
            artKey: 'porcelain_plate',
            text: 'Mẹ đi chợ về, mẹ có quà chia cho bé và chị Nga. Mẹ để ở đĩa sứ đủ thứ quả: quả na, quả mơ, quả khế, quả thị. Bé chia cho chị Nga quả to.',
            sentences: [
                'Mẹ đi chợ về, mẹ có quà chia cho bé và chị Nga.',
                'Mẹ để ở đĩa sứ đủ thứ quả: quả na, quả mơ, quả khế, quả thị.',
                'Bé chia cho chị Nga quả to.'
            ],
            comprehension: {
                question: 'Bé chia cho chị Nga quả như thế nào?',
                options: [
                    { label: 'Quả to', artKey: 'starfruit', isCorrect: true },
                    { label: 'Quả nhỏ', artKey: 'lychee', isCorrect: false },
                    { label: 'Không chia', artKey: 'porcelain_plate', isCorrect: false }
                ]
            }
        },
        {
            id: 'p3_story_2_medichove',
            storyTitle: 'Đoạn văn 2: Mẹ đi chợ về (vần ua – ưa)',
            isNamedStory: false,
            focusRimes: ['ua', 'ưa'],
            bookPage: 116,
            stageId: 'vn_u3_stories',
            artKey: 'coconut',
            text: 'Mẹ đi chợ về, mẹ mua đồ cho cả nhà, mẹ mua cho bé quả dừa to, mẹ mua cho chị Nga mía đá, mẹ mua cho bố quả dưa lê, bố bổ dưa lê chia cho cả nhà.',
            sentences: [
                'Mẹ đi chợ về, mẹ mua đồ cho cả nhà.',
                'Mẹ mua cho bé quả dừa to, mẹ mua cho chị Nga mía đá.',
                'Mẹ mua cho bố quả dưa lê, bố bổ dưa lê chia cho cả nhà.'
            ],
            comprehension: {
                question: 'Mẹ mua cho bé quả gì?',
                options: [
                    { label: 'Quả dừa to', artKey: 'coconut', isCorrect: true },
                    { label: 'Quả dưa lê', artKey: 'melon', isCorrect: false },
                    { label: 'Mía đá', artKey: 'sugarcane', isCorrect: false }
                ]
            }
        },
        {
            id: 'p3_story_3_vequesapa',
            storyTitle: 'Đoạn văn 3: Về quê Sa Pa (vần oi – ai)',
            isNamedStory: false,
            focusRimes: ['oi', 'ai'],
            bookPage: 117,
            stageId: 'vn_u3_stories',
            artKey: 'sapa_mountain',
            text: 'Nghỉ hè, bố lái xe đưa cả nhà về quê, quê bé ở Sa Pa. Về quê, bé và chị Nga mải mê nô đùa ở bãi cỏ, mãi mà chưa về, mẹ gọi cả hai bé về nhà ngủ trưa, bé và chị mãi chưa ngủ, lại nô đùa, bé và chị bị mẹ la.',
            sentences: [
                'Nghỉ hè, bố lái xe đưa cả nhà về quê, quê bé ở Sa Pa.',
                'Về quê, bé và chị Nga mải mê nô đùa ở bãi cỏ, mãi mà chưa về.',
                'Mẹ gọi cả hai bé về nhà ngủ trưa, bé và chị mãi chưa ngủ, lại nô đùa, bé và chị bị mẹ la.'
            ],
            comprehension: {
                question: 'Quê bé ở đâu?',
                options: [
                    { label: 'Sa Pa', artKey: 'sapa_mountain', isCorrect: true },
                    { label: 'Thủ đô', artKey: 'city', isCorrect: false },
                    { label: 'Bờ Hồ', artKey: 'lake', isCorrect: false }
                ]
            }
        },
        {
            id: 'p3_story_4_dithudo',
            storyTitle: 'Đoạn văn 4: Đi thủ đô chơi (vần ôi – ơi)',
            isNamedStory: false,
            focusRimes: ['ôi', 'ơi'],
            bookPage: 118,
            stageId: 'vn_u3_stories',
            artKey: 'soldier',
            text: 'Thứ tư, bố cho bé và chị Nga ra thủ đô chơi. Mỗi khi ra thủ đô chơi, bố lại nhớ về thời xa xưa, khi bố là bộ đội. Ở thủ đô có Bờ Hồ, có sở thú, có đủ thứ đồ chơi, bé và chị Nga chơi mãi tới tối mới về nhà.',
            sentences: [
                'Thứ tư, bố cho bé và chị Nga ra thủ đô chơi.',
                'Mỗi khi ra thủ đô chơi, bố lại nhớ về thời xa xưa, khi bố là bộ đội.',
                'Ở thủ đô có Bờ Hồ, có sở thú, có đủ thứ đồ chơi, bé và chị Nga chơi mãi tới tối mới về nhà.'
            ],
            comprehension: {
                question: 'Ngày xưa bố làm nghề gì?',
                options: [
                    { label: 'Bộ đội', artKey: 'soldier', isCorrect: true },
                    { label: 'Thợ xây', artKey: 'builder', isCorrect: false },
                    { label: 'Nha sĩ', artKey: 'dentist', isCorrect: false }
                ]
            }
        },
        {
            id: 'p3_story_5_diaxoi',
            storyTitle: 'Đoạn văn 5: Đĩa xôi của bà (vần ui – ưi)',
            isNamedStory: false,
            focusRimes: ['ui', 'ưi'],
            bookPage: 119,
            stageId: 'vn_u3_stories',
            artKey: 'sticky_rice',
            text: 'Ở quê, bé đi chơi vui, mãi trời tối mới về nhà, ở nhà chỉ có bà nội, bà thổi xôi cho bé, bà hỏi bé: bé đói rồi à? Bé trả lời bà: Bà ơi, bé đói rồi ạ! Bà cho bé đĩa xôi đi bà.',
            sentences: [
                'Ở quê, bé đi chơi vui, mãi trời tối mới về nhà.',
                'Ở nhà chỉ có bà nội, bà thổi xôi cho bé, bà hỏi bé: bé đói rồi à?',
                'Bé trả lời bà: Bà ơi, bé đói rồi ạ! Bà cho bé đĩa xôi đi bà.'
            ],
            comprehension: {
                question: 'Ở quê, bà nội nấu món gì cho bé?',
                options: [
                    { label: 'Đĩa xôi', artKey: 'sticky_rice', isCorrect: true },
                    { label: 'Phở bò', artKey: 'pho_bowl', isCorrect: false },
                    { label: 'Rau xào', artKey: 'stir_fry', isCorrect: false }
                ]
            }
        },
        {
            id: 'p3_story_6_gagay',
            storyTitle: 'Truyện 1: Gà gáy (tr. 120)',
            isNamedStory: true,
            focusRimes: ['ay', 'ây'],
            bookPage: 120,
            stageId: 'vn_u3_stories',
            artKey: 'chicken',
            text: 'Gà vừa mới gáy, mẹ đã dậy để thổi xôi rồi đi chợ, bố dậy để đi cày. Bé và chị vừa ngủ dậy, bố và mẹ đã về. Bé vui quá, bé chạy lại và gọi mẹ: Mẹ! Mẹ ơi! Mẹ lấy xôi cho bé, bé đói rồi ạ!',
            sentences: [
                'Gà vừa mới gáy, mẹ đã dậy để thổi xôi rồi đi chợ, bố dậy để đi cày.',
                'Bé và chị vừa ngủ dậy, bố và mẹ đã về.',
                'Bé vui quá, bé chạy lại và gọi mẹ: Mẹ! Mẹ ơi! Mẹ lấy xôi cho bé, bé đói rồi ạ!'
            ],
            comprehension: {
                question: 'Gà vừa mới gáy, bố dậy để làm gì?',
                options: [
                    { label: 'Đi cày', artKey: 'tractor', isCorrect: true },
                    { label: 'Đi máy bay', artKey: 'airplane', isCorrect: false },
                    { label: 'Ngủ tiếp', artKey: 'sleep', isCorrect: false }
                ]
            }
        },
        {
            id: 'p3_story_7_meodayho',
            storyTitle: 'Truyện 2: Mèo dạy Hổ (tr. 121)',
            isNamedStory: true,
            focusRimes: ['eo', 'ao'],
            bookPage: 121,
            stageId: 'vn_u3_stories',
            artKey: 'cat',
            text: 'Ngày xưa, Hổ nhờ Mèo dạy võ. Mèo thấy Hổ dữ, Mèo chỉ dạy cho Hổ vài thế võ nhỏ để tự vệ. Hổ nghĩ là tài đã cao. Trời tối, Hổ chờ mèo đi qua, nó nhảy ra vồ lấy Mèo. Mèo leo trèo giỏi, leo vèo lên cái cây cao. Rồi Mèo bảo Hổ: "Meo mẻo mèo meo, ta có võ trèo, ta chưa dạy Hổ".',
            sentences: [
                'Ngày xưa, Hổ nhờ Mèo dạy võ.',
                'Mèo thấy Hổ dữ, Mèo chỉ dạy cho Hổ vài thế võ nhỏ để tự vệ. Hổ nghĩ là tài đã cao.',
                'Trời tối, Hổ chờ mèo đi qua, nó nhảy ra vồ lấy Mèo.',
                'Mèo leo trèo giỏi, leo vèo lên cái cây cao.',
                'Rồi Mèo bảo Hổ: "Meo mẻo mèo meo, ta có võ trèo, ta chưa dạy Hổ".'
            ],
            comprehension: {
                question: 'Mèo đã trốn Hổ bằng cách nào?',
                options: [
                    { label: 'Leo lên cây cao', artKey: 'tree', isCorrect: true },
                    { label: 'Bơi qua hồ', artKey: 'lake', isCorrect: false },
                    { label: 'Chui vào lều', artKey: 'tent', isCorrect: false }
                ]
            }
        },
        {
            id: 'p3_story_8_xaorau',
            storyTitle: 'Truyện 3: Xào rau (tr. 122)',
            isNamedStory: true,
            focusRimes: ['au', 'âu'],
            bookPage: 122,
            stageId: 'vn_u3_stories',
            artKey: 'stir_fry',
            text: 'Mẹ dạy bé xào rau. Để xào rau, bé nhớ: rửa rau, sau đó cho dầu mỡ vào chảo, rồi cho rau vào xào, rồi đảo rau, cho gia vị vào, đổ ra đĩa. Thế là bé đã có đĩa rau xào.',
            sentences: [
                'Mẹ dạy bé xào rau.',
                'Để xào rau, bé nhớ: rửa rau, sau đó cho dầu mỡ vào chảo.',
                'Rồi cho rau vào xào, rồi đảo rau, cho gia vị vào, đổ ra đĩa.',
                'Thế là bé đã có đĩa rau xào.'
            ],
            comprehension: {
                question: 'Bước đầu tiên để xào rau là gì?',
                options: [
                    { label: 'Rửa rau', artKey: 'wash_veggies', isCorrect: true },
                    { label: 'Đổ ra đĩa', artKey: 'porcelain_plate', isCorrect: false },
                    { label: 'Cho gia vị', artKey: 'pot', isCorrect: false }
                ]
            }
        },
        {
            id: 'p3_story_9_chaythi',
            storyTitle: 'Truyện 4: Chạy thi (tr. 123)',
            isNamedStory: true,
            focusRimes: ['iu', 'êu'],
            bookPage: 123,
            stageId: 'vn_u3_stories',
            artKey: 'running',
            text: 'Bé và chị Nga thi chạy, bé thì nhỏ xíu, chị Nga thì to cao. Thấy bé chạy mãi ở sau, chị Nga tự cao: Rùa mà đòi chạy thi với Thỏ à? Thế rồi chị Nga mải mê vui chơi, rồi lại chui vào lều ngủ. Bé thì chịu khó chạy mãi, chạy mãi và đã về tới nơi. Thế là mải chơi, tự cao tự đại, chị Nga đã thua bé.',
            sentences: [
                'Bé và chị Nga thi chạy, bé thì nhỏ xíu, chị Nga thì to cao.',
                'Thấy bé chạy mãi ở sau, chị Nga tự cao: Rùa mà đòi chạy thi với Thỏ à?',
                'Thế rồi chị Nga mải mê vui chơi, rồi lại chui vào lều ngủ.',
                'Bé thì chịu khó chạy mãi, chạy mãi và đã về tới nơi.',
                'Thế là mải chơi, tự cao tự đại, chị Nga đã thua bé.'
            ],
            comprehension: {
                question: 'Vì sao bé thắng chị Nga trong cuộc thi chạy?',
                options: [
                    { label: 'Bé chịu khó chạy mãi', artKey: 'running', isCorrect: true },
                    { label: 'Bé cao hơn chị', artKey: 'family', isCorrect: false },
                    { label: 'Bé đi xe đạp', artKey: 'bike', isCorrect: false }
                ]
            }
        }
    ];

    VnDataRegistry.registerPart('p3', {
        vowels: [],
        consonants: [],
        rimes: RIMES_P3,
        words: WORDS_P3,
        spellingRules: [],
        sentences: SENTENCES_P3,
        stories: STORIES_P3,
        assessments: {}
    });
})();
