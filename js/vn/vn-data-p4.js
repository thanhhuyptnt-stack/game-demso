/* =========================================================================
 * DỮ LIỆU TIẾNG VIỆT PHẦN 4 — HỌC PHẦN 3B (CHẶNG 11 → 13 + CỔNG KIỂM TRA 3)
 * Nguồn: Tập Đánh Vần Tiếng Việt (Thanh Hương, NXB Hà Nội 2026)
 * Phạm vi: tr. 46–73 (62 Vần đóng 2 chữ cái: âm cuối vang n, m, nh, ng [6 thanh]
 *          & âm cuối tắc c, t, p, ch [CHỈ 2 DẤU Sắc & Nặng]; nhóm ch đúng sách là ach, êch, ich)
 * ========================================================================= */
(function () {
    if (typeof VnDataRegistry === 'undefined') return;

    const SIX_TONES = ['ngang', 'sac', 'huyen', 'hoi', 'nga', 'nang'];
    const TWO_TONES = ['sac', 'nang'];

    function buildToneForms(rime, allowedTones) {
        const forms = {};
        allowedTones.forEach(t => {
            forms[t] = (typeof VnSpeech !== 'undefined' && typeof VnSpeech.applyToneToSyllable === 'function')
                ? VnSpeech.applyToneToSyllable(rime, t)
                : rime;
        });
        return forms;
    }

    function makeRime(rime, nucleus, coda, bookPage, stageId, allowedTones, keyword, words, ruleNote = null) {
        const mappedWords = words.map(w => {
            const tone = w.tone || (typeof VnSpeech !== 'undefined' ? VnSpeech.detectTone(w.text) : 'ngang');
            const rimeTone = w.rimeTone || (typeof VnSpeech !== 'undefined' ? VnSpeech.applyToneToSyllable(rime, tone) : rime);
            return {
                text: w.text,
                onset: w.onset !== undefined ? w.onset : '',
                rimeTone,
                tone,
                artKey: w.artKey || null
            };
        });
        return {
            id: rime,
            rime,
            nucleus,
            coda,
            groupCoda: coda,
            bookPage,
            readPage: bookPage,
            stageId,
            allowedTones: [...allowedTones],
            toneForms: buildToneForms(rime, allowedTones),
            ruleNote: ruleNote || (allowedTones.length === 2
                ? `Luật 2 dấu vần tắc (đuôi ${coda}): Vần "${rime}" CHỈ đi cùng dấu Sắc và dấu Nặng!`
                : null),
            keyword,
            words: mappedWords
        };
    }

    // 62 Vần đóng 2 chữ cái chia theo 8 âm cuối: n (10), m (10), c (8), t (11), p (10), ch (3), nh (3), ng (7)
    const RIMES_P4 = [
        /* ==================== CHẶNG 11: 20 VẦN ĐÓNG VANG ĐUÔI n, m (tr. 46–55 — 6 THANH) ==================== */
        // A. Đuôi n (10 vần)
        makeRime('an', 'a', 'n', 47, 'vn_u3_s11', SIX_TONES,
            { word: 'cái bàn', targetSyllable: 'bàn', artKey: 'wood_table' },
            [
                { text: 'lan', onset: 'l', artKey: 'flower' },
                { text: 'bán', onset: 'b', artKey: 'market' },
                { text: 'bàn', onset: 'b', artKey: 'wood_table' },
                { text: 'bản', onset: 'b', artKey: 'book' },
                { text: 'nhẵn', onset: 'nh' },
                { text: 'bạn', onset: 'b', artKey: 'family' }
            ]
        ),
        makeRime('ăn', 'ă', 'n', 47, 'vn_u3_s11', SIX_TONES,
            { word: 'con rắn', targetSyllable: 'rắn', artKey: 'snake' },
            [
                { text: 'khăn', onset: 'kh', artKey: 'wool_sweater' },
                { text: 'trăn', onset: 'tr', artKey: 'snake' },
                { text: 'rắn', onset: 'r', artKey: 'snake' },
                { text: 'ngắn', onset: 'ng', artKey: 'ruler' },
                { text: 'sẵn', onset: 's' },
                { text: 'nặn', onset: 'n', artKey: 'toys' }
            ]
        ),
        makeRime('ân', 'â', 'n', 47, 'vn_u3_s11', SIX_TONES,
            { word: 'quạt trần', targetSyllable: 'trần', artKey: 'ceiling_fan' },
            [
                { text: 'sân', onset: 's', artKey: 'house' },
                { text: 'chân', onset: 'ch', artKey: 'shoe' },
                { text: 'phấn', onset: 'ph', artKey: 'pencil' },
                { text: 'trần', onset: 'tr', artKey: 'ceiling_fan' },
                { text: 'nhẫn', onset: 'nh', artKey: 'star' },
                { text: 'bận', onset: 'b' }
            ]
        ),
        makeRime('en', 'e', 'n', 48, 'vn_u3_s11', SIX_TONES,
            { word: 'áo len', targetSyllable: 'len', artKey: 'wool_sweater' },
            [
                { text: 'len', onset: 'l', artKey: 'wool_sweater' },
                { text: 'chén', onset: 'ch', artKey: 'tea' },
                { text: 'đèn', onset: 'đ', artKey: 'sun' },
                { text: 'kèn', onset: 'k', artKey: 'megaphone' },
                { text: 'nhẹn', onset: 'nh', artKey: 'running' }
            ]
        ),
        makeRime('ên', 'ê', 'n', 48, 'vn_u3_s11', SIX_TONES,
            { word: 'cây nến', targetSyllable: 'nến', artKey: 'candle' },
            [
                { text: 'lên', onset: 'l' },
                { text: 'tên', onset: 't', artKey: 'notebook_cover' },
                { text: 'nến', onset: 'n', artKey: 'candle' },
                { text: 'bến', onset: 'b', artKey: 'ship_water' },
                { text: 'bền', onset: 'b' },
                { text: 'nhện', onset: 'nh', artKey: 'spider' }
            ]
        ),
        makeRime('in', 'i', 'n', 48, 'vn_u3_s11', SIX_TONES,
            { word: 'chuối chín', targetSyllable: 'chín', artKey: 'banana' },
            [
                { text: 'xin', onset: 'x' },
                { text: 'pin', onset: 'p', artKey: 'battery' },
                { text: 'chín', onset: 'ch', artKey: 'banana' },
                { text: 'nhìn', onset: 'nh', artKey: 'binoculars' },
                { text: 'mịn', onset: 'm' }
            ]
        ),
        makeRime('on', 'o', 'n', 49, 'vn_u3_s11', SIX_TONES,
            { word: 'thỏi son', targetSyllable: 'son', artKey: 'lipstick' },
            [
                { text: 'son', onset: 's', artKey: 'lipstick' },
                { text: 'con', onset: 'c', artKey: 'chick' },
                { text: 'nón', onset: 'n', artKey: 'hat' },
                { text: 'tròn', onset: 'tr', artKey: 'ball' },
                { text: 'dọn', onset: 'd', artKey: 'broom' },
                { text: 'gọn', onset: 'g' }
            ]
        ),
        makeRime('ôn', 'ô', 'n', 49, 'vn_u3_s11', SIX_TONES,
            { word: 'ôn bài', targetSyllable: 'ôn', artKey: 'book' },
            [
                { text: 'ôn', onset: '', artKey: 'book' },
                { text: 'bốn', onset: 'b', artKey: 'chick' },
                { text: 'trốn', onset: 'tr' },
                { text: 'chồn', onset: 'ch', artKey: 'fox' },
                { text: 'bồn', onset: 'b', artKey: 'water_bucket' },
                { text: 'trộn', onset: 'tr', artKey: 'stir_fry' }
            ]
        ),
        makeRime('ơn', 'ơ', 'n', 49, 'vn_u3_s11', SIX_TONES,
            { word: 'con lợn', targetSyllable: 'lợn', artKey: 'pig' },
            [
                { text: 'sơn', onset: 's', artKey: 'artist' },
                { text: 'cơn', onset: 'c', artKey: 'rain' },
                { text: 'lớn', onset: 'l', artKey: 'elephant' },
                { text: 'giỡn', onset: 'gi', artKey: 'toys' },
                { text: 'lợn', onset: 'l', artKey: 'pig' }
            ]
        ),
        makeRime('un', 'u', 'n', 50, 'vn_u3_s11', SIX_TONES,
            { word: 'con giun', targetSyllable: 'giun', artKey: 'worm' },
            [
                { text: 'giun', onset: 'gi', artKey: 'worm' },
                { text: 'đun', onset: 'đ', artKey: 'gas_stove' },
                { text: 'bún', onset: 'b', artKey: 'pho_bowl' },
                { text: 'bùn', onset: 'b', artKey: 'pig' },
                { text: 'lùn', onset: 'l' },
                { text: 'vụn', onset: 'v' }
            ]
        ),

        // B. Đuôi m (10 vần)
        makeRime('am', 'a', 'm', 52, 'vn_u3_s11', SIX_TONES,
            { word: 'quả cam', targetSyllable: 'cam', artKey: 'orange' },
            [
                { text: 'cam', onset: 'c', artKey: 'orange' },
                { text: 'tám', onset: 't' },
                { text: 'làm', onset: 'l', artKey: 'builder' },
                { text: 'thảm', onset: 'th', artKey: 'house' },
                { text: 'trạm', onset: 'tr', artKey: 'bus' }
            ]
        ),
        makeRime('ăm', 'ă', 'm', 52, 'vn_u3_s11', SIX_TONES,
            { word: 'con tằm', targetSyllable: 'tằm', artKey: 'silkworm' },
            [
                { text: 'chăm', onset: 'ch', artKey: 'bee' },
                { text: 'năm', onset: 'n' },
                { text: 'tắm', onset: 't', artKey: 'water_bucket' },
                { text: 'nắm', onset: 'n', artKey: 'rice' },
                { text: 'tằm', onset: 't', artKey: 'silkworm' },
                { text: 'nằm', onset: 'n', artKey: 'sleep' }
            ]
        ),
        makeRime('âm', 'â', 'm', 52, 'vn_u3_s11', SIX_TONES,
            { word: 'cây nấm', targetSyllable: 'nấm', artKey: 'mushroom' },
            [
                { text: 'mâm', onset: 'm', artKey: 'porcelain_plate' },
                { text: 'nấm', onset: 'n', artKey: 'mushroom' },
                { text: 'mầm', onset: 'm', artKey: 'rice_seedling' },
                { text: 'cầm', onset: 'c' },
                { text: 'ẩm', onset: '', artKey: 'rain' },
                { text: 'chậm', onset: 'ch', artKey: 'turtle' }
            ]
        ),
        makeRime('em', 'e', 'm', 53, 'vn_u3_s11', SIX_TONES,
            { word: 'que kem', targetSyllable: 'kem', artKey: 'ice_cream' },
            [
                { text: 'kem', onset: 'k', artKey: 'ice_cream' },
                { text: 'xem', onset: 'x', artKey: 'binoculars' },
                { text: 'tem', onset: 't', artKey: 'letter' },
                { text: 'ném', onset: 'n', artKey: 'ball' },
                { text: 'rèm', onset: 'r', artKey: 'house' },
                { text: 'hẻm', onset: 'h' }
            ]
        ),
        makeRime('êm', 'ê', 'm', 53, 'vn_u3_s11', SIX_TONES,
            { word: 'sao đêm', targetSyllable: 'đêm', artKey: 'moon' },
            [
                { text: 'đêm', onset: 'đ', artKey: 'moon' },
                { text: 'thêm', onset: 'th' },
                { text: 'đếm', onset: 'đ', artKey: 'star' },
                { text: 'mềm', onset: 'm', artKey: 'pillow' },
                { text: 'đệm', onset: 'đ', artKey: 'pillow' }
            ]
        ),
        makeRime('im', 'i', 'm', 53, 'vn_u3_s11', SIX_TONES,
            { word: 'con chim', targetSyllable: 'chim', artKey: 'bird' },
            [
                { text: 'chim', onset: 'ch', artKey: 'bird' },
                { text: 'tim', onset: 't' },
                { text: 'tím', onset: 't', artKey: 'grape' },
                { text: 'nhím', onset: 'nh' },
                { text: 'tìm', onset: 't', artKey: 'binoculars' },
                { text: 'mỉm', onset: 'm', artKey: 'baby_bi' }
            ]
        ),
        makeRime('om', 'o', 'm', 54, 'vn_u3_s11', SIX_TONES,
            { word: 'ống nhòm', targetSyllable: 'nhòm', artKey: 'binoculars' },
            [
                { text: 'gom', onset: 'g', artKey: 'firewood' },
                { text: 'đóm', onset: 'đ', artKey: 'star' },
                { text: 'xóm', onset: 'x', artKey: 'house' },
                { text: 'nhòm', onset: 'nh', artKey: 'binoculars' },
                { text: 'chòm', onset: 'ch', artKey: 'star' }
            ]
        ),
        makeRime('ôm', 'ô', 'm', 54, 'vn_u3_s11', SIX_TONES,
            { word: 'chôm chôm', targetSyllable: 'chôm', artKey: 'rambutan' },
            [
                { text: 'tôm', onset: 't', artKey: 'lobster' },
                { text: 'chôm', onset: 'ch', artKey: 'rambutan' },
                { text: 'cốm', onset: 'c', artKey: 'sticky_rice' },
                { text: 'đốm', onset: 'đ', artKey: 'dog' },
                { text: 'gốm', onset: 'g', artKey: 'vase' }
            ]
        ),
        makeRime('ơm', 'ơ', 'm', 54, 'vn_u3_s11', SIX_TONES,
            { word: 'bát cơm', targetSyllable: 'cơm', artKey: 'rice' },
            [
                { text: 'cơm', onset: 'c', artKey: 'rice' },
                { text: 'thơm', onset: 'th', artKey: 'flower' },
                { text: 'rơm', onset: 'r', artKey: 'straw_bundle' },
                { text: 'sớm', onset: 's', artKey: 'sunrise' },
                { text: 'bờm', onset: 'b', artKey: 'lion' }
            ]
        ),
        makeRime('um', 'u', 'm', 55, 'vn_u3_s11', SIX_TONES,
            { word: 'tôm hùm', targetSyllable: 'hùm', artKey: 'lobster' },
            [
                { text: 'chum', onset: 'ch', artKey: 'vase' },
                { text: 'núm', onset: 'n' },
                { text: 'chùm', onset: 'ch', artKey: 'grape' },
                { text: 'hùm', onset: 'h', artKey: 'lobster' },
                { text: 'cụm', onset: 'c', artKey: 'cloud' }
            ]
        ),

        /* ==================== CHẶNG 12: 29 VẦN ĐÓNG TẮC ĐUÔI c, t, p (tr. 56–65 — CHỈ 2 DẤU SẮC & NẶNG!) ==================== */
        // A. Đuôi c (8 vần)
        makeRime('ac', 'a', 'c', 57, 'vn_u3_s12', TWO_TONES,
            { word: 'củ lạc', targetSyllable: 'lạc', artKey: 'peanut' },
            [
                { text: 'bác', onset: 'b', artKey: 'elder' },
                { text: 'thác', onset: 'th', artKey: 'river_flow' },
                { text: 'lạc', onset: 'l', artKey: 'peanut' },
                { text: 'hạc', onset: 'h', artKey: 'stork' }
            ]
        ),
        makeRime('ăc', 'ă', 'c', 57, 'vn_u3_s12', TWO_TONES,
            { word: 'mắc áo', targetSyllable: 'mắc', artKey: 'hanger' },
            [
                { text: 'mắc', onset: 'm', artKey: 'hanger' },
                { text: 'lắc', onset: 'l', artKey: 'bell' },
                { text: 'mặc', onset: 'm', artKey: 'shirt' },
                { text: 'đặc', onset: 'đ', artKey: 'milk' }
            ]
        ),
        makeRime('âc', 'â', 'c', 57, 'vn_u3_s12', TWO_TONES,
            { word: 'quả gấc', targetSyllable: 'gấc', artKey: 'gac_fruit' },
            [
                { text: 'gấc', onset: 'g', artKey: 'gac_fruit' },
                { text: 'nhấc', onset: 'nh' },
                { text: 'bấc', onset: 'b', artKey: 'candle' },
                { text: 'bậc', onset: 'b', artKey: 'house' }
            ]
        ),
        makeRime('ec', 'e', 'c', 57, 'vn_u3_s12', TWO_TONES,
            { word: 'tiếng séc', targetSyllable: 'séc', artKey: 'bell' },
            [
                { text: 'séc', onset: 's' },
                { text: 'téc', onset: 't', artKey: 'water_bucket' },
                { text: 'khẹc', onset: 'kh' }
            ]
        ),
        makeRime('oc', 'o', 'c', 58, 'vn_u3_s12', TWO_TONES,
            { word: 'đọc báo', targetSyllable: 'đọc', artKey: 'newspaper' },
            [
                { text: 'sóc', onset: 's', artKey: 'tree' },
                { text: 'tóc', onset: 't', artKey: 'baby_bi' },
                { text: 'cóc', onset: 'c', artKey: 'frog' },
                { text: 'đọc', onset: 'đ', artKey: 'newspaper' },
                { text: 'học', onset: 'h', artKey: 'books' }
            ]
        ),
        makeRime('ôc', 'ô', 'c', 58, 'vn_u3_s12', TWO_TONES,
            { word: 'cốc sữa', targetSyllable: 'cốc', artKey: 'milk' },
            [
                { text: 'cốc', onset: 'c', artKey: 'milk' },
                { text: 'ốc', onset: '', artKey: 'shell' },
                { text: 'gốc', onset: 'g', artKey: 'tree_roots' },
                { text: 'lộc', onset: 'l', artKey: 'leaf' },
                { text: 'hộc', onset: 'h', artKey: 'wooden_cabinet' }
            ]
        ),
        makeRime('uc', 'u', 'c', 58, 'vn_u3_s12', TWO_TONES,
            { word: 'hoa cúc', targetSyllable: 'cúc', artKey: 'daisy' },
            [
                { text: 'cúc', onset: 'c', artKey: 'daisy' },
                { text: 'trúc', onset: 'tr', artKey: 'bamboo_leaf' },
                { text: 'múc', onset: 'm', artKey: 'water_bucket' },
                { text: 'cục', onset: 'c', artKey: 'old_log' },
                { text: 'bục', onset: 'b', artKey: 'school' }
            ]
        ),
        makeRime('ưc', 'ư', 'c', 58, 'vn_u3_s12', TWO_TONES,
            { word: 'lọ mực', targetSyllable: 'mực', artKey: 'ink_bottle' },
            [
                { text: 'thức', onset: 'th', artKey: 'sunrise' },
                { text: 'bức', onset: 'b', artKey: 'artist' },
                { text: 'mực', onset: 'm', artKey: 'ink_bottle' },
                { text: 'rực', onset: 'r', artKey: 'fire' }
            ]
        ),

        // B. Đuôi t (11 vần)
        makeRime('at', 'a', 't', 60, 'vn_u3_s12', TWO_TONES,
            { word: 'gió mát', targetSyllable: 'mát', artKey: 'wind' },
            [
                { text: 'bát', onset: 'b', artKey: 'rice' },
                { text: 'mát', onset: 'm', artKey: 'wind' },
                { text: 'hát', onset: 'h', artKey: 'violin_artist' },
                { text: 'cát', onset: 'c', artKey: 'beach' },
                { text: 'hạt', onset: 'h', artKey: 'pod_bean' }
            ]
        ),
        makeRime('ăt', 'ă', 't', 60, 'vn_u3_s12', TWO_TONES,
            { word: 'giặt áo', targetSyllable: 'giặt', artKey: 'washing' },
            [
                { text: 'mắt', onset: 'm', artKey: 'baby_bi' },
                { text: 'cắt', onset: 'c', artKey: 'scissors' },
                { text: 'bắt', onset: 'b', artKey: 'fish_basket' },
                { text: 'giặt', onset: 'gi', artKey: 'washing' },
                { text: 'mặt', onset: 'm', artKey: 'sun' }
            ]
        ),
        makeRime('ât', 'â', 't', 60, 'vn_u3_s12', TWO_TONES,
            { word: 'lật đật', targetSyllable: 'lật', artKey: 'roly_poly' },
            [
                { text: 'đất', onset: 'đ', artKey: 'tree_roots' },
                { text: 'cất', onset: 'c', artKey: 'backpack' },
                { text: 'lật', onset: 'l', artKey: 'roly_poly' },
                { text: 'mật', onset: 'm', artKey: 'bee' },
                { text: 'bật', onset: 'b', artKey: 'frog' }
            ]
        ),
        makeRime('et', 'e', 't', 60, 'vn_u3_s12', TWO_TONES,
            { word: 'con vẹt', targetSyllable: 'vẹt', artKey: 'parrot' },
            [
                { text: 'sét', onset: 's', artKey: 'lightning' },
                { text: 'nét', onset: 'n', artKey: 'pencil' },
                { text: 'vẹt', onset: 'v', artKey: 'parrot' },
                { text: 'kẹt', onset: 'k' }
            ]
        ),
        makeRime('êt', 'ê', 't', 61, 'vn_u3_s12', TWO_TONES,
            { word: 'quả bồ kết', targetSyllable: 'kết', artKey: 'soapberry' },
            [
                { text: 'tết', onset: 't', artKey: 'tet_pole' },
                { text: 'kết', onset: 'k', artKey: 'soapberry' },
                { text: 'hết', onset: 'h' },
                { text: 'mệt', onset: 'm', artKey: 'sleep' }
            ]
        ),
        makeRime('ot', 'o', 't', 61, 'vn_u3_s12', TWO_TONES,
            { word: 'giọt mưa', targetSyllable: 'giọt', artKey: 'raindrop' },
            [
                { text: 'hót', onset: 'h', artKey: 'bird' },
                { text: 'gọt', onset: 'g', artKey: 'apple' },
                { text: 'ngọt', onset: 'ng', artKey: 'candy' },
                { text: 'giọt', onset: 'gi', artKey: 'raindrop' }
            ]
        ),
        makeRime('ôt', 'ô', 't', 61, 'vn_u3_s12', TWO_TONES,
            { word: 'cà rốt', targetSyllable: 'rốt', artKey: 'carrot' },
            [
                { text: 'rốt', onset: 'r', artKey: 'carrot' },
                { text: 'tốt', onset: 't', artKey: 'star' },
                { text: 'bột', onset: 'b', artKey: 'cake' },
                { text: 'một', onset: 'm' },
                { text: 'cột', onset: 'c', artKey: 'flag_vn' }
            ]
        ),
        makeRime('ơt', 'ơ', 't', 61, 'vn_u3_s12', TWO_TONES,
            { word: 'quả ớt', targetSyllable: 'ớt', artKey: 'chili' },
            [
                { text: 'ớt', onset: '', artKey: 'chili' },
                { text: 'thớt', onset: 'th', artKey: 'wood_table' },
                { text: 'vớt', onset: 'v', artKey: 'fish_basket' },
                { text: 'vợt', onset: 'v', artKey: 'ball' }
            ]
        ),
        makeRime('it', 'i', 't', 62, 'vn_u3_s12', TWO_TONES,
            { word: 'vịt con', targetSyllable: 'vịt', artKey: 'chick' },
            [
                { text: 'mít', onset: 'm', artKey: 'fruit_tree' },
                { text: 'chít', onset: 'ch', artKey: 'mouse' },
                { text: 'vịt', onset: 'v', artKey: 'duck' },
                { text: 'thịt', onset: 'th', artKey: 'pork_roll' }
            ]
        ),
        makeRime('ut', 'u', 't', 62, 'vn_u3_s12', TWO_TONES,
            { word: 'bút chì', targetSyllable: 'bút', artKey: 'pencil' },
            [
                { text: 'bút', onset: 'b', artKey: 'pencil' },
                { text: 'cút', onset: 'c', artKey: 'sparrow_bird' },
                { text: 'bụt', onset: 'b', artKey: 'elder' },
                { text: 'tụt', onset: 't' }
            ]
        ),
        makeRime('ưt', 'ư', 't', 62, 'vn_u3_s12', TWO_TONES,
            { word: 'mứt tết', targetSyllable: 'mứt', artKey: 'tet_jam' },
            [
                { text: 'mứt', onset: 'm', artKey: 'tet_jam' },
                { text: 'đứt', onset: 'đ', artKey: 'spinning_wheel' },
                { text: 'nứt', onset: 'n' },
                { text: 'phụt', onset: 'ph' }
            ]
        ),

        // C. Đuôi p (10 vần)
        makeRime('ap', 'a', 'p', 64, 'vn_u3_s12', TWO_TONES,
            { word: 'sáp màu', targetSyllable: 'sáp', artKey: 'crayons' },
            [
                { text: 'sáp', onset: 's', artKey: 'crayons' },
                { text: 'tháp', onset: 'th', artKey: 'city' },
                { text: 'đáp', onset: 'đ', artKey: 'airplane' },
                { text: 'đạp', onset: 'đ', artKey: 'bike' },
                { text: 'rạp', onset: 'r', artKey: 'house' }
            ]
        ),
        makeRime('ăp', 'ă', 'p', 64, 'vn_u3_s12', TWO_TONES,
            { word: 'cặp sách', targetSyllable: 'cặp', artKey: 'backpack' },
            [
                { text: 'bắp', onset: 'b', artKey: 'corn' },
                { text: 'nắp', onset: 'n', artKey: 'pot' },
                { text: 'đắp', onset: 'đ', artKey: 'pillow' },
                { text: 'cặp', onset: 'c', artKey: 'backpack' },
                { text: 'gặp', onset: 'g', artKey: 'family' }
            ]
        ),
        makeRime('âp', 'â', 'p', 64, 'vn_u3_s12', TWO_TONES,
            { word: 'bài tập', targetSyllable: 'tập', artKey: 'notebook_cover' },
            [
                { text: 'gấp', onset: 'g', artKey: 'paper_fold' ? 'notebook_cover' : 'book' },
                { text: 'cấp', onset: 'c' },
                { text: 'tập', onset: 't', artKey: 'notebook_cover' },
                { text: 'đập', onset: 'đ', artKey: 'drum' }
            ]
        ),
        makeRime('ep', 'e', 'p', 64, 'vn_u3_s12', TWO_TONES,
            { word: 'đôi dép', targetSyllable: 'dép', artKey: 'sandal' },
            [
                { text: 'dép', onset: 'd', artKey: 'sandal' },
                { text: 'ghép', onset: 'gh', artKey: 'toys' },
                { text: 'đẹp', onset: 'đ', artKey: 'flower' },
                { text: 'kẹp', onset: 'k', artKey: 'bow' }
            ]
        ),
        makeRime('êp', 'ê', 'p', 64, 'vn_u3_s12', TWO_TONES,
            { word: 'bếp ga', targetSyllable: 'bếp', artKey: 'gas_stove' },
            [
                { text: 'bếp', onset: 'b', artKey: 'gas_stove' },
                { text: 'nếp', onset: 'n', artKey: 'sticky_rice' },
                { text: 'xếp', onset: 'x', artKey: 'books' },
                { text: 'tệp', onset: 't', artKey: 'notebook_cover' }
            ]
        ),
        makeRime('op', 'o', 'p', 65, 'vn_u3_s12', TWO_TONES,
            { word: 'chóp núi', targetSyllable: 'chóp', artKey: 'mountain' },
            [
                { text: 'chóp', onset: 'ch', artKey: 'mountain' },
                { text: 'góp', onset: 'g', artKey: 'gift' },
                { text: 'cọp', onset: 'c', artKey: 'tiger' },
                { text: 'họp', onset: 'h', artKey: 'family' }
            ]
        ),
        makeRime('ôp', 'ô', 'p', 65, 'vn_u3_s12', TWO_TONES,
            { word: 'lốp xe', targetSyllable: 'lốp', artKey: 'tire' },
            [
                { text: 'lốp', onset: 'l', artKey: 'tire' },
                { text: 'xốp', onset: 'x' },
                { text: 'hộp', onset: 'h', artKey: 'gift' },
                { text: 'gộp', onset: 'g' }
            ]
        ),
        makeRime('ơp', 'ơ', 'p', 65, 'vn_u3_s12', TWO_TONES,
            { word: 'tia chớp', targetSyllable: 'chớp', artKey: 'lightning' },
            [
                { text: 'chớp', onset: 'ch', artKey: 'lightning' },
                { text: 'lớp', onset: 'l', artKey: 'school' },
                { text: 'hợp', onset: 'h' },
                { text: 'lợp', onset: 'l', artKey: 'old_town' }
            ]
        ),
        makeRime('ip', 'i', 'p', 65, 'vn_u3_s12', TWO_TONES,
            { word: 'bìm bịp', targetSyllable: 'bịp', artKey: 'coucal_bird' },
            [
                { text: 'chíp', onset: 'ch', artKey: 'chick' },
                { text: 'kíp', onset: 'k' },
                { text: 'bịp', onset: 'b', artKey: 'coucal_bird' },
                { text: 'nhịp', onset: 'nh', artKey: 'drum' },
                { text: 'kịp', onset: 'k', artKey: 'clock' }
            ]
        ),
        makeRime('up', 'u', 'p', 65, 'vn_u3_s12', TWO_TONES,
            { word: 'búp bê', targetSyllable: 'búp', artKey: 'doll' },
            [
                { text: 'búp', onset: 'b', artKey: 'doll' },
                { text: 'cúp', onset: 'c', artKey: 'star' },
                { text: 'súp', onset: 's', artKey: 'pot' },
                { text: 'túp', onset: 't', artKey: 'tent' },
                { text: 'cụp', onset: 'c', artKey: 'umbrella' }
            ]
        ),

        /* ==================== CHẶNG 13: 13 VẦN ĐÓNG ĐUÔI GHÉP ch (2 DẤU), nh, ng (6 DẤU) (tr. 66–73) ==================== */
        // A. Đuôi ch (3 vần ĐÚNG SÁCH tr. 66–67: ach, êch, ich — CHỈ 2 DẤU SẮC & NẶNG!)
        makeRime('ach', 'a', 'ch', 67, 'vn_u3_s13', TWO_TONES,
            { word: 'cuốn sách', targetSyllable: 'sách', artKey: 'books' },
            [
                { text: 'sách', onset: 's', artKey: 'books' },
                { text: 'khách', onset: 'kh', artKey: 'family' },
                { text: 'gạch', onset: 'g', artKey: 'builder' },
                { text: 'sạch', onset: 's', artKey: 'washing' }
            ]
        ),
        makeRime('êch', 'ê', 'ch', 67, 'vn_u3_s13', TWO_TONES,
            { word: 'con ếch', targetSyllable: 'ếch', artKey: 'frog' },
            [
                { text: 'ếch', onset: '', artKey: 'frog' },
                { text: 'hếch', onset: 'h' },
                { text: 'lệch', onset: 'l', artKey: 'ruler' },
                { text: 'chệch', onset: 'ch' }
            ]
        ),
        makeRime('ich', 'i', 'ch', 67, 'vn_u3_s13', TWO_TONES,
            { word: 'chim chích', targetSyllable: 'chích', artKey: 'sparrow_bird' },
            [
                { text: 'chích', onset: 'ch', artKey: 'sparrow_bird' },
                { text: 'thích', onset: 'th', artKey: 'star' },
                { text: 'đích', onset: 'đ', artKey: 'running' },
                { text: 'lịch', onset: 'l', artKey: 'clock' }
            ]
        ),

        // B. Đuôi nh (3 vần — ĐỦ 6 thanh)
        makeRime('anh', 'a', 'nh', 69, 'vn_u3_s13', SIX_TONES,
            { word: 'giá lạnh', targetSyllable: 'lạnh', artKey: 'snowflake' },
            [
                { text: 'xanh', onset: 'x', artKey: 'leaf' },
                { text: 'chanh', onset: 'ch', artKey: 'orange' },
                { text: 'bánh', onset: 'b', artKey: 'cake' },
                { text: 'cành', onset: 'c', artKey: 'tree' },
                { text: 'cảnh', onset: 'c', artKey: 'lake' },
                { text: 'lạnh', onset: 'l', artKey: 'snowflake' }
            ]
        ),
        makeRime('ênh', 'ê', 'nh', 69, 'vn_u3_s13', SIX_TONES,
            { word: 'bệnh viện', targetSyllable: 'bệnh', artKey: 'hospital' },
            [
                { text: 'kênh', onset: 'k', artKey: 'river_flow' },
                { text: 'bênh', onset: 'b' },
                { text: 'chếnh', onset: 'ch' },
                { text: 'ghềnh', onset: 'gh', artKey: 'river_flow' },
                { text: 'bệnh', onset: 'b', artKey: 'hospital' }
            ]
        ),
        makeRime('inh', 'i', 'nh', 69, 'vn_u3_s13', SIX_TONES,
            { word: 'gia đình', targetSyllable: 'đình', artKey: 'family' },
            [
                { text: 'xinh', onset: 'x', artKey: 'flower' },
                { text: 'kính', onset: 'k', artKey: 'glasses' },
                { text: 'lính', onset: 'l', artKey: 'soldier' },
                { text: 'đình', onset: 'đ', artKey: 'family' },
                { text: 'bình', onset: 'b', artKey: 'vase' },
                { text: 'đỉnh', onset: 'đ', artKey: 'mountain' }
            ]
        ),

        // C. Đuôi ng (7 vần — ĐỦ 6 thanh)
        makeRime('ang', 'a', 'ng', 71, 'vn_u3_s13', SIX_TONES,
            { word: 'buổi sáng', targetSyllable: 'sáng', artKey: 'sunrise' },
            [
                { text: 'hang', onset: 'h', artKey: 'mountain' },
                { text: 'sáng', onset: 's', artKey: 'sunrise' },
                { text: 'tháng', onset: 'th', artKey: 'moon' },
                { text: 'vàng', onset: 'v', artKey: 'star' },
                { text: 'làng', onset: 'l', artKey: 'old_town' },
                { text: 'bảng', onset: 'b', artKey: 'school' }
            ]
        ),
        makeRime('ăng', 'ă', 'ng', 71, 'vn_u3_s13', SIX_TONES,
            { word: 'trời nắng', targetSyllable: 'nắng', artKey: 'sun' },
            [
                { text: 'măng', onset: 'm', artKey: 'bamboo_leaf' },
                { text: 'nắng', onset: 'n', artKey: 'sun' },
                { text: 'trắng', onset: 'tr', artKey: 'cloud' },
                { text: 'bằng', onset: 'b' },
                { text: 'thẳng', onset: 'th', artKey: 'ruler' },
                { text: 'tặng', onset: 't', artKey: 'gift' }
            ]
        ),
        makeRime('âng', 'â', 'ng', 71, 'vn_u3_s13', SIX_TONES,
            { word: 'nâng niu', targetSyllable: 'nâng', artKey: 'grandma_baby' },
            [
                { text: 'nâng', onset: 'n', artKey: 'grandma_baby' },
                { text: 'vâng', onset: 'v' },
                { text: 'tầng', onset: 't', artKey: 'city' },
                { text: 'vầng', onset: 'v', artKey: 'moon' },
                { text: 'ngẩng', onset: 'ng' }
            ]
        ),
        makeRime('ong', 'o', 'ng', 72, 'vn_u3_s13', SIX_TONES,
            { word: 'dòng sông', targetSyllable: 'dòng', artKey: 'river_flow' },
            [
                { text: 'ong', onset: '', artKey: 'bee' },
                { text: 'bóng', onset: 'b', artKey: 'ball' },
                { text: 'nóng', onset: 'n', artKey: 'sun' },
                { text: 'dòng', onset: 'd', artKey: 'river_flow' },
                { text: 'vòng', onset: 'v', artKey: 'swim_ring' },
                { text: 'mỏng', onset: 'm', artKey: 'leaf' }
            ]
        ),
        makeRime('ông', 'ô', 'ng', 72, 'vn_u3_s13', SIX_TONES,
            { word: 'đồng hồ', targetSyllable: 'đồng', artKey: 'clock' },
            [
                { text: 'sông', onset: 's', artKey: 'river_flow' },
                { text: 'bông', onset: 'b', artKey: 'flower' },
                { text: 'trống', onset: 'tr', artKey: 'drum' },
                { text: 'đồng', onset: 'đ', artKey: 'clock' },
                { text: 'hồng', onset: 'h', artKey: 'flower_bud' },
                { text: 'rồng', onset: 'r' },
                { text: 'cổng', onset: 'c', artKey: 'school' }
            ]
        ),
        makeRime('ung', 'u', 'ng', 72, 'vn_u3_s13', SIX_TONES,
            { word: 'thùng nước', targetSyllable: 'thùng', artKey: 'water_bucket' },
            [
                { text: 'khung', onset: 'kh', artKey: 'loom' },
                { text: 'đúng', onset: 'đ', artKey: 'star' },
                { text: 'thùng', onset: 'th', artKey: 'water_bucket' },
                { text: 'cùng', onset: 'c', artKey: 'family' },
                { text: 'bụng', onset: 'b' },
                { text: 'rụng', onset: 'r', artKey: 'dry_leaf' }
            ]
        ),
        makeRime('ưng', 'ư', 'ng', 73, 'vn_u3_s13', SIX_TONES,
            { word: 'trứng gà', targetSyllable: 'trứng', artKey: 'egg' },
            [
                { text: 'lưng', onset: 'l' },
                { text: 'trứng', onset: 'tr', artKey: 'egg' },
                { text: 'đứng', onset: 'đ' },
                { text: 'rừng', onset: 'r', artKey: 'tree' },
                { text: 'mừng', onset: 'm', artKey: 'gift' },
                { text: 'đựng', onset: 'đ', artKey: 'water_bucket' }
            ]
        )
    ];

    // 61 từ ghép & từ khóa tranh Phần 4 (tr. 46–73)
    const WORDS_P4 = [
        // Chặng 11: n, m (20 từ)
        { id: 'p4_w_caiban', word: 'cái bàn', syllables: ['cái', 'bàn'], focus: 'an', stageId: 'vn_u3_s11', bookPage: 47, artKey: 'wood_table', distractors: ['quạt trần', 'con rắn', 'bát cơm'] },
        { id: 'p4_w_conran', word: 'con rắn', syllables: ['con', 'rắn'], focus: 'ăn', stageId: 'vn_u3_s11', bookPage: 47, artKey: 'snake', distractors: ['con giun', 'con lợn', 'con tằm'] },
        { id: 'p4_w_quattran', word: 'quạt trần', syllables: ['quạt', 'trần'], focus: 'ân', stageId: 'vn_u3_s11', bookPage: 47, artKey: 'ceiling_fan', distractors: ['cái bàn', 'áo len', 'cây nến'] },
        { id: 'p4_w_aolen', word: 'áo len', syllables: ['áo', 'len'], focus: 'en', stageId: 'vn_u3_s11', bookPage: 48, artKey: 'wool_sweater', distractors: ['cây nến', 'thỏi son', 'cái bàn'] },
        { id: 'p4_w_caynen', word: 'cây nến', syllables: ['cây', 'nến'], focus: 'ên', stageId: 'vn_u3_s11', bookPage: 48, artKey: 'candle', distractors: ['cây nấm', 'áo len', 'sao đêm'] },
        { id: 'p4_w_chuoichin', word: 'chuối chín', syllables: ['chuối', 'chín'], focus: 'in', stageId: 'vn_u3_s11', bookPage: 48, artKey: 'banana', distractors: ['quả cam', 'chôm chôm', 'cây nấm'] },
        { id: 'p4_w_thoison', word: 'thỏi son', syllables: ['thỏi', 'son'], focus: 'on', stageId: 'vn_u3_s11', bookPage: 49, artKey: 'lipstick', distractors: ['áo len', 'cây nến', 'ôn bài'] },
        { id: 'p4_w_onbai', word: 'ôn bài', syllables: ['ôn', 'bài'], focus: 'ôn', stageId: 'vn_u3_s11', bookPage: 49, artKey: 'book', distractors: ['bài tập', 'cái bàn', 'thỏi son'] },
        { id: 'p4_w_conlon', word: 'con lợn', syllables: ['con', 'lợn'], focus: 'ơn', stageId: 'vn_u3_s11', bookPage: 49, artKey: 'pig', distractors: ['con rắn', 'con chim', 'con giun'] },
        { id: 'p4_w_congiun', word: 'con giun', syllables: ['con', 'giun'], focus: 'un', stageId: 'vn_u3_s11', bookPage: 50, artKey: 'worm', distractors: ['con rắn', 'con tằm', 'con lợn'] },
        { id: 'p4_w_quacam', word: 'quả cam', syllables: ['quả', 'cam'], focus: 'am', stageId: 'vn_u3_s11', bookPage: 52, artKey: 'orange', distractors: ['chôm chôm', 'chuối chín', 'cây nấm'] },
        { id: 'p4_w_contam', word: 'con tằm', syllables: ['con', 'tằm'], focus: 'ăm', stageId: 'vn_u3_s11', bookPage: 52, artKey: 'silkworm', distractors: ['con giun', 'con rắn', 'con chim'] },
        { id: 'p4_w_caynam', word: 'cây nấm', syllables: ['cây', 'nấm'], focus: 'âm', stageId: 'vn_u3_s11', bookPage: 52, artKey: 'mushroom', distractors: ['cây nến', 'quả cam', 'que kem'] },
        { id: 'p4_w_quekem', word: 'que kem', syllables: ['que', 'kem'], focus: 'em', stageId: 'vn_u3_s11', bookPage: 53, artKey: 'ice_cream', distractors: ['bát cơm', 'cây nấm', 'sao đêm'] },
        { id: 'p4_w_saodem', word: 'sao đêm', syllables: ['sao', 'đêm'], focus: 'êm', stageId: 'vn_u3_s11', bookPage: 53, artKey: 'moon', distractors: ['cây nến', 'ống nhòm', 'que kem'] },
        { id: 'p4_w_conchim', word: 'con chim', syllables: ['con', 'chim'], focus: 'im', stageId: 'vn_u3_s11', bookPage: 53, artKey: 'bird', distractors: ['con lợn', 'con rắn', 'tôm hùm'] },
        { id: 'p4_w_ongnhom', word: 'ống nhòm', syllables: ['ống', 'nhòm'], focus: 'om', stageId: 'vn_u3_s11', bookPage: 54, artKey: 'binoculars', distractors: ['chôm chôm', 'bát cơm', 'sao đêm'] },
        { id: 'p4_w_chomchom', word: 'chôm chôm', syllables: ['chôm', 'chôm'], focus: 'ôm', stageId: 'vn_u3_s11', bookPage: 54, artKey: 'rambutan', distractors: ['quả cam', 'tôm hùm', 'ống nhòm'] },
        { id: 'p4_w_batcom', word: 'bát cơm', syllables: ['bát', 'cơm'], focus: 'ơm', stageId: 'vn_u3_s11', bookPage: 54, artKey: 'rice', distractors: ['tôm hùm', 'que kem', 'cái bàn'] },
        { id: 'p4_w_tomhum', word: 'tôm hùm', syllables: ['tôm', 'hùm'], focus: 'um', stageId: 'vn_u3_s11', bookPage: 55, artKey: 'lobster', distractors: ['chôm chôm', 'bát cơm', 'con chim'] },

        // Chặng 12: c, t, p (28 từ)
        { id: 'p4_w_culac', word: 'củ lạc', syllables: ['củ', 'lạc'], focus: 'ac', stageId: 'vn_u3_s12', bookPage: 57, artKey: 'peanut', distractors: ['quả gấc', 'cà rốt', 'quả ớt'] },
        { id: 'p4_w_macao', word: 'mắc áo', syllables: ['mắc', 'áo'], focus: 'ăc', stageId: 'vn_u3_s12', bookPage: 57, artKey: 'hanger', distractors: ['giặt áo', 'đôi dép', 'cặp sách'] },
        { id: 'p4_w_quagac', word: 'quả gấc', syllables: ['quả', 'gấc'], focus: 'âc', stageId: 'vn_u3_s12', bookPage: 57, artKey: 'gac_fruit', distractors: ['củ lạc', 'quả ớt', 'cà rốt'] },
        { id: 'p4_w_docbao', word: 'đọc báo', syllables: ['đọc', 'báo'], focus: 'oc', stageId: 'vn_u3_s12', bookPage: 58, artKey: 'newspaper', distractors: ['bài tập', 'cặp sách', 'lọ mực'] },
        { id: 'p4_w_cocsua', word: 'cốc sữa', syllables: ['cốc', 'sữa'], focus: 'ôc', stageId: 'vn_u3_s12', bookPage: 58, artKey: 'milk', distractors: ['lọ mực', 'mứt tết', 'bếp ga'] },
        { id: 'p4_w_hoacuc', word: 'hoa cúc', syllables: ['hoa', 'cúc'], focus: 'uc', stageId: 'vn_u3_s12', bookPage: 58, artKey: 'daisy', distractors: ['cốc sữa', 'quả gấc', 'mứt tết'] },
        { id: 'p4_w_lomuc', word: 'lọ mực', syllables: ['lọ', 'mực'], focus: 'ưc', stageId: 'vn_u3_s12', bookPage: 58, artKey: 'ink_bottle', distractors: ['cốc sữa', 'bút chì', 'sáp màu'] },
        { id: 'p4_w_giomat', word: 'gió mát', syllables: ['gió', 'mát'], focus: 'at', stageId: 'vn_u3_s12', bookPage: 60, artKey: 'wind', distractors: ['giọt mưa', 'tia chớp', 'chóp núi'] },
        { id: 'p4_w_giatao', word: 'giặt áo', syllables: ['giặt', 'áo'], focus: 'ăt', stageId: 'vn_u3_s12', bookPage: 60, artKey: 'washing', distractors: ['mắc áo', 'giọt mưa', 'bếp ga'] },
        { id: 'p4_w_latdat', word: 'lật đật', syllables: ['lật', 'đật'], focus: 'ât', stageId: 'vn_u3_s12', bookPage: 60, artKey: 'roly_poly', distractors: ['búp bê', 'vịt con', 'con vẹt'] },
        { id: 'p4_w_convet', word: 'con vẹt', syllables: ['con', 'vẹt'], focus: 'et', stageId: 'vn_u3_s12', bookPage: 60, artKey: 'parrot', distractors: ['vịt con', 'bìm bịp', 'lật đật'] },
        { id: 'p4_w_boket', word: 'bồ kết', syllables: ['bồ', 'kết'], focus: 'êt', stageId: 'vn_u3_s12', bookPage: 61, artKey: 'soapberry', distractors: ['mứt tết', 'củ lạc', 'quả gấc'] },
        { id: 'p4_w_giotmua', word: 'giọt mưa', syllables: ['giọt', 'mưa'], focus: 'ot', stageId: 'vn_u3_s12', bookPage: 61, artKey: 'raindrop', distractors: ['gió mát', 'tia chớp', 'cốc sữa'] },
        { id: 'p4_w_carot', word: 'cà rốt', syllables: ['cà', 'rốt'], focus: 'ôt', stageId: 'vn_u3_s12', bookPage: 61, artKey: 'carrot', distractors: ['quả ớt', 'quả gấc', 'củ lạc'] },
        { id: 'p4_w_quaot', word: 'quả ớt', syllables: ['quả', 'ớt'], focus: 'ơt', stageId: 'vn_u3_s12', bookPage: 61, artKey: 'chili', distractors: ['cà rốt', 'quả gấc', 'mứt tết'] },
        { id: 'p4_w_vitcon', word: 'vịt con', syllables: ['vịt', 'con'], focus: 'it', stageId: 'vn_u3_s12', bookPage: 62, artKey: 'chick', distractors: ['con vẹt', 'bìm bịp', 'búp bê'] },
        { id: 'p4_w_butchi', word: 'bút chì', syllables: ['bút', 'chì'], focus: 'ut', stageId: 'vn_u3_s12', bookPage: 62, artKey: 'pencil', distractors: ['lọ mực', 'sáp màu', 'cặp sách'] },
        { id: 'p4_w_muttet', word: 'mứt tết', syllables: ['mứt', 'tết'], focus: 'ưt', stageId: 'vn_u3_s12', bookPage: 62, artKey: 'tet_jam', distractors: ['bồ kết', 'hoa cúc', 'cốc sữa'] },
        { id: 'p4_w_sapmau', word: 'sáp màu', syllables: ['sáp', 'màu'], focus: 'ap', stageId: 'vn_u3_s12', bookPage: 64, artKey: 'crayons', distractors: ['bút chì', 'lọ mực', 'cặp sách'] },
        { id: 'p4_w_capsach', word: 'cặp sách', syllables: ['cặp', 'sách'], focus: 'ăp', stageId: 'vn_u3_s12', bookPage: 64, artKey: 'backpack', distractors: ['bài tập', 'bút chì', 'đôi dép'] },
        { id: 'p4_w_baitap', word: 'bài tập', syllables: ['bài', 'tập'], focus: 'âp', stageId: 'vn_u3_s12', bookPage: 64, artKey: 'notebook_cover', distractors: ['cặp sách', 'đọc báo', 'bút chì'] },
        { id: 'p4_w_doidep', word: 'đôi dép', syllables: ['đôi', 'dép'], focus: 'ep', stageId: 'vn_u3_s12', bookPage: 64, artKey: 'sandal', distractors: ['cặp sách', 'lốp xe', 'búp bê'] },
        { id: 'p4_w_bepga', word: 'bếp ga', syllables: ['bếp', 'ga'], focus: 'êp', stageId: 'vn_u3_s12', bookPage: 64, artKey: 'gas_stove', distractors: ['cốc sữa', 'lốp xe', 'mắc áo'] },
        { id: 'p4_w_chopnui', word: 'chóp núi', syllables: ['chóp', 'núi'], focus: 'op', stageId: 'vn_u3_s12', bookPage: 65, artKey: 'mountain', distractors: ['tia chớp', 'giọt mưa', 'gió mát'] },
        { id: 'p4_w_lopxe', word: 'lốp xe', syllables: ['lốp', 'xe'], focus: 'ôp', stageId: 'vn_u3_s12', bookPage: 65, artKey: 'tire', distractors: ['đôi dép', 'bếp ga', 'cặp sách'] },
        { id: 'p4_w_tiachop', word: 'tia chớp', syllables: ['tia', 'chớp'], focus: 'ơp', stageId: 'vn_u3_s12', bookPage: 65, artKey: 'lightning', distractors: ['chóp núi', 'giọt mưa', 'gió mát'] },
        { id: 'p4_w_bimbip', word: 'bìm bịp', syllables: ['bìm', 'bịp'], focus: 'ip', stageId: 'vn_u3_s12', bookPage: 65, artKey: 'coucal_bird', distractors: ['con vẹt', 'vịt con', 'búp bê'] },
        { id: 'p4_w_bupbe', word: 'búp bê', syllables: ['búp', 'bê'], focus: 'up', stageId: 'vn_u3_s12', bookPage: 65, artKey: 'doll', distractors: ['lật đật', 'đôi dép', 'cặp sách'] },

        // Chặng 13: ch, nh, ng (13 từ)
        { id: 'p4_w_cuonsach', word: 'cuốn sách', syllables: ['cuốn', 'sách'], focus: 'ach', stageId: 'vn_u3_s13', bookPage: 67, artKey: 'books', distractors: ['con ếch', 'chim chích', 'đồng hồ'] },
        { id: 'p4_w_conech', word: 'con ếch', syllables: ['con', 'ếch'], focus: 'êch', stageId: 'vn_u3_s13', bookPage: 67, artKey: 'frog', distractors: ['chim chích', 'trứng gà', 'dòng sông'] },
        { id: 'p4_w_chimchich', word: 'chim chích', syllables: ['chim', 'chích'], focus: 'ich', stageId: 'vn_u3_s13', bookPage: 67, artKey: 'sparrow_bird', distractors: ['con ếch', 'trứng gà', 'cuốn sách'] },
        { id: 'p4_w_gialanh', word: 'giá lạnh', syllables: ['giá', 'lạnh'], focus: 'anh', stageId: 'vn_u3_s13', bookPage: 69, artKey: 'snowflake', distractors: ['trời nắng', 'buổi sáng', 'dòng sông'] },
        { id: 'p4_w_benhvien', word: 'bệnh viện', syllables: ['bệnh', 'viện'], focus: 'ênh', stageId: 'vn_u3_s13', bookPage: 69, artKey: 'hospital', distractors: ['gia đình', 'buổi sáng', 'đồng hồ'] },
        { id: 'p4_w_giadinh', word: 'gia đình', syllables: ['gia', 'đình'], focus: 'inh', stageId: 'vn_u3_s13', bookPage: 69, artKey: 'family', distractors: ['bệnh viện', 'nâng niu', 'trời nắng'] },
        { id: 'p4_w_buoisang', word: 'buổi sáng', syllables: ['buổi', 'sáng'], focus: 'ang', stageId: 'vn_u3_s13', bookPage: 71, artKey: 'sunrise', distractors: ['trời nắng', 'giá lạnh', 'đồng hồ'] },
        { id: 'p4_w_troinang', word: 'trời nắng', syllables: ['trời', 'nắng'], focus: 'ăng', stageId: 'vn_u3_s13', bookPage: 71, artKey: 'sun', distractors: ['buổi sáng', 'giá lạnh', 'dòng sông'] },
        { id: 'p4_w_nangniu', word: 'nâng niu', syllables: ['nâng', 'niu'], focus: 'âng', stageId: 'vn_u3_s13', bookPage: 71, artKey: 'grandma_baby', distractors: ['gia đình', 'cuốn sách', 'trứng gà'] },
        { id: 'p4_w_dongsong', word: 'dòng sông', syllables: ['dòng', 'sông'], focus: 'ong', stageId: 'vn_u3_s13', bookPage: 72, artKey: 'river_flow', distractors: ['đồng hồ', 'thùng nước', 'trời nắng'] },
        { id: 'p4_w_dongho', word: 'đồng hồ', syllables: ['đồng', 'hồ'], focus: 'ông', stageId: 'vn_u3_s13', bookPage: 72, artKey: 'clock', distractors: ['dòng sông', 'thùng nước', 'cuốn sách'] },
        { id: 'p4_w_thungnuoc', word: 'thùng nước', syllables: ['thùng', 'nước'], focus: 'ung', stageId: 'vn_u3_s13', bookPage: 72, artKey: 'water_bucket', distractors: ['dòng sông', 'đồng hồ', 'trứng gà'] },
        { id: 'p4_w_trungga', word: 'trứng gà', syllables: ['trứng', 'gà'], focus: 'ưng', stageId: 'vn_u3_s13', bookPage: 73, artKey: 'egg', distractors: ['con ếch', 'chim chích', 'thùng nước'] }
    ];

    // Mini-game Luật 2 Dấu Vần Tắc (c, t, p, ch) & Luật Âm Cuối ch/c, nh/ng (24 câu Chặng 12–13 & Kiểm tra 3!)
    const SPELLING_RULES_P4 = [
        /* --- Nhóm 1: Chọn đủ 2 Dấu hợp lệ (Sắc & Nặng) trên 6 mũ dấu (ruleVariant: 'pick_two_tones') --- */
        {
            id: 'p4_sr_twotones_ot', ruleKey: 'stop_two_tones', ruleVariant: 'pick_two_tones',
            ruleTitle: 'Luật 2 dấu vần tắc (đuôi t)',
            ruleHint: 'Vần kết thúc bằng c, t, p, ch CHỈ đi cùng 2 dấu: Sắc (ốt) và Nặng (ột)!',
            targetRime: 'ôt', codaLabel: 't',
            sampleForms: { sac: 'ốt', nang: 'ột' },
            fullWord: 'ốt / ột', displaySolvedText: 'ốt (Sắc) • ột (Nặng)',
            correctChoices: ['sac', 'nang'], choices: ['sac', 'nang'],
            promptBanner: '🔒 Luật 2 dấu vần tắc: Vần "ôt" ghép được với 2 dấu nào trong 6 dấu dưới đây?',
            promptSpeech: 'Luật hai dấu vần tắc: Vần ôt kết thúc bằng âm t chỉ đi với hai dấu nào? Bé chọn đủ hai dấu nhé!',
            artKey: 'carrot', stageId: 'vn_u3_s12', bookPage: 59
        },
        {
            id: 'p4_sr_twotones_ap', ruleKey: 'stop_two_tones', ruleVariant: 'pick_two_tones',
            ruleTitle: 'Luật 2 dấu vần tắc (đuôi p)',
            ruleHint: 'Vần "ăp" đuôi p CHỈ đi cùng 2 dấu: Sắc (ắp) và Nặng (ặp)!',
            targetRime: 'ăp', codaLabel: 'p',
            sampleForms: { sac: 'ắp', nang: 'ặp' },
            fullWord: 'ắp / ặp', displaySolvedText: 'ắp (Sắc) • ặp (Nặng)',
            correctChoices: ['sac', 'nang'], choices: ['sac', 'nang'],
            promptBanner: '🔒 Luật 2 dấu vần tắc: Vần "ăp" ghép được với 2 dấu nào?',
            promptSpeech: 'Vần ăp kết thúc bằng âm p chỉ đi với hai dấu nào? Bé chọn đủ hai dấu nhé!',
            artKey: 'backpack', stageId: 'vn_u3_s12', bookPage: 63
        },
        {
            id: 'p4_sr_twotones_oc', ruleKey: 'stop_two_tones', ruleVariant: 'pick_two_tones',
            ruleTitle: 'Luật 2 dấu vần tắc (đuôi c)',
            ruleHint: 'Vần "ôc" đuôi c CHỈ đi cùng 2 dấu: Sắc (ốc) và Nặng (ộc)!',
            targetRime: 'ôc', codaLabel: 'c',
            sampleForms: { sac: 'ốc', nang: 'ộc' },
            fullWord: 'ốc / ộc', displaySolvedText: 'ốc (Sắc) • ộc (Nặng)',
            correctChoices: ['sac', 'nang'], choices: ['sac', 'nang'],
            promptBanner: '🔒 Phá bùa vần tắc: Vần "ôc" chỉ đội được 2 chiếc mũ dấu nào?',
            promptSpeech: 'Vần ôc kết thúc bằng âm c chỉ đi với hai dấu nào? Bé chạm chọn đủ hai dấu nhé!',
            artKey: 'milk', stageId: 'vn_u3_s12', bookPage: 56
        },
        {
            id: 'p4_sr_twotones_at', ruleKey: 'stop_two_tones', ruleVariant: 'pick_two_tones',
            ruleTitle: 'Luật 2 dấu vần tắc (đuôi t)',
            ruleHint: 'Vần "at" đuôi t CHỈ đi cùng 2 dấu: Sắc (át) và Nặng (ạt)!',
            targetRime: 'at', codaLabel: 't',
            sampleForms: { sac: 'át', nang: 'ạt' },
            fullWord: 'át / ạt', displaySolvedText: 'át (Sắc) • ạt (Nặng)',
            correctChoices: ['sac', 'nang'], choices: ['sac', 'nang'],
            promptBanner: '🔒 Luật 2 dấu vần tắc: Chọn đủ 2 dấu hợp lệ cho vần "at"!',
            promptSpeech: 'Vần at kết thúc bằng âm t chỉ đi với hai dấu nào? Bé chọn đủ hai dấu nhé!',
            artKey: 'wind', stageId: 'vn_u3_s12', bookPage: 59
        },
        {
            id: 'p4_sr_twotones_ep', ruleKey: 'stop_two_tones', ruleVariant: 'pick_two_tones',
            ruleTitle: 'Luật 2 dấu vần tắc (đuôi p)',
            ruleHint: 'Vần "ep" đuôi p CHỈ đi cùng 2 dấu: Sắc (ép) và Nặng (ẹp)!',
            targetRime: 'ep', codaLabel: 'p',
            sampleForms: { sac: 'ép', nang: 'ẹp' },
            fullWord: 'ép / ẹp', displaySolvedText: 'ép (Sắc) • ẹp (Nặng)',
            correctChoices: ['sac', 'nang'], choices: ['sac', 'nang'],
            promptBanner: '🔒 Luật 2 dấu vần tắc: Chọn đủ 2 dấu hợp lệ cho vần "ep"!',
            promptSpeech: 'Vần ep kết thúc bằng âm p chỉ đi với hai dấu nào? Bé chọn đủ hai dấu nhé!',
            artKey: 'sandal', stageId: 'vn_u3_s12', bookPage: 63
        },
        {
            id: 'p4_sr_twotones_ach', ruleKey: 'stop_two_tones', ruleVariant: 'pick_two_tones',
            ruleTitle: 'Luật 2 dấu vần tắc (đuôi ch)',
            ruleHint: 'Vần "ach" đuôi ch (tr. 66) CHỈ đi cùng 2 dấu: Sắc (ách) và Nặng (ạch)!',
            targetRime: 'ach', codaLabel: 'ch',
            sampleForms: { sac: 'ách', nang: 'ạch' },
            fullWord: 'ách / ạch', displaySolvedText: 'ách (Sắc) • ạch (Nặng)',
            correctChoices: ['sac', 'nang'], choices: ['sac', 'nang'],
            promptBanner: '🔒 Luật 2 dấu đuôi ch: Chọn đủ 2 dấu hợp lệ cho vần "ach"!',
            promptSpeech: 'Vần ach kết thúc bằng đuôi ch chỉ đi với hai dấu nào? Bé chọn đủ hai dấu nhé!',
            artKey: 'books', stageId: 'vn_u3_s13', bookPage: 66
        },
        {
            id: 'p4_sr_twotones_ech', ruleKey: 'stop_two_tones', ruleVariant: 'pick_two_tones',
            ruleTitle: 'Luật 2 dấu vần tắc (đuôi ch)',
            ruleHint: 'Vần "êch" đuôi ch (tr. 66) CHỈ đi cùng 2 dấu: Sắc (ếch) và Nặng (ệch)!',
            targetRime: 'êch', codaLabel: 'ch',
            sampleForms: { sac: 'ếch', nang: 'ệch' },
            fullWord: 'ếch / ệch', displaySolvedText: 'ếch (Sắc) • ệch (Nặng)',
            correctChoices: ['sac', 'nang'], choices: ['sac', 'nang'],
            promptBanner: '🔒 Luật 2 dấu đuôi ch: Chọn đủ 2 dấu hợp lệ cho vần "êch"!',
            promptSpeech: 'Vần êch kết thúc bằng đuôi ch chỉ đi với hai dấu nào? Bé chọn đủ hai dấu nhé!',
            artKey: 'frog', stageId: 'vn_u3_s13', bookPage: 66
        },
        {
            id: 'p4_sr_twotones_ich', ruleKey: 'stop_two_tones', ruleVariant: 'pick_two_tones',
            ruleTitle: 'Luật 2 dấu vần tắc (đuôi ch)',
            ruleHint: 'Vần "ich" đuôi ch (tr. 66) CHỈ đi cùng 2 dấu: Sắc (ích) và Nặng (ịch)!',
            targetRime: 'ich', codaLabel: 'ch',
            sampleForms: { sac: 'ích', nang: 'ịch' },
            fullWord: 'ích / ịch', displaySolvedText: 'ích (Sắc) • ịch (Nặng)',
            correctChoices: ['sac', 'nang'], choices: ['sac', 'nang'],
            promptBanner: '🔒 Luật 2 dấu đuôi ch: Chọn đủ 2 dấu hợp lệ cho vần "ich"!',
            promptSpeech: 'Vần ich kết thúc bằng đuôi ch chỉ đi với hai dấu nào? Bé chọn đủ hai dấu nhé!',
            artKey: 'sparrow_bird', stageId: 'vn_u3_s13', bookPage: 66
        },

        /* --- Nhóm 2: Phá bùa dấu giả Phù Thủy (chọn tiếng đúng luật 2 dấu vần tắc!) --- */
        {
            id: 'p4_sr_valid_coc', ruleKey: 'stop_valid',
            ruleTitle: 'Phá bùa dấu giả (đuôi c)',
            ruleHint: 'Vần tắc đuôi c KHÔNG đi với huyền, hỏi, ngã — chỉ có "cốc" (dấu Sắc) là đúng!',
            promptTemplate: '_ sữa', fullWord: 'cốc sữa', displaySolvedText: 'cốc sữa ✅',
            correctChoice: 'cốc', choices: ['cốc', 'cồc', 'cổc', 'cỗc'],
            promptBanner: '🧙‍♀️ Cô Phù Thủy thả 3 tiếng sai dấu! Chọn đúng tiếng viết ĐÚNG luật 2 dấu!',
            promptSpeech: 'Chọn tiếng viết đúng luật hai dấu vần tắc để tạo thành từ cốc sữa nhé!',
            artKey: 'milk', stageId: 'vn_u3_s12', bookPage: 58
        },
        {
            id: 'p4_sr_valid_vit', ruleKey: 'stop_valid',
            ruleTitle: 'Phá bùa dấu giả (đuôi t)',
            ruleHint: 'Vần tắc đuôi t CHỈ đi với dấu Sắc hoặc Nặng — chỉ có "vịt" (dấu Nặng) là đúng!',
            promptTemplate: '_ con', fullWord: 'vịt con', displaySolvedText: 'vịt con ✅',
            correctChoice: 'vịt', choices: ['vịt', 'vìt', 'vỉt', 'vĩt'],
            promptBanner: '🧙‍♀️ Loại bỏ 3 tiếng bị bùa sai dấu! Chọn tiếng đúng luật 2 dấu!',
            promptSpeech: 'Chọn tiếng viết đúng luật hai dấu vần tắc để tạo thành từ vịt con nhé!',
            artKey: 'chick', stageId: 'vn_u3_s12', bookPage: 62
        },
        {
            id: 'p4_sr_valid_dep', ruleKey: 'stop_valid',
            ruleTitle: 'Phá bùa dấu giả (đuôi p)',
            ruleHint: 'Vần tắc đuôi p CHỈ đi với dấu Sắc hoặc Nặng — chỉ có "dép" (dấu Sắc) là đúng!',
            promptTemplate: 'đôi _', fullWord: 'đôi dép', displaySolvedText: 'đôi dép ✅',
            correctChoice: 'dép', choices: ['dép', 'dèp', 'dẻp', 'dẽp'],
            promptBanner: '🧙‍♀️ Phá bùa dấu giả! Đuôi p chỉ đi với dấu Sắc hoặc Nặng!',
            promptSpeech: 'Chọn tiếng viết đúng luật hai dấu vần tắc để tạo thành từ đôi dép nhé!',
            artKey: 'sandal', stageId: 'vn_u3_s12', bookPage: 64
        },
        {
            id: 'p4_sr_valid_but', ruleKey: 'stop_valid',
            ruleTitle: 'Phá bùa dấu giả (đuôi t)',
            ruleHint: 'Đuôi t chỉ đi với Sắc hoặc Nặng — "bút" (dấu Sắc) là đúng!',
            promptTemplate: '_ chì', fullWord: 'bút chì', displaySolvedText: 'bút chì ✅',
            correctChoice: 'bút', choices: ['bút', 'bùt', 'bủt', 'bũt'],
            promptBanner: '🛡️ Chọn tiếng viết đúng luật 2 dấu vần tắc!',
            promptSpeech: 'Chọn tiếng đúng luật hai dấu để tạo thành từ bút chì nhé!',
            artKey: 'pencil', stageId: 'vn_u3_s12', bookPage: 62
        },
        {
            id: 'p4_sr_valid_muc', ruleKey: 'stop_valid',
            ruleTitle: 'Phá bùa dấu giả (đuôi c)',
            ruleHint: 'Đuôi c chỉ đi với Sắc hoặc Nặng — "mực" (dấu Nặng) là đúng!',
            promptTemplate: 'lọ _', fullWord: 'lọ mực', displaySolvedText: 'lọ mực ✅',
            correctChoice: 'mực', choices: ['mực', 'mừc', 'mửc', 'mữc'],
            promptBanner: '🛡️ Chọn tiếng viết đúng luật 2 dấu vần tắc!',
            promptSpeech: 'Chọn tiếng đúng luật hai dấu để tạo thành từ lọ mực nhé!',
            artKey: 'ink_bottle', stageId: 'vn_u3_s12', bookPage: 58
        },
        {
            id: 'p4_sr_valid_cap', ruleKey: 'stop_valid',
            ruleTitle: 'Phá bùa dấu giả (đuôi p)',
            ruleHint: 'Đuôi p chỉ đi với Sắc hoặc Nặng — "cặp" (dấu Nặng) là đúng!',
            promptTemplate: '_ sách', fullWord: 'cặp sách', displaySolvedText: 'cặp sách ✅',
            correctChoice: 'cặp', choices: ['cặp', 'cằp', 'cẳp', 'cẵp'],
            promptBanner: '🛡️ Chọn tiếng viết đúng luật 2 dấu vần tắc!',
            promptSpeech: 'Chọn tiếng đúng luật hai dấu để tạo thành từ cặp sách nhé!',
            artKey: 'backpack', stageId: 'vn_u3_s12', bookPage: 64
        },
        {
            id: 'p4_sr_valid_ech', ruleKey: 'stop_valid',
            ruleTitle: 'Phá bùa dấu giả (đuôi ch)',
            ruleHint: 'Vần tắc đuôi ch (ach, êch, ich) CHỈ đi với dấu Sắc hoặc Nặng — "ếch" đúng!',
            promptTemplate: 'con _', fullWord: 'con ếch', displaySolvedText: 'con ếch ✅',
            correctChoice: 'ếch', choices: ['ếch', 'ềch', 'ểch', 'ễch'],
            promptBanner: '🧙‍♀️ Phá bùa dấu giả đuôi ch! Chọn tiếng viết đúng luật 2 dấu!',
            promptSpeech: 'Chọn tiếng viết đúng luật hai dấu đuôi ch để tạo thành từ con ếch nhé!',
            artKey: 'frog', stageId: 'vn_u3_s13', bookPage: 67
        },
        {
            id: 'p4_sr_valid_sach', ruleKey: 'stop_valid',
            ruleTitle: 'Phá bùa dấu giả (đuôi ch)',
            ruleHint: 'Vần "ach" đuôi ch chỉ có dấu Sắc (sách) hoặc Nặng (sạch)!',
            promptTemplate: 'cuốn _', fullWord: 'cuốn sách', displaySolvedText: 'cuốn sách ✅',
            correctChoice: 'sách', choices: ['sách', 'sàch', 'sảch', 'sãch'],
            promptBanner: '🛡️ Chọn tiếng viết đúng luật 2 dấu đuôi ch!',
            promptSpeech: 'Chọn tiếng viết đúng luật hai dấu đuôi ch để tạo thành từ cuốn sách nhé!',
            artKey: 'books', stageId: 'vn_u3_s13', bookPage: 67
        },

        /* --- Nhóm 3: Chọn đúng âm cuối tắc c/t/p & phân biệt ch/c, nh/ng --- */
        {
            id: 'p4_sr_coda_but', ruleKey: 'coda_ctp',
            ruleTitle: 'Phân biệt âm cuối c / t / p',
            ruleHint: 'Nghe tiếng "bút" → kết thúc bằng âm cuối t (bút chì)!',
            promptTemplate: 'bú_ chì', fullWord: 'bút chì',
            correctChoice: 't', choices: ['c', 't', 'p'],
            artKey: 'pencil', stageId: 'vn_u3_s12', bookPage: 62
        },
        {
            id: 'p4_sr_coda_coc', ruleKey: 'coda_ctp',
            ruleTitle: 'Phân biệt âm cuối c / t / p',
            ruleHint: 'Nghe tiếng "cốc" → kết thúc bằng âm cuối c (cốc sữa)!',
            promptTemplate: 'cố_ sữa', fullWord: 'cốc sữa',
            correctChoice: 'c', choices: ['c', 't', 'p'],
            artKey: 'milk', stageId: 'vn_u3_s12', bookPage: 58
        },
        {
            id: 'p4_sr_coda_dep', ruleKey: 'coda_ctp',
            ruleTitle: 'Phân biệt âm cuối c / t / p',
            ruleHint: 'Nghe tiếng "dép" khép môi → kết thúc bằng âm cuối p (đôi dép)!',
            promptTemplate: 'đôi dé_', fullWord: 'đôi dép',
            correctChoice: 'p', choices: ['c', 't', 'p'],
            artKey: 'sandal', stageId: 'vn_u3_s12', bookPage: 64
        },
        {
            id: 'p4_sr_coda_xanh', ruleKey: 'coda_nhng',
            ruleTitle: 'Phân biệt âm cuối nh / ng',
            ruleHint: 'Nhóm nh đi với a, ê, i (xanh, đình) — còn o, ô, u, ư, ă, â đi với ng!',
            promptTemplate: 'lá xa_', fullWord: 'lá xanh',
            correctChoice: 'nh', choices: ['nh', 'ng'],
            artKey: 'leaf', stageId: 'vn_u3_s13', bookPage: 69
        },
        {
            id: 'p4_sr_coda_dinh', ruleKey: 'coda_nhng',
            ruleTitle: 'Phân biệt âm cuối nh / ng',
            ruleHint: 'Sau nguyên âm i, dùng đuôi nh → gia đình (không viết đìng)!',
            promptTemplate: 'gia đì_', fullWord: 'gia đình',
            correctChoice: 'nh', choices: ['nh', 'ng'],
            artKey: 'family', stageId: 'vn_u3_s13', bookPage: 69
        },
        {
            id: 'p4_sr_coda_dongho', ruleKey: 'coda_nhng',
            ruleTitle: 'Phân biệt âm cuối nh / ng',
            ruleHint: 'Sau nguyên âm ô, LUÔN dùng đuôi ng → đồng hồ (nh không đi với ô)!',
            promptTemplate: 'đồ_ hồ', fullWord: 'đồng hồ',
            correctChoice: 'ng', choices: ['nh', 'ng'],
            artKey: 'clock', stageId: 'vn_u3_s13', bookPage: 72
        },
        {
            id: 'p4_sr_coda_trung', ruleKey: 'coda_nhng',
            ruleTitle: 'Phân biệt âm cuối nh / ng',
            ruleHint: 'Sau nguyên âm ư, LUÔN dùng đuôi ng → trứng gà (nh không đi với ư)!',
            promptTemplate: 'trứ_ gà', fullWord: 'trứng gà',
            correctChoice: 'ng', choices: ['nh', 'ng'],
            artKey: 'egg', stageId: 'vn_u3_s13', bookPage: 73
        },
        {
            id: 'p4_sr_coda_sach', ruleKey: 'coda_chc',
            ruleTitle: 'Phân biệt âm cuối ch / c',
            ruleHint: 'Cuốn sách dùng vần ach (đuôi ch chỉ đi với a, ê, i)!',
            promptTemplate: 'cuốn sá_', fullWord: 'cuốn sách',
            correctChoice: 'ch', choices: ['ch', 'c'],
            artKey: 'books', stageId: 'vn_u3_s13', bookPage: 67
        }
    ];

    // 36 câu luyện đọc & điền từ Phần 4 (Chặng 11, 12, 13)
    const SENTENCES_P4 = [
        // Chặng 11: Vần đóng vang n, m (20 câu từ VN_PHAN4_TR46_73.md §2)
        { id: 'p4_s_bango', text: 'Cái bàn gỗ mới.', words: ['Cái', 'bàn', 'gỗ', 'mới.'], blankIdx: 1, blankAnswer: 'bàn', blankDistractors: ['bạn', 'bán'], stageId: 'vn_u3_s11', bookPage: 47, artKey: 'wood_table' },
        { id: 'p4_s_conran', text: 'Con rắn bò qua bãi cỏ.', words: ['Con', 'rắn', 'bò', 'qua', 'bãi', 'cỏ.'], blankIdx: 1, blankAnswer: 'rắn', blankDistractors: ['khăn', 'trăn'], stageId: 'vn_u3_s11', bookPage: 47, artKey: 'snake' },
        { id: 'p4_s_quattran', text: 'Quạt trần quay vù vù.', words: ['Quạt', 'trần', 'quay', 'vù', 'vù.'], blankIdx: 1, blankAnswer: 'trần', blankDistractors: ['sân', 'chân'], stageId: 'vn_u3_s11', bookPage: 47, artKey: 'ceiling_fan' },
        { id: 'p4_s_aolen', text: 'Mẹ mua áo len đỏ.', words: ['Mẹ', 'mua', 'áo', 'len', 'đỏ.'], blankIdx: 3, blankAnswer: 'len', blankDistractors: ['đèn', 'kèn'], stageId: 'vn_u3_s11', bookPage: 48, artKey: 'wool_sweater' },
        { id: 'p4_s_caynen', text: 'Cây nến đỏ lung linh.', words: ['Cây', 'nến', 'đỏ', 'lung', 'linh.'], blankIdx: 1, blankAnswer: 'nến', blankDistractors: ['nhện', 'bến'], stageId: 'vn_u3_s11', bookPage: 48, artKey: 'candle' },
        { id: 'p4_s_chuoichin', text: 'Nải chuối chín vàng.', words: ['Nải', 'chuối', 'chín', 'vàng.'], blankIdx: 2, blankAnswer: 'chín', blankDistractors: ['nhìn', 'mịn'], stageId: 'vn_u3_s11', bookPage: 48, artKey: 'banana' },
        { id: 'p4_s_thoison', text: 'Mẹ có thỏi son đỏ.', words: ['Mẹ', 'có', 'thỏi', 'son', 'đỏ.'], blankIdx: 3, blankAnswer: 'son', blankDistractors: ['nón', 'con'], stageId: 'vn_u3_s11', bookPage: 49, artKey: 'lipstick' },
        { id: 'p4_s_onbai', text: 'Bé ngồi ôn bài.', words: ['Bé', 'ngồi', 'ôn', 'bài.'], blankIdx: 2, blankAnswer: 'ôn', blankDistractors: ['bốn', 'trốn'], stageId: 'vn_u3_s11', bookPage: 49, artKey: 'book' },
        { id: 'p4_s_conlon', text: 'Con lợn hồng béo tròn.', words: ['Con', 'lợn', 'hồng', 'béo', 'tròn.'], blankIdx: 1, blankAnswer: 'lợn', blankDistractors: ['lớn', 'sơn'], stageId: 'vn_u3_s11', bookPage: 49, artKey: 'pig' },
        { id: 'p4_s_congiun', text: 'Con giun đất bò chậm.', words: ['Con', 'giun', 'đất', 'bò', 'chậm.'], blankIdx: 1, blankAnswer: 'giun', blankDistractors: ['bún', 'bùn'], stageId: 'vn_u3_s11', bookPage: 50, artKey: 'worm' },
        { id: 'p4_s_quacam', text: 'Quả cam ngọt quá.', words: ['Quả', 'cam', 'ngọt', 'quá.'], blankIdx: 1, blankAnswer: 'cam', blankDistractors: ['tám', 'làm'], stageId: 'vn_u3_s11', bookPage: 52, artKey: 'orange' },
        { id: 'p4_s_contam', text: 'Con tằm ăn lá dâu.', words: ['Con', 'tằm', 'ăn', 'lá', 'dâu.'], blankIdx: 1, blankAnswer: 'tằm', blankDistractors: ['tắm', 'nằm'], stageId: 'vn_u3_s11', bookPage: 52, artKey: 'silkworm' },
        { id: 'p4_s_caynam', text: 'Cây nấm mọc sau mưa.', words: ['Cây', 'nấm', 'mọc', 'sau', 'mưa.'], blankIdx: 1, blankAnswer: 'nấm', blankDistractors: ['mầm', 'mâm'], stageId: 'vn_u3_s11', bookPage: 52, artKey: 'mushroom' },
        { id: 'p4_s_quekem', text: 'Bé thích ăn que kem.', words: ['Bé', 'thích', 'ăn', 'que', 'kem.'], blankIdx: 4, blankAnswer: 'kem.', blankDistractors: ['xem.', 'tem.'], stageId: 'vn_u3_s11', bookPage: 53, artKey: 'ice_cream' },
        { id: 'p4_s_saodem', text: 'Sao đêm sáng lấp lánh.', words: ['Sao', 'đêm', 'sáng', 'lấp', 'lánh.'], blankIdx: 1, blankAnswer: 'đêm', blankDistractors: ['đếm', 'mềm'], stageId: 'vn_u3_s11', bookPage: 53, artKey: 'moon' },
        { id: 'p4_s_conchim', text: 'Con chim hót líu lo.', words: ['Con', 'chim', 'hót', 'líu', 'lo.'], blankIdx: 1, blankAnswer: 'chim', blankDistractors: ['tìm', 'tím'], stageId: 'vn_u3_s11', bookPage: 53, artKey: 'bird' },
        { id: 'p4_s_ongnhom', text: 'Bé nhìn qua ống nhòm.', words: ['Bé', 'nhìn', 'qua', 'ống', 'nhòm.'], blankIdx: 4, blankAnswer: 'nhòm.', blankDistractors: ['xóm.', 'đóm.'], stageId: 'vn_u3_s11', bookPage: 54, artKey: 'binoculars' },
        { id: 'p4_s_chomchom', text: 'Quả chôm chôm đỏ rực.', words: ['Quả', 'chôm', 'chôm', 'đỏ', 'rực.'], blankIdx: 1, blankAnswer: 'chôm', blankDistractors: ['tôm', 'cốm'], stageId: 'vn_u3_s11', bookPage: 54, artKey: 'rambutan' },
        { id: 'p4_s_batcom', text: 'Bát cơm nóng thơm lừng.', words: ['Bát', 'cơm', 'nóng', 'thơm', 'lừng.'], blankIdx: 1, blankAnswer: 'cơm', blankDistractors: ['sớm', 'rơm'], stageId: 'vn_u3_s11', bookPage: 54, artKey: 'rice' },
        { id: 'p4_s_tomhum', text: 'Con tôm hùm to ghê!', words: ['Con', 'tôm', 'hùm', 'to', 'ghê!'], blankIdx: 2, blankAnswer: 'hùm', blankDistractors: ['chùm', 'chum'], stageId: 'vn_u3_s11', bookPage: 55, artKey: 'lobster' },

        // Chặng 12: Vần đóng tắc c, t, p (8 câu)
        { id: 'p4_s_cocsua', text: 'Bé uống cốc sữa nóng.', words: ['Bé', 'uống', 'cốc', 'sữa', 'nóng.'], blankIdx: 2, blankAnswer: 'cốc', blankDistractors: ['gốc', 'ốc'], stageId: 'vn_u3_s12', bookPage: 58, artKey: 'milk' },
        { id: 'p4_s_hoacuc', text: 'Hoa cúc vàng nở rực rỡ.', words: ['Hoa', 'cúc', 'vàng', 'nở', 'rực', 'rỡ.'], blankIdx: 1, blankAnswer: 'cúc', blankDistractors: ['trúc', 'mực'], stageId: 'vn_u3_s12', bookPage: 58, artKey: 'daisy' },
        { id: 'p4_s_carot', text: 'Chú thỏ thích ăn cà rốt.', words: ['Chú', 'thỏ', 'thích', 'ăn', 'cà', 'rốt.'], blankIdx: 5, blankAnswer: 'rốt.', blankDistractors: ['ớt.', 'bột.'], stageId: 'vn_u3_s12', bookPage: 61, artKey: 'carrot' },
        { id: 'p4_s_vitcon', text: 'Đàn vịt con bơi dưới hồ.', words: ['Đàn', 'vịt', 'con', 'bơi', 'dưới', 'hồ.'], blankIdx: 1, blankAnswer: 'vịt', blankDistractors: ['vẹt', 'mít'], stageId: 'vn_u3_s12', bookPage: 62, artKey: 'chick' },
        { id: 'p4_s_butchi', text: 'Bé cầm bút chì tập vẽ.', words: ['Bé', 'cầm', 'bút', 'chì', 'tập', 'vẽ.'], blankIdx: 2, blankAnswer: 'bút', blankDistractors: ['mứt', 'cút'], stageId: 'vn_u3_s12', bookPage: 62, artKey: 'pencil' },
        { id: 'p4_s_capsach', text: 'Bé đeo cặp sách đến lớp.', words: ['Bé', 'đeo', 'cặp', 'sách', 'đến', 'lớp.'], blankIdx: 2, blankAnswer: 'cặp', blankDistractors: ['bắp', 'nắp'], stageId: 'vn_u3_s12', bookPage: 64, artKey: 'backpack' },
        { id: 'p4_s_doidep', text: 'Đôi dép mới thật đẹp.', words: ['Đôi', 'dép', 'mới', 'thật', 'đẹp.'], blankIdx: 1, blankAnswer: 'dép', blankDistractors: ['bếp', 'kẹp'], stageId: 'vn_u3_s12', bookPage: 64, artKey: 'sandal' },
        { id: 'p4_s_bupbe', text: 'Bé chơi cùng búp bê xinh.', words: ['Bé', 'chơi', 'cùng', 'búp', 'bê', 'xinh.'], blankIdx: 3, blankAnswer: 'búp', blankDistractors: ['cúp', 'lốp'], stageId: 'vn_u3_s12', bookPage: 65, artKey: 'doll' },

        // Chặng 13: Vần đóng đuôi ghép ch, nh, ng (8 câu)
        { id: 'p4_s_cuonsach', text: 'Bé đọc cuốn sách hay.', words: ['Bé', 'đọc', 'cuốn', 'sách', 'hay.'], blankIdx: 3, blankAnswer: 'sách', blankDistractors: ['sạch', 'gạch'], stageId: 'vn_u3_s13', bookPage: 67, artKey: 'books' },
        { id: 'p4_s_conech', text: 'Con ếch ngồi trên lá sen.', words: ['Con', 'ếch', 'ngồi', 'trên', 'lá', 'sen.'], blankIdx: 1, blankAnswer: 'ếch', blankDistractors: ['chích', 'lịch'], stageId: 'vn_u3_s13', bookPage: 67, artKey: 'frog' },
        { id: 'p4_s_chimchich', text: 'Chim chích bông bắt sâu.', words: ['Chim', 'chích', 'bông', 'bắt', 'sâu.'], blankIdx: 1, blankAnswer: 'chích', blankDistractors: ['thích', 'đích'], stageId: 'vn_u3_s13', bookPage: 67, artKey: 'sparrow_bird' },
        { id: 'p4_s_giadinh', text: 'Gia đình bé rất vui vẻ.', words: ['Gia', 'đình', 'bé', 'rất', 'vui', 'vẻ.'], blankIdx: 1, blankAnswer: 'đình', blankDistractors: ['bình', 'kính'], stageId: 'vn_u3_s13', bookPage: 69, artKey: 'family' },
        { id: 'p4_s_buoisang', text: 'Buổi sáng trời trong xanh.', words: ['Buổi', 'sáng', 'trời', 'trong', 'xanh.'], blankIdx: 1, blankAnswer: 'sáng', blankDistractors: ['vàng', 'bảng'], stageId: 'vn_u3_s13', bookPage: 71, artKey: 'sunrise' },
        { id: 'p4_s_troinang', text: 'Trời nắng vàng rực rỡ.', words: ['Trời', 'nắng', 'vàng', 'rực', 'rỡ.'], blankIdx: 1, blankAnswer: 'nắng', blankDistractors: ['trắng', 'măng'], stageId: 'vn_u3_s13', bookPage: 71, artKey: 'sun' },
        { id: 'p4_s_dongho', text: 'Chiếc đồng hồ kêu tích tắc.', words: ['Chiếc', 'đồng', 'hồ', 'kêu', 'tích', 'tắc.'], blankIdx: 1, blankAnswer: 'đồng', blankDistractors: ['dòng', 'bông'], stageId: 'vn_u3_s13', bookPage: 72, artKey: 'clock' },
        { id: 'p4_s_trungga', text: 'Ổ gà có ba quả trứng.', words: ['Ổ', 'gà', 'có', 'ba', 'quả', 'trứng.'], blankIdx: 5, blankAnswer: 'trứng.', blankDistractors: ['rừng.', 'mừng.'], stageId: 'vn_u3_s13', bookPage: 73, artKey: 'egg' }
    ];

    // 🏆 Cổng Kiểm Tra Học phần 3 (vn_u3_assess — 12 câu cố định phủ 7 chuẩn đầu ra + Vòng Ôn Bổ Sung cam)
    const ASSESS_U3 = {
        items: [
            // 1. vn3_open_aiy: Vần mở đuôi a, i, y (tr. 33–40)
            { modeKey: 'vn_blend_syllable', assessmentCat: 'vn3_open_aiy', vnPayload: { text: 'cua', onset: 'c', rime: 'ua', base: 'cua', tone: 'ngang', artKey: 'crab', isRimeMode: true } },
            { modeKey: 'vn_word_to_pic', assessmentCat: 'vn3_open_aiy', vnPayload: { word: 'máy bay' } },
            // 2. vn3_open_ou: Vần mở đuôi o, u (tr. 41–45)
            { modeKey: 'vn_word_to_pic', assessmentCat: 'vn3_open_ou', vnPayload: { word: 'dưa hấu' } },
            { modeKey: 'vn_pic_to_word', assessmentCat: 'vn3_open_ou', vnPayload: { word: 'con cừu', artKey: 'sheep', distractors: ['con cầu', 'con cùi', 'chú mèo'], stageId: 'vn_u3_s10' } },
            // 3. vn3_close_nm: Vần đóng vang n, m (tr. 46–55)
            { modeKey: 'vn_blend_syllable', assessmentCat: 'vn3_close_nm', vnPayload: { text: 'nến', onset: 'n', rime: 'ên', base: 'nên', tone: 'sac', artKey: 'candle', isRimeMode: true } },
            { modeKey: 'vn_word_to_pic', assessmentCat: 'vn3_close_nm', vnPayload: { word: 'bát cơm' } },
            // 4. vn3_close_ctp: Vần đóng tắc c, t, p & Luật 2 dấu (tr. 56–65)
            { modeKey: 'vn_spelling_rule', assessmentCat: 'vn3_close_ctp', vnPayload: { id: 'p4_sr_twotones_ot' } },
            { modeKey: 'vn_word_to_pic', assessmentCat: 'vn3_close_ctp', vnPayload: { word: 'cà rốt' } },
            // 5. vn3_close_chnhng: Vần đóng đuôi ghép ch, nh, ng (tr. 66–73)
            { modeKey: 'vn_word_to_pic', assessmentCat: 'vn3_close_chnhng', vnPayload: { word: 'con ếch' } },
            { modeKey: 'vn_tone_match', assessmentCat: 'vn3_close_chnhng', vnPayload: { text: 'trứng', onset: 'tr', rime: 'ưng', base: 'trưng', tone: 'sac', artKey: 'egg', isRimeMode: true } },
            // 6. vn3_build_word: Xếp từ ghép chứa vần 2 chữ (tr. 46–73)
            { modeKey: 'vn_build_word', assessmentCat: 'vn3_build_word', vnPayload: { variant: 'arrange_word', word: 'cặp sách', syllables: ['cặp', 'sách'], artKey: 'backpack', stageId: 'vn_u3_s12' } },
            // 7. vn3_oral_story: Đọc thành tiếng đoạn truyện ngắn cùng Bố Mẹ (tr. 120–123)
            {
                modeKey: 'vn_read_aloud', assessmentCat: 'vn3_oral_story',
                vnPayload: {
                    storyTitle: 'Trích truyện Mèo dạy Hổ (tr. 121)',
                    text: 'Ngày xưa, Hổ nhờ Mèo dạy võ. Mèo thấy Hổ dữ, Mèo chỉ dạy cho Hổ vài thế võ nhỏ để tự vệ. Hổ nghĩ là tài đã cao.',
                    artKey: 'cat',
                    bookPage: 121,
                    isRimeMode: true
                }
            }
        ],
        practiceByCat: {
            vn3_open_aiy: [
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'cái loa' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'cà chua' } },
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'tàu thủy' } }
            ],
            vn3_open_ou: [
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'ngôi sao' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'túp lều' } }
            ],
            vn3_close_nm: [
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'cái bàn' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'con rắn' } },
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'quả cam' } }
            ],
            vn3_close_ctp: [
                { modeKey: 'vn_spelling_rule', vnPayload: { id: 'p4_sr_twotones_ap' } },
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'cốc sữa' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'đôi dép' } }
            ],
            vn3_close_chnhng: [
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'cuốn sách' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'gia đình' } },
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'trời nắng' } }
            ],
            vn3_build_word: [
                { modeKey: 'vn_build_word', vnPayload: { variant: 'arrange_word', word: 'chuối chín', syllables: ['chuối', 'chín'], artKey: 'banana', stageId: 'vn_u3_s11' } },
                { modeKey: 'vn_build_word', vnPayload: { variant: 'arrange_word', word: 'bút chì', syllables: ['bút', 'chì'], artKey: 'pencil', stageId: 'vn_u3_s12' } }
            ],
            vn3_oral_story: [
                {
                    modeKey: 'vn_read_aloud',
                    vnPayload: {
                        text: 'Bố lái xe qua cây cầu mới xây. Chú mèo mà trèo cây cau.',
                        artKey: 'cat',
                        bookPage: 122,
                        isRimeMode: true
                    }
                }
            ]
        }
    };

    VnDataRegistry.registerPart('p4', {
        vowels: [],
        consonants: [],
        rimes: RIMES_P4,
        words: WORDS_P4,
        spellingRules: SPELLING_RULES_P4,
        sentences: SENTENCES_P4,
        stories: [],
        assessments: {
            vn_u3_assess: ASSESS_U3
        }
    });
})();
