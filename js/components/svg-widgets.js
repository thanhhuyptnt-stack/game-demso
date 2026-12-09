/* =========================================================================
 * THƯ VIỆN SVG WIDGETS TÁI SỬ DỤNG CHO UNIT 2 & UNIT 3
 * Đồng hồ kim/số, Domino ngang/dọc, Bảng phấn Chục–Đơn vị, Hình học & Bàn tay L
 * ========================================================================= */
const MathKWidgets = (function () {
    // 1. Đồng hồ kim SVG tương tác (Analog Clock — Lessons 51, 52, 53, 55, 57, 61, 69, 75, 79)
    function buildAnalogClockSVG({
        hour = 3,
        minute = 0,
        showHands = true,
        missingNum = null,
        interactiveHours = false,
        highlightHourHand = false,
        size = 152,
        ringColor = '#38BDF8'
    } = {}) {
        const cx = 100, cy = 100, r = 88;
        let ticks = '';
        let nums = '';

        for (let i = 1; i <= 12; i++) {
            const ang = ((i * 30) - 90) * (Math.PI / 180);
            const tx1 = cx + Math.cos(ang) * 80;
            const ty1 = cy + Math.sin(ang) * 80;
            const tx2 = cx + Math.cos(ang) * 86;
            const ty2 = cy + Math.sin(ang) * 86;
            ticks += `<line x1="${tx1.toFixed(1)}" y1="${ty1.toFixed(1)}" x2="${tx2.toFixed(1)}" y2="${ty2.toFixed(1)}" stroke="#64748B" stroke-width="${i % 3 === 0 ? 3 : 1.8}" stroke-linecap="round"/>`;

            const nx = cx + Math.cos(ang) * 65;
            const ny = cy + Math.sin(ang) * 65;
            const isMissing = missingNum === i;
            const isActiveHour = interactiveHours && showHands && ((hour % 12) || 12) === i;

            if (isMissing) {
                nums += `
                    <g>
                        <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="13" fill="#FEF9C3" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="3 2"/>
                        <text x="${nx.toFixed(1)}" y="${(ny + 5).toFixed(1)}" text-anchor="middle" fill="#B45309" font-family="Nunito,sans-serif" font-weight="900" font-size="16">?</text>
                    </g>
                `;
            } else if (interactiveHours) {
                nums += `
                    <g data-clock-hour="${i}" class="cursor-pointer">
                        <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="13.5" fill="${isActiveHour ? '#FEE2E2' : '#F8FAFC'}" stroke="${isActiveHour ? '#EF4444' : '#CBD5E1'}" stroke-width="${isActiveHour ? 2.5 : 1.5}"/>
                        <text x="${nx.toFixed(1)}" y="${(ny + 5).toFixed(1)}" text-anchor="middle" fill="${isActiveHour ? '#DC2626' : '#1E293B'}" font-family="Nunito,sans-serif" font-weight="900" font-size="14">${i}</text>
                    </g>
                `;
            } else {
                nums += `<text x="${nx.toFixed(1)}" y="${(ny + 5.5).toFixed(1)}" text-anchor="middle" fill="${i === 12 ? '#0284C7' : '#1E293B'}" font-family="Nunito,sans-serif" font-weight="900" font-size="16">${i}</text>`;
            }
        }

        let handsSVG = '';
        if (showHands) {
            const minAngle = ((minute * 6) - 90) * (Math.PI / 180);
            const hrAngle = (((hour % 12) * 30 + (minute * 0.5)) - 90) * (Math.PI / 180);
            const mx = cx + Math.cos(minAngle) * 58;
            const my = cy + Math.sin(minAngle) * 58;
            const hx = cx + Math.cos(hrAngle) * 40;
            const hy = cy + Math.sin(hrAngle) * 40;

            handsSVG = `
                <!-- Kim phút dài (Xanh dương) -->
                <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#0284C7" stroke-width="5" stroke-linecap="round"/>
                <!-- Kim giờ ngắn (Đỏ nổi bật) -->
                <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${highlightHourHand ? '#EA580C' : '#EF4444'}" stroke-width="7.5" stroke-linecap="round"/>
                <circle cx="${cx}" cy="${cy}" r="6.5" fill="#1E293B" stroke="#FFFFFF" stroke-width="2"/>
            `;
        }

        return `
            <svg viewBox="0 0 200 200" style="width:${size}px;height:${size}px" class="drop-shadow-md select-none block mx-auto">
                <circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="${ringColor}"/>
                <circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="#E0F2FE" stroke-width="3"/>
                ${ticks}
                ${nums}
                ${handsSVG}
            </svg>
        `;
    }

    function buildDigitalClockHTML(hour, minute = 0, { placeholder = false } = {}) {
        const mm = String(minute).padStart(2, '0');
        return `
            <div class="inline-flex items-center justify-center bg-[#0F172A] border-[3px] border-[#38BDF8] rounded-xl px-3 py-1.5 shadow-inner font-num text-xl sm:text-2xl text-[#38BDF8] tracking-wider">
                ${placeholder ? `?:${mm}` : `${hour}:${mm}`}
            </div>
        `;
    }

    // 2. Quân cờ Domino SVG (Ngang & Dọc — Lesson 77, 79)
    function buildDominoSVG(topDots, bottomDots, { horizontal = false, size = 104, clickableBottom = false, highlightColor = '#F59E0B' } = {}) {
        const pipMap = {
            0: [],
            1: [[25, 25]],
            2: [[14, 14], [36, 36]],
            3: [[14, 14], [25, 25], [36, 36]],
            4: [[14, 14], [36, 14], [14, 36], [36, 36]],
            5: [[14, 14], [36, 14], [25, 25], [14, 36], [36, 36]],
            6: [[14, 12], [36, 12], [14, 25], [36, 25], [14, 38], [36, 38]]
        };
        const drawPips = (cnt, ox, oy, col = '#1E293B') => {
            const safe = Math.max(0, Math.min(6, Number(cnt) || 0));
            return (pipMap[safe] || []).map(([px, py]) =>
                `<circle cx="${ox + px}" cy="${oy + py}" r="4.5" fill="${col}"/>`
            ).join('');
        };

        if (horizontal) {
            return `
                <svg viewBox="0 0 110 58" style="width:${Math.round(size * 1.15)}px;height:${Math.round(size * 0.6)}px" class="drop-shadow-sm block mx-auto select-none">
                    <rect x="3" y="4" width="104" height="50" rx="10" fill="#FFFBEB" stroke="#B45309" stroke-width="3"/>
                    <line x1="55" y1="9" x2="55" y2="49" stroke="#D97706" stroke-width="2.5"/>
                    ${drawPips(topDots, 4, 4, '#2563EB')}
                    ${drawPips(bottomDots, 56, 4, '#DB2777')}
                </svg>
            `;
        }
        return `
            <svg viewBox="0 0 58 110" style="width:${Math.round(size * 0.58)}px;height:${size}px" class="drop-shadow-sm block mx-auto select-none">
                <rect x="4" y="3" width="50" height="104" rx="10" fill="#FFFBEB" stroke="#B45309" stroke-width="3"/>
                <line x1="9" y1="55" x2="49" y2="55" stroke="#D97706" stroke-width="2.5"/>
                ${drawPips(topDots, 4, 4, '#2563EB')}
                <g ${clickableBottom ? 'data-domino-bottom="1" class="cursor-pointer"' : ''}>
                    ${clickableBottom ? `<rect x="7" y="58" width="44" height="45" rx="6" fill="#FEF3C7" opacity="0.55" stroke="${highlightColor}" stroke-width="1.5" stroke-dasharray="3 2"/>` : ''}
                    ${drawPips(bottomDots, 4, 56, '#DB2777')}
                </g>
            </svg>
        `;
    }

    // 3. Bảng phấn xanh Hàng Chục | Hàng Đơn vị (0..6 thanh chục & 0..9 ô lẻ — Lessons 48, 67, 68, 79)
    function buildChalkboardPlaceValueHTML(tensCount, onesCount, { compact = false } = {}) {
        const t = Math.max(0, Math.min(6, Number(tensCount) || 0));
        const o = Math.max(0, Math.min(9, Number(onesCount) || 0));
        const cellH = compact ? 'h-[7px]' : 'h-[9px] sm:h-[10px]';
        const stickW = compact ? 'w-3.5' : 'w-4 sm:w-5';

        const makeStick = () => {
            let cells = '';
            for (let k = 0; k < 10; k++) {
                cells += `<div class="w-full ${cellH} bg-[#FDE047] border border-[#CA8A04] rounded-[2px]"></div>`;
            }
            return `<div class="${stickW} flex flex-col gap-[1px]">${cells}</div>`;
        };

        const tensHTML = t === 0
            ? `<div class="text-[11px] font-bold text-[#94A3B8] italic py-6 px-2">(0 thanh chục)</div>`
            : `<div class="flex items-end justify-center gap-1 sm:gap-1.5 flex-wrap">${Array.from({ length: t }, makeStick).join('')}</div>`;

        const onesHTML = o === 0
            ? `<div class="text-[11px] font-bold text-[#94A3B8] italic py-6 px-2">(0 ô lẻ)</div>`
            : `<div class="grid grid-cols-2 gap-1">${Array.from({ length: o }, () =>
                `<div class="${compact ? 'w-3.5 h-3.5' : 'w-4 h-4 sm:w-5 sm:h-5'} bg-[#38BDF8] border border-[#0284C7] rounded-[3px]"></div>`
            ).join('')}</div>`;

        return `
            <div class="bg-[#1E3A2F] border-[4px] border-[#B45309] rounded-2xl p-2 sm:p-2.5 shadow-md text-white">
                <div class="grid grid-cols-2 gap-2">
                    <div class="flex flex-col items-center border-r border-dashed border-[#6EE7B7]/40 pr-2">
                        <span class="text-[10px] sm:text-xs font-bold text-[#FEF08A] mb-1.5">Chục (Tens)</span>
                        <div class="min-h-[82px] sm:min-h-[108px] flex items-end justify-center">${tensHTML}</div>
                    </div>
                    <div class="flex flex-col items-center pl-1">
                        <span class="text-[10px] sm:text-xs font-bold text-[#7DD3FC] mb-1.5">Đơn vị (Ones)</span>
                        <div class="min-h-[82px] sm:min-h-[108px] flex items-end justify-center">${onesHTML}</div>
                    </div>
                </div>
            </div>
        `;
    }

    // 4. Hình học màu đa năng (Sorting, Pattern Blocks, Visual Patterns, Unit 2 Assessment)
    function buildColoredShapeSVG(shape, fillHex, { strokeHex = '#334155', size = 38, label = '', rot = 0 } = {}) {
        let pathMarkup = '';
        switch (shape) {
            case 'circle':
                pathMarkup = `<circle cx="30" cy="30" r="22" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2.6"/>`;
                break;
            case 'oval':
                pathMarkup = `<ellipse cx="30" cy="30" rx="25" ry="15" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2.6"/>`;
                break;
            case 'square':
                pathMarkup = `<rect x="10" y="10" width="40" height="40" rx="3" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2.6"/>`;
                break;
            case 'rect':
                pathMarkup = `<rect x="5" y="15" width="50" height="30" rx="3" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2.6"/>`;
                break;
            case 'triangle':
                pathMarkup = `<polygon points="30,7 53,50 7,50" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2.6" stroke-linejoin="round"/>`;
                break;
            case 'hex':
                pathMarkup = `<polygon points="17,8 43,8 55,30 43,52 17,52 5,30" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2.6" stroke-linejoin="round"/>`;
                break;
            case 'trapezoid':
                pathMarkup = `<polygon points="16,14 44,14 55,46 5,46" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2.6" stroke-linejoin="round"/>`;
                break;
            case 'heart':
                pathMarkup = `<path d="M30 50 L11 31 C4 23 9 11 19 11 C24 11 28 14 30 18 C32 14 36 11 41 11 C51 11 56 23 49 31 Z" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2.5" stroke-linejoin="round"/>`;
                break;
            case 'star':
                pathMarkup = `<polygon points="30,6 37,21 53,23 41,34 44,50 30,42 16,50 19,34 7,23 23,21" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2.4" stroke-linejoin="round"/>`;
                break;
            case 'flower':
                pathMarkup = `<g transform="translate(30,30)">
                    <circle cx="0" cy="-12" r="9" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2"/>
                    <circle cx="11" cy="-4" r="9" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2"/>
                    <circle cx="7" cy="10" r="9" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2"/>
                    <circle cx="-7" cy="10" r="9" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2"/>
                    <circle cx="-11" cy="-4" r="9" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2"/>
                    <circle cx="0" cy="0" r="7" fill="#FEF08A" stroke="${strokeHex}" stroke-width="1.8"/>
                </g>`;
                break;
            default:
                pathMarkup = `<circle cx="30" cy="30" r="20" fill="${fillHex}" stroke="${strokeHex}" stroke-width="2.5"/>`;
        }
        const txt = label !== ''
            ? `<text x="30" y="36" text-anchor="middle" fill="#FFFFFF" stroke="#0F172A" stroke-width="0.6" font-family="Nunito,sans-serif" font-weight="900" font-size="18">${label}</text>`
            : '';
        return `<svg viewBox="0 0 60 60" style="width:${size}px;height:${size}px;transform:rotate(${rot}deg)" class="drop-shadow-sm block mx-auto">${pathMarkup}${txt}</svg>`;
    }

    // 5. Quy tắc Bàn tay chữ L cho Trái–Phải (Lesson 56 Book p.106)
    function buildLeftRightHandsSVG({ highlight = null, interactive = false } = {}) {
        return `
            <div class="flex items-center justify-center gap-4 sm:gap-6">
                <button type="button" ${interactive ? 'data-hand="left"' : 'disabled'}
                    class="flex flex-col items-center p-2 rounded-2xl border-2 transition ${
                        highlight === 'left' ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-[#EFF6FF] border-[#93C5FD] hover:border-[#2563EB]'
                    } ${interactive ? 'cursor-pointer active:scale-95' : 'cursor-default'}">
                    <svg viewBox="0 0 110 100" class="w-20 h-18 sm:w-24 sm:h-20">
                        <!-- Bàn tay TRÁI úp xuống: ngón trỏ thẳng lên, ngón cái ngang sang phải tạo chữ L! -->
                        <rect x="26" y="44" width="46" height="44" rx="16" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>
                        <rect x="24" y="20" width="11" height="30" rx="5.5" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
                        <rect x="37" y="14" width="11" height="36" rx="5.5" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
                        <rect x="50" y="12" width="12" height="38" rx="6" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
                        <rect x="64" y="10" width="13" height="42" rx="6.5" fill="#FEF08A" stroke="#2563EB" stroke-width="3"/>
                        <rect x="68" y="54" width="32" height="13" rx="6.5" fill="#FEF08A" stroke="#2563EB" stroke-width="3"/>
                        <!-- Chữ L xanh nổi bật -->
                        <polyline points="70,18 70,60 95,60" fill="none" stroke="#2563EB" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span class="text-xs font-bold text-[#1D4ED8] mt-0.5">⬅️ Tay TRÁI (chữ L)</span>
                </button>
                <button type="button" ${interactive ? 'data-hand="right"' : 'disabled'}
                    class="flex flex-col items-center p-2 rounded-2xl border-2 transition ${
                        highlight === 'right' ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-[#FFF0F5] border-[#F9A8D4] hover:border-[#EC4899]'
                    } ${interactive ? 'cursor-pointer active:scale-95' : 'cursor-default'}">
                    <svg viewBox="0 0 110 100" class="w-20 h-18 sm:w-24 sm:h-20">
                        <!-- Bàn tay PHẢI úp xuống: ngón cái ngang sang trái -->
                        <rect x="38" y="44" width="46" height="44" rx="16" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>
                        <rect x="75" y="20" width="11" height="30" rx="5.5" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
                        <rect x="62" y="14" width="11" height="36" rx="5.5" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
                        <rect x="48" y="12" width="12" height="38" rx="6" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
                        <rect x="33" y="10" width="13" height="42" rx="6.5" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
                        <rect x="10" y="54" width="32" height="13" rx="6.5" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
                    </svg>
                    <span class="text-xs font-bold text-[#BE185D] mt-0.5">Tay PHẢI ➡️</span>
                </button>
            </div>
        `;
    }

    // 6. Hệ thống Đồng Xu song ngữ (Xu Vương Quốc VN mặc định <-> Chuẩn Mỹ Penny/Nickel/Dime)
    function getCoinLocale() {
        if (typeof MathKProgress !== 'undefined' && typeof MathKProgress.getPref === 'function') {
            return MathKProgress.getPref('coinLocale', 'vn_fantasy');
        }
        return 'vn_fantasy';
    }

    function getCoinMeta(value, localeOverride = null) {
        const loc = localeOverride || getCoinLocale();
        const isUS = loc === 'us_original';
        const v = Number(value);
        if (v === 10) {
            return {
                value: 10,
                name: isUS ? 'Đồng Dime (10¢)' : 'Xu Vàng (10 xu)',
                shortName: isUS ? 'Dime' : 'Xu Vàng',
                unitText: isUS ? '10¢' : '10 xu',
                symbol: isUS ? '10¢' : '10',
                fill: isUS ? '#E2E8F0' : '#FACC15',
                rim: isUS ? '#64748B' : '#CA8A04',
                textCol: isUS ? '#1E293B' : '#713F12',
                radiusScale: isUS ? 0.78 : 0.94, // Dime nhỏ nhất trong sách Mỹ!
                icon: isUS ? '🗽' : '👑'
            };
        }
        if (v === 5) {
            return {
                value: 5,
                name: isUS ? 'Đồng Nickel (5¢)' : 'Xu Bạc (5 xu)',
                shortName: isUS ? 'Nickel' : 'Xu Bạc',
                unitText: isUS ? '5¢' : '5 xu',
                symbol: isUS ? '5¢' : '5',
                fill: '#CBD5E1',
                rim: '#475569',
                textCol: '#0F172A',
                radiusScale: 0.96,
                icon: isUS ? '🏛️' : '⭐'
            };
        }
        return {
            value: 1,
            name: isUS ? 'Đồng Penny (1¢)' : 'Xu Đồng (1 xu)',
            shortName: isUS ? 'Penny' : 'Xu Đồng',
            unitText: isUS ? '1¢' : '1 xu',
            symbol: isUS ? '1¢' : '1',
            fill: '#D97706',
            rim: '#92400E',
            textCol: '#FFFBEB',
            radiusScale: 0.86,
            icon: isUS ? '🪙' : '🌸'
        };
    }

    function buildCoinSVG(value, { size = 50, showLabel = true, locale = null } = {}) {
        const m = getCoinMeta(value, locale);
        const px = Math.round(size * m.radiusScale);
        return `
            <div class="inline-flex flex-col items-center select-none">
                <svg viewBox="0 0 60 60" style="width:${px}px;height:${px}px" class="drop-shadow-sm block">
                    <circle cx="30" cy="30" r="27" fill="${m.rim}"/>
                    <circle cx="30" cy="30" r="23.5" fill="${m.fill}" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="3 2"/>
                    <text x="30" y="29" text-anchor="middle" fill="${m.textCol}" font-family="Nunito,sans-serif" font-weight="900" font-size="16">${m.symbol}</text>
                    <text x="30" y="45" text-anchor="middle" font-size="11">${m.icon}</text>
                </svg>
                ${showLabel ? `<span class="text-[10px] font-bold text-[#475569] mt-0.5 leading-none">${m.shortName}</span>` : ''}
            </div>
        `;
    }

    // 7. Cân bàn có kim đo SVG (Lesson 84 — Heavier / Lighter)
    function buildDialScaleSVG(needleDeg, emoji, label, { size = 124, highlight = false } = {}) {
        // needleDeg: -50 (nhẹ hều) -> +55 (rất nặng)
        const rad = (needleDeg - 90) * (Math.PI / 180);
        const nx = 60 + Math.cos(rad) * 20;
        const ny = 92 + Math.sin(rad) * 20;
        return `
            <svg viewBox="0 0 120 124" style="width:${size}px;height:${size}px" class="block mx-auto select-none drop-shadow-sm">
                <!-- Vật đặt trên đĩa cân -->
                <text x="60" y="44" text-anchor="middle" font-size="36">${emoji}</text>
                <!-- Đĩa cân & trụ đỡ -->
                <path d="M18 52 L102 52 L94 60 L26 60 Z" fill="#94A3B8" stroke="#334155" stroke-width="2"/>
                <rect x="54" y="60" width="12" height="10" fill="#64748B"/>
                <!-- Thân cân tròn -->
                <rect x="24" y="68" width="72" height="48" rx="14" fill="${highlight ? '#DCFCE7' : '#F8FAFC'}" stroke="${highlight ? '#16A34A' : '#475569'}" stroke-width="2.5"/>
                <circle cx="60" cy="92" r="22" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
                <path d="M44 82 A20 20 0 0 1 76 82" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="3 3"/>
                <!-- Kim chỉ đỏ -->
                <line x1="60" y1="92" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#EF4444" stroke-width="3.2" stroke-linecap="round"/>
                <circle cx="60" cy="92" r="3.5" fill="#1E293B"/>
            </svg>
        `;
    }

    // 8. Cân đòn bập bênh 2 đĩa SVG (Lesson 92)
    function buildBalanceScaleSVG(leftEmoji, rightEmoji, tiltDir = -1, { width = 220 } = {}) {
        // tiltDir: -1 (trái nặng hơn, nghiêng xuống), 0 (bằng), 1 (phải nặng hơn)
        const angle = tiltDir * 12;
        return `
            <svg viewBox="0 0 240 130" style="width:${width}px" class="block mx-auto select-none">
                <!-- Chân đế tam giác -->
                <polygon points="120,66 146,120 94,120" fill="#F59E0B" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/>
                <g transform="rotate(${angle}, 120, 66)">
                    <rect x="34" y="61" width="172" height="9" rx="4.5" fill="#78350F"/>
                    <!-- Đĩa trái -->
                    <rect x="24" y="53" width="46" height="8" rx="4" fill="#94A3B8" stroke="#334155" stroke-width="1.8"/>
                    <text x="47" y="46" text-anchor="middle" font-size="28">${leftEmoji || '?'}</text>
                    <!-- Đĩa phải -->
                    <rect x="170" y="53" width="46" height="8" rx="4" fill="#94A3B8" stroke="#334155" stroke-width="1.8"/>
                    <text x="193" y="46" text-anchor="middle" font-size="28">${rightEmoji || '?'}</text>
                </g>
                <circle cx="120" cy="66" r="6" fill="#FEF08A" stroke="#B45309" stroke-width="2"/>
            </svg>
        `;
    }

    // 9. Thước chia vạch chuẩn tỉ lệ cm / in (Lessons 99, 100, 105, 114)
    function buildRulerSVG(unit = 'cm', maxTicks = 10, highlightLen = 0, { width = 300 } = {}) {
        const isInch = unit === 'in';
        const padX = 16;
        const usableW = 300 - padX * 2;
        const stepX = usableW / maxTicks;
        let ticks = '';
        for (let i = 0; i <= maxTicks; i++) {
            const x = padX + i * stepX;
            ticks += `<line x1="${x.toFixed(1)}" y1="6" x2="${x.toFixed(1)}" y2="24" stroke="#1E293B" stroke-width="${i === highlightLen ? 2.8 : 1.8}"/>`;
            ticks += `<text x="${x.toFixed(1)}" y="40" text-anchor="middle" fill="${i === highlightLen && highlightLen > 0 ? '#15803D' : '#334155'}" font-family="Nunito,sans-serif" font-weight="900" font-size="11">${i}</text>`;
            if (i < maxTicks) {
                const mx = x + stepX / 2;
                ticks += `<line x1="${mx.toFixed(1)}" y1="6" x2="${mx.toFixed(1)}" y2="15" stroke="#64748B" stroke-width="1.2"/>`;
            }
        }
        const hiBar = highlightLen > 0
            ? `<rect x="${padX}" y="6" width="${(highlightLen * stepX).toFixed(1)}" height="12" fill="#4ADE80" opacity="0.45"/>`
            : '';
        return `
            <svg viewBox="0 0 300 50" style="width:${width}px" class="block mx-auto select-none">
                <rect x="4" y="4" width="292" height="42" rx="8" fill="${isInch ? '#FEF3C7' : '#E0F2FE'}" stroke="${isInch ? '#D97706' : '#0284C7'}" stroke-width="2.2"/>
                ${hiBar}
                ${ticks}
                <text x="288" y="20" text-anchor="end" fill="${isInch ? '#B45309' : '#0369A1'}" font-family="Nunito,sans-serif" font-weight="900" font-size="10">${unit}</text>
            </svg>
        `;
    }

    // 10. Hình khối 3D nổi SVG (Cube, Cone, Cylinder, Sphere — Lessons 106, 107, 108, 119)
    function build3DShapeSVG(kind, { size = 56 } = {}) {
        let inner = '';
        if (kind === 'cube') {
            inner = `
                <polygon points="30,6 52,18 30,30 8,18" fill="#93C5FD" stroke="#1E3A8A" stroke-width="2" stroke-linejoin="round"/>
                <polygon points="8,18 30,30 30,54 8,42" fill="#3B82F6" stroke="#1E3A8A" stroke-width="2" stroke-linejoin="round"/>
                <polygon points="52,18 30,30 30,54 52,42" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2" stroke-linejoin="round"/>
            `;
        } else if (kind === 'cone') {
            inner = `
                <path d="M30 6 L52 44 A22 8 0 0 1 8 44 Z" fill="#FB923C" stroke="#9A3412" stroke-width="2" stroke-linejoin="round"/>
                <ellipse cx="30" cy="44" rx="22" ry="8" fill="#FDBA74" stroke="#9A3412" stroke-width="2"/>
            `;
        } else if (kind === 'cylinder') {
            inner = `
                <path d="M12 16 L12 46 A18 7 0 0 0 48 46 L48 16 Z" fill="#34D399" stroke="#065F46" stroke-width="2"/>
                <ellipse cx="30" cy="16" rx="18" ry="7" fill="#A7F3D0" stroke="#065F46" stroke-width="2"/>
            `;
        } else {
            // sphere
            inner = `
                <defs>
                    <radialGradient id="sphGrad" cx="35%" cy="30%" r="65%">
                        <stop offset="0%" stop-color="#FDE047"/>
                        <stop offset="45%" stop-color="#F43F5E"/>
                        <stop offset="100%" stop-color="#9F1239"/>
                    </radialGradient>
                </defs>
                <circle cx="30" cy="30" r="22" fill="url(#sphGrad)" stroke="#881337" stroke-width="2"/>
                <ellipse cx="23" cy="21" rx="6" ry="3.5" fill="#FFFFFF" opacity="0.5" transform="rotate(-25 23 21)"/>
            `;
        }
        return `<svg viewBox="0 0 60 60" style="width:${size}px;height:${size}px" class="block mx-auto drop-shadow-sm">${inner}</svg>`;
    }

    return {
        buildAnalogClockSVG,
        buildDigitalClockHTML,
        buildDominoSVG,
        buildChalkboardPlaceValueHTML,
        buildColoredShapeSVG,
        buildLeftRightHandsSVG,
        getCoinLocale,
        getCoinMeta,
        buildCoinSVG,
        buildDialScaleSVG,
        buildBalanceScaleSVG,
        buildRulerSVG,
        build3DShapeSVG
    };
})();
