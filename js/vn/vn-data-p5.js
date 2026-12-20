/* =========================================================================
 * DỮ LIỆU TIẾNG VIỆT PHẦN 5 — HỌC PHẦN 4 (CHẶNG 14 → 15 + CỔNG TỐT NGHIỆP)
 * Nguồn: Tập Đánh Vần Tiếng Việt (Thanh Hương, NXB Hà Nội 2026)
 * Phạm vi: tr. 32, 74–99 (56 Vần phức 3–4 chữ cái: 21 vần nguyên âm đôi iê/ươ/uô
 *          + 35 vần âm đệm & hiếm [22 vần chính 75% / 13 vần hiếm 25%], đính chính tr.99 uêch/uênh/oong)
 *          + Cổng Tốt Nghiệp Tiếng Việt — Sẵn Sàng Lớp 1 (14 câu • 8 chuẩn • 4 Trụ cột)
 * ========================================================================= */
(function () {
    if (typeof VnDataRegistry === 'undefined') return;

    const SIX = ['ngang', 'sac', 'huyen', 'hoi', 'nga', 'nang'];
    const TWO = ['sac', 'nang'];
    const NO_NGA = ['ngang', 'sac', 'huyen', 'hoi', 'nang'];
    const FOUR_NH = ['ngang', 'sac', 'huyen', 'nang'];

    function buildToneForms(rime, allowedTones) {
        const forms = {};
        allowedTones.forEach(t => {
            forms[t] = (typeof VnSpeech !== 'undefined' && typeof VnSpeech.applyToneToSyllable === 'function')
                ? VnSpeech.applyToneToSyllable(rime, t)
                : rime;
        });
        return forms;
    }

    function makeRime(rime, nucleus, coda, groupCoda, bookPage, stageId, allowedTones, priority, keyword, words, ruleNote = null) {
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
            groupCoda,
            bookPage,
            readPage: bookPage,
            stageId,
            priority: priority || 'primary',
            allowedTones: [...allowedTones],
            toneForms: buildToneForms(rime, allowedTones),
            ruleNote: ruleNote || (allowedTones.length === 2 && ['c', 't', 'p', 'ch'].includes(coda)
                ? `Luật 2 dấu vần tắc (đuôi ${coda}): Vần "${rime}" CHỈ đi cùng dấu Sắc và dấu Nặng!`
                : null),
            keyword,
            words: mappedWords
        };
    }

    // 56 Vần Phức 3–4 chữ cái: Chặng 14 (21 vần iê/ươ/uô) + Chặng 15 (35 vần âm đệm: 22 chính + 13 hiếm)
    const RIMES_P5 = [
        /* ==================== CHẶNG 14: 21 VẦN NGUYÊN ÂM ĐÔI iê, ươ, uô (tr. 76–84) ==================== */
        // A. Nhóm iê (+ đối ứng yê tr. 32) — 7 vần (tr. 76–78)
        makeRime('iên', 'iê', 'n', 'iê', 77, 'vn_u4_s14', SIX, 'primary',
            { word: 'con kiến', targetSyllable: 'kiến', artKey: 'ant' },
            [
                { text: 'tiên', onset: 't', artKey: 'star' },
                { text: 'kiến', onset: 'k', artKey: 'ant' },
                { text: 'tiền', onset: 't', artKey: 'gift' },
                { text: 'biển', onset: 'b', artKey: 'ship_water' },
                { text: 'diễn', onset: 'd', artKey: 'circus' },
                { text: 'điện', onset: 'đ', artKey: 'lightning' }
            ]
        ),
        makeRime('iêng', 'iê', 'ng', 'iê', 77, 'vn_u4_s14', SIX, 'primary',
            { word: 'sầu riêng', targetSyllable: 'riêng', artKey: 'durian' },
            [
                { text: 'riêng', onset: 'r', artKey: 'durian' },
                { text: 'chiêng', onset: 'ch', artKey: 'drum' },
                { text: 'tiếng', onset: 't', artKey: 'megaphone' },
                { text: 'miếng', onset: 'm', artKey: 'watermelon' },
                { text: 'riềng', onset: 'r', artKey: 'turmeric' },
                { text: 'liệng', onset: 'l', artKey: 'bird' }
            ]
        ),
        makeRime('iêm', 'iê', 'm', 'iê', 77, 'vn_u4_s14', SIX, 'primary',
            { word: 'que diêm', targetSyllable: 'diêm', artKey: 'matchstick' },
            [
                { text: 'diêm', onset: 'd', artKey: 'matchstick' },
                { text: 'tiêm', onset: 't', artKey: 'nurse' },
                { text: 'kiếm', onset: 'k' },
                { text: 'niềm', onset: 'n' },
                { text: 'điểm', onset: 'đ', artKey: 'star' },
                { text: 'tiệm', onset: 't', artKey: 'house' }
            ]
        ),
        makeRime('iêc', 'iê', 'c', 'iê', 78, 'vn_u4_s14', TWO, 'primary',
            { word: 'rạp xiếc', targetSyllable: 'xiếc', artKey: 'circus' },
            [
                { text: 'xiếc', onset: 'x', artKey: 'circus' },
                { text: 'biếc', onset: 'b', artKey: 'leaf' },
                { text: 'tiệc', onset: 't', artKey: 'cake' },
                { text: 'việc', onset: 'v' }
            ]
        ),
        makeRime('iêp', 'iê', 'p', 'iê', 78, 'vn_u4_s14', TWO, 'primary',
            { word: 'tấm liếp', targetSyllable: 'liếp', artKey: 'bamboo_screen' },
            [
                { text: 'liếp', onset: 'l', artKey: 'bamboo_screen' },
                { text: 'tiếp', onset: 't' },
                { text: 'thiệp', onset: 'th', artKey: 'letter' },
                { text: 'hiệp', onset: 'h' }
            ]
        ),
        makeRime('iêt', 'iê', 't', 'iê', 78, 'vn_u4_s14', TWO, 'primary',
            { word: 'tập viết', targetSyllable: 'viết', artKey: 'writing' },
            [
                { text: 'viết', onset: 'v', artKey: 'writing' },
                { text: 'biết', onset: 'b', artKey: 'books' },
                { text: 'nhiệt', onset: 'nh', artKey: 'sun' },
                { text: 'biệt', onset: 'b' }
            ]
        ),
        makeRime('iêu', 'iê', 'u', 'iê', 78, 'vn_u4_s14', SIX, 'primary',
            { word: 'cái diều', targetSyllable: 'diều', artKey: 'kite' },
            [
                { text: 'siêu', onset: 's', artKey: 'star' },
                { text: 'chiếu', onset: 'ch', artKey: 'sun' },
                { text: 'diều', onset: 'd', artKey: 'kite' },
                { text: 'chiều', onset: 'ch', artKey: 'sunrise' },
                { text: 'hiểu', onset: 'h', artKey: 'books' },
                { text: 'hiệu', onset: 'h' }
            ]
        ),

        // B. Nhóm ươ — 8 vần (tr. 79–81)
        makeRime('ươc', 'ươ', 'c', 'ươ', 80, 'vn_u4_s14', TWO, 'primary',
            { word: 'vòi nước', targetSyllable: 'nước', artKey: 'faucet' },
            [
                { text: 'nước', onset: 'n', artKey: 'faucet' },
                { text: 'thước', onset: 'th', artKey: 'ruler' },
                { text: 'bước', onset: 'b', artKey: 'walking_kid' },
                { text: 'lược', onset: 'l' },
                { text: 'được', onset: 'đ', artKey: 'star' }
            ]
        ),
        makeRime('ươi', 'ươ', 'i', 'ươ', 80, 'vn_u4_s14', SIX, 'primary',
            { word: 'quả bưởi', targetSyllable: 'bưởi', artKey: 'pomelo' },
            [
                { text: 'tươi', onset: 't', artKey: 'flower' },
                { text: 'tưới', onset: 't', artKey: 'water_bucket' },
                { text: 'cười', onset: 'c', artKey: 'baby_bi' },
                { text: 'mười', onset: 'm' },
                { text: 'bưởi', onset: 'b', artKey: 'pomelo' },
                { text: 'cưỡi', onset: 'c', artKey: 'wood_horse' }
            ]
        ),
        makeRime('ươn', 'ươ', 'n', 'ươ', 80, 'vn_u4_s14', FOUR_NH, 'primary',
            { word: 'con lươn', targetSyllable: 'lươn', artKey: 'eel' },
            [
                { text: 'lươn', onset: 'l', artKey: 'eel' },
                { text: 'vươn', onset: 'v' },
                { text: 'vườn', onset: 'v', artKey: 'tree' },
                { text: 'lượn', onset: 'l', artKey: 'bird' },
                { text: 'vượn', onset: 'v', artKey: 'monkey' }
            ]
        ),
        makeRime('ươm', 'ươ', 'm', 'ươ', 80, 'vn_u4_s14', FOUR_NH, 'primary',
            { word: 'đàn bướm', targetSyllable: 'bướm', artKey: 'butterfly' },
            [
                { text: 'gươm', onset: 'g' },
                { text: 'bướm', onset: 'b', artKey: 'butterfly' },
                { text: 'cườm', onset: 'c' },
                { text: 'lượm', onset: 'l', artKey: 'harvest_tree' }
            ]
        ),
        makeRime('ương', 'ươ', 'ng', 'ươ', 81, 'vn_u4_s14', SIX, 'primary',
            { word: 'ngôi trường', targetSyllable: 'trường', artKey: 'school' },
            [
                { text: 'gương', onset: 'g' },
                { text: 'hướng', onset: 'h', artKey: 'sun' },
                { text: 'trường', onset: 'tr', artKey: 'school' },
                { text: 'đường', onset: 'đ', artKey: 'crossroads' },
                { text: 'thưởng', onset: 'th', artKey: 'trophy' },
                { text: 'tượng', onset: 't' }
            ]
        ),
        makeRime('ươp', 'ươ', 'p', 'ươ', 81, 'vn_u4_s14', TWO, 'primary',
            { word: 'quả mướp', targetSyllable: 'mướp', artKey: 'luffa_gourd' },
            [
                { text: 'mướp', onset: 'm', artKey: 'luffa_gourd' },
                { text: 'cướp', onset: 'c' },
                { text: 'nượp', onset: 'n' }
            ]
        ),
        makeRime('ươt', 'ươ', 't', 'ươ', 81, 'vn_u4_s14', TWO, 'primary',
            { word: 'lướt ván', targetSyllable: 'lướt', artKey: 'surfing' },
            [
                { text: 'lướt', onset: 'l', artKey: 'surfing' },
                { text: 'ướt', onset: '', artKey: 'rain' },
                { text: 'trượt', onset: 'tr', artKey: 'toys' },
                { text: 'vượt', onset: 'v', artKey: 'running' }
            ]
        ),
        makeRime('ươu', 'ươ', 'u', 'ươ', 81, 'vn_u4_s14', ['ngang', 'sac', 'nang'], 'primary',
            { word: 'con hươu', targetSyllable: 'hươu', artKey: 'giraffe' },
            [
                { text: 'hươu', onset: 'h', artKey: 'giraffe' },
                { text: 'bướu', onset: 'b' },
                { text: 'rượu', onset: 'r' }
            ]
        ),

        // C. Nhóm uô — 6 vần (tr. 82–84)
        makeRime('uôc', 'uô', 'c', 'uô', 83, 'vn_u4_s14', TWO, 'primary',
            { word: 'ngọn đuốc', targetSyllable: 'đuốc', artKey: 'torch' },
            [
                { text: 'đuốc', onset: 'đ', artKey: 'torch' },
                { text: 'thuốc', onset: 'th', artKey: 'hospital' },
                { text: 'guốc', onset: 'g', artKey: 'sandal' },
                { text: 'buộc', onset: 'b', artKey: 'bow' },
                { text: 'luộc', onset: 'l', artKey: 'pot' }
            ]
        ),
        makeRime('uôi', 'uô', 'i', 'uô', 83, 'vn_u4_s14', SIX, 'primary',
            { word: 'con muỗi', targetSyllable: 'muỗi', artKey: 'mosquito' },
            [
                { text: 'đuôi', onset: 'đ', artKey: 'cat' },
                { text: 'chuối', onset: 'ch', artKey: 'banana' },
                { text: 'suối', onset: 's', artKey: 'river_flow' },
                { text: 'ruồi', onset: 'r' },
                { text: 'tuổi', onset: 't', artKey: 'cake' },
                { text: 'muỗi', onset: 'm', artKey: 'mosquito' },
                { text: 'cuội', onset: 'c', artKey: 'moon' }
            ]
        ),
        makeRime('uôn', 'uô', 'n', 'uô', 83, 'vn_u4_s14', FOUR_NH, 'primary',
            { word: 'cuộn len', targetSyllable: 'cuộn', artKey: 'yarn' },
            [
                { text: 'luôn', onset: 'l' },
                { text: 'cuốn', onset: 'c', artKey: 'books' },
                { text: 'chuồn', onset: 'ch', artKey: 'butterfly' },
                { text: 'buồn', onset: 'b' },
                { text: 'cuộn', onset: 'c', artKey: 'yarn' }
            ]
        ),
        makeRime('uông', 'uô', 'ng', 'uô', 84, 'vn_u4_s14', SIX, 'primary',
            { word: 'quả chuông', targetSyllable: 'chuông', artKey: 'bell' },
            [
                { text: 'chuông', onset: 'ch', artKey: 'bell' },
                { text: 'vuông', onset: 'v' },
                { text: 'xuống', onset: 'x' },
                { text: 'chuồng', onset: 'ch', artKey: 'chicken' },
                { text: 'muỗng', onset: 'm', artKey: 'eat_baby' },
                { text: 'ruộng', onset: 'r', artKey: 'rice_plant' }
            ]
        ),
        makeRime('uôm', 'uô', 'm', 'uô', 84, 'vn_u4_s14', ['ngang', 'sac', 'huyen', 'nga', 'nang'], 'primary',
            { word: 'thuyền buồm', targetSyllable: 'buồm', artKey: 'ship' },
            [
                { text: 'chuôm', onset: 'ch', artKey: 'fish_pond' },
                { text: 'nhuốm', onset: 'nh' },
                { text: 'buồm', onset: 'b', artKey: 'ship' },
                { text: 'nhuộm', onset: 'nh' }
            ]
        ),
        makeRime('uôt', 'uô', 't', 'uô', 84, 'vn_u4_s14', TWO, 'primary',
            { word: 'chuột nhắt', targetSyllable: 'chuột', artKey: 'mouse' },
            [
                { text: 'buốt', onset: 'b', artKey: 'snowflake' },
                { text: 'suốt', onset: 's' },
                { text: 'chuột', onset: 'ch', artKey: 'mouse' },
                { text: 'ruột', onset: 'r', artKey: 'watermelon' }
            ]
        ),

        /* ==================== CHẶNG 15: 35 VẦN ÂM ĐỆM o/u & VẦN HIẾM (tr. 74–75, 85–99 — TRỌNG SỐ 75/25) ==================== */
        // A. Nhóm oe, uê, uâ (5 vần: 4 chính + 1 hiếm)
        makeRime('oe', 'oe', '', 'oe', 74, 'vn_u4_s15', NO_NGA, 'primary',
            { word: 'chích chòe', targetSyllable: 'chòe', artKey: 'magpie_robin' },
            [
                { text: 'xoe', onset: 'x', artKey: 'umbrella' },
                { text: 'khoe', onset: 'kh' },
                { text: 'chòe', onset: 'ch', artKey: 'magpie_robin' },
                { text: 'khỏe', onset: 'kh', artKey: 'running' }
            ]
        ),
        makeRime('uê', 'uê', '', 'uê', 75, 'vn_u4_s15', NO_NGA, 'primary',
            { word: 'hoa huệ', targetSyllable: 'huệ', artKey: 'tuberose' },
            [
                { text: 'thuê', onset: 'th' },
                { text: 'huế', onset: 'h', artKey: 'old_town' },
                { text: 'huề', onset: 'h' },
                { text: 'huệ', onset: 'h', artKey: 'tuberose' }
            ]
        ),
        makeRime('uân', 'uâ', 'n', 'uâ', 86, 'vn_u4_s15', SIX, 'primary',
            { word: 'tầm xuân', targetSyllable: 'xuân', artKey: 'spring_flower' },
            [
                { text: 'xuân', onset: 'x', artKey: 'spring_flower' },
                { text: 'tuần', onset: 't', artKey: 'clock' },
                { text: 'huấn', onset: 'h' },
                { text: 'thuận', onset: 'th' }
            ]
        ),
        makeRime('uâng', 'uâ', 'ng', 'uâ', 86, 'vn_u4_s15', ['ngang'], 'rare',
            { word: 'bâng khuâng', targetSyllable: 'khuâng', artKey: 'cloud' },
            [
                { text: 'khuâng', onset: 'kh' }
            ]
        ),
        makeRime('uât', 'uâ', 't', 'uâ', 86, 'vn_u4_s15', TWO, 'primary',
            { word: 'xuất phát', targetSyllable: 'xuất', artKey: 'start_flag' },
            [
                { text: 'xuất', onset: 'x', artKey: 'start_flag' },
                { text: 'luật', onset: 'l', artKey: 'books' },
                { text: 'thuật', onset: 'th', artKey: 'artist' }
            ]
        ),

        // B. Nhóm oa (11 vần: 8 chính + 3 hiếm)
        makeRime('oac', 'oa', 'c', 'oa', 88, 'vn_u4_s15', TWO, 'primary',
            { word: 'áo khoác', targetSyllable: 'khoác', artKey: 'coat' },
            [
                { text: 'khoác', onset: 'kh', artKey: 'coat' },
                { text: 'toác', onset: 't' },
                { text: 'xoạc', onset: 'x' }
            ]
        ),
        makeRime('oach', 'oa', 'ch', 'oa', 88, 'vn_u4_s15', TWO, 'primary',
            { word: 'thu hoạch', targetSyllable: 'hoạch', artKey: 'harvest_tree' },
            [
                { text: 'hoách', onset: 'h' },
                { text: 'hoạch', onset: 'h', artKey: 'harvest_tree' },
                { text: 'xoạch', onset: 'x' }
            ]
        ),
        makeRime('oai', 'oa', 'i', 'oa', 88, 'vn_u4_s15', SIX, 'primary',
            { word: 'quả xoài', targetSyllable: 'xoài', artKey: 'mango' },
            [
                { text: 'khoai', onset: 'kh', artKey: 'taro_root' },
                { text: 'khoái', onset: 'kh' },
                { text: 'xoài', onset: 'x', artKey: 'mango' },
                { text: 'ngoài', onset: 'ng', artKey: 'house' },
                { text: 'thoại', onset: 'th' }
            ]
        ),
        makeRime('oan', 'oa', 'n', 'oa', 88, 'vn_u4_s15', SIX, 'primary',
            { word: 'bé ngoan', targetSyllable: 'ngoan', artKey: 'good_child' },
            [
                { text: 'ngoan', onset: 'ng', artKey: 'good_child' },
                { text: 'toán', onset: 't', artKey: 'books' },
                { text: 'đoàn', onset: 'đ', artKey: 'train' },
                { text: 'đoạn', onset: 'đ' }
            ]
        ),
        makeRime('oang', 'oa', 'ng', 'oa', 89, 'vn_u4_s15', SIX, 'primary',
            { word: 'áo choàng', targetSyllable: 'choàng', artKey: 'cloak_cape' },
            [
                { text: 'hoang', onset: 'h', artKey: 'mountain' },
                { text: 'thoáng', onset: 'th', artKey: 'wind' },
                { text: 'choàng', onset: 'ch', artKey: 'cloak_cape' },
                { text: 'hoàng', onset: 'h', artKey: 'star' }
            ]
        ),
        makeRime('oanh', 'oa', 'nh', 'oa', 89, 'vn_u4_s15', NO_NGA, 'primary',
            { word: 'khoanh giò', targetSyllable: 'khoanh', artKey: 'pork_roll_slice' },
            [
                { text: 'khoanh', onset: 'kh', artKey: 'pork_roll_slice' },
                { text: 'doanh', onset: 'd' },
                { text: 'ngoảnh', onset: 'ng' }
            ]
        ),
        makeRime('oam', 'oa', 'm', 'oa', 89, 'vn_u4_s15', ['huyen', 'nang'], 'rare',
            { word: 'ngoàm ngoạm', targetSyllable: 'ngoạm', artKey: 'tiger' },
            [
                { text: 'ngoàm', onset: 'ng' },
                { text: 'ngoạm', onset: 'ng' }
            ]
        ),
        makeRime('oao', 'oa', 'o', 'oa', 89, 'vn_u4_s15', ['ngang', 'sac'], 'rare',
            { word: 'ngoao ngoao', targetSyllable: 'ngoao', artKey: 'cat' },
            [
                { text: 'ngoao', onset: 'ng' },
                { text: 'ngoáo', onset: 'ng' }
            ]
        ),
        makeRime('oap', 'oa', 'p', 'oa', 90, 'vn_u4_s15', TWO, 'rare',
            { word: 'ngoáp ngủ', targetSyllable: 'ngoáp', artKey: 'sleep' },
            [
                { text: 'ngoáp', onset: 'ng' },
                { text: 'ngoạp', onset: 'ng' }
            ]
        ),
        makeRime('oat', 'oa', 't', 'oa', 90, 'vn_u4_s15', TWO, 'primary',
            { word: 'đoạt giải', targetSyllable: 'đoạt', artKey: 'trophy' },
            [
                { text: 'thoát', onset: 'th' },
                { text: 'đoạt', onset: 'đ', artKey: 'trophy' },
                { text: 'hoạt', onset: 'h', artKey: 'toys' }
            ]
        ),
        makeRime('oay', 'oa', 'y', 'oa', 90, 'vn_u4_s15', ['ngang', 'sac', 'hoi', 'nang'], 'primary',
            { word: 'lốc xoáy', targetSyllable: 'xoáy', artKey: 'tornado' },
            [
                { text: 'xoay', onset: 'x', artKey: 'ceiling_fan' },
                { text: 'xoáy', onset: 'x', artKey: 'tornado' },
                { text: 'ngoảy', onset: 'ng' }
            ]
        ),

        // C. Nhóm uy & uyê (7 vần: cả 7 vần chính!)
        makeRime('uya', 'uy', 'a', 'uy', 92, 'vn_u4_s15', ['ngang'], 'primary',
            { word: 'đêm khuya', targetSyllable: 'khuya', artKey: 'night_city' },
            [
                { text: 'khuya', onset: 'kh', artKey: 'night_city' }
            ]
        ),
        makeRime('uych', 'uy', 'ch', 'uy', 92, 'vn_u4_s15', TWO, 'primary',
            { word: 'ngã uỵch', targetSyllable: 'uỵch', artKey: 'fall_bump' },
            [
                { text: 'huých', onset: 'h' },
                { text: 'huỵch', onset: 'h', artKey: 'fall_bump' },
                { text: 'uỵch', onset: '', artKey: 'fall_bump' }
            ]
        ),
        makeRime('uynh', 'uy', 'nh', 'uy', 92, 'vn_u4_s15', ['ngang', 'sac', 'huyen'], 'primary',
            { word: 'hoa quỳnh', targetSyllable: 'quỳnh', artKey: 'night_cereus' },
            [
                { text: 'huynh', onset: 'h' },
                { text: 'huỳnh', onset: 'h', artKey: 'night_cereus' },
                { text: 'luýnh', onset: 'l' }
            ]
        ),
        makeRime('uyt', 'uy', 't', 'uy', 92, 'vn_u4_s15', ['sac'], 'primary',
            { word: 'xe buýt', targetSyllable: 'buýt', artKey: 'bus' },
            [
                { text: 'buýt', onset: 'b', artKey: 'bus' },
                { text: 'huýt', onset: 'h', artKey: 'bird' },
                { text: 'tuýt', onset: 't', artKey: 'car' }
            ]
        ),
        makeRime('uyu', 'uy', 'u', 'uy', 92, 'vn_u4_s15', ['hoi'], 'primary',
            { word: 'khuỷu tay', targetSyllable: 'khuỷu', artKey: 'elbow_arm' },
            [
                { text: 'khuỷu', onset: 'kh', artKey: 'elbow_arm' }
            ]
        ),
        makeRime('uyên', 'uyê', 'n', 'uyê', 94, 'vn_u4_s15', SIX, 'primary',
            { word: 'bóng chuyền', targetSyllable: 'chuyền', artKey: 'volleyball' },
            [
                { text: 'chuyên', onset: 'ch' },
                { text: 'chuyến', onset: 'ch', artKey: 'bus' },
                { text: 'chuyền', onset: 'ch', artKey: 'volleyball' },
                { text: 'thuyền', onset: 'th', artKey: 'ship' },
                { text: 'truyện', onset: 'tr', artKey: 'books' }
            ]
        ),
        makeRime('uyêt', 'uyê', 't', 'uyê', 94, 'vn_u4_s15', TWO, 'primary',
            { word: 'sò huyết', targetSyllable: 'huyết', artKey: 'blood_cockle' },
            [
                { text: 'huyết', onset: 'h', artKey: 'blood_cockle' },
                { text: 'tuyết', onset: 't', artKey: 'snowflake' },
                { text: 'duyệt', onset: 'd', artKey: 'soldier' },
                { text: 'nguyệt', onset: 'ng', artKey: 'moon' }
            ]
        ),

        // D. Nhóm oă, oe-, uêch/uênh & oong (12 vần: 3 chính + 9 hiếm — Đính chính tr. 99 uêch/uênh/oong!)
        makeRime('oăc', 'oă', 'c', 'oă', 96, 'vn_u4_s15', TWO, 'rare',
            { word: 'ngoặc đơn', targetSyllable: 'ngoặc', artKey: 'pencil' },
            [
                { text: 'hoắc', onset: 'h' },
                { text: 'ngoắc', onset: 'ng' },
                { text: 'hoặc', onset: 'h' },
                { text: 'ngoặc', onset: 'ng' }
            ]
        ),
        makeRime('oăn', 'oă', 'n', 'oă', 96, 'vn_u4_s15', ['ngang', 'sac', 'huyen'], 'primary',
            { word: 'tóc xoăn', targetSyllable: 'xoăn', artKey: 'curly_hair' },
            [
                { text: 'xoăn', onset: 'x', artKey: 'curly_hair' },
                { text: 'xoắn', onset: 'x', artKey: 'spring_coil' },
                { text: 'ngoằn', onset: 'ng', artKey: 'snake' }
            ]
        ),
        makeRime('oăng', 'oă', 'ng', 'oă', 96, 'vn_u4_s15', ['ngang', 'sac', 'huyen', 'hoi'], 'primary',
            { word: 'dài ngoằng', targetSyllable: 'ngoằng', artKey: 'long_ruler' },
            [
                { text: 'loăng', onset: 'l' },
                { text: 'khoắng', onset: 'kh' },
                { text: 'ngoằng', onset: 'ng', artKey: 'long_ruler' }
            ]
        ),
        makeRime('oăm', 'oă', 'm', 'oă', 96, 'vn_u4_s15', ['ngang', 'sac'], 'rare',
            { word: 'sâu hoắm', targetSyllable: 'hoắm', artKey: 'mountain' },
            [
                { text: 'hoắm', onset: 'h' }
            ]
        ),
        makeRime('oen', 'oe', 'n', 'oe', 98, 'vn_u4_s15', ['ngang'], 'rare',
            { word: 'khoen tròn', targetSyllable: 'khoen', artKey: 'swim_ring' },
            [
                { text: 'hoen', onset: 'h' },
                { text: 'khoen', onset: 'kh' }
            ]
        ),
        makeRime('oeng', 'oe', 'ng', 'oe', 98, 'vn_u4_s15', ['huyen'], 'rare',
            { word: 'xoèng xoèng', targetSyllable: 'xoèng', artKey: 'drum' },
            [
                { text: 'xoèng', onset: 'x' }
            ]
        ),
        makeRime('oem', 'oe', 'm', 'oe', 98, 'vn_u4_s15', ['ngang', 'sac'], 'rare',
            { word: 'nhai ngoém', targetSyllable: 'ngoém', artKey: 'apple' },
            [
                { text: 'ngoem', onset: 'ng' },
                { text: 'ngoém', onset: 'ng' }
            ]
        ),
        makeRime('oeo', 'oe', 'o', 'oe', 98, 'vn_u4_s15', ['sac', 'hoi', 'nang'], 'rare',
            { word: 'ngoằn ngoèo', targetSyllable: 'ngoéo', artKey: 'snake' },
            [
                { text: 'ngoéo', onset: 'ng' },
                { text: 'ngoẻo', onset: 'ng' },
                { text: 'ngoẹo', onset: 'ng' }
            ]
        ),
        makeRime('oet', 'oe', 't', 'oe', 98, 'vn_u4_s15', TWO, 'rare',
            { word: 'đỏ choét', targetSyllable: 'choét', artKey: 'chili' },
            [
                { text: 'choét', onset: 'ch' },
                { text: 'khoét', onset: 'kh' },
                { text: 'xoẹt', onset: 'x' }
            ]
        ),
        makeRime('uêch', 'uê', 'ch', 'uê', 99, 'vn_u4_s15', TWO, 'rare',
            { word: 'trống huếch', targetSyllable: 'huếch', artKey: 'house' },
            [
                { text: 'huếch', onset: 'h' },
                { text: 'huệch', onset: 'h' },
                { text: 'nguệch', onset: 'ng' }
            ]
        ),
        makeRime('uênh', 'uê', 'nh', 'uê', 99, 'vn_u4_s15', ['ngang', 'huyen'], 'rare',
            { word: 'tuềnh toàng', targetSyllable: 'tuềnh', artKey: 'house' },
            [
                { text: 'huênh', onset: 'h' },
                { text: 'tuềnh', onset: 't' }
            ]
        ),
        makeRime('oong', 'oo', 'ng', 'oo', 99, 'vn_u4_s15', ['ngang'], 'primary',
            { word: 'cái xoong', targetSyllable: 'xoong', artKey: 'pot' },
            [
                { text: 'xoong', onset: 'x', artKey: 'pot' },
                { text: 'boong', onset: 'b', artKey: 'ship_water' },
                { text: 'coong', onset: 'c', artKey: 'bell' }
            ]
        )
    ];

    // 43 từ ghép minh họa Phần 5 (Chặng 14: 21 từ + Chặng 15: 22 từ vần chính)
    const WORDS_P5 = [
        // Chặng 14: iê, ươ, uô (21 từ)
        { id: 'p5_w_conkien', word: 'con kiến', syllables: ['con', 'kiến'], focus: 'iên', stageId: 'vn_u4_s14', bookPage: 77, artKey: 'ant', distractors: ['con muỗi', 'con hươu', 'con lươn'] },
        { id: 'p5_w_saurieng', word: 'sầu riêng', syllables: ['sầu', 'riêng'], focus: 'iêng', stageId: 'vn_u4_s14', bookPage: 77, artKey: 'durian', distractors: ['quả bưởi', 'quả mướp', 'cái diều'] },
        { id: 'p5_w_quediem', word: 'que diêm', syllables: ['que', 'diêm'], focus: 'iêm', stageId: 'vn_u4_s14', bookPage: 77, artKey: 'matchstick', distractors: ['ngọn đuốc', 'cái diều', 'tấm liếp'] },
        { id: 'p5_w_rapxiec', word: 'rạp xiếc', syllables: ['rạp', 'xiếc'], focus: 'iêc', stageId: 'vn_u4_s14', bookPage: 78, artKey: 'circus', distractors: ['ngôi trường', 'tập viết', 'cái diều'] },
        { id: 'p5_w_tamliep', word: 'tấm liếp', syllables: ['tấm', 'liếp'], focus: 'iêp', stageId: 'vn_u4_s14', bookPage: 78, artKey: 'bamboo_screen', distractors: ['cuộn len', 'que diêm', 'vòi nước'] },
        { id: 'p5_w_tapviet', word: 'tập viết', syllables: ['tập', 'viết'], focus: 'iêt', stageId: 'vn_u4_s14', bookPage: 78, artKey: 'writing', distractors: ['ngôi trường', 'rạp xiếc', 'cái diều'] },
        { id: 'p5_w_caidieu', word: 'cái diều', syllables: ['cái', 'diều'], focus: 'iêu', stageId: 'vn_u4_s14', bookPage: 78, artKey: 'kite', distractors: ['quả chuông', 'thuyền buồm', 'đàn bướm'] },

        { id: 'p5_w_voinuoc', word: 'vòi nước', syllables: ['vòi', 'nước'], focus: 'ươc', stageId: 'vn_u4_s14', bookPage: 80, artKey: 'faucet', distractors: ['lướt ván', 'quả mướp', 'ngọn đuốc'] },
        { id: 'p5_w_quabuoi', word: 'quả bưởi', syllables: ['quả', 'bưởi'], focus: 'ươi', stageId: 'vn_u4_s14', bookPage: 80, artKey: 'pomelo', distractors: ['quả mướp', 'sầu riêng', 'quả chuông'] },
        { id: 'p5_w_conluon', word: 'con lươn', syllables: ['con', 'lươn'], focus: 'ươn', stageId: 'vn_u4_s14', bookPage: 80, artKey: 'eel', distractors: ['con hươu', 'con kiến', 'con muỗi'] },
        { id: 'p5_w_danbuom', word: 'đàn bướm', syllables: ['đàn', 'bướm'], focus: 'ươm', stageId: 'vn_u4_s14', bookPage: 80, artKey: 'butterfly', distractors: ['con kiến', 'con muỗi', 'cái diều'] },
        { id: 'p5_w_ngoitruong', word: 'ngôi trường', syllables: ['ngôi', 'trường'], focus: 'ương', stageId: 'vn_u4_s14', bookPage: 81, artKey: 'school', distractors: ['rạp xiếc', 'tập viết', 'quả chuông'] },
        { id: 'p5_w_quamuop', word: 'quả mướp', syllables: ['quả', 'mướp'], focus: 'ươp', stageId: 'vn_u4_s14', bookPage: 81, artKey: 'luffa_gourd', distractors: ['quả bưởi', 'sầu riêng', 'vòi nước'] },
        { id: 'p5_w_luotvan', word: 'lướt ván', syllables: ['lướt', 'ván'], focus: 'ươt', stageId: 'vn_u4_s14', bookPage: 81, artKey: 'surfing', distractors: ['thuyền buồm', 'vòi nước', 'cái diều'] },
        { id: 'p5_w_conhuou', word: 'con hươu', syllables: ['con', 'hươu'], focus: 'ươu', stageId: 'vn_u4_s14', bookPage: 81, artKey: 'giraffe', distractors: ['con lươn', 'chuột nhắt', 'con kiến'] },

        { id: 'p5_w_ngonduoc', word: 'ngọn đuốc', syllables: ['ngọn', 'đuốc'], focus: 'uôc', stageId: 'vn_u4_s14', bookPage: 83, artKey: 'torch', distractors: ['que diêm', 'quả chuông', 'vòi nước'] },
        { id: 'p5_w_conmuoi', word: 'con muỗi', syllables: ['con', 'muỗi'], focus: 'uôi', stageId: 'vn_u4_s14', bookPage: 83, artKey: 'mosquito', distractors: ['con kiến', 'đàn bướm', 'chuột nhắt'] },
        { id: 'p5_w_cuonlen', word: 'cuộn len', syllables: ['cuộn', 'len'], focus: 'uôn', stageId: 'vn_u4_s14', bookPage: 83, artKey: 'yarn', distractors: ['tấm liếp', 'quả chuông', 'thuyền buồm'] },
        { id: 'p5_w_quachuong', word: 'quả chuông', syllables: ['quả', 'chuông'], focus: 'uông', stageId: 'vn_u4_s14', bookPage: 84, artKey: 'bell', distractors: ['quả bưởi', 'cuộn len', 'ngọn đuốc'] },
        { id: 'p5_w_thuyenbuom', word: 'thuyền buồm', syllables: ['thuyền', 'buồm'], focus: 'uôm', stageId: 'vn_u4_s14', bookPage: 84, artKey: 'ship', distractors: ['lướt ván', 'cái diều', 'quả chuông'] },
        { id: 'p5_w_chuotnhat', word: 'chuột nhắt', syllables: ['chuột', 'nhắt'], focus: 'uôt', stageId: 'vn_u4_s14', bookPage: 84, artKey: 'mouse', distractors: ['con kiến', 'con hươu', 'con muỗi'] },

        // Chặng 15: 22 từ vần âm đệm chính (tr. 74–75, 85–99)
        { id: 'p5_w_chichchoe', word: 'chích chòe', syllables: ['chích', 'chòe'], focus: 'oe', stageId: 'vn_u4_s15', bookPage: 74, artKey: 'magpie_robin', distractors: ['hoa huệ', 'hoa quỳnh', 'quả xoài'] },
        { id: 'p5_w_hoahue', word: 'hoa huệ', syllables: ['hoa', 'huệ'], focus: 'uê', stageId: 'vn_u4_s15', bookPage: 75, artKey: 'tuberose', distractors: ['hoa quỳnh', 'tầm xuân', 'chích chòe'] },
        { id: 'p5_w_tamxuan', word: 'tầm xuân', syllables: ['tầm', 'xuân'], focus: 'uân', stageId: 'vn_u4_s15', bookPage: 86, artKey: 'spring_flower', distractors: ['hoa huệ', 'hoa quỳnh', 'quả xoài'] },
        { id: 'p5_w_xuatphat', word: 'xuất phát', syllables: ['xuất', 'phát'], focus: 'uât', stageId: 'vn_u4_s15', bookPage: 86, artKey: 'start_flag', distractors: ['đoạt giải', 'bóng chuyền', 'xe buýt'] },
        { id: 'p5_w_aokhoac', word: 'áo khoác', syllables: ['áo', 'khoác'], focus: 'oac', stageId: 'vn_u4_s15', bookPage: 88, artKey: 'coat', distractors: ['áo choàng', 'tóc xoăn', 'cái xoong'] },
        { id: 'p5_w_thuhoach', word: 'thu hoạch', syllables: ['thu', 'hoạch'], focus: 'oach', stageId: 'vn_u4_s15', bookPage: 88, artKey: 'harvest_tree', distractors: ['quả xoài', 'khoanh giò', 'đoạt giải'] },
        { id: 'p5_w_quaxoai', word: 'quả xoài', syllables: ['quả', 'xoài'], focus: 'oai', stageId: 'vn_u4_s15', bookPage: 88, artKey: 'mango', distractors: ['sò huyết', 'khoanh giò', 'thu hoạch'] },
        { id: 'p5_w_bengoan', word: 'bé ngoan', syllables: ['bé', 'ngoan'], focus: 'oan', stageId: 'vn_u4_s15', bookPage: 88, artKey: 'good_child', distractors: ['đoạt giải', 'tóc xoăn', 'áo khoác'] },
        { id: 'p5_w_aochoang', word: 'áo choàng', syllables: ['áo', 'choàng'], focus: 'oang', stageId: 'vn_u4_s15', bookPage: 89, artKey: 'cloak_cape', distractors: ['áo khoác', 'bóng chuyền', 'đêm khuya'] },
        { id: 'p5_w_khoanhgio', word: 'khoanh giò', syllables: ['khoanh', 'giò'], focus: 'oanh', stageId: 'vn_u4_s15', bookPage: 89, artKey: 'pork_roll_slice', distractors: ['sò huyết', 'cái xoong', 'quả xoài'] },
        { id: 'p5_w_doatgiai', word: 'đoạt giải', syllables: ['đoạt', 'giải'], focus: 'oat', stageId: 'vn_u4_s15', bookPage: 90, artKey: 'trophy', distractors: ['xuất phát', 'bé ngoan', 'bóng chuyền'] },
        { id: 'p5_w_locxoay', word: 'lốc xoáy', syllables: ['lốc', 'xoáy'], focus: 'oay', stageId: 'vn_u4_s15', bookPage: 90, artKey: 'tornado', distractors: ['đêm khuya', 'ngã uỵch', 'xe buýt'] },
        { id: 'p5_w_demkhuya', word: 'đêm khuya', syllables: ['đêm', 'khuya'], focus: 'uya', stageId: 'vn_u4_s15', bookPage: 92, artKey: 'night_city', distractors: ['hoa quỳnh', 'lốc xoáy', 'xe buýt'] },
        { id: 'p5_w_ngauych', word: 'ngã uỵch', syllables: ['ngã', 'uỵch'], focus: 'uych', stageId: 'vn_u4_s15', bookPage: 92, artKey: 'fall_bump', distractors: ['khuỷu tay', 'lốc xoáy', 'xuất phát'] },
        { id: 'p5_w_hoaquynh', word: 'hoa quỳnh', syllables: ['hoa', 'quỳnh'], focus: 'uynh', stageId: 'vn_u4_s15', bookPage: 92, artKey: 'night_cereus', distractors: ['hoa huệ', 'tầm xuân', 'đêm khuya'] },
        { id: 'p5_w_xebuyt', word: 'xe buýt', syllables: ['xe', 'buýt'], focus: 'uyt', stageId: 'vn_u4_s15', bookPage: 92, artKey: 'bus', distractors: ['bóng chuyền', 'áo khoác', 'cái xoong'] },
        { id: 'p5_w_khuyutay', word: 'khuỷu tay', syllables: ['khuỷu', 'tay'], focus: 'uyu', stageId: 'vn_u4_s15', bookPage: 92, artKey: 'elbow_arm', distractors: ['tóc xoăn', 'ngã uỵch', 'bé ngoan'] },
        { id: 'p5_w_bongchuyen', word: 'bóng chuyền', syllables: ['bóng', 'chuyền'], focus: 'uyên', stageId: 'vn_u4_s15', bookPage: 94, artKey: 'volleyball', distractors: ['xe buýt', 'đoạt giải', 'xuất phát'] },
        { id: 'p5_w_sohuyet', word: 'sò huyết', syllables: ['sò', 'huyết'], focus: 'uyêt', stageId: 'vn_u4_s15', bookPage: 94, artKey: 'blood_cockle', distractors: ['khoanh giò', 'quả xoài', 'cái xoong'] },
        { id: 'p5_w_tocxoan', word: 'tóc xoăn', syllables: ['tóc', 'xoăn'], focus: 'oăn', stageId: 'vn_u4_s15', bookPage: 96, artKey: 'curly_hair', distractors: ['bé ngoan', 'khuỷu tay', 'dài ngoằng'] },
        { id: 'p5_w_daingoang', word: 'dài ngoằng', syllables: ['dài', 'ngoằng'], focus: 'oăng', stageId: 'vn_u4_s15', bookPage: 96, artKey: 'long_ruler', distractors: ['tóc xoăn', 'lốc xoáy', 'áo choàng'] },
        { id: 'p5_w_caixoong', word: 'cái xoong', syllables: ['cái', 'xoong'], focus: 'oong', stageId: 'vn_u4_s15', bookPage: 99, artKey: 'pot', distractors: ['áo khoác', 'xe buýt', 'khoanh giò'] }
    ];

    // Bộ câu hỏi Phá Bùa Chính Tả Học phần 4 (Luật iê / yê tr. 32 & Luật 2 dấu nguyên âm đôi!)
    const SPELLING_RULES_P5 = [
        {
            id: 'p5_sr_ieye_yen', ruleKey: 'ie_ye', ruleTitle: 'Luật iê / yê (tr. 32)',
            ruleHint: 'Khi KHÔNG có phụ âm đầu, dùng yê (chim yến, bình yên, yêu thương)!',
            promptTemplate: 'chim _n', fullWord: 'chim yến', displaySolvedText: 'chim yến ✅',
            correctChoice: 'yế', choices: ['yế', 'iế'], choiceKind: 'vowel',
            artKey: 'bird', stageId: 'vn_u4_s14', bookPage: 32
        },
        {
            id: 'p5_sr_ieye_yeu', ruleKey: 'ie_ye', ruleTitle: 'Luật iê / yê (tr. 32)',
            ruleHint: 'Không có phụ âm đầu đứng trước → dùng yê (yêu thương)!',
            promptTemplate: '_u thương', fullWord: 'yêu thương', displaySolvedText: 'yêu thương ✅',
            correctChoice: 'yê', choices: ['yê', 'iê'], choiceKind: 'vowel',
            artKey: 'love_heart', stageId: 'vn_u4_s14', bookPage: 32
        },
        {
            id: 'p5_sr_ieye_binhyen', ruleKey: 'ie_ye', ruleTitle: 'Luật iê / yê (tr. 32)',
            ruleHint: 'Tiếng "yên" không có phụ âm đầu nên viết là yê (bình yên)!',
            promptTemplate: 'bình _n', fullWord: 'bình yên', displaySolvedText: 'bình yên ✅',
            correctChoice: 'yê', choices: ['yê', 'iê'], choiceKind: 'vowel',
            artKey: 'house', stageId: 'vn_u4_s14', bookPage: 32
        },
        {
            id: 'p5_sr_ieye_kien', ruleKey: 'ie_ye', ruleTitle: 'Luật iê / yê (tr. 32)',
            ruleHint: 'Khi CÓ phụ âm đầu đứng trước (k, v, d...), dùng iê (con kiến)!',
            promptTemplate: 'con k_n', fullWord: 'con kiến', displaySolvedText: 'con kiến ✅',
            correctChoice: 'iế', choices: ['iế', 'yế'], choiceKind: 'vowel',
            artKey: 'ant', stageId: 'vn_u4_s14', bookPage: 77
        },
        {
            id: 'p5_sr_ieye_viet', ruleKey: 'ie_ye', ruleTitle: 'Luật iê / yê (tr. 32)',
            ruleHint: 'Có phụ âm đầu v đứng trước → dùng iê (tập viết)!',
            promptTemplate: 'tập v_t', fullWord: 'tập viết', displaySolvedText: 'tập viết ✅',
            correctChoice: 'iế', choices: ['iế', 'yế'], choiceKind: 'vowel',
            artKey: 'writing', stageId: 'vn_u4_s14', bookPage: 78
        },
        {
            id: 'p5_sr_ieye_dieu', ruleKey: 'ie_ye', ruleTitle: 'Luật iê / yê (tr. 32)',
            ruleHint: 'Có phụ âm đầu d đứng trước → dùng iê (cái diều)!',
            promptTemplate: 'cái d_u', fullWord: 'cái diều', displaySolvedText: 'cái diều ✅',
            correctChoice: 'iề', choices: ['iề', 'yề'], choiceKind: 'vowel',
            artKey: 'kite', stageId: 'vn_u4_s14', bookPage: 78
        },
        {
            id: 'p5_sr_twotones_uoc', ruleKey: 'stop_two_tones', ruleVariant: 'pick_two_tones',
            ruleTitle: 'Luật 2 dấu vần nguyên âm đôi (ươc)',
            ruleHint: 'Vần "ươc" kết thúc bằng âm tắc c → CHỈ đi với 2 dấu: Sắc (ước) và Nặng (ược)!',
            targetRime: 'ươc', codaLabel: 'c',
            sampleForms: { sac: 'ước', nang: 'ược' },
            fullWord: 'ước / ược', displaySolvedText: 'ước (Sắc) • ược (Nặng)',
            correctChoices: ['sac', 'nang'], choices: ['sac', 'nang'],
            promptBanner: '🔒 Luật 2 dấu vần tắc: Vần "ươc" (vòi nước) chỉ đi với 2 dấu nào?',
            promptSpeech: 'Vần ươc kết thúc bằng âm c chỉ đi với hai dấu nào? Bé chọn đủ hai dấu nhé!',
            artKey: 'faucet', stageId: 'vn_u4_s14', bookPage: 79
        },
        {
            id: 'p5_sr_twotones_iet', ruleKey: 'stop_two_tones', ruleVariant: 'pick_two_tones',
            ruleTitle: 'Luật 2 dấu vần nguyên âm đôi (iêt)',
            ruleHint: 'Vần "iêt" kết thúc bằng âm tắc t → CHỈ đi với 2 dấu: Sắc (iết) và Nặng (iệt)!',
            targetRime: 'iêt', codaLabel: 't',
            sampleForms: { sac: 'iết', nang: 'iệt' },
            fullWord: 'iết / iệt', displaySolvedText: 'iết (Sắc) • iệt (Nặng)',
            correctChoices: ['sac', 'nang'], choices: ['sac', 'nang'],
            promptBanner: '🔒 Luật 2 dấu vần tắc: Chọn đủ 2 dấu hợp lệ cho vần "iêt"!',
            promptSpeech: 'Vần iêt kết thúc bằng âm t chỉ đi với hai dấu nào? Bé chọn đủ hai dấu nhé!',
            artKey: 'writing', stageId: 'vn_u4_s14', bookPage: 76
        },
        {
            id: 'p5_sr_twotones_uot', ruleKey: 'stop_two_tones', ruleVariant: 'pick_two_tones',
            ruleTitle: 'Luật 2 dấu vần nguyên âm đôi (uôt)',
            ruleHint: 'Vần "uôt" kết thúc bằng âm tắc t → CHỈ đi với 2 dấu: Sắc (uốt) và Nặng (uột)!',
            targetRime: 'uôt', codaLabel: 't',
            sampleForms: { sac: 'uốt', nang: 'uột' },
            fullWord: 'uốt / uột', displaySolvedText: 'uốt (Sắc) • uột (Nặng)',
            correctChoices: ['sac', 'nang'], choices: ['sac', 'nang'],
            promptBanner: '🔒 Luật 2 dấu vần tắc: Chọn đủ 2 dấu hợp lệ cho vần "uôt"!',
            promptSpeech: 'Vần uôt kết thúc bằng âm t chỉ đi với hai dấu nào? Bé chọn đủ hai dấu nhé!',
            artKey: 'mouse', stageId: 'vn_u4_s14', bookPage: 82
        },
        {
            id: 'p5_sr_valid_nuoc', ruleKey: 'stop_valid',
            ruleTitle: 'Phá bùa dấu giả (vòi nước)',
            ruleHint: 'Vần "ươc" đuôi c chỉ có dấu Sắc (nước) hoặc Nặng — không bao giờ có huyền, hỏi, ngã!',
            promptTemplate: 'vòi _', fullWord: 'vòi nước', displaySolvedText: 'vòi nước ✅',
            correctChoice: 'nước', choices: ['nước', 'nườc', 'nưởc', 'nưỡc'],
            promptBanner: '🧙‍♀️ Loại bỏ 3 tiếng bị bùa sai dấu! Chọn đúng tiếng "nước"!',
            promptSpeech: 'Chọn tiếng viết đúng luật hai dấu vần tắc để hoàn thành từ vòi nước nhé!',
            artKey: 'faucet', stageId: 'vn_u4_s14', bookPage: 80
        },
        {
            id: 'p5_sr_valid_muop', ruleKey: 'stop_valid',
            ruleTitle: 'Phá bùa dấu giả (quả mướp)',
            ruleHint: 'Vần "ươp" đuôi p chỉ có dấu Sắc (mướp) hoặc Nặng!',
            promptTemplate: 'quả _', fullWord: 'quả mướp', displaySolvedText: 'quả mướp ✅',
            correctChoice: 'mướp', choices: ['mướp', 'mườp', 'mưởp', 'mưỡp'],
            promptBanner: '🛡️ Chọn tiếng viết đúng luật 2 dấu cho từ "quả mướp"!',
            promptSpeech: 'Chọn tiếng đúng luật hai dấu để hoàn thành từ quả mướp nhé!',
            artKey: 'luffa_gourd', stageId: 'vn_u4_s14', bookPage: 81
        },
        {
            id: 'p5_sr_valid_khoac', ruleKey: 'stop_valid',
            ruleTitle: 'Phá bùa dấu giả (áo khoác)',
            ruleHint: 'Vần "oac" đuôi c chỉ có dấu Sắc (khoác) hoặc Nặng!',
            promptTemplate: 'áo _', fullWord: 'áo khoác', displaySolvedText: 'áo khoác ✅',
            correctChoice: 'khoác', choices: ['khoác', 'khoàc', 'khoảc', 'khoãc'],
            promptBanner: '🛡️ Chọn tiếng viết đúng luật 2 dấu vần tắc!',
            promptSpeech: 'Chọn tiếng đúng luật hai dấu để hoàn thành từ áo khoác nhé!',
            artKey: 'coat', stageId: 'vn_u4_s15', bookPage: 88
        }
    ];

    // 24 câu luyện đọc & điền từ Phần 5 (Chặng 14 & Chặng 15)
    const SENTENCES_P5 = [
        // Chặng 14: Nguyên âm đôi iê, ươ, uô (12 câu)
        { id: 'p5_s_conkien', text: 'Đàn kiến chăm chỉ tha mồi về tổ.', words: ['Đàn', 'kiến', 'chăm', 'chỉ', 'tha', 'mồi', 'về', 'tổ.'], blankIdx: 1, blankAnswer: 'kiến', blankDistractors: ['tiền', 'biển'], stageId: 'vn_u4_s14', bookPage: 77, artKey: 'ant' },
        { id: 'p5_s_saurieng', text: 'Quả sầu riêng thơm lừng khắp vườn.', words: ['Quả', 'sầu', 'riêng', 'thơm', 'lừng', 'khắp', 'vườn.'], blankIdx: 2, blankAnswer: 'riêng', blankDistractors: ['chiêng', 'tiếng'], stageId: 'vn_u4_s14', bookPage: 77, artKey: 'durian' },
        { id: 'p5_s_rapxiec', text: 'Cuối tuần, bố đưa bé đi xem rạp xiếc.', words: ['Cuối', 'tuần,', 'bố', 'đưa', 'bé', 'đi', 'xem', 'rạp', 'xiếc.'], blankIdx: 8, blankAnswer: 'xiếc.', blankDistractors: ['viết.', 'diều.'], stageId: 'vn_u4_s14', bookPage: 78, artKey: 'circus' },
        { id: 'p5_s_tapviet', text: 'Bé ngồi ngay ngắn tập viết chữ đẹp.', words: ['Bé', 'ngồi', 'ngay', 'ngắn', 'tập', 'viết', 'chữ', 'đẹp.'], blankIdx: 5, blankAnswer: 'viết', blankDistractors: ['xiếc', 'liếp'], stageId: 'vn_u4_s14', bookPage: 78, artKey: 'writing' },
        { id: 'p5_s_caidieu', text: 'Cái diều bay cao trên bầu trời xanh.', words: ['Cái', 'diều', 'bay', 'cao', 'trên', 'bầu', 'trời', 'xanh.'], blankIdx: 1, blankAnswer: 'diều', blankDistractors: ['chiều', 'kiến'], stageId: 'vn_u4_s14', bookPage: 78, artKey: 'kite' },
        { id: 'p5_s_quabuoi', text: 'Trong vườn nhà bà có cây bưởi trĩu quả.', words: ['Trong', 'vườn', 'nhà', 'bà', 'có', 'cây', 'bưởi', 'trĩu', 'quả.'], blankIdx: 6, blankAnswer: 'bưởi', blankDistractors: ['mướp', 'nước'], stageId: 'vn_u4_s14', bookPage: 80, artKey: 'pomelo' },
        { id: 'p5_s_danbuom', text: 'Đàn bướm xinh bay lượn bên vườn hoa.', words: ['Đàn', 'bướm', 'xinh', 'bay', 'lượn', 'bên', 'vườn', 'hoa.'], blankIdx: 1, blankAnswer: 'bướm', blankDistractors: ['lươn', 'hươu'], stageId: 'vn_u4_s14', bookPage: 80, artKey: 'butterfly' },
        { id: 'p5_s_ngoitruong', text: 'Ngôi trường mới của bé rất rộng và đẹp.', words: ['Ngôi', 'trường', 'mới', 'của', 'bé', 'rất', 'rộng', 'và', 'đẹp.'], blankIdx: 1, blankAnswer: 'trường', blankDistractors: ['đường', 'giường'], stageId: 'vn_u4_s14', bookPage: 81, artKey: 'school' },
        { id: 'p5_s_conhuou', text: 'Chú hươu cao cổ thích ăn lá non.', words: ['Chú', 'hươu', 'cao', 'cổ', 'thích', 'ăn', 'lá', 'non.'], blankIdx: 1, blankAnswer: 'hươu', blankDistractors: ['lươn', 'bướm'], stageId: 'vn_u4_s14', bookPage: 81, artKey: 'giraffe' },
        { id: 'p5_s_quachuong', text: 'Quả chuông đồng reo vang thật vui tai.', words: ['Quả', 'chuông', 'đồng', 'reo', 'vang', 'thật', 'vui', 'tai.'], blankIdx: 1, blankAnswer: 'chuông', blankDistractors: ['buồm', 'đuốc'], stageId: 'vn_u4_s14', bookPage: 84, artKey: 'bell' },
        { id: 'p5_s_thuyenbuom', text: 'Chiếc thuyền buồm lướt nhanh trên mặt biển.', words: ['Chiếc', 'thuyền', 'buồm', 'lướt', 'nhanh', 'trên', 'mặt', 'biển.'], blankIdx: 2, blankAnswer: 'buồm', blankDistractors: ['chuông', 'chuột'], stageId: 'vn_u4_s14', bookPage: 84, artKey: 'ship' },
        { id: 'p5_s_chuotnhat', text: 'Chú chuột nhắt sợ nhất là chú mèo mướp.', words: ['Chú', 'chuột', 'nhắt', 'sợ', 'nhất', 'là', 'chú', 'mèo', 'mướp.'], blankIdx: 1, blankAnswer: 'chuột', blankDistractors: ['muỗi', 'đuốc'], stageId: 'vn_u4_s14', bookPage: 84, artKey: 'mouse' },

        // Chặng 15: Nhóm âm đệm o/u (12 câu)
        { id: 'p5_s_chichchoe', text: 'Chú chim chích chòe hót vang buổi sáng.', words: ['Chú', 'chim', 'chích', 'chòe', 'hót', 'vang', 'buổi', 'sáng.'], blankIdx: 3, blankAnswer: 'chòe', blankDistractors: ['huệ', 'xuân'], stageId: 'vn_u4_s15', bookPage: 74, artKey: 'magpie_robin' },
        { id: 'p5_s_hoahue', text: 'Mẹ cắm lọ hoa huệ trắng thơm ngát.', words: ['Mẹ', 'cắm', 'lọ', 'hoa', 'huệ', 'trắng', 'thơm', 'ngát.'], blankIdx: 4, blankAnswer: 'huệ', blankDistractors: ['chòe', 'quỳnh'], stageId: 'vn_u4_s15', bookPage: 75, artKey: 'tuberose' },
        { id: 'p5_s_tamxuan', text: 'Mùa xuân về, hoa tầm xuân nở rực rỡ.', words: ['Mùa', 'xuân', 'về,', 'hoa', 'tầm', 'xuân', 'nở', 'rực', 'rỡ.'], blankIdx: 5, blankAnswer: 'xuân', blankDistractors: ['tuần', 'xoài'], stageId: 'vn_u4_s15', bookPage: 86, artKey: 'spring_flower' },
        { id: 'p5_s_aokhoac', text: 'Mẹ mua cho bé chiếc áo khoác đỏ.', words: ['Mẹ', 'mua', 'cho', 'bé', 'chiếc', 'áo khoác', 'đỏ.'], blankIdx: 5, blankAnswer: 'áo khoác', blankDistractors: ['xe buýt', 'cái xoong'], stageId: 'vn_u4_s15', bookPage: 88, artKey: 'coat' },
        { id: 'p5_s_quaxoai', text: 'Quả xoài chín vàng ăn thật ngọt.', words: ['Quả', 'xoài', 'chín', 'vàng', 'ăn', 'thật', 'ngọt.'], blankIdx: 1, blankAnswer: 'xoài', blankDistractors: ['khoai', 'xoăn'], stageId: 'vn_u4_s15', bookPage: 88, artKey: 'mango' },
        { id: 'p5_s_bengoan', text: 'Bé rất ngoan nên được cô tặng phiếu bé ngoan.', words: ['Bé', 'rất', 'ngoan', 'nên', 'được', 'cô', 'tặng', 'phiếu', 'bé', 'ngoan.'], blankIdx: 2, blankAnswer: 'ngoan', blankDistractors: ['choàng', 'xoáy'], stageId: 'vn_u4_s15', bookPage: 88, artKey: 'good_child' },
        { id: 'p5_s_doatgiai', text: 'Chị Nga chạy nhanh và đoạt giải nhất.', words: ['Chị', 'Nga', 'chạy', 'nhanh', 'và', 'đoạt', 'giải', 'nhất.'], blankIdx: 5, blankAnswer: 'đoạt', blankDistractors: ['khoác', 'xoáy'], stageId: 'vn_u4_s15', bookPage: 90, artKey: 'trophy' },
        { id: 'p5_s_hoaquynh', text: 'Đêm khuya, hoa quỳnh nở trắng muốt.', words: ['Đêm', 'khuya,', 'hoa', 'quỳnh', 'nở', 'trắng', 'muốt.'], blankIdx: 3, blankAnswer: 'quỳnh', blankDistractors: ['huệ', 'xoài'], stageId: 'vn_u4_s15', bookPage: 92, artKey: 'night_cereus' },
        { id: 'p5_s_xebuyt', text: 'Bố đưa bé đi dạo phố bằng xe buýt.', words: ['Bố', 'đưa', 'bé', 'đi', 'dạo', 'phố', 'bằng', 'xe', 'buýt.'], blankIdx: 8, blankAnswer: 'buýt.', blankDistractors: ['xoong.', 'chuyền.'], stageId: 'vn_u4_s15', bookPage: 92, artKey: 'bus' },
        { id: 'p5_s_bongchuyen', text: 'Chiều mát, các anh chơi bóng chuyền ở sân.', words: ['Chiều', 'mát,', 'các', 'anh', 'chơi', 'bóng', 'chuyền', 'ở', 'sân.'], blankIdx: 6, blankAnswer: 'chuyền', blankDistractors: ['thuyền', 'quỳnh'], stageId: 'vn_u4_s15', bookPage: 94, artKey: 'volleyball' },
        { id: 'p5_s_tocxoan', text: 'Em bé có mái tóc xoăn thật đáng yêu.', words: ['Em', 'bé', 'có', 'mái', 'tóc', 'xoăn', 'thật', 'đáng', 'yêu.'], blankIdx: 5, blankAnswer: 'xoăn', blankDistractors: ['ngoan', 'xuân'], stageId: 'vn_u4_s15', bookPage: 96, artKey: 'curly_hair' },
        { id: 'p5_s_caixoong', text: 'Mẹ đặt cái xoong lên bếp nấu canh.', words: ['Mẹ', 'đặt', 'cái', 'xoong', 'lên', 'bếp', 'nấu', 'canh.'], blankIdx: 3, blankAnswer: 'xoong', blankDistractors: ['buýt', 'khoác'], stageId: 'vn_u4_s15', bookPage: 99, artKey: 'pot' }
    ];

    // 🏆 Cổng Tốt Nghiệp Tiếng Việt — Sẵn Sàng Lớp 1 (vn_u4_assess — 14 câu cố định • 8 chuẩn • 4 Trụ cột)
    const ASSESS_U4 = {
        items: [
            // 1. vn4_rules_gold: Luật chính tả vàng (c/k, g/gh, ng/ngh, qu & vần tắc) — 3 câu
            { modeKey: 'vn_spelling_rule', assessmentCat: 'vn4_rules_gold', vnPayload: { id: 'p2_sr_ngngh_cunghe' } },
            { modeKey: 'vn_spelling_rule', assessmentCat: 'vn4_rules_gold', vnPayload: { id: 'p2_sr_ggh_ghego_g' } },
            { modeKey: 'vn_spelling_rule', assessmentCat: 'vn4_rules_gold', vnPayload: { id: 'p5_sr_twotones_uoc' } },
            // 2. vn4_v2_open_close: Tổng hợp vần 2 chữ (mở & đóng tr. 33–73) — 2 câu
            { modeKey: 'vn_word_to_pic', assessmentCat: 'vn4_v2_open_close', vnPayload: { word: 'dưa hấu' } },
            { modeKey: 'vn_pic_to_word', assessmentCat: 'vn4_v2_open_close', vnPayload: { word: 'con ếch' } },
            // 3. vn4_ie_ye: Nguyên âm đôi iê / yê (tr. 32, 76–78) — 2 câu
            { modeKey: 'vn_blend_syllable', assessmentCat: 'vn4_ie_ye', vnPayload: { text: 'kiến', onset: 'k', rime: 'iên', base: 'kiên', tone: 'sac', artKey: 'ant', isRimeMode: true } },
            { modeKey: 'vn_word_to_pic', assessmentCat: 'vn4_ie_ye', vnPayload: { word: 'cái diều' } },
            // 4. vn4_uo_horn: Nguyên âm đôi ươ (tr. 79–81) — 2 câu
            { modeKey: 'vn_word_to_pic', assessmentCat: 'vn4_uo_horn', vnPayload: { word: 'quả bưởi' } },
            { modeKey: 'vn_pic_to_word', assessmentCat: 'vn4_uo_horn', vnPayload: { word: 'ngôi trường' } },
            // 5. vn4_uo_hat: Nguyên âm đôi uô (tr. 82–84) — 2 câu
            { modeKey: 'vn_blend_syllable', assessmentCat: 'vn4_uo_hat', vnPayload: { text: 'chuông', onset: 'ch', rime: 'uông', base: 'chuông', tone: 'ngang', artKey: 'bell', isRimeMode: true } },
            { modeKey: 'vn_word_to_pic', assessmentCat: 'vn4_uo_hat', vnPayload: { word: 'thuyền buồm' } },
            // 6. vn4_glide_oa_uy: Nhóm âm đệm oa, uy, uyê, uâ, oă (tr. 74–75, 85–99) — 1 câu
            { modeKey: 'vn_word_to_pic', assessmentCat: 'vn4_glide_oa_uy', vnPayload: { word: 'quả xoài' } },
            // 7. vn4_build_sentence: Ghép từ & điền câu đọc hiểu ngắn — 1 câu
            {
                modeKey: 'vn_build_word', assessmentCat: 'vn4_build_sentence',
                vnPayload: {
                    variant: 'fill_sentence',
                    text: 'Mẹ mua cho bé chiếc áo khoác đỏ.',
                    words: ['Mẹ', 'mua', 'cho', 'bé', 'chiếc', 'áo khoác', 'đỏ.'],
                    blankIdx: 5,
                    blankAnswer: 'áo khoác',
                    blankDistractors: ['xe buýt', 'cái xoong'],
                    artKey: 'coat'
                }
            },
            // 8. vn4_oral_grad: Đọc trơn truyện ngắn Chạy thi (tr. 123) + trả lời 1 câu hỏi hiểu truyện — 1 câu
            {
                modeKey: 'vn_read_aloud', assessmentCat: 'vn4_oral_grad',
                vnPayload: {
                    storyTitle: 'Truyện Tốt Nghiệp: Chạy thi (tr. 123)',
                    bookPage: 123,
                    artKey: 'running',
                    isRimeMode: true,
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
            }
        ],
        practiceByCat: {
            vn4_rules_gold: [
                { modeKey: 'vn_spelling_rule', vnPayload: { id: 'p1_sr_ck_ke' } },
                { modeKey: 'vn_spelling_rule', vnPayload: { id: 'p2_sr_ggh_goghe_gh' } },
                { modeKey: 'vn_spelling_rule', vnPayload: { id: 'p5_sr_valid_muop' } }
            ],
            vn4_v2_open_close: [
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'máy bay' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'cà rốt' } },
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'trứng gà' } }
            ],
            vn4_ie_ye: [
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'que diêm' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'rạp xiếc' } },
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'tập viết' } }
            ],
            vn4_uo_horn: [
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'vòi nước' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'con lươn' } },
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'quả mướp' } }
            ],
            vn4_uo_hat: [
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'con muỗi' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'ngọn đuốc' } },
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'cuộn len' } }
            ],
            vn4_glide_oa_uy: [
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'hoa huệ' } },
                { modeKey: 'vn_pic_to_word', vnPayload: { word: 'xe buýt' } },
                { modeKey: 'vn_word_to_pic', vnPayload: { word: 'tóc xoăn' } }
            ],
            vn4_build_sentence: [
                {
                    modeKey: 'vn_build_word',
                    vnPayload: {
                        variant: 'fill_sentence',
                        text: 'Cái diều bay cao trên bầu trời xanh.',
                        words: ['Cái', 'diều', 'bay', 'cao', 'trên', 'bầu', 'trời', 'xanh.'],
                        blankIdx: 1,
                        blankAnswer: 'diều',
                        blankDistractors: ['chiều', 'kiến'],
                        artKey: 'kite'
                    }
                },
                {
                    modeKey: 'vn_build_word',
                    vnPayload: {
                        variant: 'fill_sentence',
                        text: 'Bố đưa bé đi dạo phố bằng xe buýt.',
                        words: ['Bố', 'đưa', 'bé', 'đi', 'dạo', 'phố', 'bằng', 'xe', 'buýt.'],
                        blankIdx: 8,
                        blankAnswer: 'buýt.',
                        blankDistractors: ['xoong.', 'chuyền.'],
                        artKey: 'bus'
                    }
                }
            ],
            vn4_oral_grad: [
                {
                    modeKey: 'vn_read_aloud',
                    vnPayload: {
                        storyTitle: 'Ôn Đọc Truyện: Gà gáy (tr. 120)',
                        bookPage: 120,
                        artKey: 'chicken',
                        isRimeMode: true,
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
                    }
                }
            ]
        }
    };

    VnDataRegistry.registerPart('p5', {
        vowels: [],
        consonants: [],
        rimes: RIMES_P5,
        words: WORDS_P5,
        spellingRules: SPELLING_RULES_P5,
        sentences: SENTENCES_P5,
        stories: [],
        assessments: {
            vn_u4_assess: ASSESS_U4
        }
    });
})();
