/* =========================================================================
 * BỘ CHUẨN HÓA PHÁT ÂM & ĐÁNH VẦN TIẾNG VIỆT (VN SPEECH ENGINE)
 * - Chuẩn hóa PHONETIC_READ_MAP (12 nguyên âm, 17 phụ âm đơn, 11 chữ ghép, 6 thanh)
 * - Đánh vần tách nhịp đồng bộ hiệu ứng sáng chữ (onStep callback)
 * - Hook ưu tiên âm thanh MP3 tĩnh (./audio/vn/<token>.mp3) cho lộ trình mở rộng
 * ========================================================================= */
const VnSpeech = (function () {
    const PHONETIC_READ_MAP = {
        // 12 Nguyên âm chuẩn tiểu học
        a: 'a',
        ă: 'á',
        â: 'ớ',
        e: 'e',
        ê: 'ê',
        i: 'i',
        o: 'o',
        ô: 'ô',
        ơ: 'ơ',
        u: 'u',
        ư: 'ư',
        y: 'i',

        // 17 Phụ âm đơn
        b: 'bờ',
        c: 'cờ',
        d: 'dờ',
        đ: 'đờ',
        g: 'gờ',
        h: 'hờ',
        k: 'ca',
        l: 'lờ',
        m: 'mờ',
        n: 'nờ',
        p: 'pờ',
        q: 'cu',
        r: 'rờ',
        s: 'sờ',
        t: 'tờ',
        v: 'vờ',
        x: 'xờ',

        // 11 Phụ âm ghép
        ch: 'chờ',
        gh: 'gờ',
        gi: 'di',
        ng: 'ngờ',
        ngh: 'ngờ',
        nh: 'nhờ',
        kh: 'khờ',
        ph: 'phờ',
        qu: 'quờ',
        th: 'thờ',
        tr: 'trờ',

        // 6 Tên thanh điệu
        ngang: 'không dấu',
        sac: 'sắc',
        huyen: 'huyền',
        hoi: 'hỏi',
        nga: 'ngã',
        nang: 'nặng'
    };

    const TONE_ORDER = ['ngang', 'sac', 'huyen', 'hoi', 'nga', 'nang'];

    // Bảng 6 Dấu thanh đúng chuẩn màu & mẹo khuôn mặt trang 4 sách gốc
    const TONE_META = {
        ngang: {
            key: 'ngang',
            label: 'Không dấu',
            shortLabel: 'Ngang',
            symbol: '—',
            readAs: 'không dấu',
            color: '#C0267D',
            bgSoft: '#FDF2F8',
            borderColor: '#F472B6',
            facePart: 'Khuôn mặt bình thường',
            rhyme: 'không đội mũ dấu',
            tip: 'Tiếng không dấu (thanh ngang) không đội mũ dấu nào cả!'
        },
        sac: {
            key: 'sac',
            label: 'Dấu sắc',
            shortLabel: 'Sắc',
            symbol: '´',
            readAs: 'sắc',
            color: '#C2590A',
            bgSoft: '#FFF7ED',
            borderColor: '#FB923C',
            facePart: 'Lông mày xiên lên',
            rhyme: 'sắc dọc',
            tip: 'Dấu sắc xiên lên như lông mày bên trái: sắc dọc!'
        },
        huyen: {
            key: 'huyen',
            label: 'Dấu huyền',
            shortLabel: 'Huyền',
            symbol: '`',
            readAs: 'huyền',
            color: '#3B82F6',
            bgSoft: '#EFF6FF',
            borderColor: '#60A5FA',
            facePart: 'Lông mày xiên xuống',
            rhyme: 'huyền ngang',
            tip: 'Dấu huyền xiên xuống như lông mày bên phải: huyền ngang!'
        },
        hoi: {
            key: 'hoi',
            label: 'Dấu hỏi',
            shortLabel: 'Hỏi',
            symbol: '̉',
            readAs: 'hỏi',
            color: '#4D7C0F',
            bgSoft: '#F7FEE7',
            borderColor: '#84CC16',
            facePart: 'Chiếc mũi cong nhỏ',
            rhyme: 'hỏi đứng',
            tip: 'Dấu hỏi cong nhỏ như chiếc mũi xinh: hỏi đứng!'
        },
        nga: {
            key: 'nga',
            label: 'Dấu ngã',
            shortLabel: 'Ngã',
            symbol: '˜',
            readAs: 'ngã',
            color: '#CA8A04',
            bgSoft: '#FEFCE8',
            borderColor: '#FACC15',
            facePart: 'Miệng cười lượn sóng',
            rhyme: 'ngã nằm',
            tip: 'Dấu ngã lượn sóng như miệng cười vui: ngã nằm!'
        },
        nang: {
            key: 'nang',
            label: 'Dấu nặng',
            shortLabel: 'Nặng',
            symbol: '.',
            readAs: 'nặng',
            color: '#475569',
            bgSoft: '#F1F5F9',
            borderColor: '#94A3B8',
            facePart: 'Đôi mắt tròn xoe',
            rhyme: 'nặng tròn',
            tip: 'Dấu nặng chấm tròn nằm dưới chữ như đôi mắt tròn: nặng tròn!'
        }
    };

    // Bảng 12 nguyên âm x 6 thanh (Unicode NFC chuẩn)
    const VOWEL_TONE_TABLE = {
        a: { ngang: 'a', sac: 'á', huyen: 'à', hoi: 'ả', nga: 'ã', nang: 'ạ' },
        ă: { ngang: 'ă', sac: 'ắ', huyen: 'ằ', hoi: 'ẳ', nga: 'ẵ', nang: 'ặ' },
        â: { ngang: 'â', sac: 'ấ', huyen: 'ầ', hoi: 'ẩ', nga: 'ẫ', nang: 'ậ' },
        e: { ngang: 'e', sac: 'é', huyen: 'è', hoi: 'ẻ', nga: 'ẽ', nang: 'ẹ' },
        ê: { ngang: 'ê', sac: 'ế', huyen: 'ề', hoi: 'ể', nga: 'ễ', nang: 'ệ' },
        i: { ngang: 'i', sac: 'í', huyen: 'ì', hoi: 'ỉ', nga: 'ĩ', nang: 'ị' },
        o: { ngang: 'o', sac: 'ó', huyen: 'ò', hoi: 'ỏ', nga: 'õ', nang: 'ọ' },
        ô: { ngang: 'ô', sac: 'ố', huyen: 'ồ', hoi: 'ổ', nga: 'ỗ', nang: 'ộ' },
        ơ: { ngang: 'ơ', sac: 'ớ', huyen: 'ờ', hoi: 'ở', nga: 'ỡ', nang: 'ợ' },
        u: { ngang: 'u', sac: 'ú', huyen: 'ù', hoi: 'ủ', nga: 'ũ', nang: 'ụ' },
        ư: { ngang: 'ư', sac: 'ứ', huyen: 'ừ', hoi: 'ử', nga: 'ữ', nang: 'ự' },
        y: { ngang: 'y', sac: 'ý', huyen: 'ỳ', hoi: 'ỷ', nga: 'ỹ', nang: 'ỵ' }
    };

    const CHAR_TO_BASE_TONE = {};
    Object.keys(VOWEL_TONE_TABLE).forEach(baseV => {
        const forms = VOWEL_TONE_TABLE[baseV];
        TONE_ORDER.forEach(tKey => {
            const ch = forms[tKey];
            CHAR_TO_BASE_TONE[ch] = { base: baseV, tone: tKey };
            CHAR_TO_BASE_TONE[ch.toUpperCase()] = { base: baseV.toUpperCase(), tone: tKey };
        });
    });

    const ONSET_ORDER = [
        'ngh',
        'ch', 'gh', 'gi', 'kh', 'ng', 'nh', 'ph', 'qu', 'th', 'tr',
        'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'q', 'r', 's', 't', 'v', 'x'
    ];

    // Hook cấu hình MP3 tĩnh cho lộ trình nâng cấp tương lai (mặc định tắt để tránh 404 console)
    const mp3Config = {
        enabled: false,
        basePath: './audio/vn/',
        availableTokens: null,
        failedTokens: new Set()
    };

    let playGen = 0;
    let currentAudioEl = null;
    const activeTimers = new Set();

    function scheduleLocal(fn, ms) {
        const id = setTimeout(() => {
            activeTimers.delete(id);
            fn();
        }, ms);
        activeTimers.add(id);
        return id;
    }

    function clearLocalTimers() {
        activeTimers.forEach(id => clearTimeout(id));
        activeTimers.clear();
    }

    function stop() {
        playGen++;
        clearLocalTimers();
        if (currentAudioEl) {
            try {
                currentAudioEl.pause();
                currentAudioEl.currentTime = 0;
            } catch (_) {}
            currentAudioEl = null;
        }
        if (typeof stopVietnameseSpeech === 'function') {
            stopVietnameseSpeech();
        }
    }

    const ASCII_SLUG_MAP = {
        'ă': 'a2',
        'â': 'a3',
        'đ': 'd9',
        'ê': 'e3',
        'ô': 'o3',
        'ơ': 'o7',
        'ư': 'u7'
    };

    function toMp3Slug(tokenKey) {
        if (!tokenKey) return '';
        let raw = String(tokenKey).normalize('NFC').trim().toLowerCase();
        // Hợp nhất consonant_ -> onset_ và rime_<1 nguyên âm> -> vowel_<nguyên âm> để tái sử dụng gọn nhẹ!
        if (raw.startsWith('consonant_')) {
            raw = `onset_${raw.slice('consonant_'.length)}`;
        } else if (raw.startsWith('rime_')) {
            const rPart = raw.slice('rime_'.length);
            if (rPart.length === 1 && VOWEL_TONE_TABLE[rPart]) {
                raw = `vowel_${rPart}`;
            }
        }
        let out = '';
        for (let i = 0; i < raw.length; i++) {
            const ch = raw[i];
            if (ASCII_SLUG_MAP[ch]) out += ASCII_SLUG_MAP[ch];
            else if (/^[a-z0-9_]$/.test(ch)) out += ch;
        }
        return out;
    }

    function enableMp3Pack(tokenList = null, basePath = './audio/vn/') {
        mp3Config.enabled = true;
        mp3Config.basePath = basePath.endsWith('/') ? basePath : `${basePath}/`;
        mp3Config.availableTokens = Array.isArray(tokenList)
            ? new Set(tokenList.map(toMp3Slug).filter(Boolean))
            : null;
        mp3Config.failedTokens.clear();
    }

    function disableMp3Pack() {
        mp3Config.enabled = false;
    }

    function canPlaySpeech(manual = false) {
        if (typeof SoundFX !== 'undefined' && SoundFX.muted) return false;
        if (manual) return true;
        if (typeof state !== 'undefined' && state && state.voiceEnabled === false) return false;
        return true;
    }

    function normalizePhonetic(token, opts = {}) {
        const raw = String(token || '').trim().toLowerCase();
        if (!raw) return '';
        // Phân biệt khi có chữ dễ trùng âm trong đáp án
        if (opts && opts.disambiguate) {
            if (raw === 'g') return 'gờ đơn';
            if (raw === 'gh') return 'gờ kép';
            if (raw === 'ng') return 'ngờ đơn';
            if (raw === 'ngh') return 'ngờ kép';
            if (raw === 'k') return 'ca';
            if (raw === 'c') return 'cờ';
            if (raw === 'y') return 'i dài';
            if (raw === 'i') return 'i ngắn';
            if (raw === 'ă') return 'á';
            if (raw === 'â') return 'ớ';
        }
        if (Object.prototype.hasOwnProperty.call(PHONETIC_READ_MAP, raw)) {
            return PHONETIC_READ_MAP[raw];
        }
        return raw;
    }

    function detectTone(syllable) {
        const str = String(syllable || '').normalize('NFC');
        for (let i = 0; i < str.length; i++) {
            const info = CHAR_TO_BASE_TONE[str[i]];
            if (info && info.tone !== 'ngang') {
                return info.tone;
            }
        }
        return 'ngang';
    }

    function stripTone(syllable) {
        const str = String(syllable || '').normalize('NFC');
        let out = '';
        for (let i = 0; i < str.length; i++) {
            const info = CHAR_TO_BASE_TONE[str[i]];
            out += info ? info.base : str[i];
        }
        return out;
    }

    function applyToneToVowel(vowelChar, toneKey) {
        const lower = String(vowelChar || '').toLowerCase();
        const isUpper = vowelChar && vowelChar !== lower;
        const row = VOWEL_TONE_TABLE[lower];
        if (!row) return vowelChar;
        const res = row[toneKey] || row.ngang;
        return isUpper ? res.toUpperCase() : res;
    }

    function applyToneToSyllable(baseSyllable, toneKey) {
        const clean = stripTone(String(baseSyllable || '').normalize('NFC'));
        if (!clean || !toneKey || toneKey === 'ngang') return clean;

        const lower = clean.toLowerCase();
        // Tìm danh sách vị trí nguyên âm trong phần vần (bỏ qua 'u' của 'qu' và 'i' của 'gi' nếu sau còn nguyên âm)
        let rimeStart = 0;
        if (lower.startsWith('qu') && lower.length > 2) {
            rimeStart = 2;
        } else if (lower.startsWith('gi') && lower.length > 2 && CHAR_TO_BASE_TONE[lower[2]]) {
            rimeStart = 2;
        }

        const vowelPositions = [];
        for (let i = rimeStart; i < lower.length; i++) {
            if (VOWEL_TONE_TABLE[lower[i]]) {
                vowelPositions.push(i);
            }
        }
        if (!vowelPositions.length) {
            // Trường hợp đặc biệt như 'gì' (gi + không có nguyên âm khác)
            for (let i = 0; i < lower.length; i++) {
                if (VOWEL_TONE_TABLE[lower[i]]) vowelPositions.push(i);
            }
        }
        if (!vowelPositions.length) return clean;

        let targetIdx = vowelPositions[0];
        if (vowelPositions.length >= 2) {
            // Ưu tiên nguyên âm có dấu mũ/móc đứng làm âm chính (ơ trước ư để 'ươ' luôn đặt dấu lên 'ơ', vd: bưởi, trường!)
            const primaryAccentedPos = vowelPositions.find(pos => ['ă', 'â', 'ê', 'ô', 'ơ'].includes(lower[pos]));
            if (primaryAccentedPos !== undefined) {
                targetIdx = primaryAccentedPos;
            } else {
                const hasCoda = vowelPositions[vowelPositions.length - 1] < lower.length - 1;
                const pairStr = lower[vowelPositions[0]] + lower[vowelPositions[1]];
                if (hasCoda || vowelPositions.length >= 3 || ['oa', 'oe', 'uy'].includes(pairStr)) {
                    targetIdx = vowelPositions[1];
                } else {
                    targetIdx = vowelPositions[0];
                }
            }
        }

        return clean.slice(0, targetIdx) + applyToneToVowel(clean[targetIdx], toneKey) + clean.slice(targetIdx + 1);
    }

    function parseSyllable(rawWord) {
        const clean = String(rawWord || '')
            .normalize('NFC')
            .replace(/[.,!?;:"'()—–\-…]/g, '')
            .trim();
        if (!clean) return null;

        const lower = clean.toLowerCase();
        const tone = detectTone(lower);
        const base = stripTone(lower);

        let onset = '';
        for (let i = 0; i < ONSET_ORDER.length; i++) {
            const cand = ONSET_ORDER[i];
            if (base.startsWith(cand)) {
                // Nếu chỉ là 'gi' đứng 1 mình như 'gì', onset là 'g', rime là 'i'
                if (cand === 'gi' && base === 'gi') {
                    onset = 'g';
                    break;
                }
                if (base.length > cand.length) {
                    onset = cand;
                    break;
                }
            }
        }

        const rimeBase = base.slice(onset.length);
        const rimeWithTone = lower.slice(onset.length);

        return {
            text: clean,
            lower,
            onset,
            rime: rimeBase || base,
            rimeWithTone: rimeWithTone || lower,
            base,
            tone
        };
    }

    function buildSpellSteps(spec) {
        if (!spec) return [];
        if (typeof spec === 'string') {
            spec = parseSyllable(spec);
            if (!spec) return [];
        }

        if (Array.isArray(spec.spell) && spec.spell.length) {
            return spec.spell.map((s, idx) => ({
                text: s,
                speak: s,
                part: idx === spec.spell.length - 1 ? 'word' : 'step'
            }));
        }

        const onset = (spec.onset || '').trim().toLowerCase();
        const rime = (spec.rime || spec.rimeBase || '').trim().toLowerCase();
        const tone = spec.tone || detectTone(spec.text || '');
        const base = (spec.base || stripTone(spec.text || `${onset}${rime}`)).trim().toLowerCase();
        const fullWord = (spec.text || applyToneToSyllable(base, tone)).trim();
        const steps = [];

        if (onset && rime) {
            steps.push({ text: onset, speak: normalizePhonetic(onset), tokenKey: `onset_${onset}`, part: 'onset' });
            steps.push({ text: rime, speak: normalizePhonetic(rime), tokenKey: `rime_${rime}`, part: 'rime' });
            steps.push({ text: base, speak: base, tokenKey: `syl_${base}`, part: 'base' });
            if (tone && tone !== 'ngang') {
                steps.push({ text: TONE_META[tone].readAs, speak: TONE_META[tone].readAs, tokenKey: `tone_${tone}`, part: 'tone' });
                steps.push({ text: fullWord, speak: fullWord, tokenKey: `word_${fullWord.toLowerCase()}`, part: 'word' });
            }
        } else {
            // Nguyên âm đứng một mình có dấu (vd: a - sắc - á)
            steps.push({ text: base, speak: normalizePhonetic(base), tokenKey: `vowel_${base}`, part: 'rime' });
            if (tone && tone !== 'ngang') {
                steps.push({ text: TONE_META[tone].readAs, speak: TONE_META[tone].readAs, tokenKey: `tone_${tone}`, part: 'tone' });
                steps.push({ text: fullWord, speak: fullWord, tokenKey: `word_${fullWord.toLowerCase()}`, part: 'word' });
            }
        }
        return steps;
    }

    function speakSingleUtterance(text, options, onFinish) {
        const clean = String(text || '').trim();
        if (!clean || !('speechSynthesis' in window)) {
            if (typeof onFinish === 'function') onFinish();
            return;
        }
        const myGen = playGen;
        let finished = false;
        const doneOnce = () => {
            if (finished) return;
            finished = true;
            if (myGen === playGen && typeof onFinish === 'function') {
                onFinish();
            }
        };

        try {
            const synth = window.speechSynthesis;
            if (synth.paused) synth.resume();
            if (typeof refreshVietnameseVoice === 'function' && (typeof cachedViVoice === 'undefined' || !cachedViVoice)) {
                refreshVietnameseVoice();
            }
            const utter = new SpeechSynthesisUtterance(clean);
            utter.lang = 'vi-VN';
            utter.rate = options && options.rate ? options.rate : 0.92;
            utter.pitch = options && options.pitch ? options.pitch : 1.12;
            if (typeof cachedViVoice !== 'undefined' && cachedViVoice) {
                utter.voice = cachedViVoice;
            }
            utter.onend = doneOnce;
            utter.onerror = doneOnce;
            synth.speak(utter);

            // Safety guard phòng trường hợp trình duyệt di động không bắn onend
            const guardMs = Math.max(950, Math.min(4200, clean.length * 145 + 650));
            scheduleLocal(doneOnce, guardMs);
        } catch (_) {
            doneOnce();
        }
    }

    function playMp3OrFallback(tokenKey, fallbackText, options, onFinish) {
        const myGen = playGen;
        const slug = toMp3Slug(tokenKey);
        const canTryMp3 = Boolean(
            mp3Config.enabled &&
            slug &&
            !mp3Config.failedTokens.has(slug) &&
            (!mp3Config.availableTokens || mp3Config.availableTokens.has(slug))
        );

        if (!canTryMp3) {
            speakSingleUtterance(fallbackText, options, onFinish);
            return;
        }

        try {
            const audio = new Audio(`${mp3Config.basePath}${slug}.mp3`);
            audio.preload = 'auto';
            currentAudioEl = audio;
            let settled = false;
            const settle = (fallback) => {
                if (settled) return;
                settled = true;
                if (currentAudioEl === audio) currentAudioEl = null;
                if (myGen !== playGen) return;
                if (fallback) {
                    mp3Config.failedTokens.add(slug);
                    speakSingleUtterance(fallbackText, options, onFinish);
                } else if (typeof onFinish === 'function') {
                    onFinish();
                }
            };
            audio.onended = () => settle(false);
            audio.onerror = () => settle(true);
            // Safety guard phòng trình duyệt di động không bắn onended
            scheduleLocal(() => settle(false), 4500);
            const p = audio.play();
            if (p && typeof p.catch === 'function') {
                p.catch(() => settle(true));
            }
        } catch (_) {
            mp3Config.failedTokens.add(slug);
            speakSingleUtterance(fallbackText, options, onFinish);
        }
    }

    // Hook MP3 tương lai: ưu tiên ./audio/vn/<tokenKey>.mp3 nếu đã bật gói audio, tự động fallback về TTS chuẩn
    function playToken(tokenKey, fallbackText, options = {}) {
        const manual = Boolean(options && options.manual);
        if (!canPlaySpeech(manual)) {
            if (typeof options.onDone === 'function') options.onDone();
            return;
        }
        if (!options.keepQueue) {
            stop();
        }
        const speakText = fallbackText || normalizePhonetic(tokenKey);
        playMp3OrFallback(tokenKey, speakText, options, () => {
            if (typeof options.onDone === 'function') options.onDone();
        });
    }

    function speakSequence(items, options = {}) {
        const manual = Boolean(options && options.manual);
        if (!canPlaySpeech(manual)) {
            if (typeof options.onDone === 'function') options.onDone();
            return;
        }
        const list = (Array.isArray(items) ? items : [items])
            .map(it => (typeof it === 'string' ? { text: it, speak: it, tokenKey: null } : it))
            .filter(it => it && String(it.speak || it.text || '').trim());

        if (!list.length) {
            if (typeof options.onDone === 'function') options.onDone();
            return;
        }

        stop();
        const myGen = playGen;
        const stepGapMs = options.gapMs !== undefined ? options.gapMs : 110;

        function runAt(idx) {
            if (myGen !== playGen) return;
            if (idx >= list.length) {
                if (typeof options.onDone === 'function') options.onDone();
                return;
            }
            const cur = list[idx];
            if (typeof options.onStep === 'function') {
                try { options.onStep(idx, cur); } catch (_) {}
            }
            playMp3OrFallback(cur.tokenKey, cur.speak || cur.text, options, () => {
                if (myGen !== playGen) return;
                scheduleLocal(() => runAt(idx + 1), stepGapMs);
            });
        }

        runAt(0);
    }

    // Đánh vần tách nhịp đồng bộ sáng chữ: ví dụ "bò" -> ["bờ", "o", "bo", "huyền", "bò"]
    function spellSyllable(spec, options = {}) {
        const steps = buildSpellSteps(spec);
        if (!steps.length) {
            if (typeof options.onDone === 'function') options.onDone();
            return [];
        }
        speakSequence(steps, {
            manual: options.manual !== undefined ? options.manual : true,
            rate: options.rate || 0.9,
            pitch: options.pitch || 1.12,
            gapMs: options.gapMs !== undefined ? options.gapMs : 130,
            onStep: options.onStep,
            onDone: options.onDone
        });
        return steps;
    }

    // Đánh vần nhiều tiếng liên tiếp cho từ ghép (vd: "cá cờ" -> đánh vần "cá", rồi "cờ", rồi đọc trơn "cá cờ")
    function spellPhrase(phraseText, options = {}) {
        const words = String(phraseText || '')
            .trim()
            .split(/\s+/)
            .filter(Boolean);
        if (!words.length) return;
        if (words.length === 1) {
            spellSyllable(words[0], options);
            return;
        }
        const seq = [];
        words.forEach(w => {
            const steps = buildSpellSteps(w);
            steps.forEach(st => seq.push(st));
        });
        seq.push({ text: phraseText, speak: phraseText, tokenKey: null, part: 'phrase' });
        speakSequence(seq, {
            manual: options.manual !== undefined ? options.manual : true,
            rate: options.rate || 0.92,
            pitch: options.pitch || 1.12,
            gapMs: 110,
            onStep: options.onStep,
            onDone: options.onDone
        });
    }

    function spellWordOnTap(wordText, options = {}) {
        const parsed = parseSyllable(wordText);
        if (!parsed) return;
        return spellSyllable(parsed, { manual: true, ...options });
    }

    function speakText(text, options = {}) {
        const manual = Boolean(options && options.manual);
        if (!canPlaySpeech(manual)) return;
        if (typeof speakVietnamese === 'function') {
            speakVietnamese(text, { manual, queue: Boolean(options.queue) });
        }
    }

    return {
        PHONETIC_READ_MAP,
        TONE_ORDER,
        TONE_META,
        VOWEL_TONE_TABLE,
        mp3Config,
        toMp3Slug,
        enableMp3Pack,
        disableMp3Pack,
        stop,
        normalizePhonetic,
        detectTone,
        stripTone,
        applyToneToVowel,
        applyToneToSyllable,
        parseSyllable,
        buildSpellSteps,
        playToken,
        speakSequence,
        spellSyllable,
        spellPhrase,
        spellWordOnTap,
        speakText
    };
})();
