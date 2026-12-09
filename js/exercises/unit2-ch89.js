/* =========================================================================
 * CÁC DẠNG BÀI TẬP UNIT 2 — CHẶNG 8, CHẶNG 9 & ĐÁNH GIÁ UNIT 2 (LESSONS 63–80)
 * Gồm 8 mode mới:
 *  1. counting_backward        (L65, L79)
 *  2. patterns_visual          (L66, L70)
 *  3. calendar_basic           (L72)
 *  4. bar_graphs               (L74, L76)
 *  5. estimating_quantity      (L76)
 *  6. vertical_addition_domino (L77, L79, L80)
 *  7. number_patterns          (L78)
 *  8. u2_assess_oral           (L79 Book p.158)
 * ========================================================================= */
(function () {
    if (typeof ExerciseRegistry === 'undefined') return;

    /* =====================================================================
     * 1. COUNTING BACKWARD — ĐẾM NGƯỢC 10 → 1 PHÓNG TÊN LỬA (L65, L79)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'counting_backward',
        unit: 2,
        stages: [8],
        icon: '🚀',
        shortTag: '🚀 Đếm ngược 10→1',
        title: 'Đếm ngược 10 → 1 Phóng Tên Lửa',
        subtitle: 'Thang đếm ngược tên lửa & hành tinh liền trước (L65)',
        desc: '🚀 Đếm ngược 10 → 1 (Lesson 65, 79): Điền thang đếm ngược phóng tàu con thoi từ 10 về 1 và tìm hành tinh số đứng ngay trước!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const stageId = ctx.task.stageId || '';
            const isU3Back20 = stageId.startsWith('u3_') || ctx.task.subModeHint === 'kite_countdown_20';
            const hint = ctx.task.subModeHint || null;
            const subMode = (hint && hint !== 'kite_countdown_20')
                ? hint
                : (ctx.compact ? 'planet_before' : (seed % 2 === 0 ? 'rocket_countdown' : 'planet_before'));

            if (subMode === 'rocket_countdown') {
                // Lesson 65 tr.130 (10->1) & Unit 3 Lesson 90/118 (Thả diều 20->11 / 20->1)!
                const fullDesc = isU3Back20
                    ? [20, 19, 18, 17, 16, 15, 14, 13, 12, 11]
                    : [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
                const blankPatterns = isU3Back20
                    ? [[19, 17, 15, 13, 11], [18, 16, 14, 12, 11], [19, 18, 16, 14, 12]]
                    : [[9, 7, 5, 3, 1], [8, 6, 4, 2, 1], [9, 8, 6, 4, 2], [9, 7, 5, 3, 2, 1]];
                const blanks = ctx.task.stageId === 'u2_assess'
                    ? [9, 8, 7, 6, 5, 4, 3, 2, 1]
                    : blankPatterns[Math.abs(seed) % blankPatterns.length];
                let filledIdx = ctx.singleAnswerMode ? blanks.length : 0;
                const launched = () => filledIdx >= blanks.length;
                ctx.setAnswerNum(blanks[0]);

                function renderRocket() {
                    ctx.setActionBar('');
                    const nextNeed = blanks[filledIdx];
                    const minChoice = isU3Back20 ? 11 : 1;
                    const maxChoice = isU3Back20 ? 20 : 10;
                    ctx.setQuestionSpeech(launched()
                        ? (isU3Back20 ? 'Hoan hô! Cánh diều đã bay vút lên bầu trời!' : 'Ba, hai, một... Phóng tên lửa lên bầu trời sao!')
                        : `Đếm ngược từ ${fullDesc[0]} về ${fullDesc[fullDesc.length - 1]}! Số tiếp theo điền vào dấu chấm hỏi là mấy?`);
                    ctx.setFeedback(
                        launched()
                            ? (isU3Back20 ? '🪁🌟 TUYỆT ĐỈNH! Cánh diều của Joe đã bay cao vút!' : '🚀🌌 VÚT! Tên lửa đã phóng lên vũ trụ thành công!')
                            : `${isU3Back20 ? '🪁 Thả diều đếm ngược 20 → 11 (L90)' : '🚀 Đếm ngược 10 → 1'} (${filledIdx}/${blanks.length}): Chọn số điền vào ô sáng!`,
                        'normal'
                    );

                    const filledSet = new Set(blanks.slice(0, filledIdx));
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="flex items-center justify-center gap-3">
                                <div class="text-4xl sm:text-5xl transition-transform duration-500 ${launched() ? '-translate-y-3 scale-110' : ''}">
                                    ${isU3Back20 ? (launched() ? '🪁✨' : '🪁') : (launched() ? '🚀✨' : '🚀')}
                                </div>
                                <div class="text-xs font-bold text-[#6D28D9] bg-[#F5F3FF] border border-[#DDD6FE] px-3 py-1 rounded-full">
                                    ${launched() ? (isU3Back20 ? '🌬️ Bay vút!' : '🔥 Đã cất cánh!') : `🔥 Tiến độ: ${Math.round((filledIdx / blanks.length) * 100)}%`}
                                </div>
                            </div>
                            <div class="w-full grid grid-cols-5 sm:grid-cols-10 gap-1 bg-[#0F172A] border-2 border-[#38BDF8] rounded-2xl p-2 shadow-inner">
                                ${fullDesc.map(n => {
                                    const isBlank = blanks.includes(n);
                                    const isFilled = !isBlank || filledSet.has(n);
                                    const isCurrent = !launched() && n === nextNeed;
                                    return `
                                        <div class="h-10 rounded-xl border-2 font-num text-base sm:text-lg flex items-center justify-center transition ${
                                            isCurrent ? 'bg-[#FEF08A] border-[#FACC15] text-[#854D0E] scale-110 shadow'
                                                : (isFilled ? (isBlank ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#1E293B] border-[#475569] text-[#E2E8F0]')
                                                    : 'bg-[#1E293B] border-dashed border-[#64748B] text-[#64748B]')
                                        }">${isFilled ? n : '?'}</div>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;

                    if (ctx.singleAnswerMode) {
                        ctx.hideKeypad();
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="rkOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">🚀 Tiếp tục!</button></div>`, (b) => {
                            b.querySelector('[data-act="rkOk"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                        });
                        return;
                    }

                    if (!launched()) {
                        const choices = ExerciseRegistry.buildSmartChoices(nextNeed, [nextNeed + 1, nextNeed - 1, nextNeed + 2, nextNeed - 2], 5, minChoice, maxChoice);
                        ctx.setKeypad(choices, (picked, btn) => {
                            if (picked === nextNeed) {
                                filledIdx++;
                                SoundFX.playCountChime(((20 - nextNeed) % 10) + 1);
                                if (ctx.scope === 'adventure') speakVietnamese(`${nextNeed}`);
                                renderRocket();
                                if (launched()) {
                                    ctx.onSolved({
                                        answerNum: fullDesc[fullDesc.length - 1],
                                        forceSkipTrace: true,
                                        speech: isU3Back20 ? 'Tuyệt vời! Bé đếm ngược từ 20 siêu mượt luôn!' : 'Tuyệt vời! Mười, chín, tám, bảy, sáu, năm, bốn, ba, hai, một... Phóng tên lửa!',
                                        banner: isU3Back20 ? '🪁🌟 Xuất sắc! Đếm ngược 20→11 thành công!' : '🚀🌟 Xuất sắc! Phóng tàu con thoi thành công!'
                                    });
                                }
                            } else {
                                ctx.onMistake({
                                    banner: `🚀 Đếm ngược lùi lại 1 bước từ ${nextNeed + 1} nhé!`,
                                    wrongPickLabel: `chọn ${picked}`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    } else {
                        ctx.hideKeypad();
                    }
                }
                return { render: renderRocket, revealSolvedState() { filledIdx = blanks.length; renderRocket(); } };
            }

            // 8.1B — Hành tinh / Cánh diều liền trước (L65: 2..10 & Unit 3 L90: 11..20)
            const refPool = isU3Back20 ? [17, 14, 19, 11, 15, 12, 20, 18, 16] : [10, 8, 6, 5, 3, 2, 9, 7, 4];
            const refN = refPool[Math.abs(seed) % refPool.length];
            const target = refN - 1;
            ctx.setAnswerNum(target);
            let solved = false;

            function renderPlanet() {
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Khi đếm ngược từ ${isU3Back20 ? 20 : 10} về 1, số nào đứng ngay trước số ${refN}?`);
                ctx.setFeedback(`${isU3Back20 ? '🪁 Diều số liền trước (L90)' : '🪐 Hành tinh liền trước (L65)'}: Số nào đứng ngay trước ${refN}?`, 'normal');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[380px] bg-gradient-to-r from-[#0F172A] via-[#1E1B4B] to-[#0F172A] border-2 border-[#818CF8] rounded-2xl p-3.5 flex items-center justify-center gap-3 shadow-inner">
                        <div class="w-16 h-16 rounded-full border-[3px] border-dashed ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-[#FACC15] text-[#854D0E]'} font-num text-3xl flex items-center justify-center shadow-lg">
                            ${solved ? target : '?'}
                        </div>
                        <span class="text-xl text-[#A5B4FC] font-bold">⬅️</span>
                        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-[#38BDF8] to-[#6366F1] border-[3px] border-[#E0E7FF] font-num text-3xl text-white flex items-center justify-center shadow-lg">
                            ${refN}
                        </div>
                    </div>
                `;
                const choices = ctx.singleAnswerMode ? [target] : ExerciseRegistry.buildSmartChoices(target, [refN + 1, target - 1, refN], 5, 0, Math.max(11, refN + 1));
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === target) {
                        solved = true;
                        btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                        renderPlanet();
                        ctx.onSolved({
                            answerNum: target,
                            speech: `Chính xác! Đếm ngược từ ${refN} là ${target}!`,
                            banner: `🪐🌟 Tuyệt vời! Liền trước ${refN} là ${target}!`
                        });
                    } else {
                        ctx.onMistake({ banner: `🪐 Đếm ngược lùi lại 1 bước từ ${refN} nhé!`, wrongBtnEl: btn });
                    }
                });
            }
            return { render: renderPlanet, revealSolvedState() { solved = true; renderPlanet(); } };
        }
    });

    /* =====================================================================
     * 2. PATTERNS VISUAL — QUY LUẬT LẶP MÀU SẮC & HÌNH DẠNG (L66, L70)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'patterns_visual',
        unit: 2,
        stages: [8],
        icon: '🎨',
        shortTag: '🎨 Quy luật Màu/Hình',
        title: 'Quy luật Lặp Màu sắc & Hình dạng',
        subtitle: 'Hoàn thiện chuỗi AB, ABC, ABB, AAB & tìm khối lặp (L66, L70)',
        desc: '🎨 Quy luật lặp (Lessons 66, 70): Tiếp tục dải chăn zigzag, hạt cườm màu sắc, hình học và tìm đúng Khối lặp cốt lõi (Repeating Unit)!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const TOKENS = {
                redC: { shape: 'circle', color: '#EF4444', name: 'Tròn đỏ' },
                blueC: { shape: 'circle', color: '#3B82F6', name: 'Tròn xanh' },
                yelC: { shape: 'circle', color: '#FACC15', name: 'Tròn vàng' },
                grnT: { shape: 'triangle', color: '#22C55E', name: 'Tam giác xanh' },
                purS: { shape: 'square', color: '#A855F7', name: 'Vuông tím' },
                pinkH: { shape: 'heart', color: '#EC4899', name: 'Tim hồng' },
                oraF: { shape: 'flower', color: '#F97316', name: 'Hoa cam' },
                skySt: { shape: 'star', color: '#0EA5E9', name: 'Sao xanh' }
            };
            const PATTERNS = (ctx.task.stageId === 'u3_s13')
                ? [
                    { type: 'Hình+Màu ABC', unit: ['pinkH', 'skySt', 'grnT'], palette: ['pinkH', 'skySt', 'grnT'] },
                    { type: 'Dây cờ AAB', unit: ['purS', 'purS', 'oraF'], palette: ['purS', 'oraF', 'yelC'] },
                    { type: 'Mũ tiệc ABB', unit: ['skySt', 'redC', 'redC'], palette: ['skySt', 'redC', 'grnT'] }
                ]
                : [
                    { type: 'AB', unit: ['redC', 'blueC'], palette: ['redC', 'blueC', 'yelC'] },
                    { type: 'ABC', unit: ['yelC', 'blueC', 'grnT'], palette: ['yelC', 'blueC', 'grnT'] },
                    { type: 'ABB', unit: ['blueC', 'oraF', 'oraF'], palette: ['blueC', 'oraF', 'pinkH'] },
                    { type: 'AAB', unit: ['pinkH', 'pinkH', 'yelC'], palette: ['pinkH', 'yelC', 'purS'] },
                    { type: 'AB', unit: ['grnT', 'skySt'], palette: ['grnT', 'skySt', 'purS'] }
                ];
            const pat = PATTERNS[Math.abs(seed) % PATTERNS.length];
            const subMode = ctx.compact
                ? 'pattern_complete'
                : (seed % 3 === 2 ? 'pattern_find_unit' : 'pattern_complete');

            if (subMode === 'pattern_find_unit') {
                // Lesson 70 tr.140: Tìm Khối lặp cốt lõi (Repeating Unit)
                const fullChain = [...pat.unit, ...pat.unit, ...pat.unit];
                const u = pat.unit;
                const d1 = u.length === 2 ? [u[0], u[0]] : [u[0], u[0], u[1]];
                const d2 = u.length === 2 ? [u[1], u[1]] : [u[2], u[1], u[2]];
                const options = ExerciseRegistry.seededShuffle([
                    { id: 'ok', arr: u, isRight: true },
                    { id: 'd1', arr: d1, isRight: false },
                    { id: 'd2', arr: d2, isRight: false }
                ], seed + 13);
                let solved = false;

                function renderFindUnit() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech('Nhìn dây họa tiết lặp đi lặp lại ở trên! Nhóm hình nào là khối lặp gốc tạo nên cả dây?');
                    ctx.setFeedback(`🎨 Tìm Khối Lặp Cốt Lõi (L70): Chọn khung chứa đoạn lặp gốc (${pat.type})!`, 'normal');

                    const unitLen = u.length;
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2.5 px-1">
                            <div class="w-full bg-[#FAF5FF] border-2 border-[#D8B4FE] rounded-2xl p-2 flex items-center justify-center gap-1 flex-wrap">
                                ${[0, 1, 2].map(cyc => `
                                    <div class="flex items-center gap-0.5 px-1.5 py-1 rounded-xl transition ${solved || ctx.singleAnswerMode ? 'bg-[#DCFCE7] border-2 border-[#22C55E]' : ''}">
                                        ${fullChain.slice(cyc * unitLen, (cyc + 1) * unitLen).map(tk => MathKWidgets.buildColoredShapeSVG(TOKENS[tk].shape, TOKENS[tk].color, { size: 30 })).join('')}
                                    </div>
                                `).join('')}
                            </div>
                            <div class="w-full grid grid-cols-3 gap-2">
                                ${options.map(op => `
                                    <button type="button" data-punit="${op.id}"
                                        class="p-2 rounded-2xl border-[3px] flex items-center justify-center gap-0.5 transition active:scale-95 ${
                                            (solved || ctx.singleAnswerMode) && op.isRight ? 'bg-[#DCFCE7] border-[#22C55E] scale-105 shadow-md' : 'bg-white border-[#CBD5E1] hover:border-[#A855F7]'
                                        }">
                                        ${op.arr.map(tk => MathKWidgets.buildColoredShapeSVG(TOKENS[tk].shape, TOKENS[tk].color, { size: 28 })).join('')}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-punit]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (btn.dataset.punit === 'ok') {
                                solved = true;
                                renderFindUnit();
                                ctx.onSolved({
                                    forceSkipTrace: true,
                                    speech: 'Xuất sắc! Bé đã tìm đúng khối lặp cốt lõi của dây quy luật rồi!',
                                    banner: `🎨🌟 Tuyệt đỉnh! Nhóm lặp gốc (${pat.type}) đã sáng lên từng nhịp!`
                                });
                            } else {
                                ctx.onMistake({
                                    banner: `🎨 Đọc to từ đầu dây theo nhịp nhé: ${u.map(k => TOKENS[k].name).join(' – ')} rồi lại lặp y hệt!`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                }
                return { render: renderFindUnit, revealSolvedState() { solved = true; renderFindUnit(); } };
            }

            // 8.2A — Hoàn thiện chuỗi quy luật (Adventure: điền 2 ô cuối; Duel: điền 1 ô cuối)
            const missingCount = ctx.compact ? 1 : 2;
            const baseChain = pat.unit.length === 2
                ? [...pat.unit, ...pat.unit, ...pat.unit]
                : [...pat.unit, ...pat.unit, pat.unit[0], pat.unit[1]];
            const shownLen = baseChain.length - missingCount;
            const expectedTail = baseChain.slice(shownLen);
            let filled = ctx.singleAnswerMode ? [...expectedTail] : [];

            function renderComplete() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                const rhythmNames = baseChain.slice(0, shownLen).map(k => TOKENS[k].name).join(', ');
                ctx.setQuestionSpeech(`Nghe nhịp quy luật nhé: ${rhythmNames}. Tiếp theo là hình nào?`);
                ctx.setFeedback(`🎨 Chuỗi quy luật ${pat.type} (L66/L70): Chọn hình tiếp theo điền vào dấu ? (${filled.length}/${missingCount})!`, 'normal');

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex flex-col items-center gap-2.5 px-1">
                        <div class="w-full bg-[#FFFBEB] border-2 border-[#FCD34D] rounded-2xl p-2 flex items-center justify-center gap-1 flex-wrap shadow-inner">
                            ${baseChain.map((tk, idx) => {
                                if (idx < shownLen) {
                                    return `<div class="p-1 rounded-xl bg-white border border-[#E2E8F0]">${MathKWidgets.buildColoredShapeSVG(TOKENS[tk].shape, TOKENS[tk].color, { size: ctx.compact ? 30 : 34 })}</div>`;
                                }
                                const fIdx = idx - shownLen;
                                const fVal = filled[fIdx];
                                const isCur = fIdx === filled.length;
                                return fVal
                                    ? `<div class="p-1 rounded-xl bg-[#DCFCE7] border-2 border-[#22C55E]">${MathKWidgets.buildColoredShapeSVG(TOKENS[fVal].shape, TOKENS[fVal].color, { size: ctx.compact ? 30 : 34 })}</div>`
                                    : `<div class="w-10 h-10 rounded-xl border-2 border-dashed ${isCur ? 'bg-[#FEF08A] border-[#CA8A04] text-[#854D0E] scale-110' : 'bg-white border-[#CBD5E1] text-[#94A3B8]'} font-num text-xl flex items-center justify-center">?</div>`;
                            }).join('')}
                        </div>
                        <div class="flex items-center justify-center gap-2.5">
                            ${pat.palette.map(tk => `
                                <button type="button" data-ptok="${tk}"
                                    class="px-3 py-2 rounded-2xl border-[3px] bg-white border-[#93C5FD] hover:border-[#2563EB] active:scale-95 transition flex flex-col items-center gap-0.5 shadow-sm">
                                    ${MathKWidgets.buildColoredShapeSVG(TOKENS[tk].shape, TOKENS[tk].color, { size: 36 })}
                                    <span class="text-[10px] font-bold text-[#334155]">${TOKENS[tk].name}</span>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-ptok]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract() || filled.length >= missingCount) return;
                        const picked = btn.dataset.ptok;
                        const need = expectedTail[filled.length];
                        if (picked === need) {
                            filled.push(picked);
                            SoundFX.playCountChime(filled.length + 5);
                            renderComplete();
                            if (filled.length >= missingCount) {
                                ctx.onSolved({
                                    forceSkipTrace: true,
                                    speech: 'Hoan hô! Chuỗi quy luật lặp đẹp tuyệt vời luôn!',
                                    banner: `🎨🌟 Chính xác! Hoàn thiện xong chuỗi quy luật ${pat.type}!`
                                });
                            }
                        } else {
                            ctx.onMistake({
                                banner: `🎨 Đọc nhịp từ đầu nhé: ${rhythmNames}... tiếp theo phải là ${TOKENS[need].name}!`,
                                speech: `Đọc lại nhịp nào: ${rhythmNames}! Tiếp theo là gì nhỉ?`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
                if (ctx.singleAnswerMode) {
                    ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="ptOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Tiếp tục!</button></div>`, (b) => {
                        b.querySelector('[data-act="ptOk"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                    });
                }
            }
            return { render: renderComplete, revealSolvedState() { filled = [...expectedTail]; renderComplete(); } };
        }
    });

    /* =====================================================================
     * 3. CALENDAR BASIC — LỊCH THÁNG & HÔM NAY / HÔM QUA (L72)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'calendar_basic',
        unit: 2,
        stages: [9],
        icon: '📅',
        shortTag: '📅 Lịch & Hôm qua',
        title: 'Lịch Tháng & Hôm nay – Hôm qua',
        subtitle: 'Tìm ngày hôm qua trên lịch & đếm số tháng (L72)',
        desc: '📅 Lịch (Lesson 72 — Khu vườn của Erik): Xem ngày Hôm nay khoanh tròn trên tờ lịch để tìm ngày Hôm qua, và đếm số tháng từ lúc gieo hạt đến khi thu hoạch!',
        tracePolicy: 'auto',
        duelReady: 'compact',
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const stageId = ctx.task.stageId || '';
            const isU3Cal = stageId.startsWith('u3_');
            const subMode = ctx.compact
                ? 'duel_yesterday'
                : (stageId === 'u3_s13' && seed % 2 === 0
                    ? 'calendar_weekday_col'
                    : (stageId === 'u3_s10' && seed % 2 === 0
                        ? 'calendar_tomorrow'
                        : (seed % 3 === 2 ? 'calendar_months_count' : 'calendar_yesterday')));

            if (subMode === 'calendar_weekday_col') {
                // Unit 3 Lesson 117 (Book p.243): Đọc cột thứ trên tờ lịch Tháng 1 (Tất cả các ngày Thứ Sáu / Chủ Nhật)
                const targetCol = seed % 2 === 0 ? 4 : 6; // 4 = T6 (5,12,19,26), 6 = CN (7,14,21,28)
                const colName = targetCol === 4 ? 'Thứ Sáu (T6)' : 'Chủ Nhật (CN)';
                const expectedDays = [targetCol + 1, targetCol + 8, targetCol + 15, targetCol + 22];
                const pickedSet = new Set(ctx.singleAnswerMode ? expectedDays : []);
                let solvedCol = false;

                function renderColCal() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Nhìn cột ${colName} trên tờ lịch Tháng 1! Chạm đánh dấu tất cả 4 ngày ${colName} trong tháng nhé!`);
                    ctx.setFeedback(`📅 Cột Thứ trên lịch (L117): Chạm đủ 4 ngày ${colName} (${pickedSet.size}/4)!`, 'normal');
                    const daysHdr = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[400px] bg-white border-2 border-[#38BDF8] rounded-2xl overflow-hidden shadow-sm">
                            <div class="bg-[#0284C7] text-white text-center py-1 font-bold text-xs">
                                📅 THÁNG 1 — Tìm tất cả ngày ${colName} (${pickedSet.size}/4)
                            </div>
                            <div class="grid grid-cols-7 gap-0.5 p-1.5 text-center">
                                ${daysHdr.map((d, ci) => `<div class="text-[10px] font-bold py-0.5 rounded ${ci === targetCol ? 'bg-[#FEF08A] text-[#854D0E]' : 'text-[#64748B]'}">${d}</div>`).join('')}
                                ${Array.from({ length: 28 }, (_, i) => {
                                    const d = i + 1;
                                    const on = pickedSet.has(d);
                                    return `
                                        <button type="button" data-colcal="${d}"
                                            class="h-7 sm:h-8 rounded-lg font-num text-xs sm:text-sm border transition active:scale-90 ${
                                                on ? 'bg-[#22C55E] border-[#15803D] text-white font-bold scale-105'
                                                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155] hover:border-[#38BDF8]'
                                            }">${on ? '❄️' + d : d}</button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-colcal]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || solvedCol) return;
                            const d = Number(btn.dataset.colcal);
                            if (pickedSet.has(d)) return;
                            if (expectedDays.includes(d)) {
                                pickedSet.add(d);
                                SoundFX.playCountChime(pickedSet.size + 4);
                                renderColCal();
                                if (pickedSet.size === expectedDays.length) {
                                    solvedCol = true;
                                    ctx.onSolved({
                                        forceSkipTrace: true,
                                        speech: `Xuất sắc! Cả bốn ngày ${colName} nằm thẳng một cột dọc trên tờ lịch!`,
                                        banner: `📅❄️🌟 Chuẩn xác! Đã tìm đủ 4 ngày ${colName}: ${expectedDays.join(', ')}!`
                                    });
                                }
                            } else {
                                ctx.onMistake({ banner: `📅 Nhìn thẳng xuống dưới cột màu vàng ${colName} nhé!`, wrongBtnEl: btn });
                            }
                        });
                    });
                    if (ctx.singleAnswerMode) {
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="ccOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Tiếp tục!</button></div>`, (b) => {
                            b.querySelector('[data-act="ccOk"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                        });
                    }
                }
                return { render: renderColCal, revealSolvedState() { expectedDays.forEach(d => pickedSet.add(d)); solvedCol = true; renderColCal(); } };
            }

            if (subMode === 'calendar_tomorrow') {
                // Unit 3 Lesson 83 (Book p.166): Lịch Tháng 9 — Tìm NGÀY MAI (Tomorrow) ngay sau ngày Hôm nay!
                const todayPool = [9, 3, 14, 18, 21, 7, 12, 24];
                const today = todayPool[Math.abs(seed) % todayPool.length];
                const tomorrow = today + 1;
                ctx.setAnswerNum(tomorrow);
                let solvedTom = false;

                function renderTom() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Hôm nay là ngày ${today} (khoanh tròn xanh). Hỏi NGÀY MAI là ngày mấy? Chạm ngay vào ô ngày mai trên tờ lịch nhé!`);
                    ctx.setFeedback(`📅 Lịch Tháng 9 (L83): Hôm nay là ngày ${today} ➔ Chạm vào ô NGÀY MAI (đứng ngay sau)!`, 'normal');
                    const daysHdr = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[400px] bg-white border-2 border-[#A855F7] rounded-2xl overflow-hidden shadow-sm">
                            <div class="bg-[#9333EA] text-white text-center py-1 font-bold text-xs">
                                📅 THÁNG 9 — Hôm nay: Ngày ${today} ➔ Tìm NGÀY MAI
                            </div>
                            <div class="grid grid-cols-7 gap-0.5 p-1.5 text-center">
                                ${daysHdr.map(d => `<div class="text-[10px] font-bold text-[#64748B] py-0.5">${d}</div>`).join('')}
                                ${Array.from({ length: 28 }, (_, i) => {
                                    const d = i + 1;
                                    const isToday = d === today;
                                    const isFound = (solvedTom || ctx.singleAnswerMode) && d === tomorrow;
                                    return `
                                        <button type="button" data-tday="${d}"
                                            class="h-7 sm:h-8 rounded-lg font-num text-xs sm:text-sm border transition active:scale-90 ${
                                                isToday ? 'bg-[#DCFCE7] border-[#16A34A] text-[#15803D] font-bold ring-2 ring-[#4ADE80]'
                                                    : (isFound ? 'bg-[#FEF08A] border-[#CA8A04] text-[#854D0E] font-bold scale-105'
                                                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155] hover:border-[#A855F7]')
                                            }">${d}</button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-tday]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const d = Number(btn.dataset.tday);
                            if (d === tomorrow) {
                                solvedTom = true;
                                renderTom();
                                ctx.onSolved({
                                    answerNum: tomorrow,
                                    speech: `Chính xác! Hôm nay là ngày ${today}, thì ngày mai là ngày ${tomorrow}!`,
                                    banner: `📅🌟 Tuyệt vời! Ngày mai là ngày ${tomorrow}!`
                                });
                            } else {
                                ctx.onMistake({
                                    banner: d === today - 1
                                        ? `📅 Ngày ${d} là HÔM QUA rồi! Ngày mai đứng ngay SAU ngày ${today} nhé!`
                                        : `📅 Chạm vào ô đứng ngay SAU ô khoanh xanh ngày ${today} nhé!`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                }
                return { render: renderTom, revealSolvedState() { solvedTom = true; renderTom(); } };
            }

            if (subMode === 'calendar_months_count') {
                // Lesson 72 tr.145: Đếm số tháng từ gieo hạt đến thu hoạch trên 12 tháng
                const pairs = [
                    { start: 5, end: 8, crop: '🍎 táo', note: 'Tháng 5 gieo hạt ➔ Tháng 8 thu hoạch' },
                    { start: 3, end: 6, crop: '🍓 dâu tây', note: 'Tháng 3 trồng ➔ Tháng 6 chín đỏ' },
                    { start: 4, end: 9, crop: '🎃 bí ngô', note: 'Tháng 4 gieo ➔ Tháng 9 thu hoạch' },
                    { start: 2, end: 5, crop: '🌻 hoa hướng dương', note: 'Tháng 2 gieo ➔ Tháng 5 nở rộ' }
                ];
                const pr = pairs[Math.abs(seed) % pairs.length];
                const diff = pr.end - pr.start;
                ctx.setAnswerNum(diff);
                let hopped = ctx.singleAnswerMode ? diff : 0;
                let solved = false;

                function renderMonths() {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Bạn Erik gieo hạt vào Tháng ${pr.start} và thu hoạch ${pr.crop} vào Tháng ${pr.end}. Hỏi cần chờ mấy tháng?`);
                    ctx.setFeedback(`📅 12 Tháng (L72): ${pr.note} — Chạm đếm bước nhảy hoặc chọn số tháng!`, 'normal');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="w-full grid grid-cols-4 sm:grid-cols-6 gap-1 bg-[#F0FDF4] border-2 border-[#4ADE80] rounded-2xl p-2">
                                ${Array.from({ length: 12 }, (_, idx) => {
                                    const m = idx + 1;
                                    const isStart = m === pr.start;
                                    const isEnd = m === pr.end;
                                    const inSpan = m > pr.start && m <= pr.start + hopped;
                                    return `
                                        <button type="button" data-mo="${m}"
                                            class="py-1.5 px-1 rounded-xl border-2 text-[11px] font-bold flex flex-col items-center transition ${
                                                isStart ? 'bg-[#FEF9C3] border-[#EAB308] text-[#854D0E]'
                                                    : (isEnd ? 'bg-[#FFE4E6] border-[#F43F5E] text-[#BE123C]'
                                                        : (inSpan ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-white border-[#CBD5E1] text-[#475569]'))
                                            }">
                                            <span>Th.${m}</span>
                                            <span class="text-xs leading-none">${isStart ? '🌱' : (isEnd ? '🧺' : (inSpan ? `+${m - pr.start}` : '·'))}</span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-mo]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const m = Number(btn.dataset.mo);
                            if (m > pr.start && m <= pr.end) {
                                hopped = m - pr.start;
                                SoundFX.playCountChime(hopped + 3);
                                renderMonths();
                            }
                        });
                    });

                    const choices = ctx.singleAnswerMode ? [diff] : ExerciseRegistry.buildSmartChoices(diff, null, 5, 1, 8);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === diff) {
                            solved = true;
                            hopped = diff;
                            btn.classList.add('correct-pick');
                            renderMonths();
                            ctx.onSolved({
                                answerNum: diff,
                                speech: `Chính xác! Từ tháng ${pr.start} đến tháng ${pr.end} cần chờ ${diff} tháng!`,
                                banner: `📅🌱🌟 Chuẩn xác! Cần chờ đúng ${diff} tháng!`
                            });
                        } else {
                            ctx.onMistake({ banner: `📅 Đếm bước nhảy từ Tháng ${pr.start} sang Tháng ${pr.start + 1}... tới Tháng ${pr.end} nhé!`, wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderMonths, revealSolvedState() { hopped = diff; solved = true; renderMonths(); } };
            }

            // 9.1A — Tìm ngày Hôm qua (Tránh ngày 1 để không phải lùi tháng trước!)
            const todayPool = [8, 10, 15, 6, 12, 19, 14, 23, 27, 9];
            const today = todayPool[Math.abs(seed) % todayPool.length];
            const yesterday = today - 1;
            ctx.setAnswerNum(yesterday);
            let solved = false;

            if (subMode === 'duel_yesterday') {
                function renderDuelCal() {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Nếu hôm nay là ngày ${today}, thì HÔM QUA là ngày mấy?`);
                    ctx.setFeedback(`📅 Hôm nay là ngày ${today} ➔ HÔM QUA là ngày mấy?`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="flex items-center justify-center gap-2.5">
                            <div class="px-3 py-2 rounded-2xl border-2 border-dashed ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#E0F2FE] border-[#0284C7] text-[#0369A1]'} flex flex-col items-center">
                                <span class="text-[10px] font-bold">Hôm qua</span>
                                <span class="font-num text-2xl">${solved ? yesterday : '?'}</span>
                            </div>
                            <span class="font-bold text-[#94A3B8]">⬅️</span>
                            <div class="px-3.5 py-2 rounded-2xl border-2 border-[#22C55E] bg-[#F0FDF4] text-[#15803D] flex flex-col items-center shadow-sm">
                                <span class="text-[10px] font-bold">Hôm nay</span>
                                <span class="font-num text-2xl">${today}</span>
                            </div>
                        </div>
                    `;
                    const choices = ExerciseRegistry.buildSmartChoices(yesterday, [today + 1, yesterday - 1, today], 5, 1, 29);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === yesterday) {
                            solved = true;
                            btn.classList.add('duel-key-correct');
                            renderDuelCal();
                            ctx.onSolved({ answerNum: yesterday, banner: `📅✨ Đúng rồi! Hôm qua là ngày ${yesterday}!` });
                        } else {
                            ctx.onMistake({ banner: `📅 Hôm qua là ngày đứng ngay TRƯỚC ngày ${today} nhé!`, wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderDuelCal, revealSolvedState() { solved = true; renderDuelCal(); } };
            }

            function renderCalendar() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Nhìn tờ lịch Tháng 1 nhé! Ô khoanh tròn xanh lá là HÔM NAY — ngày ${today}. Bé hãy chạm vào ô ngày HÔM QUA nhé!`);
                ctx.setFeedback(`📅 Tờ lịch Tháng 1 (L72): Hôm nay là ngày ${today} (xanh) ➔ Chạm vào ngày HÔM QUA!`, 'normal');
                const daysHdr = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[400px] bg-white border-2 border-[#38BDF8] rounded-2xl overflow-hidden shadow-sm">
                        <div class="bg-[#0284C7] text-white text-center py-1 font-bold text-xs tracking-wide">
                            📅 THÁNG 1 — Hôm nay: Ngày ${today}
                        </div>
                        <div class="grid grid-cols-7 gap-0.5 p-1.5 text-center">
                            ${daysHdr.map(d => `<div class="text-[10px] font-bold text-[#64748B] py-0.5">${d}</div>`).join('')}
                            ${Array.from({ length: 28 }, (_, i) => {
                                const d = i + 1;
                                const isToday = d === today;
                                const isFound = (solved || ctx.singleAnswerMode) && d === yesterday;
                                return `
                                    <button type="button" data-cday="${d}"
                                        class="h-7 sm:h-8 rounded-lg font-num text-xs sm:text-sm border transition active:scale-90 ${
                                            isToday ? 'bg-[#DCFCE7] border-[#16A34A] text-[#15803D] font-bold ring-2 ring-[#4ADE80]'
                                                : (isFound ? 'bg-[#FEF08A] border-[#CA8A04] text-[#854D0E] font-bold scale-105'
                                                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155] hover:border-[#38BDF8]')
                                        }">${d}</button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-cday]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const d = Number(btn.dataset.cday);
                        if (d === yesterday) {
                            solved = true;
                            renderCalendar();
                            ctx.onSolved({
                                answerNum: yesterday,
                                speech: `Đúng rồi! Hôm nay là ngày ${today}, thì hôm qua là ngày ${yesterday}!`,
                                banner: `📅🌟 Chuẩn xác! Hôm qua là ngày ${yesterday}!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: d === today + 1
                                    ? `📅 Ngày ${d} là NGÀY MAI rồi! Hôm qua đứng ngay TRƯỚC ngày ${today} nhé!`
                                    : `📅 Chạm vào ô đứng ngay TRƯỚC ô khoanh xanh ngày ${today} nhé!`,
                                wrongPickLabel: `ngày ${d}`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }
            return { render: renderCalendar, revealSolvedState() { solved = true; renderCalendar(); } };
        }
    });

    /* =====================================================================
     * 4. BAR GRAPHS — ĐỌC & LẬP BIỂU ĐỒ TRỰC QUAN (L74, L76)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'bar_graphs',
        unit: 2,
        stages: [9],
        icon: '📊',
        shortTag: '📊 Biểu đồ Cá/San hô',
        title: 'Đọc & Lập Biểu đồ',
        subtitle: 'Biểu đồ ngang Cá nhiệt đới & Biểu đồ cột San hô (L74, L76)',
        desc: '📊 Biểu đồ (Lessons 74, 76): Đọc biểu đồ thanh ngang loài cá của Tokoni bằng đường gióng trục số, và tự tô dựng biểu đồ cột đứng San hô!',
        tracePolicy: 'auto',
        duelReady: 'compact',
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const subMode = ctx.compact
                ? 'fish_horizontal_graph'
                : (seed % 2 === 0 ? 'fish_horizontal_graph' : 'coral_vertical_graph');

            if (subMode === 'coral_vertical_graph') {
                // Lesson 74 tr.149 & L76 tr.153: Tự chạm tô cột biểu đồ đứng từ dưới lên
                const cols = [
                    { id: 'pink', name: 'Hồng', emoji: '🪸', color: '#EC4899', bg: '#FCE7F3', target: 4 + (Math.abs(seed) % 3) },
                    { id: 'blue', name: 'Xanh', emoji: '🐚', color: '#3B82F6', bg: '#DBEAFE', target: 2 + (Math.abs(seed + 1) % 3) },
                    { id: 'yel', name: 'Vàng', emoji: '⭐', color: '#EAB308', bg: '#FEF9C3', target: 1 + (Math.abs(seed + 2) % 4) },
                    { id: 'grn', name: 'Lá', emoji: '🌿', color: '#22C55E', bg: '#DCFCE7', target: 3 + (Math.abs(seed + 3) % 3) }
                ];
                const maxH = 6;
                const vals = {};
                cols.forEach(c => { vals[c.id] = ctx.singleAnswerMode ? c.target : 0; });
                let solved = false;

                function renderCoral() {
                    ctx.hideKeypad();
                    ctx.setQuestionSpeech('Hãy lập biểu đồ cột đứng San hô! Nhìn số ghi trên đầu mỗi cột rồi chạm vào từng cột để tô đúng số ô màu từ dưới lên nhé!');
                    ctx.setFeedback(`📊 Lập biểu đồ cột San hô (L74): Chạm từng cột để tô đủ số ô theo con số ghi ở trên!`, 'normal');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[420px] bg-white border-2 border-[#38BDF8] rounded-2xl p-2.5 flex flex-col items-center gap-1.5 shadow-sm">
                            <div class="w-full grid grid-cols-4 gap-2 items-end">
                                ${cols.map(c => {
                                    const cur = vals[c.id];
                                    const isMatch = cur === c.target;
                                    let cellsHTML = '';
                                    for (let lv = maxH; lv >= 1; lv--) {
                                        const filled = lv <= cur;
                                        cellsHTML += `<div class="w-full h-5 rounded border transition" style="background:${filled ? c.color : '#F8FAFC'};border-color:${filled ? '#1E293B' : '#CBD5E1'}"></div>`;
                                    }
                                    return `
                                        <button type="button" data-gcol="${c.id}" class="flex flex-col items-center gap-1 p-1 rounded-xl border-2 transition active:scale-95 ${
                                            isMatch ? 'bg-[#F0FDF4] border-[#22C55E]' : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#38BDF8]'
                                        }">
                                            <span class="font-num text-sm px-2 py-0.5 rounded-full ${isMatch ? 'bg-[#22C55E] text-white' : 'bg-[#FEF9C3] text-[#854D0E]'}">Cần: ${c.target}</span>
                                            <div class="w-full flex flex-col gap-0.5">${cellsHTML}</div>
                                            <span class="text-[11px] font-bold text-[#334155]">${c.emoji} ${cur}</span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-gcol]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || solved) return;
                            const id = btn.dataset.gcol;
                            vals[id] = (vals[id] + 1) % (maxH + 1);
                            SoundFX.playCountChime(Math.max(1, vals[id]));
                            renderCoral();
                        });
                    });

                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            <button type="button" data-act="gClr" class="px-3 py-1.5 rounded-2xl bg-white border-2 border-[#CBD5E1] text-[#475569] font-bold text-xs">🔄 Xóa</button>
                            <button type="button" data-act="gChk" class="btn-candy-green px-4 py-1.5 rounded-2xl text-white font-bold text-xs sm:text-sm">✅ Xong biểu đồ!</button>
                        </div>
                    `, (bar) => {
                        bar.querySelector('[data-act="gClr"]').addEventListener('click', () => { cols.forEach(c => { vals[c.id] = 0; }); renderCoral(); });
                        bar.querySelector('[data-act="gChk"]').addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const wrong = cols.find(c => vals[c.id] !== c.target);
                            if (!wrong) {
                                solved = true;
                                renderCoral();
                                ctx.onSolved({
                                    forceSkipTrace: true,
                                    speech: 'Xuất sắc! Biểu đồ cột San hô của bé tô chuẩn xác từng ô một!',
                                    banner: '📊🪸🌟 Tuyệt vời! Hoàn thành biểu đồ cột San hô!'
                                });
                            } else {
                                ctx.onMistake({
                                    banner: `📊 Cột ${wrong.name} cần tô đúng ${wrong.target} ô (hiện đang có ${vals[wrong.id]} ô)! Chạm cột đó chỉnh lại nhé!`,
                                    wrongPickLabel: `${wrong.id}:${vals[wrong.id]}`
                                });
                            }
                        });
                    });
                }
                return { render: renderCoral, revealSolvedState() { cols.forEach(c => { vals[c.id] = c.target; }); solved = true; renderCoral(); } };
            }

            // 9.2A — Đọc biểu đồ thanh ngang Cá nhiệt đới của Tokoni (L74 tr.148 + Duel)
            const fishSets = [
                [
                    { id: 'yel', name: 'Cá Vàng', emoji: '🐠', color: '#FACC15', val: 9 },
                    { id: 'red', name: 'Cá Đỏ', emoji: '🐟', color: '#EF4444', val: 6 },
                    { id: 'blu', name: 'Cá Xanh', emoji: '🐳', color: '#3B82F6', val: 8 },
                    { id: 'pnk', name: 'Cá Hồng', emoji: '🐡', color: '#EC4899', val: 5 },
                    { id: 'ora', name: 'Cá Cam', emoji: '🦐', color: '#F97316', val: 4 }
                ],
                [
                    { id: 'yel', name: 'Cá Vàng', emoji: '🐠', color: '#FACC15', val: 7 },
                    { id: 'red', name: 'Cá Đỏ', emoji: '🐟', color: '#EF4444', val: 3 },
                    { id: 'blu', name: 'Cá Xanh', emoji: '🐳', color: '#3B82F6', val: 10 },
                    { id: 'pnk', name: 'Cá Hồng', emoji: '🐡', color: '#EC4899', val: 6 }
                ]
            ];
            const rows = fishSets[Math.abs(seed) % fishSets.length];
            const askMost = !ctx.compact && (seed % 4 === 2);
            const targetRow = askMost
                ? rows.reduce((best, r) => (r.val > best.val ? r : best), rows[0])
                : rows[Math.abs(seed * 3) % rows.length];
            ctx.setAnswerNum(targetRow.val);
            let showGuide = ctx.singleAnswerMode;
            let solved = false;

            function renderFish() {
                ctx.setActionBar('');
                if (askMost) {
                    ctx.hideKeypad();
                    ctx.setQuestionSpeech('Nhìn biểu đồ thanh ngang các loài cá của Tokoni! Loài cá nào có số lượng NHIỀU NHẤT? Chạm vào thanh dài nhất nhé!');
                    ctx.setFeedback(`📊 Biểu đồ Cá Tokoni (L74): Chạm vào loài cá NHIỀU NHẤT (thanh dài nhất)!`, 'normal');
                } else {
                    ctx.setQuestionSpeech(`Nhìn biểu đồ Cá nhiệt đới của Tokoni! Gióng thanh ${targetRow.name} xuống trục số xem có bao nhiêu chú ${targetRow.name}?`);
                    ctx.setFeedback(`📊 Biểu đồ Cá (L74): Có bao nhiêu chú ${targetRow.name}? (Chạm vào hàng để bật đường gióng!)`, 'normal');
                }

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] bg-white border-2 border-[#38BDF8] rounded-2xl p-2 shadow-sm">
                        <div class="flex flex-col gap-1">
                            ${rows.map(r => {
                                const isTarget = r.id === targetRow.id;
                                return `
                                    <button type="button" data-frow="${r.id}"
                                        class="w-full flex items-center gap-1.5 rounded-lg p-0.5 transition ${
                                            isTarget && !askMost ? 'bg-[#FEF9C3] ring-1 ring-[#F59E0B]' : (solved && isTarget ? 'bg-[#DCFCE7] ring-2 ring-[#22C55E]' : 'hover:bg-[#F8FAFC]')
                                        }">
                                        <span class="w-16 text-[10px] sm:text-xs font-bold text-left text-[#334155] truncate shrink-0">${r.emoji} ${r.name}</span>
                                        <div class="flex-1 grid grid-cols-10 gap-0.5">
                                            ${Array.from({ length: 10 }, (_, i) => {
                                                const filled = i < r.val;
                                                return `<div class="h-4 sm:h-5 rounded-[3px] border" style="background:${filled ? r.color : '#F1F5F9'};border-color:${filled ? '#334155' : '#E2E8F0'}"></div>`;
                                            }).join('')}
                                        </div>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                        <div class="flex items-center gap-1.5 mt-1 pt-1 border-t border-[#CBD5E1]">
                            <span class="w-16 text-[10px] font-bold text-[#64748B] text-right pr-1 shrink-0">Số:</span>
                            <div class="flex-1 grid grid-cols-10 gap-0.5 text-center">
                                ${Array.from({ length: 10 }, (_, i) => {
                                    const num = i + 1;
                                    const hi = (showGuide || solved) && num === targetRow.val;
                                    return `<span class="text-[10px] sm:text-xs font-num rounded ${hi ? 'bg-[#22C55E] text-white font-bold' : 'text-[#475569]'}">${num}</span>`;
                                }).join('')}
                            </div>
                        </div>
                    </div>
                `;

                ctx.stageEl.querySelectorAll('[data-frow]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        if (askMost) {
                            if (btn.dataset.frow === targetRow.id) {
                                solved = true;
                                renderFish();
                                ctx.onSolved({
                                    answerNum: targetRow.val,
                                    forceSkipTrace: true,
                                    speech: `Chuẩn xác! ${targetRow.name} nhiều nhất với ${targetRow.val} chú cá!`,
                                    banner: `📊🐠🌟 Tuyệt vời! ${targetRow.name} nhiều nhất (${targetRow.val})!`
                                });
                            } else {
                                ctx.onMistake({ banner: `📊 Tìm thanh màu DÀI NHẤT trên biểu đồ nhé!`, wrongBtnEl: btn });
                            }
                        } else if (btn.dataset.frow === targetRow.id) {
                            showGuide = true;
                            SoundFX.playCountChime(6);
                            renderFish();
                        }
                    });
                });

                if (!askMost) {
                    const choices = ctx.singleAnswerMode ? [targetRow.val] : ExerciseRegistry.buildSmartChoices(targetRow.val, null, 5, 1, 10);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === targetRow.val) {
                            solved = true;
                            showGuide = true;
                            btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                            renderFish();
                            ctx.onSolved({
                                answerNum: targetRow.val,
                                speech: `Đúng rồi! Có ${targetRow.val} chú ${targetRow.name}!`,
                                banner: `📊🌟 Chuẩn xác! Biểu đồ chỉ đúng ${targetRow.val} chú ${targetRow.name}!`
                            });
                        } else {
                            ctx.onMistake({ banner: `📊 Gióng từ cuối thanh ${targetRow.name} thẳng xuống hàng số bên dưới nhé!`, wrongBtnEl: btn });
                        }
                    });
                }
            }
            return { render: renderFish, revealSolvedState() { showGuide = true; solved = true; renderFish(); } };
        }
    });

    /* =====================================================================
     * 5. ESTIMATING QUANTITY — ƯỚC LƯỢNG NHANH KHÔNG CẦN ĐẾM (L76)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'estimating_quantity',
        unit: 2,
        stages: [9],
        icon: '🔍',
        shortTag: '🔍 Ước lượng nhanh',
        title: 'Ước lượng Nhanh & Kiểm chứng',
        subtitle: 'Ước lượng đống lá & dung tích hộp xúc xắc (L76)',
        desc: '🔍 Ước lượng (Lesson 76 — Bữa tiệc vẽ lá Kimball): Nhìn nhanh đống lá hoặc hộp rỗng đoán khoảng bao nhiêu rồi xem xếp gọn kiểm chứng!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 1,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const subMode = (seed % 3 === 2) ? 'estimate_box_fit' : 'estimate_leaves';

            if (subMode === 'estimate_box_fit') {
                // Lesson 76 tr.152: Ước lượng mấy viên xúc xắc xếp vừa vào hộp dài
                const boxes = [
                    { fit: 2, decoy: 5, label: 'Hộp ngắn màu tím' },
                    { fit: 5, decoy: 2, label: 'Hộp dài màu xanh' },
                    { fit: 4, decoy: 1, label: 'Hộp vừa màu cam' }
                ];
                const bx = boxes[Math.abs(seed) % boxes.length];
                const opts = ExerciseRegistry.seededShuffle([bx.fit, bx.decoy], seed + 17);
                let solved = false;

                function renderBox() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Nhìn kích thước 1 viên xúc xắc và chiếc ${bx.label}! Bé ước lượng xem xếp vừa khoảng ${opts[0]} hay ${opts[1]} viên xúc xắc?`);
                    ctx.setFeedback(`🔍 Ước lượng dung tích (L76): Hộp này xếp vừa khoảng ${opts[0]} hay ${opts[1]} viên xúc xắc?`, 'normal');

                    const boxWidthPx = bx.fit * 38 + 12;
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] flex flex-col items-center gap-2.5 px-1">
                            <div class="flex items-center gap-3">
                                <div class="flex flex-col items-center">
                                    <span class="text-[10px] font-bold text-[#64748B]">Mẫu 1 viên:</span>
                                    <div class="w-9 h-9 rounded-lg bg-[#FEF9C3] border-2 border-[#CA8A04] flex items-center justify-center text-lg shadow-sm">🎲</div>
                                </div>
                                <div class="flex flex-col items-center">
                                    <span class="text-[10px] font-bold text-[#6B21A8]">${bx.label}:</span>
                                    <div style="width:${boxWidthPx}px" class="h-12 rounded-xl border-[3px] border-[#9333EA] bg-[#FAF5FF] flex items-center justify-center gap-1 px-1 shadow-inner">
                                        ${solved || ctx.singleAnswerMode
                                            ? Array.from({ length: bx.fit }, () => `<div class="w-8 h-8 rounded bg-[#FEF08A] border border-[#CA8A04] flex items-center justify-center text-base">🎲</div>`).join('')
                                            : `<span class="text-xs font-bold text-[#A855F7]">? viên vừa khít</span>`}
                                    </div>
                                </div>
                            </div>
                            <div class="flex items-center justify-center gap-3">
                                ${opts.map(v => `
                                    <button type="button" data-est="${v}"
                                        class="px-6 py-2 rounded-2xl border-[3px] font-num text-xl sm:text-2xl transition active:scale-95 ${
                                            (solved || ctx.singleAnswerMode) && v === bx.fit ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-white border-[#93C5FD] text-[#1E293B] hover:border-[#2563EB]'
                                        }">Khoảng ${v} viên</button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-est]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const val = Number(btn.dataset.est);
                            if (val === bx.fit) {
                                solved = true;
                                renderBox();
                                ctx.onSolved({
                                    answerNum: bx.fit,
                                    forceSkipTrace: true,
                                    speech: `Ước lượng quá chuẩn! Xếp thử thấy vừa khít đúng ${bx.fit} viên xúc xắc!`,
                                    banner: `🔍🎲🌟 Chuẩn xác! Hộp chứa vừa khít ${bx.fit} viên xúc xắc!`
                                });
                            } else {
                                ctx.onMistake({ banner: `🔍 So độ dài hộp với 1 viên xúc xắc xem chứa được ít hay nhiều hơn nhé!`, wrongBtnEl: btn });
                            }
                        });
                    });
                }
                return { render: renderBox, revealSolvedState() { solved = true; renderBox(); } };
            }

            // 9.3A — Ước lượng đống lá / hạt sồi (chênh lệch lớn 2 vs 10, 3 vs 15, 4 vs 20, 10 vs 28)
            const cases = [
                { actual: 10, decoy: 2, emoji: '🍁', name: 'chiếc lá phong' },
                { actual: 3, decoy: 15, emoji: '🍂', name: 'chiếc lá thu' },
                { actual: 20, decoy: 4, emoji: '🌰', name: 'hạt sồi' },
                { actual: 2, decoy: 12, emoji: '🍀', name: 'lá cỏ bốn lá' },
                { actual: 15, decoy: 3, emoji: '🍃', name: 'chiếc lá xanh' }
            ];
            const cs = cases[Math.abs(seed) % cases.length];
            const opts = ExerciseRegistry.seededShuffle([cs.actual, cs.decoy], seed + 11);
            let verified = ctx.singleAnswerMode;

            function renderLeaves() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Không cần đếm từng cái nhé! Nhìn nhanh đoán xem có khoảng ${opts[0]} hay ${opts[1]} ${cs.name}?`);
                ctx.setFeedback(
                    verified
                        ? `✅ Đếm kiểm chứng: Xếp thành hàng 5 thấy có đúng ${cs.actual} ${cs.name}!`
                        : `🔍 Ước lượng nhanh (L76): Nhìn thoáng qua đoán xem khoảng ${opts[0]} hay ${opts[1]} ${cs.name}?`,
                    'normal'
                );

                // Tạo vị trí lộn xộn tự nhiên trước khi kiểm chứng, và xếp hàng 5 gọn gàng sau khi kiểm chứng!
                const pileHTML = verified
                    ? `<div class="grid grid-cols-5 gap-1.5 justify-items-center py-1">${Array.from({ length: cs.actual }, () => `<span class="text-xl sm:text-2xl">${cs.emoji}</span>`).join('')}</div>`
                    : `<div class="flex flex-wrap items-center justify-center gap-1 max-w-[300px] py-1">${Array.from({ length: cs.actual }, (_, i) =>
                        `<span style="transform:rotate(${((i * 47 + seed * 19) % 70) - 35}deg)" class="text-xl sm:text-2xl inline-block">${cs.emoji}</span>`
                    ).join('')}</div>`;

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[430px] flex flex-col items-center gap-2.5 px-1">
                        <div class="w-full bg-[#FFFBEB] border-2 border-[#FCD34D] rounded-2xl p-2.5 min-h-[92px] flex items-center justify-center shadow-inner">
                            ${pileHTML}
                        </div>
                        <div class="flex items-center justify-center gap-3">
                            ${opts.map(v => `
                                <button type="button" data-estl="${v}"
                                    class="px-5 py-2 rounded-2xl border-[3px] font-num text-xl sm:text-2xl transition active:scale-95 ${
                                        verified && v === cs.actual ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-white border-[#FDBA74] text-[#9A3412] hover:border-[#EA580C]'
                                    }">Khoảng ${v}</button>
                            `).join('')}
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-estl]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const val = Number(btn.dataset.estl);
                        if (val === cs.actual) {
                            verified = true;
                            renderLeaves();
                            ctx.onSolved({
                                answerNum: cs.actual,
                                forceSkipTrace: true,
                                speech: `Quá đỉnh! Có đúng ${cs.actual} ${cs.name} — bé ước lượng siêu chuẩn luôn!`,
                                banner: `🔍${cs.emoji}🌟 Chuẩn xác! Xếp hàng kiểm chứng thấy đúng ${cs.actual}!`
                            });
                        } else {
                            ctx.onMistake({ banner: `🔍 Nhìn tổng thể đống ${cs.name} xem rất ít hay rất nhiều nhé!`, wrongBtnEl: btn });
                        }
                    });
                });
            }
            return { render: renderLeaves, revealSolvedState() { verified = true; renderLeaves(); } };
        }
    });

    /* =====================================================================
     * 6. VERTICAL ADDITION DOMINO — CỘNG DỌC & QUÂN CỜ DOMINO (L77, L79, L80)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'vertical_addition_domino',
        unit: 2,
        stages: [9],
        icon: '🁣',
        shortTag: '🁣 Cộng dọc & Domino',
        title: 'Cộng Đặt Tính Dọc & Domino',
        subtitle: 'Xoay ngang/dọc Domino, thêm chấm thiếu & tách gộp (L77)',
        desc: '🁣 Cộng đặt tính dọc (Lessons 77, 79, 80): Chuyển đổi trực quan phép cộng ngang thành cộng dọc qua quân Domino, vẽ thêm chấm thiếu cho đủ tổng!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const hint = ctx.task.subModeHint || null;
            const subMode = hint || (ctx.compact
                ? 'domino_vertical_add'
                : ['domino_vertical_add', 'domino_missing_dots', 'domino_bonds'][seed % 3]);

            const dominoPairs = [[3, 3], [2, 4], [2, 5], [4, 6], [5, 3], [1, 2], [4, 2], [3, 5], [6, 4], [4, 1]];
            let topDots, botDots;
            if (Array.isArray(ctx.task.customPair) && ctx.task.customPair.length === 2) {
                topDots = Number(ctx.task.customPair[0]);
                botDots = Number(ctx.task.customPair[1]);
            } else {
                const pair = dominoPairs[Math.abs(seed) % dominoPairs.length];
                topDots = pair[0];
                botDots = pair[1];
            }
            const sum = topDots + botDots;
            ctx.setAnswerNum(sum);

            if (subMode === 'domino_missing_dots') {
                // Lesson 77 tr.155: Cho nửa trên và tổng, chạm thêm chấm vào nửa dưới Domino!
                let curBot = ctx.singleAnswerMode ? botDots : 0;
                let solved = false;
                ctx.setAnswerNum(botDots);

                function renderMissingDots() {
                    ctx.hideKeypad();
                    ctx.setQuestionSpeech(`Quân Domino này cần tổng cộng ${sum} chấm! Nửa trên đã có ${topDots} chấm. Chạm vào nửa dưới để thêm đủ số chấm còn thiếu nhé!`);
                    ctx.setFeedback(`🁣 Chấm thiếu Domino (L77): Cần tổng ${sum} chấm! Nửa trên có ${topDots}, nửa dưới đang có ${curBot}!`, 'normal');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[380px] flex items-center justify-center gap-5 px-1">
                            <div>
                                ${MathKWidgets.buildDominoSVG(topDots, curBot, { horizontal: false, size: 120, clickableBottom: true })}
                            </div>
                            <div class="flex flex-col items-center gap-1.5 bg-[#FFFBEB] border-2 border-[#F59E0B] rounded-2xl p-3">
                                <span class="text-xs font-bold text-[#92400E]">Tổng mục tiêu:</span>
                                <span class="font-num text-4xl text-[#EA580C]">${sum}</span>
                                <span class="text-[11px] font-bold text-[#475569]">${topDots} + <strong class="text-[#DB2777]">${curBot}</strong> = ${topDots + curBot}</span>
                            </div>
                        </div>
                    `;
                    const bZone = ctx.stageEl.querySelector('[data-domino-bottom]');
                    if (bZone) bZone.addEventListener('click', () => {
                        if (!ctx.canInteract() || solved) return;
                        curBot = (curBot + 1) % 7;
                        SoundFX.playCountChime(Math.max(1, curBot));
                        renderMissingDots();
                    });
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            <button type="button" data-act="dmClr" class="px-3 py-1.5 rounded-2xl bg-white border-2 border-[#CBD5E1] text-[#475569] font-bold text-xs">🔄 Xóa chấm</button>
                            <button type="button" data-act="dmChk" class="btn-candy-green px-4 py-1.5 rounded-2xl text-white font-bold text-xs sm:text-sm">✅ Đủ ${sum} chấm rồi!</button>
                        </div>
                    `, (bar) => {
                        bar.querySelector('[data-act="dmClr"]').addEventListener('click', () => { curBot = 0; renderMissingDots(); });
                        bar.querySelector('[data-act="dmChk"]').addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (curBot === botDots) {
                                solved = true;
                                renderMissingDots();
                                ctx.onSolved({
                                    answerNum: botDots,
                                    speech: `Tuyệt vời! ${topDots} chấm cộng ${botDots} chấm bằng đúng ${sum} chấm!`,
                                    banner: `🁣🌟 Chuẩn xác! ${topDots} + ${botDots} = ${sum}!`
                                });
                            } else {
                                ctx.onMistake({
                                    banner: `🁣 Hiện đang có ${topDots} + ${curBot} = ${topDots + curBot} chấm! Cần đủ tổng ${sum} chấm nhé!`,
                                    wrongPickLabel: `${curBot} chấm`
                                });
                            }
                        });
                    });
                }
                return { render: renderMissingDots, revealSolvedState() { curBot = botDots; solved = true; renderMissingDots(); } };
            }

            if (subMode === 'domino_bonds') {
                // Lesson 77 tr.155: Domino Number Bonds (Whole ở trên, 2 nửa Domino ở dưới)
                let solved = false;
                function renderBonds() {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Nhìn quân cờ Domino có ${topDots} chấm và ${botDots} chấm! Điền số tổng vào vòng tròn Whole ở trên nhé!`);
                    ctx.setFeedback(`🁣 Domino Tách–Gộp (L77): Gộp ${topDots} và ${botDots} thành bao nhiêu?`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[400px] flex items-center justify-center gap-4 px-1">
                            <div>${MathKWidgets.buildDominoSVG(topDots, botDots, { horizontal: false, size: 108 })}</div>
                            <div class="flex flex-col items-center gap-1.5">
                                <div class="w-14 h-14 rounded-full border-[3px] ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-dashed border-[#EAB308] text-[#B45309]'} font-num text-2xl flex items-center justify-center shadow">
                                    ${solved ? sum : '?'}
                                </div>
                                <div class="text-xs font-bold text-[#94A3B8]">╱ &nbsp;&nbsp;&nbsp; ╲</div>
                                <div class="flex items-center gap-4">
                                    <div class="w-11 h-11 rounded-full bg-[#EFF6FF] border-2 border-[#3B82F6] font-num text-xl text-[#1D4ED8] flex items-center justify-center">${topDots}</div>
                                    <div class="w-11 h-11 rounded-full bg-[#FFF0F5] border-2 border-[#EC4899] font-num text-xl text-[#BE185D] flex items-center justify-center">${botDots}</div>
                                </div>
                            </div>
                        </div>
                    `;
                    const choices = ctx.singleAnswerMode ? [sum] : ExerciseRegistry.buildSmartChoices(sum, null, 5, 1, 12);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === sum) {
                            solved = true;
                            btn.classList.add('correct-pick');
                            renderBonds();
                            ctx.onSolved({ answerNum: sum, speech: `Đúng rồi! ${topDots} gộp ${botDots} bằng ${sum}!`, banner: `🁣🌟 Chuẩn xác! Tổng Whole là ${sum}!` });
                        } else {
                            ctx.onMistake({ banner: `🁣 Đếm tất cả chấm trên cả 2 nửa quân Domino nhé!`, wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderBonds, revealSolvedState() { solved = true; renderBonds(); } };
            }

            // 9.4A — Phép cộng đặt tính dọc (có nút xoay Ngang/Dọc & tùy chọn ẩn Domino cho Unit 2 Assessment!)
            let isHorizontal = false;
            let showDomino = !ctx.task.noDominoHint;
            let solved = false;

            function renderVertical() {
                ctx.setQuestionSpeech(`Phép cộng đặt tính dọc: ${topDots} cộng ${botDots} bằng mấy?`);
                ctx.setFeedback(
                    ctx.task.noDominoHint
                        ? `🏆 Cộng đặt tính dọc: ${topDots} + ${botDots} = ? (Vạch ngang bên dưới nghĩa là dấu =)`
                        : `🁣 Cộng dọc Domino (L77): ${topDots} + ${botDots} = ? (Thử bấm 🔄 xoay ngang/dọc xem nhé!)`,
                    'normal'
                );

                const eqMarkup = isHorizontal
                    ? `<div class="flex items-center gap-2 font-num text-3xl sm:text-4xl bg-white border-2 border-[#CBD5E1] rounded-2xl px-4 py-3 shadow-sm">
                           <span class="text-[#2563EB]">${topDots}</span>
                           <span class="text-[#EA580C]">+</span>
                           <span class="text-[#DB2777]">${botDots}</span>
                           <span class="text-[#64748B]">=</span>
                           <span class="px-2.5 rounded-xl border-2 ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-dashed border-[#EAB308] text-[#B45309]'}">${solved ? sum : '?'}</span>
                       </div>`
                    : `<div class="bg-white border-2 border-[#CBD5E1] rounded-2xl px-5 py-2 shadow-sm flex flex-col items-end font-num text-3xl sm:text-4xl leading-tight min-w-[96px]">
                           <span class="text-[#2563EB] pr-1">${topDots}</span>
                           <div class="flex items-center justify-between w-full border-b-[3px] border-[#1E293B] pb-1">
                               <span class="text-[#EA580C] text-2xl">+</span>
                               <span class="text-[#DB2777] pr-1">${botDots}</span>
                           </div>
                           <span class="mt-1 px-2 rounded-xl border-2 ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-dashed border-[#EAB308] text-[#B45309]'}">${solved ? sum : '?'}</span>
                       </div>`;

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[420px] flex items-center justify-center gap-4 sm:gap-6 px-1">
                        ${showDomino ? `<div>${MathKWidgets.buildDominoSVG(topDots, botDots, { horizontal: isHorizontal, size: ctx.compact ? 86 : 108 })}</div>` : ''}
                        ${eqMarkup}
                    </div>
                `;

                if (!ctx.compact) {
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            ${ctx.task.noDominoHint
                                ? `<button type="button" data-act="togDom" class="px-3 py-1 rounded-full bg-[#FFFBEB] border-2 border-[#F59E0B] text-[#B45309] font-bold text-xs">${showDomino ? '🙈 Ẩn Domino' : '💡 Xem Domino gợi ý'}</button>`
                                : `<button type="button" data-act="rotDom" class="px-3 py-1 rounded-full bg-[#EFF6FF] border-2 border-[#60A5FA] text-[#1D4ED8] font-bold text-xs">🔄 Xoay ${isHorizontal ? 'dọc' : 'ngang'} Domino</button>`}
                        </div>
                    `, (bar) => {
                        const r = bar.querySelector('[data-act="rotDom"]');
                        if (r) r.addEventListener('click', () => { isHorizontal = !isHorizontal; SoundFX.playCountChime(7); renderVertical(); });
                        const t = bar.querySelector('[data-act="togDom"]');
                        if (t) t.addEventListener('click', () => { showDomino = !showDomino; renderVertical(); });
                    });
                } else {
                    ctx.setActionBar('');
                }

                const choices = ctx.singleAnswerMode ? [sum] : ExerciseRegistry.buildSmartChoices(sum, null, 5, 1, 12);
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === sum) {
                        solved = true;
                        btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                        renderVertical();
                        ctx.onSolved({
                            answerNum: sum,
                            speech: `Tuyệt vời! ${topDots} cộng ${botDots} bằng ${sum}!`,
                            banner: `🁣🌟 Chính xác! ${topDots} + ${botDots} = ${sum}!`
                        });
                    } else {
                        ctx.onMistake({ banner: `🁣 Đếm gộp ${topDots} và ${botDots} xem tổng là mấy nhé!`, wrongBtnEl: btn });
                    }
                });
            }
            return { render: renderVertical, revealSolvedState() { solved = true; renderVertical(); } };
        }
    });

    /* =====================================================================
     * 7. NUMBER PATTERNS — QUY LUẬT LẶP CỦA CON SỐ (L78)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'number_patterns',
        unit: 2,
        stages: [9],
        icon: '🎲',
        shortTag: '🎲 Quy luật Số lặp',
        title: 'Quy luật Lặp của Con số',
        subtitle: 'Chuỗi số trên Xúc xắc, Thanh chục & Khung cà chua (L78)',
        desc: '🎲 Quy luật số lặp (Lesson 78): Quan sát dãy số lặp 1–2–1–2, 3–2–3–2, 5–1–5–1 trên xúc xắc, thanh chục và khung 10 ô cà chua rồi điền số tiếp theo!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const CASES = [
                { medium: 'dice', label: 'Xúc xắc (L78)', seq: [1, 2, 1, 2, 1, 2] },
                { medium: 'dice', label: 'Xúc xắc (L78)', seq: [3, 2, 3, 2, 3, 2] },
                { medium: 'bar', label: 'Thanh chục (L78)', seq: [1, 2, 1, 2, 1, 2] },
                { medium: 'bar', label: 'Thanh chục (L78)', seq: [2, 4, 2, 4, 2, 4] },
                { medium: 'tomato', label: 'Khung cà chua (L78)', seq: [5, 1, 5, 1, 5, 1] },
                { medium: 'tomato', label: 'Khung cà chua (L78)', seq: [4, 2, 4, 2, 4, 2] }
            ];
            const cs = CASES[Math.abs(seed) % CASES.length];
            const missingCount = ctx.compact ? 1 : 2;
            const shownLen = cs.seq.length - missingCount;
            const expectedTail = cs.seq.slice(shownLen);
            let filled = ctx.singleAnswerMode ? [...expectedTail] : [];
            ctx.setAnswerNum(expectedTail[0]);

            function renderItemVisual(val, isMissing, isCur) {
                if (isMissing) {
                    return `<div class="w-11 h-12 sm:w-12 sm:h-14 rounded-xl border-2 border-dashed ${isCur ? 'bg-[#FEF08A] border-[#CA8A04] text-[#854D0E] scale-110' : 'bg-white border-[#CBD5E1] text-[#94A3B8]'} font-num text-xl flex items-center justify-center">?</div>`;
                }
                if (cs.medium === 'dice') {
                    return `<div class="flex flex-col items-center">${Unit1Art.buildDieSVG(val, 40)}<span class="font-num text-xs text-[#334155]">${val}</span></div>`;
                }
                if (cs.medium === 'bar') {
                    const blocks = Array.from({ length: 5 }, (_, k) => {
                        const on = (5 - k) <= val;
                        return `<div class="w-6 h-2 rounded-[2px] border ${on ? 'bg-[#FACC15] border-[#CA8A04]' : 'bg-[#F1F5F9] border-[#CBD5E1]'}"></div>`;
                    }).join('');
                    return `<div class="flex flex-col items-center gap-0.5 p-1 rounded-xl bg-white border border-[#E2E8F0]"><div class="flex flex-col gap-[1px]">${blocks}</div><span class="font-num text-xs text-[#854D0E]">${val}</span></div>`;
                }
                // tomato 5-frame mini
                const cells = Array.from({ length: 5 }, (_, k) => `<div class="w-3.5 h-3.5 rounded border border-[#CBD5E1] flex items-center justify-center text-[10px]">${k < val ? '🍅' : ''}</div>`).join('');
                return `<div class="flex flex-col items-center p-1 rounded-xl bg-white border border-[#FECACA]"><div class="grid grid-cols-5 gap-[1px]">${cells}</div><span class="font-num text-xs text-[#DC2626] mt-0.5">${val}</span></div>`;
            }

            function renderNP() {
                ctx.setActionBar('');
                const shownStr = cs.seq.slice(0, shownLen).join(', ');
                const done = filled.length >= missingCount;
                ctx.setQuestionSpeech(`Nghe quy luật số trên ${cs.label}: ${shownStr}. Hai số tiếp theo là số mấy?`);
                ctx.setFeedback(`🎲 ${cs.label}: ${shownStr} ➔ Chọn số tiếp theo (${filled.length}/${missingCount})!`, 'normal');

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap bg-[#F8FAFC] border-2 border-[#CBD5E1] rounded-2xl p-2.5 shadow-inner">
                        ${cs.seq.map((v, i) => {
                            if (i < shownLen) return renderItemVisual(v, false, false);
                            const fIdx = i - shownLen;
                            if (fIdx < filled.length) return `<div class="ring-2 ring-[#22C55E] rounded-xl">${renderItemVisual(filled[fIdx], false, false)}</div>`;
                            return renderItemVisual(null, true, fIdx === filled.length);
                        }).join('')}
                    </div>
                `;

                if (ctx.singleAnswerMode) {
                    ctx.hideKeypad();
                    ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="npOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Tiếp tục!</button></div>`, (b) => {
                        b.querySelector('[data-act="npOk"]').addEventListener('click', () => ctx.onSolved({ answerNum: expectedTail[0] }));
                    });
                    return;
                }

                if (!done) {
                    const need = expectedTail[filled.length];
                    const choices = ExerciseRegistry.buildSmartChoices(need, [cs.seq[0], cs.seq[1], cs.seq[0] + 1, cs.seq[1] + 1], 5, 1, 6);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === need) {
                            filled.push(picked);
                            SoundFX.playCountChime(filled.length + 5);
                            renderNP();
                            if (filled.length >= missingCount) {
                                ctx.onSolved({
                                    answerNum: expectedTail[0],
                                    speech: `Xuất sắc! Dãy quy luật ${cs.seq.join(', ')} hoàn chỉnh rồi!`,
                                    banner: `🎲🌟 Chuẩn xác! Dãy số lặp ${cs.seq.join(' – ')}!`
                                });
                            }
                        } else {
                            ctx.onMistake({ banner: `🎲 Đọc nhịp số từ đầu: ${shownStr}... xem số kế tiếp là mấy nhé!`, wrongBtnEl: btn });
                        }
                    });
                } else {
                    ctx.hideKeypad();
                }
            }
            return { render: renderNP, revealSolvedState() { filled = [...expectedTail]; renderNP(); } };
        }
    });

    /* =====================================================================
     * 8. UNIT 2 ASSESSMENT ORAL — HẠNG MỤC KIỂM TRA MIỆNG LESSON 79 (TR.158)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'u2_assess_oral',
        unit: 2,
        stages: [10],
        icon: '🏆',
        shortTag: '🏆 Đánh giá miệng Unit 2',
        title: 'Kiểm tra miệng Unit 2 (Lesson 79)',
        subtitle: '8 hình màu 20–62, Số chẵn có gợi ý & Đếm 80–100',
        desc: '🏆 Bộ câu hỏi kiểm tra miệng chuẩn sách Lesson 79 (Book p.158): Bảng 8 hình học–màu sắc–số 20–62, làm quen Số chẵn (0,2,4,6,8) và đếm 80–100 cùng bố mẹ!',
        tracePolicy: 'skip',
        duelReady: false,
        hiddenFromFreePick: true,
        aiComplexity: 1,
        createInstance(ctx) {
            const hint = ctx.task.subModeHint || 'shape_color_num_8';

            if (hint === 'shape_color_num_8') {
                // ĐÚNG 8 hình màu gắn số của Book p.158 / PDF p.165!
                const BOARD8 = [
                    { id: 'c20', shape: 'circle', color: '#3B82F6', colorName: 'xanh dương', shapeName: 'hình tròn', num: 20 },
                    { id: 'o33', shape: 'oval', color: '#EC4899', colorName: 'hồng', shapeName: 'hình bầu dục', num: 33 },
                    { id: 't41', shape: 'triangle', color: '#64748B', colorName: 'xám', shapeName: 'hình tam giác', num: 41 },
                    { id: 's29', shape: 'square', color: '#92400E', colorName: 'nâu', shapeName: 'hình vuông', num: 29 },
                    { id: 'r45', shape: 'rect', color: '#9333EA', colorName: 'tím', shapeName: 'hình chữ nhật', num: 45 },
                    { id: 't58', shape: 'triangle', color: '#22C55E', colorName: 'xanh lá', shapeName: 'hình tam giác', num: 58 },
                    { id: 'o60', shape: 'oval', color: '#EF4444', colorName: 'đỏ', shapeName: 'hình bầu dục', num: 60 },
                    { id: 'c62', shape: 'circle', color: '#EAB308', colorName: 'vàng', shapeName: 'hình tròn', num: 62 }
                ];
                const seed = ctx.task.variantSeed || 1;
                const prompts = seed % 2 === 0 ? [BOARD8[5], BOARD8[4]] : [BOARD8[7], BOARD8[1]];
                let step = 0;
                const foundIds = new Set();

                function render8() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    const cur = prompts[Math.min(step, prompts.length - 1)];
                    ctx.setQuestionSpeech(`Tìm và chạm vào ${cur.shapeName} màu ${cur.colorName} có mang số ${cur.num} nhé!`);
                    ctx.setFeedback(`🏆 Hạng mục 2 (L79 tr.158 — ${step + 1}/${prompts.length}): Chạm vào ${cur.shapeName} màu ${cur.colorName} mang số ${cur.num}!`, 'normal');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] grid grid-cols-4 gap-2 bg-[#F8FAFC] border-2 border-[#CBD5E1] rounded-2xl p-2 shadow-inner">
                            ${BOARD8.map(item => {
                                const done = foundIds.has(item.id);
                                return `
                                    <button type="button" data-b8="${item.id}"
                                        class="p-1.5 rounded-xl border-2 flex items-center justify-center transition active:scale-95 ${
                                            done ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#E2E8F0] hover:border-[#38BDF8]'
                                        }">
                                        ${MathKWidgets.buildColoredShapeSVG(item.shape, item.color, { size: 54, label: String(item.num) })}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-b8]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (btn.dataset.b8 === cur.id) {
                                foundIds.add(cur.id);
                                SoundFX.playCountChime(step + 6);
                                step++;
                                if (step >= prompts.length) {
                                    render8();
                                    ctx.onSolved({
                                        forceSkipTrace: true,
                                        speech: `Xuất sắc! Bé nhận diện chuẩn cả hình dạng, màu sắc và số ${cur.num}!`,
                                        banner: `🏆🌟 Đạt chuẩn Hạng mục 2: Hình 2D, Màu sắc & Số 20–62!`
                                    });
                                } else {
                                    render8();
                                }
                            } else {
                                ctx.onMistake({
                                    banner: `🏆 Tìm đúng ${cur.shapeName} màu ${cur.colorName} có ghi số ${cur.num} nhé!`,
                                    wrongPickLabel: btn.dataset.b8,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                }
                return { render: render8 };
            }

            if (hint === 'oral_even_preview') {
                // Hạng mục 4 Lesson 79 Book p.158: Làm quen Số chẵn có thanh gợi ý (0, 2, 4, 6, 8)
                const cards = [
                    { id: 't3', isEven: false, html: Unit1Art.buildTallySVG(3, { width: 64, height: 42 }), label: '3 gạch' },
                    { id: 'n2', isEven: true, html: `<span class="font-num text-4xl text-[#2563EB]">2</span>`, label: 'Số 2' },
                    { id: 't5', isEven: false, html: Unit1Art.buildTallySVG(5, { width: 64, height: 42 }), label: '5 gạch' },
                    { id: 'n7', isEven: false, html: `<span class="font-num text-4xl text-[#7C3AED]">7</span>`, label: 'Số 7' }
                ];
                let solved = false;

                function renderEven() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech('Nhớ gợi ý nhé: Số chẵn tận cùng bằng 0, 2, 4, 6 hoặc 8! Trong 4 thẻ bên dưới, thẻ nào là SỐ CHẴN?');
                    ctx.setFeedback(`🏆 Hạng mục 4 (L79 tr.158): Dựa theo gợi ý 0, 2, 4, 6, 8 — chọn thẻ SỐ CHẴN!`, 'normal');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2.5 px-1">
                            <div class="px-3.5 py-1.5 rounded-2xl bg-[#FEF9C3] border-2 border-[#EAB308] text-[#854D0E] text-xs sm:text-sm font-bold text-center">
                                💡 Gợi ý sách Math K: Số chẵn là <strong>0, 2, 4, 6, 8</strong>!
                            </div>
                            <div class="w-full grid grid-cols-4 gap-2">
                                ${cards.map(c => `
                                    <button type="button" data-ev="${c.id}"
                                        class="h-24 p-2 rounded-2xl border-[3px] flex flex-col items-center justify-center gap-1 transition active:scale-95 ${
                                            solved && c.isEven ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#CBD5E1] hover:border-[#2563EB]'
                                        }">
                                        ${c.html}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-ev]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (btn.dataset.ev === 'n2') {
                                solved = true;
                                renderEven();
                                ctx.onSolved({
                                    answerNum: 2,
                                    forceSkipTrace: true,
                                    speech: 'Đúng rồi! Số 2 là số chẵn!',
                                    banner: '🏆🌟 Tuyệt vời! Số 2 nằm trong nhóm số chẵn 0, 2, 4, 6, 8!'
                                });
                            } else {
                                ctx.onMistake({
                                    banner: '💡 Nhìn bảng gợi ý màu vàng ở trên: 0, 2, 4, 6, 8 — số nào có trong đó nhé!',
                                    wrongPickLabel: btn.dataset.ev,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                }
                return { render: renderEven };
            }

            // Mặc định: Hạng mục 3 — Đếm miệng 80–100 cùng Bố/Mẹ (L79 tr.158)
            let maxReached = 79;
            function renderOral100() {
                ctx.hideKeypad();
                ctx.setQuestionSpeech('Phần kiểm tra cùng bố mẹ: Bé hãy chỉ tay và đếm to từ tám mươi đến một trăm nhé!');
                ctx.setFeedback('👨‍👩‍👧 Bố/mẹ cùng bé chạm đọc to dãy 80–100 rồi chọn đánh giá bên dưới nhé!', 'normal');

                let grid = '';
                for (let n = 80; n <= 100; n++) {
                    const done = n <= maxReached;
                    const isTen = n % 10 === 0;
                    grid += `
                        <button type="button" data-o100="${n}"
                            class="h-8 sm:h-9 rounded-lg font-num text-xs sm:text-sm border-2 transition ${
                                done ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]'
                                    : (isTen ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#B45309] font-bold' : 'bg-white border-[#CBD5E1] text-[#334155]')
                            }">${n}</button>
                    `;
                }

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                        <div class="text-xs font-bold text-[#6B21A8] bg-[#FAF5FF] border border-[#D8B4FE] px-3 py-0.5 rounded-full">
                            🏆 Hạng mục 3 (L79 tr.158): Đếm miệng 80 → 100
                        </div>
                        <div class="w-full grid grid-cols-7 gap-1 bg-[#F8FAFC] border-2 border-[#CBD5E1] rounded-2xl p-2">
                            ${grid}
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-o100]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const n = Number(btn.dataset.o100);
                        maxReached = n;
                        SoundFX.playCountChime(((n - 80) % 10) + 1);
                        renderOral100();
                    });
                });

                ctx.setActionBar(`
                    <div class="flex items-center justify-center gap-2 flex-wrap">
                        <button type="button" data-act="u2Need" class="px-3.5 py-2 rounded-2xl bg-[#FFF7ED] border-2 border-[#FB923C] text-[#C2410C] font-bold text-xs sm:text-sm">
                            🟠 Cần ôn thêm (ghi sổ Ôn cam)
                        </button>
                        <button type="button" data-act="u2Pass" class="btn-candy-green px-4 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                            ✅ Bé đếm tốt 80–100!
                        </button>
                    </div>
                `, (bar) => {
                    bar.querySelector('[data-act="u2Need"]').addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        if (typeof state !== 'undefined' && Array.isArray(state.assessmentWeakSet) && !state.assessmentWeakSet.includes('u2_oral_20_100')) {
                            state.assessmentWeakSet.push('u2_oral_20_100');
                        }
                        ctx.onSolved({
                            forceSkipTrace: true,
                            speech: 'Đã ghi nhận mục đếm tám mươi đến một trăm vào vòng ôn bổ sung Lesson 80 rồi!',
                            banner: '🟠 Đã đánh dấu cần ôn thêm mục Đếm 80–100!',
                            delayMs: 1200
                        });
                    });
                    bar.querySelector('[data-act="u2Pass"]').addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        ctx.onSolved({
                            forceSkipTrace: true,
                            speech: 'Hoan hô! Bé đếm từ tám mươi lên một trăm siêu giỏi luôn!',
                            banner: '🗣️🌟 Tuyệt vời! Đạt chuẩn Đếm miệng 80–100!',
                            delayMs: 1200
                        });
                    });
                });
            }
            return { render: renderOral100 };
        }
    });
})();
