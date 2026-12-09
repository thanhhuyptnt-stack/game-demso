/* =========================================================================
 * THƯ VIỆN HÌNH VẼ SVG DÙNG CHUNG CHO UNIT 1 (CHẶNG 2 -> CHẶNG 5)
 * ========================================================================= */
const Unit1Art = (function () {
    // 1. Gạch đếm (Tally Marks) 0..10: 4 gạch thẳng + gạch thứ 5 kéo chéo bó gọn
    function buildTallySVG(count, { width = 96, height = 56, strokeColor = '#92400E', slashColor = '#EA580C' } = {}) {
        const n = Math.max(0, Math.min(10, Number(count) || 0));
        if (n === 0) {
            return `<svg viewBox="0 0 96 56" style="width:${width}px;height:${height}px" class="mx-auto">
                <text x="48" y="34" text-anchor="middle" fill="#94A3B8" font-size="14" font-weight="800">0 gạch</text>
            </svg>`;
        }
        const bundles = Math.ceil(n / 5);
        const vbW = bundles > 1 ? 148 : 88;
        let parts = '';
        for (let b = 0; b < bundles; b++) {
            const bx = b === 0 ? (bundles > 1 ? 12 : 16) : 82;
            const inThis = Math.min(5, n - b * 5);
            const verticals = Math.min(4, inThis);
            for (let i = 0; i < verticals; i++) {
                const x = bx + i * 14;
                parts += `<line x1="${x}" y1="10" x2="${x}" y2="46" stroke="${strokeColor}" stroke-width="5.5" stroke-linecap="round"/>`;
            }
            if (inThis === 5) {
                parts += `<line x1="${bx - 7}" y1="42" x2="${bx + 49}" y2="14" stroke="${slashColor}" stroke-width="6" stroke-linecap="round"/>`;
            }
        }
        return `<svg viewBox="0 0 ${vbW} 56" style="width:${bundles > 1 ? Math.round(width * 1.35) : width}px;height:${height}px" class="mx-auto block">${parts}</svg>`;
    }

    // 2. Mặt xúc xắc (Die Face) 1..6
    function buildDieSVG(n, size = 56) {
        const val = Math.max(1, Math.min(6, Number(n) || 1));
        const pipCoords = {
            1: [[28, 28]],
            2: [[16, 16], [40, 40]],
            3: [[16, 16], [28, 28], [40, 40]],
            4: [[16, 16], [40, 16], [16, 40], [40, 40]],
            5: [[16, 16], [40, 16], [28, 28], [16, 40], [40, 40]],
            6: [[16, 14], [40, 14], [16, 28], [40, 28], [16, 42], [40, 42]]
        };
        const pips = (pipCoords[val] || pipCoords[1])
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="#1E293B"/>`)
            .join('');
        return `<svg viewBox="0 0 56 56" style="width:${size}px;height:${size}px" class="drop-shadow-sm block">
            <rect x="3" y="3" width="50" height="50" rx="11" fill="#FFFFFF" stroke="#F59E0B" stroke-width="3"/>
            ${pips}
        </svg>`;
    }

    // 3. Chiếc tất có họa tiết (Matching Socks — Lesson 8)
    function buildSockSVG(cfg, size = 48) {
        const { base = '#FF5C8A', cuff = '#FFD166', toe = '#FFD166', pattern = 'stripes', patColor = '#FFFFFF' } = cfg;
        let patMarkup = '';
        if (pattern === 'stripes') {
            patMarkup = `
                <line x1="15" y1="22" x2="33" y2="22" stroke="${patColor}" stroke-width="3.2"/>
                <line x1="15" y1="30" x2="33" y2="30" stroke="${patColor}" stroke-width="3.2"/>
                <line x1="15" y1="38" x2="33" y2="38" stroke="${patColor}" stroke-width="3.2"/>
            `;
        } else if (pattern === 'dots') {
            patMarkup = `
                <circle cx="20" cy="23" r="2.6" fill="${patColor}"/>
                <circle cx="29" cy="26" r="2.6" fill="${patColor}"/>
                <circle cx="20" cy="34" r="2.6" fill="${patColor}"/>
                <circle cx="29" cy="38" r="2.6" fill="${patColor}"/>
            `;
        } else if (pattern === 'stars') {
            patMarkup = `
                <polygon points="24,19 25.6,23 29.5,23.3 26.5,26 27.5,29.8 24,27.8 20.5,29.8 21.5,26 18.5,23.3 22.4,23" fill="${patColor}"/>
                <circle cx="24" cy="37" r="3" fill="${patColor}"/>
            `;
        } else if (pattern === 'zigzag') {
            patMarkup = `
                <polyline points="15,24 20,20 25,24 30,20 33,23" fill="none" stroke="${patColor}" stroke-width="2.8" stroke-linecap="round"/>
                <polyline points="15,34 20,30 25,34 30,30 33,33" fill="none" stroke="${patColor}" stroke-width="2.8" stroke-linecap="round"/>
            `;
        }
        return `<svg viewBox="0 0 54 62" style="width:${size}px;height:${Math.round(size * 1.15)}px" class="drop-shadow-sm block">
            <path d="M14 6 L34 6 L34 40 Q34 44 42 46 Q49 48 48 54 Q46 60 36 59 L18 54 Q13 52 14 44 Z" fill="${base}" stroke="#4A2C40" stroke-width="2.2" stroke-linejoin="round"/>
            <rect x="13" y="5" width="22" height="9" rx="3" fill="${cuff}" stroke="#4A2C40" stroke-width="2"/>
            <path d="M39 45 Q49 48 48 54 Q46 60 36 59 L35 58 Q37 51 39 45 Z" fill="${toe}" stroke="#4A2C40" stroke-width="1.5"/>
            ${patMarkup}
        </svg>`;
    }

    // 4. Áo bóng đá / Váy có họa tiết tinh vi (Matching Outfit — Lesson 8)
    function buildJerseySVG(cfg, size = 62) {
        const { base = '#3B82F6', sleeve = '#FACC15', stripe = '#FACC15', style = 'vstripe', badge = 'star' } = cfg;
        let pat = '';
        if (style === 'vstripe') {
            pat = `<rect x="24" y="16" width="6" height="36" fill="${stripe}"/><rect x="36" y="16" width="6" height="36" fill="${stripe}"/>`;
        } else if (style === 'hstripe') {
            pat = `<rect x="17" y="25" width="32" height="6" fill="${stripe}"/><rect x="17" y="37" width="32" height="6" fill="${stripe}"/>`;
        } else if (style === 'dots') {
            pat = `<circle cx="25" cy="28" r="3.5" fill="${stripe}"/><circle cx="41" cy="28" r="3.5" fill="${stripe}"/><circle cx="33" cy="40" r="3.5" fill="${stripe}"/>`;
        } else {
            pat = `<polygon points="33,21 44,44 22,44" fill="${stripe}" opacity="0.9"/>`;
        }
        const badgeSvg = badge === 'star'
            ? `<circle cx="33" cy="31" r="5" fill="#FFF" stroke="#1E293B" stroke-width="1.2"/><circle cx="33" cy="31" r="2.2" fill="#EF4444"/>`
            : `<rect x="29" y="27" width="8" height="8" rx="1.5" fill="#FFF" stroke="#1E293B" stroke-width="1.2"/>`;
        return `<svg viewBox="0 0 66 60" style="width:${size}px;height:${Math.round(size * 0.9)}px" class="drop-shadow-sm block">
            <path d="M22 10 L12 15 L6 26 L15 31 L18 24 L18 53 L48 53 L48 24 L51 31 L60 26 L54 15 L44 10 Q33 17 22 10 Z" fill="${base}" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>
            <path d="M12 15 L6 26 L15 31 L18 24 Z" fill="${sleeve}" stroke="#334155" stroke-width="1.8"/>
            <path d="M54 15 L60 26 L51 31 L48 24 Z" fill="${sleeve}" stroke="#334155" stroke-width="1.8"/>
            ${pat}
            ${badgeSvg}
        </svg>`;
    }

    // 5. Chú chim nhỏ có màu thân / cánh / mỏ khác nhau (Matching Trio — Lesson 8)
    function buildBirdSVG(cfg, size = 54) {
        const { body = '#38BDF8', wing = '#FACC15', belly = '#FFFFFF', crest = '#EF4444' } = cfg;
        return `<svg viewBox="0 0 60 52" style="width:${size}px;height:${Math.round(size * 0.86)}px" class="drop-shadow-sm block">
            <polygon points="10,27 2,20 4,32" fill="${wing}" stroke="#334155" stroke-width="1.6"/>
            <path d="M26 11 Q30 3 34 11" fill="${crest}" stroke="#334155" stroke-width="1.4"/>
            <ellipse cx="29" cy="28" rx="18" ry="14" fill="${body}" stroke="#334155" stroke-width="2"/>
            <ellipse cx="32" cy="33" rx="11" ry="8" fill="${belly}"/>
            <ellipse cx="23" cy="28" rx="10" ry="6.5" transform="rotate(-14 23 28)" fill="${wing}" stroke="#334155" stroke-width="1.6"/>
            <polygon points="46,24 56,27 46,31" fill="#F97316" stroke="#334155" stroke-width="1.4"/>
            <circle cx="38" cy="22" r="3" fill="#FFF"/><circle cx="39" cy="22" r="1.5" fill="#0F172A"/>
            <line x1="25" y1="42" x2="25" y2="49" stroke="#D97706" stroke-width="2.4"/>
            <line x1="33" y1="42" x2="33" y2="49" stroke="#D97706" stroke-width="2.4"/>
        </svg>`;
    }

    // 6. 5 đối tượng khác nhau cho hàng Số thứ tự (Ordinal Numbers — L10, L11, L14)
    const ORDINAL_SETS = [
        {
            name: 'hàng bạn thú nhỏ',
            items: [
                { id: 'fox', label: 'chú cáo cam', emoji: '🦊', bg: '#FFEDD5', border: '#FB923C' },
                { id: 'rabbit', label: 'chú thỏ trắng', emoji: '🐰', bg: '#FCE7F3', border: '#F472B6' },
                { id: 'frog', label: 'chú ếch xanh', emoji: '🐸', bg: '#DCFCE7', border: '#4ADE80' },
                { id: 'bear', label: 'chú gấu nâu', emoji: '🐻', bg: '#FEF3C7', border: '#F59E0B' },
                { id: 'owl', label: 'chú cú mèo', emoji: '🦉', bg: '#EDE9FE', border: '#A78BFA' }
            ]
        },
        {
            name: 'hàng cây xương rồng & hoa',
            items: [
                { id: 'cactus', label: 'cây xương rồng', emoji: '🌵', bg: '#DCFCE7', border: '#22C55E' },
                { id: 'tulip', label: 'bông hoa tulip', emoji: '🌷', bg: '#FCE7F3', border: '#EC4899' },
                { id: 'sunflower', label: 'hoa hướng dương', emoji: '🌻', bg: '#FEF9C3', border: '#EAB308' },
                { id: 'pine', label: 'cây thông xanh', emoji: '🌲', bg: '#D1FAE5', border: '#10B981' },
                { id: 'palm', label: 'cây dừa biển', emoji: '🌴', bg: '#E0F2FE', border: '#38BDF8' }
            ]
        },
        {
            name: 'hàng phương tiện',
            items: [
                { id: 'car', label: 'xe ô tô đỏ', emoji: '🚗', bg: '#FFE4E6', border: '#FB7185' },
                { id: 'bus', label: 'xe buýt vàng', emoji: '🚌', bg: '#FEF3C7', border: '#F59E0B' },
                { id: 'bike', label: 'xe đạp xanh', emoji: '🚲', bg: '#E0F2FE', border: '#38BDF8' },
                { id: 'train', label: 'tàu hỏa tốc hành', emoji: '🚂', bg: '#EDE9FE', border: '#8B5CF6' },
                { id: 'rocket', label: 'tên lửa vũ trụ', emoji: '🚀', bg: '#DCFCE7', border: '#22C55E' }
            ]
        }
    ];

    // 7. Bàn tay 5 ngón tương tác SVG (Ways to Make 5 — Lesson 29)
    function buildHandSVG(raisedCount, onTapFoldedAttr = '') {
        // 5 ngón: cái, trỏ, giữa, áp út, út
        const fingers = [
            { idx: 0, x: 24, yUp: 52, hUp: 34, rot: -26 },
            { idx: 1, x: 46, yUp: 16, hUp: 52, rot: -5 },
            { idx: 2, x: 66, yUp: 10, hUp: 56, rot: 0 },
            { idx: 3, x: 86, yUp: 16, hUp: 52, rot: 5 },
            { idx: 4, x: 104, yUp: 28, hUp: 42, rot: 14 }
        ];
        const fingersMarkup = fingers.map(f => {
            const isUp = f.idx < raisedCount;
            if (isUp) {
                return `<g transform="rotate(${f.rot} ${f.x} 76)">
                    <rect x="${f.x - 8}" y="${f.yUp}" width="16" height="${f.hUp}" rx="8" fill="#FDE68A" stroke="#D97706" stroke-width="2.2"/>
                    <ellipse cx="${f.x}" cy="${f.yUp + 6}" rx="4.5" ry="3.5" fill="#FEF9C3"/>
                </g>`;
            }
            return `<g class="cursor-pointer" data-folded-finger="${f.idx}" ${onTapFoldedAttr}>
                <rect x="${f.x - 8}" y="58" width="16" height="22" rx="8" fill="#FDBA74" stroke="#EA580C" stroke-width="2.2" stroke-dasharray="3 2"/>
                <text x="${f.x}" y="73" text-anchor="middle" fill="#9A3412" font-size="10" font-weight="900">+</text>
            </g>`;
        }).join('');
        return `<svg viewBox="0 0 130 122" class="w-28 h-28 sm:w-32 sm:h-32 mx-auto drop-shadow-sm select-none">
            ${fingersMarkup}
            <rect x="28" y="64" width="80" height="48" rx="22" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>
            <path d="M 48 88 Q 68 98 88 88" fill="none" stroke="#D97706" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`;
    }

    // 8. Thanh chục dọc 10 ô (Ten Stick — Lesson 12, 14, 26, 37)
    function buildVerticalTenStickHTML({ filledA = 0, filledB = 0, interactive = false, colorA = '#FBBF24', colorB = '#38BDF8', milestone5 = false, compact = false, stickId = 's1' } = {}) {
        const cellH = compact ? 'h-3.5 sm:h-4' : 'h-4 sm:h-5';
        const stickW = compact ? 'w-9 sm:w-10' : 'w-11 sm:w-12';
        let cells = '';
        // Vẽ từ tầng 10 xuống tầng 1 (điền từ dưới lên giống sách Math K)
        for (let level = 10; level >= 1; level--) {
            let bg = '#FFFFFF';
            let borderCol = '#CBD5E1';
            let textCol = '#94A3B8';
            let stateType = 'empty';
            if (level <= filledA) {
                bg = colorA;
                borderCol = '#D97706';
                textCol = '#78350F';
                stateType = 'a';
            } else if (level <= filledA + filledB) {
                bg = colorB;
                borderCol = '#0284C7';
                textCol = '#FFFFFF';
                stateType = 'b';
            }
            const midLine = (level === 5 && milestone5) ? 'border-t-[3px] border-t-[#EF4444]' : '';
            cells += `
                <button type="button" data-stick-id="${stickId}" data-level="${level}" ${interactive ? '' : 'disabled'}
                    style="background:${bg};border-color:${borderCol};color:${textCol};"
                    class="w-full ${cellH} border rounded-[4px] flex items-center justify-center text-[9px] font-bold transition ${midLine} ${interactive ? 'cursor-pointer hover:brightness-95 active:scale-95' : 'cursor-default'}">
                    ${stateType !== 'empty' ? '' : (milestone5 && level === 5 ? '5' : '')}
                </button>
            `;
        }
        return `<div class="${stickW} bg-[#FFFBEB] border-2 border-[#D97706] rounded-xl p-1 flex flex-col gap-[2px] shadow-sm">${cells}</div>`;
    }

    return {
        buildTallySVG,
        buildDieSVG,
        buildSockSVG,
        buildJerseySVG,
        buildBirdSVG,
        ORDINAL_SETS,
        buildHandSVG,
        buildVerticalTenStickHTML
    };
})();
