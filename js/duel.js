/* =========================================================================
 * CHẾ ĐỘ ĐỐI KHÁNG CHIA ĐÔI MÀN HÌNH (DUEL MODE — MÀN HÌNH NGANG)
 * - Tự do chọn 1 hoặc 2 nhân vật cho CẢ HAI BÊN Trái & Phải (không trùng nhau)
 * - 5 nhân vật đấu phép: Công Chúa, Hoàng Tử, Phù Thủy, Mèo Con, Chó Con
 * - Bên phải có thể do Máy AI (3 tốc độ) hoặc Người chơi 2 điều khiển
 * - Tận dụng đầy đủ 8 dạng bài tập hiện có + Tùy chọn Bật/Tắt Tập viết số
 * - 3 kiểu thi đấu: Song song độc lập | Chung 1 câu hỏi | Luân phiên từng lượt
 * - Cơ chế phân thắng bại: Đấu phép thuật — Kéo co cột năng lượng
 * ========================================================================= */

const DUEL_CHAR_ORDER = ['princess', 'prince', 'witch', 'cat', 'dog'];

const DUEL_CHARACTERS = {
    princess: {
        key: 'princess',
        name: 'Công Chúa',
        shortName: 'Công Chúa',
        emoji: '👸',
        icon: '💖',
        faces: 'right',
        themeClass: 'duel-theme-pink',
        accentColor: '#ff3b6b',
        borderColor: '#ff5c8a',
        softBg: '#fff0f6',
        arenaTint: '#ffd6e8',
        beamColorStart: '#ff3b6b',
        beamColorMid: '#ff7597',
        beamColorTip: '#ffd166',
        beamGlow: 'rgba(255, 92, 138, 0.72)',
        gaugeStart: '#ff5c8a',
        gaugeEnd: '#fbbf24',
        projectiles: ['💖', '🌟', '✨', '👑'],
        companionPriority: ['cat', 'prince', 'dog', 'witch'],
        readyQuote: 'Sẵn sàng đấu phép! ✨',
        castQuotes: [
            'Tia sao lấp lánh! ✨',
            'Chưởng cầu vồng hồng! 🌈',
            'Phép thuật trái tim! 💖',
            'Công Chúa ra chiêu! 👑'
        ],
        oopsQuotes: [
            'Ối! Nhầm xíu rồi~ 😮',
            'Để Công Chúa đếm lại nhé! ✨',
            'Hihi! Chưa trúng rồi~ 💖'
        ],
        winBubble: 'Chiến thắng rồi! Hoan hô! 🏆✨',
        tracingColors: {
            upcomingOuter: '#FFE3EC',
            upcomingInner: '#FFF9FB',
            upcomingDash: '#FFA6C1',
            activeOuter: '#FFD1E0',
            activeInner: '#FFFFFF',
            activeDash: '#FF5C8A',
            strokeMain: '#FF3B6B',
            strokeCore: '#FFF5F8',
            strokeCoreActive: '#FFE3EC',
            strokeGlow: '#FF5C8A',
            particles: ['#FFD166', '#FF5C8A', '#FF85A8', '#34D399', '#A855F7'],
            confetti: ['#FF5C8A', '#FFD166', '#34D399', '#38BDF8', '#C084FC']
        }
    },
    prince: {
        key: 'prince',
        name: 'Hoàng Tử',
        shortName: 'Hoàng Tử',
        emoji: '🤴',
        icon: '⚡',
        faces: 'right',
        themeClass: 'duel-theme-blue',
        accentColor: '#2563eb',
        borderColor: '#3b82f6',
        softBg: '#eff6ff',
        arenaTint: '#dbeafe',
        beamColorStart: '#1d4ed8',
        beamColorMid: '#38bdf8',
        beamColorTip: '#ffd166',
        beamGlow: 'rgba(59, 130, 246, 0.72)',
        gaugeStart: '#2563eb',
        gaugeEnd: '#38bdf8',
        projectiles: ['💙', '⚡', '🌟', '🛡️'],
        companionPriority: ['dog', 'princess', 'cat', 'witch'],
        readyQuote: 'Quyền trượng sẵn sàng! ⚡',
        castQuotes: [
            'Quyền trượng tia chớp! ⚡',
            'Ánh sáng hoàng gia! 💙',
            'Ngôi sao dũng cảm! 🌟',
            'Hoàng Tử tung chưởng! 🛡️'
        ],
        oopsQuotes: [
            'Ái chà! Nhầm chút xíu! 😮',
            'Hoàng Tử đếm lại ngay đây! ⚡',
            'Suýt nữa thì trúng! 💙'
        ],
        winBubble: 'Hoàng Tử chiến thắng rồi! 🏆⚡',
        tracingColors: {
            upcomingOuter: '#DBEAFE',
            upcomingInner: '#F8FBFF',
            upcomingDash: '#93C5FD',
            activeOuter: '#BFDBFE',
            activeInner: '#FFFFFF',
            activeDash: '#3B82F6',
            strokeMain: '#2563EB',
            strokeCore: '#EFF6FF',
            strokeCoreActive: '#DBEAFE',
            strokeGlow: '#3B82F6',
            particles: ['#FFD166', '#3B82F6', '#60A5FA', '#34D399', '#F59E0B'],
            confetti: ['#3B82F6', '#FFD166', '#34D399', '#60A5FA', '#F59E0B']
        }
    },
    witch: {
        key: 'witch',
        name: 'Phù Thủy',
        shortName: 'Phù Thủy',
        emoji: '🧙‍♀️',
        icon: '🔮',
        faces: 'left',
        themeClass: 'duel-theme-purple',
        accentColor: '#7e22ce',
        borderColor: '#a855f7',
        softBg: '#faf5ff',
        arenaTint: '#e9d5ff',
        beamColorStart: '#6b21a8',
        beamColorMid: '#a855f7',
        beamColorTip: '#e879f9',
        beamGlow: 'rgba(168, 85, 247, 0.72)',
        gaugeStart: '#7e22ce',
        gaugeEnd: '#c084fc',
        projectiles: ['🔮', '✨', '💜', '🍬'],
        companionPriority: ['cat', 'dog', 'princess', 'prince'],
        readyQuote: 'Hihi! Thử tài xem nào~ 🔮',
        castQuotes: [
            'Úm ba la kẹo tím! 🔮',
            'Phép thuật xoáy lốc! ✨',
            'Hihi! Xem chiêu này nhé~ 💜',
            'Kéo năng lượng về đây! 🍬'
        ],
        oopsQuotes: [
            'Ối! Nhầm phép rồi~ 😮',
            'Ủa? Để cô đếm lại nào~ 🔮',
            'Hihi! Xịt phép mất tiêu~ ✨'
        ],
        winBubble: 'Hihi! Phù Thủy thắng keo này! 🔮🏆',
        tracingColors: {
            upcomingOuter: '#EDE9FE',
            upcomingInner: '#FAF5FF',
            upcomingDash: '#C084FC',
            activeOuter: '#DDD6FE',
            activeInner: '#FFFFFF',
            activeDash: '#9333EA',
            strokeMain: '#7E22CE',
            strokeCore: '#FAF5FF',
            strokeCoreActive: '#F3E8FF',
            strokeGlow: '#A855F7',
            particles: ['#C084FC', '#FDE047', '#E879F9', '#A855F7', '#F472B6'],
            confetti: ['#A855F7', '#FDE047', '#EC4899', '#38BDF8', '#C084FC']
        }
    },
    cat: {
        key: 'cat',
        name: 'Mèo Con',
        shortName: 'Mèo Con',
        emoji: '🐱',
        icon: '🐾',
        faces: 'right',
        themeClass: 'duel-theme-teal',
        accentColor: '#0d9488',
        borderColor: '#14b8a6',
        softBg: '#f0fdfa',
        arenaTint: '#ccfbf1',
        beamColorStart: '#0f766e',
        beamColorMid: '#2dd4bf',
        beamColorTip: '#fef08a',
        beamGlow: 'rgba(20, 184, 166, 0.72)',
        gaugeStart: '#0d9488',
        gaugeEnd: '#2dd4bf',
        projectiles: ['🐾', '🐟', '✨', '🎀'],
        companionPriority: ['princess', 'dog', 'witch', 'prince'],
        readyQuote: 'Meo meo! Sẵn sàng nào! 🐾',
        castQuotes: [
            'Meo meo! Chưởng vuốt sao! 🐾',
            'Phép thuật mèo con! 🐱',
            'Nhanh như mèo nào! ✨',
            'Tia cá sao lấp lánh! 🐟'
        ],
        oopsQuotes: [
            'Meo~ Đếm nhầm mất tiêu! 🐱',
            'Khoan đã, Mèo đếm lại nhé~ 🐾',
            'Meo ối! Xịt phép rồi~ ✨'
        ],
        winBubble: 'Meo meo! Mèo Con thắng rồi! 🏆🐾',
        tracingColors: {
            upcomingOuter: '#CCFBF1',
            upcomingInner: '#F0FDFA',
            upcomingDash: '#5EEAD4',
            activeOuter: '#99F6E4',
            activeInner: '#FFFFFF',
            activeDash: '#14B8A6',
            strokeMain: '#0D9488',
            strokeCore: '#F0FDFA',
            strokeCoreActive: '#CCFBF1',
            strokeGlow: '#14B8A6',
            particles: ['#2DD4BF', '#FFD166', '#FF85A8', '#34D399', '#38BDF8'],
            confetti: ['#14B8A6', '#FFD166', '#FF85A8', '#34D399', '#38BDF8']
        }
    },
    dog: {
        key: 'dog',
        name: 'Chó Con',
        shortName: 'Chó Con',
        emoji: '🐶',
        icon: '🦴',
        faces: 'right',
        themeClass: 'duel-theme-amber',
        accentColor: '#ea580c',
        borderColor: '#f59e0b',
        softBg: '#fffbeb',
        arenaTint: '#fde68a',
        beamColorStart: '#ea580c',
        beamColorMid: '#f59e0b',
        beamColorTip: '#fef08a',
        beamGlow: 'rgba(245, 158, 11, 0.76)',
        gaugeStart: '#ea580c',
        gaugeEnd: '#fbbf24',
        projectiles: ['🦴', '🐾', '⭐', '☀️'],
        companionPriority: ['prince', 'cat', 'princess', 'witch'],
        readyQuote: 'Gâu gâu! Đấu phép thôi! 🦴',
        castQuotes: [
            'Gâu gâu! Siêu phép cún con! 🐶',
            'Chưởng xương vàng! 🦴',
            'Vẫy đuôi tung phép nào! 🐾',
            'Tia nắng mặt trời! ☀️'
        ],
        oopsQuotes: [
            'Gâu ối! Nhầm chút xíu thôi! 🐶',
            'Để Cún Con đếm lại nào! 🦴',
            'Gâu~ Suýt nữa trúng rồi! ⭐'
        ],
        winBubble: 'Gâu gâu! Chó Con thắng rồi! 🏆🦴',
        tracingColors: {
            upcomingOuter: '#FEF3C7',
            upcomingInner: '#FFFDF5',
            upcomingDash: '#FCD34D',
            activeOuter: '#FDE68A',
            activeInner: '#FFFFFF',
            activeDash: '#F59E0B',
            strokeMain: '#EA580C',
            strokeCore: '#FFFBEB',
            strokeCoreActive: '#FEF3C7',
            strokeGlow: '#F59E0B',
            particles: ['#F59E0B', '#FDE047', '#FB923C', '#34D399', '#38BDF8'],
            confetti: ['#F59E0B', '#F97316', '#FDE047', '#34D399', '#38BDF8']
        }
    }
};

function sanitizeDuelTeams(leftTeam, rightTeam) {
    const cleanOne = (arr) => {
        const list = Array.isArray(arr) ? arr : (typeof arr === 'string' ? [arr] : []);
        const out = [];
        for (const k of list) {
            if (DUEL_CHARACTERS[k] && !out.includes(k) && out.length < 2) {
                out.push(k);
            }
        }
        return out;
    };

    let left = cleanOne(leftTeam);
    let right = cleanOne(rightTeam);

    if (!left.length) {
        const fallbackL = DUEL_CHAR_ORDER.find(k => !right.includes(k)) || 'princess';
        left = [fallbackL];
    }
    // Đảm bảo hai bên tuyệt đối không trùng nhân vật
    right = right.filter(k => !left.includes(k));
    if (!right.length) {
        const fallbackR = DUEL_CHAR_ORDER.find(k => !left.includes(k)) || 'prince';
        right = [fallbackR];
    }
    return { leftTeam: left, rightTeam: right };
}

function buildDuelTeamInfo(teamKeys, side = 'left') {
    const keys = (Array.isArray(teamKeys) ? teamKeys : [teamKeys])
        .filter(k => DUEL_CHARACTERS[k])
        .slice(0, 2);
    if (!keys.length) keys.push(side === 'right' ? 'prince' : 'princess');

    const primary = DUEL_CHARACTERS[keys[0]];
    const secondary = keys[1] ? DUEL_CHARACTERS[keys[1]] : null;
    const isDuo = Boolean(secondary);
    const dir = side === 'right' ? '270deg' : '90deg';

    const beamGrad = isDuo
        ? `linear-gradient(${dir}, ${primary.beamColorStart} 0%, ${secondary.beamColorMid} 54%, ${primary.beamColorTip} 100%)`
        : `linear-gradient(${dir}, ${primary.beamColorStart} 0%, ${primary.beamColorMid} 58%, ${primary.beamColorTip} 100%)`;

    const gaugeGrad = isDuo
        ? `linear-gradient(${dir}, ${primary.gaugeStart} 0%, ${secondary.gaugeEnd} 100%)`
        : `linear-gradient(${dir}, ${primary.gaugeStart} 0%, ${primary.gaugeEnd} 100%)`;

    const projectiles = isDuo
        ? [
            primary.projectiles[0],
            secondary.projectiles[0],
            primary.projectiles[1],
            secondary.projectiles[1],
            primary.projectiles[2]
        ]
        : [...primary.projectiles];

    const castQuotes = isDuo
        ? [
            ...primary.castQuotes.slice(0, 2),
            ...secondary.castQuotes.slice(0, 2),
            'Hợp lực siêu mạnh! 🌟'
        ]
        : [...primary.castQuotes];

    const oopsQuotes = isDuo
        ? [...primary.oopsQuotes.slice(0, 2), ...secondary.oopsQuotes.slice(0, 2)]
        : [...primary.oopsQuotes];

    return {
        keys,
        primary,
        secondary,
        isDuo,
        emoji: isDuo ? `${primary.emoji}${secondary.emoji}` : primary.emoji,
        icon: primary.icon,
        shortName: isDuo ? `${primary.shortName} & ${secondary.shortName}` : primary.shortName,
        displayName: isDuo ? `${primary.name} & ${secondary.name}` : primary.name,
        speechName: isDuo ? `${primary.name} và ${secondary.name}` : primary.name,
        themeClass: primary.themeClass,
        accentColor: primary.accentColor,
        borderColor: primary.borderColor,
        softBg: primary.softBg,
        arenaTint: primary.arenaTint,
        beamGrad,
        beamGlow: primary.beamGlow,
        gaugeGrad,
        projectiles,
        tracingColors: primary.tracingColors,
        readyQuote: isDuo ? `${primary.shortName} & ${secondary.shortName} sẵn sàng! ✨` : primary.readyQuote,
        castQuotes,
        oopsQuotes,
        winBubble: isDuo ? 'Hợp lực chiến thắng! Hoan hô! 🏆✨' : primary.winBubble
    };
}

const DUEL_AI_SPEEDS = {
    easy: {
        key: 'easy',
        label: '🌱 Dễ',
        desc: 'Máy AI giải chậm rãi, đôi lúc nhầm nhẹ cho bé dễ thắng',
        solveMinMs: 8500,
        solveMaxMs: 12500,
        traceMs: 4400,
        mistakeChance: 0.28,
        turnMinMs: 3600,
        turnMaxMs: 5200
    },
    medium: {
        key: 'medium',
        label: '⚡ Vừa',
        desc: 'Máy AI giải vừa nhịp, trận kéo co cân tài cân sức',
        solveMinMs: 5600,
        solveMaxMs: 8400,
        traceMs: 3200,
        mistakeChance: 0.14,
        turnMinMs: 2800,
        turnMaxMs: 4200
    },
    hard: {
        key: 'hard',
        label: '🔥 Khó',
        desc: 'Máy AI siêu nhanh và chính xác — thử thách gay cấn!',
        solveMinMs: 3600,
        solveMaxMs: 5600,
        traceMs: 2200,
        mistakeChance: 0.05,
        turnMinMs: 2000,
        turnMaxMs: 3200
    }
};

const DUEL_BATTLE_FORMATS = {
    parallel: {
        key: 'parallel',
        title: 'Song song độc lập',
        short: '⚡ Song song',
        desc: 'Mỗi bên 1 bài tập riêng, giải cùng lúc — ai đúng nhiều & nhanh hơn đẩy cột năng lượng sang đối thủ!'
    },
    shared: {
        key: 'shared',
        title: 'Chung 1 câu hỏi',
        short: '🎯 Chung câu',
        desc: 'Hai bên cùng nhìn 1 đề giống hệt nhau — ai hoàn thành đúng trước sẽ tung chưởng và chuyển sang câu mới!'
    },
    turn: {
        key: 'turn',
        title: 'Luân phiên từng lượt',
        short: '🔄 Luân phiên',
        desc: 'Hai bên thay phiên nhau ra chiêu! Đúng nhanh trong vạch sao vàng tung Siêu Phép +2, sai sẽ mất lượt!'
    }
};

/* =========================================================================
 * BỘ SINH SỐ NGẪU NHIÊN CÓ HẠT GIỐNG (ĐẢM BẢO ĐỀ CHUNG GIỐNG HỆT 2 BÊN)
 * ========================================================================= */
function createDuelRng(seed) {
    let s = (Math.abs(Math.floor(seed)) % 2147483647) || 1;
    return function nextRand() {
        s = (s * 48271) % 2147483647;
        return (s - 1) / 2147483646;
    };
}

function duelSeededShuffle(arr, seed) {
    const out = [...arr];
    const rand = createDuelRng(seed + 137);
    for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}

function duelPickDistinctDistractors(targetNum, poolNums, neededCount, seed) {
    const picked = [];
    const primary = duelSeededShuffle(poolNums.filter(n => n !== targetNum), seed + 19);
    for (const n of primary) {
        if (picked.length >= neededCount) break;
        if (!picked.includes(n)) picked.push(n);
    }
    const fallback = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(n => n !== targetNum && !picked.includes(n));
    for (const n of fallback) {
        if (picked.length >= neededCount) break;
        picked.push(n);
    }
    return picked;
}

/* =========================================================================
 * NHÂN VẬT SVG RIÊNG CHO SÂN ĐẤU ĐỐI KHÁNG (5 NHÂN VẬT — ID ĐỘC LẬP)
 * ========================================================================= */
function buildDuelPrincessSVG(idPrefix = 'duel') {
    const dressId = `duelPrDress_${idPrefix}`;
    const crownId = `duelPrCrown_${idPrefix}`;
    return `
        <svg viewBox="0 0 138 144" class="duel-char-svg">
            <defs>
                <linearGradient id="${dressId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FF9EB5"/>
                    <stop offset="55%" stop-color="#FF5C8A"/>
                    <stop offset="100%" stop-color="#E11D48"/>
                </linearGradient>
                <linearGradient id="${crownId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FFF3B0"/>
                    <stop offset="100%" stop-color="#F59E0B"/>
                </linearGradient>
            </defs>
            <ellipse cx="64" cy="134" rx="28" ry="6" fill="#9E1F47" opacity="0.22"/>
            <g class="duel-char-float">
                <!-- Tóc dài óng ả -->
                <path d="M 42 50 C 26 68 32 106 54 112 C 74 116 90 100 88 74 C 86 52 72 40 58 40 Z"
                    fill="#92400E" stroke="#6B2F08" stroke-width="1.8"/>
                <!-- Đôi giày hồng -->
                <ellipse cx="52" cy="128" rx="8.5" ry="4.5" fill="#E11D48" stroke="#FFF" stroke-width="1.4"/>
                <ellipse cx="75" cy="128" rx="8.5" ry="4.5" fill="#FF4769" stroke="#FFF" stroke-width="1.4"/>
                <!-- Chân -->
                <line x1="54" y1="110" x2="52" y2="125" stroke="#FFE0BD" stroke-width="7" stroke-linecap="round"/>
                <line x1="72" y1="110" x2="74" y2="125" stroke="#FFE0BD" stroke-width="7" stroke-linecap="round"/>
                <!-- Váy công chúa bồng bềnh -->
                <path d="M 48 80 Q 28 106 28 118 Q 64 126 98 117 Q 92 102 78 80 Z"
                    fill="url(#${dressId})" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M 47 82 Q 63 87 79 82" fill="none" stroke="#FFD166" stroke-width="4.5" stroke-linecap="round"/>
                <!-- Áo công chúa -->
                <path d="M 49 66 Q 63 62 77 66 L 78 82 Q 63 86 48 82 Z"
                    fill="#FF477E" stroke="#FFFFFF" stroke-width="1.8"/>
                <!-- Tay trái -->
                <path d="M 49 71 Q 36 78 33 87" fill="none" stroke="#FFE0BD" stroke-width="6.5" stroke-linecap="round"/>
                <circle cx="49" cy="70" r="6" fill="#FF85A8" stroke="#FFF" stroke-width="1.4"/>
                <!-- Tay phải cầm đũa phép sao vàng hướng sang Phải -->
                <g class="duel-wand-arm-left">
                    <path d="M 77 71 Q 94 70 104 60" fill="none" stroke="#FFE0BD" stroke-width="6.5" stroke-linecap="round"/>
                    <circle cx="77" cy="70" r="6" fill="#FF85A8" stroke="#FFF" stroke-width="1.4"/>
                    <circle cx="105" cy="59" r="4.2" fill="#FFE0BD"/>
                    <line x1="105" y1="59" x2="124" y2="41" stroke="#F472B6" stroke-width="3.6" stroke-linecap="round"/>
                    <g transform="translate(125, 39)">
                        <circle cx="0" cy="0" r="11" fill="#FFD166" opacity="0.38"/>
                        <polygon points="0,-10 2.8,-3 10,-2.4 4.4,2.2 6.2,9.4 0,5.4 -6.2,9.4 -4.4,2.2 -10,-2.4 -2.8,-3"
                            fill="#FFD166" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/>
                    </g>
                </g>
                <!-- Đầu & mặt Công Chúa -->
                <circle cx="64" cy="46" r="20" fill="#FFE8D6" stroke="#F5C6A5" stroke-width="1.6"/>
                <!-- Tóc mái -->
                <path d="M 44 43 Q 52 24 66 25 Q 81 26 84 42 Q 74 34 64 38 Q 53 33 44 43 Z"
                    fill="#92400E" stroke="#6B2F08" stroke-width="1.3"/>
                <ellipse cx="54" cy="52" rx="4.2" ry="2.4" fill="#FF85A8" opacity="0.72"/>
                <ellipse cx="75" cy="52" rx="4.2" ry="2.4" fill="#FF85A8" opacity="0.72"/>
                <!-- Mắt hướng sang phải -->
                <circle cx="58" cy="46" r="3.6" fill="#3B1F2B"/>
                <circle cx="59.2" cy="44.8" r="1.3" fill="#FFF"/>
                <circle cx="72" cy="46" r="3.6" fill="#3B1F2B"/>
                <circle cx="73.2" cy="44.8" r="1.3" fill="#FFF"/>
                <path d="M 60 54 Q 65 59 71 54" fill="none" stroke="#C93B5B" stroke-width="2.4" stroke-linecap="round"/>
                <!-- Vương miện vàng -->
                <g transform="translate(64, 24)">
                    <polygon points="-14,5 -16,-8 -5,-2 0,-14 5,-2 16,-8 14,5"
                        fill="url(#${crownId})" stroke="#D97706" stroke-width="1.6" stroke-linejoin="round"/>
                    <circle cx="0" cy="-4.5" r="2.7" fill="#FF3B6B"/>
                    <circle cx="-8.5" cy="-1.5" r="1.8" fill="#38BDF8"/>
                    <circle cx="8.5" cy="-1.5" r="1.8" fill="#38BDF8"/>
                </g>
            </g>
        </svg>
    `;
}

function buildDuelPrinceSVG(idPrefix = 'duel') {
    const tunicId = `duelPcTunic_${idPrefix}`;
    const crownId = `duelPcCrown_${idPrefix}`;
    return `
        <svg viewBox="0 0 138 144" class="duel-char-svg">
            <defs>
                <linearGradient id="${tunicId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#60A5FA"/>
                    <stop offset="55%" stop-color="#2563EB"/>
                    <stop offset="100%" stop-color="#1D4ED8"/>
                </linearGradient>
                <linearGradient id="${crownId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FFF3B0"/>
                    <stop offset="100%" stop-color="#F59E0B"/>
                </linearGradient>
            </defs>
            <ellipse cx="64" cy="134" rx="28" ry="6" fill="#1E3A8A" opacity="0.22"/>
            <g class="duel-char-float">
                <!-- Áo choàng Hoàng Tử bay phía sau (bên trái) -->
                <path d="M 54 66 C 30 72 22 94 24 114 C 36 118 48 114 56 104 Z"
                    fill="#1E3A8A" stroke="#60A5FA" stroke-width="1.8" stroke-linejoin="round"/>
                <!-- Chân & Ủng hoàng gia -->
                <line x1="55" y1="106" x2="52" y2="125" stroke="#E2E8F0" stroke-width="7.2" stroke-linecap="round"/>
                <line x1="73" y1="106" x2="76" y2="125" stroke="#FFFFFF" stroke-width="7.2" stroke-linecap="round"/>
                <line x1="53" y1="118" x2="52" y2="126" stroke="#92400E" stroke-width="7.8" stroke-linecap="round"/>
                <line x1="75" y1="118" x2="76" y2="126" stroke="#B45309" stroke-width="7.8" stroke-linecap="round"/>
                <ellipse cx="53" cy="128" rx="8.5" ry="4.4" fill="#92400E" stroke="#FFF" stroke-width="1.3"/>
                <ellipse cx="77" cy="128" rx="8.5" ry="4.4" fill="#B45309" stroke="#FFF" stroke-width="1.3"/>
                <!-- Áo choàng thân Hoàng Tử -->
                <path d="M 48 84 L 44 108 Q 64 114 84 108 L 80 84 Z"
                    fill="#3B82F6" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
                <path d="M 45 105 Q 64 111 83 105" fill="none" stroke="#FFD166" stroke-width="2.6" stroke-linecap="round"/>
                <path d="M 49 66 Q 64 62 79 66 L 80 86 Q 64 90 48 86 Z"
                    fill="url(#${tunicId})" stroke="#FFFFFF" stroke-width="1.8"/>
                <path d="M 48 85 Q 64 89 80 85" fill="none" stroke="#FFD166" stroke-width="4.5" stroke-linecap="round"/>
                <rect x="60.5" y="82.5" width="7" height="5.5" rx="1.4" fill="#FFF3B0" stroke="#D97706" stroke-width="1.2"/>
                <!-- Tay trái -->
                <path d="M 49 71 Q 38 79 35 88" fill="none" stroke="#2563EB" stroke-width="6.8" stroke-linecap="round"/>
                <circle cx="34" cy="89" r="4" fill="#FFE0BD"/>
                <!-- Tay phải cầm Quyền Trượng Sao Xanh hướng sang Phải -->
                <g class="duel-wand-arm-left">
                    <path d="M 78 71 Q 94 70 104 60" fill="none" stroke="#2563EB" stroke-width="6.8" stroke-linecap="round"/>
                    <circle cx="105" cy="59" r="4.2" fill="#FFE0BD"/>
                    <line x1="105" y1="59" x2="124" y2="41" stroke="#D97706" stroke-width="3.8" stroke-linecap="round"/>
                    <g transform="translate(125, 39)">
                        <circle cx="0" cy="0" r="11" fill="#38BDF8" opacity="0.4"/>
                        <polygon points="0,-10 2.8,-3 10,-2.4 4.4,2.2 6.2,9.4 0,5.4 -6.2,9.4 -4.4,2.2 -10,-2.4 -2.8,-3"
                            fill="#60A5FA" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/>
                    </g>
                </g>
                <!-- Đầu & mặt Hoàng Tử -->
                <circle cx="64" cy="46" r="20" fill="#FFE8D6" stroke="#F5C6A5" stroke-width="1.6"/>
                <path d="M 43 44 C 42 26 56 21 70 23 C 82 25 87 35 84 44 C 77 35 66 34 55 37 C 49 39 45 42 43 44 Z"
                    fill="#5C3A21" stroke="#3E2513" stroke-width="1.4"/>
                <ellipse cx="54" cy="52" rx="4" ry="2.2" fill="#FF85A8" opacity="0.58"/>
                <ellipse cx="75" cy="52" rx="4" ry="2.2" fill="#FF85A8" opacity="0.58"/>
                <circle cx="58" cy="46" r="3.6" fill="#1E293B"/>
                <circle cx="59.2" cy="44.8" r="1.3" fill="#FFF"/>
                <circle cx="72" cy="46" r="3.6" fill="#1E293B"/>
                <circle cx="73.2" cy="44.8" r="1.3" fill="#FFF"/>
                <path d="M 60 54 Q 65 59 71 54" fill="none" stroke="#C93B5B" stroke-width="2.4" stroke-linecap="round"/>
                <!-- Vương miện Hoàng Tử -->
                <g transform="translate(64, 23)">
                    <polygon points="-14,5 -16,-8 -5,-2 0,-14 5,-2 16,-8 14,5"
                        fill="url(#${crownId})" stroke="#D97706" stroke-width="1.6" stroke-linejoin="round"/>
                    <circle cx="0" cy="-4.5" r="2.7" fill="#2563EB"/>
                    <circle cx="-8.5" cy="-1.5" r="1.8" fill="#FF5C77"/>
                    <circle cx="8.5" cy="-1.5" r="1.8" fill="#FF5C77"/>
                </g>
            </g>
        </svg>
    `;
}

function buildDuelWitchSVG(idPrefix = 'duel') {
    // Tái sử dụng thiết kế Cô Phù Thủy Kẹo Tím nhưng đổi tên ID gradient riêng theo idPrefix
    if (typeof buildSceneWitchSVG === 'function') {
        return buildSceneWitchSVG()
            .replace(/witchDressGrad/g, `duelWitchDressGrad_${idPrefix}`)
            .replace(/witchHatGrad/g, `duelWitchHatGrad_${idPrefix}`)
            .replace(/broomWoodGrad/g, `duelBroomWoodGrad_${idPrefix}`)
            .replace('class="w-full h-auto drop-shadow-md overflow-visible"', 'class="duel-char-svg"');
    }
    return '<div class="text-5xl">🧙‍♀️</div>';
}

function buildDuelCatSVG(idPrefix = 'duel') {
    const capeId = `duelCatCape_${idPrefix}`;
    const furId = `duelCatFur_${idPrefix}`;
    return `
        <svg viewBox="0 0 138 144" class="duel-char-svg">
            <defs>
                <linearGradient id="${capeId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#5EEAD4"/>
                    <stop offset="55%" stop-color="#14B8A6"/>
                    <stop offset="100%" stop-color="#0F766E"/>
                </linearGradient>
                <linearGradient id="${furId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FFFFFF"/>
                    <stop offset="100%" stop-color="#FFF1F6"/>
                </linearGradient>
            </defs>
            <ellipse cx="64" cy="134" rx="27" ry="5.5" fill="#0F766E" opacity="0.22"/>
            <g class="duel-char-float">
                <!-- Đuôi mèo con cong xù vẫy phía sau -->
                <path d="M 44 106 C 17 101 14 70 28 62 C 36 58 40 67 33 74"
                    fill="none" stroke="#FFF9FB" stroke-width="10.5" stroke-linecap="round"/>
                <path d="M 44 106 C 17 101 14 70 28 62"
                    fill="none" stroke="#F9A8D4" stroke-width="4.2" stroke-linecap="round" opacity="0.72"/>
                <!-- Áo choàng phép thuật xanh ngọc bay phía sau -->
                <path d="M 49 77 C 28 84 22 106 28 119 C 40 122 52 116 58 106 Z"
                    fill="url(#${capeId})" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
                <circle cx="38" cy="105" r="2.2" fill="#FEF08A"/>
                <circle cx="45" cy="96" r="1.7" fill="#FEF08A"/>
                <!-- Đôi chân mèo con & đệm chân hồng -->
                <rect x="47" y="109" width="12" height="19" rx="6" fill="#FFE8F0" stroke="#F5B8CC" stroke-width="1.5"/>
                <rect x="67" y="109" width="12" height="19" rx="6" fill="#FFF9FB" stroke="#F5B8CC" stroke-width="1.5"/>
                <ellipse cx="53" cy="127" rx="7.5" ry="4" fill="#FFA6C1" stroke="#FFFFFF" stroke-width="1.2"/>
                <ellipse cx="73" cy="127" rx="7.5" ry="4" fill="#FFA6C1" stroke="#FFFFFF" stroke-width="1.2"/>
                <!-- Thân mèo con bầu bĩnh -->
                <ellipse cx="63" cy="97" rx="22" ry="22.5" fill="url(#${furId})" stroke="#F5B8CC" stroke-width="1.8"/>
                <ellipse cx="65" cy="100" rx="13.5" ry="13" fill="#FFEFF5"/>
                <!-- Tay trái mèo con -->
                <path d="M 45 86 Q 36 93 38 100" fill="none" stroke="#FFF9FB" stroke-width="8.5" stroke-linecap="round"/>
                <circle cx="38" cy="101" r="4.8" fill="#FFF9FB" stroke="#F5B8CC" stroke-width="1.3"/>
                <circle cx="38" cy="101.5" r="2.1" fill="#FFA6C1"/>
                <!-- Nơ cổ xanh ngọc & chuông vàng lấp lánh -->
                <g transform="translate(64, 77)">
                    <path d="M -14 -2 Q 0 4 14 -2" fill="none" stroke="#14B8A6" stroke-width="4.5" stroke-linecap="round"/>
                    <polygon points="-3,0 -12,-6 -12,6" fill="#2DD4BF" stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round"/>
                    <polygon points="3,0 12,-6 12,6" fill="#2DD4BF" stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round"/>
                    <circle cx="0" cy="3" r="5" fill="#FFD166" stroke="#D97706" stroke-width="1.3"/>
                    <circle cx="0" cy="4.2" r="1.3" fill="#92400E"/>
                </g>
                <!-- Tay phải cầm Đũa Phép Mèo Sao hướng sang Phải -->
                <g class="duel-wand-arm-left">
                    <path d="M 80 84 Q 95 79 104 66" fill="none" stroke="#FFF9FB" stroke-width="8.5" stroke-linecap="round"/>
                    <circle cx="105" cy="65" r="5" fill="#FFF9FB" stroke="#F5B8CC" stroke-width="1.3"/>
                    <circle cx="105" cy="65" r="2.2" fill="#FFA6C1"/>
                    <line x1="106" y1="64" x2="123" y2="43" stroke="#14B8A6" stroke-width="3.8" stroke-linecap="round"/>
                    <g transform="translate(124, 41)">
                        <circle cx="0" cy="0" r="11.5" fill="#5EEAD4" opacity="0.45"/>
                        <polygon points="0,-10.5 3,-3.2 10.5,-2.5 4.6,2.2 6.4,9.6 0,5.5 -6.4,9.6 -4.6,2.2 -10.5,-2.5 -3,-3.2"
                            fill="#FEF08A" stroke="#0D9488" stroke-width="1.5" stroke-linejoin="round"/>
                        <circle cx="0" cy="0.5" r="2.7" fill="#FF5C8A"/>
                    </g>
                </g>
                <!-- Đầu & tai nhọn Mèo Con -->
                <g transform="translate(64, 52)">
                    <!-- Tai trái nhọn -->
                    <polygon points="-21,-5 -20,-28 -4,-13" fill="#FFF9FB" stroke="#F5B8CC" stroke-width="1.8" stroke-linejoin="round"/>
                    <polygon points="-17,-7 -16,-21 -7,-11" fill="#FF9EBB"/>
                    <!-- Tai phải nhọn -->
                    <polygon points="4,-13 20,-28 21,-5" fill="#FFF9FB" stroke="#F5B8CC" stroke-width="1.8" stroke-linejoin="round"/>
                    <polygon points="7,-11 16,-21 17,-7" fill="#FF9EBB"/>
                    <!-- Ngôi sao phép nhỏ xinh trên đầu -->
                    <polygon points="0,-24 2,-18.5 7.5,-18 3.2,-14.5 4.5,-9 0,-12 -4.5,-9 -3.2,-14.5 -7.5,-18 -2,-18.5"
                        fill="#2DD4BF" stroke="#FFFFFF" stroke-width="1.3" stroke-linejoin="round"/>
                    <!-- Khuôn mặt tròn trắng mịn -->
                    <ellipse cx="0" cy="2" rx="22.5" ry="19" fill="url(#${furId})" stroke="#F5B8CC" stroke-width="1.8"/>
                    <!-- Vằn trán mèo con -->
                    <path d="M 0 -14 L 0 -8 M -6 -13 L -4 -8 M 6 -13 L 4 -8" stroke="#F9A8D4" stroke-width="2.2" stroke-linecap="round"/>
                    <!-- Má hồng -->
                    <ellipse cx="-12.5" cy="7" rx="4.6" ry="2.6" fill="#FF85A8" opacity="0.72"/>
                    <ellipse cx="14" cy="7" rx="4.6" ry="2.6" fill="#FF85A8" opacity="0.72"/>
                    <!-- Mắt long lanh hướng sang phải -->
                    <circle cx="-6.5" cy="1.5" r="3.8" fill="#134E4A"/>
                    <circle cx="-5.3" cy="0.2" r="1.4" fill="#FFFFFF"/>
                    <circle cx="8.5" cy="1.5" r="3.8" fill="#134E4A"/>
                    <circle cx="9.7" cy="0.2" r="1.4" fill="#FFFFFF"/>
                    <!-- Mũi hồng & miệng chữ ω -->
                    <polygon points="-2,5 3.5,5 0.8,8" fill="#FF5C8A"/>
                    <path d="M -4.8 9.2 Q -2 12.6 0.8 9.2 Q 3.6 12.6 6.4 9.2" fill="none" stroke="#9D174D" stroke-width="1.9" stroke-linecap="round"/>
                    <!-- Râu mèo hai bên -->
                    <path d="M -17 4 L -26 2 M -17 8 L -26 9.5" stroke="#D49AB0" stroke-width="1.5" stroke-linecap="round"/>
                    <path d="M 18 4 L 27 2 M 18 8 L 27 9.5" stroke="#D49AB0" stroke-width="1.5" stroke-linecap="round"/>
                </g>
            </g>
        </svg>
    `;
}

function buildDuelDogSVG(idPrefix = 'duel') {
    const capeId = `duelDogCape_${idPrefix}`;
    const furId = `duelDogFur_${idPrefix}`;
    return `
        <svg viewBox="0 0 138 144" class="duel-char-svg">
            <defs>
                <linearGradient id="${capeId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FDBA74"/>
                    <stop offset="55%" stop-color="#F97316"/>
                    <stop offset="100%" stop-color="#C2410C"/>
                </linearGradient>
                <linearGradient id="${furId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FDE0B0"/>
                    <stop offset="100%" stop-color="#F2B463"/>
                </linearGradient>
            </defs>
            <ellipse cx="64" cy="134" rx="27" ry="5.5" fill="#9A3412" opacity="0.22"/>
            <g class="duel-char-float">
                <!-- Đuôi cún con xù vẫy phía sau -->
                <path d="M 44 105 C 20 99 18 76 31 69 C 39 65 41 75 34 82"
                    fill="none" stroke="#F4B66E" stroke-width="11" stroke-linecap="round"/>
                <path d="M 27 77 C 26 72 30 68 35 70"
                    fill="none" stroke="#FFF7E6" stroke-width="5" stroke-linecap="round"/>
                <!-- Áo choàng cam nắng bay phía sau -->
                <path d="M 49 77 C 28 84 22 106 28 119 C 40 122 52 116 58 106 Z"
                    fill="url(#${capeId})" stroke="#FEF3C7" stroke-width="1.8" stroke-linejoin="round"/>
                <circle cx="38" cy="105" r="2.2" fill="#FEF08A"/>
                <!-- Chân & bàn chân kem Chó Con -->
                <rect x="47" y="109" width="12" height="19" rx="6" fill="#E8A458" stroke="#C9823A" stroke-width="1.5"/>
                <rect x="67" y="109" width="12" height="19" rx="6" fill="#FAD29B" stroke="#C9823A" stroke-width="1.5"/>
                <ellipse cx="53" cy="127" rx="7.8" ry="4.2" fill="#FFF7E6" stroke="#D48D44" stroke-width="1.2"/>
                <ellipse cx="73" cy="127" rx="7.8" ry="4.2" fill="#FFF7E6" stroke="#D48D44" stroke-width="1.2"/>
                <!-- Thân Chó Con bầu bĩnh -->
                <ellipse cx="63" cy="97" rx="22.5" ry="22.5" fill="url(#${furId})" stroke="#D48D44" stroke-width="1.8"/>
                <ellipse cx="65" cy="101" rx="13.5" ry="13" fill="#FFF7E6"/>
                <!-- Tay trái cún con -->
                <path d="M 45 86 Q 36 93 38 100" fill="none" stroke="#FAD29B" stroke-width="8.5" stroke-linecap="round"/>
                <circle cx="38" cy="101" r="4.8" fill="#FFF7E6" stroke="#D48D44" stroke-width="1.3"/>
                <!-- Khăn cổ cam hoàng gia & huy hiệu sao vàng -->
                <g transform="translate(64, 77)">
                    <path d="M -15 -2 Q 0 5 15 -2 L 8 9 Q 0 13 -8 9 Z" fill="#F97316" stroke="#FFFFFF" stroke-width="1.4" stroke-linejoin="round"/>
                    <circle cx="0" cy="4.5" r="5" fill="#FFD166" stroke="#B45309" stroke-width="1.3"/>
                    <polygon points="0,1 1.1,3.5 3.8,3.7 1.7,5.3 2.3,7.9 0,6.5 -2.3,7.9 -1.7,5.3 -3.8,3.7 -1.1,3.5" fill="#FFFBEB"/>
                </g>
                <!-- Tay phải cầm Đũa Phép Xương Sao hướng sang Phải -->
                <g class="duel-wand-arm-left">
                    <path d="M 80 84 Q 95 79 104 66" fill="none" stroke="#FAD29B" stroke-width="8.5" stroke-linecap="round"/>
                    <circle cx="105" cy="65" r="5" fill="#FFF7E6" stroke="#D48D44" stroke-width="1.3"/>
                    <line x1="106" y1="64" x2="123" y2="43" stroke="#D97706" stroke-width="3.8" stroke-linecap="round"/>
                    <g transform="translate(124, 41)">
                        <circle cx="0" cy="0" r="11.5" fill="#FDE047" opacity="0.45"/>
                        <polygon points="0,-10.5 3,-3.2 10.5,-2.5 4.6,2.2 6.4,9.6 0,5.5 -6.4,9.6 -4.6,2.2 -10.5,-2.5 -3,-3.2"
                            fill="#FBBF24" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/>
                        <circle cx="0" cy="0.5" r="2.6" fill="#EA580C"/>
                    </g>
                </g>
                <!-- Đầu & tai cụp Chó Con -->
                <g transform="translate(64, 52)">
                    <!-- Tai cụp trái -->
                    <path d="M -17 -9 C -28 -8 -32 6 -27 18 C -23 24 -15 22 -14 13 C -13 4 -14 -4 -17 -9 Z"
                        fill="#B86B32" stroke="#8C4B1F" stroke-width="1.8" stroke-linejoin="round"/>
                    <!-- Tai cụp phải -->
                    <path d="M 17 -9 C 28 -8 32 6 27 18 C 23 24 15 22 14 13 C 13 4 14 -4 17 -9 Z"
                        fill="#B86B32" stroke="#8C4B1F" stroke-width="1.8" stroke-linejoin="round"/>
                    <!-- Ngôi sao nhỏ trên đỉnh đầu -->
                    <polygon points="0,-24 2,-18.5 7.5,-18 3.2,-14.5 4.5,-9 0,-12 -4.5,-9 -3.2,-14.5 -7.5,-18 -2,-18.5"
                        fill="#FBBF24" stroke="#FFFFFF" stroke-width="1.3" stroke-linejoin="round"/>
                    <!-- Khuôn mặt tròn vàng mật ong -->
                    <ellipse cx="0" cy="2" rx="22" ry="19" fill="url(#${furId})" stroke="#D48D44" stroke-width="1.8"/>
                    <!-- Đốm nâu đáng yêu quanh mắt trái -->
                    <ellipse cx="-8" cy="0.5" rx="8.8" ry="7.6" fill="#C97C3A" opacity="0.62"/>
                    <!-- Mõm kem mềm mại -->
                    <ellipse cx="1" cy="8.5" rx="11.5" ry="8" fill="#FFF7E6"/>
                    <!-- Chấm chân mày -->
                    <ellipse cx="-6.5" cy="-6" rx="2.7" ry="1.4" fill="#8C4B1F" opacity="0.78"/>
                    <ellipse cx="8.5" cy="-6" rx="2.7" ry="1.4" fill="#8C4B1F" opacity="0.78"/>
                    <!-- Má hồng -->
                    <ellipse cx="-12.5" cy="7.5" rx="4.2" ry="2.4" fill="#FF9E9E" opacity="0.68"/>
                    <ellipse cx="14" cy="7.5" rx="4.2" ry="2.4" fill="#FF9E9E" opacity="0.68"/>
                    <!-- Mắt long lanh hướng sang phải -->
                    <circle cx="-6.5" cy="1.2" r="3.7" fill="#3B2416"/>
                    <circle cx="-5.3" cy="0" r="1.3" fill="#FFFFFF"/>
                    <circle cx="8.5" cy="1.2" r="3.7" fill="#3B2416"/>
                    <circle cx="9.7" cy="0" r="1.3" fill="#FFFFFF"/>
                    <!-- Mũi socola & lưỡi hồng vui tươi -->
                    <ellipse cx="1" cy="5.2" rx="4.3" ry="2.9" fill="#4A2B18"/>
                    <circle cx="-0.3" cy="4.4" r="1.05" fill="#FFFFFF" opacity="0.82"/>
                    <ellipse cx="1" cy="12.5" rx="3" ry="3.5" fill="#FF758F" stroke="#E11D48" stroke-width="1"/>
                    <path d="M -4.8 9.2 Q -2 12.6 1 9.4 Q 4 12.6 6.8 9.2" fill="none" stroke="#5C3620" stroke-width="1.9" stroke-linecap="round"/>
                </g>
            </g>
        </svg>
    `;
}

function buildDuelCharacterSVG(charKey, idPrefix = 'duel') {
    switch (charKey) {
        case 'prince':
            return buildDuelPrinceSVG(idPrefix);
        case 'witch':
            return buildDuelWitchSVG(idPrefix);
        case 'cat':
            return buildDuelCatSVG(idPrefix);
        case 'dog':
            return buildDuelDogSVG(idPrefix);
        case 'princess':
        default:
            return buildDuelPrincessSVG(idPrefix);
    }
}

function buildDuelTeamActorHTML(teamKeys, side = 'left', idPrefix = 'arena') {
    const keys = (Array.isArray(teamKeys) ? teamKeys : [teamKeys]).filter(k => DUEL_CHARACTERS[k]).slice(0, 2);
    if (!keys.length) keys.push(side === 'right' ? 'prince' : 'princess');

    const renderMember = (charKey, suffix) => {
        const cfg = DUEL_CHARACTERS[charKey] || DUEL_CHARACTERS.princess;
        const targetFacing = side === 'right' ? 'left' : 'right';
        const needsFlip = cfg.faces !== targetFacing;
        const svg = buildDuelCharacterSVG(charKey, `${idPrefix}_${side}_${suffix}`);
        return `<div class="duel-actor-visual ${needsFlip ? 'duel-actor-flip' : ''}">${svg}</div>`;
    };

    if (keys.length === 1) {
        return `<div class="duel-actor-single">${renderMember(keys[0], '0')}</div>`;
    }
    return `
        <div class="duel-actor-duo ${side === 'right' ? 'duel-actor-duo-right' : ''}">
            <div class="duel-duo-member duel-duo-back">${renderMember(keys[1], '1')}</div>
            <div class="duel-duo-member duel-duo-front">${renderMember(keys[0], '0')}</div>
        </div>
    `;
}

/* =========================================================================
 * BỘ TẬP VIẾT CHỮ SỐ ĐỘC LẬP CHO MỖI NỬA MÀN HÌNH (HỖ TRỢ ĐA CHẠM 2 BÊN)
 * ========================================================================= */
class DuelTracer {
    constructor(side, onComplete) {
        this.side = side;
        this.onComplete = onComplete;
        this.active = false;
        this.targetNumber = 1;
        this.strokes = [];
        this.strokeIndex = 0;
        this.progressIdx = 0;
        this.isDrawing = false;
        this.activePointerId = null;
        this.lastPointerPos = null;
        this.demoFloatIdx = 0;
        this.lastTouchTime = 0;
        this.lastSparkleSoundAt = 0;
        this.completedAll = false;
        this.dotOnlyMode = false;
        this.aiControlled = false;
        this.particles = [];
        this.miniConfetti = [];
        this.cssWidth = 260;
        this.cssHeight = 160;
        this.scale = 0.65;
        this.offsetX = 10;
        this.offsetY = 10;
        this.canvas = null;
        this.wrap = null;
        this.eventsBound = false;
        this.resizeObserver = null;
    }

    bindDOM(wrapEl, canvasEl) {
        this.wrap = wrapEl;
        this.canvas = canvasEl;
        if (!canvasEl || this.eventsBound) return;
        this.eventsBound = true;

        const BASE_HIT_RADIUS = 36;
        const FORWARD_WINDOW = 8;

        canvasEl.addEventListener('pointerdown', (e) => {
            if (!this.active || this.completedAll || this.aiControlled) return;
            e.preventDefault();
            SoundFX.init();

            const hitRadius = this.dotOnlyMode ? 46 : BASE_HIT_RADIUS;
            const pos = this.clientToVirtual(e.clientX, e.clientY);
            const stroke = this.strokes[this.strokeIndex];
            if (!stroke || !stroke.length) return;

            const curTarget = stroke[this.progressIdx];
            const dist = Math.hypot(pos.x - curTarget.x, pos.y - curTarget.y);

            if (dist <= hitRadius + 12) {
                this.isDrawing = true;
                this.activePointerId = e.pointerId;
                this.lastPointerPos = pos;
                this.lastTouchTime = performance.now();
                try { canvasEl.setPointerCapture(e.pointerId); } catch (_) {}
                this.advanceProgress(pos, pos, hitRadius, 2, 1);
            } else {
                this.demoFloatIdx = this.progressIdx;
                this.lastTouchTime = performance.now() - 2500;
            }
        }, { passive: false });

        canvasEl.addEventListener('pointermove', (e) => {
            if (!this.active || !this.isDrawing || this.completedAll || this.aiControlled) return;
            if (this.activePointerId !== null && e.pointerId !== this.activePointerId) return;
            e.preventDefault();

            const hitRadius = this.dotOnlyMode ? 46 : BASE_HIT_RADIUS;
            const pos = this.clientToVirtual(e.clientX, e.clientY);
            const prev = this.lastPointerPos || pos;
            this.lastTouchTime = performance.now();

            this.advanceProgress(prev, pos, hitRadius, FORWARD_WINDOW, 2);
            this.lastPointerPos = pos;
        }, { passive: false });

        const finishPointer = (e) => {
            if (this.activePointerId !== null && e.pointerId !== this.activePointerId) return;
            this.isDrawing = false;
            this.activePointerId = null;
            this.lastPointerPos = null;
            this.lastTouchTime = performance.now();
            this.demoFloatIdx = this.progressIdx;
        };

        canvasEl.addEventListener('pointerup', finishPointer);
        canvasEl.addEventListener('pointercancel', finishPointer);

        if (wrapEl && typeof ResizeObserver !== 'undefined') {
            this.resizeObserver = new ResizeObserver(() => {
                if (this.active) {
                    requestAnimationFrame(() => this.resize());
                }
            });
            this.resizeObserver.observe(wrapEl);
        }
    }

    getColors() {
        return DuelMode.getSideTeamInfo(this.side).tracingColors;
    }

    open(targetNum, aiControlled = false) {
        this.targetNumber = targetNum;
        this.aiControlled = Boolean(aiControlled);
        this.strokes = buildNumberStrokes(targetNum);
        this.strokeIndex = 0;
        this.progressIdx = 0;
        this.isDrawing = false;
        this.activePointerId = null;
        this.lastPointerPos = null;
        this.demoFloatIdx = 0;
        this.lastTouchTime = performance.now() - 2500;
        this.completedAll = false;
        this.particles = [];
        this.miniConfetti = [];
        this.active = true;
        this.updateStrokeBadge();
        this.resize();
        requestAnimationFrame(() => this.resize());
    }

    close() {
        this.active = false;
        this.isDrawing = false;
        this.activePointerId = null;
        this.lastPointerPos = null;
    }

    resize() {
        if (!this.wrap || !this.canvas) return;
        const rect = this.wrap.getBoundingClientRect();
        if (rect.width < 12 || rect.height < 12) return;

        const w = Math.max(160, Math.floor(rect.width));
        const h = Math.max(110, Math.floor(rect.height));
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

        this.canvas.width = Math.floor(w * dpr);
        this.canvas.height = Math.floor(h * dpr);
        this.canvas.style.width = `${w}px`;
        this.canvas.style.height = `${h}px`;

        this.cssWidth = w;
        this.cssHeight = h;

        const pad = Math.min(16, Math.max(8, Math.floor(Math.min(w, h) * 0.045)));
        const scaleX = (w - pad * 2) / TRACE_VIRTUAL_W;
        const scaleY = (h - pad * 2) / TRACE_VIRTUAL_H;
        this.scale = Math.max(0.18, Math.min(scaleX, scaleY));
        this.offsetX = (w - TRACE_VIRTUAL_W * this.scale) / 2;
        this.offsetY = (h - TRACE_VIRTUAL_H * this.scale) / 2;
    }

    clientToVirtual(clientX, clientY) {
        const rect = this.canvas.getBoundingClientRect();
        const cx = clientX - rect.left;
        const cy = clientY - rect.top;
        return {
            x: (cx - this.offsetX) / this.scale,
            y: (cy - this.offsetY) / this.scale
        };
    }

    spawnParticles(vx, vy, count = 3) {
        const colors = this.getColors().particles;
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 18 + Math.random() * 44;
            this.particles.push({
                x: vx + (Math.random() - 0.5) * 10,
                y: vy + (Math.random() - 0.5) * 10,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 12,
                size: 4 + Math.random() * 4,
                life: 1,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }
    }

    spawnConfetti() {
        const colors = this.getColors().confetti;
        for (let i = 0; i < 30; i++) {
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.4;
            const speed = 60 + Math.random() * 120;
            this.miniConfetti.push({
                x: TRACE_VIRTUAL_W / 2 + (Math.random() - 0.5) * 70,
                y: TRACE_VIRTUAL_H / 2 + 8,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 30,
                w: 5 + Math.random() * 4,
                h: 3.5 + Math.random() * 3.5,
                rot: Math.random() * Math.PI * 2,
                vrot: (Math.random() - 0.5) * 10,
                life: 1.1,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }
    }

    setAIProgressRatio(ratio) {
        if (!this.active || !this.strokes.length) return;
        const clamped = Math.max(0, Math.min(1, ratio));
        const totalPts = this.strokes.reduce((acc, st) => acc + st.length, 0);
        let targetPts = Math.floor(clamped * totalPts);
        let sIdx = 0;
        while (sIdx < this.strokes.length - 1 && targetPts >= this.strokes[sIdx].length) {
            targetPts -= this.strokes[sIdx].length;
            sIdx++;
        }
        this.strokeIndex = sIdx;
        const curStroke = this.strokes[sIdx];
        this.progressIdx = Math.min(curStroke.length - 1, Math.max(0, targetPts));
        if (clamped >= 1) {
            this.completedAll = true;
            this.spawnConfetti();
        } else if (curStroke[this.progressIdx] && Math.random() < 0.35) {
            const pt = curStroke[this.progressIdx];
            this.spawnParticles(pt.x, pt.y, 1);
        }
        this.updateStrokeBadge();
    }

    advanceProgress(prevPos, currPos, hitRadius, forwardWindow, maxPasses = 2) {
        const stroke = this.strokes[this.strokeIndex];
        if (!stroke || !stroke.length) return;

        let advanced = false;
        for (let pass = 0; pass < maxPasses; pass++) {
            const maxLook = Math.min(stroke.length - 1, this.progressIdx + forwardWindow);
            let bestIdx = this.progressIdx;
            for (let i = this.progressIdx + 1; i <= maxLook; i++) {
                const pt = stroke[i];
                const d = distPointToSegment(pt.x, pt.y, prevPos.x, prevPos.y, currPos.x, currPos.y);
                if (d <= hitRadius) {
                    bestIdx = i;
                } else if (i > bestIdx + 2) {
                    break;
                }
            }
            if (bestIdx > this.progressIdx) {
                this.progressIdx = bestIdx;
                advanced = true;
            } else {
                break;
            }
        }

        if (advanced) {
            const tip = stroke[this.progressIdx];
            this.spawnParticles(tip.x, tip.y, 2);
            const now = performance.now();
            if (now - this.lastSparkleSoundAt > 95) {
                SoundFX.playTraceSparkle(this.progressIdx / stroke.length);
                this.lastSparkleSoundAt = now;
            }
            if (this.progressIdx >= stroke.length - 5) {
                this.completeStroke();
            }
        }
    }

    completeStroke() {
        const stroke = this.strokes[this.strokeIndex];
        if (stroke && stroke.length) {
            const endPt = stroke[stroke.length - 1];
            this.spawnParticles(endPt.x, endPt.y, 8);
        }

        this.isDrawing = false;
        this.activePointerId = null;
        this.lastPointerPos = null;

        if (this.strokeIndex < this.strokes.length - 1) {
            this.strokeIndex++;
            this.progressIdx = 0;
            this.demoFloatIdx = 0;
            this.lastTouchTime = performance.now() - 2500;
            SoundFX.playStrokeComplete();
            this.updateStrokeBadge();
        } else {
            this.progressIdx = stroke.length - 1;
            this.completedAll = true;
            this.spawnConfetti();
            this.updateStrokeBadge();
            if (typeof this.onComplete === 'function') {
                this.onComplete(this.side, this.targetNumber);
            }
        }
    }

    toggleDotMode() {
        if (!this.active || this.completedAll || this.aiControlled) return;
        this.dotOnlyMode = !this.dotOnlyMode;
        this.lastTouchTime = performance.now();
        SoundFX.playCountChime(this.dotOnlyMode ? 6 : 4);
        this.updateStrokeBadge();
    }

    replayDemo() {
        if (!this.active || this.completedAll || this.aiControlled) return;
        this.isDrawing = false;
        this.demoFloatIdx = this.progressIdx;
        this.lastTouchTime = performance.now() - 2500;
        SoundFX.playCountChime(4);
    }

    reset() {
        if (!this.active || this.completedAll || this.aiControlled) return;
        this.strokeIndex = 0;
        this.progressIdx = 0;
        this.isDrawing = false;
        this.activePointerId = null;
        this.demoFloatIdx = 0;
        this.lastTouchTime = performance.now() - 2500;
        this.particles = [];
        this.miniConfetti = [];
        SoundFX.playCountChime(2);
        this.updateStrokeBadge();
    }

    updateStrokeBadge() {
        const badgeEl = document.getElementById(`duelTraceBadge_${this.side}`);
        const promptEl = document.getElementById(`duelTracePrompt_${this.side}`);
        const dotBtn = document.getElementById(`duelTraceDotBtn_${this.side}`);
        const total = this.strokes.length || 1;
        const cur = Math.min(total, this.strokeIndex + 1);
        if (badgeEl) {
            badgeEl.textContent = this.completedAll
                ? 'Xong ✓'
                : (total === 1 ? '1 nét' : `Nét ${cur}/${total}`);
        }
        if (promptEl) {
            if (this.completedAll) {
                promptEl.textContent = `✨ Đã vẽ xong bùa số ${this.targetNumber}! Tung phép!`;
            } else if (this.aiControlled) {
                const aiInfo = DuelMode.getSideTeamInfo(this.side);
                promptEl.textContent = `${aiInfo.icon} ${aiInfo.shortName} đang vẽ bùa số ${this.targetNumber}...`;
            } else if (this.dotOnlyMode) {
                promptEl.textContent = `🟢 Tự viết số ${this.targetNumber} từ chấm xanh!`;
            } else {
                promptEl.textContent = `✍️ Tô số ${this.targetNumber} thật nhanh để tung phép!`;
            }
        }
        if (dotBtn) {
            dotBtn.textContent = this.dotOnlyMode ? '✍️ Nét mờ' : '🟢 Chấm xanh';
        }
    }

    render(timestamp, dt) {
        if (!this.active || !this.canvas) return;
        const ctx = this.canvas.getContext('2d');
        if (!ctx) return;

        const dpr = this.canvas.width / Math.max(1, this.cssWidth);
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, this.cssWidth, this.cssHeight);

        ctx.translate(this.offsetX, this.offsetY);
        ctx.scale(this.scale, this.scale);

        const tColors = this.getColors();

        // Dòng kẻ ô li vở tập viết
        ctx.save();
        ctx.strokeStyle = tColors.upcomingDash;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 6]);
        [38, 125].forEach(y => {
            ctx.beginPath();
            ctx.moveTo(18, y);
            ctx.lineTo(TRACE_VIRTUAL_W - 18, y);
            ctx.stroke();
        });
        ctx.setLineDash([]);
        ctx.strokeStyle = tColors.activeOuter;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(18, 212);
        ctx.lineTo(TRACE_VIRTUAL_W - 18, 212);
        ctx.stroke();
        ctx.restore();

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Các nét sắp tới
        if (!this.dotOnlyMode) {
            for (let s = this.strokeIndex + 1; s < this.strokes.length; s++) {
                const st = this.strokes[s];
                ctx.strokeStyle = tColors.upcomingOuter;
                ctx.lineWidth = 42;
                strokePolylinePath(ctx, st);
                ctx.strokeStyle = tColors.upcomingInner;
                ctx.lineWidth = 36;
                strokePolylinePath(ctx, st);
                ctx.save();
                ctx.strokeStyle = tColors.upcomingDash;
                ctx.lineWidth = 2;
                ctx.setLineDash([5, 6]);
                strokePolylinePath(ctx, st);
                ctx.restore();
            }
        }

        // Rãnh nét đang viết
        if (!this.completedAll && this.strokes[this.strokeIndex]) {
            const activeStroke = this.strokes[this.strokeIndex];
            if (!this.dotOnlyMode) {
                ctx.strokeStyle = tColors.activeOuter;
                ctx.lineWidth = 44;
                strokePolylinePath(ctx, activeStroke);
                ctx.strokeStyle = tColors.activeInner;
                ctx.lineWidth = 38;
                strokePolylinePath(ctx, activeStroke);
                ctx.save();
                ctx.strokeStyle = tColors.activeDash;
                ctx.lineWidth = 2.2;
                ctx.setLineDash([6, 7]);
                strokePolylinePath(ctx, activeStroke);
                ctx.restore();

                // Mũi tên chỉ hướng
                ctx.save();
                ctx.strokeStyle = tColors.activeDash;
                ctx.lineWidth = 2.5;
                for (let i = Math.max(8, this.progressIdx + 8); i < activeStroke.length - 6; i += 14) {
                    const p = activeStroke[i];
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.angle);
                    ctx.beginPath();
                    ctx.moveTo(-4.5, -4.5);
                    ctx.lineTo(3.5, 0);
                    ctx.lineTo(-4.5, 4.5);
                    ctx.stroke();
                    ctx.restore();
                }
                ctx.restore();

                const endPt = activeStroke[activeStroke.length - 1];
                drawStarShape(ctx, endPt.x, endPt.y, 11, 5.2, '#FFD166', '#FFFFFF');
            }
        }

        // Các nét đã viết xong
        const finishedCount = this.completedAll ? this.strokes.length : this.strokeIndex;
        for (let s = 0; s < finishedCount; s++) {
            const st = this.strokes[s];
            ctx.save();
            if (this.completedAll) {
                ctx.shadowColor = tColors.strokeGlow;
                ctx.shadowBlur = 14 + 5 * Math.sin(timestamp * 0.006);
            }
            ctx.strokeStyle = tColors.strokeMain;
            ctx.lineWidth = 38;
            strokePolylinePath(ctx, st);
            ctx.shadowBlur = 0;
            ctx.strokeStyle = tColors.strokeCore;
            ctx.lineWidth = 7.5;
            strokePolylinePath(ctx, st);
            ctx.restore();
        }

        // Vệt đang kéo + chấm xanh + tay hướng dẫn
        if (!this.completedAll && this.strokes[this.strokeIndex]) {
            const activeStroke = this.strokes[this.strokeIndex];
            if (this.progressIdx > 0) {
                ctx.strokeStyle = tColors.strokeMain;
                ctx.lineWidth = 38;
                strokePolylinePath(ctx, activeStroke, this.progressIdx);
                ctx.strokeStyle = tColors.strokeCoreActive;
                ctx.lineWidth = 7;
                strokePolylinePath(ctx, activeStroke, this.progressIdx);
            }

            const curPt = activeStroke[this.progressIdx];
            const pulse = 1 + 0.16 * Math.sin(timestamp * 0.008);
            ctx.save();
            ctx.beginPath();
            ctx.arc(curPt.x, curPt.y, 18 * pulse, 0, Math.PI * 2);
            ctx.fillStyle = this.aiControlled ? 'rgba(168, 85, 247, 0.3)' : 'rgba(52, 211, 153, 0.28)';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(curPt.x, curPt.y, 12.5, 0, Math.PI * 2);
            ctx.fillStyle = this.aiControlled ? '#9333EA' : '#10B981';
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#FFFFFF';
            ctx.stroke();
            if (this.progressIdx === 0 && !this.aiControlled) {
                ctx.fillStyle = '#FFFFFF';
                ctx.font = '700 13px Mali, sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(String(this.strokeIndex + 1), curPt.x, curPt.y + 0.5);
            }
            ctx.restore();

            if (!this.aiControlled && !this.isDrawing && (timestamp - this.lastTouchTime) > 1600) {
                this.demoFloatIdx += 29 * dt;
                if (this.demoFloatIdx >= activeStroke.length + 10) {
                    this.demoFloatIdx = this.progressIdx;
                }
                const clampedDemo = Math.max(
                    this.progressIdx,
                    Math.min(activeStroke.length - 1, Math.floor(this.demoFloatIdx))
                );
                const handPt = activeStroke[clampedDemo];
                ctx.save();
                ctx.font = '30px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'top';
                ctx.fillText('👆', handPt.x + 3, handPt.y - 2);
                ctx.restore();
            }
        }

        // Hạt sao
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.life -= dt * 1.7;
            if (p.life <= 0) {
                this.particles.splice(i, 1);
                continue;
            }
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life);
            drawStarShape(ctx, p.x, p.y, p.size, p.size * 0.45, p.color, null);
            ctx.restore();
        }

        // Pháo giấy mini
        for (let i = this.miniConfetti.length - 1; i >= 0; i--) {
            const c = this.miniConfetti[i];
            c.x += c.vx * dt;
            c.y += c.vy * dt;
            c.vy += 210 * dt;
            c.rot += c.vrot * dt;
            c.life -= dt * 1.1;
            if (c.life <= 0) {
                this.miniConfetti.splice(i, 1);
                continue;
            }
            ctx.save();
            ctx.globalAlpha = Math.min(1, Math.max(0, c.life));
            ctx.translate(c.x, c.y);
            ctx.rotate(c.rot);
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
            ctx.restore();
        }

        ctx.restore();
    }
}

/* =========================================================================
 * ĐỘNG CƠ ĐẤU PHÉP ĐỐI KHÁNG (QUẢN LÝ 2 NỬA MÀN HÌNH, 8 DẠNG BÀI, AI & KÉO CO)
 * ========================================================================= */
const DuelMode = {
    active: false,
    phase: 'idle', // 'idle' | 'playing' | 'ended'
    returnToAdventureOnCancel: true,

    settings: {
        subject: 'math',             // 'math' | 'vn'
        opponentMode: 'ai',          // 'ai' | 'pvp'
        aiSpeed: 'medium',           // 'easy' | 'medium' | 'hard'
        leftTeam: ['princess'],      // 1 hoặc 2 mã nhân vật (không trùng bên phải)
        rightTeam: ['prince'],       // 1 hoặc 2 mã nhân vật (không trùng bên trái)
        battleFormat: 'parallel',    // 'parallel' | 'shared' | 'turn'
        tracingEnabled: false,       // true | false
        winSteps: 5,                 // 3 | 5 | 7
        setupTab: 'roadmap',         // 'roadmap' | 'free'
        roadmapStageId: 'u1_s1',     // Chặng lộ trình đang chọn cho Đối kháng
        levelKey: '1-5',             // '1-5' | '5-10' | '1-10' | '0-12' | '10-20' | '0-20' | 'custom'
        customNumbers: [1, 2, 3, 4, 5],
        vnFreeScope: 'vowels_tones',
        vnCustomSymbols: [],
        vnSilentReadMode: false,
        selectedModes: [...LEGACY_STAGE1_KEYS]
    },
    pending: null,

    // Trạng thái trận đấu
    energySteps: 0,                  // -winSteps (Bên Phải thắng) .. 0 .. +winSteps (Bên Trái thắng)
    activeTurn: 'left',              // 'left' | 'right' (cho chế độ Luân phiên)
    turnStartedAt: 0,
    turnPowerWindowMs: 6500,
    roundId: 0,
    taskCounter: 0,
    lastNumBySide: { left: null, right: null },
    lastModeBySide: { left: null, right: null },
    stats: {
        left: { correct: 0, wrong: 0, streak: 0, bestStreak: 0, powerCasts: 0 },
        right: { correct: 0, wrong: 0, streak: 0, bestStreak: 0, powerCasts: 0 }
    },

    // Dữ liệu bài tập đang chạy của từng nửa màn hình
    panes: {
        left: { task: null, ex: null, step: 'exercise', locked: false, mistakesThisQ: 0, countedSteps: 0, speechText: '' },
        right: { task: null, ex: null, step: 'exercise', locked: false, mistakesThisQ: 0, countedSteps: 0, speechText: '' }
    },

    tracers: {
        left: null,
        right: null
    },

    // Trạng thái Máy AI (Điều khiển Bên Phải khi chọn Đấu với Máy)
    ai: {
        active: false,
        stage: 'idle',               // 'idle' | 'solving' | 'tracing' | 'stumble'
        startedAt: 0,
        durationMs: 6000,
        willMistake: false,
        mistakeTriggeredAt: 0,
        didMistakeThisQ: false,
        forRoundId: 0
    },

    timers: new Set(),
    rafId: null,
    lastFrameTs: 0,
    beamAnimBusy: false,
    portraitTipDismissed: false,
    setupNoticeTimer: null,

    /* ---------------------------------------------------------------------
     * TIỆN ÍCH HẸN GIỜ, ĐỘI HÌNH NHÂN VẬT & DỌN DẸP AN TOÀN
     * --------------------------------------------------------------------- */
    schedule(fn, delayMs) {
        const id = setTimeout(() => {
            this.timers.delete(id);
            fn();
        }, delayMs);
        this.timers.add(id);
        return id;
    },

    clearTimers() {
        this.timers.forEach(id => clearTimeout(id));
        this.timers.clear();
    },

    getSideTeamKeys(side, cfgSource = this.settings) {
        const raw = side === 'right' ? cfgSource.rightTeam : cfgSource.leftTeam;
        const keys = (Array.isArray(raw) ? raw : [raw]).filter(k => DUEL_CHARACTERS[k]).slice(0, 2);
        return keys.length ? keys : [side === 'right' ? 'prince' : 'princess'];
    },

    getSideTeamInfo(side, cfgSource = this.settings) {
        return buildDuelTeamInfo(this.getSideTeamKeys(side, cfgSource), side);
    },

    getSideArenaLabel(side, cfgSource = this.settings, includeRole = true) {
        const info = this.getSideTeamInfo(side, cfgSource);
        if (side === 'left' || !includeRole) {
            return `${info.emoji} ${info.shortName}`;
        }
        const roleTag = cfgSource.opponentMode === 'ai'
            ? (info.isDuo ? '🤖' : `🤖 ${DUEL_AI_SPEEDS[cfgSource.aiSpeed].label}`)
            : 'Người 2';
        return `${info.emoji} ${info.shortName} (${roleTag})`;
    },

    playCharacterSelectSound(charKey) {
        if (charKey === 'cat' && typeof SoundFX.playCatMeow === 'function') {
            SoundFX.playCatMeow(0, 1.12);
        } else if (charKey === 'dog' && typeof SoundFX.playDogBark === 'function') {
            SoundFX.playDogBark(0, 1.08);
        } else if (charKey === 'witch') {
            SoundFX.playCountChime(6);
        } else if (charKey === 'prince') {
            SoundFX.playCountChime(5);
        } else {
            SoundFX.playCountChime(4);
        }
    },

    getDuelEligibleModeKeys(subject = null) {
        const subj = subject || (this.pending ? this.pending.subject : this.settings.subject) || 'math';
        if (typeof ExerciseRegistry !== 'undefined' && typeof ExerciseRegistry.getDuelReadyKeysBySubject === 'function') {
            return ExerciseRegistry.getDuelReadyKeysBySubject(subj);
        }
        return CONCRETE_EXERCISE_KEYS.filter(k =>
            typeof ExerciseRegistry === 'undefined' ? true : ExerciseRegistry.isDuelReady(k)
        );
    },

    getLevelNumbers(cfgSource = this.settings) {
        if (typeof LEVEL_CONFIGS !== 'undefined' && LEVEL_CONFIGS[cfgSource.levelKey]) {
            return [...LEVEL_CONFIGS[cfgSource.levelKey].numbers];
        }
        const nums = Array.isArray(cfgSource.customNumbers)
            ? [...new Set(cfgSource.customNumbers.map(Number).filter(n => Number.isFinite(n) && n >= 0 && n <= 20))].sort((a, b) => a - b)
            : [];
        return nums.length ? nums : [1, 2, 3, 4, 5];
    },

    init() {
        this.tracers.left = new DuelTracer('left', (side, num) => this.onTracingComplete(side, num));
        this.tracers.right = new DuelTracer('right', (side, num) => this.onTracingComplete(side, num));

        const leftWrap = document.getElementById('duelTraceWrap_left');
        const leftCanvas = document.getElementById('duelTraceCanvas_left');
        const rightWrap = document.getElementById('duelTraceWrap_right');
        const rightCanvas = document.getElementById('duelTraceCanvas_right');
        if (leftWrap && leftCanvas) this.tracers.left.bindDOM(leftWrap, leftCanvas);
        if (rightWrap && rightCanvas) this.tracers.right.bindDOM(rightWrap, rightCanvas);

        window.addEventListener('resize', () => this.handleResize());
        window.addEventListener('orientationchange', () => {
            requestAnimationFrame(() => this.handleResize());
            setTimeout(() => this.handleResize(), 180);
        });
    },

    handleResize() {
        if (!this.active) return;
        if (this.tracers.left && this.tracers.left.active) this.tracers.left.resize();
        if (this.tracers.right && this.tracers.right.active) this.tracers.right.resize();
        this.syncPortraitTip();
    },

    syncPortraitTip() {
        const tip = document.getElementById('duelPortraitTip');
        if (!tip) return;
        const isNarrowPortrait = window.innerHeight > window.innerWidth && window.innerWidth < 700;
        tip.classList.toggle('hidden', !isNarrowPortrait || this.portraitTipDismissed);
    },

    dismissPortraitTip() {
        this.portraitTipDismissed = true;
        this.syncPortraitTip();
    },

    /* ---------------------------------------------------------------------
     * MỞ / ĐÓNG MODAL CÀI ĐẶT ĐỐI KHÁNG & CHUYỂN CHẾ ĐỘ PHIÊU LƯU <-> ĐỐI KHÁNG
     * --------------------------------------------------------------------- */
    openSetup(fromDuel = false) {
        SoundFX.init();
        SoundFX.playCountChime(5);

        this.returnToAdventureOnCancel = !fromDuel && !this.active;
        // Đồng bộ môn học, phạm vi, Chặng lộ trình & dạng bài từ Phiêu lưu sang Đối kháng (tự lọc các dạng phù hợp đối kháng!)
        if (!this.active && typeof state !== 'undefined') {
            const advSubject = state.activeSubject === 'vn' ? 'vn' : 'math';
            this.settings.subject = advSubject;
            this.settings.vnSilentReadMode = Boolean(state.vnSilentReadMode);
            this.settings.vnFreeScope = state.vnFreeScope || 'vowels_tones';
            this.settings.vnCustomSymbols = Array.isArray(state.vnCustomSymbols) ? [...state.vnCustomSymbols] : [];

            const eligible = this.getDuelEligibleModeKeys(advSubject);
            const advStageId = state.activeRoadmapStageId || state.pendingRoadmapStageId;
            const advStage = (advStageId && typeof getRoadmapStageById === 'function')
                ? getRoadmapStageById(advStageId)
                : null;
            const stageMatchesSubject = advStage && ((advStage.subject || 'math') === advSubject);

            if (state.setupTab === 'roadmap' && stageMatchesSubject && Array.isArray(advStage.duelModes) && advStage.duelModes.length) {
                this.settings.setupTab = 'roadmap';
                this.settings.roadmapStageId = advStage.id;
                this.settings.roadmapUnit = advStage.unit || 1;
                this.settings.selectedModes = advStage.duelModes.filter(m => eligible.includes(m));
                if (advSubject === 'math') {
                    this.settings.levelKey = advStage.defaultLevelKey || 'custom';
                    this.settings.customNumbers = [...advStage.defaultNumbers];
                }
            } else if (advSubject === 'vn') {
                this.settings.setupTab = state.setupTab === 'free' ? 'free' : 'roadmap';
                const fallbackVn = typeof getRoadmapStageById === 'function' ? getRoadmapStageById('vn_u1_s1') : null;
                this.settings.roadmapStageId = (stageMatchesSubject ? advStage.id : (fallbackVn ? fallbackVn.id : 'vn_u1_s1'));
                this.settings.roadmapUnit = (stageMatchesSubject ? advStage.unit : 1) || 1;
                const inheritedVn = (typeof ExerciseRegistry !== 'undefined'
                    ? ExerciseRegistry.normalizeModesForSubject(state.selectedExerciseModes, 'vn')
                    : eligible).filter(m => eligible.includes(m));
                this.settings.selectedModes = inheritedVn.length ? inheritedVn : [...eligible];
            } else if (!this.pending || this.pending.subject !== 'math') {
                this.settings.setupTab = state.setupTab === 'free' ? 'free' : 'roadmap';
                const inherited = normalizeSelectedExerciseModes(state.selectedExerciseModes).filter(m => eligible.includes(m));
                this.settings.selectedModes = inherited.length ? inherited : [...LEGACY_STAGE1_KEYS];
                if (state.levelKey === 'custom' && Array.isArray(state.customNumbers) && state.customNumbers.length) {
                    this.settings.levelKey = 'custom';
                    this.settings.customNumbers = [...state.customNumbers];
                } else if (typeof LEVEL_CONFIGS !== 'undefined' && LEVEL_CONFIGS[state.levelKey]) {
                    this.settings.levelKey = state.levelKey;
                }
            }
        }

        const safeTeams = sanitizeDuelTeams(this.settings.leftTeam, this.settings.rightTeam);
        this.settings.leftTeam = safeTeams.leftTeam;
        this.settings.rightTeam = safeTeams.rightTeam;

        const initStage = (typeof getRoadmapStageById === 'function' && this.settings.roadmapStageId)
            ? getRoadmapStageById(this.settings.roadmapStageId)
            : null;
        this.pending = {
            ...this.settings,
            subject: this.settings.subject || 'math',
            roadmapUnit: this.settings.roadmapUnit || (initStage ? initStage.unit : 1) || 1,
            leftTeam: [...safeTeams.leftTeam],
            rightTeam: [...safeTeams.rightTeam],
            leftTeamSize: safeTeams.leftTeam.length > 1 ? 2 : 1,
            rightTeamSize: safeTeams.rightTeam.length > 1 ? 2 : 1,
            teamNotice: '',
            teamNoticeTone: 'info',
            customNumbers: [...this.settings.customNumbers],
            vnCustomSymbols: Array.isArray(this.settings.vnCustomSymbols) ? [...this.settings.vnCustomSymbols] : [],
            selectedModes: [...this.settings.selectedModes]
        };

        // Tạm dừng AI trong lúc mở cài đặt giữa trận & ẩn bảng chiến thắng nếu đang mở
        if (this.active && this.phase === 'playing') {
            this.ai.active = false;
        }
        const victoryModal = document.getElementById('duelVictoryModal');
        if (victoryModal) victoryModal.classList.add('hidden');

        this.syncSetupUI();
        const modal = document.getElementById('duelSetupModal');
        if (modal) modal.classList.remove('hidden');
    },

    closeSetup() {
        const modal = document.getElementById('duelSetupModal');
        if (modal) modal.classList.add('hidden');
        if (this.setupNoticeTimer) {
            clearTimeout(this.setupNoticeTimer);
            this.setupNoticeTimer = null;
        }
        // Nếu mở từ màn hình chiến thắng rồi bấm Đóng -> hiện lại màn hình chiến thắng
        if (this.active && this.phase === 'ended') {
            const victoryModal = document.getElementById('duelVictoryModal');
            if (victoryModal) victoryModal.classList.remove('hidden');
            return;
        }
        // Nếu đang ở giữa trận đấu với máy thì tiếp tục AI
        if (this.active && this.phase === 'playing' && this.settings.opponentMode === 'ai') {
            const canRun = this.settings.battleFormat !== 'turn' || this.activeTurn === 'right';
            if (canRun && !this.panes.right.locked) {
                this.scheduleAIForCurrentQuestion();
            }
        }
    },

    showSetupTeamNotice(text, tone = 'warn', autoClearMs = 2600) {
        if (!this.pending) return;
        this.pending.teamNotice = text;
        this.pending.teamNoticeTone = tone;
        if (this.setupNoticeTimer) {
            clearTimeout(this.setupNoticeTimer);
            this.setupNoticeTimer = null;
        }
        if (autoClearMs > 0 && text) {
            this.setupNoticeTimer = setTimeout(() => {
                if (this.pending && this.pending.teamNotice === text) {
                    this.pending.teamNotice = '';
                    this.pending.teamNoticeTone = 'info';
                    this.syncSetupUI();
                }
            }, autoClearMs);
        }
    },

    setPendingTeamSize(side, size) {
        if (!this.pending) return;
        const targetSize = size === 2 ? 2 : 1;
        const myKey = side === 'right' ? 'rightTeam' : 'leftTeam';
        const otherKey = side === 'right' ? 'leftTeam' : 'rightTeam';
        const sizeKey = side === 'right' ? 'rightTeamSize' : 'leftTeamSize';

        const myTeam = [...this.pending[myKey]];
        const otherTeam = this.pending[otherKey];

        this.pending[sizeKey] = targetSize;
        if (targetSize === 1) {
            this.pending[myKey] = [myTeam[0] || DUEL_CHAR_ORDER.find(k => !otherTeam.includes(k)) || 'princess'];
            this.showSetupTeamNotice('', 'info', 0);
            SoundFX.playCountChime(3);
        } else {
            if (myTeam.length < 2) {
                const lead = myTeam[0] || DUEL_CHAR_ORDER.find(k => !otherTeam.includes(k)) || 'princess';
                const prefs = (DUEL_CHARACTERS[lead] && DUEL_CHARACTERS[lead].companionPriority) || DUEL_CHAR_ORDER;
                const partner = prefs.find(k => k !== lead && !otherTeam.includes(k))
                    || DUEL_CHAR_ORDER.find(k => k !== lead && !otherTeam.includes(k));
                if (partner) {
                    this.pending[myKey] = [lead, partner];
                    this.playCharacterSelectSound(partner);
                } else {
                    this.pending[myKey] = [lead];
                }
            } else {
                SoundFX.playCountChime(6);
            }
            this.showSetupTeamNotice('', 'info', 0);
        }
        this.syncSetupUI();
    },

    togglePendingChar(side, charKey) {
        if (!this.pending || !DUEL_CHARACTERS[charKey]) return;
        const myKey = side === 'right' ? 'rightTeam' : 'leftTeam';
        const otherKey = side === 'right' ? 'leftTeam' : 'rightTeam';
        const sizeKey = side === 'right' ? 'rightTeamSize' : 'leftTeamSize';

        const myTeam = [...this.pending[myKey]];
        const otherTeam = this.pending[otherKey];
        const maxSize = this.pending[sizeKey] === 2 ? 2 : 1;

        // Quy tắc: Hai bên tuyệt đối không được trùng nhân vật!
        if (otherTeam.includes(charKey)) {
            const c = DUEL_CHARACTERS[charKey];
            const otherLabel = side === 'left' ? 'Bên Phải' : 'Bên Trái';
            SoundFX.playCuteOops();
            this.showSetupTeamNotice(
                `${c.emoji} ${c.name} đang ở ${otherLabel} — hãy đổi bên kia trước để không trùng nhân vật nhé!`,
                'warn',
                3000
            );
            this.syncSetupUI();
            return;
        }

        if (maxSize === 1) {
            this.pending[myKey] = [charKey];
            this.showSetupTeamNotice('', 'info', 0);
            this.playCharacterSelectSound(charKey);
        } else {
            if (myTeam.includes(charKey)) {
                if (myTeam.length <= 1) {
                    SoundFX.playCuteOops();
                    this.showSetupTeamNotice('Mỗi bên cần có ít nhất 1 nhân vật để đấu phép nhé!', 'warn', 2400);
                    this.syncSetupUI();
                    return;
                }
                this.pending[myKey] = myTeam.filter(k => k !== charKey);
                SoundFX.playCountChime(3);
                const sideName = side === 'left' ? 'Bên Trái' : 'Bên Phải';
                this.showSetupTeamNotice(`✨ Hãy chọn thêm 1 nhân vật nữa cho ${sideName} đủ đội 2 người!`, 'info', 3000);
            } else {
                if (myTeam.length < 2) {
                    myTeam.push(charKey);
                    this.pending[myKey] = myTeam;
                } else {
                    // Đã đủ 2 nhân vật: đẩy theo kiểu FIFO để bấm 2 nhân vật mới liên tiếp là đổi được cả cặp ngay!
                    this.pending[myKey] = [myTeam[1], charKey];
                }
                this.showSetupTeamNotice('', 'info', 0);
                this.playCharacterSelectSound(charKey);
            }
        }
        this.syncSetupUI();
    },

    swapPendingTeams() {
        if (!this.pending) return;
        const oldLeft = [...this.pending.leftTeam];
        const oldRight = [...this.pending.rightTeam];
        const oldLeftSize = this.pending.leftTeamSize;
        const oldRightSize = this.pending.rightTeamSize;

        this.pending.leftTeam = oldRight;
        this.pending.rightTeam = oldLeft;
        this.pending.leftTeamSize = oldRightSize;
        this.pending.rightTeamSize = oldLeftSize;
        this.showSetupTeamNotice('⇄ Đã đổi bên nhân vật cho hai phe!', 'info', 1800);
        SoundFX.playDuelTurnSwitch();
        this.syncSetupUI();
    },

    setPendingOption(key, value) {
        if (!this.pending) return;
        this.pending[key] = value;
        SoundFX.playCountChime(4);
        this.syncSetupUI();
    },

    togglePendingTracing() {
        if (!this.pending) return;
        this.pending.tracingEnabled = !this.pending.tracingEnabled;
        SoundFX.playCountChime(this.pending.tracingEnabled ? 6 : 3);
        this.syncSetupUI();
    },

    setPendingSubject(subject) {
        if (!this.pending) return;
        const target = subject === 'vn' ? 'vn' : 'math';
        if (this.pending.subject === target) return;
        this.pending.subject = target;
        const eligible = this.getDuelEligibleModeKeys(target);
        if (target === 'vn') {
            this.pending.roadmapUnit = 1;
            const st = typeof getRoadmapStageById === 'function' ? getRoadmapStageById('vn_u1_s1') : null;
            this.pending.roadmapStageId = st ? st.id : 'vn_u1_s1';
            const stModes = st && Array.isArray(st.duelModes) ? st.duelModes.filter(k => eligible.includes(k)) : eligible;
            this.pending.selectedModes = this.pending.setupTab === 'roadmap' && stModes.length ? stModes : [...eligible];
            this.pending.vnFreeScope = this.pending.vnFreeScope || 'vowels_tones';
        } else {
            this.pending.roadmapUnit = 1;
            const st = typeof getRoadmapStageById === 'function' ? getRoadmapStageById('u1_s1') : null;
            this.pending.roadmapStageId = st ? st.id : 'u1_s1';
            const stModes = st && Array.isArray(st.duelModes) ? st.duelModes.filter(k => eligible.includes(k)) : [...LEGACY_STAGE1_KEYS];
            this.pending.selectedModes = this.pending.setupTab === 'roadmap' && stModes.length ? stModes : [...LEGACY_STAGE1_KEYS];
            if (st) {
                this.pending.levelKey = st.defaultLevelKey || '1-5';
                this.pending.customNumbers = [...st.defaultNumbers];
            }
        }
        SoundFX.playCountChime(target === 'vn' ? 7 : 5);
        this.syncSetupUI();
    },

    setPendingVnFreeScope(scopeKey) {
        if (!this.pending) return;
        if (typeof VnRoadmap !== 'undefined' && !VnRoadmap.isScopeAvailable(scopeKey)) {
            SoundFX.playCuteOops();
            return;
        }
        this.pending.vnFreeScope = scopeKey;
        SoundFX.playCountChime(5);
        this.syncSetupUI();
    },

    setPendingSetupTab(tab) {
        if (!this.pending) return;
        this.pending.setupTab = tab === 'free' ? 'free' : 'roadmap';
        if (this.pending.setupTab === 'free' && this.pending.subject === 'vn') {
            this.pending.selectedModes = this.getDuelEligibleModeKeys('vn');
        }
        SoundFX.playCountChime(this.pending.setupTab === 'roadmap' ? 6 : 4);
        this.syncSetupUI();
    },

    selectPendingRoadmapUnit(unitNum) {
        if (!this.pending || typeof getRoadmapStagesByUnit !== 'function') return;
        const subj = this.pending.subject || 'math';
        const u = Number(unitNum) || 1;
        this.pending.roadmapUnit = u;
        const stages = getRoadmapStagesByUnit(u, subj).filter(s =>
            Array.isArray(s.duelModes) &&
            s.duelModes.length > 0 &&
            (subj !== 'vn' || typeof VnRoadmap === 'undefined' || VnRoadmap.isStageAvailable(s))
        );
        const curStage = typeof getRoadmapStageById === 'function' ? getRoadmapStageById(this.pending.roadmapStageId) : null;
        const curAvail = curStage && (subj !== 'vn' || typeof VnRoadmap === 'undefined' || VnRoadmap.isStageAvailable(curStage));
        if ((!curAvail || curStage.unit !== u || (curStage.subject || 'math') !== subj) && stages.length) {
            this.selectPendingRoadmapStage(stages[0].id);
            return;
        }
        SoundFX.playCountChime(5);
        this.syncSetupUI();
    },

    selectPendingRoadmapStage(stageId) {
        if (!this.pending || typeof getRoadmapStageById !== 'function') return;
        const st = getRoadmapStageById(stageId);
        if (!st) return;
        const subj = (st.subject === 'vn' || st.id.startsWith('vn_')) ? 'vn' : 'math';
        if (subj === 'vn' && typeof VnRoadmap !== 'undefined' && !VnRoadmap.isStageAvailable(st)) return;
        const eligible = this.getDuelEligibleModeKeys(subj);
        const duelList = (Array.isArray(st.duelModes) && st.duelModes.length ? st.duelModes : st.modes)
            .filter(k => eligible.includes(k));
        this.pending.subject = subj;
        this.pending.setupTab = 'roadmap';
        this.pending.roadmapUnit = st.unit || 1;
        this.pending.roadmapStageId = st.id;
        this.pending.selectedModes = duelList.length ? duelList : (subj === 'vn' ? [...eligible] : [...LEGACY_STAGE1_KEYS]);
        if (subj === 'math') {
            this.pending.levelKey = st.defaultLevelKey || 'custom';
            this.pending.customNumbers = [...st.defaultNumbers];
        }
        SoundFX.playCountChime(6);
        this.syncSetupUI();
    },

    togglePendingMode(modeKey) {
        if (!this.pending) return;
        const eligible = this.getDuelEligibleModeKeys(this.pending.subject);
        if (!eligible.includes(modeKey)) return;
        const cur = new Set(this.pending.selectedModes.filter(k => eligible.includes(k)));
        if (cur.has(modeKey)) {
            if (cur.size <= 1) {
                SoundFX.playCuteOops();
                return;
            }
            cur.delete(modeKey);
        } else {
            cur.add(modeKey);
        }
        this.pending.selectedModes = eligible.filter(k => cur.has(k));
        SoundFX.playCountChime(5);
        this.syncSetupUI();
    },

    selectAllPendingModes() {
        if (!this.pending) return;
        this.pending.selectedModes = this.getDuelEligibleModeKeys(this.pending.subject);
        SoundFX.playCountChime(7);
        this.syncSetupUI();
    },

    togglePendingCustomNumber(num) {
        if (!this.pending) return;
        const cur = new Set(this.pending.customNumbers);
        if (cur.has(num)) {
            if (cur.size <= 2) {
                SoundFX.playCuteOops();
                return;
            }
            cur.delete(num);
        } else {
            cur.add(num);
        }
        this.pending.customNumbers = [...cur].sort((a, b) => a - b);
        SoundFX.playCountChime(Math.max(1, (num % 10) + 1));
        this.syncSetupUI();
    },

    syncSetupUI() {
        const p = this.pending;
        if (!p) return;

        const leftInfo = this.getSideTeamInfo('left', p);
        const rightInfo = this.getSideTeamInfo('right', p);

        // 1. Chọn nhân vật 2 bên (1 hoặc 2 nhân vật mỗi bên, không trùng nhau)
        const rightRoleTag = document.getElementById('duelSetupRightRole');
        if (rightRoleTag) {
            rightRoleTag.textContent = p.opponentMode === 'ai' ? '🤖 Máy AI' : '👨‍👩‍👧 Người chơi 2';
        }

        ['left', 'right'].forEach(side => {
            const myTeam = side === 'left' ? p.leftTeam : p.rightTeam;
            const otherTeam = side === 'left' ? p.rightTeam : p.leftTeam;
            const targetSize = side === 'left' ? p.leftTeamSize : p.rightTeamSize;
            const info = side === 'left' ? leftInfo : rightInfo;
            const otherShortTag = side === 'left' ? 'Bên Phải' : 'Bên Trái';

            // Nút chọn số lượng 1 NV / 2 NV
            [1, 2].forEach(sz => {
                const szBtn = document.getElementById(`duelSizeBtn_${side}_${sz}`);
                if (szBtn) szBtn.classList.toggle('duel-size-active', targetSize === sz);
            });

            // Nhãn tóm tắt đội hình của bên này
            const sumEl = document.getElementById(`duelTeamSummary_${side}`);
            if (sumEl) {
                const needOneMore = targetSize === 2 && myTeam.length < 2;
                sumEl.textContent = needOneMore
                    ? `${info.emoji} ${info.shortName} (+1)`
                    : `${info.emoji} ${info.shortName}`;
                sumEl.style.borderColor = info.borderColor;
                sumEl.style.color = info.accentColor;
                sumEl.style.background = info.softBg;
            }

            // Viền thẻ chọn đội đồng bộ màu nhân vật chính
            const cardEl = document.getElementById(`duelTeamCard_${side}`);
            if (cardEl) {
                cardEl.style.borderColor = info.borderColor;
            }

            // 5 nút nhân vật
            DUEL_CHAR_ORDER.forEach(cKey => {
                const btn = document.getElementById(`duelCharBtn_${side}_${cKey}`);
                if (!btn) return;
                const selIdx = myTeam.indexOf(cKey);
                const isSelected = selIdx !== -1;
                const isTaken = otherTeam.includes(cKey);

                btn.classList.toggle('duel-char-active', isSelected);
                btn.classList.toggle('duel-char-taken', isTaken);
                btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');

                const badgeEl = btn.querySelector('.duel-char-badge');
                if (badgeEl) {
                    if (isSelected) {
                        badgeEl.textContent = targetSize === 2 ? `${selIdx + 1}` : '✓';
                        badgeEl.classList.remove('hidden');
                    } else if (isTaken) {
                        badgeEl.textContent = otherShortTag;
                        badgeEl.classList.remove('hidden');
                    } else {
                        badgeEl.textContent = '';
                        badgeEl.classList.add('hidden');
                    }
                }
            });
        });

        // Dòng ghi chú / cảnh báo không trùng nhân vật
        const noticeEl = document.getElementById('duelTeamNotice');
        if (noticeEl) {
            if (p.teamNotice) {
                noticeEl.textContent = p.teamNotice;
                noticeEl.className = p.teamNoticeTone === 'warn'
                    ? 'duel-team-notice duel-team-notice-warn'
                    : 'duel-team-notice duel-team-notice-info';
            } else {
                noticeEl.textContent = `✨ Kèo đấu: ${leftInfo.emoji} ${leftInfo.displayName}  ⚔️  ${rightInfo.emoji} ${rightInfo.displayName} (hai bên không trùng nhân vật)`;
                noticeEl.className = 'duel-team-notice';
            }
        }

        // 2. Đối thủ (Máy AI hoặc 2 Người chơi)
        ['ai', 'pvp'].forEach(k => {
            const btn = document.getElementById(`duelOptOpp_${k}`);
            if (btn) btn.classList.toggle('duel-opt-active', p.opponentMode === k);
        });
        const aiSpeedRow = document.getElementById('duelAISpeedRow');
        if (aiSpeedRow) aiSpeedRow.classList.toggle('hidden', p.opponentMode !== 'ai');

        ['easy', 'medium', 'hard'].forEach(k => {
            const btn = document.getElementById(`duelOptAISpeed_${k}`);
            if (btn) btn.classList.toggle('duel-opt-active-purple', p.aiSpeed === k);
        });
        const aiDesc = document.getElementById('duelAISpeedDesc');
        if (aiDesc && DUEL_AI_SPEEDS[p.aiSpeed]) {
            aiDesc.textContent = `${rightInfo.emoji} ${rightInfo.shortName}: ${DUEL_AI_SPEEDS[p.aiSpeed].desc}`;
        }

        // 3. Kiểu thi đấu
        ['parallel', 'shared', 'turn'].forEach(k => {
            const btn = document.getElementById(`duelOptFormat_${k}`);
            if (btn) btn.classList.toggle('duel-opt-active', p.battleFormat === k);
        });
        const isVnDuel = p.subject === 'vn';
        const fmtDesc = document.getElementById('duelFormatDesc');
        if (fmtDesc && DUEL_BATTLE_FORMATS[p.battleFormat]) {
            fmtDesc.textContent = (isVnDuel && p.battleFormat === 'parallel')
                ? 'Song song: Mỗi bên 1 đề tranh/chữ độc lập (tắt tự đọc đồng thời, giữ nút 🔊 từng bên)!'
                : DUEL_BATTLE_FORMATS[p.battleFormat].desc;
        }

        // 4. Bật/Tắt Tập viết số (ẩn khi chọn Tiếng Việt)
        const traceBtn = document.getElementById('duelOptTracingToggle');
        const tracePill = document.getElementById('duelOptTracingPill');
        if (traceBtn) {
            traceBtn.classList.toggle('hidden', isVnDuel);
            traceBtn.classList.toggle('duel-opt-active-green', p.tracingEnabled);
        }
        if (tracePill) {
            tracePill.textContent = p.tracingEnabled ? '✓ Đang Bật' : 'Đang Tắt';
            tracePill.className = p.tracingEnabled
                ? 'duel-pill-on'
                : 'duel-pill-off';
        }

        // 5. Độ dài kéo co
        [3, 5, 7].forEach(n => {
            const btn = document.getElementById(`duelOptWin_${n}`);
            if (btn) btn.classList.toggle('duel-opt-active', p.winSteps === n);
        });

        // 5B. Bộ chuyển môn (Toán Math K | Tiếng Việt)
        const dSubMath = document.getElementById('duelSubjectBtn_math');
        const dSubVn = document.getElementById('duelSubjectBtn_vn');
        const dSec5Title = document.getElementById('duelSection5Title');
        if (dSubMath) dSubMath.classList.toggle('duel-opt-active', !isVnDuel);
        if (dSubVn) dSubVn.classList.toggle('duel-opt-active-green', isVnDuel);
        if (dSec5Title) {
            dSec5Title.textContent = isVnDuel
                ? '5. Chọn môn & nội dung đấu (Tiếng Việt — Tập Đánh Vần):'
                : '5. Chọn môn & nội dung đấu (Toán Math K • Unit 1–3):';
        }

        // 6. Chuyển Tab 2 chế độ chọn nội dung trong Đối kháng (Theo Lộ Trình / Chọn Tự Do)
        const isDuelRoadmap = p.setupTab !== 'free';
        const dTabRoad = document.getElementById('duelTabBtn_roadmap');
        const dTabFree = document.getElementById('duelTabBtn_free');
        const dPanelRoad = document.getElementById('duelPanelRoadmap');
        const dPanelFree = document.getElementById('duelPanelFree');
        if (dTabRoad) dTabRoad.classList.toggle('duel-opt-active-green', isDuelRoadmap);
        if (dTabFree) dTabFree.classList.toggle('duel-opt-active', !isDuelRoadmap);
        if (dPanelRoad) dPanelRoad.classList.toggle('hidden', !isDuelRoadmap);
        if (dPanelFree) dPanelFree.classList.toggle('hidden', isDuelRoadmap);

        // Render danh sách Chặng cho Đối kháng (Toán Math K hoặc Tiếng Việt)
        const dRoadList = document.getElementById('duelRoadmapStagesList');
        if (dRoadList && typeof getRoadmapStagesByUnit === 'function') {
            const duelUnit = p.roadmapUnit || 1;
            const rawUnits = isVnDuel
                ? (typeof VnRoadmap !== 'undefined' ? VnRoadmap.getUnits() : [])
                : (typeof ROADMAP_UNITS !== 'undefined' ? ROADMAP_UNITS : []);
            const availUnits = rawUnits.filter(u => u.available);
            const unitToggleHTML = availUnits.length > 1 ? `
                <div class="col-span-full flex items-center gap-1.5 mb-0.5">
                    ${availUnits.map(u => `
                        <button type="button" onclick="DuelMode.selectPendingRoadmapUnit(${u.unit})"
                            class="duel-opt-btn flex-1 py-1 text-center font-bold text-[11px] ${duelUnit === u.unit ? 'duel-opt-active' : ''}">
                            ${u.icon} ${u.shortLabel || u.title}
                        </button>
                    `).join('')}
                </div>
            ` : '';

            const duelStages = getRoadmapStagesByUnit(duelUnit, p.subject).filter(s =>
                Array.isArray(s.duelModes) &&
                s.duelModes.length > 0 &&
                (!isVnDuel || typeof VnRoadmap === 'undefined' || VnRoadmap.isStageAvailable(s))
            );
            dRoadList.innerHTML = unitToggleHTML + duelStages.map(st => {
                const active = p.roadmapStageId === st.id;
                return `
                    <button type="button" onclick="DuelMode.selectPendingRoadmapStage('${st.id}')"
                        class="duel-opt-btn text-left flex items-center justify-between gap-2 ${active ? 'duel-opt-active-green' : ''}">
                        <div class="min-w-0">
                            <div class="font-bold text-[11px] leading-tight truncate">${st.icon} ${st.shortTitle}</div>
                            <div class="text-[9px] opacity-80 leading-tight truncate">${st.bookPages || st.lessonsLabel} • ${st.duelModes.length} dạng đấu nhanh</div>
                        </div>
                        ${active ? '<span class="duel-pill-on shrink-0">✓ Chọn</span>' : ''}
                    </button>
                `;
            }).join('');
        }

        // 6B. Phạm vi số (Toán) hoặc Phạm vi Chữ/Vần (Tiếng Việt)
        const mathFreeWrap = document.getElementById('duelMathFreeLevelWrap');
        const vnFreeWrap = document.getElementById('duelVnFreeScopeWrap');
        if (mathFreeWrap) mathFreeWrap.classList.toggle('hidden', isVnDuel);
        if (vnFreeWrap) vnFreeWrap.classList.toggle('hidden', !isVnDuel);

        if (isVnDuel) {
            const vnScopeGrid = document.getElementById('duelVnScopeGrid');
            if (vnScopeGrid && typeof VN_FREE_SCOPES !== 'undefined') {
                const curScope = p.vnFreeScope || 'vowels_tones';
                vnScopeGrid.innerHTML = VN_FREE_SCOPES.filter(s => s.key !== 'custom').map(sc => {
                    const avail = typeof VnRoadmap === 'undefined' || VnRoadmap.isScopeAvailable(sc.key);
                    const on = curScope === sc.key;
                    return `
                        <button type="button" onclick="DuelMode.setPendingVnFreeScope('${sc.key}')" ${avail ? '' : 'disabled'}
                            class="duel-opt-btn text-[10px] py-1 px-1.5 ${on ? 'duel-opt-active-green' : ''} ${avail ? '' : 'opacity-45 cursor-not-allowed'}">
                            ${sc.icon} ${sc.label}${avail ? '' : ' 🔜'}
                        </button>
                    `;
                }).join('');
            }
        } else {
            ['1-5', '5-10', '1-10', '0-12', '10-20', '0-20', 'custom'].forEach(k => {
                const btn = document.getElementById(`duelOptLevel_${k}`);
                if (btn) btn.classList.toggle('duel-opt-active', p.levelKey === k);
            });
            const customWrap = document.getElementById('duelCustomNumWrap');
            if (customWrap) {
                customWrap.classList.toggle('hidden', p.levelKey !== 'custom');
                if (p.levelKey === 'custom') {
                    const strip = document.getElementById('duelCustomNumStrip');
                    if (strip) {
                        let html = '';
                        for (let n = 0; n <= 20; n++) {
                            const on = p.customNumbers.includes(n);
                            html += `
                                <button type="button" onclick="DuelMode.togglePendingCustomNumber(${n})"
                                    class="duel-num-chip ${on ? 'duel-num-chip-on' : ''}">
                                    ${n}
                                </button>
                            `;
                        }
                        strip.innerHTML = html;
                    }
                }
            }
        }

        // 7. Dạng bài tập Đối kháng (động toàn bộ mode duelReady theo môn đang chọn)
        const eligibleModes = this.getDuelEligibleModeKeys(p.subject);
        const activeEligible = p.selectedModes.filter(k => eligibleModes.includes(k));
        const allBtn = document.getElementById('duelOptMode_all');
        const allSelected = activeEligible.length === eligibleModes.length;
        if (allBtn) {
            allBtn.classList.toggle('duel-opt-active-green', allSelected);
            allBtn.textContent = isVnDuel
                ? `🎲 Trộn tất cả (${eligibleModes.length} dạng Tiếng Việt)`
                : `🎲 Trộn tất cả (${eligibleModes.length} dạng đối kháng)`;
        }

        const countBadge = document.getElementById('duelModesCountBadge');
        if (countBadge) countBadge.textContent = `${activeEligible.length}/${eligibleModes.length} dạng`;

        const dynamicGrid = document.getElementById('duelDynamicModesGrid');
        if (dynamicGrid) {
            dynamicGrid.innerHTML = eligibleModes.map(mKey => {
                const m = EXERCISE_MODES[mKey];
                const on = activeEligible.includes(mKey);
                return `
                    <button type="button" id="duelOptMode_${mKey}" onclick="DuelMode.togglePendingMode('${mKey}')"
                        class="duel-opt-btn duel-mode-item-btn ${on ? 'duel-opt-active' : ''}">
                        ${m ? m.shortTag : mKey}
                    </button>
                `;
            }).join('');
        }

        // Nút bắt đầu
        const startLabel = document.getElementById('duelStartBtnText');
        if (startLabel) {
            const rightSuffix = p.opponentMode === 'ai' ? ' (Máy)' : '';
            const subjPrefix = isVnDuel ? '📖 ' : '';
            startLabel.textContent = `⚔️ ${subjPrefix}Bắt đầu: ${leftInfo.shortName} vs ${rightInfo.shortName}${rightSuffix}!`;
        }
    },

    confirmAndStart() {
        if (this.pending) {
            const safeTeams = sanitizeDuelTeams(this.pending.leftTeam, this.pending.rightTeam);
            const subj = this.pending.subject === 'vn' ? 'vn' : 'math';
            const eligible = this.getDuelEligibleModeKeys(subj);
            const cleanModes = (typeof ExerciseRegistry !== 'undefined'
                ? ExerciseRegistry.normalizeModesForSubject(this.pending.selectedModes, subj)
                : normalizeSelectedExerciseModes(this.pending.selectedModes)
            ).filter(k => eligible.includes(k));
            this.settings = {
                subject: subj,
                opponentMode: this.pending.opponentMode,
                aiSpeed: this.pending.aiSpeed,
                leftTeam: safeTeams.leftTeam,
                rightTeam: safeTeams.rightTeam,
                battleFormat: this.pending.battleFormat,
                tracingEnabled: subj === 'vn' ? false : this.pending.tracingEnabled,
                winSteps: this.pending.winSteps,
                setupTab: this.pending.setupTab || 'roadmap',
                roadmapUnit: this.pending.roadmapUnit || 1,
                roadmapStageId: this.pending.roadmapStageId || (subj === 'vn' ? 'vn_u1_s1' : 'u1_s1'),
                levelKey: this.pending.levelKey,
                customNumbers: [...this.pending.customNumbers],
                vnFreeScope: this.pending.vnFreeScope || 'vowels_tones',
                vnCustomSymbols: Array.isArray(this.pending.vnCustomSymbols) ? [...this.pending.vnCustomSymbols] : [],
                vnSilentReadMode: Boolean(this.pending.vnSilentReadMode),
                selectedModes: cleanModes.length ? cleanModes : (subj === 'vn' ? [...eligible] : [...LEGACY_STAGE1_KEYS])
            };
        }
        if (this.setupNoticeTimer) {
            clearTimeout(this.setupNoticeTimer);
            this.setupNoticeTimer = null;
        }
        const setupModal = document.getElementById('duelSetupModal');
        if (setupModal) setupModal.classList.add('hidden');
        this.enterAndStartMatch();
    },

    enterAndStartMatch() {
        // Dừng & ẩn toàn bộ chế độ Phiêu lưu để tránh xung đột âm thanh / hẹn giờ
        if (typeof clearAllGameTimers === 'function') clearAllGameTimers();
        stopVietnameseSpeech();
        if (typeof traceState !== 'undefined') traceState.active = false;
        if (typeof state !== 'undefined') state.isPrincessRunning = false;

        ['gameHeader', 'gameMain', 'characterModal', 'startModal', 'victoryModal', 'vehiclePickerModal', 'drinkPickerModal']
            .forEach(id => {
                const el = document.getElementById(id);
                if (el) el.classList.add('hidden');
            });

        const duelRoot = document.getElementById('duelModeRoot');
        if (duelRoot) duelRoot.classList.remove('hidden');

        this.active = true;
        this.syncPortraitTip();
        this.startMatch();
    },

    exitToAdventure() {
        this.clearTimers();
        this.active = false;
        this.phase = 'idle';
        this.ai.active = false;
        if (this.tracers.left) this.tracers.left.close();
        if (this.tracers.right) this.tracers.right.close();
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
        if (typeof VnSpeech !== 'undefined') VnSpeech.stop();
        stopVietnameseSpeech();

        ['duelModeRoot', 'duelSetupModal', 'duelVictoryModal'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.add('hidden');
        });

        const confettiCanvas = document.getElementById('confettiCanvas');
        if (typeof confettiAnimId !== 'undefined' && confettiAnimId) {
            cancelAnimationFrame(confettiAnimId);
            confettiAnimId = null;
        }
        if (confettiCanvas) {
            const ctx = confettiCanvas.getContext('2d');
            if (ctx) ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            confettiCanvas.classList.add('hidden');
        }

        const header = document.getElementById('gameHeader');
        const main = document.getElementById('gameMain');
        if (header) header.classList.remove('hidden');
        if (main) main.classList.remove('hidden');

        if (typeof state !== 'undefined' && !state.hasStartedOnce && typeof openCharacterModal === 'function') {
            openCharacterModal(false);
        } else if (typeof state !== 'undefined' && state.queue && state.queue.length && typeof loadCurrentObstacle === 'function') {
            loadCurrentObstacle(false);
        }
    },

    /* ---------------------------------------------------------------------
     * BẮT ĐẦU TRẬN ĐẤU PHÉP THUẬT KÉO CO NĂNG LƯỢNG
     * --------------------------------------------------------------------- */
    startMatch() {
        this.clearTimers();
        if (typeof VnSpeech !== 'undefined') VnSpeech.stop();
        stopVietnameseSpeech();
        SoundFX.init();
        SoundFX.playDuelStartHorn();

        const victoryModal = document.getElementById('duelVictoryModal');
        if (victoryModal) victoryModal.classList.add('hidden');

        const confettiCanvas = document.getElementById('confettiCanvas');
        if (typeof confettiAnimId !== 'undefined' && confettiAnimId) {
            cancelAnimationFrame(confettiAnimId);
            confettiAnimId = null;
        }
        if (confettiCanvas) {
            const cCtx = confettiCanvas.getContext('2d');
            if (cCtx) cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            confettiCanvas.classList.add('hidden');
        }

        this.phase = 'playing';
        this.energySteps = 0;
        this.activeTurn = 'left';
        this.turnStartedAt = performance.now();
        this.roundId++;
        this.lastNumBySide = { left: null, right: null };
        this.lastModeBySide = { left: null, right: null };
        this.stats = {
            left: { correct: 0, wrong: 0, streak: 0, bestStreak: 0, powerCasts: 0 },
            right: { correct: 0, wrong: 0, streak: 0, bestStreak: 0, powerCasts: 0 }
        };
        this.ai.active = false;
        this.ai.stage = 'idle';

        if (this.tracers.left) this.tracers.left.close();
        if (this.tracers.right) this.tracers.right.close();

        this.renderStaticArenaChrome();
        this.applyTurnLockUI();
        const leftInfo = this.getSideTeamInfo('left');
        const rightInfo = this.getSideTeamInfo('right');
        this.updateAIHudUI(0, `${rightInfo.icon} ${rightInfo.shortName} đang chuẩn bị...`);
        this.updateEnergyGaugeUI(false);
        this.updateScoreBadgesUI();
        this.syncSoundButtonUI();

        // Nạp câu hỏi mở màn theo kiểu thi đấu
        if (this.settings.battleFormat === 'shared') {
            this.startNewSharedRound();
        } else if (this.settings.battleFormat === 'turn') {
            this.loadNextQuestionForSide('left');
            this.loadNextQuestionForSide('right');
            this.applyTurnLockUI();
        } else {
            this.loadNextQuestionForSide('left');
            this.loadNextQuestionForSide('right');
            if (this.settings.opponentMode === 'ai') {
                this.scheduleAIForCurrentQuestion();
            }
        }

        this.showActorBubble('left', leftInfo.readyQuote, 1800);
        this.showActorBubble('right', rightInfo.readyQuote, 1800);

        const introSpeech = this.settings.battleFormat === 'turn'
            ? `Trận đấu phép giữa ${leftInfo.speechName} và ${rightInfo.speechName} bắt đầu! Lượt đầu tiên của ${leftInfo.speechName}!`
            : `Trận đấu phép giữa ${leftInfo.speechName} và ${rightInfo.speechName} bắt đầu! Cả hai bên cố lên!`;
        speakVietnamese(introSpeech);

        if (!this.rafId) {
            this.lastFrameTs = 0;
            this.rafId = requestAnimationFrame((ts) => this.animationLoop(ts));
        }
    },

    renderStaticArenaChrome() {
        const s = this.settings;
        const leftInfo = this.getSideTeamInfo('left', s);
        const rightInfo = this.getSideTeamInfo('right', s);
        const allThemeClasses = [
            'duel-hero-pink', 'duel-hero-blue', 'duel-hero-royal',
            'duel-theme-pink', 'duel-theme-blue', 'duel-theme-purple', 'duel-theme-teal', 'duel-theme-amber'
        ];

        // Áp chủ đề màu linh hoạt cho cả nửa Trái và nửa Phải
        const leftPaneEl = document.getElementById('duelPane_left');
        if (leftPaneEl) {
            leftPaneEl.classList.remove(...allThemeClasses);
            leftPaneEl.classList.add(leftInfo.themeClass);
        }
        const rightPaneEl = document.getElementById('duelPane_right');
        if (rightPaneEl) {
            rightPaneEl.classList.remove(...allThemeClasses);
            rightPaneEl.classList.add(rightInfo.themeClass);
            rightPaneEl.classList.toggle('duel-pane-ai', s.opponentMode === 'ai');
        }

        // Nền sân đấu hòa quyện 2 màu phe Trái & Phải
        const arenaEl = document.querySelector('.duel-arena-stage');
        if (arenaEl) {
            arenaEl.style.setProperty('--duel-arena-left', leftInfo.arenaTint);
            arenaEl.style.setProperty('--duel-arena-right', rightInfo.arenaTint);
        }

        // Nhân vật sân đấu Trái & Phải (quay mặt đối đầu nhau)
        const leftSlot = document.getElementById('duelHeroActorSlot');
        if (leftSlot) leftSlot.innerHTML = buildDuelTeamActorHTML(leftInfo.keys, 'left', 'arena');
        const rightSlot = document.getElementById('duelWitchActorSlot');
        if (rightSlot) rightSlot.innerHTML = buildDuelTeamActorHTML(rightInfo.keys, 'right', 'arena');

        // Tên 2 phe trên sân đấu, bong bóng thoại & tiêu đề 2 nửa bài tập
        const leftLabel = document.getElementById('duelHeroNameLabel');
        const rightLabel = document.getElementById('duelWitchNameLabel');
        const leftTitle = document.getElementById('duelPaneTitle_left');
        const rightTitle = document.getElementById('duelPaneTitle_right');
        const leftBubble = document.getElementById('duelHeroBubble');
        const rightBubble = document.getElementById('duelWitchBubble');

        const leftText = this.getSideArenaLabel('left', s, false);
        const rightText = this.getSideArenaLabel('right', s, true);

        if (leftLabel) {
            leftLabel.textContent = leftText;
            leftLabel.style.borderColor = leftInfo.borderColor;
            leftLabel.style.color = leftInfo.accentColor;
        }
        if (rightLabel) {
            rightLabel.textContent = rightText;
            rightLabel.style.borderColor = rightInfo.borderColor;
            rightLabel.style.color = rightInfo.accentColor;
        }
        if (leftBubble) {
            leftBubble.style.borderColor = leftInfo.borderColor;
            leftBubble.style.color = leftInfo.accentColor;
        }
        if (rightBubble) {
            rightBubble.style.borderColor = rightInfo.borderColor;
            rightBubble.style.color = rightInfo.accentColor;
        }
        if (leftTitle) leftTitle.textContent = leftText;
        if (rightTitle) rightTitle.textContent = rightText;

        // Cập nhật nhãn chờ lượt cho chế độ Luân phiên
        const leftWaitPill = document.querySelector('#duelWaitOverlay_left .duel-wait-pill');
        const rightWaitPill = document.querySelector('#duelWaitOverlay_right .duel-wait-pill');
        if (leftWaitPill) leftWaitPill.textContent = `⏳ Chờ ${rightInfo.shortName} đi xong lượt...`;
        if (rightWaitPill) rightWaitPill.textContent = `⏳ Chờ ${leftInfo.shortName} đi xong lượt...`;

        // Nhãn thông tin chế độ trên thanh Header
        const modePill = document.getElementById('duelHeaderModePill');
        if (modePill) {
            const subjShort = s.subject === 'vn' ? '📖 Tiếng Việt • ' : '';
            const fmtShort = (DUEL_BATTLE_FORMATS[s.battleFormat] || DUEL_BATTLE_FORMATS.parallel).short;
            const oppShort = s.opponentMode === 'ai' ? `🤖 Máy ${DUEL_AI_SPEEDS[s.aiSpeed].label}` : '👨‍👩‍👧 2 Người';
            const traceShort = (s.subject !== 'vn' && s.tracingEnabled) ? ' • ✍️ Tập viết' : '';
            modePill.textContent = `${subjShort}${oppShort} • ${fmtShort}${traceShort}`;
        }

        // Áp màu tia phép & thanh kéo co cho cả 2 bên Trái – Phải
        const leftBeam = document.getElementById('duelBeamLeft');
        if (leftBeam) {
            leftBeam.style.background = leftInfo.beamGrad;
            leftBeam.style.boxShadow = `0 0 18px ${leftInfo.beamGlow}`;
        }
        const rightBeam = document.getElementById('duelBeamRight');
        if (rightBeam) {
            rightBeam.style.background = rightInfo.beamGrad;
            rightBeam.style.boxShadow = `0 0 18px ${rightInfo.beamGlow}`;
        }
        const fillLeft = document.getElementById('duelGaugeFillLeft');
        if (fillLeft) fillLeft.style.background = leftInfo.gaugeGrad;
        const fillRight = document.getElementById('duelGaugeFillRight');
        if (fillRight) fillRight.style.background = rightInfo.gaugeGrad;

        // Vẽ các vạch mốc kéo co trên thanh năng lượng
        const notchesEl = document.getElementById('duelEnergyNotches');
        if (notchesEl) {
            const totalSegs = s.winSteps * 2;
            let nHtml = '';
            for (let i = 1; i < totalSegs; i++) {
                const isMid = i === s.winSteps;
                nHtml += `<span class="duel-notch ${isMid ? 'duel-notch-mid' : ''}" style="left:${(i / totalSegs) * 100}%"></span>`;
            }
            notchesEl.innerHTML = nHtml;
        }

        // Thanh trạng thái AI trên nửa phải
        const aiHud = document.getElementById('duelAIHudBar');
        if (aiHud) {
            aiHud.classList.toggle('hidden', s.opponentMode !== 'ai');
        }

        // Thanh thưởng tốc độ Siêu Phép cho chế độ Luân phiên
        ['left', 'right'].forEach(side => {
            const bar = document.getElementById(`duelTurnBonusWrap_${side}`);
            if (bar) bar.classList.toggle('hidden', s.battleFormat !== 'turn');
        });
    },

    syncSoundButtonUI() {
        const btn = document.getElementById('duelSoundBtn');
        if (!btn) return;
        btn.textContent = SoundFX.muted ? '🔇' : '🔊';
    },

    toggleSoundFromDuel() {
        if (typeof toggleSound === 'function') {
            toggleSound();
        } else {
            SoundFX.muted = !SoundFX.muted;
        }
        this.syncSoundButtonUI();
    },

    /* ---------------------------------------------------------------------
     * CẬP NHẬT SÂN ĐẤU KÉO CO NĂNG LƯỢNG & HIỆU ỨNG BẮN PHÉP
     * --------------------------------------------------------------------- */
    updateEnergyGaugeUI(animatePulse = true) {
        const maxSteps = this.settings.winSteps;
        const clamped = Math.max(-maxSteps, Math.min(maxSteps, this.energySteps));
        // 50% là giữa; +maxSteps -> 100% (Bên Trái thắng); -maxSteps -> 0% (Bên Phải thắng)
        const pct = 50 + (clamped / maxSteps) * 50;
        const visualPct = Math.max(4, Math.min(96, pct));

        const beamLeft = document.getElementById('duelBeamLeft');
        const beamRight = document.getElementById('duelBeamRight');
        const clashOrb = document.getElementById('duelClashOrb');
        const fillLeft = document.getElementById('duelGaugeFillLeft');
        const fillRight = document.getElementById('duelGaugeFillRight');
        const marker = document.getElementById('duelGaugeMarker');
        const statusText = document.getElementById('duelTugStatusText');

        if (beamLeft) beamLeft.style.width = `${visualPct}%`;
        if (beamRight) beamRight.style.width = `${100 - visualPct}%`;
        if (clashOrb) {
            clashOrb.style.left = `${visualPct}%`;
            if (animatePulse) {
                clashOrb.classList.remove('duel-orb-surge');
                void clashOrb.offsetWidth;
                clashOrb.classList.add('duel-orb-surge');
            }
        }
        if (fillLeft) fillLeft.style.width = `${pct}%`;
        if (fillRight) fillRight.style.width = `${100 - pct}%`;
        if (marker) marker.style.left = `${pct}%`;

        if (statusText) {
            const leftInfo = this.getSideTeamInfo('left');
            const rightInfo = this.getSideTeamInfo('right');
            if (clamped === 0) {
                statusText.textContent = `⚖️ Cân bằng (Cần đẩy ${maxSteps} bước)`;
            } else if (clamped > 0) {
                const remain = maxSteps - clamped;
                statusText.textContent = remain === 0
                    ? `${leftInfo.icon} ${leftInfo.shortName} áp đảo!`
                    : `${leftInfo.icon} ${leftInfo.shortName} dẫn +${clamped} (còn ${remain} bước!)`;
            } else {
                const lead = Math.abs(clamped);
                const remain = maxSteps - lead;
                statusText.textContent = remain === 0
                    ? `${rightInfo.icon} ${rightInfo.shortName} áp đảo!`
                    : `${rightInfo.icon} ${rightInfo.shortName} dẫn +${lead} (còn ${remain} bước!)`;
            }
        }
    },

    updateScoreBadgesUI() {
        ['left', 'right'].forEach(side => {
            const st = this.stats[side];
            const scoreEl = document.getElementById(`duelScore_${side}`);
            const streakEl = document.getElementById(`duelStreak_${side}`);
            if (scoreEl) scoreEl.textContent = `⚡ ${st.correct}`;
            if (streakEl) {
                if (st.streak >= 2) {
                    streakEl.textContent = `🔥 x${st.streak}`;
                    streakEl.classList.remove('hidden');
                } else {
                    streakEl.classList.add('hidden');
                }
            }
        });
    },

    showActorBubble(side, text, durationMs = 1700) {
        const el = document.getElementById(side === 'left' ? 'duelHeroBubble' : 'duelWitchBubble');
        if (!el) return;
        el.textContent = text;
        el.classList.remove('hidden', 'duel-bubble-pop');
        void el.offsetWidth;
        el.classList.add('duel-bubble-pop');
        this.schedule(() => {
            if (el.textContent === text) {
                el.classList.add('hidden');
            }
        }, durationMs);
    },

    spawnSpellProjectile(side, isPower = false) {
        const layer = document.getElementById('duelArenaFxLayer');
        if (!layer) return;

        const teamInfo = this.getSideTeamInfo(side);
        const icons = teamInfo.projectiles;
        const count = isPower ? 5 : 3;

        for (let i = 0; i < count; i++) {
            const sp = document.createElement('span');
            sp.className = `duel-spell-proj ${side === 'left' ? 'duel-proj-ltr' : 'duel-proj-rtl'} ${isPower ? 'duel-proj-power' : ''}`;
            sp.textContent = icons[i % icons.length];
            sp.style.top = `${36 + (i - 1) * 12}%`;
            sp.style.animationDelay = `${i * 55}ms`;
            layer.appendChild(sp);
            this.schedule(() => sp.remove(), 750);
        }

        // Hiệu ứng nhân vật tung chiêu & đối thủ giật lùi
        const casterEl = document.getElementById(side === 'left' ? 'duelHeroActorSlot' : 'duelWitchActorSlot');
        const victimEl = document.getElementById(side === 'left' ? 'duelWitchActorSlot' : 'duelHeroActorSlot');
        if (casterEl) {
            casterEl.classList.remove('duel-actor-cast-left', 'duel-actor-cast-right');
            void casterEl.offsetWidth;
            casterEl.classList.add(side === 'left' ? 'duel-actor-cast-left' : 'duel-actor-cast-right');
            this.schedule(() => casterEl.classList.remove('duel-actor-cast-left', 'duel-actor-cast-right'), 520);
        }
        if (victimEl) {
            victimEl.classList.remove('duel-actor-hit');
            void victimEl.offsetWidth;
            victimEl.classList.add('duel-actor-hit');
            this.schedule(() => victimEl.classList.remove('duel-actor-hit'), 520);
        }
    },

    /* ---------------------------------------------------------------------
     * TẠO CÂU HỎI TỪ HỆ THỐNG 8 DẠNG BÀI HIỆN CÓ
     * --------------------------------------------------------------------- */
    createTaskForSide(side, forcedSeed = null) {
        this.taskCounter++;
        const seed = forcedSeed !== null
            ? forcedSeed
            : (Date.now() % 100000) + this.taskCounter * 37 + (side === 'right' ? 911 : 17);

        // Nhánh Môn Tiếng Việt: dùng bộ sinh đề deterministic hỗ trợ shared/turn/parallel!
        if (this.settings.subject === 'vn' && typeof VnRoadmap !== 'undefined') {
            const vnTask = VnRoadmap.createDuelTask({
                side,
                setupTab: this.settings.setupTab,
                stageId: this.settings.roadmapStageId,
                freeScopeKey: this.settings.vnFreeScope || 'vowels_tones',
                customSymbols: this.settings.vnCustomSymbols || [],
                selectedModes: this.settings.selectedModes,
                battleFormat: this.settings.battleFormat,
                seed,
                lastMode: this.lastModeBySide[side]
            });
            this.lastModeBySide[side] = vnTask.modeKey;
            return vnTask;
        }

        const levelNums = this.getLevelNumbers();
        const modes = normalizeSelectedExerciseModes(this.settings.selectedModes);
        const rand = createDuelRng(seed);

        // Chọn số tránh lặp 2 câu liên tiếp nếu có từ 2 số trở lên
        let numPool = levelNums;
        const prevNum = this.lastNumBySide[side];
        if (levelNums.length > 1 && prevNum !== null) {
            numPool = levelNums.filter(n => n !== prevNum);
        }
        const num = numPool[Math.floor(rand() * numPool.length)];
        this.lastNumBySide[side] = num;

        // Chọn dạng bài tránh lặp liên tiếp nếu chọn > 1 dạng
        let modePool = modes;
        const prevMode = this.lastModeBySide[side];
        if (modes.length > 1 && prevMode !== null) {
            modePool = modes.filter(m => m !== prevMode);
        }
        const modeKey = modePool[Math.floor(rand() * modePool.length)];
        this.lastModeBySide[side] = modeKey;

        // Giữ an toàn phạm vi số 1–10 cho các mode Chặng 1 gốc khi đấu ở dải số 0–20
        let safeNum = num;
        if (['ten_frame_count', 'ten_frame_make', 'make_quantity', 'scene_count', 'compare_more_less', 'position_spatial'].includes(modeKey)) {
            if (safeNum > 10) safeNum = ((safeNum - 1) % 10) + 1;
            if (safeNum < 1) safeNum = 1;
        } else if (modeKey === 'classic' && safeNum < 1) {
            safeNum = 1;
        }

        return {
            num: safeNum,
            modeKey,
            stageId: this.settings.setupTab === 'roadmap' ? this.settings.roadmapStageId : null,
            themeIdx: Math.floor(rand() * COUNTABLE_THEMES.length),
            obsIdx: Math.floor(rand() * 10),
            variantSeed: Math.floor(rand() * 1000),
            levelNumbers: [...levelNums]
        };
    },

    startNewSharedRound() {
        this.roundId++;
        const sharedTask = this.createTaskForSide('left', (Date.now() % 100000) + this.roundId * 53);
        this.lastNumBySide.right = sharedTask.num;
        this.lastModeBySide.right = sharedTask.modeKey;

        this.loadTaskIntoSide('left', { ...sharedTask, levelNumbers: [...sharedTask.levelNumbers] });
        this.loadTaskIntoSide('right', { ...sharedTask, levelNumbers: [...sharedTask.levelNumbers] });

        if (this.settings.opponentMode === 'ai') {
            this.scheduleAIForCurrentQuestion();
        }
    },

    loadNextQuestionForSide(side) {
        const task = this.createTaskForSide(side);
        this.loadTaskIntoSide(side, task);
        if (side === 'right' && this.settings.opponentMode === 'ai' && this.settings.battleFormat === 'parallel') {
            this.scheduleAIForCurrentQuestion();
        }
    },

    loadTaskIntoSide(side, task) {
        const pane = this.panes[side];
        pane.task = task;
        pane.step = 'exercise';
        pane.locked = false;
        pane.mistakesThisQ = 0;
        pane.countedSteps = 0;

        if (this.tracers[side]) this.tracers[side].close();
        this.showPaneStepView(side, 'exercise');

        const modeCfg = EXERCISE_MODES[task.modeKey] || EXERCISE_MODES.classic;
        const tagEl = document.getElementById(`duelModeTag_${side}`);
        if (tagEl) tagEl.textContent = modeCfg.shortTag;

        this.setupExerciseForSide(side, task);
        this.renderKeypadForSide(side);
        this.renderActionBarForSide(side);

        if (this.settings.battleFormat === 'turn') {
            this.applyTurnLockUI();
        }

        // Chính sách âm thanh Tiếng Việt trong Đối Kháng:
        // - parallel: KHÔNG tự đọc từ 2 nửa màn hình cùng lúc (giữ nút 🔊 thủ công mỗi bên)
        // - shared: tự đọc câu hỏi đúng 1 lần (từ bên trái)
        // - turn: tự đọc câu hỏi của bên đang tới lượt
        if (this.settings.subject === 'vn' && pane.speechText) {
            const shouldSpeakShared = this.settings.battleFormat === 'shared' && side === 'left';
            const shouldSpeakTurn = this.settings.battleFormat === 'turn' && this.activeTurn === side;
            if (shouldSpeakShared || shouldSpeakTurn) {
                const snapSpeech = pane.speechText;
                this.schedule(() => {
                    if (this.phase === 'playing') {
                        speakVietnamese(snapSpeech, { queue: true });
                    }
                }, 260);
            }
        }
    },

    showPaneStepView(side, stepName) {
        const exPanel = document.getElementById(`duelExBody_${side}`);
        const tracePanel = document.getElementById(`duelTraceBody_${side}`);
        if (exPanel) exPanel.classList.toggle('hidden', stepName !== 'exercise');
        if (tracePanel) tracePanel.classList.toggle('hidden', stepName !== 'trace');
    },

    setPaneFeedback(side, text, tone = 'normal') {
        const banner = document.getElementById(`duelBanner_${side}`);
        const textEl = document.getElementById(`duelBannerText_${side}`);
        if (textEl) textEl.textContent = text;
        if (banner) {
            banner.classList.remove('duel-banner-success', 'duel-banner-error', 'duel-banner-encourage');
            if (tone === 'success') banner.classList.add('duel-banner-success');
            else if (tone === 'error') banner.classList.add('duel-banner-error');
            else if (tone === 'encourage') banner.classList.add('duel-banner-encourage');
        }
    },

    speakPaneQuestion(side) {
        SoundFX.init();
        const pane = this.panes[side];
        if (!pane || !pane.speechText) return;
        speakVietnamese(pane.speechText, { manual: true });
    },

    /* ---------------------------------------------------------------------
     * CHẾ ĐỘ LUÂN PHIÊN TỪNG LƯỢT (KHÓA BÊN CHỜ & THƯỞNG NHANH +2)
     * --------------------------------------------------------------------- */
    applyTurnLockUI() {
        const isTurnMode = this.settings.battleFormat === 'turn';
        ['left', 'right'].forEach(side => {
            const paneEl = document.getElementById(`duelPane_${side}`);
            const overlay = document.getElementById(`duelWaitOverlay_${side}`);
            const turnTag = document.getElementById(`duelTurnBadge_${side}`);
            if (!paneEl) return;

            if (!isTurnMode) {
                paneEl.classList.remove('duel-pane-active-turn', 'duel-pane-waiting');
                if (overlay) overlay.classList.add('hidden');
                if (turnTag) turnTag.classList.add('hidden');
                return;
            }

            const isMyTurn = this.activeTurn === side;
            paneEl.classList.toggle('duel-pane-active-turn', isMyTurn);
            paneEl.classList.toggle('duel-pane-waiting', !isMyTurn);
            if (overlay) overlay.classList.toggle('hidden', isMyTurn);
            if (turnTag) {
                turnTag.classList.toggle('hidden', !isMyTurn);
                const sideInfo = this.getSideTeamInfo(side);
                turnTag.textContent = side === 'right' && this.settings.opponentMode === 'ai'
                    ? `🤖 Lượt ${sideInfo.shortName}!`
                    : (this.settings.opponentMode === 'pvp' ? `✨ LƯỢT ${sideInfo.shortName.toUpperCase()}!` : '✨ LƯỢT CỦA BẠN!');
            }
        });
    },

    switchTurnTo(nextSide) {
        if (this.phase !== 'playing' || this.settings.battleFormat !== 'turn') return;
        this.activeTurn = nextSide;
        this.turnStartedAt = performance.now();
        SoundFX.playDuelTurnSwitch();
        this.loadNextQuestionForSide(nextSide);
        this.applyTurnLockUI();

        if (nextSide === 'right' && this.settings.opponentMode === 'ai') {
            this.scheduleAIForCurrentQuestion();
        } else {
            this.ai.active = false;
        }
    },

    /* ---------------------------------------------------------------------
     * XÂY DỰNG ĐẦY ĐỦ 8 DẠNG BÀI TẬP CHO MỖI NỬA MÀN HÌNH
     * --------------------------------------------------------------------- */
    setupExerciseForSide(side, task) {
        const modeKey = task.modeKey || 'classic';
        if (typeof ExerciseRegistry !== 'undefined' && ExerciseRegistry.has(modeKey)) {
            ExerciseRegistry.mountDuel(this, side, task);
            return;
        }
        switch (modeKey) {
            case 'ten_frame_count':
                this.setupTenFrameCount(side, task);
                break;
            case 'ten_frame_make':
                this.setupTenFrameMake(side, task);
                break;
            case 'make_quantity':
                this.setupMakeQuantity(side, task);
                break;
            case 'scene_count':
                this.setupSceneCount(side, task);
                break;
            case 'compare_more_less':
                this.setupCompare(side, task);
                break;
            case 'order_sequence':
                this.setupOrderSequence(side, task);
                break;
            case 'position_spatial':
                this.setupPositionSpatial(side, task);
                break;
            case 'classic':
            default:
                this.setupClassicCount(side, task);
                break;
        }
    },

    renderMysteryBoxHTML(side) {
        return `
            <div id="duelMystery_${side}" class="duel-mystery-box mystery-box-idle">
                <span id="duelMysteryText_${side}" class="font-num">?</span>
            </div>
        `;
    },

    revealMysteryBox(side, num) {
        const box = document.getElementById(`duelMystery_${side}`);
        const txt = document.getElementById(`duelMysteryText_${side}`);
        if (box && txt) {
            box.classList.remove('mystery-box-idle');
            box.classList.add('mystery-box-reveal');
            txt.textContent = String(num);
        }
    },

    // --- DẠNG 1: ĐẾM HÌNH CƠ BẢN ---
    setupClassicCount(side, task) {
        const targetNum = task.num;
        const theme = COUNTABLE_THEMES[task.themeIdx % COUNTABLE_THEMES.length];
        const pane = this.panes[side];
        pane.ex = {
            modeKey: 'classic',
            usesNumberKeypad: true,
            usesCustomActionBar: false,
            targetNum
        };
        pane.speechText = `Có bao nhiêu ${theme.name}? Đếm rồi chọn số đúng nhé!`;

        const density = targetNum <= 3 ? 'few' : (targetNum <= 6 ? 'mid' : 'many');
        let itemsHTML = '';
        for (let k = 1; k <= targetNum; k++) {
            itemsHTML += `
                <button type="button" id="duelCountItem_${side}_${k}" data-step="0"
                    onclick="DuelMode.tapCountItem('${side}', ${k})"
                    class="duel-count-item duel-count-${density}">
                    ${theme.svg}
                    <span id="duelCountBubble_${side}_${k}" class="duel-count-bubble hidden">⭐</span>
                </button>
            `;
        }

        const stage = document.getElementById(`duelStage_${side}`);
        if (stage) {
            stage.innerHTML = `
                <div class="duel-classic-wrap">
                    ${this.renderMysteryBoxHTML(side)}
                    <div class="duel-count-grid duel-grid-${density}">${itemsHTML}</div>
                </div>
            `;
        }
        this.setPaneFeedback(side, `Có bao nhiêu ${theme.name}? 👆 Chạm đếm & chọn số!`);
    },

    // --- DẠNG 2: ĐẾM KHUNG 10 Ô ---
    setupTenFrameCount(side, task) {
        const targetNum = task.num;
        const tfTheme = TEN_FRAME_ITEMS[(task.themeIdx + task.obsIdx) % TEN_FRAME_ITEMS.length];
        const pane = this.panes[side];
        pane.ex = {
            modeKey: 'ten_frame_count',
            usesNumberKeypad: true,
            usesCustomActionBar: false,
            targetNum
        };
        pane.speechText = `Trong khung mười ô có bao nhiêu ${tfTheme.name}?`;

        let cellsHTML = '';
        for (let i = 1; i <= 10; i++) {
            if (i <= targetNum) {
                cellsHTML += `
                    <button type="button" id="duelCountItem_${side}_${i}" data-step="0"
                        onclick="DuelMode.tapCountItem('${side}', ${i})"
                        class="duel-tf-cell duel-tf-filled">
                        ${tfTheme.svg}
                        <span id="duelCountBubble_${side}_${i}" class="duel-tf-bubble hidden">⭐</span>
                    </button>
                `;
            } else {
                cellsHTML += `<div class="duel-tf-cell duel-tf-empty"></div>`;
            }
        }

        const stage = document.getElementById(`duelStage_${side}`);
        if (stage) {
            stage.innerHTML = `
                <div class="duel-tf-wrap">
                    ${this.renderMysteryBoxHTML(side)}
                    <div class="duel-tf-board-box">
                        <div class="duel-tf-label">🟩 Khung 10 ô</div>
                        <div class="duel-tf-grid">${cellsHTML}</div>
                    </div>
                </div>
            `;
        }
        this.setPaneFeedback(side, `🟩 Khung 10 ô có bao nhiêu ${tfTheme.name}?`);
    },

    // --- DẠNG 3: THÊM ĐỦ KHUNG 10 Ô ---
    setupTenFrameMake(side, task) {
        const targetNum = task.num;
        const seed = task.variantSeed || 0;
        let initialCount = 0;
        if (targetNum > 1 && !(seed % 4 === 0 && targetNum <= 4)) {
            const maxInit = Math.min(targetNum - 1, 6);
            initialCount = 1 + (seed % maxInit);
        }
        const stories = [
            { animal: '🐰', itemName: 'củ cà rốt', svg: TEN_FRAME_ITEMS[3].svg },
            { animal: '🐿️', itemName: 'hạt sồi', svg: TEN_FRAME_ITEMS[4].svg },
            { animal: '🐱', itemName: 'quả dâu', svg: COUNTABLE_THEMES[1].svg }
        ];
        const story = stories[seed % stories.length];
        const cells = Array.from({ length: 10 }, (_, idx) => ({
            locked: idx < initialCount,
            filled: idx < initialCount
        }));

        const pane = this.panes[side];
        pane.ex = {
            modeKey: 'ten_frame_make',
            usesNumberKeypad: false,
            usesCustomActionBar: true,
            targetNum,
            initialCount,
            story,
            cells,
            actionBarHTML: `
                <div class="duel-action-row">
                    <button type="button" onclick="DuelMode.resetTenFrameMake('${side}')" class="duel-act-secondary">🔄 Đặt lại</button>
                    <button type="button" onclick="DuelMode.submitTenFrameMake('${side}')" class="duel-act-primary btn-candy-green">✅ Đủ số ${targetNum} rồi!</button>
                </div>
            `
        };
        pane.speechText = `Thêm cho đủ ${targetNum} ${story.itemName} vào khung mười ô nhé!`;

        this.renderTenFrameMakeUI(side);
        this.setPaneFeedback(
            side,
            initialCount > 0
                ? `${story.animal} Cần đủ ${targetNum} ${story.itemName} (đã có ${initialCount}). Chạm "+" để thêm!`
                : `${story.animal} Chạm "+" để đặt đủ ${targetNum} ${story.itemName}!`
        );
    },

    renderTenFrameMakeUI(side) {
        const ex = this.panes[side].ex;
        if (!ex || ex.modeKey !== 'ten_frame_make') return;
        let cellsHTML = '';
        ex.cells.forEach((cell, idx) => {
            if (cell.locked) {
                cellsHTML += `
                    <button type="button" onclick="DuelMode.tapTenFrameMake('${side}', ${idx})" class="duel-tf-cell duel-tf-locked">
                        ${ex.story.svg}
                        <span class="duel-tf-tag">Sẵn</span>
                    </button>
                `;
            } else if (cell.filled) {
                cellsHTML += `
                    <button type="button" onclick="DuelMode.tapTenFrameMake('${side}', ${idx})" class="duel-tf-cell duel-tf-added">
                        ${ex.story.svg}
                        <span class="duel-tf-check">✓</span>
                    </button>
                `;
            } else {
                cellsHTML += `
                    <button type="button" onclick="DuelMode.tapTenFrameMake('${side}', ${idx})" class="duel-tf-cell duel-tf-plus">+</button>
                `;
            }
        });

        const stage = document.getElementById(`duelStage_${side}`);
        if (stage) {
            stage.innerHTML = `
                <div class="duel-tf-make-wrap">
                    <div class="duel-tf-target-pill">
                        <span>${ex.story.animal}</span>
                        <span>Cần đủ:</span>
                        <strong class="font-num">${ex.targetNum}</strong>
                    </div>
                    <div class="duel-tf-grid duel-tf-grid-make">${cellsHTML}</div>
                </div>
            `;
        }
    },

    // --- DẠNG 4: TẠO & TÔ ĐỦ SỐ LƯỢNG (3 BIẾN THỂ) ---
    setupMakeQuantity(side, task) {
        const targetNum = task.num;
        const seed = task.variantSeed || 0;
        const subType = seed % 3;
        if (subType === 0) {
            this.setupFlowerPot(side, targetNum);
        } else if (subType === 1) {
            this.setupColorLeaves(side, targetNum, seed);
        } else {
            this.setupSelectSubset(side, targetNum, seed);
        }
    },

    setupFlowerPot(side, targetNum) {
        const pane = this.panes[side];
        pane.ex = {
            modeKey: 'make_quantity',
            subMode: 'flower_pot',
            usesNumberKeypad: false,
            usesCustomActionBar: true,
            targetNum,
            flowerCount: 0,
            actionBarHTML: `
                <div class="duel-action-row">
                    <button type="button" onclick="DuelMode.changePotFlowers('${side}', -1)" class="duel-act-secondary">➖ Bớt</button>
                    <button type="button" onclick="DuelMode.changePotFlowers('${side}', 1)" class="duel-act-warm">🌸 Trồng</button>
                    <button type="button" onclick="DuelMode.submitMakeQuantity('${side}')" class="duel-act-primary btn-candy-green">✅ Xong!</button>
                </div>
            `
        };
        pane.speechText = `Trồng đúng ${targetNum} bông hoa vào chậu mang số ${targetNum} nhé!`;
        this.renderFlowerPotUI(side);
        this.setPaneFeedback(side, `🌸 Chậu ghi số ${targetNum}! Chạm chậu để trồng đủ ${targetNum} hoa!`);
    },

    renderFlowerPotUI(side) {
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'flower_pot') return;
        const colors = ['#FF5C8A', '#FBBF24', '#C084FC', '#FB7185', '#38BDF8', '#F97316', '#F472B6', '#A78BFA', '#FB923C', '#EC4899'];
        let flowersSVG = '';
        const count = ex.flowerCount;
        for (let i = 0; i < count; i++) {
            const spread = count === 1 ? 0 : ((i / (count - 1)) - 0.5) * Math.min(150, count * 24);
            const fx = 130 + spread;
            const fy = 46 + (i % 2) * 20;
            const petalCol = colors[i % colors.length];
            flowersSVG += `
                <g class="cursor-pointer" onclick="DuelMode.changePotFlowers('${side}', -1); event.stopPropagation();">
                    <path d="M 130 128 Q ${(130 + fx) / 2} 92 ${fx} ${fy + 6}" stroke="#16A34A" stroke-width="3.6" fill="none" stroke-linecap="round"/>
                    <g transform="translate(${fx}, ${fy})">
                        <circle cx="0" cy="-8" r="6.5" fill="${petalCol}" stroke="#FFF" stroke-width="1.2"/>
                        <circle cx="7.5" cy="-2.5" r="6.5" fill="${petalCol}" stroke="#FFF" stroke-width="1.2"/>
                        <circle cx="4.8" cy="6.5" r="6.5" fill="${petalCol}" stroke="#FFF" stroke-width="1.2"/>
                        <circle cx="-4.8" cy="6.5" r="6.5" fill="${petalCol}" stroke="#FFF" stroke-width="1.2"/>
                        <circle cx="-7.5" cy="-2.5" r="6.5" fill="${petalCol}" stroke="#FFF" stroke-width="1.2"/>
                        <circle cx="0" cy="0" r="5" fill="#FDE047"/>
                    </g>
                </g>
            `;
        }
        const hintGhost = count === 0
            ? `<text x="130" y="68" text-anchor="middle" fill="#9E1F47" font-size="13" font-weight="bold" opacity="0.72">👆 Chạm vào chậu để trồng hoa!</text>`
            : '';

        const stage = document.getElementById(`duelStage_${side}`);
        if (stage) {
            stage.innerHTML = `
                <div onclick="DuelMode.changePotFlowers('${side}', 1)" class="duel-flower-wrap">
                    <svg viewBox="0 0 260 198" class="duel-flower-svg">
                        ${hintGhost}
                        ${flowersSVG}
                        <ellipse cx="130" cy="128" rx="54" ry="9" fill="#78350F"/>
                        <polygon points="74,130 186,130 170,190 90,190" fill="#D97706" stroke="#92400E" stroke-width="2.5" stroke-linejoin="round"/>
                        <rect x="68" y="120" width="124" height="13" rx="5" fill="#EA580C" stroke="#9A3412" stroke-width="2.2"/>
                        <circle cx="130" cy="160" r="20" fill="#FFFDF9" stroke="#FDE68A" stroke-width="2.5"/>
                        <text x="130" y="168" text-anchor="middle" fill="#78350F" font-family="Nunito, sans-serif" font-weight="900" font-size="25">${ex.targetNum}</text>
                    </svg>
                </div>
            `;
        }
    },

    setupColorLeaves(side, targetNum, seed) {
        const totalLeaves = Math.min(10, Math.max(6, targetNum + 2));
        const twoColors = targetNum >= 3;
        let needYellow = targetNum;
        let needGreen = 0;
        if (twoColors) {
            needYellow = Math.max(1, Math.min(targetNum - 1, Math.floor(targetNum / 2) + (seed % 2 === 0 ? 0 : 1)));
            if (needYellow >= targetNum) needYellow = targetNum - 1;
            needGreen = targetNum - needYellow;
        }
        const leaves = Array.from({ length: totalLeaves }, () => 'none');
        const pane = this.panes[side];
        pane.ex = {
            modeKey: 'make_quantity',
            subMode: 'color_leaves',
            usesNumberKeypad: false,
            usesCustomActionBar: true,
            targetNum,
            twoColors,
            needYellow,
            needGreen,
            activeBrush: 'yellow',
            leaves,
            actionBarHTML: this.buildLeavesActionHTML(side, twoColors, needYellow, needGreen, 'yellow')
        };
        pane.speechText = twoColors
            ? `Tô ${needYellow} lá vàng và ${needGreen} lá xanh nhé!`
            : `Tô màu vàng cho đúng ${targetNum} chiếc lá nhé!`;

        this.renderColorLeavesUI(side);
        this.setPaneFeedback(
            side,
            twoColors
                ? `🍃 Tô ${needYellow} lá VÀNG 🟡 + ${needGreen} lá XANH 🟢 (tổng ${targetNum})`
                : `🍃 Chạm tô VÀNG 🟡 cho đúng ${targetNum} chiếc lá!`
        );
    },

    buildLeavesActionHTML(side, twoColors, needYellow, needGreen, activeBrush) {
        if (!twoColors) {
            return `
                <div class="duel-action-row">
                    <button type="button" onclick="DuelMode.clearLeaves('${side}')" class="duel-act-secondary">🔄 Tẩy</button>
                    <button type="button" onclick="DuelMode.submitMakeQuantity('${side}')" class="duel-act-primary btn-candy-green">✅ Tô xong!</button>
                </div>
            `;
        }
        return `
            <div class="duel-action-row">
                <button type="button" onclick="DuelMode.selectLeafBrush('${side}', 'yellow')"
                    class="duel-brush-btn ${activeBrush === 'yellow' ? 'duel-brush-yellow-on' : ''}">🟡 Vàng: ${needYellow}</button>
                <button type="button" onclick="DuelMode.selectLeafBrush('${side}', 'green')"
                    class="duel-brush-btn ${activeBrush === 'green' ? 'duel-brush-green-on' : ''}">🟢 Xanh: ${needGreen}</button>
                <button type="button" onclick="DuelMode.submitMakeQuantity('${side}')" class="duel-act-primary btn-candy-green">✅ Xong!</button>
            </div>
        `;
    },

    renderColorLeavesUI(side) {
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'color_leaves') return;
        let leavesHTML = '';
        ex.leaves.forEach((col, idx) => {
            let fill = '#FFFFFF', stroke = '#94A3B8', vein = '#CBD5E1';
            if (col === 'yellow') { fill = '#FDE047'; stroke = '#CA8A04'; vein = '#D97706'; }
            else if (col === 'green') { fill = '#4ADE80'; stroke = '#15803D'; vein = '#166534'; }
            leavesHTML += `
                <button type="button" onclick="DuelMode.tapLeaf('${side}', ${idx})"
                    class="duel-leaf-btn ${col !== 'none' ? 'duel-leaf-colored' : ''}">
                    <svg viewBox="0 0 40 46" class="w-full h-full">
                        <path d="M20 4 C34 14 35 31 20 39 C5 31 6 14 20 4 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
                        <line x1="20" y1="9" x2="20" y2="43" stroke="${vein}" stroke-width="2" stroke-linecap="round"/>
                        <path d="M20 18 L13 14 M20 24 L27 19 M20 30 L13 26" stroke="${vein}" stroke-width="1.6" stroke-linecap="round"/>
                    </svg>
                </button>
            `;
        });
        const stage = document.getElementById(`duelStage_${side}`);
        if (stage) {
            stage.innerHTML = `<div class="duel-leaves-grid">${leavesHTML}</div>`;
        }
    },

    setupSelectSubset(side, targetNum, seed) {
        const poolTheme = SELECTABLE_POOL_THEMES[seed % SELECTABLE_POOL_THEMES.length];
        const totalItems = Math.min(10, Math.max(targetNum + 2, 5));
        const selected = Array.from({ length: totalItems }, () => false);
        const pane = this.panes[side];
        pane.ex = {
            modeKey: 'make_quantity',
            subMode: 'select_subset',
            usesNumberKeypad: false,
            usesCustomActionBar: true,
            targetNum,
            poolTheme,
            selected,
            actionBarHTML: `
                <div class="duel-action-row">
                    <button type="button" onclick="DuelMode.resetSubset('${side}')" class="duel-act-secondary">🔄 Bỏ chọn</button>
                    <button type="button" onclick="DuelMode.submitMakeQuantity('${side}')" class="duel-act-primary btn-candy-green">✅ Chọn xong!</button>
                </div>
            `
        };
        pane.speechText = `Chạm chọn đúng ${targetNum} ${poolTheme.name} nhé!`;
        this.renderSelectSubsetUI(side);
        this.setPaneFeedback(side, `🎯 Chọn đúng ${targetNum} ${poolTheme.name}!`);
    },

    renderSelectSubsetUI(side) {
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'select_subset') return;
        let itemsHTML = '';
        ex.selected.forEach((isSel, idx) => {
            itemsHTML += `
                <button type="button" onclick="DuelMode.toggleSubset('${side}', ${idx})"
                    class="duel-subset-item ${isSel ? 'duel-subset-on' : ''}">
                    ${ex.poolTheme.svg}
                    ${isSel ? `<span class="duel-subset-check">✓</span>` : ''}
                </button>
            `;
        });
        const stage = document.getElementById(`duelStage_${side}`);
        if (stage) {
            stage.innerHTML = `
                <div class="duel-subset-wrap">
                    <div class="duel-subset-badge">
                        <span>Chọn đủ</span>
                        <strong class="font-num">${ex.targetNum}</strong>
                    </div>
                    <div class="duel-subset-grid">${itemsHTML}</div>
                </div>
            `;
        }
    },

    // --- DẠNG 5: TÌM ĐẾM TRONG TRANH (4 CẢNH) ---
    setupSceneCount(side, task) {
        const targetNum = task.num;
        const seed = task.variantSeed || 0;
        const sceneIdx = seed % 4;
        let sceneTitle = '', targetItemName = '', distractorName = '', sceneSVG = '';

        if (sceneIdx === 0) {
            targetItemName = 'chú chim đỏ';
            distractorName = 'khóm hoa tím';
            sceneTitle = '🏡 Nhà Rosie';
            const birdCoords = [[95, 50], [135, 38], [178, 46], [220, 56], [62, 118], [268, 115], [52, 174], [285, 172], [156, 26], [248, 72]];
            let birds = '';
            for (let i = 0; i < targetNum; i++) {
                const [bx, by] = birdCoords[i];
                birds += `
                    <g id="duelSceneT_${side}_${i + 1}" data-counted="0" onclick="DuelMode.tapSceneTarget('${side}', ${i + 1}, event)" class="cursor-pointer">
                        <circle id="duelSceneR_${side}_${i + 1}" cx="${bx}" cy="${by}" r="14" fill="none" stroke="#FBBF24" stroke-width="2.6" opacity="0"/>
                        <ellipse cx="${bx}" cy="${by + 2}" rx="8" ry="5.5" fill="#EF4444" stroke="#991B1B" stroke-width="1.2"/>
                        <circle cx="${bx + 6}" cy="${by - 2}" r="4.5" fill="#DC2626"/>
                        <polygon points="${bx + 10},${by - 3} ${bx + 14},${by - 1} ${bx + 10},${by + 1}" fill="#FBBF24"/>
                        <polygon points="${bx - 7},${by + 2} ${bx - 13},${by - 2} ${bx - 12},${by + 5}" fill="#B91C1C"/>
                        <circle cx="${bx + 7}" cy="${by - 3}" r="1" fill="#FFF"/>
                    </g>`;
            }
            sceneSVG = `
                <svg viewBox="0 0 330 205" class="duel-scene-svg bg-gradient-to-b from-[#E0F2FE] via-[#F0FDF4] to-[#BBF7D0]">
                    <polygon points="36,80 12,175 60,175" fill="#22C55E"/>
                    <polygon points="295,76 268,175 322,175" fill="#16A34A"/>
                    <rect x="92" y="82" width="146" height="102" fill="#FEF3C7" stroke="#92400E" stroke-width="2.5"/>
                    <rect x="206" y="34" width="18" height="36" fill="#B45309" stroke="#78350F" stroke-width="2"/>
                    <polygon points="78,84 165,28 252,84" fill="#9A3412" stroke="#7C2D12" stroke-width="2.5" stroke-linejoin="round"/>
                    <rect x="112" y="94" width="26" height="26" rx="2" fill="#BAE6FD" stroke="#78350F" stroke-width="2.2"/>
                    <rect x="192" y="94" width="26" height="26" rx="2" fill="#BAE6FD" stroke="#78350F" stroke-width="2.2"/>
                    <rect x="112" y="144" width="26" height="24" rx="2" fill="#BAE6FD" stroke="#78350F" stroke-width="2.2"/>
                    <rect x="182" y="140" width="32" height="44" rx="3" fill="#D97706" stroke="#78350F" stroke-width="2.2"/>
                    <g onclick="DuelMode.tapSceneDistractor('${side}', '${distractorName}', '${targetItemName}', event)" class="cursor-pointer">
                        <circle cx="166" cy="152" r="8" fill="#A855F7"/><circle cx="226" cy="152" r="8" fill="#A855F7"/>
                    </g>
                    <rect x="0" y="183" width="330" height="22" fill="#4ADE80"/>
                    ${birds}
                </svg>`;
        } else if (sceneIdx === 1) {
            targetItemName = 'chú cừu trắng';
            distractorName = 'bạn thỏ';
            sceneTitle = '⛰️ Ngọn đồi xanh';
            const sheepCoords = [[62, 152], [116, 128], [174, 146], [232, 126], [278, 156], [92, 174], [150, 178], [212, 174], [146, 102], [254, 106]];
            let sheep = '';
            for (let i = 0; i < targetNum; i++) {
                const [sx, sy] = sheepCoords[i];
                sheep += `
                    <g id="duelSceneT_${side}_${i + 1}" data-counted="0" onclick="DuelMode.tapSceneTarget('${side}', ${i + 1}, event)" class="cursor-pointer">
                        <circle id="duelSceneR_${side}_${i + 1}" cx="${sx}" cy="${sy}" r="16" fill="none" stroke="#FBBF24" stroke-width="2.8" opacity="0"/>
                        <line x1="${sx - 5}" y1="${sy + 6}" x2="${sx - 5}" y2="${sy + 13}" stroke="#1E293B" stroke-width="2.2"/>
                        <line x1="${sx + 5}" y1="${sy + 6}" x2="${sx + 5}" y2="${sy + 13}" stroke="#1E293B" stroke-width="2.2"/>
                        <ellipse cx="${sx}" cy="${sy}" rx="11" ry="8" fill="#FFF" stroke="#CBD5E1" stroke-width="1.5"/>
                        <circle cx="${sx + 10}" cy="${sy - 1}" r="4.8" fill="#334155"/>
                        <circle cx="${sx + 11.5}" cy="${sy - 2}" r="1" fill="#FFF"/>
                    </g>`;
            }
            sceneSVG = `
                <svg viewBox="0 0 330 205" class="duel-scene-svg bg-gradient-to-b from-[#BAE6FD] to-[#E0F2FE]">
                    <ellipse cx="68" cy="30" rx="26" ry="10" fill="#FFF"/><ellipse cx="255" cy="28" rx="28" ry="11" fill="#FFF"/>
                    <path d="M -10 195 Q 165 28 340 195 L 340 210 L -10 210 Z" fill="#4ADE80" stroke="#16A34A" stroke-width="2"/>
                    <g onclick="DuelMode.tapSceneDistractor('${side}', '${distractorName}', '${targetItemName}', event)" class="cursor-pointer">
                        <ellipse cx="184" cy="83" rx="2.2" ry="6.5" fill="#FFF" stroke="#94A3B8"/><ellipse cx="188" cy="83" rx="2.2" ry="6.5" fill="#FFF" stroke="#94A3B8"/>
                        <circle cx="186" cy="92" r="6" fill="#FFF" stroke="#94A3B8"/>
                    </g>
                    ${sheep}
                </svg>`;
        } else if (sceneIdx === 2) {
            targetItemName = 'sọc vàng trên cá';
            distractorName = 'bong bóng nước';
            sceneTitle = '🐟 Cá vằn vàng';
            let stripes = '';
            for (let i = 0; i < targetNum; i++) {
                const t = targetNum === 1 ? 0.5 : i / (targetNum - 1);
                const sx = 96 + t * 120;
                const halfH = Math.max(15, 36 - Math.abs(t - 0.45) * 34);
                stripes += `
                    <g id="duelSceneT_${side}_${i + 1}" data-counted="0" onclick="DuelMode.tapSceneTarget('${side}', ${i + 1}, event)" class="cursor-pointer">
                        <path d="M ${sx} ${105 - halfH} Q ${sx + 5} 105 ${sx} ${105 + halfH}" stroke="#FDE047" stroke-width="${targetNum >= 8 ? 6.5 : 9}" stroke-linecap="round" fill="none"/>
                        <circle id="duelSceneR_${side}_${i + 1}" cx="${sx + 2}" cy="${105 - halfH - 7}" r="6" fill="#FBBF24" stroke="#FFF" stroke-width="1.5" opacity="0"/>
                    </g>`;
            }
            sceneSVG = `
                <svg viewBox="0 0 330 205" class="duel-scene-svg bg-gradient-to-b from-[#E0F2FE] to-[#BAE6FD]">
                    <path d="M 30 205 Q 22 170 34 145" stroke="#22C55E" stroke-width="6" fill="none" stroke-linecap="round"/>
                    <g onclick="DuelMode.tapSceneDistractor('${side}', '${distractorName}', '${targetItemName}', event)" class="cursor-pointer">
                        <circle cx="56" cy="56" r="8" fill="#FFF" opacity="0.75"/><circle cx="272" cy="46" r="7" fill="#FFF" opacity="0.75"/>
                    </g>
                    <path d="M 115 66 Q 158 36 202 68 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
                    <polygon points="236,105 288,68 278,105 288,142" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>
                    <ellipse cx="156" cy="105" rx="88" ry="44" fill="#60A5FA" stroke="#0284C7" stroke-width="3"/>
                    ${stripes}
                    <circle cx="84" cy="95" r="6" fill="#FFF"/><circle cx="82.5" cy="95" r="3.2" fill="#0F172A"/>
                    <path d="M 68 112 Q 77 120 86 113" stroke="#0F172A" stroke-width="2.4" fill="none" stroke-linecap="round"/>
                </svg>`;
        } else {
            targetItemName = 'chấm đen bọ rùa';
            distractorName = 'giọt sương';
            sceneTitle = '🐞 Chú bọ rùa';
            const spotsCoords = [[138, 86], [192, 86], [132, 115], [198, 115], [142, 144], [188, 144], [152, 98], [178, 98], [150, 128], [180, 128]];
            let spots = '';
            for (let i = 0; i < targetNum; i++) {
                const [px, py] = spotsCoords[i];
                spots += `
                    <g id="duelSceneT_${side}_${i + 1}" data-counted="0" onclick="DuelMode.tapSceneTarget('${side}', ${i + 1}, event)" class="cursor-pointer">
                        <circle id="duelSceneR_${side}_${i + 1}" cx="${px}" cy="${py}" r="11" fill="none" stroke="#FDE047" stroke-width="3" opacity="0"/>
                        <circle cx="${px}" cy="${py}" r="7.2" fill="#1E293B"/>
                    </g>`;
            }
            sceneSVG = `
                <svg viewBox="0 0 330 205" class="duel-scene-svg bg-gradient-to-br from-[#DCFCE7] to-[#86EFAC]">
                    <path d="M 18 175 C 60 20 270 20 312 175 C 220 198 110 198 18 175 Z" fill="#4ADE80" stroke="#15803D" stroke-width="2.5"/>
                    <g onclick="DuelMode.tapSceneDistractor('${side}', '${distractorName}', '${targetItemName}', event)" class="cursor-pointer">
                        <circle cx="68" cy="128" r="7" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1.5"/>
                        <circle cx="268" cy="118" r="6" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1.5"/>
                    </g>
                    <circle cx="165" cy="54" r="22" fill="#1E293B"/>
                    <circle cx="156" cy="48" r="3.5" fill="#FFF"/><circle cx="174" cy="48" r="3.5" fill="#FFF"/>
                    <ellipse cx="165" cy="114" rx="54" ry="56" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>
                    <line x1="165" y1="58" x2="165" y2="170" stroke="#1E293B" stroke-width="3"/>
                    ${spots}
                </svg>`;
        }

        const pane = this.panes[side];
        pane.ex = {
            modeKey: 'scene_count',
            usesNumberKeypad: true,
            usesCustomActionBar: false,
            targetNum,
            sceneCountedSteps: 0,
            targetItemName
        };
        pane.speechText = `Trong tranh có bao nhiêu ${targetItemName}?`;

        const stage = document.getElementById(`duelStage_${side}`);
        if (stage) {
            stage.innerHTML = `
                <div class="duel-scene-wrap">
                    ${this.renderMysteryBoxHTML(side)}
                    <div class="duel-scene-frame">${sceneSVG}</div>
                </div>
            `;
        }
        this.setPaneFeedback(side, `${sceneTitle}: Có bao nhiêu ${targetItemName}?`);
    },

    // --- DẠNG 6: SO SÁNH NHIỀU – ÍT ---
    setupCompare(side, task) {
        const targetNum = task.num;
        const seed = task.variantSeed || 0;
        let askType = 'more';
        if (targetNum <= 2) askType = 'less';
        else if (targetNum >= 9) askType = 'more';
        else askType = seed % 2 === 0 ? 'more' : 'less';

        let d1, d2;
        if (askType === 'more') {
            d1 = Math.max(1, targetNum - 1);
            d2 = Math.max(1, targetNum - 2);
            if (d1 === d2) d2 = Math.max(1, targetNum - 3);
        } else {
            d1 = Math.min(10, targetNum + 1);
            d2 = Math.min(10, targetNum + 3);
            if (d1 === d2) d2 = Math.min(10, targetNum + 2);
        }

        const rawCounts = [
            { count: targetNum, isCorrect: true },
            { count: d1 === targetNum ? (askType === 'more' ? Math.max(1, targetNum - 1) : Math.min(10, targetNum + 2)) : d1, isCorrect: false },
            { count: d2 === targetNum || d2 === d1 ? (askType === 'more' ? Math.max(1, d1 - 1) : Math.min(10, d1 + 1)) : d2, isCorrect: false }
        ];
        const groups = duelSeededShuffle(rawCounts, seed + 11).map(g => ({ ...g, disabled: false }));
        const isFlags = seed % 2 === 0;
        const itemLabel = isFlags ? 'lá cờ' : 'bánh dâu';
        const containerLabel = isFlags ? 'Dây cờ' : 'Khay bánh';
        const keywordText = askType === 'more' ? 'NHIỀU NHẤT' : 'ÍT NHẤT';

        const pane = this.panes[side];
        pane.ex = {
            modeKey: 'compare_more_less',
            usesNumberKeypad: false,
            usesCustomActionBar: false,
            targetNum,
            askType,
            isFlags,
            itemLabel,
            containerLabel,
            keywordText,
            groups,
            revealed: false
        };
        pane.speechText = `Chọn ${containerLabel.toLowerCase()} có ${keywordText.toLowerCase()} nhé!`;
        this.renderCompareUI(side);
        this.setPaneFeedback(side, `⚖️ Chọn ${containerLabel} có ${keywordText}!`);
    },

    renderCompareUI(side) {
        const ex = this.panes[side].ex;
        if (!ex || ex.modeKey !== 'compare_more_less') return;
        const flagPalette = ['#38BDF8', '#FF5C8A', '#FBBF24', '#4ADE80', '#C084FC'];
        let rowsHTML = '';
        ex.groups.forEach((g, idx) => {
            let visualHTML = '';
            if (ex.isFlags) {
                let flagsSVG = '';
                const stepW = 250 / Math.max(1, g.count);
                for (let k = 0; k < g.count; k++) {
                    const xLeft = 18 + k * stepW + 2;
                    const xRight = xLeft + Math.min(24, stepW - 3);
                    const xMid = (xLeft + xRight) / 2;
                    const sagY = 8 + Math.sin(((k + 0.5) / g.count) * Math.PI) * 7;
                    const col = flagPalette[(idx + k) % flagPalette.length];
                    flagsSVG += `<polygon points="${xLeft},${sagY} ${xRight},${sagY} ${xMid},${sagY + 23}" fill="${col}" stroke="#FFF" stroke-width="1.3"/>`;
                }
                visualHTML = `<svg viewBox="0 0 286 38" class="duel-compare-flags"><path d="M 8 6 Q 143 18 278 6" stroke="#475569" stroke-width="2" fill="none"/>${flagsSVG}</svg>`;
            } else {
                let cakes = '';
                for (let k = 0; k < g.count; k++) {
                    cakes += `<div class="duel-compare-cake">${COUNTABLE_THEMES[6].svg}</div>`;
                }
                visualHTML = `<div class="duel-compare-cakes-row">${cakes}</div>`;
            }

            const cls = g.disabled
                ? 'duel-compare-disabled'
                : (ex.revealed && g.isCorrect ? 'duel-compare-correct' : '');
            rowsHTML += `
                <button type="button" ${g.disabled ? 'disabled' : ''} onclick="DuelMode.pickCompare('${side}', ${idx})"
                    class="duel-compare-row ${cls}">
                    <div class="flex-1 min-w-0">${visualHTML}</div>
                    <span class="duel-compare-pill font-num">${ex.revealed ? g.count : 'Chọn'}</span>
                </button>
            `;
        });

        const stage = document.getElementById(`duelStage_${side}`);
        if (stage) {
            stage.innerHTML = `
                <div class="duel-compare-wrap">
                    <div class="duel-compare-badge ${ex.askType === 'more' ? 'duel-cmp-more' : 'duel-cmp-less'}">
                        ${ex.askType === 'more' ? '🔺 Tìm NHIỀU NHẤT' : '🔹 Tìm ÍT NHẤT'}
                    </div>
                    <div class="duel-compare-list">${rowsHTML}</div>
                </div>
            `;
        }
    },

    // --- DẠNG 7: THỨ TỰ & DÃY SỐ (2 BIẾN THỂ) ---
    setupOrderSequence(side, task) {
        const targetNum = task.num;
        const seed = task.variantSeed || 0;
        const levelNums = task.levelNumbers || this.getLevelNumbers();
        const useCars = (seed % 2 === 1) && levelNums.length >= 2;
        const pane = this.panes[side];

        if (!useCars) {
            const story = SEQUENCE_STORIES[(seed + targetNum) % SEQUENCE_STORIES.length];
            const cards = duelSeededShuffle(story.steps.map(s => ({ ...s, pickedOrder: 0 })), seed + 23);
            if (cards[0].order === 1 && cards[1].order === 2 && cards[2].order === 3) {
                [cards[0], cards[1]] = [cards[1], cards[0]];
            }
            pane.ex = {
                modeKey: 'order_sequence',
                subMode: 'story_events',
                usesNumberKeypad: false,
                usesCustomActionBar: false,
                targetNum,
                storyTitle: story.title,
                cards,
                nextOrderNeeded: 1
            };
            pane.speechText = `Xếp thứ tự 1, 2, 3 cho câu chuyện ${story.title}!`;
            this.renderStoryEventsUI(side);
            this.setPaneFeedback(side, `🐣 ${story.title}: Chạm bước ĐẦU TIÊN (1)!`);
        } else {
            let seqNums;
            if (levelNums.length <= 4) {
                seqNums = [...levelNums];
            } else {
                const targetIdx = Math.max(0, levelNums.indexOf(targetNum));
                const sliceStart = Math.max(0, Math.min(levelNums.length - 4, targetIdx - 1));
                seqNums = levelNums.slice(sliceStart, sliceStart + 4);
            }
            let cars = seqNums.map((n, i) => ({
                num: n,
                color: ['#EF4444', '#3B82F6', '#F59E0B', '#A855F7'][i % 4],
                parked: false
            }));
            cars = duelSeededShuffle(cars, seed + 41);
            if (cars.length >= 2 && cars.every((c, idx) => c.num === seqNums[idx])) {
                [cars[0], cars[cars.length - 1]] = [cars[cars.length - 1], cars[0]];
            }

            pane.ex = {
                modeKey: 'order_sequence',
                subMode: 'hill_cars',
                usesNumberKeypad: false,
                usesCustomActionBar: false,
                targetNum,
                seqNums,
                cars,
                parkedIndex: 0
            };
            pane.speechText = `Xếp đoàn xe từ bé đến lớn bắt đầu từ xe số ${seqNums[0]} nhé!`;
            this.renderHillCarsUI(side);
            this.setPaneFeedback(side, `🚗 Xếp xe tăng dần (${seqNums[0]} ➔ ${seqNums[seqNums.length - 1]})!`);
        }
    },

    renderStoryEventsUI(side) {
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'story_events') return;
        const prompts = ['1️⃣ Tìm việc ĐẦU TIÊN', '2️⃣ Tìm việc TIẾP THEO', '3️⃣ Tìm việc CUỐI CÙNG', '🌟 Chuẩn 1 ➔ 2 ➔ 3!'];
        let cardsHTML = '';
        ex.cards.forEach((c, idx) => {
            const done = c.pickedOrder > 0;
            cardsHTML += `
                <button type="button" onclick="DuelMode.tapStoryCard('${side}', ${idx})"
                    class="duel-story-card ${done ? 'duel-story-done' : ''}">
                    <div class="duel-story-art">${c.svg}</div>
                    <span class="duel-story-num font-num">${done ? c.pickedOrder : '?'}</span>
                </button>
            `;
        });
        const stage = document.getElementById(`duelStage_${side}`);
        if (stage) {
            stage.innerHTML = `
                <div class="duel-story-wrap">
                    <div class="duel-story-prompt">${prompts[Math.min(3, ex.nextOrderNeeded - 1)]}</div>
                    <div class="duel-story-row">${cardsHTML}</div>
                </div>
            `;
        }
    },

    renderHillCarsUI(side) {
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'hill_cars') return;
        let slotsHTML = '';
        ex.seqNums.forEach((n, idx) => {
            const filled = idx < ex.parkedIndex;
            const matched = ex.cars.find(c => c.num === n);
            slotsHTML += `
                <div class="duel-car-slot ${filled ? 'duel-car-slot-on' : ''}">
                    ${filled && matched ? renderCarSVG(matched.color, n, n === ex.targetNum) : `<span>Ô ${idx + 1}</span>`}
                </div>
            `;
        });
        let poolHTML = '';
        ex.cars.forEach((car, idx) => {
            poolHTML += `
                <button type="button" ${car.parked ? 'disabled' : ''} onclick="DuelMode.tapHillCar('${side}', ${idx})"
                    class="duel-car-btn ${car.parked ? 'duel-car-parked' : ''}">
                    ${renderCarSVG(car.color, car.num, false)}
                </button>
            `;
        });
        const stage = document.getElementById(`duelStage_${side}`);
        if (stage) {
            stage.innerHTML = `
                <div class="duel-cars-wrap">
                    <div class="duel-cars-hill">
                        <div class="duel-cars-title">⛰️ Từ bé đến lớn ➔</div>
                        <div class="duel-cars-row">${slotsHTML}</div>
                    </div>
                    <div class="duel-cars-row">${poolHTML}</div>
                </div>
            `;
        }
    },

    // --- DẠNG 8: VỊ TRÍ KHÔNG GIAN (3 BỐ CỤC) ---
    setupPositionSpatial(side, task) {
        const targetNum = task.num;
        const seed = task.variantSeed || 0;
        const levelNums = task.levelNumbers || this.getLevelNumbers();
        const useBridge = (seed % 2 === 1);
        const pane = this.panes[side];

        if (!useBridge) {
            const distractors = duelPickDistinctDistractors(targetNum, levelNums, 4, seed);
            const pickOther = (offset) => distractors[(seed + offset) % distractors.length];
            const useBetween = (seed % 3 === 0);

            if (!useBetween) {
                const isButterfly = seed % 2 === 0;
                const friendName = isButterfly ? 'chú bướm' : 'chú ếch';
                const dirs = [
                    { key: 'above', label: 'PHÍA TRÊN', icon: '⬆️' },
                    { key: 'below', label: 'PHÍA DƯỚI', icon: '⬇️' },
                    { key: 'left', label: 'BÊN TRÁI', icon: '⬅️' },
                    { key: 'right', label: 'BÊN PHẢI', icon: '➡️' }
                ];
                const targetDir = dirs[(seed + targetNum) % dirs.length];
                const trapDir = dirs[(dirs.indexOf(targetDir) + 2) % dirs.length];
                const slots = {};
                dirs.forEach((d, idx) => {
                    if (d.key === targetDir.key) slots[d.key] = { num: targetNum, isCorrect: true, label: d.label, disabled: false };
                    else if (d.key === trapDir.key) slots[d.key] = { num: targetNum, isCorrect: false, label: d.label, disabled: false };
                    else slots[d.key] = { num: pickOther(idx), isCorrect: false, label: d.label, disabled: false };
                });

                pane.ex = {
                    modeKey: 'position_spatial',
                    subMode: 'garden_4dir',
                    usesNumberKeypad: false,
                    usesCustomActionBar: false,
                    targetNum,
                    isButterfly,
                    friendName,
                    targetDir,
                    slots
                };
                pane.speechText = `Chạm số ${targetNum} ở ${targetDir.label.toLowerCase()} ${friendName} nhé!`;
                this.renderGarden4DirUI(side);
                this.setPaneFeedback(side, `🧭 Chạm SỐ ${targetNum} ở ${targetDir.icon} ${targetDir.label} ${friendName}!`);
            } else {
                const posChoices = [
                    { key: 'between', label: 'Ở GIỮA bướm và ếch', short: 'Ở GIỮA' },
                    { key: 'above_top', label: 'PHÍA TRÊN chú bướm', short: 'Trên bướm' },
                    { key: 'below_bot', label: 'PHÍA DƯỚI chú ếch', short: 'Dưới ếch' }
                ];
                const targetPos = posChoices[targetNum % posChoices.length];
                const trapPos = posChoices[(posChoices.indexOf(targetPos) + 1) % posChoices.length];
                const slots = {};
                posChoices.forEach((p, idx) => {
                    const isRight = p.key === targetPos.key;
                    slots[p.key] = {
                        num: (isRight || p.key === trapPos.key) ? targetNum : pickOther(idx + 1),
                        isCorrect: isRight,
                        label: p.short,
                        disabled: false
                    };
                });

                pane.ex = {
                    modeKey: 'position_spatial',
                    subMode: 'garden_between',
                    usesNumberKeypad: false,
                    usesCustomActionBar: false,
                    targetNum,
                    targetPos,
                    slots
                };
                pane.speechText = `Chạm số ${targetNum} nằm ${targetPos.label.toLowerCase()} nhé!`;
                this.renderGardenBetweenUI(side);
                this.setPaneFeedback(side, `🧭 Tìm SỐ ${targetNum} nằm ${targetPos.label}!`);
            }
        } else {
            const [b1, b2] = duelPickDistinctDistractors(targetNum, levelNums, 2, seed + 7);
            const bridgeNums = duelSeededShuffle([targetNum, b1, b2], seed + 31);
            const firstStopPond = seed % 2 === 0;
            const step1Label = firstStopPond ? 'AO VỊT 🦆' : 'RỪNG CÂY 🌲';
            const step1Key = firstStopPond ? 'pond' : 'trees';

            pane.ex = {
                modeKey: 'position_spatial',
                subMode: 'bridge_map',
                usesNumberKeypad: false,
                usesCustomActionBar: false,
                targetNum,
                bridgeNums,
                stepPhase: 1,
                step1Key,
                step1Label,
                carPos: { left: '12%', top: '22%' }
            };
            pane.speechText = `Đưa xe qua ${firstStopPond ? 'ao vịt' : 'rừng cây'} rồi qua cầu số ${targetNum} nhé!`;
            this.renderBridgeMapUI(side);
            this.setPaneFeedback(side, `🚗 Bước 1/2: Chạm đưa xe đến ${step1Label}!`);
        }
    },

    renderDottedBtnHTML(side, slotKey, slotObj) {
        return `
            <button type="button" ${slotObj.disabled ? 'disabled' : ''}
                onclick="DuelMode.pickGardenSlot('${side}', '${slotKey}')"
                class="duel-garden-btn font-num ${slotObj.disabled ? 'duel-garden-disabled' : ''}">
                ${slotObj.num}
            </button>
        `;
    },

    renderGarden4DirUI(side) {
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'garden_4dir') return;
        const centerArt = ex.isButterfly
            ? `<div class="duel-garden-art">${SEQUENCE_STORIES[4].steps[2].svg}</div>`
            : `<svg viewBox="0 0 72 72" class="duel-garden-art"><ellipse cx="36" cy="54" rx="28" ry="11" fill="#4ADE80" stroke="#15803D" stroke-width="2"/><ellipse cx="36" cy="40" rx="16" ry="13" fill="#22C55E" stroke="#15803D" stroke-width="2"/><circle cx="28" cy="27" r="6" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/><circle cx="44" cy="27" r="6" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/><circle cx="28" cy="27" r="2.5" fill="#1E293B"/><circle cx="44" cy="27" r="2.5" fill="#1E293B"/><path d="M 29 41 Q 36 47 43 41" stroke="#14532D" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;
        const stage = document.getElementById(`duelStage_${side}`);
        if (stage) {
            stage.innerHTML = `
                <div class="duel-garden-grid">
                    <div></div>${this.renderDottedBtnHTML(side, 'above', ex.slots.above)}<div></div>
                    ${this.renderDottedBtnHTML(side, 'left', ex.slots.left)}${centerArt}${this.renderDottedBtnHTML(side, 'right', ex.slots.right)}
                    <div></div>${this.renderDottedBtnHTML(side, 'below', ex.slots.below)}<div></div>
                </div>
            `;
        }
    },

    renderGardenBetweenUI(side) {
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'garden_between') return;
        const stage = document.getElementById(`duelStage_${side}`);
        if (stage) {
            stage.innerHTML = `
                <div class="duel-between-wrap">
                    <div class="duel-between-col">
                        <span>Trên bướm</span>
                        ${this.renderDottedBtnHTML(side, 'above_top', ex.slots.above_top)}
                    </div>
                    <div class="duel-between-art bg-[#FEF9C3] border-[#FACC15]">${SEQUENCE_STORIES[4].steps[2].svg}</div>
                    <div class="duel-between-col">
                        <span>Ở giữa</span>
                        ${this.renderDottedBtnHTML(side, 'between', ex.slots.between)}
                    </div>
                    <div class="duel-between-art bg-[#DCFCE7] border-[#4ADE80]">
                        <svg viewBox="0 0 72 72" class="w-full h-full"><ellipse cx="36" cy="54" rx="27" ry="10" fill="#86EFAC" stroke="#15803D" stroke-width="2"/><ellipse cx="36" cy="40" rx="16" ry="13" fill="#22C55E" stroke="#15803D" stroke-width="2"/><circle cx="28" cy="27" r="5.5" fill="#22C55E"/><circle cx="44" cy="27" r="5.5" fill="#22C55E"/><circle cx="28" cy="27" r="2.4" fill="#1E293B"/><circle cx="44" cy="27" r="2.4" fill="#1E293B"/><path d="M 30 41 Q 36 46 42 41" stroke="#14532D" stroke-width="2" fill="none"/></svg>
                    </div>
                    <div class="duel-between-col">
                        <span>Dưới ếch</span>
                        ${this.renderDottedBtnHTML(side, 'below_bot', ex.slots.below_bot)}
                    </div>
                </div>
            `;
        }
    },

    renderBridgeMapUI(side) {
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'bridge_map') return;
        const coords = [{ left: '24%', top: '65%' }, { left: '53%', top: '57%' }, { left: '81%', top: '65%' }];
        let bridges = '';
        ex.bridgeNums.forEach((bNum, idx) => {
            const pos = coords[idx];
            bridges += `
                <button type="button" onclick="DuelMode.tapBridgeSpot('${side}', 'bridge_${bNum}', '${pos.left}', '${pos.top}')"
                    style="left:${pos.left};top:${pos.top};" class="duel-bridge-btn">
                    <span class="font-num">${bNum}</span>
                </button>
            `;
        });
        const stage = document.getElementById(`duelStage_${side}`);
        if (stage) {
            stage.innerHTML = `
                <div class="duel-bridge-map">
                    <svg viewBox="0 0 400 210" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none">
                        <path d="M 35 32 L 175 34 L 315 36 M 95 34 L 96 185 M 212 34 L 212 185 M 324 36 L 324 185" stroke="#FDE68A" stroke-width="26" fill="none" stroke-linecap="round"/>
                        <path d="M -10 132 Q 95 108 160 132 Q 245 156 410 124" stroke="#38BDF8" stroke-width="34" fill="none"/>
                        <path d="M -10 132 Q 95 108 160 132 Q 245 156 410 124" stroke="#BAE6FD" stroke-width="10" stroke-dasharray="12 10" fill="none"/>
                    </svg>
                    <button type="button" onclick="DuelMode.tapBridgeSpot('${side}', 'pond', '46%', '22%')"
                        style="left:46%;top:22%;" class="duel-map-landmark bg-[#7DD3FC] text-[#0C4A6E] ${ex.stepPhase === 1 && ex.step1Key === 'pond' ? 'duel-landmark-glow' : ''}">
                        🦆 Ao vịt
                    </button>
                    <button type="button" onclick="DuelMode.tapBridgeSpot('${side}', 'trees', '80%', '22%')"
                        style="left:80%;top:22%;" class="duel-map-landmark bg-[#4ADE80] text-[#14532D] ${ex.stepPhase === 1 && ex.step1Key === 'trees' ? 'duel-landmark-glow' : ''}">
                        🌲 Rừng cây
                    </button>
                    ${bridges}
                    <div id="duelMapCar_${side}" style="left:${ex.carPos.left};top:${ex.carPos.top};" class="duel-map-car">
                        ${renderCarSVG('#EF4444', '★', true)}
                    </div>
                </div>
            `;
        }
    },

    /* ---------------------------------------------------------------------
     * BÀN PHÍM SỐ & THANH HÀNH ĐỘNG CỦA TỪNG NỬA MÀN HÌNH
     * --------------------------------------------------------------------- */
    renderKeypadForSide(side) {
        const sec = document.getElementById(`duelKeypadSec_${side}`);
        const grid = document.getElementById(`duelKeypadGrid_${side}`);
        const pane = this.panes[side];
        if (!sec || !grid || !pane || !pane.ex) return;

        // Các dạng bài qua ExerciseRegistry tự quản lý bàn phím riêng
        if (pane.ex.isRegistryMode) return;

        if (!pane.ex.usesNumberKeypad) {
            sec.classList.add('hidden');
            grid.innerHTML = '';
            return;
        }

        sec.classList.remove('hidden');
        let nums = pane.task.levelNumbers || this.getLevelNumbers();
        if (nums.length > 10 && typeof ExerciseRegistry !== 'undefined') {
            nums = ExerciseRegistry.buildSmartChoices(pane.task.num, nums, 6, 0, 20);
        }
        const cols = nums.length <= 5 ? nums.length : (nums.length === 6 ? 3 : 5);
        grid.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;

        let html = '';
        nums.forEach(n => {
            html += `
                <button type="button" id="duelKey_${side}_${n}" onclick="DuelMode.handleNumberPick('${side}', ${n})"
                    class="duel-num-key font-num ${nums.length > 5 ? 'duel-key-compact' : ''}">
                    ${n}
                </button>
            `;
        });
        grid.innerHTML = html;
    },

    renderActionBarForSide(side) {
        const sec = document.getElementById(`duelActionSec_${side}`);
        const pane = this.panes[side];
        if (!sec || !pane || !pane.ex) return;

        if (pane.ex.isRegistryMode) return;

        if (pane.ex.usesCustomActionBar && pane.ex.actionBarHTML) {
            sec.innerHTML = pane.ex.actionBarHTML;
            sec.classList.remove('hidden');
        } else {
            sec.innerHTML = '';
            sec.classList.add('hidden');
        }
    },

    /* ---------------------------------------------------------------------
     * XỬ LÝ TƯƠNG TÁC CỦA NGƯỜI CHƠI TRÊN TỪNG NỬA MÀN HÌNH
     * --------------------------------------------------------------------- */
    canSideInteract(side) {
        if (!this.active || this.phase !== 'playing') return false;
        if (side === 'right' && this.settings.opponentMode === 'ai') return false;
        if (this.settings.battleFormat === 'turn' && this.activeTurn !== side) return false;
        const pane = this.panes[side];
        if (!pane || pane.locked || pane.step !== 'exercise') return false;
        return true;
    },

    tapCountItem(side, k) {
        if (!this.canSideInteract(side)) return;
        const item = document.getElementById(`duelCountItem_${side}_${k}`);
        const bubble = document.getElementById(`duelCountBubble_${side}_${k}`);
        if (!item) return;

        let step = parseInt(item.dataset.step || '0', 10);
        if (step === 0) {
            this.panes[side].countedSteps++;
            step = this.panes[side].countedSteps;
            item.dataset.step = String(step);
            item.classList.add('item-counted');
            if (bubble) bubble.classList.remove('hidden');
        }
        SoundFX.playCountChime(step);
    },

    tapSceneTarget(side, idx, event) {
        if (event) event.stopPropagation();
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.modeKey !== 'scene_count') return;
        const el = document.getElementById(`duelSceneT_${side}_${idx}`);
        const ring = document.getElementById(`duelSceneR_${side}_${idx}`);
        if (!el) return;
        let step = parseInt(el.getAttribute('data-counted') || '0', 10);
        if (step === 0) {
            ex.sceneCountedSteps++;
            step = ex.sceneCountedSteps;
            el.setAttribute('data-counted', String(step));
            if (ring) ring.setAttribute('opacity', '1');
        }
        SoundFX.playCountChime(step);
    },

    tapSceneDistractor(side, distractorName, targetName, event) {
        if (event) event.stopPropagation();
        if (!this.canSideInteract(side)) return;
        SoundFX.playCuteOops();
        this.setPaneFeedback(side, `👀 Đó là ${distractorName}! Chỉ đếm ${targetName} nhé!`, 'encourage');
    },

    handleNumberPick(side, chosenNum) {
        if (!this.canSideInteract(side)) return;
        const pane = this.panes[side];
        if (!pane.ex || !pane.ex.usesNumberKeypad) return;

        const btn = document.getElementById(`duelKey_${side}_${chosenNum}`);
        if (chosenNum === pane.task.num) {
            if (btn) btn.classList.add('duel-key-correct');
            this.revealMysteryBox(side, chosenNum);
            this.onExerciseSolved(side, `🌟 Đúng rồi! Số ${chosenNum}!`);
        } else {
            if (btn) {
                btn.classList.add('duel-key-wrong');
                this.schedule(() => btn.classList.remove('duel-key-wrong'), 480);
            }
            this.onExerciseMistake(side, `😊 Chưa phải số ${chosenNum}, đếm kĩ lại nhé!`);
        }
    },

    tapTenFrameMake(side, idx) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.modeKey !== 'ten_frame_make') return;
        const cell = ex.cells[idx];
        if (!cell) return;
        if (cell.locked) {
            SoundFX.playCountChime(idx + 1);
            return;
        }
        cell.filled = !cell.filled;
        const total = ex.cells.filter(c => c.filled).length;
        SoundFX.playCountChime(Math.max(1, total));
        this.renderTenFrameMakeUI(side);
    },

    resetTenFrameMake(side) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.modeKey !== 'ten_frame_make') return;
        ex.cells.forEach(c => { if (!c.locked) c.filled = false; });
        SoundFX.playCountChime(2);
        this.renderTenFrameMakeUI(side);
    },

    submitTenFrameMake(side) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.modeKey !== 'ten_frame_make') return;
        const total = ex.cells.filter(c => c.filled).length;
        if (total === ex.targetNum) {
            this.onExerciseSolved(side, `🌟 Chuẩn đủ ${ex.targetNum} ${ex.story.itemName}!`);
        } else {
            const hint = total < ex.targetNum
                ? `Đang có ${total}, còn thiếu để đủ ${ex.targetNum}!`
                : `Đang có ${total}, dư hơn ${ex.targetNum} rồi!`;
            this.onExerciseMistake(side, `😊 ${hint}`);
        }
    },

    changePotFlowers(side, delta) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'flower_pot') return;
        const next = Math.max(0, Math.min(10, ex.flowerCount + delta));
        if (next === ex.flowerCount) return;
        ex.flowerCount = next;
        SoundFX.playCountChime(Math.max(1, next));
        this.renderFlowerPotUI(side);
    },

    selectLeafBrush(side, color) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'color_leaves') return;
        ex.activeBrush = color;
        ex.actionBarHTML = this.buildLeavesActionHTML(side, ex.twoColors, ex.needYellow, ex.needGreen, color);
        this.renderActionBarForSide(side);
        SoundFX.playCountChime(color === 'yellow' ? 4 : 6);
    },

    clearLeaves(side) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'color_leaves') return;
        ex.leaves = ex.leaves.map(() => 'none');
        SoundFX.playCountChime(2);
        this.renderColorLeavesUI(side);
    },

    tapLeaf(side, idx) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'color_leaves') return;
        const brush = ex.twoColors ? ex.activeBrush : 'yellow';
        ex.leaves[idx] = ex.leaves[idx] === brush ? 'none' : brush;
        const painted = ex.leaves.filter(c => c !== 'none').length;
        SoundFX.playCountChime(Math.max(1, painted));
        this.renderColorLeavesUI(side);
    },

    toggleSubset(side, idx) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'select_subset') return;
        ex.selected[idx] = !ex.selected[idx];
        const cnt = ex.selected.filter(Boolean).length;
        SoundFX.playCountChime(Math.max(1, cnt));
        this.renderSelectSubsetUI(side);
    },

    resetSubset(side) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'select_subset') return;
        ex.selected = ex.selected.map(() => false);
        SoundFX.playCountChime(2);
        this.renderSelectSubsetUI(side);
    },

    submitMakeQuantity(side) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.modeKey !== 'make_quantity') return;

        if (ex.subMode === 'flower_pot') {
            if (ex.flowerCount === ex.targetNum) {
                this.onExerciseSolved(side, `🌸 Tuyệt! Đúng ${ex.targetNum} bông hoa!`);
            } else {
                this.onExerciseMistake(side, `🌸 Đang có ${ex.flowerCount} hoa, chậu cần ${ex.targetNum} hoa!`);
            }
            return;
        }
        if (ex.subMode === 'color_leaves') {
            const yCnt = ex.leaves.filter(c => c === 'yellow').length;
            const gCnt = ex.leaves.filter(c => c === 'green').length;
            if (!ex.twoColors) {
                if (yCnt === ex.targetNum) this.onExerciseSolved(side, `🍃 Đúng ${ex.targetNum} lá vàng rồi!`);
                else this.onExerciseMistake(side, `🍃 Đang có ${yCnt} lá vàng, cần đúng ${ex.targetNum}!`);
            } else {
                if (yCnt === ex.needYellow && gCnt === ex.needGreen) {
                    this.onExerciseSolved(side, `🍃 Chuẩn ${ex.needYellow} vàng + ${ex.needGreen} xanh!`);
                } else {
                    this.onExerciseMistake(side, `🎨 Cần ${ex.needYellow} lá vàng & ${ex.needGreen} lá xanh!`);
                }
            }
            return;
        }
        if (ex.subMode === 'select_subset') {
            const cnt = ex.selected.filter(Boolean).length;
            if (cnt === ex.targetNum) {
                this.onExerciseSolved(side, `🎯 Chuẩn ${ex.targetNum} ${ex.poolTheme.unit}!`);
            } else {
                this.onExerciseMistake(side, `🎯 Mới chọn ${cnt}, cần đúng ${ex.targetNum} ${ex.poolTheme.unit}!`);
            }
        }
    },

    pickCompare(side, idx) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.modeKey !== 'compare_more_less' || ex.revealed) return;
        const g = ex.groups[idx];
        if (!g || g.disabled) return;
        if (g.isCorrect) {
            ex.revealed = true;
            this.renderCompareUI(side);
            this.onExerciseSolved(side, `🌟 Chính xác! Nhóm có ${ex.targetNum} ${ex.itemLabel}!`);
        } else {
            g.disabled = true;
            this.renderCompareUI(side);
            this.onExerciseMistake(side, `😊 Nhóm đó có ${g.count} ${ex.itemLabel}, thử hàng khác nhé!`);
        }
    },

    tapStoryCard(side, idx) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'story_events') return;
        const card = ex.cards[idx];
        if (!card || card.pickedOrder > 0) return;

        if (card.order === ex.nextOrderNeeded) {
            card.pickedOrder = ex.nextOrderNeeded;
            SoundFX.playCountChime(ex.nextOrderNeeded * 2);
            ex.nextOrderNeeded++;
            this.renderStoryEventsUI(side);
            if (ex.nextOrderNeeded > 3) {
                this.onExerciseSolved(side, `🌟 Đúng thứ tự 1 ➔ 2 ➔ 3!`);
            } else {
                this.setPaneFeedback(side, `👍 Tiếp theo chọn bước ${ex.nextOrderNeeded} nhé!`);
            }
        } else {
            this.onExerciseMistake(side, `🤔 Chưa phải bước ${ex.nextOrderNeeded}, nhìn kĩ lại nhé!`);
        }
    },

    tapHillCar(side, idx) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'hill_cars') return;
        const car = ex.cars[idx];
        if (!car || car.parked) return;
        const expected = ex.seqNums[ex.parkedIndex];
        if (car.num === expected) {
            car.parked = true;
            ex.parkedIndex++;
            SoundFX.playCountChime(ex.parkedIndex * 2);
            this.renderHillCarsUI(side);
            if (ex.parkedIndex >= ex.seqNums.length) {
                this.onExerciseSolved(side, `🚗 Đoàn xe ${ex.seqNums.join(' ➔ ')} lên đồi!`);
            } else {
                this.setPaneFeedback(side, `🚗 Xe ${car.num} chạy! Chọn xe tiếp theo nhé!`);
            }
        } else {
            this.onExerciseMistake(side, `😊 Chọn xe nhỏ nhất còn lại (số ${expected}) trước nhé!`);
        }
    },

    pickGardenSlot(side, slotKey) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || (ex.subMode !== 'garden_4dir' && ex.subMode !== 'garden_between')) return;
        const slot = ex.slots[slotKey];
        if (!slot || slot.disabled) return;
        if (slot.isCorrect) {
            this.onExerciseSolved(side, `🧭 Đúng chuẩn vị trí số ${ex.targetNum}!`);
        } else {
            slot.disabled = true;
            if (ex.subMode === 'garden_4dir') this.renderGarden4DirUI(side);
            else this.renderGardenBetweenUI(side);
            this.onExerciseMistake(side, `🧭 Chỗ đó chưa đúng vị trí cần tìm nhé!`);
        }
    },

    tapBridgeSpot(side, spotId, leftCss, topCss) {
        if (!this.canSideInteract(side)) return;
        const ex = this.panes[side].ex;
        if (!ex || ex.subMode !== 'bridge_map') return;

        if (ex.stepPhase === 1) {
            if (spotId === ex.step1Key) {
                ex.carPos = { left: leftCss, top: topCss };
                ex.stepPhase = 2;
                SoundFX.playStrokeComplete();
                this.renderBridgeMapUI(side);
                this.setPaneFeedback(side, `🚗 Bước 2/2: Chạm CÂY CẦU SỐ ${ex.targetNum}!`);
            } else {
                this.onExerciseMistake(side, `🗺️ Bước 1 đưa xe tới ${ex.step1Label} trước nhé!`);
            }
        } else {
            if (spotId === `bridge_${ex.targetNum}`) {
                ex.carPos = { left: leftCss, top: topCss };
                const carEl = document.getElementById(`duelMapCar_${side}`);
                if (carEl) {
                    carEl.style.left = leftCss;
                    carEl.style.top = topCss;
                }
                this.onExerciseSolved(side, `🌉 Đã qua cây cầu số ${ex.targetNum}!`);
            } else if (spotId.startsWith('bridge_')) {
                const wrong = spotId.replace('bridge_', '');
                this.onExerciseMistake(side, `🌉 Đó là cầu ${wrong}, tìm CẦU SỐ ${ex.targetNum} nhé!`);
            }
        }
    },

    /* ---------------------------------------------------------------------
     * KẾT QUẢ GIẢI BÀI -> TẬP VIẾT (NẾU BẬT) -> TUNG CHƯỞNG ĐẨY NĂNG LƯỢNG
     * --------------------------------------------------------------------- */
    onExerciseMistake(side, hintText) {
        const pane = this.panes[side];
        pane.mistakesThisQ++;
        this.stats[side].wrong++;
        this.stats[side].streak = 0;
        this.updateScoreBadgesUI();

        SoundFX.playCuteOops();
        this.setPaneFeedback(side, hintText, 'error');

        const paneEl = document.getElementById(`duelPane_${side}`);
        if (paneEl) {
            paneEl.classList.remove('duel-pane-shake');
            void paneEl.offsetWidth;
            paneEl.classList.add('duel-pane-shake');
            this.schedule(() => paneEl.classList.remove('duel-pane-shake'), 420);
        }

        // Ở chế độ Luân phiên: trả lời sai sẽ bị xịt phép và nhường lượt sang đối thủ!
        if (this.settings.battleFormat === 'turn') {
            pane.locked = true;
            this.showActorBubble(side, 'Ối! Phép xịt, đổi lượt! 😮', 1200);
            this.schedule(() => {
                if (this.phase === 'playing') {
                    this.switchTurnTo(side === 'left' ? 'right' : 'left');
                }
            }, 950);
        }
    },

    onExerciseSolved(side, successText, meta = {}) {
        const pane = this.panes[side];
        if (!pane || pane.locked || this.phase !== 'playing') return;

        const modeKey = (pane.task && pane.task.modeKey) || 'classic';
        const traceNum = (meta && meta.answerNum !== undefined)
            ? meta.answerNum
            : (pane.ex && pane.ex.answerNum !== undefined ? pane.ex.answerNum : (pane.task ? pane.task.num : 1));
        const canTrace = typeof ExerciseRegistry !== 'undefined'
            ? ExerciseRegistry.shouldTraceForResult(modeKey, traceNum, Boolean(this.settings.tracingEnabled))
            : Boolean(this.settings.tracingEnabled);

        if (canTrace) {
            // Chuyển riêng nửa màn hình này sang Bảng Tập Viết Số!
            pane.step = 'trace';
            SoundFX.playStrokeComplete();
            this.setPaneFeedback(side, `✍️ Giải đúng rồi! Tô nhanh số ${traceNum} để tung phép!`, 'success');
            this.showPaneStepView(side, 'trace');
            const isAI = side === 'right' && this.settings.opponentMode === 'ai';
            if (this.tracers[side]) {
                this.tracers[side].open(Number(traceNum), isAI);
            }
            return;
        }

        this.completeSpellAndPush(side, successText);
    },

    onTracingComplete(side, num) {
        if (!this.active || this.phase !== 'playing') return;
        this.completeSpellAndPush(side, `✍️ Viết xong số ${num}! Tung chưởng!`);
    },

    completeSpellAndPush(side, bannerMsg) {
        if (this.phase !== 'playing') return;
        const pane = this.panes[side];
        if (pane.locked) return;
        pane.locked = true;

        // Tính sức mạnh đẩy năng lượng (+1 chuẩn; ở Luân phiên trả lời nhanh không sai = Siêu Phép +2!)
        let pushPower = 1;
        let isPowerCast = false;
        if (this.settings.battleFormat === 'turn') {
            const elapsed = performance.now() - this.turnStartedAt;
            const bonusWindow = this.settings.tracingEnabled ? (this.turnPowerWindowMs + 4500) : this.turnPowerWindowMs;
            if (pane.mistakesThisQ === 0 && elapsed <= bonusWindow) {
                pushPower = 2;
                isPowerCast = true;
            }
        } else if (this.stats[side].streak >= 2 && (this.stats[side].streak + 1) % 3 === 0) {
            // Chuỗi 3 câu đúng liên tiếp ở Song song / Chung câu -> hiệu ứng Siêu Phép lấp lánh (+1 nhưng báo Combo siêu ngầu, hoặc giữ cân bằng +1/+2)
            // Để trận kéo co kịch tính mà vẫn công bằng: giữ pushPower = 1 chuẩn, riêng chuỗi 3 tặng hiệu ứng rực rỡ!
            isPowerCast = true;
        }

        // Cập nhật thống kê
        const st = this.stats[side];
        st.correct++;
        st.streak++;
        if (st.streak > st.bestStreak) st.bestStreak = st.streak;
        if (isPowerCast) st.powerCasts++;

        // Đẩy cột năng lượng!
        this.energySteps += (side === 'left' ? pushPower : -pushPower);
        const maxSteps = this.settings.winSteps;
        this.energySteps = Math.max(-maxSteps, Math.min(maxSteps, this.energySteps));

        // Âm thanh & hiệu ứng chưởng phép theo đúng nhân vật của từng bên
        const sideInfo = this.getSideTeamInfo(side);
        const hasWitchPrimary = sideInfo.primary.key === 'witch';
        if (hasWitchPrimary) {
            SoundFX.playDuelWitchCast(isPowerCast);
        } else {
            SoundFX.playDuelHeroCast(isPowerCast);
        }
        if (isPowerCast) {
            if (sideInfo.keys.includes('cat') && typeof SoundFX.playCatMeow === 'function') {
                SoundFX.playCatMeow(0.08, 1.15);
            } else if (sideInfo.keys.includes('dog') && typeof SoundFX.playDogBark === 'function') {
                SoundFX.playDogBark(0.08, 1.1);
            }
        }
        const castQuote = isPowerCast
            ? `⚡ Siêu Phép +${pushPower}! ${sideInfo.icon}`
            : sideInfo.castQuotes[st.correct % sideInfo.castQuotes.length];
        this.showActorBubble(side, castQuote, 1400);

        this.spawnSpellProjectile(side, isPowerCast);
        this.updateEnergyGaugeUI(true);
        this.updateScoreBadgesUI();
        this.setPaneFeedback(
            side,
            isPowerCast && pushPower > 1
                ? `⚡ SIÊU PHÉP +${pushPower}! ${bannerMsg}`
                : `${bannerMsg} ⚡ Đẩy +${pushPower}!`,
            'success'
        );

        // Kiểm tra điều kiện Chiến Thắng!
        if (this.energySteps >= maxSteps) {
            this.finishMatch('left');
            return;
        }
        if (this.energySteps <= -maxSteps) {
            this.finishMatch('right');
            return;
        }

        // Chuyển sang câu/lượt tiếp theo tùy theo Kiểu Thi Đấu
        const format = this.settings.battleFormat;
        if (format === 'shared') {
            // Khóa cả 2 bên trong ~1 giây để báo ai nhanh tay hơn, rồi đồng loạt sang câu mới!
            const otherSide = side === 'left' ? 'right' : 'left';
            this.panes[otherSide].locked = true;
            this.ai.active = false;
            if (this.tracers.left) this.tracers.left.close();
            if (this.tracers.right) this.tracers.right.close();
            this.setPaneFeedback(otherSide, `${sideInfo.icon} ${sideInfo.shortName} giải trước rồi!`, 'encourage');
            const snapRound = this.roundId;
            this.schedule(() => {
                if (this.phase === 'playing' && this.roundId === snapRound) {
                    this.startNewSharedRound();
                }
            }, 1050);
        } else if (format === 'turn') {
            this.ai.active = false;
            this.schedule(() => {
                if (this.phase === 'playing') {
                    this.switchTurnTo(side === 'left' ? 'right' : 'left');
                }
            }, 950);
        } else {
            // Song song độc lập: chỉ nạp câu mới cho bên vừa giải xong!
            this.schedule(() => {
                if (this.phase === 'playing') {
                    this.loadNextQuestionForSide(side);
                }
            }, 680);
        }
    },

    /* ---------------------------------------------------------------------
     * BỘ NÃO MÁY AI BÊN PHẢI (HIỂN THỊ TIẾN ĐỘ TỤ PHÉP & VẼ SỐ THEO NHÂN VẬT)
     * --------------------------------------------------------------------- */
    scheduleAIForCurrentQuestion() {
        if (!this.active || this.phase !== 'playing' || this.settings.opponentMode !== 'ai') return;
        const speedCfg = DUEL_AI_SPEEDS[this.settings.aiSpeed] || DUEL_AI_SPEEDS.medium;
        const isTurn = this.settings.battleFormat === 'turn';
        const complexity = (this.panes.right && this.panes.right.ex && this.panes.right.ex.aiComplexity)
            ? Number(this.panes.right.ex.aiComplexity)
            : 2;
        const complexScale = 0.85 + Math.min(3, Math.max(1, complexity)) * 0.1;
        const minMs = (isTurn ? speedCfg.turnMinMs : speedCfg.solveMinMs) * complexScale;
        const maxMs = (isTurn ? speedCfg.turnMaxMs : speedCfg.solveMaxMs) * complexScale;
        const dur = minMs + Math.random() * (maxMs - minMs);

        const willMistake = Math.random() < speedCfg.mistakeChance;
        this.ai = {
            active: true,
            stage: 'solving',
            startedAt: performance.now(),
            durationMs: dur,
            willMistake,
            mistakeTriggeredAt: willMistake ? (0.55 + Math.random() * 0.25) : 2,
            didMistakeThisQ: false,
            forRoundId: this.roundId
        };
        const aiInfo = this.getSideTeamInfo('right');
        this.updateAIHudUI(0, `${aiInfo.icon} ${aiInfo.shortName} đang suy nghĩ...`);
    },

    updateAIHudUI(progressRatio, label) {
        const fill = document.getElementById('duelAIProgressFill');
        const txt = document.getElementById('duelAIStatusText');
        if (fill) fill.style.width = `${Math.round(Math.max(0, Math.min(1, progressRatio)) * 100)}%`;
        if (txt && label) txt.textContent = label;
    },

    tickAI(timestamp) {
        if (!this.ai.active || this.phase !== 'playing' || this.settings.opponentMode !== 'ai') return;
        if (this.panes.right.locked) return;
        if (this.settings.battleFormat === 'shared' && this.ai.forRoundId !== this.roundId) return;

        const elapsed = timestamp - this.ai.startedAt;
        const ratio = Math.min(1, Math.max(0, elapsed / Math.max(1, this.ai.durationMs)));
        const aiInfo = this.getSideTeamInfo('right');

        if (this.ai.stage === 'solving') {
            // Kiểm tra xem Máy AI có "nhầm nhẹ" dễ thương không
            if (this.ai.willMistake && !this.ai.didMistakeThisQ && ratio >= this.ai.mistakeTriggeredAt) {
                this.ai.didMistakeThisQ = true;
                const oopsQuote = aiInfo.oopsQuotes[Math.floor(Math.random() * aiInfo.oopsQuotes.length)];
                this.showActorBubble('right', oopsQuote, 1300);
                this.stats.right.wrong++;
                this.stats.right.streak = 0;
                this.updateScoreBadgesUI();
                SoundFX.playCuteOops();
                this.setPaneFeedback('right', `${aiInfo.icon} ${aiInfo.shortName} ${this.settings.subject === 'vn' ? 'đánh vần nhầm' : 'đếm nhầm'} rồi! Hihi!`, 'error');

                if (this.settings.battleFormat === 'turn') {
                    this.ai.active = false;
                    this.panes.right.locked = true;
                    this.updateAIHudUI(0, `😮 ${aiInfo.shortName} làm xịt phép! Đến lượt bạn!`);
                    this.schedule(() => {
                        if (this.phase === 'playing') this.switchTurnTo('left');
                    }, 1050);
                    return;
                }

                // Ở Song song / Chung câu: AI chững lại 1.5s rồi tụ phép lại
                this.ai.stage = 'stumble';
                this.ai.startedAt = timestamp;
                this.ai.durationMs = 1500;
                this.updateAIHudUI(ratio, `😮 ${aiInfo.shortName} ${this.settings.subject === 'vn' ? 'đọc nhầm' : 'đếm nhầm'}, đang sửa lại...`);
                return;
            }

            this.updateAIHudUI(
                ratio,
                ratio < 0.5
                    ? `${aiInfo.icon} ${aiInfo.shortName} ${this.settings.subject === 'vn' ? 'đang đánh vần...' : 'đang đếm hình...'}`
                    : `${aiInfo.icon} ${aiInfo.shortName} sắp tung phép!`
            );

            if (ratio >= 1) {
                const rightPane = this.panes.right;
                const modeKey = rightPane.task ? rightPane.task.modeKey : 'classic';
                const targetNum = (rightPane.ex && rightPane.ex.answerNum !== undefined)
                    ? rightPane.ex.answerNum
                    : (rightPane.task ? rightPane.task.num : 1);
                if (rightPane.registryCtrl && typeof rightPane.registryCtrl.revealSolvedState === 'function') {
                    try { rightPane.registryCtrl.revealSolvedState(); } catch (_) {}
                } else if (rightPane.ex && rightPane.ex.usesNumberKeypad) {
                    this.revealMysteryBox('right', targetNum);
                }
                const aiShouldTrace = typeof ExerciseRegistry !== 'undefined'
                    ? ExerciseRegistry.shouldTraceForResult(modeKey, targetNum, Boolean(this.settings.tracingEnabled))
                    : Boolean(this.settings.tracingEnabled);
                if (aiShouldTrace) {
                    // AI chuyển sang pha tự vẽ bùa số trên Canvas bên phải!
                    rightPane.step = 'trace';
                    this.showPaneStepView('right', 'trace');
                    if (this.tracers.right) this.tracers.right.open(Number(targetNum), true);
                    const speedCfg = DUEL_AI_SPEEDS[this.settings.aiSpeed] || DUEL_AI_SPEEDS.medium;
                    this.ai.stage = 'tracing';
                    this.ai.startedAt = timestamp;
                    this.ai.durationMs = speedCfg.traceMs;
                    this.setPaneFeedback('right', `✍️ ${aiInfo.shortName} đang vẽ bùa số ${targetNum}...`, 'encourage');
                    this.updateAIHudUI(0, `✍️ ${aiInfo.shortName} đang viết số ${targetNum}...`);
                } else {
                    this.ai.active = false;
                    this.updateAIHudUI(1, `⚡ ${aiInfo.shortName} đã tung phép!`);
                    this.completeSpellAndPush('right', `${aiInfo.icon} ${aiInfo.shortName} đã giải xong!`);
                }
            }
        } else if (this.ai.stage === 'stumble') {
            if (ratio >= 1) {
                const speedCfg = DUEL_AI_SPEEDS[this.settings.aiSpeed] || DUEL_AI_SPEEDS.medium;
                this.ai.stage = 'solving';
                this.ai.startedAt = timestamp;
                this.ai.durationMs = speedCfg.solveMinMs * 0.72;
                this.setPaneFeedback('right', `${aiInfo.icon} ${aiInfo.shortName} đang đếm lại thật kĩ...`);
            }
        } else if (this.ai.stage === 'tracing') {
            if (this.tracers.right) {
                this.tracers.right.setAIProgressRatio(ratio);
            }
            const tracedNum = (this.tracers.right && this.tracers.right.targetNumber !== undefined)
                ? this.tracers.right.targetNumber
                : (this.panes.right.task ? this.panes.right.task.num : 1);
            this.updateAIHudUI(ratio, `✍️ ${aiInfo.shortName} đang vẽ số ${tracedNum}...`);
            if (ratio >= 1) {
                this.ai.active = false;
                this.completeSpellAndPush('right', `${aiInfo.icon} ${aiInfo.shortName} vẽ xong bùa số ${tracedNum}!`);
            }
        }
    },

    /* ---------------------------------------------------------------------
     * VÒNG LẶP HOẠT ẢNH (CANVAS TẬP VIẾT 2 BÊN + THANH AI + THANH THƯỞNG LƯỢT)
     * --------------------------------------------------------------------- */
    animationLoop(timestamp) {
        if (!this.active) {
            this.rafId = null;
            return;
        }
        const dt = this.lastFrameTs ? Math.max(0, Math.min(0.05, (timestamp - this.lastFrameTs) / 1000)) : 0.016;
        this.lastFrameTs = timestamp;

        if (this.tracers.left && this.tracers.left.active) {
            this.tracers.left.render(timestamp, dt);
        }
        if (this.tracers.right && this.tracers.right.active) {
            this.tracers.right.render(timestamp, dt);
        }

        if (this.phase === 'playing') {
            this.tickAI(timestamp);

            // Thanh thưởng Siêu Phép (+2) cho chế độ Luân phiên
            if (this.settings.battleFormat === 'turn') {
                const side = this.activeTurn;
                const bonusWindow = this.settings.tracingEnabled ? (this.turnPowerWindowMs + 4500) : this.turnPowerWindowMs;
                const remainRatio = Math.max(0, 1 - (timestamp - this.turnStartedAt) / bonusWindow);
                const fillEl = document.getElementById(`duelTurnBonusFill_${side}`);
                if (fillEl) {
                    fillEl.style.width = `${Math.round(remainRatio * 100)}%`;
                }
            }
        }

        this.rafId = requestAnimationFrame((ts) => this.animationLoop(ts));
    },

    /* ---------------------------------------------------------------------
     * KẾT THÚC TRẬN ĐẤU & MÀN HÌNH CHIẾN THẮNG ĐỐI KHÁNG
     * --------------------------------------------------------------------- */
    finishMatch(winnerSide) {
        this.phase = 'ended';
        this.ai.active = false;
        this.panes.left.locked = true;
        this.panes.right.locked = true;
        this.clearTimers();

        if (this.tracers.left) this.tracers.left.close();
        if (this.tracers.right) this.tracers.right.close();

        const loserSide = winnerSide === 'left' ? 'right' : 'left';
        const leftInfo = this.getSideTeamInfo('left');
        const rightInfo = this.getSideTeamInfo('right');
        const winnerInfo = winnerSide === 'left' ? leftInfo : rightInfo;
        const loserInfo = winnerSide === 'left' ? rightInfo : leftInfo;

        if (loserInfo.keys.includes('witch')) {
            SoundFX.playWitchDefeated();
        } else {
            SoundFX.playCastleVictory();
        }
        if (winnerInfo.keys.includes('cat') && typeof SoundFX.playCatDoubleMeow === 'function') {
            setTimeout(() => SoundFX.playCatDoubleMeow(), 260);
        } else if (winnerInfo.keys.includes('dog') && typeof SoundFX.playDogDoubleBark === 'function') {
            setTimeout(() => SoundFX.playDogDoubleBark(), 260);
        }

        this.showActorBubble(winnerSide, winnerInfo.winBubble, 3000);
        this.showActorBubble(loserSide, 'Cố lên! Keo sau đấu lại nhé! 💪', 3000);

        if (typeof startConfettiCelebration === 'function') {
            startConfettiCelebration();
        }

        const winSpeech = `Hoan hô! ${winnerInfo.speechName} đã chiến thắng ${loserInfo.speechName} trong trận đấu phép rồi! Tuyệt vời quá!`;
        speakVietnamese(winSpeech);

        this.schedule(() => {
            const modal = document.getElementById('duelVictoryModal');
            const badge = document.getElementById('duelWinBadge');
            const title = document.getElementById('duelWinTitle');
            const sub = document.getElementById('duelWinSubtitle');
            const art = document.getElementById('duelWinArt');
            const leftStat = document.getElementById('duelWinStatLeft');
            const rightStat = document.getElementById('duelWinStatRight');

            if (badge) badge.textContent = `🏆 ${winnerInfo.emoji} ${winnerInfo.icon}`;
            if (title) {
                title.textContent = `${winnerInfo.displayName} Thắng!`;
                title.style.color = winnerInfo.accentColor;
            }
            if (sub) {
                const fmtTitle = (DUEL_BATTLE_FORMATS[this.settings.battleFormat] || DUEL_BATTLE_FORMATS.parallel).title;
                sub.textContent = `Chúc mừng ${winnerInfo.displayName} đã đẩy hết cột năng lượng vượt qua ${loserInfo.displayName} trong trận "${fmtTitle}"! 🎉`;
            }
            if (art) {
                art.innerHTML = buildDuelTeamActorHTML(winnerInfo.keys, winnerSide, 'win');
            }
            if (leftStat) {
                leftStat.style.borderColor = leftInfo.borderColor;
                leftStat.style.background = leftInfo.softBg;
                leftStat.innerHTML = `
                    <div class="font-bold text-xs" style="color:${leftInfo.accentColor}">${this.getSideArenaLabel('left', this.settings, false)}</div>
                    <div class="font-num text-xl" style="color:${leftInfo.accentColor}">${this.stats.left.correct} câu đúng</div>
                    <div class="text-[11px] font-semibold text-[#7A3E54]">Chuỗi cao nhất: 🔥 ${this.stats.left.bestStreak}</div>
                `;
            }
            if (rightStat) {
                rightStat.style.borderColor = rightInfo.borderColor;
                rightStat.style.background = rightInfo.softBg;
                rightStat.innerHTML = `
                    <div class="font-bold text-xs" style="color:${rightInfo.accentColor}">${this.getSideArenaLabel('right', this.settings, true)}</div>
                    <div class="font-num text-xl" style="color:${rightInfo.accentColor}">${this.stats.right.correct} câu đúng</div>
                    <div class="text-[11px] font-semibold text-[#7A3E54]">Chuỗi cao nhất: 🔥 ${this.stats.right.bestStreak}</div>
                `;
            }
            if (modal) modal.classList.remove('hidden');
        }, 900);
    }
};

// Tự động khởi tạo sau khi DOM sẵn sàng
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => DuelMode.init());
} else {
    DuelMode.init();
}
