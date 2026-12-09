/* =========================================================================
 * CÁC DẠNG BÀI TẬP UNIT 3 — CHẶNG 12, CHẶNG 13 & ĐÁNH GIÁ CUỐI KHÓA (L103–120)
 * Gồm 7 mode mới:
 *  1. making_10           (L103, L110, L111)
 *  2. comparing_volume    (L105, L108, L119)
 *  3. shapes_2d_3d        (L106, L107, L108, L119)
 *  4. seasons_year        (L110)
 *  5. subtraction_stories (L112)
 *  6. symmetry_mirror     (L114)
 *  7. u3_assess_oral      (L119 Book p.248)
 * ========================================================================= */
(function () {
    if (typeof ExerciseRegistry === 'undefined') return;

    /* =====================================================================
     * 1. MAKING 10 — CÁC CÁCH TẠO THÀNH 10 (L103, L110, L111)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'making_10',
        unit: 3,
        stages: [12],
        icon: '🔟',
        shortTag: '🔟 Tạo thành 10',
        title: 'Các cách Tạo thành 10 (Making 10)',
        subtitle: 'Ngôi nhà 10 cửa sổ, 10 ngón tay & Đàn cú mèo (L103, L111)',
        desc: '🔟 Tạo thành 10 (Lessons 103, 110, 111): Bật/tắt đèn ngôi nhà 10 cửa sổ, tìm số bù bằng 10 ngón tay và chia 10 chú cú mèo theo nhiều cách khác nhau!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const subMode = ctx.compact
                ? 'house_windows_10'
                : ['house_windows_10', 'fingers_dice_make_10', 'owls_make_10'][seed % 3];

            if (subMode === 'owls_make_10') {
                // Lesson 103 tr.206–207: Chia 10 chú cú lên 2 cành cây theo 3 cách KHÁC NHAU!
                const needWays = 3;
                const found = ctx.singleAnswerMode ? ['1+9', '2+8', '5+5'] : [];
                let leftOwls = 5;
                let solved = false;
                ctx.setAnswerNum(10);

                function renderOwls10() {
                    ctx.hideKeypad();
                    const rightOwls = 10 - leftOwls;
                    ctx.setQuestionSpeech(`Đàn cú có đúng 10 chú! Bé hãy trượt chuyển cú qua lại hai cành cây để ghi đủ ${needWays} cách tạo thành 10 khác nhau nhé!`);
                    ctx.setFeedback(`🦉 Đàn cú tạo thành 10 (L103): Tìm ${needWays} cách khác nhau (${found.length}/${needWays})!`, found.length > 0 ? 'encourage' : 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="flex items-center gap-1.5 flex-wrap justify-center">
                                <span class="text-xs font-bold text-[#6B21A8] bg-[#FAF5FF] border border-[#D8B4FE] px-2.5 py-0.5 rounded-full">🦉 Đã tìm: ${found.length}/${needWays}</span>
                                ${found.map(f => `<span class="text-[11px] font-num bg-[#DCFCE7] border border-[#22C55E] text-[#15803D] px-2 py-0.5 rounded-lg">✓ ${f}=10</span>`).join('')}
                            </div>
                            <div class="w-full grid grid-cols-2 gap-2.5">
                                <div class="bg-[#EFF6FF] border-2 border-[#60A5FA] rounded-2xl p-2 text-center min-h-[70px]">
                                    <div class="font-num text-sm text-[#1D4ED8]">Cành Trái: ${leftOwls}</div>
                                    <div class="text-base leading-tight mt-0.5">${'🦉'.repeat(leftOwls) || '<span class="text-xs text-[#94A3B8]">0</span>'}</div>
                                </div>
                                <div class="bg-[#FFFBEB] border-2 border-[#F59E0B] rounded-2xl p-2 text-center min-h-[70px]">
                                    <div class="font-num text-sm text-[#B45309]">Cành Phải: ${rightOwls}</div>
                                    <div class="text-base leading-tight mt-0.5">${'🦉'.repeat(rightOwls) || '<span class="text-xs text-[#94A3B8]">0</span>'}</div>
                                </div>
                            </div>
                            <div class="font-num text-xl text-[#1E293B]">${leftOwls} + ${rightOwls} = 10</div>
                        </div>
                    `;
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2 flex-wrap">
                            ${ctx.singleAnswerMode ? '' : `
                                <button type="button" data-act="owL" class="px-3 py-1.5 rounded-2xl bg-[#DBEAFE] border-2 border-[#3B82F6] text-[#1D4ED8] font-bold text-xs">⬅️ Bay sang Trái</button>
                                <button type="button" data-act="owR" class="px-3 py-1.5 rounded-2xl bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#B45309] font-bold text-xs">Bay sang Phải ➡️</button>
                            `}
                            <button type="button" data-act="owSave" class="btn-candy-green px-4 py-1.5 rounded-2xl text-white font-bold text-xs">✅ Ghi (${leftOwls}+${rightOwls}=10)</button>
                        </div>
                    `, (bar) => {
                        const l = bar.querySelector('[data-act="owL"]');
                        const r = bar.querySelector('[data-act="owR"]');
                        if (l) l.addEventListener('click', () => { if (!ctx.canInteract() || leftOwls >= 9) return; leftOwls++; SoundFX.playCountChime(leftOwls); renderOwls10(); });
                        if (r) r.addEventListener('click', () => { if (!ctx.canInteract() || leftOwls <= 1) return; leftOwls--; SoundFX.playCountChime(10 - leftOwls); renderOwls10(); });
                        bar.querySelector('[data-act="owSave"]').addEventListener('click', () => {
                            if (!ctx.canInteract() || solved) return;
                            const key = `${leftOwls}+${rightOwls}`;
                            if (ctx.singleAnswerMode) {
                                solved = true;
                                ctx.onSolved({ answerNum: 10, forceSkipTrace: true });
                                return;
                            }
                            if (found.includes(key)) {
                                ctx.onMistake({ banner: `🦉 Cách ${key} = 10 đã ghi rồi! Bấm mũi tên bay sang trái/phải tạo cách MỚI nhé!` });
                                return;
                            }
                            found.push(key);
                            SoundFX.playCountChime(found.length + 5);
                            if (found.length >= needWays) {
                                solved = true;
                                renderOwls10();
                                ctx.onSolved({
                                    answerNum: 10,
                                    forceSkipTrace: true,
                                    speech: `Xuất sắc! Bé đã tìm đủ ${needWays} cách cộng tạo thành 10 rồi!`,
                                    banner: `🦉🔟🌟 Hoàn hảo! Đã tìm đủ ${needWays} cách tạo thành 10!`
                                });
                            } else {
                                renderOwls10();
                            }
                        });
                    });
                }
                return { render: renderOwls10, revealSolvedState() { solved = true; renderOwls10(); } };
            }

            const lit = 1 + (Math.abs(seed * 3) % 9); // 1..9
            const need = 10 - lit;
            ctx.setAnswerNum(need);
            let solved = false;

            if (subMode === 'fingers_dice_make_10') {
                // Lesson 111 tr.227: Bàn tay 10 ngón — đã giơ `lit` ngón, cần giơ thêm mấy ngón để đủ 10?
                const leftHand = Math.min(5, lit);
                const rightHand = Math.max(0, lit - 5);
                function renderF10() {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Hai bàn tay đang giơ ${lit} ngón! Cần giơ thêm mấy ngón đang gập nữa để đủ 10 ngón?`);
                    ctx.setFeedback(`🙌 10 Ngón tay tạo 10 (L111): ${lit} + [ ? ] = 10`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] flex flex-col items-center gap-2 px-1">
                            <div class="flex items-center justify-center gap-3 bg-[#FFFBEB] border-2 border-[#FCD34D] rounded-2xl p-2 px-4 shadow-inner">
                                ${Unit1Art.buildHandSVG(solved ? 5 : leftHand)}
                                ${Unit1Art.buildHandSVG(solved ? 5 : rightHand)}
                            </div>
                            <div class="font-num text-3xl text-[#1E293B]">
                                <span class="text-[#2563EB]">${lit}</span> + <span class="px-2.5 rounded-xl border-2 ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-dashed border-[#EAB308] text-[#B45309]'}">${solved ? need : '?'}</span> = <span class="text-[#7E22CE]">10</span>
                            </div>
                        </div>
                    `;
                    const choices = ctx.singleAnswerMode ? [need] : ExerciseRegistry.buildSmartChoices(need, [1, 2, 3, 4, 5, 6, 7, 8, 9], 5, 1, 9);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === need) {
                            solved = true;
                            btn.classList.add('correct-pick');
                            renderF10();
                            ctx.onSolved({ answerNum: need, speech: `Chính xác! ${lit} cộng ${need} bằng 10!`, banner: `🙌🔟🌟 Tuyệt vời! ${lit} + ${need} = 10!` });
                        } else {
                            ctx.onMistake({ banner: `🙌 Đếm số ngón tay đang gập xuống xem cần thêm mấy ngón để đủ 10 nhé!`, wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderF10, revealSolvedState() { solved = true; renderF10(); } };
            }

            // 12.1A — Ngôi nhà ban đêm 10 cửa sổ bật/tắt đèn (L103, L111 & Duel)
            function renderHouse10() {
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Ngôi nhà ban đêm có đúng 10 ô cửa sổ! Đang có ${lit} ô cửa sổ bật đèn vàng sáng. Hỏi có mấy ô cửa sổ đang tắt đèn để ${lit} cộng mấy bằng 10?`);
                ctx.setFeedback(`🏠 Ngôi nhà 10 cửa sổ (L103/L111): ${lit} đèn sáng 🟨 + [ ? ] đèn tắt ⬛ = 10`, 'normal');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[400px] flex items-center justify-center gap-4 px-1">
                        <div class="bg-[#1E1B4B] border-[3px] border-[#6366F1] rounded-2xl p-2.5 shadow-md flex flex-col items-center">
                            <div class="w-0 h-0 border-l-[64px] border-l-transparent border-r-[64px] border-r-transparent border-b-[22px] border-b-[#4338CA] -mt-1 mb-1.5"></div>
                            <div class="grid grid-cols-5 gap-1.5">
                                ${Array.from({ length: 10 }, (_, i) => {
                                    const isLit = i < lit;
                                    return `<div class="w-7 h-7 sm:w-8 sm:h-8 rounded-md border-2 flex items-center justify-center text-xs font-bold ${
                                        isLit ? 'bg-[#FEF08A] border-[#EAB308] text-[#854D0E] shadow' : (solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#0F172A] border-[#475569] text-[#64748B]')
                                    }">${isLit ? '💡' : (solved ? i - lit + 1 : '🌙')}</div>`;
                                }).join('')}
                            </div>
                        </div>
                        <div class="font-num text-2xl sm:text-3xl text-[#1E293B] flex flex-col items-center">
                            <span><strong class="text-[#CA8A04]">${lit}</strong> + <span class="${solved ? 'text-[#15803D]' : 'text-[#6366F1]'}">${solved ? need : '?'}</span></span>
                            <span class="text-xl text-[#64748B]">= 10</span>
                        </div>
                    </div>
                `;
                const choices = ctx.singleAnswerMode ? [need] : ExerciseRegistry.buildSmartChoices(need, [1, 2, 3, 4, 5, 6, 7, 8, 9], 5, 1, 9);
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === need) {
                        solved = true;
                        btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                        renderHouse10();
                        ctx.onSolved({ answerNum: need, speech: `Đúng rồi! ${lit} cửa sáng cộng ${need} cửa tối bằng 10!`, banner: `🏠🔟🌟 Chuẩn xác! ${lit} + ${need} = 10!` });
                    } else {
                        ctx.onMistake({ banner: `🏠 Đếm số ô cửa sổ màu tối 🌙 chưa bật đèn xem có mấy ô nhé!`, wrongBtnEl: btn });
                    }
                });
            }
            return { render: renderHouse10, revealSolvedState() { solved = true; renderHouse10(); } };
        }
    });

    /* =====================================================================
     * 2. COMPARING VOLUME — THỂ TÍCH CHẤT LỎNG (L105, L108, L119)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'comparing_volume',
        unit: 3,
        stages: [12],
        icon: '🫗',
        shortTag: '🫗 Thể tích chất lỏng',
        title: 'So sánh Thể tích Chất lỏng',
        subtitle: 'Chứa nhiều/ít nhất, xếp hạng 1st–3rd & bình =/≠ (L105)',
        desc: '🫗 Thể tích chất lỏng (Lessons 105, 108, 119): Chọn vật chứa được nhiều/ít nước nhất, xếp hạng dung tích 1st→2nd→3rd và so sánh 2 bình nước (= / ≠)!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 1,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const hint = ctx.task.subModeHint || null;
            const subMode = hint || (ctx.compact
                ? (seed % 2 === 0 ? 'volume_eq_neq' : 'volume_most_least')
                : ['volume_most_least', 'volume_rank_3', 'volume_eq_neq'][seed % 3]);

            if (subMode === 'volume_eq_neq') {
                // Lesson 105 tr.213 & L108 tr.222 & L119 Assessment: 2 bình nước đặt dấu = hay ≠
                const isEq = seed % 2 === 0;
                const lvlA = [45, 70, 30, 85][Math.abs(seed) % 4];
                const lvlB = isEq ? lvlA : (lvlA > 55 ? 25 : 85);
                let solved = false;

                function renderVolEq() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech('Nhìn lượng nước trong hai chiếc bình giống hệt nhau! Hai bình có lượng nước BẰNG NHAU (=) hay KHÔNG BẰNG NHAU (≠)?');
                    ctx.setFeedback('🫗 So sánh lượng nước (L105/L119): Chọn dấu = hay ≠!', 'normal');
                    const makeJar = (lv) => `
                        <div class="w-16 h-24 rounded-b-2xl rounded-t-md border-[3px] border-[#0284C7] bg-white relative overflow-hidden shadow-inner">
                            <div style="height:${lv}%" class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0284C7] to-[#7DD3FC]"></div>
                            <div class="absolute inset-x-2 top-1/2 border-t border-dashed border-[#94A3B8]/50"></div>
                        </div>
                    `;
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[400px] flex flex-col items-center gap-3 px-1">
                            <div class="flex items-center justify-center gap-4">
                                ${makeJar(lvlA)}
                                <div class="w-12 h-12 rounded-2xl border-[3px] border-dashed ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-[#EAB308] text-[#B45309]'} font-num text-3xl flex items-center justify-center">
                                    ${solved ? (isEq ? '=' : '≠') : '?'}
                                </div>
                                ${makeJar(lvlB)}
                            </div>
                            <div class="grid grid-cols-2 gap-3 w-full max-w-[290px]">
                                <button type="button" data-veq="eq" class="py-2 rounded-2xl border-[3px] font-bold transition active:scale-95 ${
                                    (solved || ctx.singleAnswerMode) && isEq ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-white border-[#4ADE80] text-[#15803D]'
                                }"><span class="font-num text-2xl">=</span> Bằng nhau</button>
                                <button type="button" data-veq="neq" class="py-2 rounded-2xl border-[3px] font-bold transition active:scale-95 ${
                                    (solved || ctx.singleAnswerMode) && !isEq ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-white border-[#F87171] text-[#DC2626]'
                                }"><span class="font-num text-2xl">≠</span> Không bằng</button>
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-veq]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if ((btn.dataset.veq === 'eq') === isEq) {
                                solved = true;
                                renderVolEq();
                                ctx.onSolved({ forceSkipTrace: true, speech: isEq ? 'Đúng rồi! Hai bình có lượng nước bằng nhau!' : 'Chính xác! Hai bình có lượng nước không bằng nhau!', banner: `🫗🌟 Chuẩn xác! Dấu ${isEq ? '=' : '≠'}!` });
                            } else {
                                ctx.onMistake({ banner: '🫗 Nhìn độ cao mực nước xanh ở 2 bình xem bằng nhau hay chênh nhau nhé!', wrongBtnEl: btn });
                            }
                        });
                    });
                }
                return { render: renderVolEq, revealSolvedState() { solved = true; renderVolEq(); } };
            }

            if (subMode === 'volume_rank_3') {
                // Lesson 105 tr.212 & L119 Assessment: Xếp hạng 3 vật chứa từ Nhiều nhất (1st) -> Ít nhất (3rd)
                const sets = [
                    [
                        { rank: 1, e: '🛁', name: 'Bồn tắm', sizeCls: 'text-5xl' },
                        { rank: 2, e: '🧴', name: 'Chai xà phòng', sizeCls: 'text-4xl' },
                        { rank: 3, e: '🧪', name: 'Lọ nước hoa nhỏ', sizeCls: 'text-2xl' }
                    ],
                    [
                        { rank: 1, e: '🪣', name: 'Xô nước lớn', sizeCls: 'text-5xl' },
                        { rank: 2, e: '🫗', name: 'Bình rót vừa', sizeCls: 'text-4xl' },
                        { rank: 3, e: '☕', name: 'Tách trà nhỏ', sizeCls: 'text-2xl' }
                    ]
                ];
                const items = ExerciseRegistry.seededShuffle(sets[Math.abs(seed) % sets.length], seed + 19);
                let pickedRanks = ctx.singleAnswerMode ? [1, 2, 3] : [];

                function renderRank3() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    const nextNeed = pickedRanks.length + 1;
                    const labels = ['NHIỀU nước nhất (Hạng 1)', 'VỪA (Hạng 2)', 'ÍT nước nhất (Hạng 3)'];
                    ctx.setQuestionSpeech('Xếp hạng 3 vật chứa theo lượng nước chứa được từ NHIỀU NHẤT đến ÍT NHẤT nhé!');
                    ctx.setFeedback(
                        nextNeed <= 3
                            ? `🫗 Xếp hạng dung tích (L105/L119): Chạm vật chứa ${labels[nextNeed - 1]}!`
                            : `🫗🌟 Đã xếp hạng 1st → 2nd → 3rd hoàn hảo!`,
                        'normal'
                    );
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] grid grid-cols-3 gap-2.5 px-1">
                            ${items.map(it => {
                                const rIdx = pickedRanks.indexOf(it.rank);
                                const done = rIdx !== -1;
                                const badge = ['🥇 1st', '🥈 2nd', '🥉 3rd'][rIdx];
                                return `
                                    <button type="button" data-vrk="${it.rank}"
                                        class="p-2.5 rounded-2xl border-[3px] flex flex-col items-center justify-between min-h-[112px] transition active:scale-95 ${
                                            done ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#7DD3FC] hover:border-[#0284C7]'
                                        }">
                                        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${done ? 'bg-[#22C55E] text-white' : 'bg-[#F1F5F9] text-[#64748B]'}">${done ? badge : 'Chưa xếp'}</span>
                                        <span class="${it.sizeCls} my-1">${it.e}</span>
                                        <span class="text-[11px] font-bold text-[#334155]">${it.name}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-vrk]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || pickedRanks.length >= 3) return;
                            const rk = Number(btn.dataset.vrk);
                            if (pickedRanks.includes(rk)) return;
                            if (rk === pickedRanks.length + 1) {
                                pickedRanks.push(rk);
                                SoundFX.playCountChime(pickedRanks.length + 4);
                                renderRank3();
                                if (pickedRanks.length === 3) {
                                    ctx.onSolved({ forceSkipTrace: true, speech: 'Tuyệt vời! Bé đã xếp hạng thể tích từ lớn nhất tới nhỏ nhất quá chuẩn!', banner: '🫗🥇🥈🥉 Xuất sắc! Xếp hạng dung tích chuẩn xác!' });
                                }
                            } else {
                                ctx.onMistake({ banner: `🫗 Tìm vật chứa ${labels[pickedRanks.length]} trước nhé!`, wrongBtnEl: btn });
                            }
                        });
                    });
                    if (ctx.singleAnswerMode) {
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="vrOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Tiếp tục!</button></div>`, (b) => {
                            b.querySelector('[data-act="vrOk"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                        });
                    }
                }
                return { render: renderRank3, revealSolvedState() { pickedRanks = [1, 2, 3]; renderRank3(); } };
            }

            // 12.2A — Chọn vật chứa NHIỀU NHẤT hoặc ÍT NHẤT (L105 & Duel)
            const askMost = seed % 2 === 0;
            const containers = ExerciseRegistry.seededShuffle([
                { id: 'jug', e: '🪣', name: 'Thùng nước to', cap: 4, sz: 'text-4xl' },
                { id: 'pitcher', e: '🫗', name: 'Bình rót', cap: 3, sz: 'text-3xl' },
                { id: 'bottle', e: '🍼', name: 'Chai nước', cap: 2, sz: 'text-3xl' },
                { id: 'cup', e: '🥃', name: 'Ly nhỏ xíu', cap: 1, sz: 'text-2xl' }
            ], seed + 7);
            const expectedId = askMost ? 'jug' : 'cup';
            let solved = false;

            function renderMostLeast() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Trong 4 vật chứa này, vật nào đựng được ${askMost ? 'NHIỀU NƯỚC NHẤT' : 'ÍT NƯỚC NHẤT'}?`);
                ctx.setFeedback(`🫗 Thể tích (L105): Chạm vào vật chứa ${askMost ? 'NHIỀU NƯỚC NHẤT ⬆️' : 'ÍT NƯỚC NHẤT ⬇️'}!`, 'normal');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[430px] grid grid-cols-2 sm:grid-cols-4 gap-2 px-1">
                        ${containers.map(c => {
                            const hi = (solved || ctx.singleAnswerMode) && c.id === expectedId;
                            return `
                                <button type="button" data-vml="${c.id}"
                                    class="p-2.5 rounded-2xl border-[3px] flex flex-col items-center justify-center gap-1 transition active:scale-95 ${
                                        hi ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#CBD5E1] hover:border-[#0284C7]'
                                    }">
                                    <span class="${c.sz}">${c.e}</span>
                                    <span class="text-[11px] font-bold text-[#334155]">${c.name}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-vml]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        if (btn.dataset.vml === expectedId) {
                            solved = true;
                            renderMostLeast();
                            ctx.onSolved({ forceSkipTrace: true, speech: `Chính xác!`, banner: `🫗🌟 Tuyệt vời!` });
                        } else {
                            ctx.onMistake({ banner: `🫗 Tìm vật có kích thước ${askMost ? 'TO NHẤT' : 'NHỎ XÍU NHẤT'} để chứa ${askMost ? 'nhiều' : 'ít'} nước nhất nhé!`, wrongBtnEl: btn });
                        }
                    });
                });
            }
            return { render: renderMostLeast, revealSolvedState() { solved = true; renderMostLeast(); } };
        }
    });

    /* =====================================================================
     * 3. 2D & 3D SHAPES + SPHERES — HÌNH PHẲNG 2D, KHỐI NỔI 3D & HÌNH CẦU (L106–108, L119)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'shapes_2d_3d',
        unit: 3,
        stages: [12],
        icon: '🧊',
        shortTag: '🧊 Hình 2D & 3D',
        title: 'Hình 2D Phẳng, Khối 3D & Hình Cầu',
        subtitle: 'Phân loại 2D vs 3D, Săn Hình cầu & Phép tính 2D/3D (L106–108)',
        desc: '🧊 Hình 2D & 3D (Lessons 106–108, 119): Phân biệt hình phẳng 2D và khối nổi 3D (lập phương, nón, trụ, cầu), săn Hình cầu thật tránh bẫy quả trứng & đĩa bay!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const hint = ctx.task.subModeHint || null;
            const subMode = hint || (ctx.compact
                ? 'sort_2d_3d'
                : ['sort_2d_3d', 'sphere_search', 'shapes_2d3d_op'][seed % 3]);

            if (subMode === 'sphere_search') {
                // Lesson 107 tr.218: Săn Hình cầu chuẩn (loại trừ quả trứng bầu dục & đĩa bay dẹt!)
                const pool = ExerciseRegistry.seededShuffle([
                    { id: 'ball', e: '🏐', name: 'Bóng bãi biển', isSphere: true },
                    { id: 'orange', e: '🍊', name: 'Quả cam tròn', isSphere: true },
                    { id: 'globe', e: '🌍', name: 'Quả địa cầu', isSphere: true },
                    { id: 'egg', e: '🥚', name: 'Quả trứng', isSphere: false, reason: 'Quả trứng hơi dài bầu dục nên lăn bị đảo, không phải hình cầu tròn đều nhé!' },
                    { id: 'frisbee', e: '🥏', name: 'Đĩa bay', isSphere: false, reason: 'Đĩa bay bị dẹt phẳng rồi, không phải hình cầu nhé!' },
                    { id: 'box', e: '🎁', name: 'Hộp quà', isSphere: false, reason: 'Hộp quà có cạnh vuông (hình lập phương), không lăn tròn đều được!' }
                ], seed + 17);
                const sphereIds = pool.filter(x => x.isSphere).map(x => x.id);
                const picked = new Set(ctx.singleAnswerMode ? sphereIds : []);
                let solved = false;

                function renderSpheres() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech('Hình cầu không phẳng, tròn đều hoàn hảo và lăn được mọi phía! Hãy chạm chọn đủ 3 đồ vật là HÌNH CẦU thật nhé!');
                    ctx.setFeedback(`🌍 Săn Hình Cầu (L107): Chọn đúng 3 vật là HÌNH CẦU thật (${picked.size}/3)!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] grid grid-cols-3 gap-2 px-1">
                            ${pool.map(it => {
                                const on = picked.has(it.id);
                                return `
                                    <button type="button" data-sph="${it.id}"
                                        class="p-2 rounded-2xl border-[3px] flex flex-col items-center gap-0.5 transition active:scale-95 ${
                                            on ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#CBD5E1] hover:border-[#EC4899]'
                                        }">
                                        <span class="text-3xl">${it.e}</span>
                                        <span class="text-[10px] font-bold text-[#334155]">${it.name}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-sph]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || solved) return;
                            const it = pool.find(x => x.id === btn.dataset.sph);
                            if (!it || picked.has(it.id)) return;
                            if (it.isSphere) {
                                picked.add(it.id);
                                SoundFX.playCountChime(picked.size + 4);
                                renderSpheres();
                                if (picked.size === sphereIds.length) {
                                    solved = true;
                                    ctx.onSolved({ forceSkipTrace: true, speech: 'Xuất sắc! Bóng bãi biển, quả cam và quả địa cầu đều là hình cầu tròn đều!', banner: '🌍🏐🍊🌟 Chuẩn xác! Tìm đủ 3 Hình cầu!' });
                                }
                            } else {
                                ctx.onMistake({ banner: `🌍 ${it.reason}`, speech: it.reason, wrongBtnEl: btn });
                            }
                        });
                    });
                    if (ctx.singleAnswerMode) {
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="spOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Tiếp tục!</button></div>`, (b) => {
                            b.querySelector('[data-act="spOk"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                        });
                    }
                }
                return { render: renderSpheres, revealSolvedState() { sphereIds.forEach(id => picked.add(id)); solved = true; renderSpheres(); } };
            }

            if (subMode === 'shapes_2d3d_op') {
                // Lesson 108 tr.222: Quy tắc cực hay: Hình 3D -> đặt dấu +, Hình 2D -> đặt dấu - rồi tính!
                const is3D = seed % 2 === 0;
                const a = is3D ? (2 + (Math.abs(seed) % 3)) : (4 + (Math.abs(seed) % 3));
                const b = 1 + (Math.abs(seed * 3) % 3);
                const ans = is3D ? (a + b) : (a - b);
                ctx.setAnswerNum(ans);
                let step = ctx.singleAnswerMode ? 2 : 1; // 1=pick +/-, 2=pick answer
                let solved = false;
                const shapeHTML = is3D
                    ? MathKWidgets.build3DShapeSVG(['cube', 'cone', 'cylinder'][Math.abs(seed) % 3], { size: 34 })
                    : MathKWidgets.buildColoredShapeSVG(['square', 'triangle', 'circle'][Math.abs(seed) % 3], '#38BDF8', { size: 32 });

                function renderOp() {
                    ctx.setActionBar('');
                    if (step === 1) {
                        ctx.hideKeypad();
                        ctx.setQuestionSpeech('Quy tắc phép thuật: Nhìn hình là 3D nổi thì đặt dấu CỘNG, còn hình 2D phẳng thì đặt dấu TRỪ nhé!');
                        ctx.setFeedback(`🧊 Bước 1 (L108): Hình 3D ➔ dấu (+) • Hình 2D phẳng ➔ dấu (−)! Chọn dấu đúng!`, 'normal');
                    } else {
                        ctx.setQuestionSpeech(`Chuẩn rồi! Giờ tính ${a} ${is3D ? 'cộng' : 'trừ'} ${b} bằng mấy nhé!`);
                        ctx.setFeedback(`✨ Bước 2: Tính ${a} ${is3D ? '+' : '−'} ${b} = ?`, 'normal');
                    }
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] flex flex-col items-center gap-2.5 px-1">
                            <div class="text-[11px] font-bold px-3 py-0.5 rounded-full bg-[#FAF5FF] border border-[#D8B4FE] text-[#6B21A8]">
                                💡 Luật: 🧊 3D = Cộng (+) &nbsp;|&nbsp; 📄 2D = Trừ (−)
                            </div>
                            <div class="w-full flex items-center justify-center gap-2 bg-white border-2 border-[#CBD5E1] rounded-2xl p-2 shadow-sm">
                                <div class="flex flex-wrap justify-center gap-0.5">${Array.from({ length: a }, () => shapeHTML).join('')}</div>
                                <span class="w-10 h-10 rounded-xl border-2 flex items-center justify-center font-num text-2xl shrink-0 ${
                                    step === 2 ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-dashed border-[#EAB308] text-[#B45309]'
                                }">${step === 2 ? (is3D ? '+' : '−') : '?'}</span>
                                <div class="flex flex-wrap justify-center gap-0.5">${Array.from({ length: b }, () => shapeHTML).join('')}</div>
                            </div>
                            ${step === 1 ? `
                                <div class="grid grid-cols-2 gap-3 w-full max-w-[260px]">
                                    <button type="button" data-op23="+" class="py-2 rounded-2xl border-[3px] bg-[#ECFDF5] border-[#34D399] text-[#047857] font-bold text-lg active:scale-95">➕ (3D)</button>
                                    <button type="button" data-op23="-" class="py-2 rounded-2xl border-[3px] bg-[#FFF1F2] border-[#FB7185] text-[#BE123C] font-bold text-lg active:scale-95">➖ (2D)</button>
                                </div>
                            ` : `<div class="font-num text-2xl text-[#1E293B]">${a} ${is3D ? '+' : '−'} ${b} = <span class="${solved ? 'text-[#15803D]' : 'text-[#EA580C]'}">${solved ? ans : '?'}</span></div>`}
                        </div>
                    `;
                    if (step === 1) {
                        ctx.stageEl.querySelectorAll('[data-op23]').forEach(btn => {
                            btn.addEventListener('click', () => {
                                if (!ctx.canInteract()) return;
                                if ((btn.dataset.op23 === '+') === is3D) {
                                    step = 2;
                                    SoundFX.playCountChime(6);
                                    renderOp();
                                } else {
                                    ctx.onMistake({ banner: is3D ? '🧊 Đây là khối 3D nổi nên dùng dấu CỘNG (+) nhé!' : '📄 Đây là hình 2D phẳng nên dùng dấu TRỪ (−) nhé!', wrongBtnEl: btn });
                                }
                            });
                        });
                    } else {
                        const choices = ctx.singleAnswerMode ? [ans] : ExerciseRegistry.buildSmartChoices(ans, [0, 1, 2, 3, 4, 5, 6, 7], 5, 0, 10);
                        ctx.setKeypad(choices, (picked, btn) => {
                            if (picked === ans) {
                                solved = true;
                                btn.classList.add('correct-pick');
                                renderOp();
                                ctx.onSolved({ answerNum: ans, forceSkipTrace: true, speech: `Xuất sắc! ${a} ${is3D ? 'cộng' : 'trừ'} ${b} bằng ${ans}!`, banner: `🧊🌟 Chuẩn xác! ${a} ${is3D ? '+' : '−'} ${b} = ${ans}!` });
                            } else {
                                ctx.onMistake({ banner: `✨ Tính kỹ ${a} ${is3D ? '+' : '−'} ${b} nhé!`, wrongBtnEl: btn });
                            }
                        });
                    }
                }
                return { render: renderOp, revealSolvedState() { step = 2; solved = true; renderOp(); } };
            }

            // 12.3A — Phân loại 2D (Phẳng) vs 3D (Khối nổi) (L106, L119 Assessment & Duel)
            const CARDS = [
                { name: 'Hình vuông phẳng', dim: '2d', html: MathKWidgets.buildColoredShapeSVG('square', '#3B82F6', { size: 62 }) },
                { name: 'Hình tam giác phẳng', dim: '2d', html: MathKWidgets.buildColoredShapeSVG('triangle', '#22C55E', { size: 62 }) },
                { name: 'Hình tròn phẳng', dim: '2d', html: MathKWidgets.buildColoredShapeSVG('circle', '#EC4899', { size: 62 }) },
                { name: 'Khối Lập phương (Xúc xắc)', dim: '3d', html: MathKWidgets.build3DShapeSVG('cube', { size: 64 }) },
                { name: 'Khối Hình Nón (Kem ốc quế)', dim: '3d', html: MathKWidgets.build3DShapeSVG('cone', { size: 64 }) },
                { name: 'Khối Hình Trụ (Cốc/Pin)', dim: '3d', html: MathKWidgets.build3DShapeSVG('cylinder', { size: 64 }) },
                { name: 'Khối Hình Cầu (Quả bóng)', dim: '3d', html: MathKWidgets.build3DShapeSVG('sphere', { size: 64 }) }
            ];
            const card = CARDS[Math.abs(seed) % CARDS.length];
            let solved = false;

            function renderSort23() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Nhìn hình ${card.name}! Đây là hình 2D phẳng hay hình 3D khối nổi?`);
                ctx.setFeedback(`🧊 Phân loại 2D vs 3D (L106/L119): Đây là Hình 2D phẳng hay Khối 3D nổi?`, 'normal');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[400px] flex flex-col items-center gap-3 px-1">
                        <div class="p-3 px-6 rounded-2xl bg-white border-2 border-[#CBD5E1] shadow-sm flex flex-col items-center gap-1">
                            ${card.html}
                            <span class="text-xs font-bold text-[#334155]">${solved ? card.name : 'Hình phẳng hay khối nổi?'}</span>
                        </div>
                        <div class="grid grid-cols-2 gap-3 w-full max-w-[310px]">
                            <button type="button" data-dim="2d" class="py-2.5 rounded-2xl border-[3px] font-bold text-sm transition active:scale-95 ${
                                (solved || ctx.singleAnswerMode) && card.dim === '2d' ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-[#EFF6FF] border-[#60A5FA] text-[#1D4ED8]'
                            }">📄 Hình 2D (Phẳng)</button>
                            <button type="button" data-dim="3d" class="py-2.5 rounded-2xl border-[3px] font-bold text-sm transition active:scale-95 ${
                                (solved || ctx.singleAnswerMode) && card.dim === '3d' ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-[#FFF7ED] border-[#FB923C] text-[#C2410C]'
                            }">🧊 Hình 3D (Khối nổi)</button>
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-dim]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        if (btn.dataset.dim === card.dim) {
                            solved = true;
                            renderSort23();
                            ctx.onSolved({ forceSkipTrace: true, speech: `Chính xác! ${card.name} là hình ${card.dim === '3d' ? '3D khối nổi' : '2D phẳng'}!`, banner: `🧊🌟 Chuẩn xác! ${card.name}!` });
                        } else {
                            ctx.onMistake({ banner: card.dim === '3d' ? '🧊 Hình này nổi dày có nhiều mặt cầm nắm được ➔ là Hình 3D!' : '📄 Hình này dẹt phẳng lì như tờ giấy ➔ là Hình 2D!', wrongBtnEl: btn });
                        }
                    });
                });
            }
            return { render: renderSort23, revealSolvedState() { solved = true; renderSort23(); } };
        }
    });

    /* =====================================================================
     * 4. SEASONS OF THE YEAR — 4 MÙA TRONG NĂM (L110)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'seasons_year',
        unit: 3,
        stages: [12],
        icon: '🍂',
        shortTag: '🍂 4 Mùa Xuân-Hạ-Thu-Đông',
        title: '4 Mùa trong Năm (Moose Migration)',
        subtitle: 'Nhận diện Xuân–Hè–Thu–Đông & ghép hoạt động (L110)',
        desc: '🍂 4 Mùa (Lesson 110 — Hành trình di cư của Nai sừng tấm): Nhận diện 4 mùa Xuân, Hè, Thu, Đông qua cảnh thiên nhiên và ghép đồ vật theo đúng mùa!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 1,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const SEASONS = [
                { id: 'spring', name: 'Mùa Xuân', icon: '🌸🌱🦋', clueIcon: '🌷', clue: 'Hoa đào nở rộ, chồi non mọc xanh, bướm bay', bg: '#FDF2F8', border: '#F472B6', text: '#BE185D' },
                { id: 'summer', name: 'Mùa Hè', icon: '☀️🏖️🍦', clueIcon: '🕶️', clue: 'Nắng vàng rực rỡ, đi biển bơi lội và ăn kem mát', bg: '#FFFBEB', border: '#FBBF24', text: '#B45309' },
                { id: 'fall', name: 'Mùa Thu', icon: '🍁🍂🎃', clueIcon: '🍁', clue: 'Lá phong đổi màu vàng đỏ rụng đầy lối đi', bg: '#FFF7ED', border: '#FB923C', text: '#C2410C' },
                { id: 'winter', name: 'Mùa Đông', icon: '❄️⛄🧣', clueIcon: '🧤', clue: 'Tuyết trắng rơi lạnh buốt, mặc áo ấm và nặn người tuyết', bg: '#EFF6FF', border: '#60A5FA', text: '#1D4ED8' }
            ];
            const target = SEASONS[Math.abs(seed) % SEASONS.length];
            const isMatchClue = seed % 2 === 1;
            let solved = false;

            function renderSeasons() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                if (isMatchClue) {
                    ctx.setQuestionSpeech(`Nghe gợi ý nhé: ${target.clue}! Đó là mùa nào trong năm?`);
                    ctx.setFeedback(`🦌 Hành trình Nai sừng tấm (L110): "${target.clue}" là mùa nào?`, 'normal');
                } else {
                    ctx.setQuestionSpeech(`Bốn mùa Xuân, Hè, Thu, Đông! Bé hãy chạm vào bức tranh ${target.name} nhé!`);
                    ctx.setFeedback(`🦌 4 Mùa trong năm (L110): Chạm vào khung tranh ${target.name}!`, 'normal');
                }
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                        ${isMatchClue ? `<div class="px-3.5 py-1.5 rounded-2xl bg-[#FAF5FF] border-2 border-[#D8B4FE] text-[#6B21A8] text-xs sm:text-sm font-bold text-center">${target.clueIcon} ${target.clue}</div>` : ''}
                        <div class="w-full grid grid-cols-2 gap-2">
                            ${SEASONS.map(s => {
                                const hi = (solved || ctx.singleAnswerMode) && s.id === target.id;
                                return `
                                    <button type="button" data-sea="${s.id}"
                                        class="p-2.5 rounded-2xl border-[3px] flex flex-col items-center gap-1 transition active:scale-95 shadow-sm"
                                        style="background:${hi ? '#DCFCE7' : s.bg};border-color:${hi ? '#22C55E' : s.border};color:${hi ? '#15803D' : s.text}">
                                        <span class="text-2xl sm:text-3xl tracking-wider">${s.icon}</span>
                                        <span class="text-xs sm:text-sm font-bold">${isMatchClue ? s.name : (solved ? s.name : 'Chọn bức tranh này')}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-sea]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        if (btn.dataset.sea === target.id) {
                            solved = true;
                            renderSeasons();
                            ctx.onSolved({ forceSkipTrace: true, speech: `Chính xác! Đó là ${target.name}!`, banner: `🦌🌟 Tuyệt vời! Đúng là ${target.name}!` });
                        } else {
                            ctx.onMistake({ banner: `🦌 Nhìn màu lá cây, hoa, nắng hay tuyết để nhận ra ${target.name} nhé!`, wrongBtnEl: btn });
                        }
                    });
                });
            }
            return { render: renderSeasons, revealSolvedState() { solved = true; renderSeasons(); } };
        }
    });

    /* =====================================================================
     * 5. SUBTRACTION STORIES — TOÁN TRỪ CÓ LỜI VĂN (L112)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'subtraction_stories',
        unit: 3,
        stages: [13],
        icon: '🦕',
        shortTag: '🦕 Toán trừ lời văn',
        title: 'Toán trừ có Lời văn (Khủng long Will)',
        subtitle: 'Nghe truyện công trường khủng long & lập phép trừ (L112)',
        desc: '🦕 Toán trừ có lời văn (Lesson 112 — Công trường khủng long của Will): Nghe câu chuyện kể chậm, xem vật bớt đi rồi giải phép trừ a − b = ?!',
        tracePolicy: 'auto',
        duelReady: 'compact',
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const STORIES = [
                { title: 'Đào hóa thạch xương (L112)', a: 4, b: 2, icon: '🦴', text: 'Will đào được 4 khúc xương khủng long. Chú đem 2 khúc đi rửa sạch. Hỏi còn lại mấy khúc trên đất?' },
                { title: 'Công trường giờ tan làm (L112)', a: 8, b: 2, icon: '👷', text: 'Có 8 cô chú đang làm việc ở công trường khủng long, sau đó 2 người ra về. Hỏi còn lại mấy người?' },
                { title: 'Giờ ăn bánh quy (L112)', a: 6, b: 4, icon: '🍪', text: 'Will mang 6 chiếc bánh quy ra nghỉ trưa và đã ăn mất 4 chiếc. Hỏi còn lại mấy chiếc bánh quy?' },
                { title: 'Gói hộp hóa thạch (L112)', a: 6, b: 1, icon: '🦕', text: 'Trên bàn có 6 mô hình khủng long, Will cất 1 con vào hộp. Hỏi trên bàn còn lại mấy con?' },
                { title: 'Lau dụng cụ đào (L112)', a: 3, b: 1, icon: '⛏️', text: 'Có 3 chiếc xẻng nhỏ cần lau, Will đã lau xong 1 chiếc. Hỏi còn mấy chiếc chưa lau?' }
            ];
            const st = STORIES[Math.abs(seed) % STORIES.length];
            const ans = st.a - st.b;
            ctx.setAnswerNum(ans);
            let animatedLeave = ctx.singleAnswerMode || ctx.compact;
            let solved = false;

            function renderSubStory() {
                ctx.setQuestionSpeech(st.text);
                ctx.setFeedback(`🦕 ${st.title}: ${st.a} − ${st.b} = ?`, 'normal');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                        ${ctx.compact ? '' : `<div class="w-full bg-[#FFF1F2] border-2 border-[#FDA4AF] rounded-2xl px-3 py-1.5 text-xs sm:text-sm font-bold text-[#9F1239] text-center leading-snug">🦕 ${st.text}</div>`}
                        <div class="w-full bg-white border-2 border-[#E2E8F0] rounded-2xl p-2.5 flex flex-wrap items-center justify-center gap-1.5 shadow-sm">
                            ${Array.from({ length: st.a }, (_, i) => {
                                const leaving = animatedLeave && i >= st.a - st.b;
                                return `<span class="text-2xl sm:text-3xl transition ${leaving ? 'opacity-25 line-through scale-75' : ''}">${st.icon}</span>`;
                            }).join('')}
                        </div>
                        <div class="font-num text-2xl sm:text-3xl text-[#1E293B]">
                            <span class="text-[#2563EB]">${st.a}</span> <span class="text-[#E11D48]">−</span> <span class="text-[#DB2777]">${st.b}</span> = <span class="px-2.5 rounded-xl border-2 ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-dashed border-[#EAB308] text-[#B45309]'}">${solved ? ans : '?'}</span>
                        </div>
                    </div>
                `;
                if (!ctx.compact) {
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            <button type="button" data-act="repSS" class="px-3 py-1 rounded-full bg-white border-2 border-[#38BDF8] text-[#0284C7] font-bold text-xs">🔊 Nghe lại chuyện</button>
                            ${!animatedLeave ? `<button type="button" data-act="actLeave" class="px-3 py-1 rounded-full bg-[#FFE4E6] border-2 border-[#F43F5E] text-[#BE123C] font-bold text-xs">➖ Xem bớt đi ${st.b} cái</button>` : ''}
                        </div>
                    `, (bar) => {
                        const r = bar.querySelector('[data-act="repSS"]');
                        if (r) r.addEventListener('click', () => speakVietnamese(st.text));
                        const l = bar.querySelector('[data-act="actLeave"]');
                        if (l) l.addEventListener('click', () => { animatedLeave = true; SoundFX.playCountChime(4); renderSubStory(); });
                    });
                } else {
                    ctx.setActionBar('');
                }
                const choices = ctx.singleAnswerMode ? [ans] : ExerciseRegistry.buildSmartChoices(ans, [0, 1, 2, 3, 4, 5, 6], 5, 0, Math.max(6, st.a));
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === ans) {
                        animatedLeave = true;
                        solved = true;
                        btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                        renderSubStory();
                        ctx.onSolved({ answerNum: ans, speech: `Chính xác! ${st.a} trừ ${st.b} còn lại ${ans}!`, banner: `🦕🌟 Tuyệt vời! ${st.a} − ${st.b} = ${ans}!` });
                    } else {
                        ctx.onMistake({ banner: `🦕 Bấm xem bớt đi ${st.b} cái rồi đếm số còn nguyên lại nhé!`, wrongBtnEl: btn });
                    }
                });
            }
            return { render: renderSubStory, revealSolvedState() { animatedLeave = true; solved = true; renderSubStory(); } };
        }
    });

    /* =====================================================================
     * 6. SYMMETRY MIRROR — TÍNH ĐỐI XỨNG GƯƠNG & CÁNH BỌ RÙA (L114)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'symmetry_mirror',
        unit: 3,
        stages: [13],
        icon: '🐞',
        shortTag: '🐞 Đối xứng gương',
        title: 'Tính Đối Xứng & Cánh Bọ Rùa',
        subtitle: 'Gập kiểm tra đối xứng & đặt chấm gương cánh bọ rùa (L114)',
        desc: '🐞 Tính đối xứng (Lesson 114): Gập đôi kiểm tra hai nửa hình có khớp khít nhau không, và chấm tròn đối xứng gương lên cánh chú bọ rùa đỏ!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const subMode = ctx.compact ? 'sym_yes_no' : (seed % 2 === 0 ? 'sym_yes_no' : 'sym_ladybug_dots');

            if (subMode === 'sym_ladybug_dots') {
                // Lesson 114 tr.234: Cánh trái bọ rùa có 2–3 chấm đen -> chạm đặt chấm đối xứng gương trên cánh phải!
                // 6 vị trí đối xứng (trái: [lx, y], phải gương: [200 - lx, y])
                const SPOTS = [
                    { id: 0, lx: 74, rx: 126, y: 54 },
                    { id: 1, lx: 56, rx: 144, y: 74 },
                    { id: 2, lx: 80, rx: 120, y: 84 },
                    { id: 3, lx: 60, rx: 140, y: 104 },
                    { id: 4, lx: 82, rx: 118, y: 114 }
                ];
                const patterns = [[0, 3], [1, 2], [0, 1, 4], [0, 2, 3]];
                const leftPattern = patterns[Math.abs(seed) % patterns.length];
                const rightPicked = new Set(ctx.singleAnswerMode ? leftPattern : []);
                let solved = false;

                function renderLadybug() {
                    ctx.hideKeypad();
                    ctx.setQuestionSpeech('Nhìn các chấm đen trên cánh TRÁI chú bọ rùa! Chạm đặt chấm đen lên cánh PHẢI sao cho hai cánh đối xứng gương y hệt nhau nhé!');
                    ctx.setFeedback(`🐞 Cánh bọ rùa đối xứng (L114): Chạm cánh phải đặt ${leftPattern.length} chấm soi gương với cánh trái!`, 'normal');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[340px] flex flex-col items-center">
                            <svg viewBox="0 0 200 148" class="w-56 h-40 select-none">
                                <!-- Đầu & râu -->
                                <circle cx="100" cy="28" r="18" fill="#1E293B"/>
                                <path d="M90 14 Q82 4 74 8 M110 14 Q118 4 126 8" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
                                <!-- Thân cánh đỏ -->
                                <ellipse cx="100" cy="86" rx="58" ry="52" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>
                                <!-- Trục đối xứng chính giữa -->
                                <line x1="100" y1="32" x2="100" y2="140" stroke="#FEF08A" stroke-width="3.2" stroke-dasharray="5 3"/>
                                <!-- Chấm cánh trái cố định -->
                                ${leftPattern.map(id => `<circle cx="${SPOTS[id].lx}" cy="${SPOTS[id].y}" r="9" fill="#0F172A"/>`).join('')}
                                <!-- Các vị trí chạm trên cánh phải -->
                                ${SPOTS.map(sp => {
                                    const on = rightPicked.has(sp.id);
                                    return `
                                        <g data-ldot="${sp.id}" class="cursor-pointer">
                                            <circle cx="${sp.rx}" cy="${sp.y}" r="11" fill="${on ? '#0F172A' : '#FCA5A5'}" fill-opacity="${on ? '1' : '0.45'}" stroke="${on ? '#FEF08A' : '#FFFFFF'}" stroke-width="2" stroke-dasharray="${on ? '' : '3 2'}"/>
                                        </g>
                                    `;
                                }).join('')}
                            </svg>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-ldot]').forEach(g => {
                        g.addEventListener('click', () => {
                            if (!ctx.canInteract() || solved) return;
                            const id = Number(g.dataset.ldot);
                            if (rightPicked.has(id)) rightPicked.delete(id);
                            else rightPicked.add(id);
                            SoundFX.playCountChime(rightPicked.size + 4);
                            renderLadybug();
                        });
                    });
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            <button type="button" data-act="lbClr" class="px-3 py-1.5 rounded-2xl bg-white border-2 border-[#CBD5E1] text-[#475569] font-bold text-xs">🔄 Xóa</button>
                            <button type="button" data-act="lbChk" class="btn-candy-green px-4 py-1.5 rounded-2xl text-white font-bold text-xs sm:text-sm">✅ Kiểm tra đối xứng!</button>
                        </div>
                    `, (bar) => {
                        bar.querySelector('[data-act="lbClr"]').addEventListener('click', () => { rightPicked.clear(); renderLadybug(); });
                        bar.querySelector('[data-act="lbChk"]').addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const exact = rightPicked.size === leftPattern.length && leftPattern.every(id => rightPicked.has(id));
                            if (exact) {
                                solved = true;
                                renderLadybug();
                                ctx.onSolved({ forceSkipTrace: true, speech: 'Tuyệt đỉnh! Hai cánh chú bọ rùa đối xứng gương hoàn hảo luôn!', banner: '🐞🪞🌟 Xuất sắc! Hai cánh đối xứng gương chuẩn xác!' });
                            } else {
                                ctx.onMistake({ banner: '🐞 Hãy nhìn vị trí từng chấm bên cánh trái (cao/thấp, gần/xa trục giữa) rồi chấm soi gương sang cánh phải nhé!' });
                            }
                        });
                    });
                }
                return { render: renderLadybug, revealSolvedState() { rightPicked.clear(); leftPattern.forEach(id => rightPicked.add(id)); solved = true; renderLadybug(); } };
            }

            // 13.2A — Có đối xứng không? Kèm nút 🪞 Gập kiểm tra! (L114 & Duel)
            const isSym = seed % 2 === 0;
            let folded = false;
            let solved = false;

            function renderYesNo() {
                ctx.hideKeypad();
                ctx.setQuestionSpeech('Nhìn chú bướm có đường trục nét đứt ở chính giữa! Hai bên cánh có ĐỐI XỨNG giống hệt nhau khi gập đôi không?');
                ctx.setFeedback('🦋 Đối xứng gương (L114): Hai bên cánh có ĐỐI XỨNG nhau không?', 'normal');

                // Trái: 2 chấm vàng; Phải: nếu đối xứng thì 2 chấm vàng y hệt, nếu KHÔNG đối xứng thì 1 chấm xanh lệch vị trí!
                const leftWing = `
                    <ellipse cx="64" cy="54" rx="34" ry="26" fill="#A855F7" stroke="#581C87" stroke-width="2.5"/>
                    <ellipse cx="70" cy="96" rx="26" ry="20" fill="#C084FC" stroke="#581C87" stroke-width="2.5"/>
                    <circle cx="56" cy="50" r="8" fill="#FEF08A"/>
                    <circle cx="66" cy="96" r="6" fill="#38BDF8"/>
                `;
                const rightWing = isSym
                    ? `<ellipse cx="136" cy="54" rx="34" ry="26" fill="#A855F7" stroke="#581C87" stroke-width="2.5"/>
                       <ellipse cx="130" cy="96" rx="26" ry="20" fill="#C084FC" stroke="#581C87" stroke-width="2.5"/>
                       <circle cx="144" cy="50" r="8" fill="#FEF08A"/>
                       <circle cx="134" cy="96" r="6" fill="#38BDF8"/>`
                    : `<ellipse cx="136" cy="54" rx="34" ry="26" fill="#A855F7" stroke="#581C87" stroke-width="2.5"/>
                       <ellipse cx="130" cy="96" rx="26" ry="20" fill="#C084FC" stroke="#581C87" stroke-width="2.5"/>
                       <circle cx="138" cy="64" r="10" fill="#22C55E"/>`;

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[400px] flex flex-col items-center gap-2.5 px-1">
                        <svg viewBox="0 0 200 132" class="w-52 h-32 bg-white border-2 border-[#D8B4FE] rounded-2xl shadow-inner select-none">
                            <g style="transition:transform 0.45s;transform-origin:100px 66px;transform:${folded ? 'scaleX(-1)' : 'scaleX(1)'};opacity:${folded ? '0.68' : '1'}">
                                ${leftWing}
                            </g>
                            ${rightWing}
                            <rect x="94" y="26" width="12" height="86" rx="6" fill="#334155"/>
                            <line x1="100" y1="10" x2="100" y2="124" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="5 3"/>
                        </svg>
                        <div class="grid grid-cols-2 gap-3 w-full max-w-[300px]">
                            <button type="button" data-symyn="yes" class="py-2 rounded-2xl border-[3px] font-bold text-sm transition active:scale-95 ${
                                (solved || ctx.singleAnswerMode) && isSym ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-[#F0FDF4] border-[#4ADE80] text-[#15803D]'
                            }">✅ Có Đối Xứng</button>
                            <button type="button" data-symyn="no" class="py-2 rounded-2xl border-[3px] font-bold text-sm transition active:scale-95 ${
                                (solved || ctx.singleAnswerMode) && !isSym ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-[#FFF1F2] border-[#FB7185] text-[#BE123C]'
                            }">❌ Không Đối Xứng</button>
                        </div>
                    </div>
                `;
                if (!ctx.compact) {
                    ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="symFold" class="px-3.5 py-1 rounded-full bg-[#FAF5FF] border-2 border-[#A855F7] text-[#6B21A8] font-bold text-xs">${folded ? '🦋 Mở cánh ra' : '🪞 Gập đôi kiểm tra!'}</button></div>`, (bar) => {
                        bar.querySelector('[data-act="symFold"]').addEventListener('click', () => { folded = !folded; SoundFX.playCountChime(6); renderYesNo(); });
                    });
                } else {
                    ctx.setActionBar('');
                }
                ctx.stageEl.querySelectorAll('[data-symyn]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        if ((btn.dataset.symyn === 'yes') === isSym) {
                            folded = true;
                            solved = true;
                            renderYesNo();
                            ctx.onSolved({
                                forceSkipTrace: true,
                                speech: isSym ? 'Đúng rồi! Gập đôi lại thấy hai bên khớp khít nhau — có đối xứng!' : 'Chính xác! Gập đôi thấy họa tiết 2 bên lệch nhau — không đối xứng!',
                                banner: `🦋🪞🌟 Chuẩn xác! Hình này ${isSym ? 'CÓ ĐỐI XỨNG' : 'KHÔNG ĐỐI XỨNG'}!`
                            });
                        } else {
                            ctx.onMistake({ banner: '🪞 Thử bấm nút "🪞 Gập đôi kiểm tra" xem hai bên cánh có khớp khít nhau không nhé!', wrongBtnEl: btn });
                        }
                    });
                });
            }
            return { render: renderYesNo, revealSolvedState() { folded = true; solved = true; renderYesNo(); } };
        }
    });

    /* =====================================================================
     * 7. UNIT 3 COURSE ASSESSMENT ORAL — HẠNG MỤC KIỂM TRA MIỆNG LESSON 119 (TR.248)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'u3_assess_oral',
        unit: 3,
        stages: [14],
        icon: '🎓',
        shortTag: '🎓 Đánh giá miệng Cuối khóa',
        title: 'Kiểm tra miệng Cuối khóa Math K (Lesson 119)',
        subtitle: '8 hình màu 20–97 & Kiểm tra Đếm 1–100 cùng Bố/Mẹ',
        desc: '🎓 Kiểm tra miệng cuối khóa Math K (Lesson 119, Book p.248): Đúng bảng 8 hình màu số 20–97 và phiếu đánh giá Đếm 1–100 + 7 Thứ cùng bố mẹ!',
        tracePolicy: 'skip',
        duelReady: false,
        hiddenFromFreePick: true,
        aiComplexity: 1,
        createInstance(ctx) {
            const hint = ctx.task.subModeHint || 'u3_shape_color_num_8';

            if (hint === 'u3_shape_color_num_8') {
                // ĐÚNG 8 hình màu gắn số của Book p.248 / PDF p.255 (có 97 & 89!)
                const BOARD8 = [
                    { id: 'c20', shape: 'circle', color: '#3B82F6', colorName: 'xanh dương', shapeName: 'hình tròn', num: 20 },
                    { id: 'o33', shape: 'oval', color: '#EC4899', colorName: 'hồng', shapeName: 'hình bầu dục', num: 33 },
                    { id: 't41', shape: 'triangle', color: '#64748B', colorName: 'xám', shapeName: 'hình tam giác', num: 41 },
                    { id: 's29', shape: 'square', color: '#92400E', colorName: 'nâu', shapeName: 'hình vuông', num: 29 },
                    { id: 'r97', shape: 'rect', color: '#9333EA', colorName: 'tím', shapeName: 'hình chữ nhật', num: 97 },
                    { id: 't58', shape: 'triangle', color: '#22C55E', colorName: 'xanh lá', shapeName: 'hình tam giác', num: 58 },
                    { id: 'o60', shape: 'oval', color: '#EF4444', colorName: 'đỏ', shapeName: 'hình bầu dục', num: 60 },
                    { id: 'c89', shape: 'circle', color: '#EAB308', colorName: 'vàng', shapeName: 'hình tròn', num: 89 }
                ];
                const seed = ctx.task.variantSeed || 1;
                const prompts = seed % 2 === 0 ? [BOARD8[4], BOARD8[7]] : [BOARD8[5], BOARD8[0]];
                let step = 0;
                const foundIds = new Set();

                function renderU3Board8() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    const cur = prompts[Math.min(step, prompts.length - 1)];
                    ctx.setQuestionSpeech(`Chạm vào ${cur.shapeName} màu ${cur.colorName} có mang số ${cur.num} nhé!`);
                    ctx.setFeedback(`🎓 Hạng mục 1 (L119 tr.248 — ${step + 1}/${prompts.length}): Chạm ${cur.shapeName} màu ${cur.colorName} số ${cur.num}!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] grid grid-cols-4 gap-2 bg-[#F8FAFC] border-2 border-[#CBD5E1] rounded-2xl p-2 shadow-inner">
                            ${BOARD8.map(item => {
                                const done = foundIds.has(item.id);
                                return `
                                    <button type="button" data-u3b8="${item.id}"
                                        class="p-1.5 rounded-xl border-2 flex items-center justify-center transition active:scale-95 ${
                                            done ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#E2E8F0] hover:border-[#38BDF8]'
                                        }">
                                        ${MathKWidgets.buildColoredShapeSVG(item.shape, item.color, { size: 54, label: String(item.num) })}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-u3b8]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (btn.dataset.u3b8 === cur.id) {
                                foundIds.add(cur.id);
                                SoundFX.playCountChime(step + 6);
                                step++;
                                renderU3Board8();
                                if (step >= prompts.length) {
                                    ctx.onSolved({
                                        forceSkipTrace: true,
                                        speech: `Xuất sắc! Bé nhận diện chuẩn màu sắc, hình học và số lớn tới 97!`,
                                        banner: `🎓🌟 Đạt chuẩn Màu sắc, Hình học & Đọc số 20–97!`
                                    });
                                }
                            } else {
                                ctx.onMistake({ banner: `🎓 Tìm đúng ${cur.shapeName} màu ${cur.colorName} mang số ${cur.num} nhé!`, wrongBtnEl: btn });
                            }
                        });
                    });
                }
                return { render: renderU3Board8 };
            }

            // Mặc định: Phiếu kiểm tra Đếm miệng 1–100 & 7 Thứ cùng Bố/Mẹ (L119 tr.248 — Trụ cột Math 1!)
            let maxReached = 0;
            function renderOral100Full() {
                ctx.hideKeypad();
                ctx.setQuestionSpeech('Phần kiểm tra tốt nghiệp cùng bố mẹ: Bé hãy đếm to mạch lạc từ 1 đến 100 và đọc 7 thứ trong tuần nhé!');
                ctx.setFeedback('👨‍👩‍👧 Bố/mẹ kiểm tra bé đếm 1–100 (trụ cột lên Math 1) rồi chọn đánh giá ở dưới!', 'normal');
                let grid = '';
                for (let n = 1; n <= 100; n++) {
                    const done = n <= maxReached;
                    const isTen = n % 10 === 0;
                    grid += `
                        <button type="button" data-o100f="${n}"
                            class="h-6 rounded font-num text-[10px] border transition ${
                                done ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]'
                                    : (isTen ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#B45309] font-bold' : 'bg-white border-[#E2E8F0] text-[#334155]')
                            }">${n}</button>
                    `;
                }
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[460px] flex flex-col items-center gap-1.5 px-1">
                        <div class="text-[11px] font-bold text-[#6B21A8] bg-[#FAF5FF] border border-[#D8B4FE] px-3 py-0.5 rounded-full">
                            🎓 Trụ cột lên Lớp 1 (L119 tr.248): Đếm miệng 1 → 100 (${maxReached}/100)
                        </div>
                        <div class="w-full grid grid-cols-10 gap-0.5 bg-[#F8FAFC] border-2 border-[#CBD5E1] rounded-xl p-1.5 max-h-[164px] overflow-y-auto">
                            ${grid}
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-o100f]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        maxReached = Number(btn.dataset.o100f);
                        SoundFX.playCountChime(((maxReached - 1) % 10) + 1);
                        renderOral100Full();
                    });
                });
                ctx.setActionBar(`
                    <div class="flex items-center justify-center gap-2 flex-wrap">
                        <button type="button" data-act="u3Need" class="px-3.5 py-2 rounded-2xl bg-[#FFF7ED] border-2 border-[#FB923C] text-[#C2410C] font-bold text-xs sm:text-sm">
                            🟠 Cần ôn thêm 1–100 (Ôn cam L120)
                        </button>
                        <button type="button" data-act="u3Pass" class="btn-candy-green px-4 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                            ✅ Bé đếm tốt 1–100!
                        </button>
                    </div>
                `, (bar) => {
                    bar.querySelector('[data-act="u3Need"]').addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        if (typeof state !== 'undefined' && Array.isArray(state.assessmentWeakSet) && !state.assessmentWeakSet.includes('u3_oral_core')) {
                            state.assessmentWeakSet.push('u3_oral_core');
                        }
                        ctx.onSolved({
                            forceSkipTrace: true,
                            speech: 'Đã ghi nhận mục đếm một đến một trăm vào vòng ôn bổ sung Lesson 120 rồi!',
                            banner: '🟠 Đã ghi nhận cần ôn thêm Đếm 1–100!',
                            delayMs: 1200
                        });
                    });
                    bar.querySelector('[data-act="u3Pass"]').addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        ctx.onSolved({
                            forceSkipTrace: true,
                            speech: 'Tuyệt đỉnh! Bé đã đếm thành thạo từ 1 đến 100 — sẵn sàng lên lớp 1 rồi!',
                            banner: '🎓🌟 Đạt xuất sắc Trụ cột Đếm 1–100!',
                            delayMs: 1200
                        });
                    });
                });
            }
            return { render: renderOral100Full };
        }
    });
})();
