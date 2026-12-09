/* =========================================================================
 * CÁC DẠNG BÀI TẬP UNIT 1 — CHẶNG 4, CHẶNG 5, GÓC THƯỞNG & KIỂM TRA (L25 -> L40)
 * ========================================================================= */
(function () {
    if (typeof ExerciseRegistry === 'undefined') return;

    /* =====================================================================
     * 8. DAYS OF WEEK — 7 THỨ TRONG TUẦN (LESSON 27, 39)
     * ===================================================================== */
    const WEEK_DAYS = [
        { vi: 'Thứ Hai', short: 'T2', en: 'Monday', color: '#EF4444', bg: '#FEE2E2' },
        { vi: 'Thứ Ba', short: 'T3', en: 'Tuesday', color: '#F97316', bg: '#FFEDD5' },
        { vi: 'Thứ Tư', short: 'T4', en: 'Wednesday', color: '#EAB308', bg: '#FEF9C3' },
        { vi: 'Thứ Năm', short: 'T5', en: 'Thursday', color: '#22C55E', bg: '#DCFCE7' },
        { vi: 'Thứ Sáu', short: 'T6', en: 'Friday', color: '#0EA5E9', bg: '#E0F2FE' },
        { vi: 'Thứ Bảy', short: 'T7', en: 'Saturday', color: '#8B5CF6', bg: '#EDE9FE' },
        { vi: 'Chủ Nhật', short: 'CN', en: 'Sunday', color: '#EC4899', bg: '#FCE7F3' }
    ];

    ExerciseRegistry.register({
        key: 'days_of_week',
        unit: 1,
        stages: [4, 5],
        icon: '🚂',
        shortTag: '🚂 7 Thứ tuần',
        title: '7 Thứ trong tuần',
        subtitle: 'Đoàn tàu 7 ngày & tìm ngày tiếp theo',
        desc: '🚂 7 Thứ trong tuần (Lesson 27): Ghi nhớ đúng vòng tròn Thứ Hai → Chủ Nhật và tìm ngày tiếp theo nối vào đoàn tàu 7 toa!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const hint = ctx.task.subModeHint || null;
            const askCount7 = !hint && !ctx.compact && (seed % 5 === 4);

            if (askCount7) {
                ctx.setAnswerNum(7);
                let solved = false;
                function renderCount7() {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech('Một tuần lễ có tất cả bao nhiêu ngày? Bé đếm số toa tàu từ Thứ Hai đến Chủ Nhật rồi chọn số đúng nhé!');
                    ctx.setFeedback('🚂 Một tuần có tất cả MẤY ngày? Đếm các toa tàu rồi chọn số nhé!', 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[460px] flex flex-col items-center gap-2 px-1">
                            <div class="text-xs font-bold text-[#0369A1] bg-[#E0F2FE] border border-[#7DD3FC] px-3 py-0.5 rounded-full">
                                📅 Một tuần có mấy ngày? (Lesson 27)
                            </div>
                            <div class="w-full flex flex-wrap items-center justify-center gap-1 bg-white/95 border-2 border-[#BAE6FD] rounded-2xl p-2.5 shadow-sm">
                                ${WEEK_DAYS.map(d => `
                                    <div style="background:${d.bg};border-color:${d.color};color:${d.color};"
                                        class="px-2 py-1.5 rounded-xl border-2 font-bold text-[11px] sm:text-xs shadow-sm">${d.vi}</div>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    const choices = ctx.singleAnswerMode ? [7] : [5, 6, 7, 8, 9];
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === 7) {
                            solved = true;
                            btn.classList.add('correct-pick');
                            ctx.onSolved({
                                answerNum: 7,
                                speech: 'Đúng rồi! Một tuần có đúng bảy ngày!',
                                banner: '📅✨ Tuyệt vời! Một tuần lễ có đúng 7 ngày!'
                            });
                        } else {
                            ctx.onMistake({
                                banner: '📅 Bé đếm lại các toa từ Thứ Hai đến Chủ Nhật xem có mấy ngày nhé!',
                                speech: 'Bé đếm lại từ Thứ Hai đến Chủ Nhật xem có mấy ngày nhé!',
                                wrongPickLabel: `chọn ${picked}`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                }
                return { render: renderCount7, revealSolvedState() { solved = true; renderCount7(); } };
            }

            // Nhánh chính: Đoàn tàu 3 toa liên tiếp -> hỏi toa tiếp theo là Thứ mấy?
            const startIdx = seed % 7;
            const d0 = WEEK_DAYS[startIdx];
            const d1 = WEEK_DAYS[(startIdx + 1) % 7];
            const d2 = WEEK_DAYS[(startIdx + 2) % 7];
            const answerIdx = (startIdx + 3) % 7;
            const ansDay = WEEK_DAYS[answerIdx];

            // Tạo 4 lựa chọn gồm đáp án đúng + 3 thứ khác
            const wrongIndices = ExerciseRegistry.seededShuffle(
                [0, 1, 2, 3, 4, 5, 6].filter(i => i !== answerIdx),
                seed + 11
            ).slice(0, ctx.compact ? 2 : 3);
            const optIndices = ctx.singleAnswerMode
                ? [answerIdx]
                : ExerciseRegistry.seededShuffle([answerIdx, ...wrongIndices], seed + 29);

            let solved = false;

            function render() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Đoàn tàu đang đi qua ${d0.vi}, ${d1.vi}, ${d2.vi}. Toa tiếp theo là thứ mấy?`);
                ctx.setFeedback(
                    ctx.singleAnswerMode
                        ? `👀 Sau ${d2.vi} là ${ansDay.vi}! Bé chạm vào thẻ ${ansDay.vi} nhé!`
                        : `🚂 ${d0.vi} ➔ ${d1.vi} ➔ ${d2.vi} ➔ Tiếp theo là ngày nào nhỉ?`,
                    'normal'
                );

                const showEn = ctx.showEnglishTerms;
                const carHTML = (dayObj, isQ = false) => {
                    if (isQ) {
                        return `
                            <div class="px-2.5 sm:px-3.5 py-2 rounded-2xl border-[3px] font-bold text-xs sm:text-sm flex flex-col items-center justify-center min-w-[68px] sm:min-w-[82px] shadow-sm ${
                                solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-[#FEF9C3] border-dashed border-[#F59E0B] text-[#B45309] animate-pulse'
                            }">
                                <span>${solved ? ansDay.vi : '?'}</span>
                                ${showEn && solved ? `<span class="text-[9px] opacity-80">${ansDay.en}</span>` : ''}
                            </div>
                        `;
                    }
                    return `
                        <div style="background:${dayObj.bg};border-color:${dayObj.color};color:${dayObj.color};"
                            class="px-2 sm:px-3 py-2 rounded-2xl border-2 font-bold text-[11px] sm:text-sm flex flex-col items-center justify-center min-w-[60px] sm:min-w-[78px] shadow-sm">
                            <span>${dayObj.vi}</span>
                            ${showEn ? `<span class="text-[9px] opacity-80">${dayObj.en}</span>` : ''}
                        </div>
                    `;
                };

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[470px] flex flex-col items-center gap-2.5 px-1">
                        <div class="w-full flex items-center justify-center gap-1 flex-wrap bg-[#F0F9FF] border-2 border-[#BAE6FD] rounded-2xl p-2 shadow-inner">
                            <span class="text-xl sm:text-2xl mr-0.5">🚂</span>
                            ${carHTML(d0)}
                            <span class="text-[#64748B] font-bold">➔</span>
                            ${carHTML(d1)}
                            <span class="text-[#64748B] font-bold">➔</span>
                            ${carHTML(d2)}
                            <span class="text-[#F59E0B] font-bold">➔</span>
                            ${carHTML(null, true)}
                        </div>
                        <div class="w-full grid ${optIndices.length <= 2 ? 'grid-cols-2' : (optIndices.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4')} gap-2">
                            ${optIndices.map(idx => {
                                const d = WEEK_DAYS[idx];
                                return `
                                    <button type="button" data-day-idx="${idx}"
                                        class="num-card py-2 px-2 rounded-2xl font-bold text-xs sm:text-sm text-[#5A1830] flex flex-col items-center justify-center transition active:scale-95 ${
                                            solved && idx === answerIdx ? 'correct-pick' : ''
                                        }">
                                        <span>${d.vi}</span>
                                        ${showEn ? `<span class="text-[10px] opacity-70">${d.en}</span>` : ''}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;

                ctx.stageEl.querySelectorAll('[data-day-idx]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const pickedIdx = Number(btn.dataset.dayIdx);
                        if (pickedIdx === answerIdx) {
                            solved = true;
                            render();
                            ctx.onSolved({
                                speech: `Chuẩn rồi! Sau ${d2.vi} chính là ${ansDay.vi}!`,
                                banner: `🚂🌟 Đúng rồi! ${d0.vi} ➔ ${d1.vi} ➔ ${d2.vi} ➔ ${ansDay.vi}!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `🚂 Đọc nhẩm lại nhé: ${d0.vi}, ${d1.vi}, ${d2.vi}... rồi đến thứ mấy nào?`,
                                speech: `Chưa đúng rồi! Bé đọc lại: ${d0.vi}, ${d1.vi}, ${d2.vi}, rồi đến thứ mấy nhỉ?`,
                                wrongPickLabel: WEEK_DAYS[pickedIdx].vi,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }

            return {
                render,
                revealSolvedState() { solved = true; render(); }
            };
        }
    });

    /* =====================================================================
     * 9. NUMBER LINE HOP — ẾCH & KANGAROO NHẢY TRỤC SỐ (L28, L32, L36)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'number_line_hop',
        unit: 1,
        stages: [4, 5],
        icon: '🐸',
        shortTag: '🐸 Trục số',
        title: 'Nhảy cóc Trục số',
        subtitle: 'Ếch nhảy +2, Frog Hop (1–8) & Kangaroo (12–19)',
        desc: '🐸 Nhảy trên Trục số (Lessons 28, 32, 36): Chú ếch xanh và chuột túi Kangaroo nhảy từng vòng cung tiến sang phải để thực hiện phép cộng trực quan!',
        tracePolicy: 'auto',
        duelReady: 'compact',
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const stageId = ctx.task.stageId || '';
            const isU3Hop = stageId === 'u3_s12';
            const isKangaroo = !isU3Hop && stageId === 'u1_s5' && (seed % 2 === 1);
            const isFrogAdd = !isU3Hop && stageId === 'u1_s5' && !isKangaroo;

            let startNum = 5, hops = 2, animal = '🐸', titleTag = '🐸 Ếch nhảy +2 trên trục số (L28)';
            if (isU3Hop) {
                const isMoose = seed % 2 === 1;
                const pairs = isMoose
                    ? [[14, 4], [13, 2], [15, 4], [16, 3], [12, 5], [21, 2]]
                    : [[17, 2], [14, 3], [17, 1], [19, 1], [15, 4], [16, 5]];
                [startNum, hops] = pairs[Math.abs(seed) % pairs.length];
                animal = isMoose ? '🦌' : '🦗';
                titleTag = isMoose ? '🦌 Nai sừng tấm di cư tới 23 (L110)' : '🦗 Châu chấu nhảy vượt 20 (L106)';
            } else if (isKangaroo) {
                const pairs = [[12, 2], [14, 1], [15, 1], [15, 2], [16, 2], [18, 1]];
                [startNum, hops] = pairs[seed % pairs.length];
                animal = '🦘';
                titleTag = '🦘 Kangaroo Hop trên trục số 12–19 (L36)';
            } else if (isFrogAdd) {
                const pairs = [[2, 2], [3, 3], [2, 4], [4, 3], [3, 2], [5, 3]];
                [startNum, hops] = pairs[seed % pairs.length];
                animal = '🐸';
                titleTag = '🐸 Frog Hop Cộng trên trục số 1–8 (L32)';
            } else {
                const starts = [2, 5, 10, 13, 15, 17];
                startNum = starts[seed % starts.length];
                hops = 2;
            }
            const landNum = startNum + hops;
            ctx.setAnswerNum(landNum);

            // Cửa sổ trục số gọn 8 vạch xung quanh startNum..landNum
            let winStart = Math.max(0, startNum - 1);
            const winLen = ctx.compact ? 7 : 8;
            if (winStart + winLen - 1 < landNum + 1) {
                winStart = Math.max(0, landNum + 1 - (winLen - 1));
            }
            const ticks = [];
            for (let i = 0; i < winLen; i++) ticks.push(winStart + i);

            let hopsDone = (ctx.singleAnswerMode || ctx.compact) ? hops : 0;
            let solved = false;

            function render() {
                const curPos = startNum + hopsDone;
                const readyToPick = hopsDone >= hops;
                ctx.setQuestionSpeech(
                    `${animal === '🦘' ? 'Chuột túi' : 'Chú ếch'} đang đứng ở số ${startNum}. Nhảy tiến thêm ${hops} bước thì đáp xuống số mấy?`
                );
                ctx.setFeedback(
                    readyToPick
                        ? `🎯 Đã nhảy đủ ${hops} bước! Chạm vào số đích (${startNum} + ${hops}) bên dưới nhé!`
                        : `${animal} Đang ở số ${curPos}! Bấm nút "${animal} Nhảy +1" (${hopsDone}/${hops} bước)!`,
                    readyToPick ? 'encourage' : 'normal'
                );

                // Vẽ các vòng cung nhảy bằng SVG ngang phía trên các vạch số
                const stepW = 100 / ticks.length;
                let arcsSVG = '';
                for (let h = 0; h < hopsDone; h++) {
                    const x1 = ((startNum + h - winStart) + 0.5) * stepW;
                    const x2 = ((startNum + h + 1 - winStart) + 0.5) * stepW;
                    const xm = (x1 + x2) / 2;
                    arcsSVG += `<path d="M ${x1} 30 Q ${xm} 4 ${x2} 30" fill="none" stroke="#16A34A" stroke-width="2.2" stroke-dasharray="3 2"/>
                        <text x="${xm}" y="12" text-anchor="middle" fill="#15803D" font-size="7.5" font-weight="900">+1</text>`;
                }
                const animalLeftPct = ((curPos - winStart) + 0.5) * stepW;

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[470px] flex flex-col items-center gap-2 px-1">
                        <div class="flex items-center gap-2 flex-wrap justify-center">
                            <span class="text-[10px] sm:text-xs font-bold text-[#166534] bg-[#DCFCE7] border border-[#86EFAC] px-2.5 py-0.5 rounded-full">
                                ${titleTag}
                            </span>
                            <span class="font-num text-base sm:text-xl text-[#15803D] bg-white border-2 border-[#4ADE80] px-3 py-0.5 rounded-xl shadow-sm">
                                ${startNum} + ${hops} = ${solved ? landNum : '?'}
                            </span>
                        </div>
                        <div class="w-full bg-gradient-to-b from-[#F0FDF4] to-[#DCFCE7] border-2 border-[#4ADE80] rounded-2xl px-2 pt-2 pb-2.5 shadow-inner relative">
                            <div class="relative h-10 w-full">
                                <svg viewBox="0 0 100 32" preserveAspectRatio="none" class="w-full h-full overflow-visible">${arcsSVG}</svg>
                                <div class="absolute bottom-0 -translate-x-1/2 text-xl sm:text-2xl transition-all duration-300 pointer-events-none" style="left:${animalLeftPct.toFixed(1)}%">${animal}</div>
                            </div>
                            <div class="w-full h-1 bg-[#16A34A] rounded-full mb-1.5"></div>
                            <div class="grid gap-1" style="grid-template-columns: repeat(${ticks.length}, minmax(0, 1fr));">
                                ${ticks.map(n => {
                                    const isStart = n === startNum;
                                    const isCur = n === curPos;
                                    const isAns = solved && n === landNum;
                                    return `
                                        <button type="button" data-tick="${n}"
                                            class="py-1 rounded-xl font-num text-sm sm:text-base border-2 transition ${
                                                isAns ? 'bg-[#22C55E] border-[#15803D] text-white scale-110 shadow'
                                                    : (isCur ? 'bg-[#FEF08A] border-[#EAB308] text-[#854D0E] font-bold'
                                                        : (isStart ? 'bg-[#BBF7D0] border-[#22C55E] text-[#166534]' : 'bg-white border-[#CBD5E1] text-[#334155]'))
                                            }">${n}</button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    </div>
                `;

                // Cho phép chạm trực tiếp lên vạch tiếp theo để nhảy hoặc chạm vạch đích sau khi đã nhảy đủ
                ctx.stageEl.querySelectorAll('[data-tick]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const n = Number(btn.dataset.tick);
                        if (!readyToPick && n === curPos + 1) {
                            hopsDone++;
                            SoundFX.playCountChime(hopsDone + 3);
                            if (ctx.scope === 'adventure') speakVietnamese(`${hopsDone} bước!`);
                            render();
                        } else if (readyToPick) {
                            checkLanding(n, btn);
                        }
                    });
                });

                if (!readyToPick && !ctx.compact) {
                    ctx.hideKeypad();
                    ctx.setActionBar(`
                        <div class="flex justify-center">
                            <button type="button" data-act="hop1"
                                class="btn-candy-green px-6 py-2 rounded-2xl text-white font-bold text-xs sm:text-base shadow-sm">
                                ${animal} Nhảy tiến +1 bước (${hopsDone}/${hops})
                            </button>
                        </div>
                    `, (bar) => {
                        const hb = bar.querySelector('[data-act="hop1"]');
                        if (hb) hb.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            hopsDone++;
                            SoundFX.playCountChime(hopsDone + 3);
                            if (ctx.scope === 'adventure') speakVietnamese(`${hopsDone} bước!`);
                            render();
                        });
                    });
                } else {
                    ctx.setActionBar('');
                    const choices = ctx.singleAnswerMode
                        ? [landNum]
                        : ExerciseRegistry.buildSmartChoices(landNum, ticks, 5, winStart, winStart + winLen - 1);
                    ctx.setKeypad(choices, (picked, btn) => checkLanding(picked, btn));
                }
            }

            function checkLanding(picked, btn) {
                if (picked === landNum) {
                    solved = true;
                    hopsDone = hops;
                    if (btn) btn.classList.add(ctx.scope === 'adventure' ? 'correct-pick' : 'duel-key-correct');
                    render();
                    ctx.onSolved({
                        answerNum: landNum,
                        speech: `Hoan hô! ${startNum} nhảy thêm ${hops} bước đáp đúng số ${landNum}!`,
                        banner: `${animal}🌟 Chính xác! ${startNum} + ${hops} = ${landNum}!`
                    });
                } else {
                    ctx.onMistake({
                        banner: `${animal} Chưa phải ${picked}! Nhìn xem ${animal} đang đáp ở số mấy trên trục số nhé!`,
                        speech: `Chưa phải ${picked}, bé nhìn kĩ số dưới chân ${animal === '🦘' ? 'chuột túi' : 'chú ếch'} nhé!`,
                        wrongPickLabel: `chọn ${picked}`,
                        wrongBtnEl: btn
                    });
                }
            }

            return {
                render,
                revealSolvedState() { solved = true; hopsDone = hops; render(); }
            };
        }
    });

    /* =====================================================================
     * 10. NUMBER BONDS — TẠO THÀNH 5, TẠO THÀNH 4 & TÁCH-GỘP WHOLE-PART (L29, L34, L35)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'number_bonds',
        unit: 1,
        stages: [4, 5],
        icon: '🔗',
        shortTag: '🔗 Tách–Gộp số',
        title: 'Tách–Gộp & Tạo 4, 5',
        subtitle: 'Bàn tay 5 ngón, Hạt sồi, Hạt táo 4 & Whole–Part',
        desc: '🔗 Tách–Gộp số (Lessons 29, 34, 35): Làm chủ mọi cách tạo thành 5 (khung 5 ô, bàn tay, sóc nhặt hạt), tạo thành 4 (quả táo bổ đôi) & sơ đồ Whole–Part–Part!',
        tracePolicy: 'optional_target',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const stageId = ctx.task.stageId || '';

            // Nhánh Unit 2 Chặng 8 (Lesson 64: tách 6, 7) & Unit 3 Chặng 11 (Lesson 96: tách 8, 9)!
            if ((stageId === 'u2_s8' || stageId === 'u3_s11' || ctx.task.subModeHint === 'bond_multi_ways') && !ctx.compact) {
                const targetW = stageId === 'u3_s11' ? (seed % 2 === 0 ? 8 : 9) : (seed % 2 === 0 ? 6 : 7);
                const needWays = 3;
                const foundPairs = ctx.singleAnswerMode ? [`1+${targetW - 1}`, `2+${targetW - 2}`, `3+${targetW - 3}`] : [];
                let curLeft = 0;
                let curRight = 0;
                ctx.setAnswerNum(targetW);

                function renderMultiWays() {
                    ctx.hideKeypad();
                    const rem = targetW - curLeft - curRight;
                    ctx.setQuestionSpeech(`Chú hải ly có ${targetW} khúc gỗ! Bé hãy tách thành ${needWays} cách khác nhau nhé! Đã tìm được ${foundPairs.length} cách!`);
                    ctx.setFeedback(`🦫 Tìm ${needWays} cách tách KHÁC NHAU cho số ${targetW} (đã tìm: ${foundPairs.length}/${needWays})!`, foundPairs.length > 0 ? 'encourage' : 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-1.5 px-1">
                            <div class="flex items-center gap-1.5 flex-wrap justify-center">
                                <span class="text-xs font-bold text-[#92400E] bg-[#FEF3C7] border border-[#F59E0B] px-2.5 py-0.5 rounded-full">🦫 Tách ${targetW} gỗ (${foundPairs.length}/${needWays} cách)</span>
                                ${foundPairs.map(p => `<span class="text-[11px] font-num bg-[#DCFCE7] border border-[#22C55E] text-[#15803D] px-2 py-0.5 rounded-lg">✓ ${p}=${targetW}</span>`).join('')}
                            </div>
                            <div class="text-sm font-bold text-[#78350F]">Còn chưa chia (${rem}): ${'🪵'.repeat(rem) || '<span class="text-[#15803D]">✓ Đủ!</span>'}</div>
                            <div class="w-full grid grid-cols-2 gap-2.5">
                                <div class="bg-[#EFF6FF] border-2 border-[#60A5FA] rounded-2xl p-2 text-center min-h-[58px]">
                                    <div class="font-num text-xs text-[#1D4ED8]">Phần Trái: ${curLeft}</div>
                                    <div class="text-base">${'🪵'.repeat(curLeft)}</div>
                                </div>
                                <div class="bg-[#FFF0F5] border-2 border-[#F472B6] rounded-2xl p-2 text-center min-h-[58px]">
                                    <div class="font-num text-xs text-[#BE185D]">Phần Phải: ${curRight}</div>
                                    <div class="text-base">${'🪵'.repeat(curRight)}</div>
                                </div>
                            </div>
                        </div>
                    `;
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-1.5 flex-wrap">
                            ${ctx.singleAnswerMode ? '' : `
                                <button type="button" data-act="mwL" ${rem <= 0 ? 'disabled' : ''} class="px-3 py-1.5 rounded-2xl bg-[#DBEAFE] border-2 border-[#3B82F6] text-[#1D4ED8] font-bold text-xs ${rem <= 0 ? 'opacity-40' : ''}">⬅️ Trái</button>
                                <button type="button" data-act="mwR" ${rem <= 0 ? 'disabled' : ''} class="px-3 py-1.5 rounded-2xl bg-[#FCE7F3] border-2 border-[#EC4899] text-[#BE185D] font-bold text-xs ${rem <= 0 ? 'opacity-40' : ''}">Phải ➡️</button>
                                <button type="button" data-act="mwClr" class="px-2.5 py-1.5 rounded-2xl bg-white border-2 border-[#CBD5E1] text-[#475569] font-bold text-xs">🔄</button>
                            `}
                            <button type="button" data-act="mwAdd" class="btn-candy-green px-4 py-1.5 rounded-2xl text-white font-bold text-xs">✅ Ghi cách (${curLeft}+${curRight})</button>
                        </div>
                    `, (bar) => {
                        const l = bar.querySelector('[data-act="mwL"]');
                        const r = bar.querySelector('[data-act="mwR"]');
                        const clr = bar.querySelector('[data-act="mwClr"]');
                        if (l) l.addEventListener('click', () => { if (!ctx.canInteract() || rem <= 0) return; curLeft++; SoundFX.playCountChime(curLeft + 2); renderMultiWays(); });
                        if (r) r.addEventListener('click', () => { if (!ctx.canInteract() || rem <= 0) return; curRight++; SoundFX.playCountChime(curRight + 4); renderMultiWays(); });
                        if (clr) clr.addEventListener('click', () => { curLeft = 0; curRight = 0; renderMultiWays(); });
                        bar.querySelector('[data-act="mwAdd"]').addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (ctx.singleAnswerMode) {
                                ctx.onSolved({ answerNum: targetW, speech: `Xuất sắc! Bé đã xem ${needWays} cách tách số ${targetW}!` });
                                return;
                            }
                            if (curLeft + curRight !== targetW) {
                                ctx.onMistake({ banner: `🦫 Bé cần chia hết cả ${targetW} khúc gỗ sang 2 bên nhé!`, wrongPickLabel: 'chưa chia hết' });
                                return;
                            }
                            const key = `${curLeft}+${curRight}`;
                            if (foundPairs.includes(key)) {
                                SoundFX.playCuteOops();
                                ctx.setFeedback(`💡 Cách ${key} đã ghi rồi! Bé bấm 🔄 rồi tách theo cặp số khác nhé!`, 'encourage');
                                return;
                            }
                            foundPairs.push(key);
                            curLeft = 0;
                            curRight = 0;
                            SoundFX.playCountChime(foundPairs.length * 3);
                            renderMultiWays();
                            if (foundPairs.length >= needWays) {
                                ctx.onSolved({ answerNum: targetW, speech: `Tuyệt vời! Bé tìm đủ ${needWays} cách tách khác nhau cho số ${targetW}!`, banner: `🦫🌟 Siêu giỏi! Đã tìm đủ ${needWays} cách tách số ${targetW}!` });
                            }
                        });
                    });
                }
                return { render: renderMultiWays, revealSolvedState() { renderMultiWays(); } };
            }

            let subMode;
            if (ctx.compact) {
                subMode = ['five_frame_make', 'acorns_make_5', 'bond_missing_part'][seed % 3];
            } else if (stageId === 'u1_s4') {
                subMode = ['five_frame_make', 'fingers_make_5', 'acorns_make_5'][seed % 3];
            } else if (stageId === 'u1_s5') {
                subMode = ['bond_missing_part', 'bond_open_split', 'apple_seeds_4'][seed % 3];
            } else {
                const all = ['five_frame_make', 'fingers_make_5', 'acorns_make_5', 'bond_missing_part', 'bond_open_split', 'apple_seeds_4'];
                subMode = all[seed % all.length];
            }

            // Thông số cho từng nhánh
            const a5 = (seed % 5); // 0..4
            const need5 = 5 - a5;
            let added5 = ctx.singleAnswerMode ? need5 : 0;

            const wholePool = [3, 4, 5, 6, 7, 8];
            const whole = wholePool[seed % wholePool.length];
            const knownPart = 1 + (seed % Math.max(1, whole - 1));
            const missingPart = whole - knownPart;

            let openLeft = ctx.singleAnswerMode ? Math.floor(whole / 2) : 0;
            let openRight = ctx.singleAnswerMode ? (whole - Math.floor(whole / 2)) : 0;
            let appleLeft = ctx.singleAnswerMode ? 2 : 0;
            let appleRight = ctx.singleAnswerMode ? 2 : 0;
            let solved = false;

            const primaryAnswer = (subMode === 'bond_missing_part')
                ? missingPart
                : (subMode === 'bond_open_split' ? whole : (subMode === 'apple_seeds_4' ? 4 : need5));
            ctx.setAnswerNum(primaryAnswer);

            function render() {
                if (subMode === 'five_frame_make') {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Khung năm ô có sẵn ${a5} chấm tím. Bé chạm tô thêm chấm vàng cho đầy 5 ô rồi chọn số chấm vừa thêm nhé!`);
                    ctx.setFeedback(`🖐️ Đã có ${a5} chấm tím. Cần thêm mấy chấm nữa để đủ 5? (${a5} + [?] = 5)`, 'normal');
                    const cells = [1, 2, 3, 4, 5].map(i => {
                        const isA = i <= a5;
                        const isB = !isA && i <= a5 + added5;
                        return `
                            <button type="button" data-f5="${i}" ${isA ? 'disabled' : ''}
                                class="w-11 h-11 sm:w-14 sm:h-14 rounded-xl border-2 flex items-center justify-center transition ${
                                    isA ? 'bg-[#F3E8FF] border-[#A855F7]' : (isB ? 'bg-[#FEF9C3] border-[#EAB308]' : 'bg-white border-[#CBD5E1] hover:border-[#F59E0B]')
                                }">
                                ${isA ? '<span class="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#9333EA] block"></span>'
                                    : (isB ? '<span class="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#F59E0B] block"></span>' : '')}
                            </button>
                        `;
                    }).join('');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[420px] flex flex-col items-center gap-2 px-1">
                            <div class="font-num text-2xl sm:text-3xl text-[#6B21A8] bg-white border-2 border-[#D8B4FE] px-4 py-1 rounded-2xl shadow-sm">
                                ${a5} + <span class="text-[#D97706]">${solved ? need5 : '?'}</span> = 5
                            </div>
                            <div class="flex items-center justify-center gap-1.5 bg-[#FAF5FF] border-2 border-[#C084FC] p-2 rounded-2xl shadow-inner">${cells}</div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-f5]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || ctx.singleAnswerMode) return;
                            const idx = Number(btn.dataset.f5);
                            if (idx <= a5) return;
                            const nextAdded = idx - a5;
                            added5 = (nextAdded === added5) ? Math.max(0, added5 - 1) : nextAdded;
                            SoundFX.playCountChime(added5 + 3);
                            render();
                        });
                    });
                    const choices = ctx.singleAnswerMode ? [need5] : [0, 1, 2, 3, 4, 5];
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === need5) {
                            added5 = need5;
                            solved = true;
                            btn.classList.add(ctx.scope === 'adventure' ? 'correct-pick' : 'duel-key-correct');
                            render();
                            ctx.onSolved({ answerNum: need5, speech: `Đúng rồi! ${a5} cộng ${need5} bằng 5!`, banner: `🖐️🌟 Tuyệt vời! ${a5} + ${need5} = 5!` });
                        } else {
                            ctx.onMistake({ banner: `🖐️ Chạm điền đầy cả 5 ô rồi đếm số chấm màu vàng vừa thêm nhé!`, wrongPickLabel: `chọn ${picked}`, wrongBtnEl: btn });
                        }
                    });
                } else if (subMode === 'fingers_make_5') {
                    const raised = a5 + added5;
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Bàn tay đang giơ ${a5} ngón! Cần bật thêm mấy ngón đang gập nữa để đủ 5 ngón tay?`);
                    ctx.setFeedback(`🖐️ Đang giơ ${a5} ngón (chạm ngón gập để bật lên!). ${a5} + [?] = 5?`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[420px] flex items-center justify-center gap-4 px-1">
                            ${Unit1Art.buildHandSVG(raised)}
                            <div class="flex flex-col items-center bg-[#FFFBEB] border-2 border-[#F59E0B] rounded-2xl px-4 py-2.5 shadow-sm">
                                <span class="text-[11px] font-bold text-[#92400E]">Bàn tay 5 ngón (L29)</span>
                                <div class="font-num text-3xl text-[#1E293B] mt-1">${a5} + <span class="text-[#EA580C]">${solved ? need5 : '?'}</span> = 5</div>
                                <span class="text-[10px] font-bold text-[#B45309] mt-1">Đã bật thêm: ${added5} ngón</span>
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-folded-finger]').forEach(el => {
                        el.addEventListener('click', () => {
                            if (!ctx.canInteract() || ctx.singleAnswerMode) return;
                            if (added5 < need5) {
                                added5++;
                                SoundFX.playCountChime(added5 + 4);
                                render();
                            }
                        });
                    });
                    const choices = ctx.singleAnswerMode ? [need5] : [0, 1, 2, 3, 4, 5];
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === need5) {
                            added5 = need5;
                            solved = true;
                            btn.classList.add('correct-pick');
                            render();
                            ctx.onSolved({ answerNum: need5, speech: `Chuẩn rồi! ${a5} ngón thêm ${need5} ngón là đủ 5 ngón tay!`, banner: `🖐️🌟 Đúng rồi! ${a5} + ${need5} = 5 ngón!` });
                        } else {
                            ctx.onMistake({ banner: `🖐️ Chạm vào các ngón đang gập để đếm xem cần thêm mấy ngón nữa đủ 5 nhé!`, wrongPickLabel: `chọn ${picked}`, wrongBtnEl: btn });
                        }
                    });
                } else if (subMode === 'acorns_make_5') {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Bạn sóc Squeak có ${a5} hạt sồi. Chọn khay hạt sồi cho bạn Scratch để hai bạn có tổng cộng đúng 5 hạt nhé!`);
                    ctx.setFeedback(`🐿️ Squeak có ${a5} hạt 🌰. Chọn khay cho Scratch để đủ 5 hạt nhé!`, 'normal');
                    const wrongCounts = ExerciseRegistry.seededShuffle([0, 1, 2, 3, 4, 5].filter(v => v !== need5), seed + 7).slice(0, 2);
                    const trays = ctx.singleAnswerMode
                        ? [need5]
                        : ExerciseRegistry.seededShuffle([need5, ...wrongCounts], seed + 19);

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="flex items-center gap-2 bg-[#FEF3C7] border-2 border-[#F59E0B] rounded-2xl px-4 py-1.5 shadow-sm">
                                <span class="text-xl">🐿️</span>
                                <span class="text-xs font-bold text-[#92400E]">Squeak (${a5}):</span>
                                <span class="text-lg">${a5 === 0 ? '<span class="text-xs text-[#94A3B8]">(0 hạt)</span>' : '🌰'.repeat(a5)}</span>
                                <span class="font-num text-lg text-[#EA580C]">+ ? = 5</span>
                            </div>
                            <div class="w-full grid grid-cols-3 gap-2">
                                ${trays.map(cnt => `
                                    <button type="button" data-acorn-tray="${cnt}"
                                        class="p-2.5 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 shadow-sm transition active:scale-95 ${
                                            solved && cnt === need5 ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#FDBA74] hover:border-[#EA580C]'
                                        }">
                                        <div class="text-lg sm:text-xl min-h-[28px] flex flex-wrap justify-center">${cnt === 0 ? '<span class="text-xs font-bold text-[#94A3B8]">Trống</span>' : '🌰'.repeat(cnt)}</div>
                                        <span class="font-num text-xs text-[#9A3412]">${cnt} hạt</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-acorn-tray]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const cnt = Number(btn.dataset.acornTray);
                            if (cnt === need5) {
                                solved = true;
                                render();
                                ctx.onSolved({ answerNum: need5, speech: `Tuyệt vời! ${a5} hạt cộng ${need5} hạt là đúng 5 hạt sồi!`, banner: `🐿️🌟 Đúng rồi! ${a5} + ${need5} = 5 hạt sồi!` });
                            } else {
                                ctx.onMistake({ banner: `🐿️ ${a5} cộng ${cnt} là ${a5 + cnt}, chưa đúng 5 hạt rồi!`, wrongPickLabel: `${cnt} hạt`, wrongBtnEl: btn });
                            }
                        });
                    });
                } else if (subMode === 'bond_missing_part') {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Toàn bộ là ${whole}, một phần là ${knownPart}. Phần còn lại là số mấy?`);
                    ctx.setFeedback(`🔗 Sơ đồ Tách–Gộp (Lesson 34): Toàn bộ = ${whole}, Phần 1 = ${knownPart} ➔ Phần 2 = ?`, 'normal');
                    const dotsVisual = Array.from({ length: whole }, (_, i) =>
                        `<span class="w-3.5 h-3.5 rounded-full inline-block ${i < knownPart ? 'bg-[#3B82F6]' : 'bg-[#F59E0B]'}"></span>`
                    ).join('');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[380px] flex flex-col items-center gap-1 px-1">
                            <div class="flex items-center gap-1 bg-white border border-[#E2E8F0] px-2.5 py-1 rounded-full shadow-sm">${dotsVisual}</div>
                            <svg viewBox="0 0 220 120" class="w-52 sm:w-60 h-28 sm:h-32">
                                <line x1="110" y1="36" x2="55" y2="86" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
                                <line x1="110" y1="36" x2="165" y2="86" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
                                <circle cx="110" cy="30" r="24" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3.5"/>
                                <text x="110" y="38" text-anchor="middle" fill="#B45309" font-family="Nunito,sans-serif" font-weight="900" font-size="24">${whole}</text>
                                <rect x="30" y="70" width="50" height="42" rx="12" fill="#DBEAFE" stroke="#3B82F6" stroke-width="3"/>
                                <text x="55" y="99" text-anchor="middle" fill="#1D4ED8" font-family="Nunito,sans-serif" font-weight="900" font-size="22">${knownPart}</text>
                                <rect x="140" y="70" width="50" height="42" rx="12" fill="${solved ? '#DCFCE7' : '#FFEDD5'}" stroke="${solved ? '#22C55E' : '#F97316'}" stroke-width="3" stroke-dasharray="${solved ? '0' : '5 3'}"/>
                                <text x="165" y="99" text-anchor="middle" fill="${solved ? '#15803D' : '#C2410C'}" font-family="Nunito,sans-serif" font-weight="900" font-size="22">${solved ? missingPart : '?'}</text>
                            </svg>
                        </div>
                    `;
                    const choices = ctx.singleAnswerMode
                        ? [missingPart]
                        : ExerciseRegistry.buildSmartChoices(missingPart, [1, 2, 3, 4, 5, 6, 7], 5, 0, whole);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === missingPart) {
                            solved = true;
                            btn.classList.add(ctx.scope === 'adventure' ? 'correct-pick' : 'duel-key-correct');
                            render();
                            ctx.onSolved({ answerNum: missingPart, speech: `Xuất sắc! ${knownPart} và ${missingPart} gộp lại thành ${whole}!`, banner: `🔗🌟 Đúng rồi! ${knownPart} + ${missingPart} = ${whole}!` });
                        } else {
                            ctx.onMistake({ banner: `🔗 ${knownPart} + ${picked} = ${knownPart + picked}, chưa bằng ${whole}! Đếm các chấm cam ở trên nhé!`, wrongPickLabel: `chọn ${picked}`, wrongBtnEl: btn });
                        }
                    });
                } else if (subMode === 'bond_open_split') {
                    // Lesson 34 & 35: Tự do tách Whole (4..8) quả táo sang 2 ô Part
                    ctx.hideKeypad();
                    const rem = whole - openLeft - openRight;
                    ctx.setQuestionSpeech(`Tách ${whole} quả táo vào hai giỏ trái và phải theo cách bé thích, rồi bấm Xong nhé!`);
                    ctx.setFeedback(
                        rem === 0
                            ? `🍎 Đã chia hết ${whole} quả táo thành ${openLeft} + ${openRight} = ${whole}! Bấm "✅ Xong!" nhé!`
                            : `🍎 Còn ${rem} quả táo ở vòng tròn trên! Bấm nút chia sang giỏ trái hoặc giỏ phải nhé!`,
                        rem === 0 ? 'encourage' : 'normal'
                    );
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] flex flex-col items-center gap-2 px-1">
                            <div class="bg-[#FEF3C7] border-2 border-[#F59E0B] rounded-2xl px-4 py-1.5 flex items-center gap-1.5 shadow-sm">
                                <span class="font-num text-sm text-[#92400E]">Toàn bộ (${whole}):</span>
                                <span class="text-lg">${rem > 0 ? '🍎'.repeat(rem) : '<span class="text-xs font-bold text-[#15803D]">✓ Đã chia hết!</span>'}</span>
                            </div>
                            <div class="w-full grid grid-cols-2 gap-3">
                                <div class="bg-[#EFF6FF] border-2 border-[#60A5FA] rounded-2xl p-2 flex flex-col items-center min-h-[70px]">
                                    <span class="font-num text-xs text-[#1D4ED8]">Phần trái: ${openLeft}</span>
                                    <div class="text-lg flex flex-wrap justify-center mt-0.5">${'🍎'.repeat(openLeft)}</div>
                                </div>
                                <div class="bg-[#FFF0F5] border-2 border-[#F472B6] rounded-2xl p-2 flex flex-col items-center min-h-[70px]">
                                    <span class="font-num text-xs text-[#BE185D]">Phần phải: ${openRight}</span>
                                    <div class="text-lg flex flex-wrap justify-center mt-0.5">${'🍎'.repeat(openRight)}</div>
                                </div>
                            </div>
                        </div>
                    `;
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-1.5 flex-wrap">
                            ${ctx.singleAnswerMode ? '' : `
                                <button type="button" data-act="toL" ${rem <= 0 ? 'disabled' : ''} class="px-3 py-1.5 rounded-2xl bg-[#DBEAFE] border-2 border-[#3B82F6] text-[#1D4ED8] font-bold text-xs ${rem <= 0 ? 'opacity-40' : ''}">⬅️ Qua Trái</button>
                                <button type="button" data-act="toR" ${rem <= 0 ? 'disabled' : ''} class="px-3 py-1.5 rounded-2xl bg-[#FCE7F3] border-2 border-[#EC4899] text-[#BE185D] font-bold text-xs ${rem <= 0 ? 'opacity-40' : ''}">Qua Phải ➡️</button>
                                <button type="button" data-act="rst" class="px-2.5 py-1.5 rounded-2xl bg-white border-2 border-[#CBD5E1] text-[#475569] font-bold text-xs">🔄</button>
                            `}
                            <button type="button" data-act="ok" class="btn-candy-green px-4 py-1.5 rounded-2xl text-white font-bold text-xs sm:text-sm">✅ Xong (${openLeft}+${openRight}=${whole})!</button>
                        </div>
                    `, (bar) => {
                        const l = bar.querySelector('[data-act="toL"]');
                        const r = bar.querySelector('[data-act="toR"]');
                        const rst = bar.querySelector('[data-act="rst"]');
                        const ok = bar.querySelector('[data-act="ok"]');
                        if (l) l.addEventListener('click', () => { if (!ctx.canInteract() || rem <= 0) return; openLeft++; SoundFX.playCountChime(openLeft + 2); render(); });
                        if (r) r.addEventListener('click', () => { if (!ctx.canInteract() || rem <= 0) return; openRight++; SoundFX.playCountChime(openRight + 4); render(); });
                        if (rst) rst.addEventListener('click', () => { if (!ctx.canInteract()) return; openLeft = 0; openRight = 0; render(); });
                        if (ok) ok.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (openLeft + openRight === whole) {
                                solved = true;
                                ctx.onSolved({ answerNum: whole, speech: `Tuyệt vời! ${openLeft} cộng ${openRight} bằng ${whole}!`, banner: `🍎🌟 Đúng rồi! Bé tách ${whole} thành ${openLeft} + ${openRight}!` });
                            } else {
                                ctx.onMistake({ banner: `🍎 Còn ${whole - openLeft - openRight} quả táo chưa chia vào 2 phần kìa!`, wrongPickLabel: 'chưa chia hết' });
                            }
                        });
                    });
                } else {
                    // Lesson 35: Hạt táo bổ đôi tạo thành 4
                    ctx.hideKeypad();
                    const totalSeeds = appleLeft + appleRight;
                    ctx.setQuestionSpeech('Chạm vào nửa quả táo bên trái và bên phải để đặt tổng cộng đúng 4 hạt táo đen tạo thành số 4 nhé!');
                    ctx.setFeedback(`🍎 Đặt tổng cộng đúng 4 hạt vào 2 nửa quả táo (${appleLeft} + ${appleRight} = ${totalSeeds}/4)!`, totalSeeds === 4 ? 'encourage' : 'normal');
                    const seedDots = (cnt, cxBase) => Array.from({ length: cnt }, (_, i) => {
                        const dy = (i - (cnt - 1) / 2) * 14;
                        return `<ellipse cx="${cxBase}" cy="${58 + dy}" rx="4.2" ry="6.2" fill="#1E293B"/>`;
                    }).join('');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[380px] flex flex-col items-center gap-1.5">
                            <div class="font-num text-lg sm:text-xl text-[#991B1B] bg-[#FEE2E2] border border-[#FCA5A5] px-3 py-0.5 rounded-full">
                                🍎 Tạo thành 4 (L35): ${appleLeft} + ${appleRight} = ${totalSeeds}
                            </div>
                            <div class="flex items-center justify-center gap-3">
                                <button type="button" data-apple-half="left" class="transition active:scale-95" title="Chạm thêm 1 hạt bên trái">
                                    <svg viewBox="0 0 88 110" class="w-24 h-28 drop-shadow-sm">
                                        <path d="M80 18 C32 10 8 44 16 78 C24 102 60 106 80 94 Z" fill="#FEF9C3" stroke="#DC2626" stroke-width="6"/>
                                        ${seedDots(appleLeft, 48)}
                                    </svg>
                                    <div class="text-[11px] font-bold text-[#991B1B]">+1 hạt trái (${appleLeft})</div>
                                </button>
                                <button type="button" data-apple-half="right" class="transition active:scale-95" title="Chạm thêm 1 hạt bên phải">
                                    <svg viewBox="0 0 88 110" class="w-24 h-28 drop-shadow-sm">
                                        <path d="M8 18 C56 10 80 44 72 78 C64 102 28 106 8 94 Z" fill="#FEF9C3" stroke="#DC2626" stroke-width="6"/>
                                        ${seedDots(appleRight, 40)}
                                    </svg>
                                    <div class="text-[11px] font-bold text-[#991B1B]">+1 hạt phải (${appleRight})</div>
                                </button>
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-apple-half]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || ctx.singleAnswerMode) return;
                            if (totalSeeds >= 4) {
                                SoundFX.playCuteOops();
                                ctx.setFeedback('🍎 Đã đủ 4 hạt rồi! Bấm "✅ Xong!" hoặc bấm "🔄 Đặt lại" để đổi cách chia nhé!', 'encourage');
                                return;
                            }
                            if (btn.dataset.appleHalf === 'left') appleLeft++; else appleRight++;
                            SoundFX.playCountChime(appleLeft + appleRight + 2);
                            render();
                        });
                    });
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            ${ctx.singleAnswerMode ? '' : `<button type="button" data-act="rstA" class="px-3 py-1.5 rounded-2xl bg-white border-2 border-[#CBD5E1] text-[#475569] font-bold text-xs">🔄 Đặt lại</button>`}
                            <button type="button" data-act="okA" class="btn-candy-green px-4 py-1.5 rounded-2xl text-white font-bold text-xs sm:text-sm">✅ Đủ 4 hạt (${appleLeft} + ${appleRight} = 4)!</button>
                        </div>
                    `, (bar) => {
                        const r = bar.querySelector('[data-act="rstA"]');
                        const ok = bar.querySelector('[data-act="okA"]');
                        if (r) r.addEventListener('click', () => { if (!ctx.canInteract()) return; appleLeft = 0; appleRight = 0; render(); });
                        if (ok) ok.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (appleLeft + appleRight === 4) {
                                solved = true;
                                ctx.onSolved({ answerNum: 4, speech: `Xuất sắc! ${appleLeft} hạt cộng ${appleRight} hạt tạo thành 4!`, banner: `🍎🌟 Tuyệt vời! ${appleLeft} + ${appleRight} = 4 hạt táo!` });
                            } else {
                                ctx.onMistake({ banner: `🍎 Mới có ${appleLeft + appleRight} hạt! Chạm vào 2 nửa quả táo để đặt đủ 4 hạt nhé!`, wrongPickLabel: `${appleLeft + appleRight}/4 hạt` });
                            }
                        });
                    });
                }
            }

            return {
                render,
                revealSolvedState() {
                    solved = true;
                    added5 = need5;
                    openLeft = Math.floor(whole / 2);
                    openRight = whole - openLeft;
                    appleLeft = 2;
                    appleRight = 2;
                    render();
                }
            };
        }
    });

    /* =====================================================================
     * 11. ONE MORE / ONE LESS — THÊM 1 / BỚT 1 (L30, L33, L37, L39)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'one_more_less',
        unit: 1,
        stages: [4, 5],
        icon: '❄️',
        shortTag: '❄️ Thêm/Bớt 1',
        title: 'Ít hơn 1 & Nhiều hơn 1',
        subtitle: 'Hộp bông tuyết, làng tuyết, gạch đếm & chấm (0–19)',
        desc: '❄️ Thêm 1 / Bớt 1 (Lessons 30, 33, 39): Điền số liền trước (ít hơn 1) và liền sau (nhiều hơn 1) cho dải 1–19, gạch đếm và nhóm chấm tròn!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const rawNum = Number(ctx.task.num);
            const stageId = ctx.task.stageId || '';
            const hint = ctx.task.subModeHint || null;

            const isU2 = stageId.startsWith('u2_');
            let subMode = hint;
            if (!subMode) {
                if (ctx.compact) {
                    subMode = 'duel_single_pm1';
                } else if (stageId === 'u1_s5' || isU2 || rawNum >= 11) {
                    subMode = seed % 2 === 0 ? 'snowflake_neighbors' : 'dots_neighbors';
                } else {
                    subMode = ['snowflake_neighbors', 'snow_village_story', 'tally_neighbors'][seed % 3];
                }
            }

            let centerN = Number.isFinite(rawNum) ? Math.max(1, Math.min(isU2 ? 20 : 19, rawNum)) : (isU2 ? 16 : 5);
            if (isU2 && subMode === 'snowflake_neighbors' && centerN < 12) {
                const u2Centers = [12, 13, 15, 16, 17, 18, 19, 20];
                centerN = u2Centers[Math.abs(seed) % u2Centers.length];
            }
            if (subMode === 'tally_neighbors') centerN = Math.max(1, Math.min(4, ((centerN - 1) % 4) + 1));
            if (subMode === 'dots_neighbors') centerN = Math.max(2, Math.min(7, ((centerN - 1) % 6) + 2));
            if (subMode === 'snow_village_story') centerN = Math.max(1, Math.min(8, ((centerN - 1) % 8) + 1));

            const lessN = centerN - 1;
            const moreN = centerN + 1;
            const askMoreInSingle = (seed % 2 === 0);
            const singleTarget = askMoreInSingle ? moreN : lessN;
            ctx.setAnswerNum(subMode === 'duel_single_pm1' || subMode === 'snow_village_story' ? singleTarget : centerN);

            let filledLess = ctx.singleAnswerMode;
            let filledMore = ctx.singleAnswerMode;
            let activeSlot = 'less'; // 'less' | 'more'
            let storyStepped = ctx.singleAnswerMode;
            let dotsLeft = ctx.singleAnswerMode ? lessN : 0;
            let dotsRight = ctx.singleAnswerMode ? moreN : 0;
            let solved = false;

            function render() {
                if (subMode === 'duel_single_pm1') {
                    ctx.setActionBar('');
                    const label = askMoreInSingle ? 'NHIỀU HƠN 1 (➕1)' : 'ÍT HƠN 1 (➖1)';
                    ctx.setQuestionSpeech(`Số nào ${askMoreInSingle ? 'nhiều hơn một' : 'ít hơn một'} so với số ${centerN}?`);
                    ctx.setFeedback(`❄️ Tìm số ${label} so với ${centerN}!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full flex items-center justify-center gap-2">
                            ${!askMoreInSingle ? `<div class="w-12 h-12 rounded-2xl border-2 border-dashed border-[#0284C7] bg-[#E0F2FE] font-num text-2xl text-[#0369A1] flex items-center justify-center">${solved ? lessN : '?'}</div><span class="text-sm font-bold text-[#64748B]">⬅️</span>` : ''}
                            <div class="w-14 h-14 rounded-2xl border-2 border-[#38BDF8] bg-white font-num text-3xl text-[#0C4A6E] flex items-center justify-center shadow-sm">${centerN}</div>
                            ${askMoreInSingle ? `<span class="text-sm font-bold text-[#64748B]">➡️</span><div class="w-12 h-12 rounded-2xl border-2 border-dashed border-[#16A34A] bg-[#DCFCE7] font-num text-2xl text-[#15803D] flex items-center justify-center">${solved ? moreN : '?'}</div>` : ''}
                        </div>
                    `;
                    const choices = ExerciseRegistry.buildSmartChoices(singleTarget, null, 5, 0, 20);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === singleTarget) {
                            solved = true;
                            btn.classList.add('duel-key-correct');
                            render();
                            ctx.onSolved({ answerNum: singleTarget, banner: `❄️✨ Đúng rồi! Số ${singleTarget}!` });
                        } else {
                            ctx.onMistake({ banner: `❄️ Cần số ${label} so với ${centerN} nhé!`, wrongBtnEl: btn });
                        }
                    });
                    return;
                }

                if (subMode === 'snow_village_story') {
                    const isAdd = askMoreInSingle;
                    const expected = isAdd ? centerN + 1 : centerN - 1;
                    ctx.setAnswerNum(expected);
                    const icon = seed % 2 === 0 ? '⛄' : '🐦';
                    const name = seed % 2 === 0 ? 'người tuyết' : 'chú chim tuyết';
                    ctx.setQuestionSpeech(
                        isAdd
                            ? `Làng tuyết đang có ${centerN} ${name}. Nếu thêm 1 ${name} nữa thì có tất cả bao nhiêu?`
                            : `Làng tuyết đang có ${centerN} ${name}. Nếu bớt đi 1 ${name} thì còn lại bao nhiêu?`
                    );
                    ctx.setFeedback(
                        isAdd
                            ? `❄️ Đang có ${centerN} ${name} ➔ THÊM 1 (+1) thành mấy?`
                            : `❄️ Đang có ${centerN} ${name} ➔ BỚT 1 (-1) còn mấy?`,
                        'normal'
                    );
                    const itemsMarkup = Array.from({ length: centerN }, (_, i) => {
                        const crossed = !isAdd && storyStepped && i === centerN - 1;
                        return `<span class="text-2xl sm:text-3xl transition ${crossed ? 'opacity-25 line-through scale-75' : ''}">${icon}</span>`;
                    }).join('') + (isAdd && storyStepped ? `<span class="text-2xl sm:text-3xl ring-2 ring-[#22C55E] rounded-full bg-[#DCFCE7] px-1">${icon}</span>` : '');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] flex flex-col items-center gap-2 px-1">
                            <div class="text-xs font-bold text-[#0369A1] bg-[#E0F2FE] border border-[#7DD3FC] px-3 py-0.5 rounded-full">
                                🏔️ Làng tuyết Anika (L30): ${isAdd ? 'Thêm 1 (➕1)' : 'Bớt 1 (➖1)'}
                            </div>
                            <div class="w-full bg-gradient-to-b from-[#E0F2FE] to-[#F8FAFC] border-2 border-[#93C5FD] rounded-2xl p-3 flex flex-wrap items-center justify-center gap-2 shadow-inner">
                                ${itemsMarkup}
                            </div>
                        </div>
                    `;
                    ctx.setActionBar(
                        storyStepped ? '' : `<div class="flex justify-center"><button type="button" data-act="stepStory" class="px-4 py-1.5 rounded-2xl bg-[#E0F2FE] border-2 border-[#38BDF8] text-[#0369A1] font-bold text-xs">${isAdd ? `➕ Xem thêm 1 ${name}` : `➖ Gạch bớt 1 ${name}`}</button></div>`,
                        (bar) => {
                            const sb = bar.querySelector('[data-act="stepStory"]');
                            if (sb) sb.addEventListener('click', () => { storyStepped = true; SoundFX.playCountChime(6); render(); });
                        }
                    );
                    const choices = ctx.singleAnswerMode ? [expected] : ExerciseRegistry.buildSmartChoices(expected, null, 5, 0, 12);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === expected) {
                            solved = true;
                            storyStepped = true;
                            btn.classList.add('correct-pick');
                            render();
                            ctx.onSolved({ answerNum: expected, speech: `Đúng rồi! ${isAdd ? 'Thêm một' : 'Bớt một'} được ${expected}!`, banner: `❄️🌟 Chuẩn xác! Đáp án là ${expected}!` });
                        } else {
                            ctx.onMistake({ banner: `❄️ Bấm nút xem minh họa rồi đếm lại xem ${isAdd ? 'thêm 1' : 'bớt 1'} còn mấy nhé!`, wrongPickLabel: `chọn ${picked}`, wrongBtnEl: btn });
                        }
                    });
                    return;
                }

                if (subMode === 'tally_neighbors') {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    const needLess = !filledLess;
                    const expectedVal = needLess ? lessN : moreN;
                    ctx.setQuestionSpeech(needLess
                        ? `Ở giữa có ${centerN} gạch đếm. Chọn ô gạch đếm ÍT HƠN 1 đặt bên trái nhé!`
                        : `Giỏi lắm! Giờ chọn ô gạch đếm NHIỀU HƠN 1 đặt bên phải nhé!`);
                    ctx.setFeedback(needLess
                        ? `🪵 Bước 1: Chọn ô gạch đếm ÍT HƠN 1 (➖1) đặt vào ô trái!`
                        : `🪵 Bước 2: Chọn ô gạch đếm NHIỀU HƠN 1 (➕1) đặt vào ô phải!`, 'normal');

                    const opts = ExerciseRegistry.seededShuffle([lessN, moreN, centerN === 3 ? 1 : 3].filter((v, i, a) => a.indexOf(v) === i), seed + 17);
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="w-full grid grid-cols-3 gap-2 items-center">
                                <div class="p-2 rounded-2xl border-2 flex flex-col items-center ${filledLess ? 'bg-[#DCFCE7] border-[#22C55E]' : 'bg-[#E0F2FE] border-dashed border-[#0284C7]'}">
                                    <span class="text-[10px] font-bold text-[#0369A1]">➖1 Ít hơn</span>
                                    ${filledLess ? Unit1Art.buildTallySVG(lessN, { width: 64, height: 38 }) : '<span class="font-num text-2xl text-[#0284C7] h-[38px] flex items-center">?</span>'}
                                </div>
                                <div class="p-2 rounded-2xl border-2 border-[#F59E0B] bg-[#FFFBEB] flex flex-col items-center shadow-sm">
                                    <span class="text-[10px] font-bold text-[#92400E]">Ở giữa</span>
                                    ${Unit1Art.buildTallySVG(centerN, { width: 64, height: 38 })}
                                </div>
                                <div class="p-2 rounded-2xl border-2 flex flex-col items-center ${filledMore ? 'bg-[#DCFCE7] border-[#22C55E]' : 'bg-[#FEF3C7] border-dashed border-[#D97706]'}">
                                    <span class="text-[10px] font-bold text-[#B45309]">➕1 Nhiều hơn</span>
                                    ${filledMore ? Unit1Art.buildTallySVG(moreN, { width: 64, height: 38 }) : '<span class="font-num text-2xl text-[#D97706] h-[38px] flex items-center">?</span>'}
                                </div>
                            </div>
                            ${ctx.singleAnswerMode ? '' : `
                                <div class="flex items-center justify-center gap-2.5">
                                    ${opts.map(v => `
                                        <button type="button" data-tn="${v}" class="bg-white hover:border-[#EA580C] border-2 border-[#FDBA74] rounded-2xl p-2 shadow-sm transition active:scale-95">
                                            ${Unit1Art.buildTallySVG(v, { width: 64, height: 38 })}
                                        </button>
                                    `).join('')}
                                </div>
                            `}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-tn]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const v = Number(btn.dataset.tn);
                            if (v === expectedVal) {
                                if (needLess) {
                                    filledLess = true;
                                    SoundFX.playCountChime(5);
                                    render();
                                } else {
                                    filledMore = true;
                                    solved = true;
                                    render();
                                    ctx.onSolved({ answerNum: moreN, speech: `Xuất sắc! ${lessN}, ${centerN}, ${moreN}!`, banner: `🪵🌟 Chuẩn xác! ${lessN} ➔ ${centerN} ➔ ${moreN}!` });
                                }
                            } else {
                                ctx.onMistake({ banner: `🪵 Chưa khớp rồi! Ô cần điền phải có ${expectedVal} gạch đếm nhé!`, wrongPickLabel: `${v} gạch`, wrongBtnEl: btn });
                            }
                        });
                    });
                    if (ctx.singleAnswerMode) {
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="okTN" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✍️ Đã xem — Tiếp!</button></div>`, (bar) => {
                            bar.querySelector('[data-act="okTN"]').addEventListener('click', () => ctx.onSolved({ answerNum: centerN }));
                        });
                    }
                    return;
                }

                if (subMode === 'dots_neighbors') {
                    // Lesson 33: Ô chấm tròn [n-1] [n] [n+1]
                    ctx.hideKeypad();
                    ctx.setQuestionSpeech(`Ô giữa có ${centerN} chấm tròn. Bé chạm thêm chấm cho ô trái có ít hơn 1 chấm và ô phải có nhiều hơn 1 chấm nhé!`);
                    ctx.setFeedback(`🔵 Ô giữa có ${centerN} chấm! Tạo ô trái ít hơn 1 (${dotsLeft}) & ô phải nhiều hơn 1 (${dotsRight})!`, 'normal');
                    const renderDots = (c, col) => Array.from({ length: c }, () => `<span style="background:${col}" class="w-4 h-4 rounded-full inline-block m-0.5"></span>`).join('') || '<span class="text-[10px] text-[#94A3B8]">+ Chạm</span>';
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] grid grid-cols-3 gap-2 px-1">
                            <button type="button" data-dot-box="left" class="min-h-[86px] p-2 rounded-2xl border-2 border-[#38BDF8] bg-[#F0F9FF] flex flex-col items-center justify-between active:scale-95 transition">
                                <span class="text-[10px] font-bold text-[#0369A1]">➖1 Ít hơn (${dotsLeft})</span>
                                <div class="flex flex-wrap justify-center">${renderDots(dotsLeft, '#0284C7')}</div>
                            </button>
                            <div class="min-h-[86px] p-2 rounded-2xl border-2 border-[#F59E0B] bg-[#FFFBEB] flex flex-col items-center justify-between shadow-sm">
                                <span class="text-[10px] font-bold text-[#92400E]">Giữa (${centerN})</span>
                                <div class="flex flex-wrap justify-center">${renderDots(centerN, '#D97706')}</div>
                            </div>
                            <button type="button" data-dot-box="right" class="min-h-[86px] p-2 rounded-2xl border-2 border-[#4ADE80] bg-[#F0FDF4] flex flex-col items-center justify-between active:scale-95 transition">
                                <span class="text-[10px] font-bold text-[#15803D]">➕1 Nhiều hơn (${dotsRight})</span>
                                <div class="flex flex-wrap justify-center">${renderDots(dotsRight, '#16A34A')}</div>
                            </button>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-dot-box]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || ctx.singleAnswerMode) return;
                            if (btn.dataset.dotBox === 'left') {
                                dotsLeft = (dotsLeft + 1) % (centerN + 3);
                                SoundFX.playCountChime(Math.max(1, dotsLeft));
                            } else {
                                dotsRight = (dotsRight + 1) % (centerN + 4);
                                SoundFX.playCountChime(Math.max(1, dotsRight));
                            }
                            render();
                        });
                    });
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            ${ctx.singleAnswerMode ? '' : `<button type="button" data-act="clrD" class="px-3 py-1.5 rounded-2xl bg-white border-2 border-[#CBD5E1] text-[#475569] font-bold text-xs">🔄 Xóa</button>`}
                            <button type="button" data-act="okD" class="btn-candy-green px-4 py-1.5 rounded-2xl text-white font-bold text-xs sm:text-sm">✅ Kiểm tra chấm!</button>
                        </div>
                    `, (bar) => {
                        const c = bar.querySelector('[data-act="clrD"]');
                        if (c) c.addEventListener('click', () => { dotsLeft = 0; dotsRight = 0; render(); });
                        bar.querySelector('[data-act="okD"]').addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (dotsLeft === lessN && dotsRight === moreN) {
                                solved = true;
                                ctx.onSolved({ answerNum: centerN, speech: `Tuyệt vời! ${lessN} chấm, ${centerN} chấm và ${moreN} chấm!`, banner: `🔵🌟 Chuẩn rồi! ${lessN} – ${centerN} – ${moreN}!` });
                            } else {
                                ctx.onMistake({ banner: `🔵 Ô trái cần ít hơn ${centerN} một chấm (${lessN}), ô phải cần nhiều hơn một chấm (${moreN}) nhé!`, wrongPickLabel: `${dotsLeft}/${dotsRight}` });
                            }
                        });
                    });
                    return;
                }

                // Mặc định: Hộp bông tuyết [N-1] [N] [N+1] (L30 & L33 & Assessment L39)
                ctx.setActionBar('');
                activeSlot = !filledLess ? 'less' : 'more';
                const targetSlotNum = activeSlot === 'less' ? lessN : moreN;
                ctx.setAnswerNum(centerN);
                ctx.setQuestionSpeech(
                    activeSlot === 'less'
                        ? `Ở giữa là số ${centerN}. Số nào đứng liền trước, ít hơn một so với ${centerN}?`
                        : `Đúng rồi! Giờ chọn số đứng liền sau, nhiều hơn một so với ${centerN} nhé!`
                );
                ctx.setFeedback(
                    activeSlot === 'less'
                        ? `❄️ Bước 1: Chọn số ÍT HƠN 1 (➖1) so với ${centerN} điền vào ô trái!`
                        : `❄️ Bước 2: Chọn số NHIỀU HƠN 1 (➕1) so với ${centerN} điền vào ô phải!`,
                    'normal'
                );

                // Trục số mini tham khảo cho số lớn >= 10 (Cầu thang chuồng thỏ L33 / Đường Gấu trúc L59)
                const miniStrip = centerN >= 10 ? `
                    <div class="flex items-center justify-center gap-1 text-[11px] font-num bg-white/90 border ${isU2 ? 'border-[#86EFAC] text-[#15803D]' : 'border-[#BAE6FD] text-[#0369A1]'} rounded-xl px-2.5 py-1">
                        ${isU2 ? '<span class="mr-1 font-sans font-bold">🐼</span>' : ''}
                        ${[centerN - 2, centerN - 1, centerN, centerN + 1, centerN + 2].filter(v => v >= 0 && v <= 22).map(v =>
                            `<span class="px-1.5 py-0.5 rounded ${v === centerN ? 'bg-[#FEF08A] text-[#854D0E] font-bold' : ''}">${v}</span>`
                        ).join('<span>·</span>')}
                    </div>
                ` : '';

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[430px] flex flex-col items-center gap-2 px-1">
                        ${miniStrip}
                        <div class="w-full grid grid-cols-3 gap-2 items-center">
                            <div class="p-2.5 rounded-2xl border-[3px] flex flex-col items-center transition ${
                                filledLess ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : (activeSlot === 'less' ? 'bg-[#E0F2FE] border-dashed border-[#0284C7] text-[#0369A1] scale-105' : 'bg-white border-[#CBD5E1]')
                            }">
                                <span class="text-[10px] font-bold">${isU2 ? '🎋' : '❄️'} Ít hơn 1 (➖1)</span>
                                <span class="font-num text-3xl sm:text-4xl mt-0.5">${filledLess ? lessN : '?'}</span>
                            </div>
                            <div class="p-2.5 rounded-2xl border-2 ${isU2 ? 'border-[#4ADE80] text-[#14532D]' : 'border-[#38BDF8] text-[#0C4A6E]'} bg-white flex flex-col items-center shadow-md">
                                <span class="text-[10px] font-bold ${isU2 ? 'text-[#16A34A]' : 'text-[#0284C7]'}">${isU2 ? '🐼 Cây tre số' : 'Số ở giữa'}</span>
                                <span class="font-num text-3xl sm:text-4xl mt-0.5">${centerN}</span>
                            </div>
                            <div class="p-2.5 rounded-2xl border-[3px] flex flex-col items-center transition ${
                                filledMore ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : (activeSlot === 'more' ? 'bg-[#FEF9C3] border-dashed border-[#EAB308] text-[#A16207] scale-105' : 'bg-white border-[#CBD5E1]')
                            }">
                                <span class="text-[10px] font-bold">${isU2 ? '🎋' : '❄️'} Nhiều hơn 1 (➕1)</span>
                                <span class="font-num text-3xl sm:text-4xl mt-0.5">${filledMore ? moreN : '?'}</span>
                            </div>
                        </div>
                    </div>
                `;

                if (ctx.singleAnswerMode) {
                    ctx.hideKeypad();
                    ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="okSF" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">✍️ Đã xem ${lessN} – ${centerN} – ${moreN} — Tiếp!</button></div>`, (bar) => {
                        bar.querySelector('[data-act="okSF"]').addEventListener('click', () => ctx.onSolved({ answerNum: centerN, speech: `${lessN}, ${centerN}, ${moreN}!` }));
                    });
                    return;
                }

                const choices = ExerciseRegistry.buildSmartChoices(targetSlotNum, [lessN, moreN, centerN - 2, centerN + 2, centerN], 5, 0, Math.max(20, moreN + 1));
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === targetSlotNum) {
                        if (activeSlot === 'less') {
                            filledLess = true;
                            SoundFX.playCountChime(6);
                            if (ctx.scope === 'adventure') speakVietnamese(`Đúng rồi, ${lessN}! Giờ tìm số nhiều hơn một nhé!`);
                            render();
                        } else {
                            filledMore = true;
                            solved = true;
                            btn.classList.add('correct-pick');
                            render();
                            ctx.onSolved({
                                answerNum: centerN,
                                speech: `Xuất sắc! ${lessN}, ${centerN}, ${moreN}!`,
                                banner: `❄️🌟 Hoàn hảo! ${lessN} ➔ ${centerN} ➔ ${moreN}!`
                            });
                        }
                    } else {
                        ctx.onMistake({
                            banner: activeSlot === 'less'
                                ? `❄️ Số ÍT HƠN 1 đứng ngay trước số ${centerN}! Bé đếm lùi 1 bước nhé!`
                                : `❄️ Số NHIỀU HƠN 1 đứng ngay sau số ${centerN}! Bé đếm tiến 1 bước nhé!`,
                            wrongPickLabel: `chọn ${picked}`,
                            wrongBtnEl: btn
                        });
                    }
                });
            }

            return {
                render,
                revealSolvedState() { solved = true; filledLess = true; filledMore = true; storyStepped = true; dotsLeft = lessN; dotsRight = moreN; render(); }
            };
        }
    });

    /* =====================================================================
     * 12. SHAPES & SPATIAL — HÌNH 2D, ORIGAMI, ĐẾM CẠNH & LƯỚI CHẤM 3×3 (L31, L32)
     * ===================================================================== */
    const SHAPES_META = {
        square: { name: 'Hình vuông', color: '#FB923C', svg: `<rect x="14" y="14" width="36" height="36" rx="2" fill="#FDBA74" stroke="#EA580C" stroke-width="3.2"/>` },
        rect: { name: 'Hình chữ nhật', color: '#94A3B8', svg: `<rect x="6" y="18" width="52" height="28" rx="2" fill="#CBD5E1" stroke="#475569" stroke-width="3.2"/>` },
        circle: { name: 'Hình tròn', color: '#FACC15', svg: `<circle cx="32" cy="32" r="20" fill="#FEF08A" stroke="#CA8A04" stroke-width="3.2"/>` },
        oval: { name: 'Hình bầu dục', color: '#A16207', svg: `<ellipse cx="32" cy="32" rx="24" ry="13" fill="#D6D3D1" stroke="#78350F" stroke-width="3.2"/>` },
        triangle: { name: 'Hình tam giác', color: '#4ADE80', svg: `<polygon points="32,10 54,52 10,52" fill="#86EFAC" stroke="#15803D" stroke-width="3.2" stroke-linejoin="round"/>` }
    };

    ExerciseRegistry.register({
        key: 'shapes_spatial',
        unit: 1,
        stages: [5],
        icon: '🔷',
        shortTag: '🔷 Hình 2D & Lưới',
        title: 'Hình 2D & Lưới chấm 3×3',
        subtitle: 'Vuông/Chữ nhật/Tròn/Bầu dục, Origami, Số cạnh & Lưới chấm',
        desc: '🔷 Hình học 2D & Không gian (Lessons 31, 32): Nhận diện 4 hình 2D, săn hình ẩn trong tranh Origami, đếm số cạnh hình ghép que và sao chép nét trên lưới chấm 3×3!',
        tracePolicy: 'skip',
        duelReady: 'compact',
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const stageId = ctx.task.stageId || '';

            // Chuyên đề Tam giác Unit 2 (Lesson 43 & 45): Săn tam giác chuẩn vs Hình bẫy + Khép cạnh thứ 3!
            if (stageId === 'u2_s6' || stageId === 'u2_s8' || ctx.task.subModeHint === 'triangles_mastery') {
                const useCloseSide = !ctx.compact && (seed % 2 === 1);
                if (useCloseSide) {
                    let closed = Boolean(ctx.singleAnswerMode);
                    let pickedDot1 = false;
                    function renderCloseTri() {
                        ctx.hideKeypad();
                        ctx.setActionBar('');
                        ctx.setQuestionSpeech('Hình này mới có hai cạnh, vẫn bị hở! Bé chạm nối hai chấm tròn phát sáng để khép kín cạnh thứ ba thành hình tam giác nhé!');
                        ctx.setFeedback(pickedDot1 ? '🔺 Chạm vào chấm xanh còn lại để khép kín cạnh thứ 3 thành TAM GIÁC!' : '🔺 Chạm vào 2 chấm xanh phát sáng để vẽ cạnh thứ 3 khép kín tam giác (L43)!', 'normal');
                        ctx.stageEl.innerHTML = `
                            <div class="w-full flex flex-col items-center gap-2">
                                <svg viewBox="0 0 220 145" class="w-56 h-36 bg-[#F0FDF4] border-2 border-[#4ADE80] rounded-2xl shadow-sm">
                                    <line x1="110" y1="22" x2="36" y2="118" stroke="#16A34A" stroke-width="7" stroke-linecap="round"/>
                                    <line x1="110" y1="22" x2="184" y2="118" stroke="#16A34A" stroke-width="7" stroke-linecap="round"/>
                                    ${closed
                                        ? `<line x1="36" y1="118" x2="184" y2="118" stroke="#15803D" stroke-width="7.5" stroke-linecap="round"/><polygon points="110,22 36,118 184,118" fill="#86EFAC" opacity="0.45"/>`
                                        : `<line x1="36" y1="118" x2="184" y2="118" stroke="#94A3B8" stroke-width="3" stroke-dasharray="6 5"/>`}
                                    <circle cx="110" cy="22" r="7" fill="#15803D"/>
                                    <circle data-tdot="1" cx="36" cy="118" r="13" fill="${pickedDot1 || closed ? '#22C55E' : '#F59E0B'}" stroke="#FFF" stroke-width="3" class="cursor-pointer"/>
                                    <circle data-tdot="2" cx="184" cy="118" r="13" fill="${closed ? '#22C55E' : '#0EA5E9'}" stroke="#FFF" stroke-width="3" class="cursor-pointer"/>
                                </svg>
                            </div>
                        `;
                        ctx.stageEl.querySelectorAll('[data-tdot]').forEach(c => {
                            c.addEventListener('click', () => {
                                if (!ctx.canInteract() || closed) return;
                                if (!pickedDot1) {
                                    pickedDot1 = true;
                                    SoundFX.playCountChime(5);
                                    renderCloseTri();
                                } else {
                                    closed = true;
                                    SoundFX.playCountChime(8);
                                    renderCloseTri();
                                    ctx.onSolved({ speech: 'Tuyệt vời! Ba cạnh thẳng khép kín tạo thành hình tam giác hoàn chỉnh!', banner: '🔺🌟 Chính xác! 3 cạnh thẳng khép kín tại 3 góc = Hình tam giác!' });
                                }
                            });
                        });
                    }
                    return { render: renderCloseTri, revealSolvedState() { closed = true; renderCloseTri(); } };
                }

                // Săn Tam giác chuẩn vs Hình bẫy (Lesson 43 Book p.82)
                const triCards = ExerciseRegistry.seededShuffle([
                    { ok: true, svg: `<polygon points="32,8 56,52 8,52" fill="#86EFAC" stroke="#15803D" stroke-width="3"/>`, reason: '' },
                    { ok: true, svg: `<polygon points="12,12 56,28 18,54" fill="#FDE047" stroke="#CA8A04" stroke-width="3"/>`, reason: '' },
                    { ok: true, svg: `<polygon points="32,54 14,12 52,18" fill="#7DD3FC" stroke="#0284C7" stroke-width="3"/>`, reason: '' },
                    { ok: false, svg: `<polyline points="12,50 32,10 52,50" fill="none" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round"/>`, reason: 'bị hở đáy (chỉ có 2 cạnh chưa khép kín)' },
                    { ok: false, svg: `<polygon points="18,14 46,14 56,50 8,50" fill="#FDBA74" stroke="#EA580C" stroke-width="3"/>`, reason: 'có tận 4 cạnh (hình thang, không phải tam giác)' },
                    { ok: false, svg: `<path d="M12 50 L32 10 L52 50 M18 50 L40 50" fill="none" stroke="#A855F7" stroke-width="3.2"/>`, reason: 'bị hở góc chưa nối kín 3 đỉnh' }
                ], seed + 53).slice(0, ctx.compact ? 4 : 6);
                const okTriIds = triCards.map((c, i) => (c.ok ? i : -1)).filter(i => i >= 0);
                let pickedTris = new Set(ctx.singleAnswerMode ? okTriIds : []);

                function renderTriFilter() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech('Tam giác phải có đúng ba cạnh thẳng nối khép kín tại ba góc! Bé chạm chọn tất cả các hình tam giác thật, coi chừng hình bẫy nhé!');
                    ctx.setFeedback(`🔺 Chọn TẤT CẢ Hình Tam Giác chuẩn (3 cạnh thẳng khép kín) — đã tìm: ${pickedTris.size}/${okTriIds.length}!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="text-[11px] font-bold text-[#166534] bg-[#DCFCE7] border border-[#86EFAC] px-3 py-0.5 rounded-full">
                                🔺 Săn Tam giác thật vs Hình bẫy (Lesson 43 • ${pickedTris.size}/${okTriIds.length})
                            </div>
                            <div class="w-full grid ${triCards.length <= 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'} gap-2">
                                ${triCards.map((c, idx) => {
                                    const ok = pickedTris.has(idx);
                                    return `
                                        <button type="button" data-tf="${idx}"
                                            class="relative p-2 rounded-2xl border-2 flex items-center justify-center shadow-sm transition active:scale-95 ${
                                                ok ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#CBD5E1] hover:border-[#22C55E]'
                                            }">
                                            <svg viewBox="0 0 64 64" class="w-12 h-12 sm:w-14 sm:h-14">${c.svg}</svg>
                                            ${ok ? '<span class="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#16A34A] text-white text-[10px] font-bold flex items-center justify-center">✓</span>' : ''}
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-tf]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const idx = Number(btn.dataset.tf);
                            if (triCards[idx].ok) {
                                pickedTris.add(idx);
                                SoundFX.playCountChime(pickedTris.size + 4);
                                renderTriFilter();
                                if (okTriIds.every(i => pickedTris.has(i))) {
                                    ctx.onSolved({ speech: 'Siêu quá! Bé phân biệt cực chuẩn tam giác thật và hình bẫy!', banner: '🔺🌟 Tuyệt vời! Đã tìm đủ tất cả các Hình Tam Giác chuẩn!' });
                                }
                            } else {
                                const msg = `⚠️ Hình bẫy rồi! Hình này ${triCards[idx].reason} — tam giác phải có đúng 3 cạnh thẳng khép kín nhé!`;
                                ctx.onMistake({ banner: msg, speech: msg, wrongPickLabel: 'hình bẫy', wrongBtnEl: btn });
                            }
                        });
                    });
                }
                return { render: renderTriFilter, revealSolvedState() { pickedTris = new Set(okTriIds); renderTriFilter(); } };
            }

            const subMode = ctx.compact
                ? (seed % 2 === 0 ? 'shape_identify' : 'shape_count_sides')
                : (['shape_identify', 'shape_search_origami', 'shape_count_sides', 'spatial_dot_grid'][seed % 4]);

            // Dữ liệu từng biến thể
            const shapeTypes = ['square', 'rect', 'circle', 'oval'];
            const targetShape = shapeTypes[seed % shapeTypes.length];
            const idCards = ExerciseRegistry.seededShuffle([
                { type: targetShape, rot: 0 },
                { type: targetShape, rot: targetShape === 'rect' ? 90 : (targetShape === 'oval' ? 90 : 12) },
                { type: shapeTypes[(seed + 1) % 4], rot: 0 },
                { type: shapeTypes[(seed + 2) % 4], rot: 15 },
                ...(ctx.compact ? [] : [{ type: shapeTypes[(seed + 3) % 4], rot: 0 }, { type: 'triangle', rot: 0 }])
            ], seed + 13);
            const idTargetIndices = idCards.map((c, i) => (c.type === targetShape ? i : -1)).filter(i => i >= 0);
            let pickedShapeIds = new Set(ctx.singleAnswerMode ? idTargetIndices : []);

            // Origami Search (chú cá & chú gấu đơn giản gồm các mảnh hình rõ ràng)
            const origTargetType = ['circle', 'square', 'rect', 'oval'][seed % 4];
            const origPieces = [
                { id: 'p1', type: 'oval', markup: '<ellipse cx="145" cy="95" rx="72" ry="44" />' },
                { id: 'p2', type: 'circle', markup: '<circle cx="96" cy="84" r="14" />' },
                { id: 'p3', type: 'square', markup: '<rect x="132" y="78" width="32" height="32" />' },
                { id: 'p4', type: 'rect', markup: '<rect x="174" y="82" width="38" height="20" />' },
                { id: 'p5', type: 'circle', markup: '<circle cx="48" cy="52" r="12" />' },
                { id: 'p6', type: 'square', markup: '<rect x="224" y="80" width="28" height="28" />' },
                { id: 'p7', type: 'rect', markup: '<rect x="115" y="142" width="54" height="22" />' },
                { id: 'p8', type: 'oval', markup: '<ellipse cx="145" cy="32" rx="34" ry="15" />' }
            ];
            const origGoalIds = origPieces.filter(p => p.type === origTargetType).map(p => p.id);
            let paintedOrig = new Set(ctx.singleAnswerMode ? origGoalIds : []);

            // Count sides (Lesson 32: Vuông 4 que=4 cạnh, Tam giác 3 que=3 cạnh, Chữ nhật 6 que=4 cạnh!)
            const sidePuzzles = [
                { name: 'Hình vuông (4 que)', sides: 4, sticks: 4, kind: 'square4' },
                { name: 'Hình tam giác (3 que)', sides: 3, sticks: 3, kind: 'tri3' },
                { name: 'Hình chữ nhật dài (ghép từ 6 que)', sides: 4, sticks: 6, kind: 'rect6' }
            ];
            const sidePz = sidePuzzles[seed % sidePuzzles.length];

            // Spatial Dot Grid 3×3 (Lesson 32 Book p.60): 9 chấm đánh số 0..8
            const gridSegments = [
                { a: 0, b: 2, desc: 'ngang hàng trên' },
                { a: 2, b: 8, desc: 'dọc cột phải' },
                { a: 6, b: 2, desc: 'chéo từ góc dưới trái lên góc trên phải' },
                { a: 0, b: 8, desc: 'chéo từ góc trên trái xuống góc dưới phải' },
                { a: 3, b: 5, desc: 'ngang hàng giữa' },
                { a: 1, b: 7, desc: 'dọc cột giữa' }
            ];
            const targetSeg = gridSegments[seed % gridSegments.length];
            let userDotStart = ctx.singleAnswerMode ? targetSeg.a : null;
            let userDotEnd = ctx.singleAnswerMode ? targetSeg.b : null;
            let solved = false;

            function dotXY(idx) {
                const col = idx % 3;
                const row = Math.floor(idx / 3);
                return { x: 24 + col * 36, y: 24 + row * 36 };
            }

            function render() {
                if (subMode === 'shape_identify') {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    const meta = SHAPES_META[targetShape];
                    ctx.setQuestionSpeech(`Bé hãy chạm vào tất cả các ${meta.name} trong khung nhé!`);
                    ctx.setFeedback(`🔷 Chạm vào TẤT CẢ các ${meta.name.toUpperCase()} (${pickedShapeIds.size}/${idTargetIndices.length})!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="text-xs font-bold text-[#1E3A8A] bg-[#EFF6FF] border border-[#93C5FD] px-3 py-0.5 rounded-full">
                                🔷 Tìm tất cả: <b>${meta.name}</b> (${pickedShapeIds.size}/${idTargetIndices.length})
                            </div>
                            <div class="w-full grid ${idCards.length <= 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'} gap-2">
                                ${idCards.map((c, idx) => {
                                    const picked = pickedShapeIds.has(idx);
                                    const sm = SHAPES_META[c.type];
                                    return `
                                        <button type="button" data-sh-idx="${idx}"
                                            class="relative p-2 rounded-2xl border-2 flex items-center justify-center transition active:scale-95 shadow-sm ${
                                                picked ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#CBD5E1] hover:border-[#3B82F6]'
                                            }">
                                            <svg viewBox="0 0 64 64" class="w-12 h-12 sm:w-14 sm:h-14" style="transform:rotate(${c.rot}deg)">${sm.svg}</svg>
                                            ${picked ? '<span class="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#16A34A] text-white text-[10px] font-bold flex items-center justify-center">✓</span>' : ''}
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-sh-idx]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const idx = Number(btn.dataset.shIdx);
                            if (idCards[idx].type === targetShape) {
                                pickedShapeIds.add(idx);
                                SoundFX.playCountChime(pickedShapeIds.size + 4);
                                render();
                                if (idTargetIndices.every(i => pickedShapeIds.has(i))) {
                                    solved = true;
                                    ctx.onSolved({ speech: `Giỏi quá! Bé đã tìm đủ tất cả ${meta.name}!`, banner: `🔷🌟 Chính xác! Tìm đủ ${meta.name} rồi!` });
                                }
                            } else {
                                const wrongName = SHAPES_META[idCards[idx].type].name;
                                ctx.onMistake({
                                    banner: `🔷 Đó là ${wrongName} rồi! Mình đang tìm ${meta.name} nhé!`,
                                    speech: `Đó là ${wrongName}, bé tìm ${meta.name} nhé!`,
                                    wrongPickLabel: wrongName,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                    if (ctx.singleAnswerMode) {
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="shGo" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Đã nhận biết ${meta.name} — Tiếp!</button></div>`, (b) => {
                            b.querySelector('[data-act="shGo"]').addEventListener('click', () => ctx.onSolved({ speech: `Đây là ${meta.name}!` }));
                        });
                    }
                    return;
                }

                if (subMode === 'shape_search_origami') {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    const meta = SHAPES_META[origTargetType];
                    ctx.setQuestionSpeech(`Trong bức tranh hình ghép này có giấu các ${meta.name}! Bé chạm tô màu tất cả các ${meta.name} nhé!`);
                    ctx.setFeedback(`🎨 Chạm tô tất cả các ${meta.name.toUpperCase()} ẩn trong hình (${paintedOrig.size}/${origGoalIds.length})!`, 'normal');
                    const piecesSVG = origPieces.map(p => {
                        const isPainted = paintedOrig.has(p.id);
                        const fill = isPainted ? meta.color : '#FFFFFF';
                        const stroke = isPainted ? '#15803D' : '#475569';
                        return `<g data-orig-id="${p.id}" class="cursor-pointer" fill="${fill}" stroke="${stroke}" stroke-width="3">${p.markup}</g>`;
                    }).join('');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[400px] flex flex-col items-center gap-1.5 px-1">
                            <div class="text-xs font-bold text-[#9A3412] bg-[#FFF7ED] border border-[#FDBA74] px-3 py-0.5 rounded-full">
                                🎨 Săn hình Origami (L31): Tô màu <b>${meta.name}</b> (${paintedOrig.size}/${origGoalIds.length})
                            </div>
                            <svg viewBox="0 0 280 175" class="w-full max-w-[310px] h-36 sm:h-40 bg-[#F0F9FF] border-2 border-[#7DD3FC] rounded-2xl shadow-sm">
                                ${piecesSVG}
                            </svg>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-orig-id]').forEach(g => {
                        g.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const id = g.dataset.origId;
                            const pc = origPieces.find(x => x.id === id);
                            if (!pc) return;
                            if (pc.type === origTargetType) {
                                paintedOrig.add(id);
                                SoundFX.playCountChime(paintedOrig.size + 4);
                                render();
                                if (origGoalIds.every(gid => paintedOrig.has(gid))) {
                                    solved = true;
                                    ctx.onSolved({ speech: `Mắt bé tinh quá! Tìm đủ tất cả ${meta.name} trong hình rồi!`, banner: `🎨🌟 Tuyệt vời! Tìm đủ ${origGoalIds.length} ${meta.name}!` });
                                }
                            } else {
                                ctx.onMistake({
                                    banner: `🎨 Mảnh đó là ${SHAPES_META[pc.type].name}! Bé tìm đúng ${meta.name} nhé!`,
                                    wrongPickLabel: SHAPES_META[pc.type].name
                                });
                            }
                        });
                    });
                    if (ctx.singleAnswerMode) {
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="orGo" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Tiếp tục!</button></div>`, (b) => {
                            b.querySelector('[data-act="orGo"]').addEventListener('click', () => ctx.onSolved({ speech: `Tuyệt vời!` }));
                        });
                    }
                    return;
                }

                if (subMode === 'shape_count_sides') {
                    ctx.setActionBar('');
                    ctx.setAnswerNum(sidePz.sides);
                    ctx.setQuestionSpeech(`Hình ghép bằng que tính này có tất cả bao nhiêu cạnh thẳng? Bé đếm số cạnh rồi chọn số nhé!`);
                    ctx.setFeedback(`🥢 ${sidePz.name} có BAO NHIÊU CẠNH thẳng?`, 'normal');
                    let figSVG = '';
                    if (sidePz.kind === 'tri3') {
                        figSVG = `<line x1="90" y1="20" x2="30" y2="105" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>
                                  <line x1="90" y1="20" x2="150" y2="105" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>
                                  <line x1="30" y1="105" x2="150" y2="105" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>`;
                    } else if (sidePz.kind === 'square4') {
                        figSVG = `<rect x="46" y="18" width="88" height="88" fill="none" stroke="#22C55E" stroke-width="8" stroke-linejoin="round"/>`;
                    } else {
                        // Hình chữ nhật ghép từ 6 que (2 que trên + 2 que dưới + 1 trái + 1 phải -> vẫn chỉ 4 cạnh!)
                        figSVG = `<line x1="22" y1="26" x2="88" y2="26" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>
                                  <line x1="94" y1="26" x2="160" y2="26" stroke="#16A34A" stroke-width="8" stroke-linecap="round"/>
                                  <line x1="22" y1="98" x2="88" y2="98" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>
                                  <line x1="94" y1="98" x2="160" y2="98" stroke="#16A34A" stroke-width="8" stroke-linecap="round"/>
                                  <line x1="22" y1="26" x2="22" y2="98" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>
                                  <line x1="160" y1="26" x2="160" y2="98" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>`;
                    }
                    ctx.stageEl.innerHTML = `
                        <div class="w-full flex flex-col items-center gap-1.5">
                            <svg viewBox="0 0 182 124" class="w-48 h-28 sm:w-56 sm:h-32 bg-white border-2 border-[#86EFAC] rounded-2xl shadow-sm">${figSVG}</svg>
                        </div>
                    `;
                    const choices = ctx.singleAnswerMode ? [sidePz.sides] : [2, 3, 4, 5, 6];
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === sidePz.sides) {
                            solved = true;
                            btn.classList.add(ctx.scope === 'adventure' ? 'correct-pick' : 'duel-key-correct');
                            ctx.onSolved({ answerNum: sidePz.sides, speech: `Chính xác! Hình này có đúng ${sidePz.sides} cạnh thẳng!`, banner: `🥢🌟 Đúng rồi! Hình có đúng ${sidePz.sides} cạnh!` });
                        } else {
                            const extraHint = (sidePz.kind === 'rect6' && picked === 6)
                                ? '💡 Mẹo hay: 2 que nối thẳng hàng chỉ tính là 1 cạnh dài thôi nhé! Hình chữ nhật luôn có 4 cạnh!'
                                : `🥢 Bé đếm từng cạnh thẳng bao quanh hình xem có mấy cạnh nhé!`;
                            ctx.onMistake({ banner: extraHint, speech: extraHint, wrongPickLabel: `${picked} cạnh`, wrongBtnEl: btn });
                        }
                    });
                    return;
                }

                // Lưới chấm 3×3 (Lesson 32 Book p.60)
                ctx.hideKeypad();
                ctx.setQuestionSpeech('Nhìn đoạn thẳng ở bảng chấm bên trái, rồi chạm 2 chấm ở bảng bên phải để vẽ lại đường thẳng y hệt nhé!');
                ctx.setFeedback(
                    userDotStart === null
                        ? '📐 Bảng phải: Chạm chấm ĐẦU TIÊN để bắt đầu vẽ đoạn thẳng giống bảng mẫu bên trái!'
                        : (userDotEnd === null
                            ? '📐 Tuyệt! Giờ chạm chấm THỨ HAI để nối thành đoạn thẳng giống mẫu!'
                            : '📐 Kiểm tra xem đường vẽ của bé đã giống mẫu chưa nhé!'),
                    'normal'
                );

                const pA = dotXY(targetSeg.a);
                const pB = dotXY(targetSeg.b);
                const uA = userDotStart !== null ? dotXY(userDotStart) : null;
                const uB = userDotEnd !== null ? dotXY(userDotEnd) : null;

                const makeGridDots = (interactive) => Array.from({ length: 9 }, (_, i) => {
                    const p = dotXY(i);
                    const isPicked = interactive && (i === userDotStart || i === userDotEnd);
                    return `<circle cx="${p.x}" cy="${p.y}" r="${interactive ? 9 : 5.5}" ${interactive ? `data-gdot="${i}" class="cursor-pointer"` : ''}
                        fill="${isPicked ? '#EC4899' : '#334155'}" stroke="${isPicked ? '#FFF' : 'none'}" stroke-width="2.5"/>`;
                }).join('');

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[420px] flex items-center justify-center gap-4 px-1">
                        <div class="flex flex-col items-center">
                            <span class="text-[11px] font-bold text-[#0369A1] mb-1">⭐ Bảng Mẫu</span>
                            <svg viewBox="0 0 120 120" class="w-28 h-28 sm:w-32 sm:h-32 bg-[#F0F9FF] border-2 border-[#38BDF8] rounded-2xl shadow-sm">
                                <line x1="${pA.x}" y1="${pA.y}" x2="${pB.x}" y2="${pB.y}" stroke="#0284C7" stroke-width="7" stroke-linecap="round"/>
                                ${makeGridDots(false)}
                            </svg>
                        </div>
                        <span class="text-xl font-bold text-[#94A3B8]">➔</span>
                        <div class="flex flex-col items-center">
                            <span class="text-[11px] font-bold text-[#BE185D] mb-1">✏️ Của Bé</span>
                            <svg viewBox="0 0 120 120" class="w-28 h-28 sm:w-32 sm:h-32 bg-[#FFF0F5] border-2 border-[#F472B6] rounded-2xl shadow-sm">
                                ${(uA && uB) ? `<line x1="${uA.x}" y1="${uA.y}" x2="${uB.x}" y2="${uB.y}" stroke="${solved ? '#16A34A' : '#EC4899'}" stroke-width="7" stroke-linecap="round"/>` : ''}
                                ${makeGridDots(true)}
                            </svg>
                        </div>
                    </div>
                `;

                ctx.stageEl.querySelectorAll('[data-gdot]').forEach(c => {
                    c.addEventListener('click', () => {
                        if (!ctx.canInteract() || ctx.singleAnswerMode) return;
                        const idx = Number(c.dataset.gdot);
                        if (userDotStart === null || userDotEnd !== null) {
                            userDotStart = idx;
                            userDotEnd = null;
                            SoundFX.playCountChime(4);
                            render();
                        } else if (idx !== userDotStart) {
                            userDotEnd = idx;
                            SoundFX.playCountChime(6);
                            const match = (userDotStart === targetSeg.a && userDotEnd === targetSeg.b)
                                || (userDotStart === targetSeg.b && userDotEnd === targetSeg.a);
                            render();
                            if (match) {
                                solved = true;
                                render();
                                ctx.onSolved({ speech: 'Siêu quá! Bé sao chép đoạn thẳng trên lưới chấm chuẩn y hệt mẫu!', banner: '📐🌟 Chính xác! Đoạn thẳng giống hệt bảng mẫu!' });
                            } else {
                                ctx.onMistake({
                                    banner: `📐 Đoạn thẳng chưa khớp vị trí chấm mẫu (${targetSeg.desc})! Chạm 2 chấm để vẽ lại nhé!`,
                                    speech: 'Đoạn thẳng chưa khớp bảng mẫu, bé nhìn lại vị trí 2 chấm rồi vẽ lại nhé!',
                                    wrongPickLabel: 'vẽ lệch lưới'
                                });
                            }
                        }
                    });
                });
                ctx.setActionBar(
                    ctx.singleAnswerMode
                        ? `<div class="flex justify-center"><button type="button" data-act="gOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Đã xem — Tiếp!</button></div>`
                        : `<div class="flex justify-center"><button type="button" data-act="gClr" class="px-4 py-1.5 rounded-2xl bg-white border-2 border-[#CBD5E1] text-[#475569] font-bold text-xs">🔄 Xóa vẽ lại</button></div>`,
                    (bar) => {
                        const cl = bar.querySelector('[data-act="gClr"]');
                        if (cl) cl.addEventListener('click', () => { userDotStart = null; userDotEnd = null; render(); });
                        const ok = bar.querySelector('[data-act="gOk"]');
                        if (ok) ok.addEventListener('click', () => ctx.onSolved({ speech: 'Giỏi quá!' }));
                    }
                );
            }

            return {
                render,
                revealSolvedState() {
                    solved = true;
                    pickedShapeIds = new Set(idTargetIndices);
                    paintedOrig = new Set(origGoalIds);
                    userDotStart = targetSeg.a;
                    userDotEnd = targetSeg.b;
                    render();
                }
            };
        }
    });

    /* =====================================================================
     * 13. PLACE VALUE TEENS — BẢNG HÀNG CHỤC | HÀNG ĐƠN VỊ (LESSON 37)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'place_value_teens',
        unit: 1,
        stages: [5],
        icon: '🏛️',
        shortTag: '🏛️ Chục–Đơn vị',
        title: 'Bảng Chục & Đơn vị (11–19)',
        subtitle: 'Ghép 1 thanh chục + ô lẻ thành số 2 chữ số',
        desc: '🏛️ Bảng Hàng Chục | Hàng Đơn vị (Lesson 37): Đếm số thanh chục (1) và số ô đơn vị (1–9) để ghép thành các số tuổi teen 11–19!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const rawNum = Number(ctx.task.num);
            const teenNum = (rawNum >= 11 && rawNum <= 19) ? rawNum : (11 + (seed % 9));
            const ones = teenNum - 10;
            ctx.setAnswerNum(teenNum);

            let step = (ctx.compact || ctx.singleAnswerMode) ? 2 : 1; // 1: chọn hàng chục (1) -> 2: chọn hàng đơn vị (ones) -> 3: xong
            let tensPicked = (ctx.compact || ctx.singleAnswerMode);
            let onesPicked = ctx.singleAnswerMode;
            let solved = false;

            function render() {
                ctx.setActionBar('');
                if (ctx.compact) {
                    // Duel rút gọn: hiện bảng Tens|Ones -> chọn luôn số 11..19!
                    ctx.setQuestionSpeech(`Bảng có một thanh chục và ${ones} ô đơn vị. Đó là số mấy?`);
                    ctx.setFeedback(`🏛️ 1 Chục và ${ones} Đơn vị tạo thành số mấy?`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full flex items-center justify-center gap-3">
                            <div class="grid grid-cols-2 gap-2 bg-white border-2 border-[#0EA5E9] rounded-2xl p-2 shadow-sm">
                                <div class="flex flex-col items-center px-2 border-r border-[#BAE6FD]">
                                    <span class="text-[9px] font-bold text-[#B45309] mb-1">Chục (Tens)</span>
                                    ${Unit1Art.buildVerticalTenStickHTML({ filledA: 10, colorA: '#FBBF24', compact: true })}
                                </div>
                                <div class="flex flex-col items-center px-2">
                                    <span class="text-[9px] font-bold text-[#0369A1] mb-1">Đơn vị (Ones)</span>
                                    ${Unit1Art.buildVerticalTenStickHTML({ filledA: ones, colorA: '#38BDF8', compact: true })}
                                </div>
                            </div>
                        </div>
                    `;
                    const choices = ExerciseRegistry.buildSmartChoices(teenNum, [11, 12, 13, 14, 15, 16, 17, 18, 19], 5, 11, 19);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === teenNum) {
                            solved = true;
                            btn.classList.add('duel-key-correct');
                            ctx.onSolved({ answerNum: teenNum, banner: `🏛️✨ 1 chục + ${ones} đơn vị = ${teenNum}!` });
                        } else {
                            ctx.onMistake({ banner: `🏛️ 1 thanh chục = 10, thêm ${ones} ô lẻ thành số mấy nhỉ?`, wrongBtnEl: btn });
                        }
                    });
                    return;
                }

                // Adventure đầy đủ 2 bước đúng Lesson 37 Book p.70
                const askingTens = !tensPicked;
                ctx.setQuestionSpeech(
                    askingTens
                        ? 'Nhìn cột Hàng Chục bên trái: có mấy thanh chục đầy?'
                        : `Tuyệt lắm! Giờ đếm cột Hàng Đơn vị bên phải: có mấy ô lẻ?`
                );
                ctx.setFeedback(
                    askingTens
                        ? '🏛️ Bước 1: Có mấy thanh chục đầy ở cột Hàng Chục (bên trái)?'
                        : '🏛️ Bước 2: Có mấy ô màu xanh ở cột Hàng Đơn vị (bên phải)?',
                    'normal'
                );

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex items-center justify-center gap-4 px-1">
                        <div class="grid grid-cols-2 bg-white border-[3px] border-[#0284C7] rounded-2xl overflow-hidden shadow-md">
                            <div class="px-3 py-2 flex flex-col items-center border-r-2 border-[#BAE6FD] ${askingTens ? 'bg-[#FEF9C3]/60' : ''}">
                                <span class="text-[10px] sm:text-xs font-bold text-[#B45309] mb-1">Chục (Tens)</span>
                                ${Unit1Art.buildVerticalTenStickHTML({ filledA: 10, colorA: '#FBBF24', compact: true })}
                            </div>
                            <div class="px-3 py-2 flex flex-col items-center ${!askingTens && !solved ? 'bg-[#E0F2FE]/70' : ''}">
                                <span class="text-[10px] sm:text-xs font-bold text-[#0369A1] mb-1">Đơn vị (Ones)</span>
                                ${Unit1Art.buildVerticalTenStickHTML({ filledA: ones, colorA: '#38BDF8', milestone5: true, compact: true })}
                            </div>
                        </div>
                        <div class="flex flex-col items-center gap-1.5 bg-[#FFFBEB] border-2 border-[#F59E0B] rounded-2xl px-4 py-3 shadow-sm">
                            <span class="text-[10px] font-bold text-[#92400E]">Ghép thành số:</span>
                            <div class="flex items-center gap-1.5">
                                <div class="w-10 h-12 rounded-xl border-2 font-num text-3xl flex items-center justify-center ${tensPicked ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-dashed border-[#D97706] text-[#B45309] animate-pulse'}">${tensPicked ? '1' : '_'}</div>
                                <div class="w-10 h-12 rounded-xl border-2 font-num text-3xl flex items-center justify-center ${onesPicked ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : (!askingTens ? 'bg-[#E0F2FE] border-dashed border-[#0284C7] text-[#0369A1] animate-pulse' : 'bg-white border-[#CBD5E1] text-[#94A3B8]')}">${onesPicked ? ones : '_'}</div>
                            </div>
                            ${solved ? `<span class="text-xs font-bold text-[#15803D]">🎉 Số ${teenNum}!</span>` : ''}
                        </div>
                    </div>
                `;

                if (ctx.singleAnswerMode) {
                    ctx.hideKeypad();
                    ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="pvOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✍️ 1 chục &amp; ${ones} đơn vị = ${teenNum} — Tiếp!</button></div>`, (b) => {
                        b.querySelector('[data-act="pvOk"]').addEventListener('click', () => ctx.onSolved({ answerNum: teenNum, speech: `Một chục và ${ones} đơn vị tạo thành số ${teenNum}!` }));
                    });
                    return;
                }

                const expectedDigit = askingTens ? 1 : ones;
                const choices = askingTens
                    ? [0, 1, 2, 3]
                    : ExerciseRegistry.buildSmartChoices(ones, [1, 2, 3, 4, 5, 6, 7, 8, 9], 5, 1, 9);
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === expectedDigit) {
                        if (askingTens) {
                            tensPicked = true;
                            step = 2;
                            SoundFX.playCountChime(5);
                            speakVietnamese('Đúng rồi, một thanh chục! Giờ bé đếm số ô lẻ ở cột đơn vị nhé!');
                            render();
                        } else {
                            onesPicked = true;
                            solved = true;
                            btn.classList.add('correct-pick');
                            render();
                            ctx.onSolved({
                                answerNum: teenNum,
                                speech: `Tuyệt vời! Một chục và ${ones} đơn vị tạo thành số ${teenNum}!`,
                                banner: `🏛️🌟 Xuất sắc! 1 chục và ${ones} đơn vị = Số ${teenNum}!`
                            });
                        }
                    } else {
                        ctx.onMistake({
                            banner: askingTens ? '🏛️ Đếm xem cột bên trái có mấy thanh màu vàng đầy 10 ô nhé!' : `🏛️ Đếm kĩ số ô màu xanh ở cột bên phải nhé (nhớ vạch đỏ là mốc 5)!`,
                            wrongPickLabel: `chọn ${picked}`,
                            wrongBtnEl: btn
                        });
                    }
                });
            }

            return {
                render,
                revealSolvedState() { solved = true; tensPicked = true; onesPicked = true; render(); }
            };
        }
    });

    /* =====================================================================
     * 14. MEASURE LENGTH — DÀI-NGẮN / CAO-THẤP & ĐO BẰNG CHẤM TRÒN (LESSON 38)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'measure_length',
        unit: 1,
        stages: [5],
        icon: '📏',
        shortTag: '📏 Đo độ dài',
        title: 'Dài–Ngắn & Đo chấm tròn',
        subtitle: 'So sánh dài/cao, kéo dài hơn & đếm chấm đo',
        desc: '📏 Đo độ dài (Lesson 38): Phân biệt Dài hơn / Ngắn hơn, Cao hơn / Thấp hơn, tự kéo thanh dài hơn mẫu và đo chiều dài bằng hàng chấm tròn!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const subMode = ctx.compact
                ? (seed % 2 === 0 ? 'length_compare' : 'measure_dots')
                : (['length_compare', 'length_extend', 'measure_dots'][seed % 3]);

            let solved = false;
            const dotLen = Math.max(3, Math.min(9, ((Number(ctx.task.num) || 6) % 7) + 3));
            const refLen = 3 + (seed % 3); // 3..5
            let userBarLen = ctx.singleAnswerMode ? refLen + 2 : 1;
            const tappedDots = new Set();

            // Dữ liệu so sánh
            const cmpCases = [
                { ask: 'DÀI HƠN', wantBig: true, itemA: 'Bút chì Xanh', itemB: 'Bút chì Hồng', wA: 170, wB: 96, cA: '#38BDF8', cB: '#F472B6', horiz: true },
                { ask: 'NGẮN HƠN', wantBig: false, itemA: 'Ruy-băng Vàng', itemB: 'Ruy-băng Tím', wA: 100, wB: 176, cA: '#FACC15', cB: '#A855F7', horiz: true },
                { ask: 'CAO HƠN', wantBig: true, itemA: 'Chậu hoa 1', itemB: 'Chậu hoa 2', wA: 84, wB: 48, cA: '#22C55E', cB: '#EC4899', horiz: false },
                { ask: 'THẤP HƠN', wantBig: false, itemA: 'Chú vịt 1', itemB: 'Chú vịt 2', wA: 46, wB: 82, cA: '#F59E0B', cB: '#3B82F6', horiz: false }
            ];
            const cmp = cmpCases[seed % cmpCases.length];
            const cmpCorrectSide = (cmp.wantBig ? (cmp.wA > cmp.wB) : (cmp.wA < cmp.wB)) ? 'A' : 'B';

            ctx.setAnswerNum(subMode === 'measure_dots' ? dotLen : (subMode === 'length_extend' ? refLen + 1 : 2));

            function render() {
                if (subMode === 'length_compare') {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Bé quan sát hai hình rồi chạm vào hình nào ${cmp.ask.toLowerCase()} nhé!`);
                    ctx.setFeedback(`📏 Chạm vào vật ${cmp.ask}! (Lesson 38)`, 'normal');

                    const drawBar = (side, label, sz, col) => {
                        const isOk = (solved || ctx.singleAnswerMode) && side === cmpCorrectSide;
                        const visual = cmp.horiz
                            ? `<div style="width:${ctx.compact ? Math.round(sz * 0.72) : sz}px;background:${col};" class="h-6 sm:h-7 rounded-full border-2 border-white shadow"></div>`
                            : `<div class="h-24 flex items-end justify-center"><div style="height:${sz}px;background:${col};" class="w-10 rounded-t-2xl border-2 border-white shadow flex items-start justify-center pt-1 text-base">${cmp.itemA.includes('vịt') ? '🦆' : '🌷'}</div></div>`;
                        return `
                            <button type="button" data-cmp="${side}"
                                class="p-2.5 rounded-2xl border-2 flex flex-col items-center justify-center gap-1.5 transition active:scale-95 shadow-sm ${
                                    isOk ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#CBD5E1] hover:border-[#3B82F6]'
                                }">
                                ${visual}
                                <span class="text-xs font-bold text-[#334155]">${label}</span>
                            </button>
                        `;
                    };

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] flex flex-col items-center gap-2 px-1">
                            <div class="text-xs font-bold text-[#1E40AF] bg-[#DBEAFE] border border-[#93C5FD] px-3 py-0.5 rounded-full">
                                📏 Chọn hình <b>${cmp.ask}</b>!
                            </div>
                            <div class="w-full grid ${cmp.horiz ? 'grid-cols-1 gap-2' : 'grid-cols-2 gap-3'}">
                                ${drawBar('A', cmp.itemA, cmp.wA, cmp.cA)}
                                ${drawBar('B', cmp.itemB, cmp.wB, cmp.cB)}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-cmp]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (btn.dataset.cmp === cmpCorrectSide) {
                                solved = true;
                                render();
                                ctx.onSolved({ forceSkipTrace: true, speech: `Chính xác! Hình này ${cmp.ask.toLowerCase()}!`, banner: `📏🌟 Đúng rồi! Hình này ${cmp.ask}!` });
                            } else {
                                ctx.onMistake({ banner: `📏 Nhìn kĩ lại nhé! Mình đang chọn hình ${cmp.ask} cơ!`, wrongPickLabel: 'chọn ngược', wrongBtnEl: btn });
                            }
                        });
                    });
                    return;
                }

                if (subMode === 'length_extend') {
                    ctx.hideKeypad();
                    const isLonger = userBarLen > refLen;
                    ctx.setQuestionSpeech(`Thanh màu đỏ dài ${refLen} ô. Bé bấm kéo dài thanh màu xanh sao cho DÀI HƠN thanh màu đỏ rồi bấm Xong nhé!`);
                    ctx.setFeedback(
                        isLonger ? `🎉 Thanh xanh (${userBarLen} ô) đã DÀI HƠN thanh đỏ (${refLen} ô)! Bấm "✅ Xong!" nhé!` : `📏 Kéo dài thanh xanh cho DÀI HƠN thanh đỏ (${refLen} ô)!`,
                        isLonger ? 'encourage' : 'normal'
                    );
                    const blocks = (cnt, bg) => Array.from({ length: cnt }, () => `<span style="background:${bg}" class="w-7 h-7 sm:w-9 sm:h-9 rounded-lg border-2 border-white shadow-sm inline-block"></span>`).join('');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-start gap-2.5 bg-white border-2 border-[#CBD5E1] rounded-2xl p-3 shadow-sm">
                            <div class="flex items-center gap-1.5">
                                <span class="text-xs font-bold text-[#DC2626] w-16">Mẫu đỏ:</span>
                                <div class="flex gap-1">${blocks(refLen, '#EF4444')}</div>
                            </div>
                            <div class="flex items-center gap-1.5">
                                <span class="text-xs font-bold text-[#0284C7] w-16">Của bé:</span>
                                <div class="flex gap-1">${blocks(userBarLen, '#38BDF8')}</div>
                            </div>
                        </div>
                    `;
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            ${ctx.singleAnswerMode ? '' : `
                                <button type="button" data-act="shorter" class="px-3 py-1.5 rounded-2xl bg-white border-2 border-[#FDA4AF] text-[#BE123C] font-bold text-xs">➖ Thu ngắn</button>
                                <button type="button" data-act="longer" class="px-3 py-1.5 rounded-2xl bg-[#E0F2FE] border-2 border-[#38BDF8] text-[#0369A1] font-bold text-xs">➕ Kéo dài thêm</button>
                            `}
                            <button type="button" data-act="doneLen" class="btn-candy-green px-4 py-1.5 rounded-2xl text-white font-bold text-xs sm:text-sm">✅ Xong (${userBarLen} ô)!</button>
                        </div>
                    `, (bar) => {
                        const s = bar.querySelector('[data-act="shorter"]');
                        const l = bar.querySelector('[data-act="longer"]');
                        if (s) s.addEventListener('click', () => { if (!ctx.canInteract()) return; userBarLen = Math.max(1, userBarLen - 1); SoundFX.playCountChime(userBarLen); render(); });
                        if (l) l.addEventListener('click', () => { if (!ctx.canInteract()) return; userBarLen = Math.min(8, userBarLen + 1); SoundFX.playCountChime(userBarLen + 1); render(); });
                        bar.querySelector('[data-act="doneLen"]').addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (userBarLen > refLen) {
                                solved = true;
                                ctx.onSolved({ answerNum: userBarLen, speech: `Xuất sắc! Thanh xanh dài ${userBarLen} ô, dài hơn thanh đỏ rồi!`, banner: `📏🌟 Giỏi quá! Thanh xanh (${userBarLen} ô) dài hơn thanh đỏ (${refLen} ô)!` });
                            } else {
                                ctx.onMistake({ banner: `📏 Thanh xanh (${userBarLen} ô) vẫn chưa dài hơn thanh đỏ (${refLen} ô)! Bấm "➕ Kéo dài thêm" nhé!`, wrongPickLabel: `${userBarLen} <= ${refLen}` });
                            }
                        });
                    });
                    return;
                }

                // Measure with Gray Dots (Lesson 38 Book p.72): Chuồng bò đỏ / Hàng rào / Cà rốt nằm trên hàng chấm tròn
                ctx.setActionBar('');
                const objs = [
                    { name: 'Chuồng bò đỏ', emoji: '🏚️', bg: '#FEE2E2', border: '#EF4444' },
                    { name: 'Hàng rào gỗ', emoji: '🪵', bg: '#FEF3C7', border: '#D97706' },
                    { name: 'Củ cà rốt lớn', emoji: '🥕', bg: '#FFEDD5', border: '#F97316' }
                ];
                const obj = objs[seed % objs.length];
                const totalRulerDots = 10;
                ctx.setQuestionSpeech(`${obj.name} dài bao nhiêu chấm tròn? Bé chạm đếm các chấm nằm trong hai vạch gióng rồi chọn số nhé!`);
                ctx.setFeedback(`📏 ${obj.name} dài BAO NHIÊU chấm tròn? (Chạm từng chấm để đếm nhé!)`, 'normal');

                const widthPct = (dotLen / totalRulerDots) * 100;
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex flex-col items-start gap-1.5 bg-white border-2 border-[#CBD5E1] rounded-2xl p-3 shadow-sm">
                        <div class="w-full relative">
                            <div style="width:${widthPct}%;background:${obj.bg};border-color:${obj.border};"
                                class="h-10 sm:h-12 rounded-xl border-2 flex items-center justify-center gap-1 font-bold text-xs sm:text-sm text-[#7C2D12] shadow-sm transition-all">
                                <span class="text-xl">${obj.emoji}</span>
                                <span class="truncate">${obj.name}</span>
                            </div>
                            <div style="left:${widthPct}%;" class="absolute top-0 bottom-[-34px] w-0 border-r-2 border-dashed border-[#EF4444] pointer-events-none"></div>
                        </div>
                        <div class="w-full grid grid-cols-10 gap-1 pt-1">
                            ${Array.from({ length: totalRulerDots }, (_, i) => {
                                const inside = i < dotLen;
                                const counted = tappedDots.has(i);
                                return `
                                    <button type="button" data-rdot="${i}"
                                        class="aspect-square rounded-full border-2 flex items-center justify-center font-num text-[10px] sm:text-xs transition ${
                                            counted
                                                ? 'bg-[#F59E0B] border-[#B45309] text-white scale-110'
                                                : (inside ? 'bg-[#94A3B8] border-[#475569] text-white hover:bg-[#64748B]' : 'bg-[#E2E8F0] border-[#CBD5E1] opacity-40')
                                        }">
                                        ${counted ? (i + 1) : ''}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-rdot]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const idx = Number(btn.dataset.rdot);
                        if (idx < dotLen) {
                            tappedDots.add(idx);
                            SoundFX.playCountChime(Math.min(10, tappedDots.size));
                            render();
                        }
                    });
                });
                const choices = ctx.singleAnswerMode ? [dotLen] : ExerciseRegistry.buildSmartChoices(dotLen, [3, 4, 5, 6, 7, 8, 9, 10], 5, 2, 10);
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === dotLen) {
                        solved = true;
                        for (let i = 0; i < dotLen; i++) tappedDots.add(i);
                        btn.classList.add(ctx.scope === 'adventure' ? 'correct-pick' : 'duel-key-correct');
                        render();
                        ctx.onSolved({ answerNum: dotLen, speech: `Chính xác! ${obj.name} dài đúng ${dotLen} chấm tròn!`, banner: `📏🌟 Tuyệt vời! Dài đúng ${dotLen} chấm tròn!` });
                    } else {
                        ctx.onMistake({ banner: `📏 Bé chạm đếm từng chấm tròn nằm bên trái vạch đỏ nhé!`, wrongPickLabel: `${picked} chấm`, wrongBtnEl: btn });
                    }
                });
            }

            return {
                render,
                revealSolvedState() { solved = true; userBarLen = refLen + 1; for (let i = 0; i < dotLen; i++) tappedDots.add(i); render(); }
            };
        }
    });

    /* =====================================================================
     * 15. BONUS PUZZLES — COLOR BY NUMBER SA MẠC (L12) & MÊ CUNG SỐ (L13, L26, L34)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'bonus_puzzles',
        unit: 1,
        stages: [2, 4, 5],
        icon: '🎨',
        shortTag: '🧩 Tô màu & Mê cung',
        title: 'Tô màu theo số & Mê cung số',
        subtitle: 'Tranh sa mạc 1–5 (L12) & Mê cung 1–11 / 12–19',
        desc: '🧩 Góc Thưởng Unit 1 (L12, L13, L26, L34): Thư giãn tô màu bức tranh sa mạc xương rồng theo bảng số 1–5 và giải mã mê cung đường số 1–11 & 12–19!',
        tracePolicy: 'skip',
        duelReady: false,
        isBonus: true,
        aiComplexity: 3,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const stageId = ctx.task.stageId || '';
            const hint = ctx.task.subModeHint || null;
            const isU2 = stageId.startsWith('u2_');
            const useColorByAdd = hint === 'color_by_addition' || (isU2 && (stageId === 'u2_s7' || seed % 2 === 0)) || (!isU2 && seed % 3 === 2);
            const useColorByNum = !useColorByAdd && (seed % 2 === 0) && !isU2;

            if (useColorByAdd) {
                // Unit 2 Lessons 46 & 58 (Book p.88 & p.113): Color by Addition (+1: 14+1..18+1 -> 15..19)
                const palette = [
                    { num: 15, expr: '14+1', name: 'Xanh trời', hex: '#38BDF8' },
                    { num: 16, expr: '15+1', name: 'Tím hoa', hex: '#A855F7' },
                    { num: 17, expr: '16+1', name: 'Hồng phấn', hex: '#F472B6' },
                    { num: 18, expr: '17+1', name: 'Vàng nắng', hex: '#FACC15' },
                    { num: 19, expr: '18+1', name: 'Xanh lá', hex: '#22C55E' }
                ];
                const regions = [
                    { id: 'sky', num: 15, expr: '14+1', lx: 56, ly: 32, shape: `<rect x="4" y="4" width="292" height="98" rx="10"/>` },
                    { id: 'sun', num: 18, expr: '17+1', lx: 252, ly: 34, shape: `<circle cx="252" cy="34" r="23"/>` },
                    { id: 'hill', num: 19, expr: '18+1', lx: 64, ly: 138, shape: `<path d="M4 102 Q150 78 296 102 L296 164 L4 164 Z"/>` },
                    { id: 'tower', num: 17, expr: '16+1', lx: 150, ly: 112, shape: `<rect x="118" y="68" width="64" height="72" rx="4"/>` },
                    { id: 'roof', num: 16, expr: '15+1', lx: 150, ly: 50, shape: `<polygon points="110,68 150,24 190,68"/>` }
                ];
                let activeColorNum = 15;
                const painted = new Map();
                if (ctx.singleAnswerMode) regions.forEach(r => painted.set(r.id, r.num));

                function renderColorAdd() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech('Tính nhẩm phép cộng thêm một trên bức tranh lâu đài, rồi chọn bút màu mang kết quả đúng để tô nhé!');
                    ctx.setFeedback(`🎨 Tô màu phép cộng +1 (L46/L58): Đã tô ${painted.size}/${regions.length} vùng! Chọn bút màu đúng kết quả nhé!`, 'normal');

                    const regSVG = regions.map(r => {
                        const isDone = painted.has(r.id);
                        const col = isDone ? palette.find(p => p.num === r.num).hex : '#FFFFFF';
                        return `
                            <g data-cba-reg="${r.id}" class="cursor-pointer">
                                <g fill="${col}" stroke="#334155" stroke-width="2.2">${r.shape}</g>
                                ${isDone ? '' : `<rect x="${r.lx - 21}" y="${r.ly - 10}" width="42" height="20" rx="8" fill="#FFF" stroke="#475569" stroke-width="1.5"/><text x="${r.lx}" y="${r.ly + 4}" text-anchor="middle" fill="#0F172A" font-family="Nunito,sans-serif" font-weight="900" font-size="11">${r.expr}</text>`}
                            </g>
                        `;
                    }).join('');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <svg viewBox="0 0 300 168" class="w-full max-w-[320px] h-36 sm:h-40 rounded-2xl border-2 border-[#A855F7] bg-white shadow-sm">${regSVG}</svg>
                            <div class="flex flex-wrap items-center justify-center gap-1.5">
                                ${palette.map(p => `
                                    <button type="button" data-cba-pal="${p.num}"
                                        class="px-2.5 py-1 rounded-xl border-2 font-bold text-xs flex items-center gap-1.5 transition ${
                                            activeColorNum === p.num ? 'border-[#0F172A] scale-105 shadow-md bg-[#FAF5FF]' : 'border-[#CBD5E1] bg-white'
                                        }">
                                        <span style="background:${p.hex}" class="w-4 h-4 rounded-full border border-[#334155] inline-block"></span>
                                        <span class="font-num">${p.num}</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-cba-pal]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            activeColorNum = Number(btn.dataset.cbaPal);
                            SoundFX.playCountChime((activeColorNum % 10) + 1);
                            renderColorAdd();
                        });
                    });
                    ctx.stageEl.querySelectorAll('[data-cba-reg]').forEach(g => {
                        g.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const id = g.dataset.cbaReg;
                            const r = regions.find(x => x.id === id);
                            if (!r || painted.has(id)) return;
                            if (activeColorNum === r.num) {
                                painted.set(id, r.num);
                                SoundFX.playCountChime(painted.size + 4);
                                renderColorAdd();
                                if (painted.size === regions.length) {
                                    ctx.onSolved({ forceSkipTrace: true, speech: 'Tuyệt đỉnh! Bức tranh lâu đài phép cộng rực rỡ quá!', banner: '🎨🏰 Xuất sắc! Bé đã tô xong bức tranh phép cộng 15–19!' });
                                }
                            } else {
                                ctx.onMistake({ banner: `🎨 Tính thử ${r.expr} = ${r.num}! Bé chọn bút màu số ${r.num} rồi chạm lại nhé!`, speech: `${r.expr.replace('+', ' cộng ')} bằng ${r.num}, bé chọn bút số ${r.num} nhé!`, wrongPickLabel: `chọn ${activeColorNum}` });
                            }
                        });
                    });
                    if (ctx.singleAnswerMode) {
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="caGo" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Xong tranh — Tiếp!</button></div>`, (b) => {
                            b.querySelector('[data-act="caGo"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                        });
                    }
                }
                return { render: renderColorAdd, revealSolvedState() { regions.forEach(r => painted.set(r.id, r.num)); renderColorAdd(); } };
            }

            if (useColorByNum) {
                // Lesson 12 Book p.23: Desert Cactus Color by Number (1=Xanh lá, 2=Xanh dương, 3=Nâu, 4=Kem trắng, 5=Vàng)
                const palette = [
                    { num: 1, name: 'Xanh lá', hex: '#22C55E' },
                    { num: 2, name: 'Xanh dương', hex: '#38BDF8' },
                    { num: 3, name: 'Nâu đất', hex: '#B45309' },
                    { num: 4, name: 'Kem sáng', hex: '#FEF3C7' },
                    { num: 5, name: 'Vàng nắng', hex: '#FACC15' }
                ];
                const regions = [
                    { id: 'sky', num: 2, lx: 55, ly: 34, shape: `<rect x="4" y="4" width="292" height="94" rx="10"/>` },
                    { id: 'sun', num: 5, lx: 252, ly: 36, shape: `<circle cx="252" cy="36" r="24"/>` },
                    { id: 'cloud', num: 4, lx: 112, ly: 34, shape: `<ellipse cx="112" cy="34" rx="34" ry="15"/>` },
                    { id: 'sand', num: 3, lx: 60, ly: 136, shape: `<path d="M4 98 Q150 76 296 98 L296 164 Q150 164 4 164 Z"/>` },
                    { id: 'cactus', num: 1, lx: 162, ly: 86, shape: `<path d="M148 138 L148 54 Q148 42 162 42 Q176 42 176 54 L176 74 L190 74 Q202 74 202 60 Q202 52 210 52 Q218 52 218 62 Q218 90 192 90 L176 90 L176 138 Z M148 84 L132 84 Q112 84 112 62 Q112 52 120 52 Q128 52 128 62 Q128 70 136 70 L148 70 Z"/>` },
                    { id: 'flower', num: 5, lx: 162, ly: 34, shape: `<circle cx="162" cy="34" r="11"/>` }
                ];
                let activeColorNum = 1;
                const painted = new Map();
                if (ctx.singleAnswerMode) regions.forEach(r => painted.set(r.id, r.num));

                function renderColor() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech('Chọn bút màu có số tương ứng bên dưới, rồi chạm vào vùng mang đúng số đó trên bức tranh sa mạc để tô màu nhé!');
                    ctx.setFeedback(`🎨 Tô màu theo số (L12): Đã tô ${painted.size}/${regions.length} vùng! Chọn bút màu rồi chạm đúng số nhé!`, 'normal');

                    const regSVG = regions.map(r => {
                        const isDone = painted.has(r.id);
                        const col = isDone ? palette.find(p => p.num === r.num).hex : '#FFFFFF';
                        return `
                            <g data-cbn-reg="${r.id}" class="cursor-pointer">
                                <g fill="${col}" stroke="#334155" stroke-width="2.2">${r.shape}</g>
                                ${isDone ? '' : `<circle cx="${r.lx}" cy="${r.ly}" r="11" fill="#FFF" stroke="#475569" stroke-width="1.5"/><text x="${r.lx}" y="${r.ly + 4}" text-anchor="middle" fill="#0F172A" font-family="Nunito,sans-serif" font-weight="900" font-size="12">${r.num}</text>`}
                            </g>
                        `;
                    }).join('');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <svg viewBox="0 0 300 168" class="w-full max-w-[320px] h-36 sm:h-40 rounded-2xl border-2 border-[#F59E0B] bg-white shadow-sm">${regSVG}</svg>
                            <div class="flex flex-wrap items-center justify-center gap-1.5">
                                ${palette.map(p => `
                                    <button type="button" data-cbn-pal="${p.num}"
                                        class="px-2.5 py-1 rounded-xl border-2 font-bold text-xs flex items-center gap-1.5 transition ${
                                            activeColorNum === p.num ? 'border-[#0F172A] scale-105 shadow-md bg-[#FFFBEB]' : 'border-[#CBD5E1] bg-white'
                                        }">
                                        <span style="background:${p.hex}" class="w-4 h-4 rounded-full border border-[#334155] inline-block"></span>
                                        <span class="font-num">${p.num}</span>
                                        <span class="hidden sm:inline text-[10px]">${p.name}</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-cbn-pal]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            activeColorNum = Number(btn.dataset.cbnPal);
                            SoundFX.playCountChime(activeColorNum + 2);
                            renderColor();
                        });
                    });
                    ctx.stageEl.querySelectorAll('[data-cbn-reg]').forEach(g => {
                        g.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const id = g.dataset.cbnReg;
                            const r = regions.find(x => x.id === id);
                            if (!r || painted.has(id)) return;
                            if (activeColorNum === r.num) {
                                painted.set(id, r.num);
                                SoundFX.playCountChime(painted.size + 3);
                                renderColor();
                                if (painted.size === regions.length) {
                                    ctx.onSolved({ forceSkipTrace: true, speech: 'Tuyệt đẹp! Bức tranh sa mạc xương rồng rực rỡ quá!', banner: '🎨🌟 Xuất sắc! Bé đã hoàn thành bức tranh sa mạc!' });
                                }
                            } else {
                                ctx.onMistake({ banner: `🎨 Vùng này ghi số ${r.num}, bé chọn bút màu số ${r.num} ở dưới trước nhé!`, speech: `Vùng này là số ${r.num}, bé chọn bút màu số ${r.num} nhé!`, wrongPickLabel: `tô sai màu ${activeColorNum}` });
                            }
                        });
                    });
                    if (ctx.singleAnswerMode) {
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="cGo" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Xong tranh — Tiếp!</button></div>`, (b) => {
                            b.querySelector('[data-act="cGo"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                        });
                    }
                }
                return { render: renderColor, revealSolvedState() { regions.forEach(r => painted.set(r.id, r.num)); renderColor(); } };
            }

            // Mê cung số (Lesson 13: 1..11, Lesson 26/34: 12..19, hoặc Unit 2 Lesson 44 Sheep Searches: 21..30 / 31..40)
            const isSheepMaze = isU2;
            const isTeenMaze = !isSheepMaze && (seed % 4 === 3);
            const sheepStart = seed % 2 === 0 ? 21 : 31;
            const mazePath = isSheepMaze
                ? Array.from({ length: 10 }, (_, k) => sheepStart + k)
                : (isTeenMaze ? [12, 13, 14, 15, 16, 17, 18, 19] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
            // Đường đi ngoằn ngoèo liền kề trên lưới 4 cột x 4 hàng (16 ô)
            const pathCoords = isSheepMaze
                ? [0, 1, 2, 6, 5, 9, 10, 11, 15, 14]
                : (isTeenMaze ? [0, 1, 5, 6, 10, 9, 13, 14] : [0, 1, 2, 6, 5, 4, 8, 9, 10, 14, 15]);
            const gridVals = new Array(16).fill(0);
            pathCoords.forEach((cellIdx, stepIdx) => { gridVals[cellIdx] = mazePath[stepIdx]; });
            for (let i = 0; i < 16; i++) {
                if (!gridVals[i]) {
                    const decoyBase = isSheepMaze ? sheepStart : (isTeenMaze ? 12 : 1);
                    gridVals[i] = decoyBase + ((i * 3 + seed) % mazePath.length);
                }
            }
            let currentStep = ctx.singleAnswerMode ? mazePath.length - 1 : 0; // Đã đứng ở ô đầu tiên!

            function renderMaze() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                const nextExpected = mazePath[currentStep + 1];
                const curCellIdx = pathCoords[currentStep];
                ctx.setQuestionSpeech(`Đi xuyên mê cung theo đúng thứ tự từ ${mazePath[0]} đến ${mazePath[mazePath.length - 1]}! Chạm vào ô liền kề có số ${nextExpected || mazePath[mazePath.length - 1]} nhé!`);
                ctx.setFeedback(
                    nextExpected
                        ? `🧭 Mê cung ${mazePath[0]}→${mazePath[mazePath.length - 1]}: Chạm ô liền kề mang số ${nextExpected}!`
                        : `${isSheepMaze ? '🐑 Tìm thấy chú cừu lạc' : '💎 Về tới kho báu'} số ${mazePath[mazePath.length - 1]} rồi!`,
                    'normal'
                );
                const visitedSet = new Set(pathCoords.slice(0, currentStep + 1));

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[340px] flex flex-col items-center gap-1.5 px-1">
                        <div class="text-[11px] font-bold text-[#6B21A8] bg-[#FAF5FF] border border-[#D8B4FE] px-3 py-0.5 rounded-full">
                            ${isSheepMaze ? `🐑 Tìm cừu lạc ${mazePath[0]} ➔ ${mazePath[mazePath.length - 1]} (Lesson 44)` : `🧭 Mê cung số ${mazePath[0]} ➔ ${mazePath[mazePath.length - 1]} (${isTeenMaze ? 'Lesson 26' : 'Lesson 13'})`}
                        </div>
                        <div class="w-full grid grid-cols-4 gap-1.5 bg-[#ECFDF5] border-2 border-[#34D399] p-2 rounded-2xl shadow-inner">
                            ${gridVals.map((val, idx) => {
                                const isVisited = visitedSet.has(idx);
                                const isCur = idx === curCellIdx;
                                const isGoal = idx === pathCoords[pathCoords.length - 1];
                                return `
                                    <button type="button" data-mcell="${idx}"
                                        class="h-10 sm:h-11 rounded-xl border-2 font-num text-base sm:text-lg flex items-center justify-center gap-0.5 transition active:scale-95 ${
                                            isCur ? 'bg-[#FDE047] border-[#CA8A04] text-[#713F12] scale-105 shadow-md'
                                                : (isVisited ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]'
                                                    : (isGoal ? 'bg-[#FFF0F5] border-[#EC4899] text-[#BE185D]' : 'bg-white border-[#CBD5E1] text-[#334155] hover:border-[#8B5CF6]'))
                                        }">
                                        <span>${isCur ? '🚩' : (isGoal ? '💎' : '')}${val}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-mcell]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract() || !nextExpected) return;
                        const idx = Number(btn.dataset.mcell);
                        const r1 = Math.floor(curCellIdx / 4), c1 = curCellIdx % 4;
                        const r2 = Math.floor(idx / 4), c2 = idx % 4;
                        const isAdjacent = Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
                        if (isAdjacent && idx === pathCoords[currentStep + 1]) {
                            currentStep++;
                            SoundFX.playCountChime(Math.min(10, currentStep + 1));
                            renderMaze();
                            if (currentStep >= mazePath.length - 1) {
                                ctx.onSolved({ forceSkipTrace: true, speech: `Hoan hô! Bé đã giải xong mê cung số đến ${mazePath[mazePath.length - 1]}!`, banner: `🧭💎 Xuất sắc! Vượt mê cung ${mazePath[0]}→${mazePath[mazePath.length - 1]} thành công!` });
                            }
                        } else {
                            ctx.onMistake({
                                banner: `🧭 Hãy chạm vào ô NGAY BÊN CẠNH (trên/dưới/trái/phải) ô cờ vàng có số ${nextExpected} nhé!`,
                                speech: `Tìm ô ngay bên cạnh mang số ${nextExpected} nhé!`,
                                wrongPickLabel: `ô ${gridVals[idx]}`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
                if (ctx.singleAnswerMode) {
                    ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="mGo" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Xong mê cung — Tiếp!</button></div>`, (b) => {
                        b.querySelector('[data-act="mGo"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                    });
                }
            }
            return { render: renderMaze, revealSolvedState() { currentStep = mazePath.length - 1; renderMaze(); } };
        }
    });

    /* =====================================================================
     * 16. ORAL COUNT 1–80 — THẺ KIỂM TRA ĐẾM MIỆNG CÙNG BỐ MẸ (LESSON 39, tr.76)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'oral_count_80',
        unit: 1,
        stages: [6],
        icon: '🗣️',
        shortTag: '🗣️ Đếm 1–80 (Bố/Mẹ)',
        title: 'Đếm miệng 1–80 cùng Bố/Mẹ',
        subtitle: 'Bảng 1–80 tương tác cho Cổng Kiểm Tra Unit 1',
        desc: '🗣️ Thẻ Đếm miệng 1–80 (Lesson 39, tr.76): Bé chỉ từng số trên bảng 1–80 đọc to cùng bố/mẹ, sau đó bố/mẹ đánh giá kết quả!',
        tracePolicy: 'skip',
        duelReady: false,
        hiddenFromFreePick: true,
        aiComplexity: 1,
        createInstance(ctx) {
            let maxReached = 0;

            function render() {
                ctx.hideKeypad();
                ctx.setQuestionSpeech('Phần kiểm tra cùng bố mẹ: Bé hãy chỉ tay và đếm to từ một đến tám mươi nhé!');
                ctx.setFeedback('👨‍👩‍👧 Bố/mẹ cùng bé chạm đọc to bảng số 1–80 rồi chọn đánh giá ở dưới nhé!', 'normal');

                let gridHTML = '';
                for (let n = 1; n <= 80; n++) {
                    const isTen = n % 10 === 0;
                    const done = n <= maxReached;
                    gridHTML += `
                        <button type="button" data-o80="${n}"
                            class="h-6 sm:h-7 rounded text-[10px] sm:text-xs font-num border transition ${
                                done ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]'
                                    : (isTen ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#B45309] font-bold' : 'bg-white border-[#E2E8F0] text-[#334155]')
                            }">${n}</button>
                    `;
                }

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[460px] flex flex-col items-center gap-1.5 px-1">
                        <div class="text-[11px] font-bold text-[#6B21A8] bg-[#FAF5FF] border border-[#D8B4FE] px-3 py-0.5 rounded-full">
                            🏆 Hạng mục 5 (Lesson 39 tr.76): Đếm miệng 1 → 80 (${maxReached}/80)
                        </div>
                        <div class="w-full grid grid-cols-10 gap-0.5 bg-[#F8FAFC] border-2 border-[#CBD5E1] rounded-xl p-1.5 max-h-[168px] overflow-y-auto">
                            ${gridHTML}
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-o80]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const n = Number(btn.dataset.o80);
                        maxReached = n;
                        SoundFX.playCountChime(((n - 1) % 10) + 1);
                        render();
                    });
                });

                ctx.setActionBar(`
                    <div class="flex items-center justify-center gap-2 flex-wrap">
                        <button type="button" data-act="oralNeed" class="px-3.5 py-2 rounded-2xl bg-[#FFF7ED] border-2 border-[#FB923C] text-[#C2410C] font-bold text-xs sm:text-sm">
                            🟠 Cần ôn thêm (ghi sổ Ôn cam)
                        </button>
                        <button type="button" data-act="oralPass" class="btn-candy-green px-4 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                            ✅ Bé đếm tốt 1–80!
                        </button>
                    </div>
                `, (bar) => {
                    const needBtn = bar.querySelector('[data-act="oralNeed"]');
                    const passBtn = bar.querySelector('[data-act="oralPass"]');
                    if (needBtn) needBtn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        if (typeof state !== 'undefined' && Array.isArray(state.assessmentWeakSet) && !state.assessmentWeakSet.includes('u1_oral_80')) {
                            state.assessmentWeakSet.push('u1_oral_80');
                        }
                        ctx.onSolved({
                            forceSkipTrace: true,
                            speech: 'Đã ghi nhận mục đếm một đến tám mươi vào vòng ôn bổ sung rồi!',
                            banner: '🟠 Đã đánh dấu cần ôn thêm mục Đếm 1–80! Mình qua câu tiếp nhé!',
                            delayMs: 1200
                        });
                    });
                    if (passBtn) passBtn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        ctx.onSolved({
                            forceSkipTrace: true,
                            speech: 'Hoan hô! Bé đếm từ một đến tám mươi siêu giỏi luôn!',
                            banner: '🗣️🌟 Tuyệt vời! Đạt chuẩn Đếm miệng 1–80!',
                            delayMs: 1200
                        });
                    });
                });
            }

            return { render };
        }
    });
})();
