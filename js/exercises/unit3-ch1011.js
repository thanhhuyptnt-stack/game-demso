/* =========================================================================
 * CÁC DẠNG BÀI TẬP UNIT 3 — CHẶNG 10 & CHẶNG 11 (LESSONS 81–102)
 * Gồm 11 mode mới:
 *  1. skip_counting_2s   (L81, L82, L119)
 *  2. compare_numbers_u3 (L82, L87)
 *  3. dot_to_dot         (L82, L94, L100, L103)
 *  4. heavier_lighter    (L84, L92, L107)
 *  5. even_and_odd       (L85, L86, L97, L119, L120)
 *  6. doubles_addition   (L88, L91, L119)
 *  7. coins_money        (L89, L95, L102, L116, L119)
 *  8. skip_counting_5s   (L92, L119)
 *  9. subtraction_basic  (L93, L94, L95, L98, L99, L104, L106, L119, L120)
 * 10. dividing_in_half   (L98, L101)
 * 11. measure_standard   (L99, L100, L105, L114)
 * ========================================================================= */
(function () {
    if (typeof ExerciseRegistry === 'undefined') return;

    /* =====================================================================
     * 1. SKIP COUNTING BY 2s — ĐẾM NHẢY CÁCH 2 (2 → 20) (L81, L119)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'skip_counting_2s',
        unit: 3,
        stages: [10],
        icon: '👟',
        shortTag: '👟 Đếm cách 2',
        title: 'Đếm nhảy cách 2 (2 → 20)',
        subtitle: 'Chùm hoa đôi, điền số thiếu & mê cung cách 2 (L81)',
        desc: '👟 Đếm cách 2 (Lessons 81, 119): Nhảy bước 2 → 4 → 6 → … → 20 qua chùm hoa đôi và vượt mê cung rừng tránh các số lẻ!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const hint = ctx.task.subModeHint || null;
            const subMode = hint || (ctx.compact ? 'count2s_fill' : (seed % 2 === 0 ? 'count2s_fill' : 'count2s_maze'));

            if (subMode === 'count2s_maze') {
                // Lesson 81 tr.162: Chạm từng bước 2 -> 4 -> 6 -> 8 -> 10 -> 12 tránh số lẻ
                const seq = seed % 4 === 1 ? [2, 4, 6, 8, 10, 12, 14, 16] : [2, 4, 6, 8, 10, 12];
                const decoys = [1, 3, 5, 7, 9, 11, 13, 15].slice(0, seq.length === 8 ? 4 : 6);
                const stones = ExerciseRegistry.seededShuffle(
                    seq.map(v => ({ v, even: true })).concat(decoys.map(v => ({ v, even: false }))),
                    seed + 23
                );
                let step = ctx.singleAnswerMode ? seq.length : 0;

                function renderMaze2() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    const nextNeed = seq[step];
                    ctx.setQuestionSpeech(nextNeed
                        ? `Đi xuyên rừng đếm nhảy cách hai! Chạm ô mang số ${nextNeed} nhé!`
                        : `Hoan hô! Bé đã đếm cách hai tới ${seq[seq.length - 1]} thật siêu!`);
                    ctx.setFeedback(
                        nextNeed
                            ? `👟 Mê cung cách 2 (L81): ${step}/${seq.length} bước ➔ Chạm số chẵn tiếp theo (${nextNeed})!`
                            : `👟🌷🌟 Tuyệt vời! Vượt rừng cách 2 đến ${seq[seq.length - 1]} thành công!`,
                        'normal'
                    );
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] flex flex-col items-center gap-1.5 px-1">
                            <div class="flex items-center gap-1 flex-wrap justify-center text-[11px] font-num">
                                ${seq.map((v, i) => `<span class="px-2 py-0.5 rounded-full border ${i < step ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] font-bold' : (i === step ? 'bg-[#FEF08A] border-[#CA8A04] text-[#854D0E] font-bold' : 'bg-white border-[#CBD5E1] text-[#94A3B8]')}">${v}</span>`).join('')}
                            </div>
                            <div class="w-full bg-gradient-to-b from-[#ECFDF5] to-[#D1FAE5] border-2 border-[#34D399] rounded-2xl p-2.5 grid grid-cols-4 gap-2 shadow-inner">
                                ${stones.map((st, idx) => {
                                    const pos = seq.indexOf(st.v);
                                    const done = st.even && pos < step;
                                    const isHint = ctx.singleAnswerMode && st.even;
                                    return `
                                        <button type="button" data-m2="${st.v}" data-i="${idx}"
                                            class="h-11 rounded-2xl border-2 font-num text-lg transition active:scale-90 shadow-sm ${
                                                done || isHint ? 'bg-[#FEF08A] border-[#CA8A04] text-[#713F12] scale-105'
                                                    : 'bg-white border-[#6EE7B7] text-[#065F46] hover:border-[#059669]'
                                            }">${done ? '🌷' + st.v : st.v}</button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-m2]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || step >= seq.length) return;
                            const v = Number(btn.dataset.m2);
                            if (v === nextNeed) {
                                step++;
                                SoundFX.playCountChime(Math.min(10, step + 1));
                                if (ctx.scope === 'adventure') speakVietnamese(`${v}`);
                                renderMaze2();
                                if (step >= seq.length) {
                                    ctx.onSolved({
                                        answerNum: seq[seq.length - 1],
                                        forceSkipTrace: true,
                                        speech: `Xuất sắc! Bé đếm cách hai tới ${seq[seq.length - 1]} thật giỏi!`,
                                        banner: `👟🌷🌟 Chuẩn xác! Đếm cách 2 hoàn hảo!`
                                    });
                                }
                            } else {
                                ctx.onMistake({ banner: `👟 Nhảy thêm 2 bước! Số kế tiếp là ${nextNeed} (tránh số lẻ nhé)!`, wrongBtnEl: btn });
                            }
                        });
                    });
                    if (ctx.singleAnswerMode) {
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="m2Ok" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Tiếp tục!</button></div>`, (b) => {
                            b.querySelector('[data-act="m2Ok"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                        });
                    }
                }
                return { render: renderMaze2, revealSolvedState() { step = seq.length; renderMaze2(); } };
            }

            // 10.1A — Điền số thiếu trên dãy đếm cách 2 (hỗ trợ chuẩn trụ cột Math 1: 2, 4, 6, 8, 10!)
            const windows = hint === 'count2s_assess_10'
                ? [[2, 4, 6, 8, 10]]
                : [[2, 4, 6, 8, 10], [6, 8, 10, 12, 14], [10, 12, 14, 16, 18], [12, 14, 16, 18, 20]];
            const seq = windows[Math.abs(seed) % windows.length];
            const missIdx = 1 + (Math.abs(seed * 3) % 3);
            const target = seq[missIdx];
            ctx.setAnswerNum(target);
            let solved = false;

            function renderFill2() {
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Đếm nhảy cách hai: ${seq.map((v, i) => i === missIdx ? 'chấm hỏi' : v).join(', ')}. Số nào bị thiếu?`);
                ctx.setFeedback(`🌷 Đếm bó hoa cách 2 (L81): Điền số còn thiếu vào ô ? nhé!`, 'normal');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex items-center justify-center gap-1.5 flex-wrap px-1">
                        ${seq.map((v, i) => i === missIdx
                            ? `<div class="w-14 h-14 rounded-2xl border-[3px] border-dashed ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-[#EAB308] text-[#B45309]'} flex flex-col items-center justify-center shadow">
                                   <span class="text-xs leading-none">🌷🌷</span>
                                   <span class="font-num text-2xl leading-none mt-0.5">${solved ? target : '?'}</span>
                               </div>`
                            : `<div class="w-13 h-14 rounded-2xl border-2 border-[#F472B6] bg-[#FFF0F5] flex flex-col items-center justify-center shadow-sm px-2">
                                   <span class="text-xs leading-none">🌷🌷</span>
                                   <span class="font-num text-xl text-[#BE185D] leading-none mt-0.5">${v}</span>
                               </div>`
                        ).join('<span class="text-[#94A3B8] font-bold">➔</span>')}
                    </div>
                `;
                const choices = ctx.singleAnswerMode
                    ? [target]
                    : ExerciseRegistry.buildSmartChoices(target, [target - 1, target + 1, target - 2, target + 2], 5, 1, 20);
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === target) {
                        solved = true;
                        btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                        renderFill2();
                        ctx.onSolved({ answerNum: target, forceSkipTrace: true, speech: `Đúng rồi! ${target}!`, banner: `👟🌷🌟 Chuẩn xác! Số thiếu là ${target}!` });
                    } else {
                        ctx.onMistake({ banner: `👟 Cộng thêm 2 từ số đứng trước (${seq[missIdx - 1]} + 2) nhé!`, wrongBtnEl: btn });
                    }
                });
            }
            return { render: renderFill2, revealSolvedState() { solved = true; renderFill2(); } };
        }
    });

    /* =====================================================================
     * 2. COMPARE NUMBERS UNIT 3 — TÔ HÀNG NHIỀU/ÍT HƠN & SO SÁNH SỐ TỚI 80 (L82, L87)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'compare_numbers_u3',
        unit: 3,
        stages: [10],
        icon: '🔢',
        shortTag: '🔢 So sánh số (≤80)',
        title: 'So sánh Số lớn & Tạo hàng Nhiều/Ít hơn',
        subtitle: 'Tô hàng More/Fewer & chọn số lớn/bé đến 80 (L82, L87)',
        desc: '🔢 So sánh nâng cao (Lessons 82, 87): Tự tô hàng có nhiều hơn hoặc ít hơn hàng mẫu, và so sánh trực tiếp 2 con số thuần tới 80 (60 vs 70, 62 vs 73)!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const subMode = ctx.compact ? 'compare_two_nums' : (seed % 2 === 0 ? 'compare_two_nums' : 'compare_make_row');

            if (subMode === 'compare_make_row') {
                // Lesson 82 tr.164: Lưới 2 hàng x 6 ô; tô hàng dưới NHIỀU HƠN hoặc ÍT HƠN hàng trên
                const wantMore = seed % 4 < 2;
                const refCount = wantMore ? (2 + (Math.abs(seed) % 3)) : (3 + (Math.abs(seed) % 3)); // More: 2..4; Fewer: 3..5
                let userCount = ctx.singleAnswerMode ? (wantMore ? refCount + 1 : refCount - 1) : 0;
                let solved = false;

                function renderRow() {
                    ctx.hideKeypad();
                    ctx.setQuestionSpeech(wantMore
                        ? `Hàng trên đã tô ${refCount} ô màu vàng. Hãy chạm tô hàng dưới NHIỀU HƠN ${refCount} ô nhé!`
                        : `Hàng trên đã tô ${refCount} ô màu vàng. Hãy chạm tô hàng dưới ÍT HƠN ${refCount} ô nhé!`);
                    ctx.setFeedback(
                        wantMore
                            ? `🟨 Tạo hàng NHIỀU HƠN (L82): Hàng trên ${refCount} ô ➔ Tô hàng dưới nhiều hơn ${refCount} ô (${userCount}/6)!`
                            : `🟦 Tạo hàng ÍT HƠN (L82): Hàng trên ${refCount} ô ➔ Tô hàng dưới ít hơn ${refCount} ô (${userCount}/6)!`,
                        'normal'
                    );
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[400px] bg-white border-2 border-[#CBD5E1] rounded-2xl p-3 flex flex-col gap-2.5 shadow-sm">
                            <div class="flex items-center gap-2">
                                <span class="w-16 text-[11px] font-bold text-[#92400E]">Mẫu (${refCount}):</span>
                                <div class="flex-1 grid grid-cols-6 gap-1">
                                    ${Array.from({ length: 6 }, (_, i) => `<div class="h-9 rounded-lg border-2 ${i < refCount ? 'bg-[#FACC15] border-[#CA8A04]' : 'bg-[#F8FAFC] border-[#E2E8F0]'}"></div>`).join('')}
                                </div>
                            </div>
                            <div class="flex items-center gap-2">
                                <span class="w-16 text-[11px] font-bold text-[#1D4ED8]">Của bé (${userCount}):</span>
                                <div class="flex-1 grid grid-cols-6 gap-1">
                                    ${Array.from({ length: 6 }, (_, i) => `
                                        <button type="button" data-mkc="${i + 1}"
                                            class="h-9 rounded-lg border-2 transition active:scale-90 ${i < userCount ? 'bg-[#38BDF8] border-[#0284C7]' : 'bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#38BDF8]'}"></button>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-mkc]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || solved) return;
                            const idx = Number(btn.dataset.mkc);
                            userCount = (idx === userCount) ? idx - 1 : idx;
                            SoundFX.playCountChime(Math.max(1, userCount + 1));
                            renderRow();
                        });
                    });
                    ctx.setActionBar(`
                        <div class="flex justify-center">
                            <button type="button" data-act="cmChk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">✅ Kiểm tra (${userCount} ô)!</button>
                        </div>
                    `, (bar) => {
                        bar.querySelector('[data-act="cmChk"]').addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const ok = wantMore ? (userCount > refCount) : (userCount >= 1 && userCount < refCount);
                            if (ok) {
                                solved = true;
                                renderRow();
                                ctx.onSolved({
                                    forceSkipTrace: true,
                                    speech: wantMore ? `Tuyệt vời! ${userCount} nhiều hơn ${refCount}!` : `Chính xác! ${userCount} ít hơn ${refCount}!`,
                                    banner: `🌟 Chuẩn xác! ${userCount} ${wantMore ? 'nhiều hơn' : 'ít hơn'} ${refCount}!`
                                });
                            } else {
                                ctx.onMistake({
                                    banner: wantMore
                                        ? `🟨 Cần tô NHIỀU HƠN ${refCount} ô (tức là ${refCount + 1} đến 6 ô)!`
                                        : `🟦 Cần tô ÍT HƠN ${refCount} ô (từ 1 đến ${refCount - 1} ô)!`
                                });
                            }
                        });
                    });
                }
                return { render: renderRow, revealSolvedState() { userCount = wantMore ? refCount + 1 : refCount - 1; solved = true; renderRow(); } };
            }

            // 10.2B — So sánh trực tiếp 2 con số thuần túy (L82 & L87: 4 vs 7, 60 vs 70, 71 vs 61, 62 vs 73)
            const pairs = [[4, 7], [3, 1], [10, 4], [60, 70], [71, 61], [62, 73], [19, 15], [48, 52], [39, 29]];
            const [n1, n2] = pairs[Math.abs(seed) % pairs.length];
            const askBigger = (seed % 3 !== 2);
            const expected = askBigger ? Math.max(n1, n2) : Math.min(n1, n2);
            ctx.setAnswerNum(expected);
            let solved = false;

            function renderTwo() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`So sánh hai số ${n1} và ${n2}! Chạm vào số ${askBigger ? 'LỚN HƠN' : 'BÉ HƠN'} nhé!`);
                ctx.setFeedback(`🔢 So sánh số (L82/L87): Chọn số ${askBigger ? 'LỚN HƠN ⬆️' : 'BÉ HƠN ⬇️'}!`, 'normal');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[360px] flex items-center justify-center gap-4 px-1">
                        ${[n1, n2].map(v => `
                            <button type="button" data-cnum="${v}"
                                class="flex-1 h-24 rounded-3xl border-[3px] font-num text-4xl sm:text-5xl flex items-center justify-center transition active:scale-95 shadow-md ${
                                    (solved || ctx.singleAnswerMode) && v === expected ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-white border-[#60A5FA] text-[#1E3A8A] hover:border-[#2563EB]'
                                }">${v}</button>
                        `).join('<span class="font-bold text-lg text-[#94A3B8]">vs</span>')}
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-cnum]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const v = Number(btn.dataset.cnum);
                        if (v === expected) {
                            solved = true;
                            renderTwo();
                            ctx.onSolved({
                                answerNum: expected,
                                forceSkipTrace: true,
                                speech: `Chính xác! Số ${expected} ${askBigger ? 'lớn hơn' : 'bé hơn'}!`,
                                banner: `🔢🌟 Đúng rồi! ${expected} là số ${askBigger ? 'lớn hơn' : 'bé hơn'}!`
                            });
                        } else {
                            ctx.onMistake({ banner: `🔢 So chữ số hàng chục trước rồi hàng đơn vị xem số nào ${askBigger ? 'lớn hơn' : 'bé hơn'} nhé!`, wrongBtnEl: btn });
                        }
                    });
                });
            }
            return { render: renderTwo, revealSolvedState() { solved = true; renderTwo(); } };
        }
    });

    /* =====================================================================
     * 3. DOT-TO-DOT — NỐI CHẤM MỞ TRANH CÁCH 2, 5, 10 (L82, L94, L100, L103)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'dot_to_dot',
        unit: 3,
        stages: [10, 11, 12],
        icon: '✏️',
        shortTag: '✏️ Nối chấm mở tranh',
        title: 'Nối chấm mở tranh (Cách 2, 5, 10)',
        subtitle: 'Nối chấm bước 2, 5 hoặc 10 hé lộ hình bí ẩn',
        desc: '✏️ Nối chấm Dot-to-Dot (Lessons 82, 94, 100, 103): Chạm nối các chấm theo đúng thứ tự đếm nhảy cách 2, cách 5 hoặc cách 10 để vẽ bức tranh bí mật!',
        tracePolicy: 'skip',
        duelReady: false,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const stageId = ctx.task.stageId || '';
            const stepVal = stageId === 'u3_s10' ? 2 : (stageId === 'u3_s11' ? 5 : (stageId === 'u3_s12' ? 10 : [2, 5, 10][Math.abs(seed) % 3]));
            const SHAPES_D2D = [
                {
                    name: 'Ngôi sao lấp lánh ⭐',
                    fill: '#FEF08A',
                    stroke: '#CA8A04',
                    pts: [[130, 14], [150, 56], [198, 60], [162, 90], [174, 136], [130, 112], [86, 136], [98, 90], [62, 60], [110, 56]]
                },
                {
                    name: 'Vương miện hoàng gia 👑',
                    fill: '#FDE047',
                    stroke: '#B45309',
                    pts: [[48, 124], [40, 44], [86, 80], [130, 26], [174, 80], [220, 44], [212, 124], [130, 124]]
                },
                {
                    name: 'Chú cá đại dương 🐠',
                    fill: '#7DD3FC',
                    stroke: '#0284C7',
                    pts: [[46, 80], [92, 34], [154, 34], [186, 68], [226, 36], [226, 124], [186, 92], [154, 126], [92, 126]]
                }
            ];
            const art = SHAPES_D2D[Math.abs(seed) % SHAPES_D2D.length];
            const dots = art.pts.map(([x, y], i) => ({ x, y, num: (i + 1) * stepVal }));
            let connected = ctx.singleAnswerMode ? dots.length : 1; // Đã bắt đầu từ chấm đầu tiên!

            function renderD2D() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                const done = connected >= dots.length;
                const nextDot = dots[connected];
                ctx.setQuestionSpeech(done
                    ? `Hoan hô! Bé nối chấm mở ra bức tranh ${art.name}!`
                    : `Nối chấm theo bước nhảy cách ${stepVal}! Chạm vào chấm số ${nextDot.num} nhé!`);
                ctx.setFeedback(
                    done
                        ? `✏️🌟 Xuất sắc! Bé đã vẽ xong ${art.name}!`
                        : `✏️ Nối chấm cách ${stepVal}: Đã nối ${connected}/${dots.length} ➔ Chạm chấm số ${nextDot.num}!`,
                    'normal'
                );

                const polyPts = dots.map(d => `${d.x},${d.y}`).join(' ');
                const linePts = dots.slice(0, connected).map(d => `${d.x},${d.y}`).join(' ');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[340px] flex flex-col items-center gap-1.5">
                        <svg viewBox="0 0 260 156" class="w-full h-40 bg-white border-2 border-[#38BDF8] rounded-2xl shadow-inner select-none">
                            ${done ? `<polygon points="${polyPts}" fill="${art.fill}" stroke="${art.stroke}" stroke-width="3.5" stroke-linejoin="round"/>` : ''}
                            ${!done && connected > 1 ? `<polyline points="${linePts}" fill="none" stroke="${art.stroke}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
                            ${dots.map((d, idx) => {
                                const visited = idx < connected;
                                const isNext = idx === connected;
                                return `
                                    <g data-d2d="${idx}" class="cursor-pointer">
                                        <circle cx="${d.x}" cy="${d.y}" r="${isNext ? 13 : 11}" fill="${visited ? '#22C55E' : (isNext ? '#FEF08A' : '#EFF6FF')}" stroke="${visited ? '#15803D' : (isNext ? '#CA8A04' : '#3B82F6')}" stroke-width="2.2"/>
                                        <text x="${d.x}" y="${d.y + 4}" text-anchor="middle" fill="${visited ? '#FFFFFF' : '#0F172A'}" font-family="Nunito,sans-serif" font-weight="900" font-size="10">${d.num}</text>
                                    </g>
                                `;
                            }).join('')}
                        </svg>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-d2d]').forEach(g => {
                    g.addEventListener('click', () => {
                        if (!ctx.canInteract() || done) return;
                        const idx = Number(g.dataset.d2d);
                        if (idx === connected) {
                            connected++;
                            SoundFX.playCountChime(((connected - 1) % 10) + 1);
                            if (ctx.scope === 'adventure') speakVietnamese(`${dots[idx].num}`);
                            renderD2D();
                            if (connected >= dots.length) {
                                ctx.onSolved({
                                    forceSkipTrace: true,
                                    speech: `Tuyệt đẹp! Bé đã nối chấm hoàn thành hình ${art.name}!`,
                                    banner: `✏️🌟 Hoàn hảo! Bức tranh ${art.name} đã hiện ra!`
                                });
                            }
                        } else {
                            ctx.onMistake({ banner: `✏️ Đếm cách ${stepVal} tiếp từ ${dots[connected - 1].num} ➔ tìm chấm số ${nextDot.num} nhé!` });
                        }
                    });
                });
                if (ctx.singleAnswerMode) {
                    ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="d2Ok" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Tiếp tục!</button></div>`, (b) => {
                        b.querySelector('[data-act="d2Ok"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                    });
                }
            }
            return { render: renderD2D, revealSolvedState() { connected = dots.length; renderD2D(); } };
        }
    });

    /* =====================================================================
     * 4. HEAVIER OR LIGHTER — NẶNG HƠN & NHẸ HƠN (L84, L92, L107)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'heavier_lighter',
        unit: 3,
        stages: [10, 11, 12],
        icon: '⚖️',
        shortTag: '⚖️ Nặng – Nhẹ',
        title: 'So sánh Nặng hơn – Nhẹ hơn',
        subtitle: 'Cân bàn kim chỉ, cân đòn bập bênh & 6 cốc nước (L84, L92)',
        desc: '⚖️ Trọng lượng (Lessons 84, 92, 107): Đọc cân bàn có kim chỉ (gồm bẫy cùng kích cỡ như bóng rổ vs bóng bay), cân đòn bập bênh và đếm cốc nước nặng hơn cốc mẫu!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 1,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const subMode = ctx.compact
                ? 'weight_scale_pair'
                : ['weight_scale_pair', 'balance_scale_place', 'weight_water_cups'][seed % 3];

            if (subMode === 'weight_water_cups') {
                // Lesson 84 tr.168: 6 cốc nước với mực nước khác nhau — đếm xem có mấy cốc NẶNG HƠN cốc đầu tiên!
                const levels = [35, 85, 20, 70, 95, 55];
                const refLvl = levels[0];
                const heavierCount = levels.slice(1).filter(v => v > refLvl).length; // 4
                ctx.setAnswerNum(heavierCount);
                let solved = false;

                function renderCups() {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech('Nhìn 6 chiếc cốc nước! Cốc đầu tiên làm mẫu. Đếm xem có bao nhiêu chiếc cốc chứa NHIỀU nước hơn (nặng hơn) cốc đầu tiên nhé!');
                    ctx.setFeedback(`💧 6 Cốc nước (L84): Có bao nhiêu cốc NẶNG HƠN (nhiều nước hơn) cốc #1?`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex items-end justify-center gap-2 bg-[#F8FAFC] border-2 border-[#7DD3FC] rounded-2xl p-3 shadow-inner">
                            ${levels.map((lv, idx) => {
                                const isRef = idx === 0;
                                const isHeavier = !isRef && lv > refLvl;
                                return `
                                    <div class="flex flex-col items-center gap-1">
                                        <div class="w-10 h-16 rounded-b-xl border-2 ${isRef ? 'border-[#F59E0B] ring-2 ring-[#FDE047]' : (solved && isHeavier ? 'border-[#22C55E] ring-2 ring-[#86EFAC]' : 'border-[#64748B]')} bg-white relative overflow-hidden">
                                            <div style="height:${lv}%" class="absolute bottom-0 left-0 right-0 ${isRef ? 'bg-[#FBBF24]/70' : 'bg-[#38BDF8]/80'}"></div>
                                        </div>
                                        <span class="text-[10px] font-bold ${isRef ? 'text-[#B45309]' : 'text-[#475569]'}">${isRef ? 'Mẫu' : `#${idx + 1}`}</span>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    `;
                    ctx.setKeypad(ctx.singleAnswerMode ? [heavierCount] : [1, 2, 3, 4, 5], (picked, btn) => {
                        if (picked === heavierCount) {
                            solved = true;
                            btn.classList.add('correct-pick');
                            renderCups();
                            ctx.onSolved({ answerNum: heavierCount, forceSkipTrace: true, speech: `Chính xác! Có ${heavierCount} chiếc cốc nặng hơn cốc mẫu!`, banner: `💧🌟 Đúng rồi! Có ${heavierCount} cốc nhiều nước hơn cốc mẫu!` });
                        } else {
                            ctx.onMistake({ banner: `💧 So mực nước của 5 cốc phía sau xem có mấy cốc CAO HƠN mực nước cốc Mẫu nhé!`, wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderCups, revealSolvedState() { solved = true; renderCups(); } };
            }

            const PAIRS = [
                { heavy: { e: '🏀', name: 'Quả bóng rổ', deg: 44 }, light: { e: '🎈', name: 'Quả bóng bay', deg: -42 } },
                { heavy: { e: '🍉', name: 'Quả dưa hấu', deg: 52 }, light: { e: '🐞', name: 'Chú bọ rùa', deg: -48 } },
                { heavy: { e: '📚', name: 'Chồng sách', deg: 46 }, light: { e: '🪶', name: 'Chiếc lông vũ', deg: -46 } },
                { heavy: { e: '🧱', name: 'Viên gạch', deg: 50 }, light: { e: '🧸', name: 'Gấu bông mềm', deg: -25 } },
                { heavy: { e: '🎃', name: 'Quả bí ngô', deg: 48 }, light: { e: '🍓', name: 'Quả dâu tây', deg: -44 } }
            ];
            const pr = PAIRS[Math.abs(seed) % PAIRS.length];

            if (subMode === 'balance_scale_place') {
                // Lesson 92 tr.185: Cân đòn bập bênh nghiêng hẳn 1 bên xuống thấp — vật nào nằm ở đĩa THẤP hơn (nặng hơn)?
                const tiltLeft = seed % 2 === 0;
                const opts = ExerciseRegistry.seededShuffle([
                    { id: 'heavy', e: pr.heavy.e, name: pr.heavy.name },
                    { id: 'light', e: pr.light.e, name: pr.light.name }
                ], seed + 7);
                let solved = false;

                function renderBalance() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Cân bập bênh đang nghiêng mạnh xuống đĩa bên ${tiltLeft ? 'trái' : 'phải'}! Vật nào NẶNG HƠN nên đặt vào đĩa bị trĩu xuống?`);
                    ctx.setFeedback(`⚖️ Cân đòn bập bênh (L92): Chọn vật NẶNG HƠN đặt vào đĩa trĩu xuống thấp!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[420px] flex flex-col items-center gap-2 px-1">
                            ${MathKWidgets.buildBalanceScaleSVG(
                                solved ? (tiltLeft ? pr.heavy.e : pr.light.e) : (tiltLeft ? '⬇️?' : pr.light.e),
                                solved ? (tiltLeft ? pr.light.e : pr.heavy.e) : (tiltLeft ? pr.light.e : '⬇️?'),
                                tiltLeft ? -1 : 1,
                                { width: 220 }
                            )}
                            <div class="grid grid-cols-2 gap-3 w-full max-w-[320px]">
                                ${opts.map(o => `
                                    <button type="button" data-bal="${o.id}"
                                        class="py-2 px-3 rounded-2xl border-[3px] flex items-center justify-center gap-2 font-bold text-xs sm:text-sm transition active:scale-95 ${
                                            (solved || ctx.singleAnswerMode) && o.id === 'heavy' ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-white border-[#FDBA74] text-[#9A3412]'
                                        }"><span class="text-2xl">${o.e}</span><span>${o.name}</span></button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-bal]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (btn.dataset.bal === 'heavy') {
                                solved = true;
                                renderBalance();
                                ctx.onSolved({ forceSkipTrace: true, speech: `Đúng rồi! ${pr.heavy.name} nặng hơn nên kéo đĩa cân xuống thấp!`, banner: `⚖️🌟 Chuẩn xác! ${pr.heavy.name} nặng hơn!` });
                            } else {
                                ctx.onMistake({ banner: `⚖️ Vật NẶNG HƠN mới kéo đĩa cân đi xuống thấp nhé!`, wrongBtnEl: btn });
                            }
                        });
                    });
                }
                return { render: renderBalance, revealSolvedState() { solved = true; renderBalance(); } };
            }

            // 10.3A — 2 Cân bàn kim chỉ (L84 & Duel)
            const askHeavy = seed % 2 === 0;
            const cards = ExerciseRegistry.seededShuffle([
                { id: 'heavy', ...pr.heavy },
                { id: 'light', ...pr.light }
            ], seed + 13);
            const expectedId = askHeavy ? 'heavy' : 'light';
            let solved = false;

            function renderDialPair() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Nhìn kim chỉ trên 2 chiếc cân bàn nhé! Vật nào ${askHeavy ? 'NẶNG HƠN' : 'NHẸ HƠN'}?`);
                ctx.setFeedback(`⚖️ Cân bàn (L84): Chạm vào vật ${askHeavy ? 'NẶNG HƠN (kim quay mạnh hơn)' : 'NHẸ HƠN'}!`, 'normal');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[400px] grid grid-cols-2 gap-3 px-1">
                        ${cards.map(c => {
                            const hi = (solved || ctx.singleAnswerMode) && c.id === expectedId;
                            return `
                                <button type="button" data-wt="${c.id}"
                                    class="p-2 rounded-2xl border-[3px] flex flex-col items-center transition active:scale-95 ${
                                        hi ? 'bg-[#DCFCE7] border-[#22C55E] scale-105 shadow-md' : 'bg-white border-[#CBD5E1] hover:border-[#38BDF8]'
                                    }">
                                    ${MathKWidgets.buildDialScaleSVG(c.deg, c.e, c.name, { size: ctx.compact ? 94 : 112, highlight: hi })}
                                    <span class="text-xs font-bold text-[#334155] mt-0.5">${c.name}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-wt]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        if (btn.dataset.wt === expectedId) {
                            solved = true;
                            renderDialPair();
                            const win = cards.find(c => c.id === expectedId);
                            ctx.onSolved({ forceSkipTrace: true, speech: `Chính xác! ${win.name} ${askHeavy ? 'nặng hơn' : 'nhẹ hơn'}!`, banner: `⚖️🌟 Chuẩn xác! ${win.name} ${askHeavy ? 'nặng hơn' : 'nhẹ hơn'}!` });
                        } else {
                            ctx.onMistake({ banner: `⚖️ Nhìn kim đỏ trên mặt cân: vật nặng hơn đẩy kim quay sang phải mạnh hơn nhé!`, wrongBtnEl: btn });
                        }
                    });
                });
            }
            return { render: renderDialPair, revealSolvedState() { solved = true; renderDialPair(); } };
        }
    });

    /* =====================================================================
     * 5. EVEN AND ODD — SỐ CHẴN & SỐ LẺ (L85, L86, L97, L119, L120)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'even_and_odd',
        unit: 3,
        stages: [10, 11],
        icon: '🦉',
        shortTag: '🦉 Số Chẵn – Lẻ',
        title: 'Số Chẵn & Số Lẻ (Cú & Hòm thư)',
        subtitle: 'Tận cùng 0,2,4,6,8 (Chẵn) vs 1,3,5,7,9 (Lẻ)',
        desc: '🦉 Số Chẵn & Lẻ (Lessons 85, 86, 119): Chọn hòm thư Chẵn/Lẻ (cả số 2 chữ số), chia cặp Cú Chẵn–Cú Lẻ và giải phép cộng trên Đường Xương Rồng!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const hint = ctx.task.subModeHint || null;
            const subMode = hint || (ctx.compact
                ? 'even_odd_owls'
                : ['even_odd_sort', 'even_odd_owls', 'cactus_road'][seed % 3]);

            if (subMode === 'even_odd_sort') {
                // Lesson 85 tr.170–171 & Assessment L119 ([8,6,5,10,0,12,2,3]) / L120 ([9,8,2,12,10,3,5,7])
                const wantEven = ctx.task.forceEven !== undefined ? Boolean(ctx.task.forceEven) : (seed % 2 === 0);
                const nums = Array.isArray(ctx.task.customNums)
                    ? ctx.task.customNums
                    : (wantEven ? [8, 3, 2, 12, 0, 10, 5, 6] : [1, 2, 13, 24, 33, 0, 6, 19]);
                const targets = nums.filter(n => (n % 2 === 0) === wantEven);
                const pickedSet = new Set(ctx.singleAnswerMode ? targets : []);
                let solved = false;

                function renderSortEO() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(wantEven
                        ? 'Số CHẴN tận cùng bằng 0, 2, 4, 6 hoặc 8! Hãy chạm chọn TẤT CẢ các số CHẴN nhé!'
                        : 'Số LẺ tận cùng bằng 1, 3, 5, 7 hoặc 9! Hãy chạm chọn TẤT CẢ các số LẺ nhé!');
                    ctx.setFeedback(
                        wantEven
                            ? `📬 Chọn tất cả SỐ CHẴN (tận cùng 0,2,4,6,8) — đã chọn ${pickedSet.size}/${targets.length}!`
                            : `📬 Chọn tất cả SỐ LẺ (tận cùng 1,3,5,7,9) — đã chọn ${pickedSet.size}/${targets.length}!`,
                        'normal'
                    );
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="text-[11px] font-bold px-3 py-0.5 rounded-full ${wantEven ? 'bg-[#DBEAFE] text-[#1D4ED8] border border-[#93C5FD]' : 'bg-[#FCE7F3] text-[#BE185D] border border-[#F9A8D4]'}">
                                💡 ${wantEven ? 'Chẵn: 0, 2, 4, 6, 8' : 'Lẻ: 1, 3, 5, 7, 9'} (${pickedSet.size}/${targets.length})
                            </div>
                            <div class="w-full grid grid-cols-4 gap-2">
                                ${nums.map((n, i) => {
                                    const on = pickedSet.has(n);
                                    return `
                                        <button type="button" data-eon="${n}" data-ei="${i}"
                                            class="h-13 rounded-2xl border-[3px] font-num text-2xl transition active:scale-90 shadow-sm ${
                                                on ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-white border-[#CBD5E1] text-[#1E293B] hover:border-[#3B82F6]'
                                            }">${on ? '✓' + n : n}</button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-eon]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || solved) return;
                            const n = Number(btn.dataset.eon);
                            if (pickedSet.has(n)) return;
                            if ((n % 2 === 0) === wantEven) {
                                pickedSet.add(n);
                                SoundFX.playCountChime(pickedSet.size + 4);
                                renderSortEO();
                                if (pickedSet.size === targets.length) {
                                    solved = true;
                                    ctx.onSolved({
                                        forceSkipTrace: true,
                                        speech: `Xuất sắc! Bé đã chọn đúng toàn bộ các số ${wantEven ? 'chẵn' : 'lẻ'}!`,
                                        banner: `📬🌟 Tuyệt đỉnh! Tìm đủ ${targets.length} số ${wantEven ? 'CHẴN' : 'LẺ'}!`
                                    });
                                }
                            } else {
                                ctx.onMistake({
                                    banner: `📬 Số ${n} tận cùng bằng ${n % 10}, nên đó là số ${n % 2 === 0 ? 'CHẴN' : 'LẺ'} rồi!`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                    if (ctx.singleAnswerMode) {
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="eoOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Tiếp tục!</button></div>`, (b) => {
                            b.querySelector('[data-act="eoOk"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                        });
                    }
                }
                return { render: renderSortEO, revealSolvedState() { targets.forEach(n => pickedSet.add(n)); solved = true; renderSortEO(); } };
            }

            if (subMode === 'cactus_road') {
                // Lesson 86 tr.172: Đường Xương Rồng — tính tổng rồi chọn CHẴN hay LẺ!
                const eqs = [[3, 2], [4, 1], [2, 2], [5, 1], [1, 2], [4, 4], [3, 4], [5, 3]];
                const [a, b] = eqs[Math.abs(seed) % eqs.length];
                const sum = a + b;
                const isEven = sum % 2 === 0;
                ctx.setAnswerNum(sum);
                let solved = false;

                function renderCactus() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Đường Xương Rồng: Tính ${a} cộng ${b} bằng mấy, rồi cho biết kết quả đó là SỐ CHẴN hay SỐ LẺ nhé!`);
                    ctx.setFeedback(`🌵 Đường Xương Rồng (L86): Kết quả của ${a} + ${b} là SỐ CHẴN hay SỐ LẺ?`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[400px] flex flex-col items-center gap-3 px-1">
                            <div class="px-6 py-3 rounded-2xl bg-[#FFFBEB] border-2 border-[#F59E0B] font-num text-3xl sm:text-4xl text-[#92400E] shadow-sm">
                                ${a} + ${b} = <span class="${solved ? 'text-[#15803D]' : 'text-[#EA580C]'}">${solved ? sum : '?'}</span>
                            </div>
                            <div class="grid grid-cols-2 gap-3 w-full max-w-[300px]">
                                <button type="button" data-ceo="even" class="py-2.5 rounded-2xl border-[3px] font-bold text-sm transition active:scale-95 ${
                                    (solved || ctx.singleAnswerMode) && isEven ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-[#EFF6FF] border-[#60A5FA] text-[#1D4ED8]'
                                }">🦉 SỐ CHẴN</button>
                                <button type="button" data-ceo="odd" class="py-2.5 rounded-2xl border-[3px] font-bold text-sm transition active:scale-95 ${
                                    (solved || ctx.singleAnswerMode) && !isEven ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-[#FCE7F3] border-[#F472B6] text-[#BE185D]'
                                }">🦉 SỐ LẺ</button>
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-ceo]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const pickEven = btn.dataset.ceo === 'even';
                            if (pickEven === isEven) {
                                solved = true;
                                renderCactus();
                                ctx.onSolved({ answerNum: sum, forceSkipTrace: true, speech: `Chính xác! ${a} cộng ${b} bằng ${sum}, là số ${isEven ? 'chẵn' : 'lẻ'}!`, banner: `🌵🦉🌟 Đúng rồi! ${a} + ${b} = ${sum} (${isEven ? 'CHẴN' : 'LẺ'})!` });
                            } else {
                                ctx.onMistake({ banner: `🌵 Tính kỹ ${a} + ${b} = ${sum} nhé! Số ${sum} nằm trong nhóm Chẵn hay Lẻ?`, wrongBtnEl: btn });
                            }
                        });
                    });
                }
                return { render: renderCactus, revealSolvedState() { solved = true; renderCactus(); } };
            }

            // 10.4B — Cú Chẵn & Cú Lẻ (L86 tr.173 & Duel): Xếp cặp 2-2 minh họa trực quan!
            const n = 2 + (Math.abs(seed * 3) % 8); // 2..9
            const isEven = n % 2 === 0;
            const critter = ['🐞', '🍎', '🐝', '🍓'][Math.abs(seed) % 4];
            ctx.setAnswerNum(n);
            let solved = false;

            function renderOwls() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Đếm xem hộp có ${n} hình — khi chia từng đôi một có vừa khít không? Chọn Cú Chẵn hay Cú Lẻ nhé!`);
                ctx.setFeedback(`🦉 Cú Chẵn & Cú Lẻ (L86): Số ${n} là CHẴN (vừa đôi) hay LẺ (dư 1)?`, 'normal');

                // Khi trả lời đúng hoặc ở singleAnswerMode, đóng khung từng đôi 2-2 cực trực quan!
                let visualHTML = '';
                if (solved || ctx.singleAnswerMode) {
                    const pairCount = Math.floor(n / 2);
                    for (let p = 0; p < pairCount; p++) {
                        visualHTML += `<span class="px-1.5 py-0.5 rounded-xl bg-[#DCFCE7] border border-[#22C55E] text-xl">${critter}${critter}</span>`;
                    }
                    if (!isEven) {
                        visualHTML += `<span class="px-1.5 py-0.5 rounded-xl bg-[#FEE2E2] border-2 border-[#EF4444] text-xl">${critter} <small class="text-[10px] font-bold text-[#DC2626]">dư 1!</small></span>`;
                    }
                } else {
                    visualHTML = Array.from({ length: n }, () => `<span class="text-2xl">${critter}</span>`).join('');
                }

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[420px] flex flex-col items-center gap-2.5 px-1">
                        <div class="w-full bg-[#FFFBEB] border-2 border-[#FCD34D] rounded-2xl p-2.5 flex items-center justify-center gap-1.5 flex-wrap shadow-inner">
                            ${visualHTML}
                            <span class="ml-2 px-2.5 py-0.5 rounded-xl bg-white border-2 border-[#F59E0B] font-num text-xl text-[#92400E]">${n}</span>
                        </div>
                        <div class="grid grid-cols-2 gap-3 w-full max-w-[320px]">
                            <button type="button" data-owl="even" class="py-2 rounded-2xl border-[3px] font-bold text-sm transition active:scale-95 ${
                                (solved || ctx.singleAnswerMode) && isEven ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-[#EFF6FF] border-[#60A5FA] text-[#1D4ED8]'
                            }">🦉 Cú CHẴN (vừa đôi)</button>
                            <button type="button" data-owl="odd" class="py-2 rounded-2xl border-[3px] font-bold text-sm transition active:scale-95 ${
                                (solved || ctx.singleAnswerMode) && !isEven ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-[#FCE7F3] border-[#F472B6] text-[#BE185D]'
                            }">🦉 Cú LẺ (dư 1)</button>
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-owl]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        if ((btn.dataset.owl === 'even') === isEven) {
                            solved = true;
                            renderOwls();
                            ctx.onSolved({
                                answerNum: n,
                                forceSkipTrace: true,
                                speech: isEven ? `Đúng rồi! ${n} chia đôi vừa khít từng cặp — là số chẵn!` : `Chính xác! ${n} chia cặp bị dư 1 — là số lẻ!`,
                                banner: `🦉🌟 Tuyệt vời! Số ${n} là số ${isEven ? 'CHẴN' : 'LẺ'}!`
                            });
                        } else {
                            ctx.onMistake({ banner: `🦉 Thử ghép từng cặp 2–2 xem ${n} có vừa khít (Chẵn) hay dư 1 (Lẻ) nhé!`, wrongBtnEl: btn });
                        }
                    });
                });
            }
            return { render: renderOwls, revealSolvedState() { solved = true; renderOwls(); } };
        }
    });

    /* =====================================================================
     * 6. DOUBLES ADDITION — CỘNG GẤP ĐÔI 1+1 ĐẾN 4+4 (+5+5) (L88, L91, L119)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'doubles_addition',
        unit: 3,
        stages: [10],
        icon: '👯',
        shortTag: '👯 Cộng Gấp Đôi',
        title: 'Phép cộng Gấp đôi (1+1 → 4+4)',
        subtitle: 'Nhân đôi hình ảnh & Đường phố Gấp đôi dọc/ngang (L88)',
        desc: '👯 Cộng gấp đôi (Lessons 88, 91, 119): Ghi nhớ siêu nhanh 1+1=2, 2+2=4, 3+3=6, 4+4=8 và 5+5=10 qua nút Gấp đôi tức thì và phép cộng dọc!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 1,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const hint = ctx.task.subModeHint || null;
            const k = Array.isArray(ctx.task.customPair)
                ? Number(ctx.task.customPair[0])
                : [1, 2, 3, 4, 2, 3, 4, 5][Math.abs(seed) % 8];
            const sum = k + k;
            ctx.setAnswerNum(sum);

            const isVertical = hint === 'doubles_vertical' || ctx.compact || (seed % 2 === 1);
            let doubled = ctx.singleAnswerMode || isVertical;
            let solved = false;
            const emoji = ['🐠', '🦋', '🚗', '🍓', '⭐'][Math.abs(seed) % 5];

            function renderDouble() {
                ctx.setQuestionSpeech(`Phép cộng gấp đôi: ${k} cộng ${k} bằng mấy?`);
                ctx.setFeedback(
                    isVertical
                        ? `👯 Cộng gấp đôi đặt tính dọc (L88): ${k} + ${k} = ?`
                        : `👯 Cộng gấp đôi (L88): Bấm ✨ Gấp đôi xem ${k} + ${k} bằng mấy nhé!`,
                    'normal'
                );

                ctx.stageEl.innerHTML = isVertical
                    ? `<div class="flex items-center justify-center gap-5">
                           ${!ctx.task.noDominoHint && k <= 6 ? MathKWidgets.buildDominoSVG(k, k, { horizontal: false, size: ctx.compact ? 84 : 104 }) : ''}
                           <div class="bg-white border-2 border-[#EC4899] rounded-2xl px-5 py-2 shadow-sm flex flex-col items-end font-num text-3xl sm:text-4xl leading-tight min-w-[96px]">
                               <span class="text-[#2563EB] pr-1">${k}</span>
                               <div class="flex items-center justify-between w-full border-b-[3px] border-[#1E293B] pb-1">
                                   <span class="text-[#EA580C] text-2xl">+</span>
                                   <span class="text-[#DB2777] pr-1">${k}</span>
                               </div>
                               <span class="mt-1 px-2 rounded-xl border-2 ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-dashed border-[#EAB308] text-[#B45309]'}">${solved ? sum : '?'}</span>
                           </div>
                       </div>`
                    : `<div class="w-full max-w-[420px] flex flex-col items-center gap-2 px-1">
                           <div class="w-full grid grid-cols-2 gap-2.5">
                               <div class="bg-[#EFF6FF] border-2 border-[#60A5FA] rounded-2xl p-2.5 flex flex-wrap justify-center gap-1 text-2xl">${Array.from({ length: k }, () => `<span>${emoji}</span>`).join('')}</div>
                               <div class="rounded-2xl p-2.5 flex flex-wrap justify-center gap-1 text-2xl border-2 ${doubled ? 'bg-[#FFF0F5] border-[#EC4899]' : 'bg-[#F8FAFC] border-dashed border-[#CBD5E1]'}">
                                   ${doubled ? Array.from({ length: k }, () => `<span>${emoji}</span>`).join('') : '<span class="text-xs font-bold text-[#94A3B8] self-center">Chờ gấp đôi...</span>'}
                               </div>
                           </div>
                           <div class="font-num text-2xl sm:text-3xl text-[#1E293B]">
                               ${k} + ${k} = <span class="${solved ? 'text-[#15803D]' : 'text-[#EA580C]'}">${solved ? sum : '?'}</span>
                           </div>
                       </div>`;

                if (!isVertical && !doubled) {
                    ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="dblGo" class="px-4 py-1.5 rounded-2xl bg-[#FCE7F3] border-2 border-[#EC4899] text-[#BE185D] font-bold text-xs sm:text-sm">✨ Gấp đôi (×2)!</button></div>`, (b) => {
                        b.querySelector('[data-act="dblGo"]').addEventListener('click', () => { doubled = true; SoundFX.playCountChime(7); renderDouble(); });
                    });
                } else {
                    ctx.setActionBar('');
                }

                const choices = ctx.singleAnswerMode ? [sum] : ExerciseRegistry.buildSmartChoices(sum, [2, 4, 6, 8, 10], 5, 1, 12);
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === sum) {
                        doubled = true;
                        solved = true;
                        btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                        renderDouble();
                        ctx.onSolved({ answerNum: sum, speech: `Siêu nhanh! Gấp đôi ${k} cộng ${k} bằng ${sum}!`, banner: `👯🌟 Chuẩn xác! ${k} + ${k} = ${sum}!` });
                    } else {
                        ctx.onMistake({ banner: `👯 Đếm 2 nhóm bằng nhau, mỗi nhóm ${k} cái nhé!`, wrongBtnEl: btn });
                    }
                });
            }
            return { render: renderDouble, revealSolvedState() { doubled = true; solved = true; renderDouble(); } };
        }
    });

    /* =====================================================================
     * 7. COINS & MONEY — TIỀN XU 1 / 5 / 10 (SONG NGỮ VN / US) (L89, L95, L102, L116)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'coins_money',
        unit: 3,
        stages: [10, 11, 13],
        icon: '🪙',
        shortTag: '🪙 Tiền xu (1/5/10)',
        title: 'Tiền xu & Quầy nước chanh',
        subtitle: 'Nhận diện, đổi xu, đếm cách 5/10 & trả tiền (VN / US)',
        desc: '🪙 Tiền xu (Lessons 89, 95, 102, 116): Học giá trị 1, 5, 10 xu (chuyển đổi mượt Xu Vương Quốc VN ↔ Penny/Nickel/Dime Mỹ), quy đổi xu và mua đồ quầy nước chanh!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const stageId = ctx.task.stageId || '';
            const hint = ctx.task.subModeHint || null;
            const allowDime = stageId !== 'u3_s10'; // Chặng 10 học 1 & 5; từ Chặng 11 thêm 10!
            const subMode = hint || (ctx.compact
                ? (seed % 2 === 0 ? 'coin_identify' : 'coin_skip_count')
                : (stageId === 'u3_s13'
                    ? 'coin_pay_shop'
                    : ['coin_identify', 'coin_trade', 'coin_skip_count', 'coin_pay_shop'][seed % 4]));

            if (subMode === 'coin_identify') {
                const denomPool = allowDime ? [1, 5, 10] : [1, 5];
                const targetVal = denomPool[Math.abs(seed) % denomPool.length];
                const meta = MathKWidgets.getCoinMeta(targetVal);
                const opts = ExerciseRegistry.seededShuffle([1, 5, 10], seed + 7);
                let solved = false;

                function renderId() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Hãy chạm vào đồng ${meta.name} có giá trị bằng ${meta.unitText} nhé!`);
                    ctx.setFeedback(`🪙 Nhận diện đồng xu: Chạm vào đồng ${meta.name}!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[400px] flex items-center justify-center gap-3 px-1">
                            ${opts.map(v => {
                                const hi = (solved || ctx.singleAnswerMode) && v === targetVal;
                                return `
                                    <button type="button" data-cid="${v}"
                                        class="p-2.5 rounded-2xl border-[3px] transition active:scale-95 ${
                                            hi ? 'bg-[#DCFCE7] border-[#22C55E] scale-110 shadow-md' : 'bg-white border-[#CBD5E1] hover:border-[#F59E0B]'
                                        }">
                                        ${MathKWidgets.buildCoinSVG(v, { size: 58, showLabel: false })}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-cid]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const v = Number(btn.dataset.cid);
                            if (v === targetVal) {
                                solved = true;
                                renderId();
                                ctx.onSolved({ answerNum: targetVal, forceSkipTrace: true, speech: `Đúng rồi! Đó là ${meta.name}!`, banner: `🪙🌟 Chính xác! ${meta.name}!` });
                            } else {
                                const pickedMeta = MathKWidgets.getCoinMeta(v);
                                ctx.onMistake({ banner: `🪙 Đó là ${pickedMeta.name}! Bé tìm đồng ${meta.name} nhé!`, wrongBtnEl: btn });
                            }
                        });
                    });
                }
                return { render: renderId, revealSolvedState() { solved = true; renderId(); } };
            }

            if (subMode === 'coin_trade') {
                // Lesson 89 (5x1 = 5) & Lesson 95 (10x1 = 10 hoặc 2x5 = 10)
                const trades = allowDime
                    ? [
                        { fromVal: 1, count: 5, toVal: 5, label: '5 đồng 1 = 1 đồng 5' },
                        { fromVal: 5, count: 2, toVal: 10, label: '2 đồng 5 = 1 đồng 10' },
                        { fromVal: 1, count: 10, toVal: 10, label: '10 đồng 1 = 1 đồng 10' }
                    ]
                    : [{ fromVal: 1, count: 5, toVal: 5, label: '5 đồng 1 = 1 đồng 5' }];
                const tr = trades[Math.abs(seed) % trades.length];
                const fromMeta = MathKWidgets.getCoinMeta(tr.fromVal);
                const toMeta = MathKWidgets.getCoinMeta(tr.toVal);
                let traded = ctx.singleAnswerMode;

                function renderTrade() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Bên trái có ${tr.count} đồng ${fromMeta.shortName}. Có thể đổi lấy 1 đồng xu nào có giá trị bằng hệt như vậy?`);
                    ctx.setFeedback(`🔄 Quy đổi xu (L89/L95): ${tr.count} × ${fromMeta.unitText} đổi lấy 1 đồng xu nào?`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] flex flex-col items-center gap-2.5 px-1">
                            <div class="w-full bg-[#FFFBEB] border-2 border-[#FCD34D] rounded-2xl p-2 flex flex-wrap items-center justify-center gap-1 shadow-inner">
                                ${Array.from({ length: tr.count }, () => MathKWidgets.buildCoinSVG(tr.fromVal, { size: 36, showLabel: false })).join('')}
                                <span class="font-num text-xl text-[#EA580C] mx-1">= 1 × ?</span>
                            </div>
                            <div class="flex items-center justify-center gap-3">
                                ${[1, 5, 10].map(v => `
                                    <button type="button" data-ctrd="${v}"
                                        class="p-2 rounded-2xl border-[3px] transition active:scale-95 ${
                                            traded && v === tr.toVal ? 'bg-[#DCFCE7] border-[#22C55E] scale-110' : 'bg-white border-[#CBD5E1] hover:border-[#F59E0B]'
                                        }">
                                        ${MathKWidgets.buildCoinSVG(v, { size: 52, showLabel: true })}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-ctrd]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (Number(btn.dataset.ctrd) === tr.toVal) {
                                traded = true;
                                renderTrade();
                                ctx.onSolved({ answerNum: tr.toVal, forceSkipTrace: true, speech: `Xuất sắc! ${tr.count} đồng ${fromMeta.shortName} đổi được 1 đồng ${toMeta.name}!`, banner: `🔄🪙🌟 Chuẩn xác! ${tr.count} × ${fromMeta.unitText} = ${toMeta.unitText}!` });
                            } else {
                                ctx.onMistake({ banner: `🔄 Cộng tổng ${tr.count} đồng bên trên xem bằng mấy (${tr.toVal}) nhé!`, wrongBtnEl: btn });
                            }
                        });
                    });
                }
                return { render: renderTrade, revealSolvedState() { traded = true; renderTrade(); } };
            }

            if (subMode === 'coin_pay_shop') {
                // Lesson 89 (mua quả 2..5) & Lesson 116 (Quầy nước chanh 4, 6, 7, 10, 11, 15)
                const goods = allowDime
                    ? [
                        { name: 'Ly nước chanh mát 🍋', price: 6 },
                        { name: 'Ly nước chanh lớn 🥤', price: 10 },
                        { name: 'Bánh quy mật ong 🍪', price: 7 },
                        { name: 'Hộp dâu & chanh 🍓', price: 11 },
                        { name: 'Combo tiệc chanh 🍋🥤', price: 15 }
                    ]
                    : [
                        { name: 'Quả dâu tây 🍓', price: 3 },
                        { name: 'Chùm việt quất 🫐', price: 4 },
                        { name: 'Quả mâm xôi 🍇', price: 2 },
                        { name: 'Hộp dâu đen 🍒', price: 5 }
                    ];
                const item = goods[Math.abs(seed) % goods.length];
                const trayCoins = [];
                if (ctx.singleAnswerMode) {
                    let rem = item.price;
                    while (rem >= 10 && allowDime) { trayCoins.push(10); rem -= 10; }
                    while (rem >= 5) { trayCoins.push(5); rem -= 5; }
                    while (rem >= 1) { trayCoins.push(1); rem -= 1; }
                }
                let solved = false;
                const getSum = () => trayCoins.reduce((a, b) => a + b, 0);
                const availDenoms = allowDime ? [1, 5, 10] : [1, 5];
                const unitLbl = MathKWidgets.getCoinLocale() === 'us_original' ? '¢' : ' xu';

                function renderShop() {
                    ctx.hideKeypad();
                    const cur = getSum();
                    ctx.setQuestionSpeech(`Mua ${item.name} có giá ${item.price} ${unitLbl === '¢' ? 'xu' : 'xu'}! Chạm đồng xu ở dưới bỏ lên đĩa sao cho đủ đúng ${item.price} rồi bấm Trả tiền nhé!`);
                    ctx.setFeedback(`🍋 Quầy hàng (L89/L116): Giá ${item.price}${unitLbl} • Đĩa đang có: ${cur}${unitLbl}!`, cur === item.price ? 'encourage' : 'normal');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="w-full flex items-center justify-between gap-2 bg-[#FFFBEB] border-2 border-[#F59E0B] rounded-2xl px-3 py-1.5">
                                <span class="text-sm font-bold text-[#78350F]">${item.name}</span>
                                <span class="px-3 py-0.5 rounded-xl bg-[#FEF08A] border border-[#CA8A04] font-num text-lg text-[#854D0E]">Giá: ${item.price}${unitLbl}</span>
                            </div>
                            <div class="w-full min-h-[60px] bg-white border-2 ${cur === item.price ? 'border-[#22C55E] bg-[#F0FDF4]' : 'border-dashed border-[#94A3B8]'} rounded-2xl p-2 flex flex-wrap items-center justify-center gap-1">
                                ${trayCoins.length ? trayCoins.map(v => MathKWidgets.buildCoinSVG(v, { size: 36, showLabel: false })).join('') : '<span class="text-xs font-bold text-[#94A3B8]">Đĩa thanh toán (chạm xu bên dưới để thêm)</span>'}
                            </div>
                            <div class="flex items-center justify-center gap-2.5">
                                ${availDenoms.map(v => `
                                    <button type="button" data-addcoin="${v}" class="p-1.5 px-2.5 rounded-2xl border-2 bg-white border-[#CBD5E1] hover:border-[#F59E0B] active:scale-95 transition flex items-center gap-1">
                                        <span>➕</span>${MathKWidgets.buildCoinSVG(v, { size: 38, showLabel: true })}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-addcoin]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || solved) return;
                            if (trayCoins.length >= 12) return;
                            trayCoins.push(Number(btn.dataset.addcoin));
                            SoundFX.playCountChime(Math.min(10, trayCoins.length + 2));
                            renderShop();
                        });
                    });
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            <button type="button" data-act="shClr" class="px-3 py-1.5 rounded-2xl bg-white border-2 border-[#CBD5E1] text-[#475569] font-bold text-xs">🔄 Bỏ hết</button>
                            <button type="button" data-act="shPay" class="btn-candy-green px-4 py-1.5 rounded-2xl text-white font-bold text-xs sm:text-sm">✅ Trả tiền (${cur}${unitLbl})!</button>
                        </div>
                    `, (bar) => {
                        bar.querySelector('[data-act="shClr"]').addEventListener('click', () => { trayCoins.length = 0; renderShop(); });
                        bar.querySelector('[data-act="shPay"]').addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (cur === item.price) {
                                solved = true;
                                renderShop();
                                ctx.onSolved({ answerNum: item.price, forceSkipTrace: true, speech: `Tuyệt vời! Đủ đúng ${item.price} xu mua ${item.name} rồi!`, banner: `🪙🍋🌟 Thanh toán chuẩn xác ${item.price}${unitLbl}!` });
                            } else {
                                ctx.onMistake({
                                    banner: cur < item.price
                                        ? `🪙 Đang có ${cur}${unitLbl}, còn thiếu ${item.price - cur}${unitLbl} nữa nhé!`
                                        : `🪙 Đang thừa mất rồi (${cur}${unitLbl} > ${item.price}${unitLbl}), bấm 🔄 Bỏ hết xếp lại nhé!`
                                });
                            }
                        });
                    });
                }
                return { render: renderShop, revealSolvedState() { trayCoins.length = 0; let r = item.price; while (r >= 10 && allowDime) { trayCoins.push(10); r -= 10; } while (r >= 5) { trayCoins.push(5); r -= 5; } while (r >= 1) { trayCoins.push(1); r -= 1; } solved = true; renderShop(); } };
            }

            // 10.6C — Đếm tổng nhóm đồng xu đồng loại (cách 1 / 5 / 10 — Duel & Adventure)
            const denom = allowDime ? [1, 5, 10][Math.abs(seed) % 3] : [1, 5][Math.abs(seed) % 2];
            const count = denom === 1 ? (3 + (Math.abs(seed) % 5)) : (2 + (Math.abs(seed) % 4));
            const total = denom * count;
            ctx.setAnswerNum(total);
            let tappedCount = 0;
            let solved = false;
            const dMeta = MathKWidgets.getCoinMeta(denom);

            function renderSkipCoin() {
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Đếm tổng số tiền của ${count} đồng ${dMeta.shortName} (mỗi đồng ${dMeta.unitText})! Chạm từng đồng xu để đếm cách ${denom} nhé!`);
                ctx.setFeedback(`🪙 Đếm tiền xu cách ${denom}: ${count} đồng ${dMeta.shortName} = bao nhiêu?`, 'normal');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[430px] flex flex-col items-center gap-2 px-1">
                        <div class="flex flex-wrap items-center justify-center gap-2 bg-[#FFFBEB] border-2 border-[#FCD34D] rounded-2xl p-2.5 w-full shadow-inner">
                            ${Array.from({ length: count }, (_, i) => `
                                <button type="button" data-scoin="${i + 1}" class="flex flex-col items-center transition active:scale-90 ${i < tappedCount ? 'scale-105' : ''}">
                                    ${MathKWidgets.buildCoinSVG(denom, { size: ctx.compact ? 42 : 50, showLabel: false })}
                                    <span class="text-[11px] font-num ${i < tappedCount ? 'text-[#15803D] font-bold' : 'text-transparent'}">${(i + 1) * denom}</span>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-scoin]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const idx = Number(btn.dataset.scoin);
                        tappedCount = Math.max(tappedCount, idx);
                        SoundFX.playCountChime(Math.min(10, idx + 2));
                        if (ctx.scope === 'adventure') speakVietnamese(`${idx * denom}`);
                        renderSkipCoin();
                    });
                });
                const step = denom;
                const choices = ctx.singleAnswerMode
                    ? [total]
                    : ExerciseRegistry.seededShuffle(
                        Array.from(new Set([total, Math.max(1, total - step), total + step, count === total ? total + 2 : count, total + step * 2])).slice(0, 4),
                        seed + 19
                    );
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === total) {
                        tappedCount = count;
                        solved = true;
                        btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                        renderSkipCoin();
                        ctx.onSolved({ answerNum: total, forceSkipTrace: true, speech: `Chính xác! Tổng cộng là ${total} xu!`, banner: `🪙🌟 Đúng rồi! Tổng cộng ${total} ${MathKWidgets.getCoinLocale() === 'us_original' ? '¢' : 'xu'}!` });
                    } else {
                        ctx.onMistake({ banner: `🪙 Chạm từng đồng xu đếm nhảy cách ${denom} nhé!`, wrongBtnEl: btn });
                    }
                });
            }
            return { render: renderSkipCoin, revealSolvedState() { tappedCount = count; solved = true; renderSkipCoin(); } };
        }
    });

    /* =====================================================================
     * 8. SKIP COUNTING BY 5s — ĐẾM NHẢY CÁCH 5 (5 → 50 / 100) (L92, L119)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'skip_counting_5s',
        unit: 3,
        stages: [11],
        icon: '🖐️',
        shortTag: '🖐️ Đếm cách 5',
        title: 'Đếm nhảy cách 5 (5 → 50 / 100)',
        subtitle: 'Hoa 5 cánh & Quy luật tận cùng 5–0 (L92)',
        desc: '🖐️ Đếm nhảy cách 5 (Lessons 92, 119): Chạm đếm bông hoa 5 cánh nhảy 5 → 10 → 15 → … và điền số thiếu theo quy luật tận cùng 5 – 0 luân phiên!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const subMode = ctx.compact ? 'count5s_chart' : (seed % 2 === 0 ? 'count5s_groups' : 'count5s_chart');

            if (subMode === 'count5s_groups') {
                const flowers = 3 + (Math.abs(seed) % 6); // 3..8 bông (15..40)
                const total = flowers * 5;
                ctx.setAnswerNum(total);
                let tapped = 0;
                let solved = false;

                function renderFlowers() {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Mỗi bông hoa có 5 cánh! Chạm từng bông hoa đếm cách năm xem có tất cả bao nhiêu cánh hoa nhé!`);
                    ctx.setFeedback(`🌸 Đếm hoa 5 cánh (L92): Chạm từng bông đếm 5 → 10 → 15... rồi chọn tổng!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-wrap items-center justify-center gap-2 bg-[#FFF0F5] border-2 border-[#F9A8D4] rounded-2xl p-2.5 shadow-inner">
                            ${Array.from({ length: flowers }, (_, i) => `
                                <button type="button" data-fl5="${i + 1}" class="p-1.5 rounded-xl border-2 flex flex-col items-center transition active:scale-90 ${i < tapped ? 'bg-[#FEF08A] border-[#CA8A04] scale-105' : 'bg-white border-[#FBCFE8]'}">
                                    ${MathKWidgets.buildColoredShapeSVG('flower', '#F472B6', { size: 38 })}
                                    <span class="font-num text-xs ${i < tapped ? 'text-[#854D0E]' : 'text-[#94A3B8]'}">${i < tapped ? (i + 1) * 5 : '5'}</span>
                                </button>
                            `).join('')}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-fl5]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const i = Number(btn.dataset.fl5);
                            tapped = Math.max(tapped, i);
                            SoundFX.playCountChime(Math.min(10, i + 1));
                            if (ctx.scope === 'adventure') speakVietnamese(`${i * 5}`);
                            renderFlowers();
                        });
                    });
                    const choices = ctx.singleAnswerMode
                        ? [total]
                        : ExerciseRegistry.seededShuffle(Array.from(new Set([total, total - 5, total + 5, total + 10])).slice(0, 4), seed + 13);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === total) {
                            tapped = flowers;
                            solved = true;
                            btn.classList.add('correct-pick');
                            renderFlowers();
                            ctx.onSolved({ answerNum: total, forceSkipTrace: true, speech: `Xuất sắc! ${flowers} bông hoa có tất cả ${total} cánh hoa!`, banner: `🌸🖐️🌟 Chuẩn xác! Tổng cộng ${total} cánh hoa!` });
                        } else {
                            ctx.onMistake({ banner: `🌸 Chạm từng bông hoa đếm nhảy cách 5: 5, 10, 15... nhé!`, wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderFlowers, revealSolvedState() { tapped = flowers; solved = true; renderFlowers(); } };
            }

            // 11.1B — Điền số thiếu trên chuỗi 5-0 luân phiên (L92 & Duel)
            const windows = [[5, 10, 15, 20, 25], [20, 25, 30, 35, 40], [30, 35, 40, 45, 50], [55, 60, 65, 70, 75]];
            const seq = windows[Math.abs(seed) % windows.length];
            const missIdx = 1 + (Math.abs(seed * 3) % 3);
            const target = seq[missIdx];
            ctx.setAnswerNum(target);
            let solved = false;

            function renderSeq5() {
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Đếm nhảy cách năm: ${seq.map((v, i) => i === missIdx ? 'chấm hỏi' : v).join(', ')}. Số nào điền vào ô trống?`);
                ctx.setFeedback(`🖐️ Quy luật cách 5 (tận cùng 5 xanh – 0 đỏ): Điền số bị thiếu!`, 'normal');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex items-center justify-center gap-1.5 flex-wrap px-1">
                        ${seq.map((v, i) => {
                            if (i === missIdx) {
                                return `<div class="w-14 h-12 rounded-2xl border-[3px] border-dashed ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-[#EAB308] text-[#B45309]'} font-num text-2xl flex items-center justify-center">${solved ? target : '?'}</div>`;
                            }
                            const ends5 = v % 10 === 5;
                            return `<div class="w-13 h-12 rounded-2xl border-2 px-2 font-num text-xl flex items-center justify-center ${ends5 ? 'bg-[#EFF6FF] border-[#60A5FA] text-[#1D4ED8]' : 'bg-[#FEF2F2] border-[#F87171] text-[#DC2626]'}">${v}</div>`;
                        }).join('<span class="text-[#94A3B8] font-bold">➔</span>')}
                    </div>
                `;
                const choices = ctx.singleAnswerMode
                    ? [target]
                    : ExerciseRegistry.seededShuffle(Array.from(new Set([target, Math.max(5, target - 5), target + 5, target + 10])).slice(0, 4), seed + 29);
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === target) {
                        solved = true;
                        btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                        renderSeq5();
                        ctx.onSolved({ answerNum: target, forceSkipTrace: true, speech: `Đúng rồi! ${target}!`, banner: `🖐️🌟 Chuẩn xác! Đáp án là ${target}!` });
                    } else {
                        ctx.onMistake({ banner: `🖐️ Nhớ quy luật tận cùng luân phiên 5 – 0 – 5 – 0 nhé!`, wrongBtnEl: btn });
                    }
                });
            }
            return { render: renderSeq5, revealSolvedState() { solved = true; renderSeq5(); } };
        }
    });

    /* =====================================================================
     * 9. SUBTRACTION BASIC — PHÉP TRỪ GẠCH BỎ, NỔ BÓNG, 5 NGÓN & NHẨM (L93–L106, L119)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'subtraction_basic',
        unit: 3,
        stages: [11, 12],
        icon: '➖',
        shortTag: '➖ Phép trừ cơ bản',
        title: 'Phép trừ (Gạch bỏ, Bóng nổ & 5 Ngón)',
        subtitle: 'Tổ chim bay đi, POP! bóng bay, trừ với 0 & Hồ trượt băng',
        desc: '➖ Phép trừ (Lessons 93–95, 104, 106, 119): Chạm gạch bỏ chú chim bay đi hoặc làm nổ bóng bay POP!, trừ trên bàn tay 5 ngón và tính trừ nhẩm phạm vi 0–10!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const hint = ctx.task.subModeHint || null;
            const subMode = hint || (ctx.compact
                ? 'sub_mental'
                : ['sub_crossout', 'sub_fingers_5', 'sub_mental', 'sub_skating_pond'][seed % 4]);

            const defaultPairs = [[4, 2], [5, 2], [6, 3], [5, 4], [6, 1], [3, 1], [4, 3], [6, 4], [5, 0], [3, 3]];
            let a, b;
            if (Array.isArray(ctx.task.customPair) && ctx.task.customPair.length === 2) {
                a = Number(ctx.task.customPair[0]);
                b = Number(ctx.task.customPair[1]);
            } else if (subMode === 'sub_fingers_5') {
                a = 5;
                b = 1 + (Math.abs(seed) % 4); // 5-1..5-4
            } else {
                const pr = defaultPairs[Math.abs(seed) % defaultPairs.length];
                a = pr[0];
                b = pr[1];
            }
            const ans = a - b;
            ctx.setAnswerNum(ans);

            if (subMode === 'sub_crossout') {
                // Lesson 93 (Chim bay đi) & Lesson 106 (POP! bóng bay) & Assessment L119/L120
                const isBalloon = seed % 2 === 1;
                const ico = isBalloon ? '🎈' : '🐦';
                const crossed = new Set();
                if (ctx.singleAnswerMode) {
                    for (let i = a - b; i < a; i++) crossed.add(i);
                }
                let solved = false;

                function renderCross() {
                    ctx.setActionBar('');
                    const needMore = b - crossed.size;
                    ctx.setQuestionSpeech(needMore > 0
                        ? `Có ${a} ${isBalloon ? 'quả bóng bay' : 'chú chim'}. Hãy chạm vào ${b} cái để trừ bớt đi rồi chọn số còn lại nhé!`
                        : `Đã bớt đủ ${b} rồi! Còn lại bao nhiêu? Chọn đáp án bên dưới nhé!`);
                    ctx.setFeedback(
                        needMore > 0
                            ? `${ico} Bước 1: Chạm ${isBalloon ? 'làm nổ POP!' : 'gạch bỏ'} đúng ${b} hình (${crossed.size}/${b}) cho phép tính ${a} − ${b}!`
                            : `✅ Đã bớt đủ ${b}! Đếm số còn nguyên để giải ${a} − ${b} = ?`,
                        needMore === 0 ? 'encourage' : 'normal'
                    );

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] flex flex-col items-center gap-2 px-1">
                            <div class="font-num text-3xl text-[#1E293B] bg-white border-2 border-[#F43F5E] rounded-2xl px-4 py-1 shadow-sm">
                                ${a} <span class="text-[#E11D48]">−</span> ${b} = <span class="${solved ? 'text-[#15803D]' : 'text-[#EA580C]'}">${solved ? ans : '?'}</span>
                            </div>
                            <div class="w-full bg-[#FFF1F2] border-2 border-[#FDA4AF] rounded-2xl p-2.5 flex flex-wrap items-center justify-center gap-2 shadow-inner">
                                ${Array.from({ length: a }, (_, idx) => {
                                    const gone = crossed.has(idx);
                                    return `
                                        <button type="button" data-subi="${idx}"
                                            class="w-12 h-12 rounded-2xl border-2 text-2xl sm:text-3xl flex items-center justify-center transition active:scale-90 ${
                                                gone ? 'bg-[#E2E8F0] border-dashed border-[#94A3B8] opacity-40 scale-90' : 'bg-white border-[#FB7185] shadow-sm hover:scale-105'
                                            }">${gone ? (isBalloon ? '💥' : '❌') : ico}</button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-subi]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || solved) return;
                            const idx = Number(btn.dataset.subi);
                            if (crossed.has(idx)) {
                                crossed.delete(idx);
                                SoundFX.playCountChime(2);
                                renderCross();
                                return;
                            }
                            if (crossed.size >= b) {
                                SoundFX.playCuteOops();
                                ctx.setFeedback(`⚠️ Mình chỉ trừ bớt ĐÚNG ${b} cái thôi nhé! Giờ đếm số còn nguyên và chọn đáp án!`, 'encourage');
                                return;
                            }
                            crossed.add(idx);
                            SoundFX.playCountChime(crossed.size + 4);
                            renderCross();
                        });
                    });

                    const choices = ctx.singleAnswerMode ? [ans] : ExerciseRegistry.buildSmartChoices(ans, [0, 1, 2, 3, 4, 5, 6], 5, 0, Math.max(6, a));
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === ans) {
                            for (let i = a - b; i < a && crossed.size < b; i++) crossed.add(i);
                            solved = true;
                            btn.classList.add('correct-pick');
                            renderCross();
                            ctx.onSolved({ answerNum: ans, speech: `Chính xác! ${a} trừ ${b} bằng ${ans}!`, banner: `${ico}🌟 Tuyệt vời! ${a} − ${b} = ${ans}!` });
                        } else {
                            ctx.onMistake({ banner: `➖ Gạch bớt đúng ${b} hình rồi đếm lại số hình còn nguyên nhé!`, wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderCross, revealSolvedState() { for (let i = a - b; i < a; i++) crossed.add(i); solved = true; renderCross(); } };
            }

            if (subMode === 'sub_fingers_5') {
                // Lesson 94 tr.188: Bàn tay 5 ngón — chạm gập b ngón xuống cho 5 - b
                let folded = ctx.singleAnswerMode ? b : 0;
                let solved = false;
                function renderF5() {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Bàn tay có 5 ngón! Hãy chạm gập xuống ${b} ngón tay rồi chọn xem còn mấy ngón đang giơ lên!`);
                    ctx.setFeedback(`🖐️ Trừ bằng 5 ngón (L94): 5 − ${b} = ? (Đã gập: ${folded}/${b} ngón)`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[410px] flex items-center justify-center gap-4 px-1">
                            <button type="button" data-fold5="1" class="p-2 rounded-2xl bg-[#FFFBEB] border-2 border-[#F59E0B] active:scale-95 transition">
                                ${Unit1Art.buildHandSVG(5 - folded)}
                                <div class="text-[10px] font-bold text-[#92400E] mt-0.5">👆 Chạm gập ngón (${5 - folded} còn)</div>
                            </button>
                            <div class="bg-white border-2 border-[#F43F5E] rounded-2xl px-4 py-2.5 text-center shadow-sm">
                                <div class="font-num text-3xl text-[#1E293B]">5 − ${b} = <span class="${solved ? 'text-[#15803D]' : 'text-[#E11D48]'}">${solved ? ans : '?'}</span></div>
                            </div>
                        </div>
                    `;
                    const fBtn = ctx.stageEl.querySelector('[data-fold5]');
                    if (fBtn) fBtn.addEventListener('click', () => {
                        if (!ctx.canInteract() || solved) return;
                        folded = folded < b ? folded + 1 : 0;
                        SoundFX.playCountChime(folded + 3);
                        renderF5();
                    });
                    ctx.setKeypad(ctx.singleAnswerMode ? [ans] : [0, 1, 2, 3, 4, 5], (picked, btn) => {
                        if (picked === ans) {
                            folded = b;
                            solved = true;
                            btn.classList.add('correct-pick');
                            renderF5();
                            ctx.onSolved({ answerNum: ans, speech: `Đúng rồi! 5 trừ ${b} còn ${ans} ngón tay!`, banner: `🖐️🌟 Chuẩn xác! 5 − ${b} = ${ans}!` });
                        } else {
                            ctx.onMistake({ banner: `🖐️ Chạm bàn tay gập xuống ${b} ngón rồi đếm số ngón còn dựng nhé!`, wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderF5, revealSolvedState() { folded = b; solved = true; renderF5(); } };
            }

            // 11.2C — Trừ nhẩm (L94, L95, L104 Skating Pond & Duel)
            const isSkating = subMode === 'sub_skating_pond';
            let showSticks = false;
            let solved = false;
            function renderMental() {
                ctx.setQuestionSpeech(`Tính nhẩm phép trừ: ${a} trừ ${b} bằng mấy?`);
                ctx.setFeedback(
                    isSkating
                        ? `⛸️ Hồ Trượt Băng (L104): Giải nhanh ${a} − ${b} = ? (Đáp án Chẵn đi tiếp, Lẻ lùi 1 ô!)`
                        : `➖ Trừ nhẩm (L94/L95): ${a} − ${b} = ?`,
                    'normal'
                );
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[400px] flex flex-col items-center gap-2 px-1">
                        <div class="px-6 py-3 rounded-2xl ${isSkating ? 'bg-[#E0F2FE] border-[#0284C7] text-[#0369A1]' : 'bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239]'} border-2 font-num text-3xl sm:text-4xl shadow-sm">
                            ${a} − ${b} = <span class="${solved ? 'text-[#15803D]' : 'text-[#EA580C]'}">${solved ? ans : '?'}</span>
                        </div>
                        ${solved && isSkating ? `<div class="text-xs font-bold px-3 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D]">⛸️ Đáp án ${ans} là số ${ans % 2 === 0 ? 'CHẴN (Tung tiếp!)' : 'LẺ (Cẩn thận băng trơn!)'}</div>` : ''}
                        ${showSticks ? `
                            <div class="flex items-center gap-1 bg-white border border-[#CBD5E1] rounded-xl px-3 py-1 text-lg">
                                ${Array.from({ length: a }, (_, i) => `<span class="${i >= a - b ? 'line-through opacity-30 text-[#EF4444]' : 'text-[#2563EB] font-bold'}">|</span>`).join('')}
                            </div>
                        ` : ''}
                    </div>
                `;
                if (!ctx.compact) {
                    ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="subSt" class="px-3 py-1 rounded-full bg-[#FFFBEB] border-2 border-[#F59E0B] text-[#B45309] font-bold text-xs">${showSticks ? '🙈 Ẩn que tính' : '💡 Bật que tính hỗ trợ'}</button></div>`, (bar) => {
                        bar.querySelector('[data-act="subSt"]').addEventListener('click', () => { showSticks = !showSticks; renderMental(); });
                    });
                } else {
                    ctx.setActionBar('');
                }
                const choices = ctx.singleAnswerMode ? [ans] : ExerciseRegistry.buildSmartChoices(ans, [0, 1, 2, 3, 4, 5, 6], 5, 0, Math.max(6, a));
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === ans) {
                        solved = true;
                        btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                        renderMental();
                        ctx.onSolved({ answerNum: ans, speech: `Chính xác! ${a} trừ ${b} bằng ${ans}!`, banner: `➖🌟 Đúng rồi! ${a} − ${b} = ${ans}!` });
                    } else {
                        ctx.onMistake({ banner: `➖ Có ${a} cái bớt đi ${b} cái thì còn lại mấy cái nhé!`, wrongBtnEl: btn });
                    }
                });
            }
            return { render: renderMental, revealSolvedState() { solved = true; renderMental(); } };
        }
    });

    /* =====================================================================
     * 10. DIVIDING IN HALF — CHIA ĐÔI 1 VẬT & CHIA ĐÔI 1 NHÓM (1/2) (L98, L101)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'dividing_in_half',
        unit: 3,
        stages: [11],
        icon: '🍕',
        shortTag: '🍕 Chia đôi (1/2)',
        title: 'Chia đôi 1 Vật & Chia đôi 1 Nhóm',
        subtitle: 'Cắt đôi công bằng (L98) & Chia đều cho 2 bạn (L101)',
        desc: '🍕 Chia đôi 1/2 (Lessons 98, 101): Nhận biết hình cắt đôi bằng nhau công bằng, tự chọn đường cắt giữa và chia đều quả cầu tuyết cho 2 bạn Ben & Sarah!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const subMode = ctx.compact
                ? 'half_item_pick'
                : ['half_item_pick', 'half_item_cut', 'half_group_share'][seed % 3];

            if (subMode === 'half_group_share') {
                // Lesson 101 tr.202: Ben & Sarah chia đôi nhóm 2, 4, 6, 8, 10 quả cầu tuyết
                const total = [4, 6, 8, 10, 2][Math.abs(seed) % 5];
                const half = total / 2;
                ctx.setAnswerNum(half);
                let ben = ctx.singleAnswerMode ? half : 0;
                let sarah = ctx.singleAnswerMode ? half : 0;
                let solved = false;
                const icons = ['⛄', '❄️', '🥕', '🧣', '🎩'];
                const ico = icons[Math.abs(seed) % icons.length];

                function renderShare() {
                    const rem = total - ben - sarah;
                    ctx.setQuestionSpeech(rem > 0
                        ? `Có ${total} món đồ chia đều cho Ben và Sarah! Chạm nút Chia luân phiên để chia đều rồi cho biết mỗi bạn được mấy cái nhé!`
                        : `Chia đều hết rồi! Mỗi bạn nhận được bao nhiêu cái?`);
                    ctx.setFeedback(`❄️ Chia đôi nhóm ${total} cái (L101): Ben (${ben}) • Sarah (${sarah}) • Còn: ${rem}`, rem === 0 ? 'encourage' : 'normal');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="text-sm font-bold text-[#0369A1] bg-[#E0F2FE] border border-[#7DD3FC] px-3 py-1 rounded-full">
                                Còn lại (${rem}): ${rem > 0 ? ico.repeat(rem) : '✅ Đã chia đều xong!'}
                            </div>
                            <div class="w-full grid grid-cols-2 gap-2.5">
                                <div class="bg-[#EFF6FF] border-2 border-[#60A5FA] rounded-2xl p-2 text-center min-h-[62px]">
                                    <div class="text-xs font-bold text-[#1D4ED8]">👦 Ben: <span class="font-num text-base">${ben}</span></div>
                                    <div class="text-lg flex flex-wrap justify-center">${ico.repeat(ben)}</div>
                                </div>
                                <div class="bg-[#FFF0F5] border-2 border-[#F472B6] rounded-2xl p-2 text-center min-h-[62px]">
                                    <div class="text-xs font-bold text-[#BE185D]">👧 Sarah: <span class="font-num text-base">${sarah}</span></div>
                                    <div class="text-lg flex flex-wrap justify-center">${ico.repeat(sarah)}</div>
                                </div>
                            </div>
                        </div>
                    `;
                    if (rem > 0 && !ctx.singleAnswerMode) {
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="shDeal" class="px-4 py-1.5 rounded-2xl bg-[#DBEAFE] border-2 border-[#3B82F6] text-[#1D4ED8] font-bold text-xs sm:text-sm">🤲 Chia tiếp cho ${ben <= sarah ? '👦 Ben' : '👧 Sarah'}!</button></div>`, (b) => {
                            b.querySelector('[data-act="shDeal"]').addEventListener('click', () => {
                                if (!ctx.canInteract()) return;
                                if (ben <= sarah) ben++; else sarah++;
                                SoundFX.playCountChime(ben + sarah);
                                renderShare();
                            });
                        });
                    } else {
                        ctx.setActionBar('');
                    }
                    ctx.setKeypad(ctx.singleAnswerMode ? [half] : [1, 2, 3, 4, 5], (picked, btn) => {
                        if (picked === half) {
                            ben = half; sarah = half; solved = true;
                            btn.classList.add('correct-pick');
                            renderShare();
                            ctx.onSolved({ answerNum: half, speech: `Xuất sắc! Chia đôi ${total} thì mỗi bạn được ${half}!`, banner: `❄️🌟 Chuẩn xác! Một nửa của ${total} là ${half}!` });
                        } else {
                            ctx.onMistake({ banner: `❄️ Bấm chia luân phiên cho 2 bạn rồi đếm số đồ của 1 bạn nhé!`, wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderShare, revealSolvedState() { ben = half; sarah = half; solved = true; renderShare(); } };
            }

            if (subMode === 'half_item_cut') {
                // Lesson 98 tr.196: Chọn đúng đường cắt ở chính giữa bánh Pizza / hình vuông!
                const isPizza = seed % 2 === 0;
                let solved = false;
                function renderCut() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Hãy chạm vào đường cắt ở CHÍNH GIỮA để chia chiếc ${isPizza ? 'bánh Pizza' : 'bánh vuông'} thành 2 nửa bằng nhau công bằng nhé!`);
                    ctx.setFeedback(`🍕 Tự cắt đôi (L98): Chạm vào đường cắt ở CHÍNH GIỮA (1/2)!`, 'normal');
                    const lines = [
                        { id: 'left', x: 54, ok: false },
                        { id: 'mid', x: 100, ok: true },
                        { id: 'right', x: 148, ok: false }
                    ];
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[340px] flex flex-col items-center gap-2">
                            <svg viewBox="0 0 200 130" class="w-56 h-36 select-none">
                                ${isPizza
                                    ? `<circle cx="100" cy="65" r="52" fill="#FDE68A" stroke="#D97706" stroke-width="5"/><circle cx="100" cy="65" r="44" fill="#FCA5A5"/>`
                                    : `<rect x="38" y="18" width="124" height="94" rx="10" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>`}
                                ${lines.map(l => `
                                    <g data-cut="${l.id}" class="cursor-pointer">
                                        <line x1="${l.x}" y1="8" x2="${l.x}" y2="122" stroke="transparent" stroke-width="18"/>
                                        <line x1="${l.x}" y1="10" x2="${l.x}" y2="120" stroke="${(solved || ctx.singleAnswerMode) && l.ok ? '#16A34A' : '#1E293B'}" stroke-width="${(solved || ctx.singleAnswerMode) && l.ok ? 4.5 : 2.5}" stroke-dasharray="${(solved || ctx.singleAnswerMode) && l.ok ? '' : '5 4'}"/>
                                    </g>
                                `).join('')}
                            </svg>
                            ${solved ? '<span class="px-3 py-0.5 rounded-full bg-[#DCFCE7] border border-[#22C55E] text-[#15803D] font-bold text-xs">✨ Bằng nhau hoàn hảo! 1/2</span>' : ''}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-cut]').forEach(g => {
                        g.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (g.dataset.cut === 'mid') {
                                solved = true;
                                renderCut();
                                ctx.onSolved({ forceSkipTrace: true, speech: 'Tuyệt vời! Hai nửa bánh bằng nhau y hệt — đúng một phần hai!', banner: '🍕🌟 Chính xác! Chia đôi công bằng 1/2!' });
                            } else {
                                ctx.onMistake({ banner: '🍕 Đường đó bị lệch sang một bên rồi — chọn đường ngay CHÍNH GIỮA nhé!' });
                            }
                        });
                    });
                }
                return { render: renderCut, revealSolvedState() { solved = true; renderCut(); } };
            }

            // 11.3A — Chọn 1 trong 3 hình được chia đôi công bằng (L98 & Duel)
            const shapeKind = ['circle', 'square', 'triangle'][Math.abs(seed) % 3];
            const items = ExerciseRegistry.seededShuffle([
                { id: 'fair', cutX: 50, ok: true },
                { id: 'lops1', cutX: 28, ok: false },
                { id: 'lops2', cutX: 72, ok: false }
            ], seed + 17);
            let solved = false;

            function drawShapeWithCut(cutX, okHi) {
                const shp = shapeKind === 'circle'
                    ? `<circle cx="50" cy="50" r="38" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>`
                    : (shapeKind === 'square'
                        ? `<rect x="14" y="14" width="72" height="72" rx="6" fill="#BAE6FD" stroke="#0284C7" stroke-width="3"/>`
                        : `<polygon points="50,12 88,84 12,84" fill="#FBCFE8" stroke="#DB2777" stroke-width="3" stroke-linejoin="round"/>`);
                return `<svg viewBox="0 0 100 100" class="w-20 h-20 block mx-auto">${shp}<line x1="${cutX}" y1="6" x2="${cutX}" y2="94" stroke="${okHi ? '#16A34A' : '#1E293B'}" stroke-width="3" stroke-dasharray="5 3"/></svg>`;
            }

            function renderPickHalf() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech('Hình nào được cắt ĐÚNG MỘT NỬA thành 2 phần bằng nhau công bằng?');
                ctx.setFeedback('🍕 Chọn hình được chia đôi BẰNG NHAU (1/2)!', 'normal');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[420px] grid grid-cols-3 gap-2.5 px-1">
                        ${items.map(it => {
                            const hi = (solved || ctx.singleAnswerMode) && it.ok;
                            return `
                                <button type="button" data-hp="${it.id}"
                                    class="p-2 rounded-2xl border-[3px] flex flex-col items-center transition active:scale-95 ${
                                        hi ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#CBD5E1] hover:border-[#F59E0B]'
                                    }">
                                    ${drawShapeWithCut(it.cutX, hi)}
                                </button>
                            `;
                        }).join('')}
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-hp]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        if (btn.dataset.hp === 'fair') {
                            solved = true;
                            renderPickHalf();
                            ctx.onSolved({ forceSkipTrace: true, speech: 'Chính xác! Hình này chia thành 2 nửa bằng nhau công bằng!', banner: '🍕🌟 Đúng rồi! Chia đôi 1/2 công bằng!' });
                        } else {
                            ctx.onMistake({ banner: '🍕 Ôi, hình đó một bên to một bên nhỏ rồi! Chọn hình có 2 nửa BẰNG HỆT nhau nhé!', wrongBtnEl: btn });
                        }
                    });
                });
            }
            return { render: renderPickHalf, revealSolvedState() { solved = true; renderPickHalf(); } };
        }
    });

    /* =====================================================================
     * 11. MEASURE STANDARD — ĐO THƯỚC CHIA VẠCH CM & INCH (L99, L100, L105, L114)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'measure_standard',
        unit: 3,
        stages: [11, 12],
        icon: '📏',
        shortTag: '📏 Đo cm & inch',
        title: 'Đo độ dài bằng Thước cm & inch',
        subtitle: 'Chim ruồi (cm), Bướm vua (inch) & so sánh số đo (L99, L100)',
        desc: '📏 Đo thước chuẩn (Lessons 99, 100, 105, 114): Đọc thước chia vạch xăng-ti-mét (cm) và inch (in) đo chim ruồi, tổ chim, bướm vua và so sánh độ dài!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const subMode = ctx.compact ? 'ruler_read' : (seed % 3 === 2 ? 'ruler_compare' : 'ruler_read');

            if (subMode === 'ruler_compare') {
                const useCm = seed % 2 === 0;
                const specs = useCm
                    ? [{ id: 'a', name: 'Chim ruồi Lớn', e: '🐦', len: 9, u: 'cm' }, { id: 'b', name: 'Chim ruồi Nhỏ', e: '🐤', len: 6, u: 'cm' }]
                    : [{ id: 'a', name: 'Bướm Vua', e: '🦋', len: 4, u: 'in' }, { id: 'b', name: 'Bướm Xanh', e: '🦋', len: 2, u: 'in' }];
                const askLonger = seed % 4 < 2;
                const shuffled = ExerciseRegistry.seededShuffle(specs, seed + 13);
                const expectedId = askLonger ? 'a' : 'b';
                let solved = false;

                function renderCmpR() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`So sánh số đo hai bạn nhỏ! Chạm vào bạn ${askLonger ? 'DÀI HƠN' : 'NGẮN HƠN'} nhé!`);
                    ctx.setFeedback(`📏 So sánh số đo (${useCm ? 'cm' : 'in'}): Chọn bạn ${askLonger ? 'DÀI HƠN' : 'NGẮN HƠN'}!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[420px] grid grid-cols-2 gap-3 px-1">
                            ${shuffled.map(s => {
                                const hi = (solved || ctx.singleAnswerMode) && s.id === expectedId;
                                return `
                                    <button type="button" data-rc="${s.id}"
                                        class="p-3 rounded-2xl border-[3px] flex flex-col items-center gap-1 transition active:scale-95 ${
                                            hi ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#7DD3FC] hover:border-[#0284C7]'
                                        }">
                                        <span class="text-3xl">${s.e}</span>
                                        <span class="text-xs font-bold text-[#334155]">${s.name}</span>
                                        <span class="px-3 py-0.5 rounded-full bg-[#FEF9C3] border border-[#F59E0B] font-num text-base text-[#854D0E]">${s.len} ${s.u}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-rc]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (btn.dataset.rc === expectedId) {
                                solved = true;
                                renderCmpR();
                                ctx.onSolved({ forceSkipTrace: true, speech: `Chính xác!`, banner: `📏🌟 Đúng rồi!` });
                            } else {
                                ctx.onMistake({ banner: `📏 So sánh con số đo ${useCm ? 'cm' : 'in'} trên thẻ vàng nhé!`, wrongBtnEl: btn });
                            }
                        });
                    });
                }
                return { render: renderCmpR, revealSolvedState() { solved = true; renderCmpR(); } };
            }

            // 11.4A — Đọc thước chia vạch cm (L99) hoặc in (L100)
            const cases = [
                { unit: 'cm', maxTicks: 10, len: 5, emoji: '🐦', name: 'chim ruồi ong' },
                { unit: 'cm', maxTicks: 10, len: 9, emoji: '🐦', name: 'chim ruồi xanh' },
                { unit: 'cm', maxTicks: 10, len: 7, emoji: '🪹', name: 'tổ chim ruồi' },
                { unit: 'cm', maxTicks: 10, len: 4, emoji: '🐛', name: 'chú sâu nhỏ' },
                { unit: 'in', maxTicks: 6, len: 4, emoji: '🦋', name: 'bướm vua Monarch' },
                { unit: 'in', maxTicks: 6, len: 3, emoji: '🦋', name: 'bướm vàng' },
                { unit: 'in', maxTicks: 6, len: 2, emoji: '🪲', name: 'chú bọ cánh cứng' }
            ];
            const cs = cases[Math.abs(seed) % cases.length];
            ctx.setAnswerNum(cs.len);
            let solved = false;
            const unitSpoken = cs.unit === 'cm' ? 'xăng ti mét' : 'in';

            function renderRuler() {
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Nhìn thước kẻ ${unitSpoken}! Đầu ${cs.name} bắt đầu từ số 0. Đọc xem ${cs.name} dài bao nhiêu ${unitSpoken} nhé!`);
                ctx.setFeedback(`📏 Đo bằng thước ${cs.unit} (${cs.unit === 'cm' ? 'L99' : 'L100'}): ${cs.name} dài mấy ${cs.unit}?`, 'normal');
                const barWidthPct = Math.round((cs.len / cs.maxTicks) * 89);

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[330px] flex flex-col items-start gap-1 px-1 mx-auto">
                        <div class="w-full pl-[5%] pr-[5%]">
                            <div style="width:${barWidthPct}%" class="h-10 rounded-xl bg-[#FEF9C3] border-2 border-[#EAB308] flex items-center justify-between px-2 shadow-sm">
                                <span class="text-xl">${cs.emoji}</span>
                                <span class="text-[11px] font-bold text-[#854D0E] truncate">${solved ? `${cs.len} ${cs.unit}` : '➔'}</span>
                            </div>
                        </div>
                        ${MathKWidgets.buildRulerSVG(cs.unit, cs.maxTicks, cs.len, { width: 310 })}
                    </div>
                `;
                const choices = ctx.singleAnswerMode ? [cs.len] : ExerciseRegistry.buildSmartChoices(cs.len, null, 5, 1, cs.maxTicks);
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === cs.len) {
                        solved = true;
                        btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                        renderRuler();
                        ctx.onSolved({ answerNum: cs.len, speech: `Chính xác! ${cs.name} dài đúng ${cs.len} ${unitSpoken}!`, banner: `📏🌟 Chuẩn xác! Dài ${cs.len} ${cs.unit}!` });
                    } else {
                        ctx.onMistake({ banner: `📏 Gióng thẳng từ mép phải của ${cs.name} xuống vạch số trên thước nhé!`, wrongBtnEl: btn });
                    }
                });
            }
            return { render: renderRuler, revealSolvedState() { solved = true; renderRuler(); } };
        }
    });
})();
