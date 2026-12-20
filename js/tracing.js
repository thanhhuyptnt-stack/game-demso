/* =========================================================================
 * 3. TỌA ĐỘ CHUẨN TẬP VIẾT CHỮ SỐ (0–20 + DẤU) & 29 CHỮ CÁI TIẾNG VIỆT IN THƯỜNG (320 x 250)
 * ========================================================================= */
const TRACE_VIRTUAL_W = 320;
const TRACE_VIRTUAL_H = 250;

const VN_TRACE_LETTERS = [
    'a', 'ă', 'â', 'b', 'c', 'd', 'đ', 'e', 'ê', 'g', 'h', 'i', 'k', 'l',
    'm', 'n', 'o', 'ô', 'ơ', 'p', 'q', 'r', 's', 't', 'u', 'ư', 'v', 'x', 'y'
];
const VN_TRACE_LETTER_SET = new Set(VN_TRACE_LETTERS);

function isTraceableVnLetter(val) {
    if (typeof val !== 'string') return false;
    return VN_TRACE_LETTER_SET.has(val.trim().toLowerCase());
}

function formatTraceTargetLabel(val) {
    if (isTraceableVnLetter(val)) {
        return `chữ "${val.trim().toLowerCase()}"`;
    }
    return `số ${val}`;
}

function formatTraceTargetSpeech(val) {
    if (isTraceableVnLetter(val)) {
        const clean = val.trim().toLowerCase();
        const spoken = (typeof VnSpeech !== 'undefined' && typeof VnSpeech.normalizePhonetic === 'function')
            ? VnSpeech.normalizePhonetic(clean)
            : clean;
        return `chữ ${spoken}`;
    }
    return `số ${val}`;
}

function sampleLineSeg(x0, y0, x1, y1, steps = 48) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        pts.push({ x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t });
    }
    return pts;
}

function sampleCubicSeg(x0, y0, c1x, c1y, c2x, c2y, x1, y1, steps = 72) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const mt = 1 - t;
        const x = mt * mt * mt * x0 + 3 * mt * mt * t * c1x + 3 * mt * t * t * c2x + t * t * t * x1;
        const y = mt * mt * mt * y0 + 3 * mt * mt * t * c1y + 3 * mt * t * t * c2y + t * t * t * y1;
        pts.push({ x, y });
    }
    return pts;
}

function sampleEllipseArcSeg(cx, cy, rx, ry, startDeg, endDeg, steps = 96) {
    const pts = [];
    const sRad = (startDeg * Math.PI) / 180;
    const eRad = (endDeg * Math.PI) / 180;
    for (let i = 0; i <= steps; i++) {
        const a = sRad + (eRad - sRad) * (i / steps);
        pts.push({
            x: cx + rx * Math.cos(a),
            y: cy + ry * Math.sin(a)
        });
    }
    return pts;
}

function joinStrokeSegments(...segments) {
    const merged = [];
    segments.forEach(seg => {
        seg.forEach((pt, idx) => {
            if (merged.length > 0 && idx === 0) {
                const prev = merged[merged.length - 1];
                if (Math.hypot(pt.x - prev.x, pt.y - prev.y) < 0.5) return;
            }
            merged.push(pt);
        });
    });
    return merged;
}

function resampleUniformStroke(rawPts, stepPx = 3.8) {
    if (!rawPts.length) return [];
    const cumLen = [0];
    for (let i = 1; i < rawPts.length; i++) {
        const d = Math.hypot(rawPts[i].x - rawPts[i - 1].x, rawPts[i].y - rawPts[i - 1].y);
        cumLen.push(cumLen[i - 1] + d);
    }
    const totalLen = cumLen[cumLen.length - 1];
    const count = Math.max(17, Math.round(totalLen / stepPx));
    const out = [];
    let segIdx = 0;

    for (let k = 0; k <= count; k++) {
        const targetDist = (totalLen * k) / count;
        while (segIdx < cumLen.length - 2 && cumLen[segIdx + 1] < targetDist) {
            segIdx++;
        }
        const segStart = cumLen[segIdx];
        const segSpan = Math.max(0.0001, cumLen[segIdx + 1] - segStart);
        const t = Math.min(1, Math.max(0, (targetDist - segStart) / segSpan));
        const p0 = rawPts[segIdx];
        const p1 = rawPts[segIdx + 1] || p0;
        out.push({
            x: p0.x + (p1.x - p0.x) * t,
            y: p0.y + (p1.y - p0.y) * t,
            angle: 0
        });
    }

    for (let i = 0; i < out.length; i++) {
        const a = i < out.length - 1 ? out[i] : out[i - 1];
        const b = i < out.length - 1 ? out[i + 1] : out[i];
        out[i].angle = Math.atan2(b.y - a.y, b.x - a.x);
    }
    return out;
}

function buildSingleDigitRawStrokes(digit) {
    switch (digit) {
        case 0:
            // Số 0: 1 nét oval khép kín ngược chiều kim đồng hồ từ chấm xanh đỉnh trên (Lesson 18)
            return [sampleEllipseArcSeg(160, 125, 50, 87, -90, -450)];
        case 1:
            return [
                sampleLineSeg(122, 82, 168, 38),
                sampleLineSeg(168, 38, 168, 212)
            ];
        case 2: {
            const endArcX = 158 + 44 * Math.cos((26 * Math.PI) / 180);
            const endArcY = 78 + 40 * Math.sin((26 * Math.PI) / 180);
            return [
                joinStrokeSegments(
                    sampleEllipseArcSeg(158, 78, 44, 40, -162, 26),
                    sampleCubicSeg(endArcX, endArcY, 186, 126, 146, 174, 114, 212),
                    sampleLineSeg(114, 212, 208, 212)
                )
            ];
        }
        case 3:
            return [
                joinStrokeSegments(
                    sampleEllipseArcSeg(156, 81, 42, 43, -148, 90),
                    sampleEllipseArcSeg(156, 168, 46, 44, -90, 152)
                )
            ];
        case 4:
            return [
                joinStrokeSegments(
                    sampleLineSeg(178, 38, 108, 156),
                    sampleLineSeg(108, 156, 214, 156)
                ),
                sampleLineSeg(178, 38, 178, 212)
            ];
        case 5: {
            const joinX = 158 + 48 * Math.cos((-135 * Math.PI) / 180);
            const joinY = 164 + 48 * Math.sin((-135 * Math.PI) / 180);
            return [
                joinStrokeSegments(
                    sampleLineSeg(128, 38, joinX, joinY),
                    sampleEllipseArcSeg(158, 164, 48, 48, -135, 150)
                ),
                sampleLineSeg(128, 38, 204, 38)
            ];
        }
        case 6:
            return [
                joinStrokeSegments(
                    sampleCubicSeg(196, 56, 172, 26, 114, 54, 114, 164),
                    sampleEllipseArcSeg(160, 164, 46, 48, 180, -168)
                )
            ];
        case 7:
            return [
                joinStrokeSegments(
                    sampleLineSeg(112, 38, 208, 38),
                    sampleLineSeg(208, 38, 142, 212)
                )
            ];
        case 8:
            return [
                joinStrokeSegments(
                    sampleEllipseArcSeg(160, 81.5, 41, 43.5, -90, -270),
                    sampleEllipseArcSeg(160, 168.5, 46, 43.5, -90, 270),
                    sampleEllipseArcSeg(160, 81.5, 41, 43.5, 90, -90)
                )
            ];
        case 9:
            return [
                joinStrokeSegments(
                    sampleEllipseArcSeg(158, 82, 46, 44, 0, -360),
                    sampleLineSeg(204, 82, 204, 156),
                    sampleEllipseArcSeg(160, 156, 44, 56, 0, 142)
                )
            ];
        default:
            return [sampleLineSeg(160, 38, 160, 212)];
    }
}

function transformRawStrokesX(rawStrokes, scaleX, targetCenterX) {
    const srcCenter = 160;
    return rawStrokes.map(seg =>
        seg.map(pt => ({
            x: targetCenterX + (pt.x - srcCenter) * scaleX,
            y: pt.y
        }))
    );
}

function getNumberStrokeDigitSplit(num) {
    const n = Number(num);
    if (!Number.isInteger(n) || n < 10 || n > 20) return null;
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    const tensStrokeCount = buildSingleDigitRawStrokes(tens).length;
    return { tens, ones, splitIndex: tensStrokeCount };
}

function buildVnLetterRawStrokes(letter) {
    const ch = String(letter || '').trim().toLowerCase();
    // Khung ô li Tiếng Việt: đường trên (34), thân chữ x-height (102), đường đậm (186), nét khuyết dưới (232)
    const aOval = () => sampleEllipseArcSeg(148, 144, 34, 42, -32, -392);
    const aStem = () => joinStrokeSegments(
        sampleLineSeg(182, 102, 182, 174),
        sampleCubicSeg(182, 174, 182, 186, 190, 188, 198, 184)
    );
    const eMain = () => joinStrokeSegments(
        sampleLineSeg(126, 144, 196, 144),
        sampleEllipseArcSeg(160, 144, 36, 42, 0, -318)
    );
    const oMain = () => sampleEllipseArcSeg(160, 144, 40, 42, -90, -450);
    const uLeft = () => joinStrokeSegments(
        sampleLineSeg(126, 102, 126, 154),
        sampleCubicSeg(126, 154, 126, 192, 186, 192, 186, 154)
    );
    const uRight = () => sampleLineSeg(186, 102, 186, 186);
    const hatAt = (cx) => joinStrokeSegments(
        sampleLineSeg(cx - 22, 86, cx, 62),
        sampleLineSeg(cx, 62, cx + 22, 86)
    );
    const bellyRight = () => joinStrokeSegments(
        sampleCubicSeg(124, 122, 140, 96, 198, 98, 198, 144),
        sampleCubicSeg(198, 144, 198, 190, 140, 192, 124, 168)
    );

    switch (ch) {
        case 'a':
            return [aOval(), aStem()];
        case 'ă':
            return [
                aOval(),
                aStem(),
                sampleCubicSeg(126, 70, 136, 90, 160, 90, 170, 70)
            ];
        case 'â':
            return [aOval(), aStem(), hatAt(148)];
        case 'b':
            return [sampleLineSeg(124, 36, 124, 186), bellyRight()];
        case 'c':
            return [sampleEllipseArcSeg(164, 144, 40, 42, -40, -320)];
        case 'd':
            return [aOval(), sampleLineSeg(182, 38, 182, 186)];
        case 'đ':
            return [aOval(), sampleLineSeg(182, 38, 182, 186), sampleLineSeg(160, 66, 206, 66)];
        case 'e':
            return [eMain()];
        case 'ê':
            return [eMain(), hatAt(160)];
        case 'g':
            return [
                aOval(),
                joinStrokeSegments(
                    sampleLineSeg(182, 102, 182, 196),
                    sampleCubicSeg(182, 196, 182, 232, 134, 236, 120, 214)
                )
            ];
        case 'h':
            return [
                sampleLineSeg(124, 36, 124, 186),
                joinStrokeSegments(
                    sampleCubicSeg(124, 132, 130, 96, 194, 96, 194, 136),
                    sampleLineSeg(194, 136, 194, 186)
                )
            ];
        case 'i':
            return [
                sampleLineSeg(160, 102, 160, 186),
                sampleEllipseArcSeg(160, 68, 8, 8, -90, 270, 32)
            ];
        case 'k':
            return [
                sampleLineSeg(124, 36, 124, 186),
                joinStrokeSegments(
                    sampleLineSeg(194, 102, 126, 146),
                    sampleLineSeg(126, 146, 198, 186)
                )
            ];
        case 'l':
            return [
                joinStrokeSegments(
                    sampleLineSeg(158, 36, 158, 174),
                    sampleCubicSeg(158, 174, 158, 186, 168, 188, 178, 184)
                )
            ];
        case 'm':
            return [
                sampleLineSeg(90, 102, 90, 186),
                joinStrokeSegments(
                    sampleCubicSeg(90, 132, 96, 98, 160, 98, 160, 136),
                    sampleLineSeg(160, 136, 160, 186)
                ),
                joinStrokeSegments(
                    sampleCubicSeg(160, 132, 166, 98, 230, 98, 230, 136),
                    sampleLineSeg(230, 136, 230, 186)
                )
            ];
        case 'n':
            return [
                sampleLineSeg(124, 102, 124, 186),
                joinStrokeSegments(
                    sampleCubicSeg(124, 132, 130, 96, 194, 96, 194, 136),
                    sampleLineSeg(194, 136, 194, 186)
                )
            ];
        case 'o':
            return [oMain()];
        case 'ô':
            return [oMain(), hatAt(160)];
        case 'ơ':
            return [
                sampleEllipseArcSeg(154, 144, 38, 42, -90, -450),
                sampleCubicSeg(186, 104, 212, 90, 224, 114, 198, 128)
            ];
        case 'p':
            return [sampleLineSeg(124, 102, 124, 230), bellyRight()];
        case 'q':
            return [aOval(), sampleLineSeg(182, 102, 182, 230)];
        case 'r':
            return [
                sampleLineSeg(136, 102, 136, 186),
                sampleCubicSeg(136, 134, 144, 100, 174, 98, 194, 110)
            ];
        case 's':
            return [
                joinStrokeSegments(
                    sampleCubicSeg(188, 114, 174, 96, 126, 98, 126, 122),
                    sampleCubicSeg(126, 122, 126, 144, 194, 144, 194, 166),
                    sampleCubicSeg(194, 166, 194, 190, 142, 192, 124, 174)
                )
            ];
        case 't':
            return [
                joinStrokeSegments(
                    sampleLineSeg(156, 52, 156, 168),
                    sampleCubicSeg(156, 168, 156, 188, 176, 190, 190, 182)
                ),
                sampleLineSeg(128, 102, 188, 102)
            ];
        case 'u':
            return [uLeft(), uRight()];
        case 'ư':
            return [
                uLeft(),
                uRight(),
                sampleCubicSeg(188, 102, 214, 88, 224, 112, 198, 124)
            ];
        case 'v':
            return [
                joinStrokeSegments(
                    sampleLineSeg(118, 102, 160, 186),
                    sampleLineSeg(160, 186, 202, 102)
                )
            ];
        case 'x':
            return [
                sampleLineSeg(122, 102, 198, 186),
                sampleLineSeg(198, 102, 122, 186)
            ];
        case 'y':
            return [
                sampleLineSeg(124, 102, 160, 182),
                sampleLineSeg(196, 102, 134, 230)
            ];
        default:
            return [aOval(), aStem()];
    }
}

function buildNumberStrokes(num) {
    let rawStrokes = [];

    // Hỗ trợ 29 chữ cái Tiếng Việt in thường (Sprint VN-6)
    if (isTraceableVnLetter(num)) {
        rawStrokes = buildVnLetterRawStrokes(num);
        return rawStrokes.map(pts => resampleUniformStroke(pts, 3.6));
    }

    // Hỗ trợ ký hiệu toán học mở rộng (+, -, =, ≠)
    if (num === '+') {
        rawStrokes = [
            sampleLineSeg(160, 62, 160, 188),
            sampleLineSeg(97, 125, 223, 125)
        ];
        return rawStrokes.map(pts => resampleUniformStroke(pts, 3.8));
    }
    if (num === '-') {
        rawStrokes = [sampleLineSeg(96, 125, 224, 125)];
        return rawStrokes.map(pts => resampleUniformStroke(pts, 3.8));
    }
    if (num === '=') {
        rawStrokes = [
            sampleLineSeg(96, 102, 224, 102),
            sampleLineSeg(96, 148, 224, 148)
        ];
        return rawStrokes.map(pts => resampleUniformStroke(pts, 3.8));
    }
    if (num === '≠') {
        rawStrokes = [
            sampleLineSeg(96, 102, 224, 102),
            sampleLineSeg(96, 148, 224, 148),
            sampleLineSeg(198, 62, 122, 188)
        ];
        return rawStrokes.map(pts => resampleUniformStroke(pts, 3.8));
    }

    const n = Number(num);
    if (Number.isInteger(n) && n >= 0 && n <= 9) {
        rawStrokes = buildSingleDigitRawStrokes(n);
    } else if (n === 10) {
        rawStrokes = [
            sampleLineSeg(56, 86, 102, 38),
            sampleLineSeg(102, 38, 102, 212),
            sampleEllipseArcSeg(214, 125, 50, 87, -90, -450)
        ];
    } else if (Number.isInteger(n) && n >= 11 && n <= 20) {
        const tens = Math.floor(n / 10);
        const ones = n % 10;
        const leftRaw = tens === 1
            ? [sampleLineSeg(56, 84, 100, 38), sampleLineSeg(100, 38, 100, 212)]
            : transformRawStrokesX(buildSingleDigitRawStrokes(tens), 0.86, 94);
        const rightCenterX = ones === 1 ? 214 : 220;
        const rightRaw = transformRawStrokesX(buildSingleDigitRawStrokes(ones), 0.88, rightCenterX);
        rawStrokes = [...leftRaw, ...rightRaw];
    } else {
        rawStrokes = [sampleLineSeg(160, 38, 160, 212)];
    }
    return rawStrokes.map(pts => resampleUniformStroke(pts, 3.8));
}

/* =========================================================================
 * 7. BƯỚC 2: BẢNG TẬP VIẾT SỐ THEO CHỈ DẪN & CHUYỂN TIẾP HÀNG ĐỢI
 * ========================================================================= */
function openNumberTracingStep(targetNum) {
    switchStepView('trace');

    traceState.targetNumber = targetNum;
    traceState.strokes = buildNumberStrokes(targetNum);
    traceState.strokeIndex = 0;
    traceState.progressIdx = 0;
    traceState.isDrawing = false;
    traceState.activePointerId = null;
    traceState.lastPointerPos = null;
    traceState.demoFloatIdx = 0;
    traceState.lastTouchTime = performance.now() - 2500;
    traceState.completedAll = false;
    traceState.particles = [];
    traceState.miniConfetti = [];
    traceState.active = true;

    updateTracingHeaderUI();
    resizeTracingCanvas();
    requestAnimationFrame(() => {
        resizeTracingCanvas();
    });
}

function updateTracingHeaderUI() {
    const num = traceState.targetNumber;
    const isLetter = isTraceableVnLetter(num);
    const labelText = formatTraceTargetLabel(num);
    const total = traceState.strokes.length;
    const cur = Math.min(total, traceState.strokeIndex + 1);

    const promptEl = document.getElementById('tracePromptText');
    const badgeEl = document.getElementById('strokeBadgeText');
    const currentTask = (typeof state !== 'undefined' && state.queue && state.queue[0]) ? state.queue[0] : null;

    if (traceState.completedAll) {
        if (currentTask && currentTask.encounterType === 'witch') {
            promptEl.textContent = `🧙‍♀️✨ Phá tan bùa phép rồi! Bé viết ${labelText} siêu giỏi!`;
        } else if (currentTask && currentTask.encounterType === 'hazard') {
            const hCfg = getSpecialHazardConfig(currentTask.hazardKey);
            promptEl.textContent = `${hCfg.icon} Vượt qua ${hCfg.name} rồi! Bé viết ${labelText} giỏi quá! 🌟`;
        } else {
            promptEl.textContent = `Bé viết ${labelText} giỏi quá! 🌟`;
        }
        badgeEl.textContent = 'Hoàn thành ✓';
        badgeEl.className = 'shrink-0 bg-[#DCFCE7] border-2 border-[#4ADE80] text-[#15803D] text-[11px] sm:text-xs font-bold px-2.5 py-0.5 rounded-xl';
        return;
    }

    badgeEl.className = 'shrink-0 bg-white border-2 border-[#ff9ebb] text-[#7A2E4D] text-[11px] sm:text-xs font-bold px-2.5 py-0.5 rounded-xl shadow-sm';
    syncTracingDotModeBtnUI();

    if (traceState.dotOnlyMode) {
        promptEl.textContent = `🟢 Tự viết từ chấm xanh: Bé nhớ nét và viết ${labelText} nhé!`;
        badgeEl.textContent = total === 1 ? '1 nét' : `Nét ${cur} / ${total}`;
        return;
    }

    const splitInfo = isLetter ? null : getNumberStrokeDigitSplit(num);
    if (splitInfo) {
        if (traceState.strokeIndex < splitInfo.splitIndex) {
            promptEl.textContent = `✍️ Viết số ${num}: Bé viết chữ số ${splitInfo.tens} bên trái trước nhé!`;
            badgeEl.textContent = `Nét ${cur} / ${total}`;
        } else {
            promptEl.textContent = `✍️ Tiếp theo: Bé viết chữ số ${splitInfo.ones} bên phải nhé!`;
            badgeEl.textContent = `Nét ${cur} / ${total}`;
        }
    } else if (currentTask && currentTask.encounterType === 'witch') {
        promptEl.textContent = `🪄 Bé tô ${labelText} thật đẹp để phá khiên cuối đuổi Phù Thủy nhé!`;
        badgeEl.textContent = total === 1 ? '1 nét liền' : `Nét ${cur} / ${total}`;
    } else if (currentTask && currentTask.encounterType === 'hazard') {
        const hCfg = getSpecialHazardConfig(currentTask.hazardKey);
        promptEl.textContent = `${hCfg.icon} Bé tô ${labelText} để vượt qua ${hCfg.name} nhé!`;
        badgeEl.textContent = total === 1 ? '1 nét liền' : `Nét ${cur} / ${total}`;
    } else {
        promptEl.textContent = `✍️ Bé tô theo mũi tên để viết ${labelText} nhé!`;
        badgeEl.textContent = total === 1 ? '1 nét liền' : `Nét ${cur} / ${total}`;
    }
}

function syncTracingDotModeBtnUI() {
    const btn = document.getElementById('btnToggleDotMode');
    if (!btn) return;
    if (traceState.dotOnlyMode) {
        const isPrince = state.characterKey === 'prince_dog';
        btn.className = isPrince
            ? 'trace-action-btn flex-1 max-w-[155px] py-2 px-2.5 rounded-2xl bg-[#EFF6FF] active:bg-[#DBEAFE] border-2 border-[#3B82F6] text-[#1D4ED8] font-bold text-xs sm:text-sm flex items-center justify-center gap-1 shadow-sm transition'
            : 'trace-action-btn flex-1 max-w-[155px] py-2 px-2.5 rounded-2xl bg-[#FFF0F5] active:bg-[#FFE3EC] border-2 border-[#FF5C8A] text-[#C9184A] font-bold text-xs sm:text-sm flex items-center justify-center gap-1 shadow-sm transition';
        btn.innerHTML = '<span>✍️</span><span>Hiện nét mờ</span>';
    } else {
        btn.className = 'trace-action-btn flex-1 max-w-[155px] py-2 px-2.5 rounded-2xl bg-[#ECFDF5] active:bg-[#D1FAE5] border-2 border-[#6EE7B7] text-[#047857] font-bold text-xs sm:text-sm flex items-center justify-center gap-1 shadow-sm transition';
        btn.innerHTML = '<span>🟢</span><span>Tự viết chấm</span>';
    }
}

function toggleTracingDotMode() {
    if (!traceState.active || traceState.completedAll) return;
    traceState.dotOnlyMode = !traceState.dotOnlyMode;
    traceState.lastTouchTime = performance.now();
    updateTracingHeaderUI();
    SoundFX.playCountChime(traceState.dotOnlyMode ? 6 : 4);
    speakVietnamese(
        traceState.dotOnlyMode
            ? `Chế độ tự viết từ dấu chấm xanh! Bé đặt tay vào chấm xanh để viết ${formatTraceTargetSpeech(traceState.targetNumber)} nhé!`
            : `Đã bật lại nét đứt và mũi tên hướng dẫn!`
    );
}

function replayTracingDemo() {
    if (!traceState.active || traceState.completedAll) return;
    traceState.isDrawing = false;
    traceState.demoFloatIdx = traceState.progressIdx;
    traceState.lastTouchTime = performance.now() - 2500;
    SoundFX.playCountChime(4);
    speakVietnamese('Bé nhìn tay mẫu kéo theo mũi tên nhé!');
}

function resetCurrentTracing() {
    if (!traceState.active || traceState.completedAll) return;
    traceState.strokeIndex = 0;
    traceState.progressIdx = 0;
    traceState.isDrawing = false;
    traceState.activePointerId = null;
    traceState.demoFloatIdx = 0;
    traceState.lastTouchTime = performance.now() - 2500;
    traceState.particles = [];
    traceState.miniConfetti = [];
    updateTracingHeaderUI();
    SoundFX.playCountChime(2);
}

let tracingResizeObserver = null;

function resizeTracingCanvas() {
    const wrap = document.getElementById('tracingCanvasWrap');
    const canvas = document.getElementById('tracingCanvas');
    if (!wrap || !canvas) return;

    const rect = wrap.getBoundingClientRect();
    // Thoát an toàn khi khung đang ẩn để tránh chia 0 hoặc tạo giá trị NaN
    if (rect.width < 10 || rect.height < 10) return;

    const w = Math.max(220, Math.floor(rect.width));
    const h = Math.max(150, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    traceState.cssWidth = w;
    traceState.cssHeight = h;

    // Canh giữa khung chữ số 320x250 vào trong khung viết có khoảng đệm thoải mái
    const pad = Math.min(20, Math.max(12, Math.floor(Math.min(w, h) * 0.045)));
    const scaleX = (w - pad * 2) / TRACE_VIRTUAL_W;
    const scaleY = (h - pad * 2) / TRACE_VIRTUAL_H;
    traceState.scale = Math.max(0.2, Math.min(scaleX, scaleY));
    traceState.offsetX = (w - TRACE_VIRTUAL_W * traceState.scale) / 2;
    traceState.offsetY = (h - TRACE_VIRTUAL_H * traceState.scale) / 2;
}

// Đổi tọa độ chạm màn hình sang tọa độ chuẩn 320 x 250
function clientToVirtualPos(clientX, clientY) {
    const canvas = document.getElementById('tracingCanvas');
    const rect = canvas.getBoundingClientRect();
    const cx = clientX - rect.left;
    const cy = clientY - rect.top;
    return {
        x: (cx - traceState.offsetX) / traceState.scale,
        y: (cy - traceState.offsetY) / traceState.scale
    };
}

// Khoảng cách ngắn nhất từ điểm P đến đoạn thẳng AB (giúp kéo ngón tay nhanh không bị đứt quãng)
function distPointToSegment(px, py, ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const lenSq = dx * dx + dy * dy;
    if (lenSq < 0.0001) return Math.hypot(px - ax, py - ay);
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function spawnTraceParticles(vx, vy, count = 3) {
    const colors = getActiveCharacterConfig().tracingColors.particles;
    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 18 + Math.random() * 48;
        traceState.particles.push({
            x: vx + (Math.random() - 0.5) * 10,
            y: vy + (Math.random() - 0.5) * 10,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 12,
            size: 4 + Math.random() * 4.5,
            life: 1,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}

// Pháo giấy mini bung nở chúc mừng ngay trên bảng tập viết khi viết xong chữ số
function spawnMiniTracingConfetti() {
    const colors = getActiveCharacterConfig().tracingColors.confetti;
    for (let i = 0; i < 42; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.5;
        const speed = 65 + Math.random() * 140;
        traceState.miniConfetti.push({
            x: TRACE_VIRTUAL_W / 2 + (Math.random() - 0.5) * 80,
            y: TRACE_VIRTUAL_H / 2 + 10,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 35,
            w: 6 + Math.random() * 5,
            h: 4 + Math.random() * 4,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 10,
            life: 1.15,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}

function initTracingPointerEvents() {
    const canvas = document.getElementById('tracingCanvas');
    if (!canvas) return;

    const BASE_HIT_RADIUS = 34;
    const FORWARD_WINDOW = 8;

    canvas.addEventListener('pointerdown', (e) => {
        if (!traceState.active || traceState.completedAll) return;
        e.preventDefault();
        SoundFX.init();

        const hitRadius = traceState.dotOnlyMode ? 44 : BASE_HIT_RADIUS;
        const pos = clientToVirtualPos(e.clientX, e.clientY);
        const stroke = traceState.strokes[traceState.strokeIndex];
        if (!stroke || !stroke.length) return;

        const curTarget = stroke[traceState.progressIdx];
        const dist = Math.hypot(pos.x - curTarget.x, pos.y - curTarget.y);

        if (dist <= hitRadius + 10) {
            // Ẩn ngay bàn tay mẫu khi bé đặt tay xuống viết
            traceState.isDrawing = true;
            traceState.activePointerId = e.pointerId;
            traceState.lastPointerPos = pos;
            traceState.lastTouchTime = performance.now();
            try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
            advanceStrokeProgress(pos, pos, hitRadius, 2, 1);
        } else {
            traceState.demoFloatIdx = traceState.progressIdx;
            traceState.lastTouchTime = performance.now() - 2500;
        }
    }, { passive: false });

    canvas.addEventListener('pointermove', (e) => {
        if (!traceState.active || !traceState.isDrawing || traceState.completedAll) return;
        if (traceState.activePointerId !== null && e.pointerId !== traceState.activePointerId) return;
        e.preventDefault();

        const hitRadius = traceState.dotOnlyMode ? 44 : BASE_HIT_RADIUS;
        const pos = clientToVirtualPos(e.clientX, e.clientY);
        const prev = traceState.lastPointerPos || pos;
        traceState.lastTouchTime = performance.now();

        advanceStrokeProgress(prev, pos, hitRadius, FORWARD_WINDOW, 2);
        traceState.lastPointerPos = pos;
    }, { passive: false });

    const finishPointer = (e) => {
        if (traceState.activePointerId !== null && e.pointerId !== traceState.activePointerId) return;
        traceState.isDrawing = false;
        traceState.activePointerId = null;
        traceState.lastPointerPos = null;
        traceState.lastTouchTime = performance.now();
        traceState.demoFloatIdx = traceState.progressIdx;
    };

    canvas.addEventListener('pointerup', finishPointer);
    canvas.addEventListener('pointercancel', finishPointer);

    // Tự động đo lại bảng tập viết ngay khi đổi kích thước khung hoặc xoay iPad Dọc <-> Ngang
    const wrap = document.getElementById('tracingCanvasWrap');
    if (wrap && typeof ResizeObserver !== 'undefined' && !tracingResizeObserver) {
        tracingResizeObserver = new ResizeObserver(() => {
            if (traceState.active) {
                requestAnimationFrame(resizeTracingCanvas);
            }
        });
        tracingResizeObserver.observe(wrap);
    }
}

function advanceStrokeProgress(prevPos, currPos, hitRadius, forwardWindow, maxPasses = 2) {
    const stroke = traceState.strokes[traceState.strokeIndex];
    if (!stroke || !stroke.length) return;

    let advanced = false;
    for (let pass = 0; pass < maxPasses; pass++) {
        const maxLook = Math.min(stroke.length - 1, traceState.progressIdx + forwardWindow);
        let bestIdx = traceState.progressIdx;

        for (let i = traceState.progressIdx + 1; i <= maxLook; i++) {
            const pt = stroke[i];
            const d = distPointToSegment(pt.x, pt.y, prevPos.x, prevPos.y, currPos.x, currPos.y);
            if (d <= hitRadius) {
                bestIdx = i;
            } else if (i > bestIdx + 2) {
                break;
            }
        }

        if (bestIdx > traceState.progressIdx) {
            traceState.progressIdx = bestIdx;
            advanced = true;
        } else {
            break;
        }
    }

    if (advanced) {
        const tip = stroke[traceState.progressIdx];
        spawnTraceParticles(tip.x, tip.y, 2);

        const now = performance.now();
        if (now - traceState.lastSparkleSoundAt > 85) {
            SoundFX.playTraceSparkle(traceState.progressIdx / stroke.length);
            traceState.lastSparkleSoundAt = now;
        }

        if (traceState.progressIdx >= stroke.length - 5) {
            completeCurrentStroke();
        }
    }
}

function completeCurrentStroke() {
    const stroke = traceState.strokes[traceState.strokeIndex];
    if (stroke && stroke.length) {
        const endPt = stroke[stroke.length - 1];
        spawnTraceParticles(endPt.x, endPt.y, 10);
    }

    traceState.isDrawing = false;
    traceState.activePointerId = null;
    traceState.lastPointerPos = null;

    if (traceState.strokeIndex < traceState.strokes.length - 1) {
        traceState.strokeIndex++;
        traceState.progressIdx = 0;
        traceState.demoFloatIdx = 0;
        traceState.lastTouchTime = performance.now() - 2500;
        SoundFX.playStrokeComplete();
        updateTracingHeaderUI();

        const splitInfo = isTraceableVnLetter(traceState.targetNumber) ? null : getNumberStrokeDigitSplit(traceState.targetNumber);
        if (splitInfo && traceState.strokeIndex === splitInfo.splitIndex) {
            speakVietnamese(`Giỏi lắm! Giờ bé viết tiếp chữ số ${splitInfo.ones} bên phải nhé!`);
        }
    } else {
        traceState.progressIdx = stroke.length - 1;
        traceState.completedAll = true;
        updateTracingHeaderUI();
        celebrateTracingComplete();
    }
}

// Hàm hoàn tất chặng dùng chung cho cả 2 nhánh: CÓ tập viết & KHÔNG tập viết (skipTracing)
function finalizeCompletedStage(options = {}) {
    state.isTransitioning = true;
    const didTrace = Boolean(options.didTrace);
    const targetNum = options.targetNum !== undefined ? options.targetNum : traceState.targetNumber;
    const wasInvalidated = state.isInvalidated;
    const hadMistakeInStage = Boolean(state.stageHasMistake || state.wrongCount > 0);
    const completedTask = state.queue[0] || null;
    const completedEncounterType = (completedTask && completedTask.encounterType) ? completedTask.encounterType : 'normal';
    const completedHazardKey = completedTask ? completedTask.hazardKey : null;

    triggerCatReaction('cheer');

    // Xử lý hiệu ứng đánh bại Phù Thủy hoặc hóa giải Vật Cản Đặc Biệt
    let encounterBonusSpeech = null;
    let encounterSuccessBanner = null;
    if (completedEncounterType === 'witch' && typeof resolveWitchDefeatOnTraceComplete === 'function') {
        const res = resolveWitchDefeatOnTraceComplete(completedTask, wasInvalidated);
        if (res) {
            encounterBonusSpeech = res.speech || null;
            encounterSuccessBanner = res.banner || null;
        }
    } else if (completedEncounterType === 'hazard' && typeof resolveHazardClearOnTraceComplete === 'function') {
        const res = resolveHazardClearOnTraceComplete(completedTask, wasInvalidated);
        if (res) {
            encounterBonusSpeech = res.speech || null;
            encounterSuccessBanner = res.banner || null;
        }
    } else if (didTrace) {
        SoundFX.playCorrectFanfare();
    }

    if (didTrace) {
        speakVietnamese(encounterBonusSpeech || `Bé viết ${formatTraceTargetSpeech(targetNum)} giỏi quá!`);
    } else if (encounterBonusSpeech) {
        speakVietnamese(encounterBonusSpeech, { queue: true });
        if (encounterSuccessBanner && typeof setFeedback === 'function') {
            setFeedback(encounterSuccessBanner, 'success');
        }
    }

    // Lấy câu vừa hoàn thành ra khỏi đầu hàng đợi
    state.queue.shift();

    let nextBannerMessage = null;
    if (!wasInvalidated) {
        // Câu hợp lệ: cộng điểm tiến độ chính thức, Lâu Đài tiến gần lại!
        state.validCompleted++;
        const earnedStars = state.wrongCount === 0 ? 3 : (state.wrongCount === 1 ? 2 : 1);
        state.stars += earnedStars;
        renderProgressTrack(false);
    } else {
        // Câu bị sai quá giới hạn: không cộng điểm tiến độ, Lâu Đài giữ nguyên khoảng cách!
        renderProgressTrack(false);
        nextBannerMessage = state.difficultyKey === 'perfect'
            ? `💎 Cố lên nhé! Hoàn thành nốt vòng này rồi mình chinh phục tiếp nào!`
            : `🐾 Nhớ kĩ bài vừa rồi để lát làm lại ở cuối nhé!`;
    }

    const waitMs = options.waitMs !== undefined
        ? options.waitMs
        : (didTrace
            ? (completedEncounterType === 'witch' ? 2350 : 2200)
            : (completedEncounterType === 'witch' ? 1950 : 1450));

    scheduleGameTimeout(() => {
        openRewardPickerAfterTrace({
            wasInvalidated,
            hadMistakeInStage,
            targetNum,
            nextBannerMessage,
            completedEncounterType,
            completedHazardKey,
            encounterSuccessBanner,
            didTrace
        });
    }, waitMs);
}

function celebrateTracingComplete() {
    state.isTransitioning = true;
    const targetNum = traceState.targetNumber;

    // Tung pháo giấy mini & sao lấp lánh ngay trên bảng tập viết
    traceState.strokes.forEach(st => {
        for (let i = 0; i < st.length; i += 7) {
            spawnTraceParticles(st[i].x, st[i].y, 2);
        }
    });
    spawnMiniTracingConfetti();

    finalizeCompletedStage({ didTrace: true, targetNum });
}

/* =========================================================================
 * 8. VẼ CANVAS TẬP VIẾT SỐ, MŨI TÊN CHỈ HƯỚNG, BÀN TAY "👆" & PHÁO GIẤY MINI
 * ========================================================================= */
function strokePolylinePath(ctx, pts, endIdx) {
    const limit = endIdx !== undefined ? Math.min(pts.length - 1, endIdx) : pts.length - 1;
    if (limit < 0) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    if (limit === 0) {
        ctx.lineTo(pts[0].x + 0.1, pts[0].y + 0.1);
    } else {
        for (let i = 1; i <= limit; i++) {
            ctx.lineTo(pts[i].x, pts[i].y);
        }
    }
    ctx.stroke();
}

function drawDirectionalArrows(ctx, pts, fromIdx) {
    const tColors = getActiveCharacterConfig().tracingColors;
    ctx.save();
    ctx.strokeStyle = tColors.activeDash || '#FF7597';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Vẽ các mũi tên nhỏ dọc theo phần rãnh chưa tô để chỉ rõ chiều viết
    for (let i = Math.max(8, fromIdx + 8); i < pts.length - 6; i += 13) {
        const p = pts[i];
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
}

function drawStarShape(ctx, cx, cy, outerR, innerR, fillStyle, strokeStyle) {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (Math.PI * i) / 5 - Math.PI / 2;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
    if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = 2;
        ctx.stroke();
    }
    ctx.restore();
}

function updateAndRenderTracingCanvas(timestamp, dt) {
    const canvas = document.getElementById('tracingCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = canvas.width / Math.max(1, traceState.cssWidth);

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, traceState.cssWidth, traceState.cssHeight);

    ctx.translate(traceState.offsetX, traceState.offsetY);
    ctx.scale(traceState.scale, traceState.scale);

    const tColors = getActiveCharacterConfig().tracingColors;
    const isVnLetter = isTraceableVnLetter(traceState.targetNumber);
    const wUpcomingOuter = isVnLetter ? 32 : 42;
    const wUpcomingInner = isVnLetter ? 26 : 36;
    const wActiveOuter = isVnLetter ? 34 : 44;
    const wActiveInner = isVnLetter ? 28 : 38;
    const wBrushMain = isVnLetter ? 28 : 38;
    const wBrushCore = isVnLetter ? 5.5 : 7.5;
    const wBrushCoreActive = isVnLetter ? 5 : 7;

    // 1. Dòng kẻ ô li vở tập viết (4 dòng chuẩn chữ cái Tiếng Việt hoặc 3 dòng chữ số Math K)
    ctx.save();
    ctx.strokeStyle = tColors.upcomingDash;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    (isVnLetter ? [34, 102, 232] : [38, 125]).forEach(y => {
        ctx.beginPath();
        ctx.moveTo(18, y);
        ctx.lineTo(TRACE_VIRTUAL_W - 18, y);
        ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.strokeStyle = tColors.activeOuter;
    ctx.lineWidth = 2;
    const baselineY = isVnLetter ? 186 : 212;
    ctx.beginPath();
    ctx.moveTo(18, baselineY);
    ctx.lineTo(TRACE_VIRTUAL_W - 18, baselineY);
    ctx.stroke();
    ctx.restore();

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // 2. Các nét sắp tới (mờ dịu — ẩn đi nếu đang bật chế độ Tự viết từ chấm xanh như sách Math K)
    if (!traceState.dotOnlyMode) {
        for (let s = traceState.strokeIndex + 1; s < traceState.strokes.length; s++) {
            const st = traceState.strokes[s];
            ctx.strokeStyle = tColors.upcomingOuter;
            ctx.lineWidth = wUpcomingOuter;
            strokePolylinePath(ctx, st);

            ctx.strokeStyle = tColors.upcomingInner;
            ctx.lineWidth = wUpcomingInner;
            strokePolylinePath(ctx, st);

            ctx.save();
            ctx.strokeStyle = tColors.upcomingDash;
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 6]);
            strokePolylinePath(ctx, st);
            ctx.restore();
        }
    }

    // 3. Rãnh nét đang viết kèm nét đứt & mũi tên chỉ chiều (chế độ chấm xanh chỉ hiện điểm kết thúc nhẹ)
    if (!traceState.completedAll && traceState.strokes[traceState.strokeIndex]) {
        const activeStroke = traceState.strokes[traceState.strokeIndex];

        if (!traceState.dotOnlyMode) {
            ctx.strokeStyle = tColors.activeOuter;
            ctx.lineWidth = wActiveOuter;
            strokePolylinePath(ctx, activeStroke);

            ctx.strokeStyle = tColors.activeInner;
            ctx.lineWidth = wActiveInner;
            strokePolylinePath(ctx, activeStroke);

            ctx.save();
            ctx.strokeStyle = tColors.activeDash;
            ctx.lineWidth = 2.2;
            ctx.setLineDash([6, 7]);
            strokePolylinePath(ctx, activeStroke);
            ctx.restore();

            drawDirectionalArrows(ctx, activeStroke, traceState.progressIdx);

            const endPt = activeStroke[activeStroke.length - 1];
            drawStarShape(ctx, endPt.x, endPt.y, 11, 5.2, '#FFD166', '#FFFFFF');
        }
    }

    // 4. Các nét đã viết hoàn thành (cọ theo chủ đề nhân vật)
    const finishedCount = traceState.completedAll ? traceState.strokes.length : traceState.strokeIndex;
    for (let s = 0; s < finishedCount; s++) {
        const st = traceState.strokes[s];
        ctx.save();
        if (traceState.completedAll) {
            ctx.shadowColor = tColors.strokeGlow;
            ctx.shadowBlur = 15 + 6 * Math.sin(timestamp * 0.006);
        }
        ctx.strokeStyle = tColors.strokeMain;
        ctx.lineWidth = wBrushMain;
        strokePolylinePath(ctx, st);

        ctx.shadowBlur = 0;
        ctx.strokeStyle = tColors.strokeCore;
        ctx.lineWidth = wBrushCore;
        strokePolylinePath(ctx, st);
        ctx.restore();
    }

    // 5. Vệt cọ rực rỡ đang kéo + Chấm tròn bắt đầu nhấp nháy + Bàn tay hướng dẫn 👆
    if (!traceState.completedAll && traceState.strokes[traceState.strokeIndex]) {
        const activeStroke = traceState.strokes[traceState.strokeIndex];

        if (traceState.progressIdx > 0) {
            ctx.strokeStyle = tColors.strokeMain;
            ctx.lineWidth = wBrushMain;
            strokePolylinePath(ctx, activeStroke, traceState.progressIdx);

            ctx.strokeStyle = tColors.strokeCoreActive;
            ctx.lineWidth = wBrushCoreActive;
            strokePolylinePath(ctx, activeStroke, traceState.progressIdx);
        }

        const curPt = activeStroke[traceState.progressIdx];
        const pulse = 1 + 0.16 * Math.sin(timestamp * 0.008);

        ctx.save();
        ctx.beginPath();
        ctx.arc(curPt.x, curPt.y, 19 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(52, 211, 153, 0.28)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(curPt.x, curPt.y, 13, 0, Math.PI * 2);
        ctx.fillStyle = '#10B981';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();

        if (traceState.progressIdx === 0) {
            ctx.fillStyle = '#FFFFFF';
            ctx.font = '700 13px Mali, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(traceState.strokeIndex + 1), curPt.x, curPt.y + 0.5);
        }
        ctx.restore();

        // Ẩn ngay 👆 khi bé đang viết; tự hiện lại nếu bé nhấc tay dừng quá 1.8 giây
        const idleMs = timestamp - traceState.lastTouchTime;
        if (!traceState.isDrawing && idleMs > 1800) {
            const speedPtsPerSec = 27;
            traceState.demoFloatIdx += speedPtsPerSec * dt;
            if (traceState.demoFloatIdx >= activeStroke.length + 10) {
                traceState.demoFloatIdx = traceState.progressIdx;
            }

            const clampedDemoIdx = Math.max(
                traceState.progressIdx,
                Math.min(activeStroke.length - 1, Math.floor(traceState.demoFloatIdx))
            );
            const handPt = activeStroke[clampedDemoIdx];

            if (clampedDemoIdx > traceState.progressIdx) {
                ctx.save();
                ctx.strokeStyle = 'rgba(255, 209, 102, 0.72)';
                ctx.lineWidth = 14;
                ctx.beginPath();
                ctx.moveTo(activeStroke[traceState.progressIdx].x, activeStroke[traceState.progressIdx].y);
                for (let k = traceState.progressIdx + 1; k <= clampedDemoIdx; k++) {
                    ctx.lineTo(activeStroke[k].x, activeStroke[k].y);
                }
                ctx.stroke();
                ctx.restore();
            }

            ctx.save();
            ctx.shadowColor = 'rgba(74, 44, 64, 0.28)';
            ctx.shadowBlur = 8;
            ctx.font = '32px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText('👆', handPt.x + 3, handPt.y - 2);
            ctx.restore();
        }
    }

    // 6. Hạt sao lấp lánh theo nét cọ
    for (let i = traceState.particles.length - 1; i >= 0; i--) {
        const p = traceState.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt * 1.65;
        if (p.life <= 0) {
            traceState.particles.splice(i, 1);
            continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        drawStarShape(ctx, p.x, p.y, p.size, p.size * 0.45, p.color, null);
        ctx.restore();
    }

    // 7. Pháo giấy mini chúc mừng khi hoàn thành tất cả các nét
    for (let i = traceState.miniConfetti.length - 1; i >= 0; i--) {
        const c = traceState.miniConfetti[i];
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.vy += 210 * dt;
        c.rot += c.vrot * dt;
        c.life -= dt * 1.05;
        if (c.life <= 0) {
            traceState.miniConfetti.splice(i, 1);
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
