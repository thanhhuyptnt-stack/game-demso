/* =========================================================================
 * CHẾ ĐỘ ĐỐI KHÁNG CHIA ĐÔI MÀN HÌNH (DUEL MODE — MÀN HÌNH NGANG)
 * - Trái: Phe Chính Diện (Công Chúa / Hoàng Tử / Cả 2 Công Chúa & Hoàng Tử)
 * - Phải: Phe Phù Thủy (Cô Phù Thủy Kẹo Tím — Người chơi 2 hoặc Máy AI)
 * - Tận dụng đầy đủ 8 dạng bài tập hiện có + Tùy chọn Bật/Tắt Tập viết số
 * - 3 kiểu thi đấu: Song song độc lập | Chung 1 câu hỏi | Luân phiên từng lượt
 * - Cơ chế phân thắng bại: Đấu phép thuật — Kéo co cột năng lượng
 * ========================================================================= */

const DUEL_HERO_LINEUPS = {
    princess: {
        key: 'princess',
        name: 'Công Chúa',
        shortName: 'Công Chúa',
        emoji: '👸',
        themeClass: 'duel-hero-pink',
        beamGrad: 'linear-gradient(90deg, #ff3b6b 0%, #ff7597 58%, #ffd166 100%)',
        beamGlow: 'rgba(255, 92, 138, 0.72)',
        projectiles: ['💖', '🌟', '✨'],
        winTitle: 'Công Chúa Chiến Thắng!',
        winSpeech: 'Hoan hô! Công Chúa đã đẩy lùi bùa phép của Cô Phù Thủy rồi! Giỏi quá!',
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
        themeClass: 'duel-hero-blue',
        beamGrad: 'linear-gradient(90deg, #1d4ed8 0%, #38bdf8 58%, #ffd166 100%)',
        beamGlow: 'rgba(59, 130, 246, 0.72)',
        projectiles: ['💙', '⚡', '🌟'],
        winTitle: 'Hoàng Tử Chiến Thắng!',
        winSpeech: 'Hoan hô! Hoàng Tử đã chiến thắng phép thuật của Cô Phù Thủy rồi! Xuất sắc!',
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
    both: {
        key: 'both',
        name: 'Công Chúa & Hoàng Tử',
        shortName: 'Công Chúa & Hoàng Tử',
        emoji: '👸🤴',
        themeClass: 'duel-hero-royal',
        beamGrad: 'linear-gradient(90deg, #ff3b6b 0%, #ffd166 48%, #38bdf8 100%)',
        beamGlow: 'rgba(255, 183, 3, 0.78)',
        projectiles: ['💖', '🌟', '💙', '👑'],
        winTitle: 'Công Chúa & Hoàng Tử Thắng!',
        winSpeech: 'Hoan hô! Công Chúa và Hoàng Tử hợp lực chiến thắng Cô Phù Thủy rồi! Siêu tuyệt vời!',
        tracingColors: {
            upcomingOuter: '#FFE3EC',
            upcomingInner: '#FFFDF9',
            upcomingDash: '#F59E0B',
            activeOuter: '#FDE68A',
            activeInner: '#FFFFFF',
            activeDash: '#FF5C8A',
            strokeMain: '#EC4899',
            strokeCore: '#FFFBEB',
            strokeCoreActive: '#FEF3C7',
            strokeGlow: '#F59E0B',
            particles: ['#FFD166', '#FF5C8A', '#3B82F6', '#34D399', '#F59E0B'],
            confetti: ['#FF5C8A', '#3B82F6', '#FFD166', '#34D399', '#C084FC']
        }
    }
};

const DUEL_WITCH_TRACING_COLORS = {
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
};

const DUEL_AI_SPEEDS = {
    easy: {
        key: 'easy',
        label: '🌱 Dễ',
        desc: 'Phù Thủy giải chậm rãi, đôi lúc nhầm nhẹ cho bé dễ thắng',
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
        desc: 'Phù Thủy giải vừa nhịp, trận kéo co cân tài cân sức',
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
        desc: 'Phù Thủy siêu nhanh và chính xác — thử thách gay cấn!',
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

const DUEL_HERO_CAST_QUOTES = [
    'Tia sao phép thuật! ✨',
    'Chưởng cầu vồng! 🌈',
    'Đẩy lùi Phù Thủy nào! 🌟',
    'Hợp lực siêu mạnh! 💖'
];

const DUEL_WITCH_CAST_QUOTES = [
    'Úm ba la kẹo tím! 🔮',
    'Phép thuật xoáy lốc! ✨',
    'Hihi! Xem chiêu này nhé~ 💜',
    'Kéo năng lượng về đây! 🍬'
];

const DUEL_WITCH_OOPS_QUOTES = [
    'Ối! Nhầm phép rồi~ 😮',
    'Ủa? Để cô đếm lại nào~ 🔮',
    'Hihi! Xịt phép mất tiêu~ ✨'
];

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
 * NHÂN VẬT SVG RIÊNG CHO SÂN ĐẤU ĐỐI KHÁNG (ID ĐỘC LẬP, KHÔNG XUNG ĐỘT)
 * ========================================================================= */
function buildDuelPrincessSVG() {
    return `
        <svg viewBox="0 0 138 144" class="duel-char-svg">
            <defs>
                <linearGradient id="duelPrDress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FF9EB5"/>
                    <stop offset="55%" stop-color="#FF5C8A"/>
                    <stop offset="100%" stop-color="#E11D48"/>
                </linearGradient>
                <linearGradient id="duelPrCrown" x1="0" y1="0" x2="0" y2="1">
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
                    fill="url(#duelPrDress)" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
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
                        fill="url(#duelPrCrown)" stroke="#D97706" stroke-width="1.6" stroke-linejoin="round"/>
                    <circle cx="0" cy="-4.5" r="2.7" fill="#FF3B6B"/>
                    <circle cx="-8.5" cy="-1.5" r="1.8" fill="#38BDF8"/>
                    <circle cx="8.5" cy="-1.5" r="1.8" fill="#38BDF8"/>
                </g>
            </g>
        </svg>
    `;
}

function buildDuelPrinceSVG() {
    return `
        <svg viewBox="0 0 138 144" class="duel-char-svg">
            <defs>
                <linearGradient id="duelPcTunic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#60A5FA"/>
                    <stop offset="55%" stop-color="#2563EB"/>
                    <stop offset="100%" stop-color="#1D4ED8"/>
                </linearGradient>
                <linearGradient id="duelPcCrown" x1="0" y1="0" x2="0" y2="1">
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
                    fill="url(#duelPcTunic)" stroke="#FFFFFF" stroke-width="1.8"/>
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
                        fill="url(#duelPcCrown)" stroke="#D97706" stroke-width="1.6" stroke-linejoin="round"/>
                    <circle cx="0" cy="-4.5" r="2.7" fill="#2563EB"/>
                    <circle cx="-8.5" cy="-1.5" r="1.8" fill="#FF5C77"/>
                    <circle cx="8.5" cy="-1.5" r="1.8" fill="#FF5C77"/>
                </g>
            </g>
        </svg>
    `;
}

function buildDuelWitchSVG() {
    // Tái sử dụng thiết kế Cô Phù Thủy Kẹo Tím nhưng đổi tên ID gradient riêng để luôn hiển thị sắc nét
    if (typeof buildSceneWitchSVG === 'function') {
        return buildSceneWitchSVG()
            .replace(/witchDressGrad/g, 'duelWitchDressGrad')
            .replace(/witchHatGrad/g, 'duelWitchHatGrad')
            .replace(/broomWoodGrad/g, 'duelBroomWoodGrad')
            .replace('class="w-full h-auto drop-shadow-md overflow-visible"', 'class="duel-char-svg"');
    }
    return '<div class="text-5xl">🧙‍♀️</div>';
}

function buildDuelHeroActorHTML(lineupKey) {
    if (lineupKey === 'prince') {
        return `<div class="duel-actor-single">${buildDuelPrinceSVG()}</div>`;
    }
    if (lineupKey === 'both') {
        return `
            <div class="duel-actor-duo">
                <div class="duel-duo-member duel-duo-back">${buildDuelPrinceSVG()}</div>
                <div class="duel-duo-member duel-duo-front">${buildDuelPrincessSVG()}</div>
            </div>
        `;
    }
    return `<div class="duel-actor-single">${buildDuelPrincessSVG()}</div>`;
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
        if (this.side === 'right') return DUEL_WITCH_TRACING_COLORS;
        const cfg = DUEL_HERO_LINEUPS[DuelMode.settings.heroLineup] || DUEL_HERO_LINEUPS.princess;
        return cfg.tracingColors;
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
                promptEl.textContent = `🔮 Phù Thủy đang vẽ bùa số ${this.targetNumber}...`;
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
        opponentMode: 'ai',          // 'ai' | 'pvp'
        aiSpeed: 'medium',           // 'easy' | 'medium' | 'hard'
        heroLineup: 'both',          // 'princess' | 'prince' | 'both'
        battleFormat: 'parallel',    // 'parallel' | 'shared' | 'turn'
        tracingEnabled: false,       // true | false
        winSteps: 5,                 // 3 | 5 | 7
        levelKey: '1-5',             // '1-5' | '5-10' | '1-10' | 'custom'
        customNumbers: [1, 2, 3, 4, 5],
        selectedModes: [...CONCRETE_EXERCISE_KEYS]
    },
    pending: null,

    // Trạng thái trận đấu
    energySteps: 0,                  // -winSteps (Phù Thủy thắng) .. 0 .. +winSteps (Chính Diện thắng)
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

    // Trạng thái Máy AI (Phe Phù Thủy)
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

    /* ---------------------------------------------------------------------
     * TIỆN ÍCH HẸN GIỜ & DỌN DẸP AN TOÀN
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

    getLevelNumbers(cfgSource = this.settings) {
        if (cfgSource.levelKey === '1-5') return [1, 2, 3, 4, 5];
        if (cfgSource.levelKey === '5-10') return [5, 6, 7, 8, 9, 10];
        if (cfgSource.levelKey === '1-10') return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        const nums = Array.isArray(cfgSource.customNumbers)
            ? [...new Set(cfgSource.customNumbers.map(Number).filter(n => n >= 1 && n <= 10))].sort((a, b) => a - b)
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
        // Nếu mới vào từ Phiêu lưu lần đầu, đồng bộ phạm vi số & dạng bài đang chọn sẵn cho tiện
        if (!this.active && typeof state !== 'undefined' && !this.pending) {
            this.settings.selectedModes = normalizeSelectedExerciseModes(state.selectedExerciseModes);
            if (state.levelKey === 'custom' && Array.isArray(state.customNumbers) && state.customNumbers.length) {
                this.settings.levelKey = 'custom';
                this.settings.customNumbers = [...state.customNumbers];
            } else if (['1-5', '5-10', '1-10'].includes(state.levelKey)) {
                this.settings.levelKey = state.levelKey;
            }
        }

        this.pending = {
            ...this.settings,
            customNumbers: [...this.settings.customNumbers],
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

    togglePendingMode(modeKey) {
        if (!this.pending) return;
        const cur = new Set(this.pending.selectedModes);
        if (cur.has(modeKey)) {
            if (cur.size <= 1) {
                SoundFX.playCuteOops();
                return;
            }
            cur.delete(modeKey);
        } else {
            cur.add(modeKey);
        }
        this.pending.selectedModes = CONCRETE_EXERCISE_KEYS.filter(k => cur.has(k));
        SoundFX.playCountChime(5);
        this.syncSetupUI();
    },

    selectAllPendingModes() {
        if (!this.pending) return;
        this.pending.selectedModes = [...CONCRETE_EXERCISE_KEYS];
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
        SoundFX.playCountChime(num);
        this.syncSetupUI();
    },

    syncSetupUI() {
        const p = this.pending;
        if (!p) return;

        // 1. Đối thủ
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
            aiDesc.textContent = DUEL_AI_SPEEDS[p.aiSpeed].desc;
        }

        // 2. Đội hình Chính diện
        ['princess', 'prince', 'both'].forEach(k => {
            const btn = document.getElementById(`duelOptHero_${k}`);
            if (btn) btn.classList.toggle('duel-opt-active', p.heroLineup === k);
        });

        // 3. Kiểu thi đấu
        ['parallel', 'shared', 'turn'].forEach(k => {
            const btn = document.getElementById(`duelOptFormat_${k}`);
            if (btn) btn.classList.toggle('duel-opt-active', p.battleFormat === k);
        });
        const fmtDesc = document.getElementById('duelFormatDesc');
        if (fmtDesc && DUEL_BATTLE_FORMATS[p.battleFormat]) {
            fmtDesc.textContent = DUEL_BATTLE_FORMATS[p.battleFormat].desc;
        }

        // 4. Bật/Tắt Tập viết số
        const traceBtn = document.getElementById('duelOptTracingToggle');
        const tracePill = document.getElementById('duelOptTracingPill');
        if (traceBtn) traceBtn.classList.toggle('duel-opt-active-green', p.tracingEnabled);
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

        // 6. Phạm vi số
        ['1-5', '5-10', '1-10', 'custom'].forEach(k => {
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
                    for (let n = 1; n <= 10; n++) {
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

        // 7. Dạng bài tập (1..8)
        const allBtn = document.getElementById('duelOptMode_all');
        const allSelected = p.selectedModes.length === CONCRETE_EXERCISE_KEYS.length;
        if (allBtn) allBtn.classList.toggle('duel-opt-active-green', allSelected);

        const countBadge = document.getElementById('duelModesCountBadge');
        if (countBadge) countBadge.textContent = `${p.selectedModes.length}/${CONCRETE_EXERCISE_KEYS.length} dạng`;

        CONCRETE_EXERCISE_KEYS.forEach(mKey => {
            const btn = document.getElementById(`duelOptMode_${mKey}`);
            if (btn) btn.classList.toggle('duel-opt-active', p.selectedModes.includes(mKey));
        });

        // Nút bắt đầu
        const startLabel = document.getElementById('duelStartBtnText');
        if (startLabel) {
            const heroName = (DUEL_HERO_LINEUPS[p.heroLineup] || DUEL_HERO_LINEUPS.both).shortName;
            const oppText = p.opponentMode === 'ai' ? 'Phù Thủy Máy' : 'Phù Thủy (Cha Mẹ)';
            startLabel.textContent = `⚔️ Bắt đầu: ${heroName} vs ${oppText}!`;
        }
    },

    confirmAndStart() {
        if (this.pending) {
            this.settings = {
                ...this.pending,
                customNumbers: [...this.pending.customNumbers],
                selectedModes: normalizeSelectedExerciseModes(this.pending.selectedModes)
            };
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
        this.updateAIHudUI(0, '🔮 Phù Thủy đang chuẩn bị...');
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

        const heroCfg = DUEL_HERO_LINEUPS[this.settings.heroLineup] || DUEL_HERO_LINEUPS.both;
        this.showActorBubble('left', 'Sẵn sàng đấu phép! ✨', 1800);
        this.showActorBubble('right', 'Hihi! Thử tài xem nào~ 🔮', 1800);

        const introSpeech = this.settings.battleFormat === 'turn'
            ? `Trận đấu phép bắt đầu! Lượt đầu tiên của ${heroCfg.shortName}!`
            : `Trận đấu phép thuật bắt đầu! ${heroCfg.shortName} cố lên!`;
        speakVietnamese(introSpeech);

        if (!this.rafId) {
            this.lastFrameTs = 0;
            this.rafId = requestAnimationFrame((ts) => this.animationLoop(ts));
        }
    },

    renderStaticArenaChrome() {
        const s = this.settings;
        const heroCfg = DUEL_HERO_LINEUPS[s.heroLineup] || DUEL_HERO_LINEUPS.both;

        // Áp chủ đề màu cho nửa trái
        const leftPaneEl = document.getElementById('duelPane_left');
        if (leftPaneEl) {
            leftPaneEl.classList.remove('duel-hero-pink', 'duel-hero-blue', 'duel-hero-royal');
            leftPaneEl.classList.add(heroCfg.themeClass);
        }

        // Nhân vật sân đấu Trái & Phải
        const heroSlot = document.getElementById('duelHeroActorSlot');
        if (heroSlot) heroSlot.innerHTML = buildDuelHeroActorHTML(s.heroLineup);
        const witchSlot = document.getElementById('duelWitchActorSlot');
        if (witchSlot) witchSlot.innerHTML = `<div class="duel-actor-single">${buildDuelWitchSVG()}</div>`;

        // Tên 2 phe trên sân đấu & tiêu đề 2 nửa bài tập
        const heroLabel = document.getElementById('duelHeroNameLabel');
        const witchLabel = document.getElementById('duelWitchNameLabel');
        const leftTitle = document.getElementById('duelPaneTitle_left');
        const rightTitle = document.getElementById('duelPaneTitle_right');
        const oppLabel = s.opponentMode === 'ai'
            ? `Phù Thủy (${DUEL_AI_SPEEDS[s.aiSpeed].label})`
            : 'Phù Thủy (Cha Mẹ)';

        if (heroLabel) heroLabel.textContent = `${heroCfg.emoji} ${heroCfg.shortName}`;
        if (witchLabel) witchLabel.textContent = `🧙‍♀️ ${oppLabel}`;
        if (leftTitle) leftTitle.textContent = `${heroCfg.emoji} ${heroCfg.shortName}`;
        if (rightTitle) rightTitle.textContent = `🧙‍♀️ ${oppLabel}`;

        // Nhãn thông tin chế độ trên thanh Header
        const modePill = document.getElementById('duelHeaderModePill');
        if (modePill) {
            const fmtShort = (DUEL_BATTLE_FORMATS[s.battleFormat] || DUEL_BATTLE_FORMATS.parallel).short;
            const oppShort = s.opponentMode === 'ai' ? `🤖 Máy ${DUEL_AI_SPEEDS[s.aiSpeed].label}` : '👨‍👩‍👧 2 Người';
            const traceShort = s.tracingEnabled ? ' • ✍️ Tập viết' : '';
            modePill.textContent = `${oppShort} • ${fmtShort}${traceShort}`;
        }

        // Áp màu tia phép bên trái
        const leftBeam = document.getElementById('duelBeamLeft');
        if (leftBeam) {
            leftBeam.style.background = heroCfg.beamGrad;
            leftBeam.style.boxShadow = `0 0 18px ${heroCfg.beamGlow}`;
        }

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
        const rightPane = document.getElementById('duelPane_right');
        if (rightPane) {
            rightPane.classList.toggle('duel-pane-ai', s.opponentMode === 'ai');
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
        // 50% là giữa; +maxSteps -> 100% (chạm Phù Thủy, Chính Diện thắng); -maxSteps -> 0% (chạm Chính Diện, Phù Thủy thắng)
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
            if (clamped === 0) {
                statusText.textContent = `⚖️ Cân bằng (Cần đẩy ${maxSteps} bước)`;
            } else if (clamped > 0) {
                const remain = maxSteps - clamped;
                statusText.textContent = remain === 0
                    ? '🌟 Phe Chính Diện áp đảo!'
                    : `🌟 Chính Diện dẫn +${clamped} (còn ${remain} bước!)`;
            } else {
                const lead = Math.abs(clamped);
                const remain = maxSteps - lead;
                statusText.textContent = remain === 0
                    ? '🔮 Phe Phù Thủy áp đảo!'
                    : `🔮 Phù Thủy dẫn +${lead} (còn ${remain} bước!)`;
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

        const heroCfg = DUEL_HERO_LINEUPS[this.settings.heroLineup] || DUEL_HERO_LINEUPS.both;
        const icons = side === 'left' ? heroCfg.projectiles : ['🔮', '✨', '🔮', '⚡'];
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
        const levelNums = this.getLevelNumbers();
        const modes = normalizeSelectedExerciseModes(this.settings.selectedModes);
        const seed = forcedSeed !== null
            ? forcedSeed
            : (Date.now() % 100000) + this.taskCounter * 37 + (side === 'right' ? 911 : 17);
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

        return {
            num,
            modeKey,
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
                turnTag.textContent = side === 'right' && this.settings.opponentMode === 'ai'
                    ? '🤖 Lượt Phù Thủy!'
                    : '✨ LƯỢT CỦA BẠN!';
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

        if (!pane.ex.usesNumberKeypad) {
            sec.classList.add('hidden');
            grid.innerHTML = '';
            return;
        }

        sec.classList.remove('hidden');
        const nums = pane.task.levelNumbers || this.getLevelNumbers();
        const cols = nums.length <= 5 ? nums.length : 5;
        grid.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;

        let html = '';
        nums.forEach(n => {
            html += `
                <button type="button" id="duelKey_${side}_${n}" onclick="DuelMode.handleNumberPick('${side}', ${n})"
                    class="duel-num-key font-num ${side === 'right' ? 'duel-key-witch' : 'duel-key-hero'} ${nums.length > 5 ? 'duel-key-compact' : ''}">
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

    onExerciseSolved(side, successText) {
        const pane = this.panes[side];
        if (!pane || pane.locked || this.phase !== 'playing') return;

        if (this.settings.tracingEnabled) {
            // Chuyển riêng nửa màn hình này sang Bảng Tập Viết Số!
            pane.step = 'trace';
            SoundFX.playStrokeComplete();
            this.setPaneFeedback(side, `✍️ Giải đúng rồi! Tô nhanh số ${pane.task.num} để tung phép!`, 'success');
            this.showPaneStepView(side, 'trace');
            const isAI = side === 'right' && this.settings.opponentMode === 'ai';
            if (this.tracers[side]) {
                this.tracers[side].open(pane.task.num, isAI);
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

        // Âm thanh & hiệu ứng chưởng phép
        if (side === 'left') {
            SoundFX.playDuelHeroCast(isPowerCast);
            const q = isPowerCast
                ? `⚡ Siêu Phép +${pushPower}! 🌟`
                : DUEL_HERO_CAST_QUOTES[st.correct % DUEL_HERO_CAST_QUOTES.length];
            this.showActorBubble('left', q, 1400);
        } else {
            SoundFX.playDuelWitchCast(isPowerCast);
            const q = isPowerCast
                ? `⚡ Siêu Phép Tím +${pushPower}! 🔮`
                : DUEL_WITCH_CAST_QUOTES[st.correct % DUEL_WITCH_CAST_QUOTES.length];
            this.showActorBubble('right', q, 1400);
        }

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
            this.setPaneFeedback(otherSide, side === 'left' ? '⚡ Phe Chính Diện giải trước rồi!' : '🔮 Phù Thủy giải trước rồi!', 'encourage');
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
     * BỘ NÃO MÁY AI PHÙ THỦY (CÓ HIỂN THỊ TIẾN ĐỘ TỤ PHÉP & VẼ SỐ TRỰC QUAN)
     * --------------------------------------------------------------------- */
    scheduleAIForCurrentQuestion() {
        if (!this.active || this.phase !== 'playing' || this.settings.opponentMode !== 'ai') return;
        const speedCfg = DUEL_AI_SPEEDS[this.settings.aiSpeed] || DUEL_AI_SPEEDS.medium;
        const isTurn = this.settings.battleFormat === 'turn';
        const minMs = isTurn ? speedCfg.turnMinMs : speedCfg.solveMinMs;
        const maxMs = isTurn ? speedCfg.turnMaxMs : speedCfg.solveMaxMs;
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
        this.updateAIHudUI(0, '🔮 Phù Thủy đang suy nghĩ...');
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

        if (this.ai.stage === 'solving') {
            // Kiểm tra xem Phù Thủy có "nhầm nhẹ" dễ thương không
            if (this.ai.willMistake && !this.ai.didMistakeThisQ && ratio >= this.ai.mistakeTriggeredAt) {
                this.ai.didMistakeThisQ = true;
                const oopsQuote = DUEL_WITCH_OOPS_QUOTES[Math.floor(Math.random() * DUEL_WITCH_OOPS_QUOTES.length)];
                this.showActorBubble('right', oopsQuote, 1300);
                this.stats.right.wrong++;
                this.stats.right.streak = 0;
                this.updateScoreBadgesUI();
                SoundFX.playCuteOops();
                this.setPaneFeedback('right', '🔮 Phù Thủy đếm nhầm rồi! Hihi!', 'error');

                if (this.settings.battleFormat === 'turn') {
                    this.ai.active = false;
                    this.panes.right.locked = true;
                    this.updateAIHudUI(0, '😮 Phù Thủy làm xịt phép! Đến lượt bạn!');
                    this.schedule(() => {
                        if (this.phase === 'playing') this.switchTurnTo('left');
                    }, 1050);
                    return;
                }

                // Ở Song song / Chung câu: Phù Thủy chững lại 1.5s rồi tụ phép lại từ 30%
                this.ai.stage = 'stumble';
                this.ai.startedAt = timestamp;
                this.ai.durationMs = 1500;
                this.updateAIHudUI(ratio, '😮 Phù Thủy đếm nhầm, đang sửa lại...');
                return;
            }

            this.updateAIHudUI(ratio, ratio < 0.5 ? '🔮 Phù Thủy đang đếm hình...' : '🔮 Phù Thủy sắp tung phép!');

            if (ratio >= 1) {
                const targetNum = this.panes.right.task ? this.panes.right.task.num : 1;
                if (this.panes.right.ex && this.panes.right.ex.usesNumberKeypad) {
                    this.revealMysteryBox('right', targetNum);
                }
                if (this.settings.tracingEnabled) {
                    // Phù Thủy chuyển sang pha tự vẽ bùa số trên Canvas bên phải!
                    this.panes.right.step = 'trace';
                    this.showPaneStepView('right', 'trace');
                    if (this.tracers.right) this.tracers.right.open(targetNum, true);
                    const speedCfg = DUEL_AI_SPEEDS[this.settings.aiSpeed] || DUEL_AI_SPEEDS.medium;
                    this.ai.stage = 'tracing';
                    this.ai.startedAt = timestamp;
                    this.ai.durationMs = speedCfg.traceMs;
                    this.setPaneFeedback('right', `✍️ Phù Thủy đang vẽ bùa số ${targetNum}...`, 'encourage');
                    this.updateAIHudUI(0, `✍️ Phù Thủy đang viết số ${targetNum}...`);
                } else {
                    this.ai.active = false;
                    this.updateAIHudUI(1, '⚡ Phù Thủy đã tung phép!');
                    this.completeSpellAndPush('right', `🔮 Phù Thủy giải ra số ${targetNum}!`);
                }
            }
        } else if (this.ai.stage === 'stumble') {
            if (ratio >= 1) {
                const speedCfg = DUEL_AI_SPEEDS[this.settings.aiSpeed] || DUEL_AI_SPEEDS.medium;
                this.ai.stage = 'solving';
                this.ai.startedAt = timestamp;
                this.ai.durationMs = speedCfg.solveMinMs * 0.72;
                this.setPaneFeedback('right', '🔮 Phù Thủy đang đếm lại thật kĩ...');
            }
        } else if (this.ai.stage === 'tracing') {
            if (this.tracers.right) {
                this.tracers.right.setAIProgressRatio(ratio);
            }
            this.updateAIHudUI(ratio, `✍️ Phù Thủy đang vẽ số ${this.panes.right.task.num}...`);
            if (ratio >= 1) {
                this.ai.active = false;
                this.completeSpellAndPush('right', `🔮 Phù Thủy vẽ xong bùa số ${this.panes.right.task.num}!`);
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

        const heroCfg = DUEL_HERO_LINEUPS[this.settings.heroLineup] || DUEL_HERO_LINEUPS.both;
        const isHeroWin = winnerSide === 'left';

        if (isHeroWin) {
            SoundFX.playWitchDefeated();
            this.showActorBubble('left', 'Chiến thắng rồi! Hoan hô! 🏆✨', 3000);
            this.showActorBubble('right', 'Hihi! Giỏi quá, đấu lại nhé~ ✨', 3000);
        } else {
            SoundFX.playCastleVictory();
            this.showActorBubble('right', 'Hihi! Phù Thủy thắng keo này! 🔮🏆', 3000);
            this.showActorBubble('left', 'Cố lên! Keo sau mình thắng lại! 💪', 3000);
        }

        if (typeof startConfettiCelebration === 'function') {
            startConfettiCelebration();
        }

        const oppName = this.settings.opponentMode === 'ai'
            ? `Phù Thủy (${DUEL_AI_SPEEDS[this.settings.aiSpeed].label})`
            : 'Phù Thủy (Cha Mẹ)';

        const winSpeech = isHeroWin
            ? heroCfg.winSpeech
            : `Hihi! Cô Phù Thủy thắng keo này rồi! Bé cùng đấu lại một trận nữa nhé!`;
        speakVietnamese(winSpeech);

        this.schedule(() => {
            const modal = document.getElementById('duelVictoryModal');
            const badge = document.getElementById('duelWinBadge');
            const title = document.getElementById('duelWinTitle');
            const sub = document.getElementById('duelWinSubtitle');
            const art = document.getElementById('duelWinArt');
            const leftStat = document.getElementById('duelWinStatLeft');
            const rightStat = document.getElementById('duelWinStatRight');

            if (badge) badge.textContent = isHeroWin ? `🏆 ${heroCfg.emoji} ✨` : '🏆 🧙‍♀️ 🔮';
            if (title) {
                title.textContent = isHeroWin ? heroCfg.winTitle : `${oppName} Thắng!`;
                title.style.color = isHeroWin ? '#ff3b6b' : '#7E22CE';
            }
            if (sub) {
                const fmtTitle = (DUEL_BATTLE_FORMATS[this.settings.battleFormat] || DUEL_BATTLE_FORMATS.parallel).title;
                sub.textContent = isHeroWin
                    ? `Chúc mừng ${heroCfg.shortName} đã đẩy hết cột năng lượng phép thuật trong trận "${fmtTitle}"! 🎉`
                    : `Trận "${fmtTitle}" thật gay cấn! ${heroCfg.shortName} bấm Đấu lại để phục thù ngay nhé! ✨`;
            }
            if (art) {
                art.innerHTML = isHeroWin
                    ? buildDuelHeroActorHTML(this.settings.heroLineup)
                    : `<div class="duel-actor-single">${buildDuelWitchSVG()}</div>`;
            }
            if (leftStat) {
                leftStat.innerHTML = `
                    <div class="font-bold text-xs text-[#c9184a]">${heroCfg.emoji} ${heroCfg.shortName}</div>
                    <div class="font-num text-xl text-[#ff3b6b]">${this.stats.left.correct} câu đúng</div>
                    <div class="text-[11px] font-semibold text-[#7A3E54]">Chuỗi cao nhất: 🔥 ${this.stats.left.bestStreak}</div>
                `;
            }
            if (rightStat) {
                rightStat.innerHTML = `
                    <div class="font-bold text-xs text-[#6B21A8]">🧙‍♀️ ${oppName}</div>
                    <div class="font-num text-xl text-[#7E22CE]">${this.stats.right.correct} câu đúng</div>
                    <div class="text-[11px] font-semibold text-[#6B21A8]">Chuỗi cao nhất: 🔥 ${this.stats.right.bestStreak}</div>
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
