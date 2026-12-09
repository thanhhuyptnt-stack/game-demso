/* =========================================================================
 * CÁC DẠNG BÀI TẬP UNIT 1 — CHẶNG 2 & CHẶNG 3 (LESSONS 7 -> 24)
 * Đăng ký qua ExerciseRegistry: Viết 1 lần -> Chạy cả Về Lâu Đài & Đối Kháng!
 * ========================================================================= */
(function () {
    if (typeof ExerciseRegistry === 'undefined') return;

    /* =====================================================================
     * 1. MATCHING PAIRS — TÌM CẶP & CHI TIẾT GIỐNG HỆT (LESSON 8, 11, 13)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'matching_pairs',
        unit: 1,
        stages: [2],
        icon: '🧦',
        shortTag: '🧦 Tìm cặp giống',
        title: 'Tìm cặp giống hệt',
        subtitle: 'Đôi tất, trang phục & bộ 3 chú chim',
        desc: '🧦 Tìm cặp giống hệt (Lesson 8): Rèn mắt tinh tìm đôi tất khớp họa tiết, chọn chiếc áo giống hệt mẫu hoặc khoanh đủ 3 chú chim giống nhau!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const stageId = ctx.task.stageId || '';
            const use3Attr = ctx.task.subModeHint === 'matching_3attr' || stageId === 'u2_s9';

            // Nhánh Unit 2 (Lesson 75): Khớp đồng thời 3 tiêu chí: Màu sắc + Hình dạng + Kích thước!
            if (use3Attr && typeof MathKWidgets !== 'undefined') {
                const target = [
                    { shape: 'circle', color: '#F97316', size: 54, label: 'Bí ngô tròn lớn cam', cName: 'cam', sName: 'tròn', szName: 'lớn' },
                    { shape: 'oval', color: '#22C55E', size: 42, label: 'Bí xanh bầu dục nhỏ', cName: 'xanh lá', sName: 'bầu dục', szName: 'nhỏ' },
                    { shape: 'square', color: '#A855F7', size: 52, label: 'Hộp vuông lớn tím', cName: 'tím', sName: 'vuông', szName: 'lớn' }
                ][seed % 3];
                const altSize = target.size > 48 ? 30 : 56;
                const altColor = target.color === '#F97316' ? '#EAB308' : '#EF4444';
                const altShape = target.shape === 'circle' ? 'oval' : 'circle';
                const opts3 = ExerciseRegistry.seededShuffle([
                    { ...target, isMatch: true, diff: '' },
                    { ...target, size: altSize, isMatch: false, diff: 'kích thước to/nhỏ' },
                    { ...target, color: altColor, isMatch: false, diff: 'màu sắc' },
                    ...(ctx.compact ? [] : [{ ...target, shape: altShape, isMatch: false, diff: 'hình dáng' }])
                ], seed + 37);
                const okIdx = opts3.findIndex(o => o.isMatch);
                let solved3 = false;

                function render3Attr() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech('Nhìn thật tinh hình mẫu bên trái! Hình nào bên phải khớp cả ba tiêu chí: cùng màu sắc, cùng hình dáng và cùng kích thước?');
                    ctx.setFeedback('🎃 Tìm hình khớp cả 3 tiêu chí: MÀU SẮC + HÌNH DÁNG + KÍCH THƯỚC! (Lesson 75)', 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[460px] flex flex-col sm:flex-row items-center justify-center gap-2.5 px-1">
                            <div class="flex flex-col items-center justify-center bg-[#FFF7ED] border-2 border-[#F97316] rounded-2xl p-2.5 min-w-[92px] min-h-[92px] shadow-sm shrink-0">
                                <span class="text-[10px] font-bold text-[#9A3412] mb-1">⭐ Mẫu 3 tiêu chí</span>
                                ${MathKWidgets.buildColoredShapeSVG(target.shape, target.color, { size: target.size })}
                            </div>
                            <span class="text-lg font-bold text-[#F97316] hidden sm:inline">➔</span>
                            <div class="grid ${opts3.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'} gap-2">
                                ${opts3.map((o, idx) => `
                                    <button type="button" data-m3="${idx}"
                                        class="p-2 min-w-[72px] min-h-[78px] rounded-2xl border-2 flex items-center justify-center shadow-sm transition active:scale-95 ${
                                            (solved3 || ctx.singleAnswerMode) && idx === okIdx ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#FDBA74] hover:border-[#EA580C]'
                                        }">
                                        ${MathKWidgets.buildColoredShapeSVG(o.shape, o.color, { size: o.size })}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-m3]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const idx = Number(btn.dataset.m3);
                            if (idx === okIdx) {
                                solved3 = true;
                                render3Attr();
                                ctx.onSolved({ speech: 'Mắt bé siêu tinh! Khớp cả màu sắc, hình dáng và kích thước luôn!', banner: '🎃🌟 Tuyệt vời! Khớp trọn vẹn cả 3 tiêu chí!' });
                            } else {
                                ctx.onMistake({
                                    banner: `🔎 Hình này khác về ${opts3[idx].diff} so với hình mẫu đấy! Bé so kĩ cả 3 điểm nhé!`,
                                    speech: `Hình này khác về ${opts3[idx].diff}, bé nhìn kĩ lại nhé!`,
                                    wrongPickLabel: `lệch ${opts3[idx].diff}`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                }
                return { render: render3Attr, revealSolvedState() { solved3 = true; render3Attr(); } };
            }

            const subIdx = ctx.compact ? (seed % 2) : (seed % 3);
            const subMode = subIdx === 0 ? 'matching_socks' : (subIdx === 1 ? 'matching_outfit' : 'matching_trio');
            let solved = false;
            let selectedSet = new Set();

            // Dữ liệu biến thể
            let pairs = [];
            let correctPairIdx = 0;
            let targetItem = null;
            let options = [];
            let correctOptIdx = 0;
            let birds = [];
            let trioMatchIds = [];

            if (subMode === 'matching_socks') {
                const palette = [
                    { base: '#FF5C8A', cuff: '#FFD166', toe: '#FFD166', pattern: 'stripes', patColor: '#FFFFFF' },
                    { base: '#38BDF8', cuff: '#F472B6', toe: '#F472B6', pattern: 'dots', patColor: '#FEF08A' },
                    { base: '#34D399', cuff: '#FBBF24', toe: '#FBBF24', pattern: 'stars', patColor: '#FFFFFF' },
                    { base: '#A78BFA', cuff: '#34D399', toe: '#34D399', pattern: 'zigzag', patColor: '#FEF08A' }
                ];
                const shuffled = ExerciseRegistry.seededShuffle(palette, seed + 5);
                const matchSock = shuffled[0];
                const rawPairs = [
                    { left: matchSock, right: { ...matchSock }, isMatch: true },
                    { left: shuffled[1], right: { ...shuffled[1], pattern: shuffled[1].pattern === 'dots' ? 'stripes' : 'dots' }, isMatch: false },
                    { left: shuffled[2], right: { ...shuffled[2], cuff: '#EF4444', toe: '#EF4444' }, isMatch: false },
                    { left: shuffled[3], right: { ...shuffled[3], patColor: '#1E293B' }, isMatch: false }
                ];
                pairs = ExerciseRegistry.seededShuffle(rawPairs.slice(0, ctx.compact ? 3 : 4), seed + 13);
                correctPairIdx = pairs.findIndex(p => p.isMatch);
            } else if (subMode === 'matching_outfit') {
                const bases = [
                    { base: '#3B82F6', sleeve: '#FACC15', stripe: '#FACC15', style: 'vstripe', badge: 'star' },
                    { base: '#EC4899', sleeve: '#FDE047', stripe: '#FFFFFF', style: 'hstripe', badge: 'star' },
                    { base: '#10B981', sleeve: '#FB923C', stripe: '#FEF08A', style: 'dots', badge: 'square' }
                ];
                targetItem = bases[seed % bases.length];
                const wrong1 = { ...targetItem, style: targetItem.style === 'vstripe' ? 'hstripe' : 'vstripe' };
                const wrong2 = { ...targetItem, sleeve: targetItem.sleeve === '#FACC15' ? '#EF4444' : '#38BDF8' };
                const wrong3 = { ...targetItem, badge: targetItem.badge === 'star' ? 'square' : 'star', stripe: '#C084FC' };
                const rawOpts = [
                    { cfg: { ...targetItem }, isMatch: true },
                    { cfg: wrong1, isMatch: false },
                    { cfg: wrong2, isMatch: false },
                    ...(ctx.compact ? [] : [{ cfg: wrong3, isMatch: false }])
                ];
                options = ExerciseRegistry.seededShuffle(rawOpts, seed + 23);
                correctOptIdx = options.findIndex(o => o.isMatch);
            } else {
                const matchBird = { body: '#38BDF8', wing: '#FACC15', belly: '#FFFFFF', crest: '#EF4444' };
                const d1 = { body: '#38BDF8', wing: '#F472B6', belly: '#FFFFFF', crest: '#EF4444' };
                const d2 = { body: '#34D399', wing: '#FACC15', belly: '#FFFFFF', crest: '#EF4444' };
                const d3 = { body: '#38BDF8', wing: '#FACC15', belly: '#FDE047', crest: '#8B5CF6' };
                birds = ExerciseRegistry.seededShuffle([
                    { cfg: matchBird, isMatch: true },
                    { cfg: matchBird, isMatch: true },
                    { cfg: matchBird, isMatch: true },
                    { cfg: d1, isMatch: false },
                    { cfg: d2, isMatch: false },
                    { cfg: d3, isMatch: false }
                ], seed + 31);
                trioMatchIds = birds.map((b, i) => (b.isMatch ? i : -1)).filter(i => i >= 0);
                if (ctx.singleAnswerMode) {
                    selectedSet = new Set(trioMatchIds);
                }
            }

            function render() {
                ctx.hideKeypad();
                if (subMode === 'matching_socks') {
                    ctx.setQuestionSpeech('Bé nhìn thật tinh các đôi tất nhé! Đôi tất nào có hai chiếc giống hệt nhau hoàn toàn?');
                    ctx.setFeedback(
                        ctx.singleAnswerMode
                            ? '👀 Đôi tất viền xanh lá có 2 chiếc giống hệt nhau! Bé chạm vào đôi đó để đi tiếp nhé!'
                            : '🧦 Bé tìm và chạm vào ĐÔI TẤT có 2 chiếc giống hệt nhau nhé!',
                        'normal'
                    );
                    const sockSize = ctx.compact ? 38 : 48;
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="text-[11px] sm:text-xs font-bold text-[#9D174D] bg-[#FCE7F3] border border-[#F9A8D4] px-3 py-0.5 rounded-full">
                                🧦 Đôi tất nào GIỐNG HỆT nhau? (Lesson 8)
                            </div>
                            <div class="w-full grid ${pairs.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'} gap-2">
                                ${pairs.map((p, idx) => {
                                    const highlight = (solved || ctx.singleAnswerMode) && idx === correctPairIdx;
                                    const dim = ctx.singleAnswerMode && idx !== correctPairIdx;
                                    return `
                                        <button type="button" data-pair-idx="${idx}"
                                            class="p-2 rounded-2xl border-2 flex items-center justify-center gap-1 transition shadow-sm active:scale-95 ${
                                                highlight
                                                    ? 'bg-[#DCFCE7] border-[#22C55E] scale-105'
                                                    : (dim ? 'bg-white/50 border-[#E2E8F0] opacity-40' : 'bg-white hover:border-[#FF5C8A] border-[#FFC2D4]')
                                            }">
                                            ${Unit1Art.buildSockSVG(p.left, sockSize)}
                                            ${Unit1Art.buildSockSVG(p.right, sockSize)}
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-pair-idx]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const idx = Number(btn.dataset.pairIdx);
                            if (idx === correctPairIdx) {
                                solved = true;
                                render();
                                ctx.onSolved({
                                    speech: 'Mắt bé tinh quá! Đúng đôi tất giống hệt nhau rồi!',
                                    banner: '🧦✨ Tuyệt vời! Bé tìm đúng đôi tất giống hệt nhau rồi!'
                                });
                            } else {
                                ctx.onMistake({
                                    banner: '🧐 Nhìn kĩ họa tiết & cổ tất của 2 chiếc trong đôi này nhé — chúng hơi khác nhau đấy!',
                                    speech: 'Hai chiếc tất này hơi khác nhau, bé nhìn kĩ lại nhé!',
                                    wrongPickLabel: 'đôi tất lệch',
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                } else if (subMode === 'matching_outfit') {
                    ctx.setQuestionSpeech('Nhìn thật tinh chiếc áo mẫu bên trái nhé! Chiếc áo nào bên phải giống hệt chiếc áo mẫu?');
                    ctx.setFeedback(
                        ctx.singleAnswerMode
                            ? '👀 Chiếc áo viền xanh lá giống hệt mẫu! Bé chạm vào nó để đi tiếp nhé!'
                            : '👕 Chiếc áo nào GIỐNG HỆT chiếc áo mẫu của bạn Jacob?',
                        'normal'
                    );
                    const sz = ctx.compact ? 48 : 62;
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[460px] flex flex-col sm:flex-row items-center justify-center gap-2.5 px-1">
                            <div class="flex flex-col items-center bg-[#FEF3C7] border-2 border-[#F59E0B] rounded-2xl px-3 py-2 shadow-sm shrink-0">
                                <span class="text-[10px] font-bold text-[#92400E] mb-1">⭐ Áo mẫu</span>
                                ${Unit1Art.buildJerseySVG(targetItem, sz)}
                            </div>
                            <span class="text-lg font-bold text-[#F59E0B] hidden sm:inline">➔</span>
                            <div class="grid ${options.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'} gap-2">
                                ${options.map((opt, idx) => {
                                    const hi = (solved || ctx.singleAnswerMode) && idx === correctOptIdx;
                                    const dim = ctx.singleAnswerMode && idx !== correctOptIdx;
                                    return `
                                        <button type="button" data-opt-idx="${idx}"
                                            class="p-2 rounded-2xl border-2 flex flex-col items-center justify-center transition shadow-sm active:scale-95 ${
                                                hi
                                                    ? 'bg-[#DCFCE7] border-[#22C55E] scale-105'
                                                    : (dim ? 'bg-white/50 border-[#E2E8F0] opacity-40' : 'bg-white hover:border-[#3B82F6] border-[#BFDBFE]')
                                            }">
                                            ${Unit1Art.buildJerseySVG(opt.cfg, ctx.compact ? 44 : 54)}
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-opt-idx]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const idx = Number(btn.dataset.optIdx);
                            if (idx === correctOptIdx) {
                                solved = true;
                                render();
                                ctx.onSolved({
                                    speech: 'Đúng rồi! Chiếc áo này giống hệt chiếc áo mẫu!',
                                    banner: '👕✨ Chính xác! Chiếc áo giống hệt mẫu luôn!'
                                });
                            } else {
                                ctx.onMistake({
                                    banner: '🔍 Để ý sọc áo, tay áo và huy hiệu ở ngực nhé — chiếc này hơi khác mẫu!',
                                    speech: 'Chiếc áo này khác một chút rồi, bé nhìn kĩ sọc áo và tay áo nhé!',
                                    wrongPickLabel: 'áo khác mẫu',
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                } else {
                    ctx.setQuestionSpeech('Trong đàn chim này có ba chú chim giống hệt nhau! Bé chạm chọn đủ ba chú chim giống nhau rồi bấm nút Xong nhé!');
                    ctx.setFeedback(
                        ctx.singleAnswerMode
                            ? '👀 Đã khoanh sẵn 3 chú chim giống hệt nhau! Bé bấm nút bên dưới để đi tiếp nhé!'
                            : `🐦 Chạm chọn đủ 3 chú chim GIỐNG HỆT nhau (đã chọn: ${selectedSet.size}/3)!`,
                        'normal'
                    );
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[420px] flex flex-col items-center gap-2 px-1">
                            <div class="text-[11px] sm:text-xs font-bold text-[#0369A1] bg-[#E0F2FE] border border-[#7DD3FC] px-3 py-0.5 rounded-full">
                                🐦 Chọn 3 chú chim giống hệt nhau (${selectedSet.size}/3)
                            </div>
                            <div class="w-full grid grid-cols-3 gap-2">
                                ${birds.map((b, idx) => {
                                    const picked = selectedSet.has(idx);
                                    return `
                                        <button type="button" data-bird-idx="${idx}"
                                            class="relative p-2 rounded-2xl border-2 flex items-center justify-center transition shadow-sm active:scale-95 ${
                                                picked
                                                    ? 'bg-[#DCFCE7] border-[#22C55E] scale-105'
                                                    : 'bg-white hover:border-[#38BDF8] border-[#BAE6FD]'
                                            }">
                                            ${Unit1Art.buildBirdSVG(b.cfg, 52)}
                                            ${picked ? '<span class="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#16A34A] text-white text-xs font-bold flex items-center justify-center">✓</span>' : ''}
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-bird-idx]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || ctx.singleAnswerMode) return;
                            const idx = Number(btn.dataset.birdIdx);
                            if (selectedSet.has(idx)) {
                                selectedSet.delete(idx);
                                SoundFX.playCountChime(2);
                            } else {
                                if (selectedSet.size >= 3) {
                                    SoundFX.playCuteOops();
                                    ctx.setFeedback('💡 Bé đã chọn đủ 3 chú chim rồi! Hãy bấm "✅ Chọn xong!" hoặc bỏ chọn 1 chú để đổi nhé!', 'encourage');
                                    return;
                                }
                                selectedSet.add(idx);
                                SoundFX.playCountChime(selectedSet.size + 3);
                            }
                            render();
                        });
                    });

                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            <button type="button" data-act="confirm"
                                class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm shadow-sm">
                                ✅ Chọn xong (${selectedSet.size}/3)
                            </button>
                        </div>
                    `, (barEl) => {
                        const cBtn = barEl.querySelector('[data-act="confirm"]');
                        if (cBtn) {
                            cBtn.addEventListener('click', () => {
                                if (!ctx.canInteract()) return;
                                if (selectedSet.size !== 3) {
                                    SoundFX.playCuteOops();
                                    ctx.setFeedback(`🐦 Bé cần chọn đủ 3 chú chim giống nhau (hiện mới chọn ${selectedSet.size})!`, 'encourage');
                                    return;
                                }
                                const allMatch = trioMatchIds.every(id => selectedSet.has(id));
                                if (allMatch) {
                                    solved = true;
                                    render();
                                    ctx.onSolved({
                                        speech: 'Giỏi quá! Ba chú chim xanh cánh vàng giống hệt nhau luôn!',
                                        banner: '🐦✨ Xuất sắc! Bé đã tìm đủ 3 chú chim giống hệt nhau!'
                                    });
                                } else {
                                    ctx.onMistake({
                                        banner: '🔎 Trong 3 chú chim bé chọn có 1 chú khác màu cánh/bụng đấy! Kiểm tra lại nhé!',
                                        speech: 'Có chú chim khác màu cánh hoặc bụng rồi, bé kiểm tra kĩ lại nhé!',
                                        wrongPickLabel: 'chọn nhầm chim'
                                    });
                                }
                            });
                        }
                    });
                }
            }

            return {
                render,
                revealSolvedState() {
                    solved = true;
                    if (subMode === 'matching_trio') selectedSet = new Set(trioMatchIds);
                    render();
                }
            };
        }
    });

    /* =====================================================================
     * 2. ORDINAL NUMBERS — SỐ THỨ TỰ THỨ 1 ĐẾN THỨ 5 (1st–5th) (L10, L11, L14)
     * ===================================================================== */
    const ORDINAL_LABELS = [
        { pos: 1, vi: 'Thứ 1', viWord: 'thứ nhất', en: '1st' },
        { pos: 2, vi: 'Thứ 2', viWord: 'thứ hai', en: '2nd' },
        { pos: 3, vi: 'Thứ 3', viWord: 'thứ ba', en: '3rd' },
        { pos: 4, vi: 'Thứ 4', viWord: 'thứ tư', en: '4th' },
        { pos: 5, vi: 'Thứ 5', viWord: 'thứ năm', en: '5th' },
        { pos: 6, vi: 'Thứ 6', viWord: 'thứ sáu', en: '6th' }
    ];

    ExerciseRegistry.register({
        key: 'ordinal_numbers',
        unit: 1,
        stages: [2, 5, 6, 8],
        icon: '🏅',
        shortTag: '🏅 Số thứ tự',
        title: 'Số thứ tự (1st–6th)',
        subtitle: 'Hàng ngang, chồng dọc & xếp hàng động',
        desc: '🏅 Số thứ tự 1st–6th (L10, L11, L14, L49, L63): Xác định vị trí theo hàng ngang, chồng vali dọc và tình huống xếp hàng tiệm bánh!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const stageId = ctx.task.stageId || '';

            // Nhánh Unit 3 Chặng 11 (Lesson 97): Thang gỗ nhà trên cây của Luke (6 bậc dọc 1st->6th & đếm số bậc ở giữa)
            if (stageId === 'u3_s11' && !ctx.compact && (seed % 2 === 0)) {
                const askBetween = seed % 4 === 0;
                const starRung = 2 + (Math.abs(seed) % 4); // 2..5
                const expected = askBetween ? 4 : starRung;
                ctx.setAnswerNum(expected);
                let solvedLad = false;

                function renderLadder() {
                    ctx.setActionBar('');
                    if (askBetween) {
                        ctx.setQuestionSpeech('Nhìn chiếc thang gỗ nhà trên cây có 6 bậc từ bậc 1 dưới cùng lên bậc 6 trên cùng! Đếm xem có bao nhiêu bậc nằm ở GIỮA bậc 1 và bậc 6 nhé!');
                        ctx.setFeedback('🪜 Thang nhà trên cây của Luke (L97): Có mấy bậc nằm Ở GIỮA bậc 1st và bậc 6th?', 'normal');
                    } else {
                        ctx.setQuestionSpeech('Nhìn chiếc thang 6 bậc từ dưới lên trên! Ngôi sao vàng đang gắn ở bậc thứ mấy?');
                        ctx.setFeedback('🪜 Thang 6 bậc (L97 — đếm từ DƯỚI lên): Ngôi sao ⭐ nằm ở bậc thứ mấy?', 'normal');
                    }
                    const rungsHTML = [6, 5, 4, 3, 2, 1].map(r => {
                        const isMid = askBetween && r > 1 && r < 6;
                        const isStar = !askBetween && r === starRung;
                        return `
                            <div class="w-44 h-8 rounded-lg border-2 flex items-center justify-between px-3 font-bold text-xs transition ${
                                isStar ? 'bg-[#FEF08A] border-[#CA8A04] text-[#854D0E] scale-105'
                                    : (solvedLad && isMid ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]'
                                        : ((r === 1 || r === 6) && askBetween ? 'bg-[#E0F2FE] border-[#0284C7] text-[#0369A1]' : 'bg-[#FFFBEB] border-[#D97706] text-[#92400E]'))
                            }">
                                <span>${r === 1 ? '⬇️ Bậc 1 (Dưới)' : (r === 6 ? '⬆️ Bậc 6 (Trên)' : '🪵 Bậc thang')}</span>
                                <span>${isStar ? '⭐' : (solvedLad && isMid ? '✓' : '')}</span>
                            </div>
                        `;
                    }).join('');
                    ctx.stageEl.innerHTML = `<div class="flex flex-col items-center gap-1 py-0.5">${rungsHTML}</div>`;
                    ctx.setKeypad(ctx.singleAnswerMode ? [expected] : [1, 2, 3, 4, 5, 6], (picked, btn) => {
                        if (picked === expected) {
                            solvedLad = true;
                            btn.classList.add('correct-pick');
                            renderLadder();
                            ctx.onSolved({
                                answerNum: expected,
                                speech: askBetween ? 'Đúng rồi! Có 4 bậc thang nằm ở giữa bậc 1 và bậc 6!' : `Chuẩn rồi! Ngôi sao nằm ở bậc thứ ${starRung}!`,
                                banner: `🪜🌟 Tuyệt vời! Đáp án chính xác là ${expected}!`
                            });
                        } else {
                            ctx.onMistake({ banner: askBetween ? '🪜 Đếm số bậc kẹp giữa bậc 1 (dưới cùng) và bậc 6 (trên cùng) nhé!' : '🪜 Đếm bậc từ DƯỚI LÊN TRÊN (1, 2, 3...) nhé!', wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderLadder, revealSolvedState() { solvedLad = true; renderLadder(); } };
            }

            // Nhánh Unit 2 Chặng 8 (Lesson 63): Xếp hàng động tiệm bánh mì của John!
            if (stageId === 'u2_s8' && !ctx.compact && (seed % 2 === 0)) {
                const scenarios = [
                    { q: 'John đứng ngay sau 4 người trong hàng mua bánh mì. Vậy John đứng ở vị trí thứ mấy?', startPeople: 5, johnPos: 5, leftOut: false, ans: 5 },
                    { q: 'John đang đứng thứ 5 trong hàng. Có 1 bạn đứng phía trước vừa mua xong và rời hàng. Giờ John tiến lên đứng vị trí thứ mấy?', startPeople: 5, johnPos: 4, leftOut: true, ans: 4 },
                    { q: 'John cầm phiếu đặt bánh số 4 (Thứ 4). Có bao nhiêu đơn hàng đứng TRƯỚC đơn của John?', startPeople: 4, johnPos: 4, leftOut: false, ans: 3, isCountBefore: true }
                ];
                const sc = scenarios[seed % scenarios.length];
                ctx.setAnswerNum(sc.ans);
                let solvedDyn = false;
                function renderDyn() {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(sc.q);
                    ctx.setFeedback(`🥖 Tiệm bánh John (Lesson 63): ${sc.q}`, 'normal');
                    const queueIcons = ['👩', '👨', '👧', '👴', '🧑'].slice(0, sc.startPeople).map((em, i) => {
                        const isJohn = i === sc.johnPos - 1;
                        const isLeft = sc.leftOut && i === 0;
                        return `
                            <div class="flex flex-col items-center px-2 py-1.5 rounded-xl border-2 ${
                                isJohn ? 'bg-[#FEF9C3] border-[#F59E0B] scale-105' : (isLeft ? 'bg-[#F1F5F9] border-dashed border-[#94A3B8] opacity-40' : 'bg-white border-[#E2E8F0]')
                            }">
                                <span class="text-xl sm:text-2xl">${isJohn ? '👦' : em}</span>
                                <span class="text-[9px] font-bold ${isJohn ? 'text-[#B45309]' : 'text-[#64748B]'}">${isJohn ? 'John' : (isLeft ? 'Đã đi' : 'Khách')}</span>
                            </div>
                        `;
                    }).join('');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[450px] flex flex-col items-center gap-2 px-1">
                            <div class="flex items-center gap-1.5 bg-[#FFFBEB] border-2 border-[#FCD34D] rounded-2xl p-2 shadow-inner flex-wrap justify-center">
                                <span class="text-2xl mr-1">🏪</span>
                                ${queueIcons}
                            </div>
                        </div>
                    `;
                    const choices = ctx.singleAnswerMode ? [sc.ans] : [1, 2, 3, 4, 5, 6];
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === sc.ans) {
                            solvedDyn = true;
                            btn.classList.add('correct-pick');
                            ctx.onSolved({ answerNum: sc.ans, speech: `Chính xác! Đáp án là ${sc.ans}!`, banner: `🥖🌟 Tuyệt vời! Đáp án chính xác là ${sc.ans}!` });
                        } else {
                            ctx.onMistake({ banner: `🥖 Bé đếm từng vị trí tính từ quầy bánh 🏪 bên trái nhé!`, wrongPickLabel: `chọn ${picked}`, wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderDyn, revealSolvedState() { solvedDyn = true; renderDyn(); } };
            }

            // Nhánh Unit 2 Chặng 6 (Lesson 49): Vali xếp chồng dọc trên nóc xe (1st ở dưới cùng -> 3rd trên cùng)
            if (stageId === 'u2_s6' && (seed % 3 === 2)) {
                const bags = [
                    { pos: 1, name: 'Vali Đỏ', bg: '#FEE2E2', border: '#EF4444', emoji: '🧳' },
                    { pos: 2, name: 'Vali Vàng', bg: '#FEF9C3', border: '#EAB308', emoji: '💼' },
                    { pos: 3, name: 'Vali Xanh', bg: '#E0F2FE', border: '#0EA5E9', emoji: '🎒' }
                ];
                const tPos = (seed % 3) + 1;
                const ord = ORDINAL_LABELS[tPos - 1];
                ctx.setAnswerNum(tPos);
                let solvedStack = false;
                function renderStack() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Ba chiếc vali xếp chồng trên nóc xe, tính từ dưới lên trên. Bé chạm vào chiếc vali đứng vị trí ${ord.viWord} nhé!`);
                    ctx.setFeedback(`🧳 Tính từ DƯỚI LÊN TRÊN (1st ở đáy ➔ 3rd ở đỉnh): Chạm chiếc vali ${ord.vi.toUpperCase()} (${ord.en})!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[300px] flex flex-col items-center gap-1.5">
                            ${[...bags].reverse().map(b => `
                                <button type="button" data-bag="${b.pos}"
                                    style="background:${(solvedStack || ctx.singleAnswerMode) && b.pos === tPos ? '#DCFCE7' : b.bg};border-color:${(solvedStack || ctx.singleAnswerMode) && b.pos === tPos ? '#22C55E' : b.border};"
                                    class="w-44 py-2 px-3 rounded-xl border-2 font-bold text-xs sm:text-sm text-[#1E293B] flex items-center justify-between shadow-sm transition active:scale-95">
                                    <span>${b.emoji} ${b.name}</span>
                                    <span class="text-[10px] opacity-75">${b.pos === 1 ? '⬆️ Đáy (1st)' : (b.pos === 3 ? 'Đỉnh' : 'Giữa')}</span>
                                </button>
                            `).join('')}
                            <div class="text-2xl leading-none">🚗</div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-bag]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const p = Number(btn.dataset.bag);
                            if (p === tPos) {
                                solvedStack = true;
                                renderStack();
                                ctx.onSolved({ answerNum: tPos, speech: `Đúng rồi! Đó là chiếc vali ${ord.viWord} tính từ dưới lên!`, banner: `🧳🌟 Chính xác! Vali đứng ${ord.vi} (${ord.en})!` });
                            } else {
                                ctx.onMistake({ banner: `🧳 Nhớ đếm từ DƯỚI LÊN TRÊN (dưới cùng là Thứ 1 nhé)!`, wrongPickLabel: `vali ${p}`, wrongBtnEl: btn });
                            }
                        });
                    });
                }
                return { render: renderStack, revealSolvedState() { solvedStack = true; renderStack(); } };
            }

            const isSixMode = stageId === 'u2_s6' || stageId === 'u2_s8';
            const subMode = seed % 2 === 0 ? 'ordinal_identify' : 'ordinal_pick';
            const set = Unit1Art.ORDINAL_SETS[seed % Unit1Art.ORDINAL_SETS.length];
            const baseItems = isSixMode
                ? [...set.items, { id: 'trophy', label: 'chiếc cúp vàng', emoji: '🏆', bg: '#FEF9C3', border: '#EAB308' }]
                : set.items;
            const rowCount = baseItems.length;
            const rowItems = ExerciseRegistry.seededShuffle(baseItems, seed + 7);
            const targetPos = ((Number(ctx.task.num) - 1) % rowCount + rowCount) % rowCount + 1; // 1..5 or 1..6
            const targetObj = rowItems[targetPos - 1];
            const ordInfo = ORDINAL_LABELS[targetPos - 1];
            const visibleLabels = ORDINAL_LABELS.slice(0, rowCount);
            ctx.setAnswerNum(targetPos);

            let solved = false;
            let showHintNums = Boolean(ctx.singleAnswerMode);

            function render() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                const showEn = ctx.showEnglishTerms;

                if (subMode === 'ordinal_identify') {
                    ctx.setQuestionSpeech(
                        `Tính từ ô vuông tím bên trái sang, ${targetObj.label} đứng ở vị trí thứ mấy?`
                    );
                    ctx.setFeedback(
                        ctx.singleAnswerMode
                            ? `👀 ${targetObj.emoji} ${targetObj.label} đứng ở vị trí ${ordInfo.vi} (${ordInfo.en})! Bé chạm thẻ đó để tiếp nhé!`
                            : `🏅 Tính từ ô tím bên trái ➔ ${targetObj.emoji} ${targetObj.label} đứng ở vị trí THỨ MẤY?`,
                        'normal'
                    );
                } else {
                    ctx.setQuestionSpeech(
                        `Tính từ ô vuông tím bên trái sang, bé hãy chạm vào vật đứng ở vị trí ${ordInfo.viWord} nhé!`
                    );
                    ctx.setFeedback(
                        ctx.singleAnswerMode
                            ? `👀 Vật đứng ${ordInfo.vi} (${ordInfo.en}) đang sáng viền xanh! Chạm vào nó nhé!`
                            : `🏅 Tính từ ô tím bên trái ➔ Bé chạm vào hình đứng ở vị trí ${ordInfo.vi.toUpperCase()} (${ordInfo.en}) nhé!`,
                        'normal'
                    );
                }

                const rowHTML = rowItems.map((it, i) => {
                    const pos = i + 1;
                    const isTarget = pos === targetPos;
                    const highlight = (solved || ctx.singleAnswerMode) && isTarget;
                    const clickable = subMode === 'ordinal_pick';
                    return `
                        <button type="button" data-ord-item="${pos}" ${clickable ? '' : 'disabled'}
                            style="background:${highlight ? '#DCFCE7' : it.bg};border-color:${highlight ? '#22C55E' : it.border};"
                            class="relative flex-1 min-w-[44px] max-w-[74px] ${ctx.compact ? 'h-12' : 'h-14 sm:h-16'} rounded-2xl border-2 flex flex-col items-center justify-center shadow-sm transition ${
                                clickable ? 'cursor-pointer hover:scale-105 active:scale-95' : 'cursor-default'
                            } ${highlight ? 'scale-105 ring-2 ring-[#4ADE80]' : ''}">
                            <span class="${ctx.compact ? 'text-xl' : 'text-2xl sm:text-3xl'} leading-none">${it.emoji}</span>
                            ${(showHintNums || solved) ? `<span class="text-[9px] font-bold text-[#6B21A8] bg-white/90 px-1 rounded mt-0.5 leading-tight">${pos}${showEn ? '' : ''}</span>` : ''}
                        </button>
                    `;
                }).join('');

                const choicesHTML = subMode === 'ordinal_identify'
                    ? `
                        <div class="w-full flex flex-wrap items-center justify-center gap-1.5 mt-1">
                            ${(ctx.singleAnswerMode ? [ordInfo] : visibleLabels).map(o => `
                                <button type="button" data-ord-choice="${o.pos}"
                                    class="num-card px-2.5 sm:px-3.5 py-2 rounded-2xl font-bold text-xs sm:text-sm text-[#5A1830] flex flex-col items-center leading-tight transition active:scale-95 ${
                                        solved && o.pos === targetPos ? 'correct-pick' : ''
                                    }">
                                    <span>${o.vi}</span>
                                    <span class="text-[10px] font-semibold text-[#7E22CE]">${o.en}</span>
                                </button>
                            `).join('')}
                        </div>
                    `
                    : '';

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[470px] flex flex-col items-center gap-2 px-1">
                        ${subMode === 'ordinal_identify' ? `
                            <div class="flex items-center gap-2 bg-[#FAF5FF] border-2 border-[#C084FC] rounded-2xl px-3 py-1 shadow-sm">
                                <span class="text-2xl sm:text-3xl">${targetObj.emoji}</span>
                                <span class="text-xs sm:text-sm font-bold text-[#6B21A8]">Đứng thứ mấy từ trái sang?</span>
                            </div>
                        ` : `
                            <div class="bg-[#FAF5FF] border-2 border-[#A855F7] text-[#6B21A8] font-bold text-xs sm:text-sm px-3 py-1 rounded-full shadow-sm">
                                👆 Chạm vào vật đứng <b>${ordInfo.vi} (${ordInfo.en})</b> từ trái sang!
                            </div>
                        `}
                        <div class="w-full flex items-center justify-center gap-1 sm:gap-1.5 bg-white/90 border-2 border-[#E9D5FF] rounded-2xl p-2 shadow-inner">
                            <div class="shrink-0 w-7 h-10 sm:w-9 sm:h-12 rounded-xl bg-[#9333EA] text-white text-[9px] sm:text-[10px] font-bold flex flex-col items-center justify-center leading-tight shadow-sm" title="Điểm bắt đầu đếm từ trái sang">
                                <span>Bắt</span><span>đầu➔</span>
                            </div>
                            ${rowHTML}
                        </div>
                        ${choicesHTML}
                    </div>
                `;

                if (subMode === 'ordinal_identify') {
                    ctx.stageEl.querySelectorAll('[data-ord-choice]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const chosen = Number(btn.dataset.ordChoice);
                            if (chosen === targetPos) {
                                solved = true;
                                showHintNums = true;
                                render();
                                ctx.onSolved({
                                    answerNum: targetPos,
                                    speech: `Chuẩn rồi! ${targetObj.label} đứng ở vị trí ${ordInfo.viWord}!`,
                                    banner: `🏅 Đúng rồi! ${targetObj.emoji} đứng ở vị trí ${ordInfo.vi} (${ordInfo.en})!`
                                });
                            } else {
                                showHintNums = true;
                                render();
                                ctx.onMistake({
                                    banner: `🔢 Bé đếm từ ô màu tím bên trái sang: 1 ➔ 2 ➔ 3... xem ${targetObj.label} là thứ mấy nhé!`,
                                    speech: `Chưa đúng rồi, bé đếm từ ô màu tím bên trái sang nhé!`,
                                    wrongPickLabel: `chọn thứ ${chosen}`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                } else {
                    ctx.stageEl.querySelectorAll('[data-ord-item]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const chosen = Number(btn.dataset.ordItem);
                            if (chosen === targetPos) {
                                solved = true;
                                showHintNums = true;
                                render();
                                ctx.onSolved({
                                    answerNum: targetPos,
                                    speech: `Tuyệt vời! Đúng là vị trí ${ordInfo.viWord}!`,
                                    banner: `🏅 Giỏi lắm! ${targetObj.emoji} chính là vật đứng ${ordInfo.vi} (${ordInfo.en})!`
                                });
                            } else {
                                showHintNums = true;
                                render();
                                ctx.onMistake({
                                    banner: `🔢 Đó là vị trí Thứ ${chosen}! Mình đang tìm vị trí ${ordInfo.vi} (${ordInfo.en}) từ ô màu tím nhé!`,
                                    speech: `Đó là thứ ${chosen}, bé đếm từ ô màu tím đến ${ordInfo.viWord} nhé!`,
                                    wrongPickLabel: `chọn ô thứ ${chosen}`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                }
            }

            return {
                render,
                revealSolvedState() {
                    solved = true;
                    showHintNums = true;
                    render();
                }
            };
        }
    });

    /* =====================================================================
     * 3. TEN STICKS — THANH CHỤC 10 Ô & CẤU TẠO SỐ TEEN (L12, L14, L18, L23, L26)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'ten_sticks',
        unit: 1,
        stages: [2, 3, 4],
        icon: '🧱',
        shortTag: '🧱 Thanh chục',
        title: 'Thanh chục 10 ô',
        subtitle: 'Đọc tháp, tô khối, bù 5/10 & 10+?=Teen',
        desc: '🧱 Thanh chục 10 ô (L12, L14, L18, L23, L26): Đọc nhanh tháp 10 tầng, tô đủ số khối, bù thêm cho đủ 5 hoặc 10 và ghép 2 thanh chục thành số 11–19!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const rawNum = Number(ctx.task.num) || 5;
            const stageId = ctx.task.stageId || '';
            const hint = ctx.task.subModeHint || null;

            let subMode = hint;
            if (!subMode) {
                if (rawNum >= 11 && rawNum <= 19) {
                    subMode = (stageId === 'u1_s3' || rawNum <= 12 && seed % 2 === 0) ? 'ten_stick_read' : 'teens_ten_sticks';
                } else if (stageId === 'u1_s4') {
                    subMode = 'teens_ten_sticks';
                } else {
                    const roll = seed % 3;
                    subMode = roll === 0 ? 'ten_stick_read' : (roll === 1 ? 'ten_stick_build' : 'ten_stick_make_target');
                }
            }

            // Cấu hình bài toán theo từng nhánh
            let targetReadNum = Math.max(1, Math.min(12, rawNum));
            let buildTarget = Math.max(1, Math.min(10, rawNum));
            let builtCount = ctx.singleAnswerMode ? buildTarget : 0;

            let makeGoal = (seed % 2 === 0 && rawNum <= 5) ? 5 : 10;
            let startFilled = makeGoal === 5
                ? Math.max(1, Math.min(4, ((seed + rawNum) % 4) + 1))
                : Math.max(5, Math.min(9, 5 + ((seed + rawNum) % 5)));
            let needAdd = makeGoal - startFilled;
            let addedCount = ctx.singleAnswerMode ? needAdd : 0;

            let teenNum = (rawNum >= 11 && rawNum <= 19) ? rawNum : (11 + (seed % 9));
            let teenOnes = teenNum - 10;
            let teenFilled = ctx.singleAnswerMode ? teenOnes : 0;

            let solved = false;
            const answerTarget = subMode === 'ten_stick_read'
                ? targetReadNum
                : (subMode === 'ten_stick_build'
                    ? buildTarget
                    : (subMode === 'ten_stick_make_target' ? needAdd : teenNum));
            ctx.setAnswerNum(answerTarget);

            function render() {
                if (subMode === 'ten_stick_read') {
                    ctx.setActionBar('');
                    const isCityTwoSticks = targetReadNum > 10;
                    ctx.setQuestionSpeech(
                        isCityTwoSticks
                            ? `Tòa nhà bên trái sáng đủ mười ô, bên phải sáng thêm ${targetReadNum - 10} ô nữa. Tổng cộng có bao nhiêu ô sáng?`
                            : `Cột thanh chục này đang tô màu bao nhiêu ô? Bé đếm nhanh rồi chọn số giúp xe đi qua nhé!`
                    );
                    ctx.setFeedback(
                        isCityTwoSticks
                            ? `🏙️ Cột trái đầy 10 cửa sổ + cột phải thêm ${targetReadNum - 10} ô = mấy ô sáng?`
                            : `🧱 Tháp thanh chục đang sáng bao nhiêu ô? Chọn số đúng để xe qua sa mạc nhé!`,
                        'normal'
                    );

                    const sticksHTML = isCityTwoSticks
                        ? `
                            <div class="flex items-end gap-2">
                                <div class="flex flex-col items-center">
                                    ${Unit1Art.buildVerticalTenStickHTML({ filledA: 10, colorA: '#FBBF24', compact: ctx.compact })}
                                    <span class="font-num text-xs text-[#B45309] mt-0.5">10</span>
                                </div>
                                <span class="font-num text-xl text-[#0369A1] mb-8">+</span>
                                <div class="flex flex-col items-center">
                                    ${Unit1Art.buildVerticalTenStickHTML({ filledA: targetReadNum - 10, colorA: '#38BDF8', compact: ctx.compact })}
                                    <span class="font-num text-xs text-[#0369A1] mt-0.5">?</span>
                                </div>
                            </div>
                        `
                        : `
                            <div class="flex items-end gap-3">
                                <div class="text-3xl sm:text-4xl transition-transform duration-500 ${solved ? 'translate-x-10' : ''}">🚗</div>
                                ${Unit1Art.buildVerticalTenStickHTML({ filledA: targetReadNum, milestone5: true, compact: ctx.compact })}
                                <div class="text-2xl sm:text-3xl">🌵</div>
                            </div>
                        `;

                    ctx.stageEl.innerHTML = `
                        <div class="w-full flex flex-col items-center justify-center gap-1.5 px-1">
                            <div class="text-[10px] sm:text-xs font-bold text-[#92400E] bg-[#FEF3C7] border border-[#FBBF24] px-3 py-0.5 rounded-full">
                                ${isCityTwoSticks ? '🏙️ Tòa nhà đèn đêm (10 + lẻ — Lesson 23)' : '🏜️ Đọc nhanh tháp Thanh chục 10 ô (Lesson 12)'}
                            </div>
                            <div class="bg-gradient-to-b from-[#E0F2FE] via-[#FEF9C3] to-[#FDE68A] border-2 border-[#F59E0B] rounded-2xl px-6 py-2.5 shadow-sm flex items-center justify-center">
                                ${sticksHTML}
                            </div>
                        </div>
                    `;

                    const choices = ctx.singleAnswerMode
                        ? [targetReadNum]
                        : ExerciseRegistry.buildSmartChoices(targetReadNum, ctx.levelNumbers, 5, 1, Math.max(12, targetReadNum));
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === targetReadNum) {
                            solved = true;
                            btn.classList.add(ctx.scope === 'adventure' ? 'correct-pick' : 'duel-key-correct');
                            render();
                            ctx.onSolved({
                                answerNum: targetReadNum,
                                speech: `Đúng rồi! Thanh chục có ${targetReadNum} ô!`,
                                banner: `🚗✨ Tuyệt vời! Có đúng ${targetReadNum} ô trên thanh chục!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `🧱 Chưa phải số ${picked}! Lưu ý vạch đỏ là mốc 5, cả thanh đầy là 10 nhé!`,
                                speech: `Chưa phải số ${picked}, bé đếm lại các ô màu vàng trên thanh chục nhé!`,
                                wrongPickLabel: `chọn ${picked}`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                } else if (subMode === 'ten_stick_build') {
                    ctx.hideKeypad();
                    ctx.setQuestionSpeech(`Bé hãy chạm lên cột thanh chục từ dưới lên để tô đủ ${buildTarget} ô màu nhé!`);
                    ctx.setFeedback(
                        `🧱 Tô đủ ${buildTarget} ô trên thanh chục (đã tô: ${builtCount}/${buildTarget})!`,
                        'normal'
                    );
                    ctx.stageEl.innerHTML = `
                        <div class="w-full flex items-center justify-center gap-4 px-1">
                            <div class="flex flex-col items-center bg-[#FEF3C7] border-2 border-[#F59E0B] rounded-2xl px-4 py-3 shadow-sm">
                                <span class="text-[11px] font-bold text-[#92400E]">Tô đủ số:</span>
                                <span class="font-num text-4xl sm:text-5xl text-[#D97706]">${buildTarget}</span>
                                <span class="text-[11px] font-bold text-[#0369A1] mt-1">Đang có: ${builtCount}</span>
                            </div>
                            <div class="flex flex-col items-center">
                                ${Unit1Art.buildVerticalTenStickHTML({ filledA: builtCount, interactive: !ctx.singleAnswerMode, milestone5: true, compact: ctx.compact, stickId: 'build' })}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-stick-id="build"]').forEach(cell => {
                        cell.addEventListener('click', () => {
                            if (!ctx.canInteract() || ctx.singleAnswerMode) return;
                            const lvl = Number(cell.dataset.level);
                            builtCount = (lvl === builtCount) ? lvl - 1 : lvl;
                            SoundFX.playCountChime(Math.max(1, builtCount));
                            render();
                        });
                    });
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            ${ctx.singleAnswerMode ? '' : `<button type="button" data-act="clear" class="px-3 py-2 rounded-2xl bg-white border-2 border-[#CBD5E1] text-[#475569] font-bold text-xs">🔄 Xóa</button>`}
                            <button type="button" data-act="submit" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">✅ Đủ ${buildTarget} ô rồi!</button>
                        </div>
                    `, (bar) => {
                        const clr = bar.querySelector('[data-act="clear"]');
                        if (clr) clr.addEventListener('click', () => { if (!ctx.canInteract()) return; builtCount = 0; render(); });
                        const sub = bar.querySelector('[data-act="submit"]');
                        if (sub) sub.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (builtCount === buildTarget) {
                                solved = true;
                                render();
                                ctx.onSolved({
                                    answerNum: buildTarget,
                                    speech: `Hoan hô! Bé đã tô đủ ${buildTarget} ô trên thanh chục!`,
                                    banner: `🧱🌟 Chuẩn xác! Đúng ${buildTarget} ô trên thanh chục!`
                                });
                            } else {
                                const diff = builtCount < buildTarget ? `thiếu ${buildTarget - builtCount} ô nữa` : `dư ${builtCount - buildTarget} ô rồi`;
                                ctx.onMistake({
                                    banner: `🧱 Đang có ${builtCount} ô — ${diff}! Bé chỉnh cho đúng ${buildTarget} ô nhé!`,
                                    speech: `Đang có ${builtCount} ô, bé chỉnh cho đúng ${buildTarget} ô nhé!`,
                                    wrongPickLabel: `tô ${builtCount}/${buildTarget}`
                                });
                            }
                        });
                    });
                } else if (subMode === 'ten_stick_make_target') {
                    // Lesson 14 & 18: Có sẵn A ô cam, tô thêm xanh đủ 5 hoặc 10 rồi chọn số ô vừa thêm!
                    const isFilledEnough = addedCount === needAdd;
                    ctx.setQuestionSpeech(
                        `Thanh chục đã có sẵn ${startFilled} ô màu cam. Bé chạm tô thêm màu xanh cho đủ ${makeGoal} ô, rồi chọn số ô vừa tô thêm nhé!`
                    );
                    ctx.setFeedback(
                        isFilledEnough
                            ? `🎯 Đủ ${makeGoal} ô rồi! Vậy ${startFilled} + [ ? ] = ${makeGoal}? Chọn số ô màu xanh vừa thêm bên dưới nhé!`
                            : `🧱 Đã có ${startFilled} ô cam. Chạm vào các ô trống phía trên để tô thêm đủ ${makeGoal} ô!`,
                        isFilledEnough ? 'encourage' : 'normal'
                    );

                    ctx.stageEl.innerHTML = `
                        <div class="w-full flex items-center justify-center gap-3 sm:gap-5 px-1">
                            <div class="flex flex-col items-center gap-1.5 bg-white/95 border-2 border-[#38BDF8] rounded-2xl p-3 shadow-sm">
                                <span class="text-[10px] sm:text-xs font-bold text-[#0369A1]">Bù đủ mốc ${makeGoal} (L14)</span>
                                <div class="font-num text-2xl sm:text-3xl text-[#1E293B] flex items-center gap-1.5">
                                    <span class="text-[#EA580C]">${startFilled}</span>
                                    <span>+</span>
                                    <span class="inline-flex items-center justify-center w-9 h-9 rounded-xl border-2 ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#E0F2FE] border-dashed border-[#0284C7] text-[#0284C7]'}">${solved ? needAdd : '?'}</span>
                                    <span>=</span>
                                    <span class="text-[#7E22CE]">${makeGoal}</span>
                                </div>
                                <span class="text-[11px] font-bold text-[#0284C7]">Ô xanh đã thêm: ${addedCount}</span>
                            </div>
                            ${Unit1Art.buildVerticalTenStickHTML({
                                filledA: startFilled,
                                filledB: addedCount,
                                interactive: !ctx.singleAnswerMode,
                                colorA: '#FB923C',
                                colorB: '#38BDF8',
                                milestone5: makeGoal === 5,
                                compact: ctx.compact,
                                stickId: 'makeGoal'
                            })}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-stick-id="makeGoal"]').forEach(cell => {
                        cell.addEventListener('click', () => {
                            if (!ctx.canInteract() || ctx.singleAnswerMode) return;
                            const lvl = Number(cell.dataset.level);
                            if (lvl <= startFilled) {
                                SoundFX.playCountChime(1);
                                return;
                            }
                            const clamped = Math.min(makeGoal, lvl);
                            const nextAdd = clamped - startFilled;
                            addedCount = (nextAdd === addedCount) ? Math.max(0, addedCount - 1) : nextAdd;
                            SoundFX.playCountChime(Math.max(1, addedCount + 2));
                            render();
                        });
                    });
                    ctx.setActionBar('');
                    const choices = ctx.singleAnswerMode
                        ? [needAdd]
                        : ExerciseRegistry.buildSmartChoices(needAdd, [0, 1, 2, 3, 4, 5], 5, 0, makeGoal);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === needAdd) {
                            addedCount = needAdd;
                            solved = true;
                            btn.classList.add(ctx.scope === 'adventure' ? 'correct-pick' : 'duel-key-correct');
                            render();
                            ctx.onSolved({
                                answerNum: needAdd,
                                speech: `Giỏi quá! ${startFilled} cộng ${needAdd} bằng ${makeGoal}!`,
                                banner: `🧱🌟 Chính xác! ${startFilled} + ${needAdd} = ${makeGoal}!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `🧱 Hãy tô thêm màu xanh tới đúng mốc ${makeGoal} rồi đếm số ô xanh vừa tô nhé!`,
                                speech: `Chưa đúng rồi, bé đếm xem cần thêm mấy ô xanh để đủ ${makeGoal} nhé!`,
                                wrongPickLabel: `chọn ${picked}`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                } else {
                    // Lesson 26: Teens Ten Sticks (10 + [?] = 11..19)
                    ctx.setQuestionSpeech(
                        `Cột trái đã đầy mười ô. Bé chạm tô thêm vào cột phải cho đủ số ${teenNum}, rồi chọn chữ số còn thiếu trong phép tính mười cộng mấy bằng ${teenNum} nhé!`
                    );
                    ctx.setFeedback(
                        teenFilled === teenOnes
                            ? `🎯 Tuyệt! Đủ ${teenNum} rồi! Chọn số ô xanh ở cột phải để hoàn thiện 10 + [?] = ${teenNum}!`
                            : `🧱 Cột trái = 10. Chạm cột phải tô thêm cho đủ ${teenNum} (đang có ${10 + teenFilled})!`,
                        teenFilled === teenOnes ? 'encourage' : 'normal'
                    );
                    ctx.stageEl.innerHTML = `
                        <div class="w-full flex items-center justify-center gap-3 sm:gap-5 px-1">
                            <div class="flex flex-col items-center gap-1 bg-[#FFFBEB] border-2 border-[#F59E0B] rounded-2xl px-3 py-2.5 shadow-sm">
                                <span class="text-[10px] sm:text-xs font-bold text-[#92400E]">Cấu tạo số Teen (L26)</span>
                                <div class="font-num text-xl sm:text-3xl text-[#1E293B] flex items-center gap-1">
                                    <span class="text-[#D97706]">10</span>
                                    <span>+</span>
                                    <span class="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl border-2 ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#E0F2FE] border-dashed border-[#0284C7] text-[#0284C7]'}">${solved ? teenOnes : '?'}</span>
                                    <span>=</span>
                                    <span class="text-[#C9184A]">${teenNum}</span>
                                </div>
                                <span class="text-[11px] font-bold text-[#0369A1]">Tổng đang có: ${10 + teenFilled}</span>
                            </div>
                            <div class="flex items-end gap-2">
                                <div class="flex flex-col items-center">
                                    ${Unit1Art.buildVerticalTenStickHTML({ filledA: 10, colorA: '#FBBF24', compact: ctx.compact })}
                                    <span class="font-num text-xs text-[#B45309] mt-0.5">10</span>
                                </div>
                                <div class="flex flex-col items-center">
                                    ${Unit1Art.buildVerticalTenStickHTML({ filledA: 0, filledB: teenFilled, interactive: !ctx.singleAnswerMode, colorB: '#38BDF8', milestone5: true, compact: ctx.compact, stickId: 'teenOnes' })}
                                    <span class="font-num text-xs text-[#0284C7] mt-0.5">+${teenFilled}</span>
                                </div>
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-stick-id="teenOnes"]').forEach(cell => {
                        cell.addEventListener('click', () => {
                            if (!ctx.canInteract() || ctx.singleAnswerMode) return;
                            const lvl = Number(cell.dataset.level);
                            teenFilled = (lvl === teenFilled) ? lvl - 1 : lvl;
                            SoundFX.playCountChime(Math.max(1, teenFilled));
                            render();
                        });
                    });
                    ctx.setActionBar('');
                    const choices = ctx.singleAnswerMode
                        ? [teenOnes]
                        : ExerciseRegistry.buildSmartChoices(teenOnes, [1, 2, 3, 4, 5, 6, 7, 8, 9], 5, 1, 9);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === teenOnes) {
                            teenFilled = teenOnes;
                            solved = true;
                            btn.classList.add(ctx.scope === 'adventure' ? 'correct-pick' : 'duel-key-correct');
                            render();
                            ctx.onSolved({
                                answerNum: teenNum,
                                speech: `Xuất sắc! Mười cộng ${teenOnes} bằng ${teenNum}!`,
                                banner: `🧱✨ Chuẩn rồi! 10 + ${teenOnes} = ${teenNum}!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `🧱 Chưa đúng! 10 cộng thêm ${picked} bằng ${10 + picked}, chưa phải ${teenNum}!`,
                                speech: `Mười cộng ${picked} là ${10 + picked}, chưa phải ${teenNum}! Bé thử lại nhé!`,
                                wrongPickLabel: `10+${picked}`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                }
            }

            return {
                render,
                revealSolvedState() {
                    solved = true;
                    builtCount = buildTarget;
                    addedCount = needAdd;
                    teenFilled = teenOnes;
                    render();
                }
            };
        }
    });

    /* =====================================================================
     * 4. COUNT ON GROUP — ĐẾM NỐI TIẾP TỪ NHÓM 6 HOẶC 10 (L9, L11, L24, L25)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'count_on_group',
        unit: 1,
        stages: [2, 3, 4],
        icon: '⭕',
        shortTag: '⭕ Đếm nối tiếp',
        title: 'Đếm nối tiếp từ nhóm',
        subtitle: 'Nhóm sẵn 6 hoặc 10 + đếm tiếp phần lẻ',
        desc: '⭕ Đếm nối tiếp (Lessons 9, 11, 24, 25): Chạm vào vòng khoanh sẵn 6 hoặc 10 rồi đếm nối tiếp các vật bên ngoài mà không cần đếm lại từ 1!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const rawNum = Number(ctx.task.num) || 8;
            let baseGroup = 6;
            let totalNum = rawNum;
            if (rawNum >= 11 && rawNum <= 19) {
                baseGroup = 10;
                totalNum = rawNum;
            } else if (rawNum >= 7 && rawNum <= 9) {
                baseGroup = 6;
                totalNum = rawNum;
            } else if (ctx.task.stageId === 'u1_s4') {
                baseGroup = 10;
                totalNum = 13 + (seed % 7); // 13..19
            } else if (ctx.task.stageId === 'u1_s3') {
                baseGroup = 10;
                totalNum = 11 + (seed % 2); // 11..12
            } else {
                baseGroup = seed % 2 === 0 ? 6 : 10;
                totalNum = baseGroup === 6 ? (7 + (seed % 3)) : (10 + (seed % 2));
            }
            const extraCount = totalNum - baseGroup;
            const theme = COUNTABLE_THEMES[(ctx.task.themeIdx || seed) % COUNTABLE_THEMES.length];
            ctx.setAnswerNum(totalNum);

            let groupTapped = false;
            const tappedExtras = new Set();
            let solved = false;

            function render() {
                ctx.setActionBar('');
                ctx.setQuestionSpeech(
                    `Trong vòng tròn đã có sẵn ${baseGroup} ${theme.name}. Bé chạm vào vòng tròn đọc ${baseGroup}, rồi đếm nối tiếp các hình bên ngoài xem tất cả có bao nhiêu nhé!`
                );
                ctx.setFeedback(
                    groupTapped
                        ? `⭕ Đã có ${baseGroup} trong vòng — đếm nối tiếp ${extraCount > 0 ? 'các hình bên ngoài' : ''} rồi chọn tổng nhé!`
                        : `⭕ Chạm vòng tròn "${baseGroup}" rồi đếm nối tiếp các hình bên ngoài nhé!`,
                    'normal'
                );

                const inItems = Array.from({ length: baseGroup }, () =>
                    `<span class="${ctx.compact ? 'w-5 h-5' : 'w-6 h-6 sm:w-7 sm:h-7'} inline-flex items-center justify-center">${theme.svg}</span>`
                ).join('');

                const outItems = Array.from({ length: extraCount }, (_, i) => {
                    const done = tappedExtras.has(i);
                    const stepVal = baseGroup + i + 1;
                    return `
                        <button type="button" data-extra-idx="${i}"
                            class="relative ${ctx.compact ? 'w-9 h-9' : 'w-11 h-11 sm:w-12 sm:h-12'} p-1 rounded-2xl border-2 flex items-center justify-center transition shadow-sm active:scale-95 ${
                                done ? 'bg-[#FEF9C3] border-[#F59E0B] scale-105' : 'bg-white border-[#FFC2D4] hover:border-[#FF5C8A]'
                            }">
                            ${theme.svg}
                            ${done ? `<span class="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 rounded-full bg-[#F59E0B] text-white font-num text-[11px] flex items-center justify-center shadow">${stepVal}</span>` : ''}
                        </button>
                    `;
                }).join('');

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[470px] flex flex-col items-center gap-2 px-1">
                        <div class="text-[10px] sm:text-xs font-bold text-[#6B21A8] bg-[#FAF5FF] border border-[#D8B4FE] px-3 py-0.5 rounded-full">
                            ⭕ Đếm nối tiếp từ nhóm ${baseGroup} (Không đếm lại từ 1!)
                        </div>
                        <div class="w-full flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
                            <button type="button" data-group-circle="1"
                                class="relative rounded-[26px] border-[3px] border-dashed px-3 py-2.5 flex flex-wrap items-center justify-center gap-1 max-w-[170px] sm:max-w-[210px] transition active:scale-95 shadow-sm ${
                                    groupTapped ? 'bg-[#FEF9C3] border-[#F59E0B] ring-2 ring-[#FDE047]' : 'bg-[#FFF0F5] border-[#EC4899] hover:bg-[#FCE7F3]'
                                }">
                                <span class="absolute -top-3 left-3 bg-[#EC4899] text-white font-num text-xs sm:text-sm px-2.5 py-0.5 rounded-full shadow">
                                    Nhóm ${baseGroup}
                                </span>
                                ${inItems}
                            </button>
                            <div class="flex flex-wrap items-center justify-center gap-1.5 max-w-[190px]">
                                ${outItems || '<span class="text-xs font-bold text-[#64748B] bg-white px-2.5 py-1 rounded-xl border border-[#CBD5E1]">+ 0 bên ngoài</span>'}
                            </div>
                        </div>
                    </div>
                `;

                const gBtn = ctx.stageEl.querySelector('[data-group-circle]');
                if (gBtn) {
                    gBtn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        groupTapped = true;
                        SoundFX.playCountChime(6);
                        if (ctx.scope === 'adventure') speakVietnamese(`${baseGroup}!`);
                        render();
                    });
                }
                ctx.stageEl.querySelectorAll('[data-extra-idx]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const idx = Number(btn.dataset.extraIdx);
                        groupTapped = true;
                        tappedExtras.add(idx);
                        const val = baseGroup + tappedExtras.size;
                        SoundFX.playCountChime(Math.min(10, tappedExtras.size + 4));
                        if (ctx.scope === 'adventure') speakVietnamese(`${val}!`);
                        render();
                    });
                });

                const choices = ctx.singleAnswerMode
                    ? [totalNum]
                    : ExerciseRegistry.buildSmartChoices(totalNum, ctx.levelNumbers, 5, Math.max(6, baseGroup), 20);
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === totalNum) {
                        solved = true;
                        btn.classList.add(ctx.scope === 'adventure' ? 'correct-pick' : 'duel-key-correct');
                        ctx.onSolved({
                            answerNum: totalNum,
                            speech: `Đúng rồi! ${baseGroup} thêm ${extraCount} là ${totalNum}!`,
                            banner: `⭕🌟 Chuẩn xác! ${baseGroup} đếm nối tiếp thành ${totalNum}!`
                        });
                    } else {
                        ctx.onMistake({
                            banner: `⭕ Chạm vòng "${baseGroup}" rồi đếm nối tiếp từng hình bên ngoài nhé!`,
                            speech: `Chưa phải ${picked}, bé bắt đầu từ ${baseGroup} rồi đếm tiếp nhé!`,
                            wrongPickLabel: `chọn ${picked}`,
                            wrongBtnEl: btn
                        });
                    }
                });
            }

            return {
                render,
                revealSolvedState() {
                    solved = true;
                    groupTapped = true;
                    for (let i = 0; i < extraCount; i++) tappedExtras.add(i);
                    render();
                }
            };
        }
    });

    /* =====================================================================
     * 5. ADDITION BASIC — DẤU +, =, CỘNG NGANG, CỘNG VỚI 0 & CỘNG DỌC (L13–L39)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'addition_basic',
        unit: 1,
        stages: [2, 3, 4, 5],
        icon: '➕',
        shortTag: '➕ Phép cộng',
        title: 'Phép cộng sơ khai & +0',
        subtitle: 'Dấu +, =, cộng có hình, +0 & đặt tính dọc',
        desc: '➕ Phép cộng Unit 1 (L13, L16–18, L22–23, L25, L27, L36, L38): Làm quen dấu +, =, cộng hình ảnh, tính chất +0, lắp phương trình & cộng đặt tính dọc!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const stageId = ctx.task.stageId || '';
            const hint = ctx.task.subModeHint || null;

            let subMode = hint;
            if (!subMode) {
                if (stageId === 'u1_s2') {
                    subMode = seed % 2 === 0 ? 'signs_intro' : 'add_visual';
                } else if (stageId === 'u1_s3') {
                    const opts = ['add_visual', 'add_plus_zero', 'add_build_equation'];
                    subMode = opts[seed % opts.length];
                } else if (stageId === 'u1_s4') {
                    subMode = seed % 2 === 0 ? 'add_plus_zero' : 'add_visual';
                } else if (stageId === 'u1_s5') {
                    subMode = seed % 2 === 0 ? 'add_vertical_intro' : 'add_plus_zero';
                } else {
                    const opts = ['add_visual', 'add_plus_zero', 'add_vertical_intro', 'signs_intro'];
                    subMode = opts[seed % opts.length];
                }
            }
            if (ctx.compact && subMode === 'add_build_equation') {
                subMode = 'add_visual';
            }

            // Sinh cặp số (a, b) phù hợp từng bài học
            let a = 2, b = 1;
            if (Array.isArray(ctx.task.customPair) && ctx.task.customPair.length === 2) {
                [a, b] = ctx.task.customPair;
            } else if (subMode === 'signs_intro') {
                const pairs = [[1, 2], [2, 1], [2, 2], [3, 1]];
                [a, b] = pairs[seed % pairs.length];
            } else if (subMode === 'add_plus_zero') {
                const isTeen = stageId === 'u1_s4' || stageId === 'u1_s5';
                const bigPool = isTeen ? [10, 11, 12, 13, 14, 15, 18, 19] : [0, 1, 2, 3, 4, 5];
                const nonZero = bigPool[seed % bigPool.length];
                if (seed % 2 === 0) { a = nonZero; b = 0; } else { a = 0; b = nonZero; }
            } else if (subMode === 'add_vertical_intro') {
                const pairs = stageId.startsWith('u2_')
                    ? [[4, 2], [5, 3], [6, 4], [3, 4], [2, 5], [3, 3]]
                    : [[4, 1], [5, 2], [3, 2], [3, 3], [2, 4], [4, 2]];
                [a, b] = pairs[seed % pairs.length];
            } else if (subMode === 'add_build_equation') {
                const pairs = [[1, 2], [2, 1], [2, 2], [2, 3], [1, 3], [1, 4]];
                [a, b] = pairs[seed % pairs.length];
            } else {
                const pairs = stageId.startsWith('u3_')
                    ? [[19, 0], [11, 0], [17, 0], [4, 3], [9, 1], [5, 4], [1, 7], [0, 20], [3, 4]]
                    : (stageId.startsWith('u2_')
                        ? [[18, 1], [19, 1], [20, 0], [3, 4], [2, 5], [5, 3], [4, 4], [6, 1], [0, 12]]
                        : (stageId === 'u1_s2'
                            ? [[1, 2], [2, 1], [2, 2], [3, 1]]
                            : [[2, 2], [1, 3], [2, 3], [3, 3], [2, 4], [3, 4], [1, 4], [0, 3]]));
                [a, b] = pairs[seed % pairs.length];
            }
            const sum = a + b;
            ctx.setAnswerNum(sum);

            const storyThemes = [
                { title: '🦋 Ao chuồn chuồn (L13)', icon: '🦋', leftLbl: 'Trên đá', rightLbl: 'Trên cành' },
                { title: '🐌 Cộng chú ốc sên (L16)', icon: '🐌', leftLbl: 'Nhóm trái', rightLbl: 'Nhóm phải' },
                { title: '🐿️ Sóc nhặt hạt (L18)', icon: '🌰', leftLbl: 'Giỏ 1', rightLbl: 'Giỏ 2' },
                { title: '🍊 Vườn cam Raven (L22)', icon: '🍊', leftLbl: 'Khay 1', rightLbl: 'Khay 2' },
                { title: '🧁 Bánh kem ngọt (L27)', icon: '🧁', leftLbl: 'Đĩa 1', rightLbl: 'Đĩa 2' }
            ];
            const theme = storyThemes[seed % storyThemes.length];

            let solved = false;
            let showSticksHint = false;
            // Cho signs_intro: đặt dấu '+' và '=' vào 2 ô trống
            let signSlot1 = ctx.singleAnswerMode ? '+' : '';
            let signSlot2 = ctx.singleAnswerMode ? '=' : '';
            // Cho add_build_equation: 5 ô [a, +, b, =, sum]
            const targetSeq = [String(a), '+', String(b), '=', String(sum)];
            let builtSeq = ctx.singleAnswerMode ? [...targetSeq] : [];
            const shuffledTiles = ExerciseRegistry.seededShuffle(
                targetSeq.map((val, idx) => ({ id: idx, val })),
                seed + 41
            );
            let usedTileIds = new Set(ctx.singleAnswerMode ? [0, 1, 2, 3, 4] : []);

            function render() {
                if (subMode === 'signs_intro') {
                    ctx.hideKeypad();
                    const needSym = !signSlot1 ? '+' : '=';
                    ctx.setQuestionSpeech(
                        !signSlot1
                            ? `Bé đặt DẤU CỘNG vào ô màu tím giữa ${a} và ${b} để gộp hai nhóm lại nhé!`
                            : `Tuyệt lắm! Giờ bé đặt DẤU BẰNG vào ô màu xanh trước tổng ${sum} nhé!`
                    );
                    ctx.setFeedback(
                        ctx.singleAnswerMode
                            ? `👀 ${a} + ${b} = ${sum}: Dấu + là gộp thêm, dấu = là tổng cộng! Bấm nút bên dưới nhé!`
                            : (!signSlot1
                                ? `➕ Chạm vào DẤU CỘNG (+) để gộp ${a} và ${b} lại nhé!`
                                : `＝ Chạm vào DẤU BẰNG (=) để ra kết quả ${sum} nhé!`),
                        'normal'
                    );
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2.5 px-1">
                            <div class="text-[11px] font-bold text-[#6B21A8] bg-[#FAF5FF] border border-[#D8B4FE] px-3 py-0.5 rounded-full">
                                🦋 Làm quen dấu Cộng (+) &amp; dấu Bằng (=) — Lesson 13
                            </div>
                            <div class="flex items-center justify-center gap-2 bg-white border-2 border-[#E9D5FF] rounded-2xl px-4 py-3 shadow-sm font-num text-3xl sm:text-4xl text-[#1E293B]">
                                <span>${a}</span>
                                <span class="w-11 h-11 rounded-xl border-2 flex items-center justify-center ${signSlot1 ? 'bg-[#F3E8FF] border-[#9333EA] text-[#7E22CE]' : 'bg-[#FAF5FF] border-dashed border-[#A855F7] text-[#C084FC] animate-pulse'}">${signSlot1 || '?'}</span>
                                <span>${b}</span>
                                <span class="w-11 h-11 rounded-xl border-2 flex items-center justify-center ${signSlot2 ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#F0FDF4] border-dashed border-[#4ADE80] text-[#86EFAC]'}">${signSlot2 || '?'}</span>
                                <span class="text-[#C9184A]">${sum}</span>
                            </div>
                            ${ctx.singleAnswerMode ? '' : `
                                <div class="flex items-center justify-center gap-4">
                                    <button type="button" data-sign="+" class="num-card w-20 h-14 rounded-2xl font-num text-3xl text-[#7E22CE] flex flex-col items-center justify-center leading-none">
                                        <span>+</span><span class="text-[10px] font-bold">Cộng</span>
                                    </button>
                                    <button type="button" data-sign="=" class="num-card w-20 h-14 rounded-2xl font-num text-3xl text-[#15803D] flex flex-col items-center justify-center leading-none">
                                        <span>=</span><span class="text-[10px] font-bold">Bằng</span>
                                    </button>
                                </div>
                            `}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-sign]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const sym = btn.dataset.sign;
                            if (sym === needSym) {
                                if (!signSlot1) {
                                    signSlot1 = '+';
                                    SoundFX.playCountChime(5);
                                    render();
                                } else {
                                    signSlot2 = '=';
                                    solved = true;
                                    render();
                                    ctx.onSolved({
                                        answerNum: sum,
                                        speech: `Xuất sắc! ${a} cộng ${b} bằng ${sum}!`,
                                        banner: `➕✨ Đúng rồi! ${a} + ${b} = ${sum}!`
                                    });
                                }
                            } else {
                                ctx.onMistake({
                                    banner: needSym === '+' ? '➕ Ô tím cần DẤU CỘNG (+) hình chữ thập nhé!' : '＝ Ô xanh cần DẤU BẰNG (=) gồm 2 nét ngang nhé!',
                                    speech: needSym === '+' ? 'Ô tím cần dấu cộng nhé!' : 'Ô xanh cần dấu bằng nhé!',
                                    wrongPickLabel: `chọn ${sym}`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                    ctx.setActionBar(
                        ctx.singleAnswerMode ? `<div class="flex justify-center"><button type="button" data-act="singleGo" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">✍️ Đã hiểu dấu + và = — Tiếp tục!</button></div>` : '',
                        (bar) => {
                            const b1 = bar.querySelector('[data-act="singleGo"]');
                            if (b1) b1.addEventListener('click', () => ctx.onSolved({ answerNum: sum, speech: `${a} cộng ${b} bằng ${sum}!`, banner: `🌟 ${a} + ${b} = ${sum}!` }));
                        }
                    );
                    return;
                }

                if (subMode === 'add_build_equation') {
                    ctx.hideKeypad();
                    ctx.setQuestionSpeech(`Nhìn hai nhóm hình rồi chạm xếp các thẻ theo đúng thứ tự thành phép tính cộng ${a} cộng ${b} bằng ${sum} nhé!`);
                    ctx.setFeedback(`🧩 Xếp các thẻ thành phép tính đúng: ${a} + ${b} = ${sum}`, 'normal');
                    const leftIcons = Array.from({ length: a }, () => `<span class="text-xl sm:text-2xl">${theme.icon}</span>`).join('');
                    const rightIcons = Array.from({ length: b }, () => `<span class="text-xl sm:text-2xl">${theme.icon}</span>`).join('');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="flex items-center justify-center gap-3">
                                <div class="bg-[#EFF6FF] border-2 border-[#60A5FA] rounded-xl px-2.5 py-1 flex items-center gap-0.5">${leftIcons}</div>
                                <span class="font-num text-xl text-[#7E22CE]">+</span>
                                <div class="bg-[#FFF0F5] border-2 border-[#F472B6] rounded-xl px-2.5 py-1 flex items-center gap-0.5">${rightIcons}</div>
                            </div>
                            <div class="flex items-center justify-center gap-1.5 bg-white border-2 border-[#FDE68A] rounded-2xl px-3 py-2 shadow-inner">
                                ${[0, 1, 2, 3, 4].map(i => `
                                    <div class="w-10 h-11 sm:w-12 sm:h-12 rounded-xl border-2 font-num text-xl sm:text-2xl flex items-center justify-center ${
                                        builtSeq[i] ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FFFBEB] border-dashed border-[#F59E0B] text-[#CBD5E1]'
                                    }">${builtSeq[i] || '_'}</div>
                                `).join('')}
                            </div>
                            ${ctx.singleAnswerMode ? '' : `
                                <div class="flex items-center justify-center gap-2 flex-wrap">
                                    ${shuffledTiles.map(t => {
                                        const used = usedTileIds.has(t.id);
                                        return `
                                            <button type="button" data-tile-id="${t.id}" ${used ? 'disabled' : ''}
                                                class="num-card w-12 h-12 rounded-2xl font-num text-2xl text-[#5A1830] flex items-center justify-center transition ${used ? 'opacity-25 scale-90' : ''}">
                                                ${t.val}
                                            </button>
                                        `;
                                    }).join('')}
                                </div>
                            `}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-tile-id]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const id = Number(btn.dataset.tileId);
                            const tile = shuffledTiles.find(t => t.id === id);
                            if (!tile || usedTileIds.has(id)) return;
                            const nextSlot = builtSeq.length;
                            // Cho phép giao hoán a+b hoặc b+a
                            const validForSlot = (nextSlot === 0 && (tile.val === String(a) || tile.val === String(b)))
                                || (nextSlot === 1 && tile.val === '+')
                                || (nextSlot === 2 && ((builtSeq[0] === String(a) && tile.val === String(b)) || (builtSeq[0] === String(b) && tile.val === String(a))))
                                || (nextSlot === 3 && tile.val === '=')
                                || (nextSlot === 4 && tile.val === String(sum));

                            if (validForSlot) {
                                usedTileIds.add(id);
                                builtSeq.push(tile.val);
                                SoundFX.playCountChime(builtSeq.length + 2);
                                render();
                                if (builtSeq.length === 5) {
                                    solved = true;
                                    ctx.onSolved({
                                        answerNum: sum,
                                        speech: `Siêu quá! Bé đã ghép đúng phép tính ${builtSeq.join(' ')}!`,
                                        banner: `🧩🌟 Chuẩn rồi! ${builtSeq.join(' ')}!`
                                    });
                                }
                            } else {
                                ctx.onMistake({
                                    banner: `🧩 Ô tiếp theo cần ${nextSlot === 1 ? 'dấu +' : (nextSlot === 3 ? 'dấu =' : 'con số đúng của phép cộng')} nhé!`,
                                    speech: `Thẻ đó chưa đúng vị trí, bé chọn thẻ khác nhé!`,
                                    wrongPickLabel: `xếp ${tile.val}`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                    ctx.setActionBar(
                        ctx.singleAnswerMode ? `<div class="flex justify-center"><button type="button" data-act="sOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">✍️ Đã xem phép tính — Tiếp!</button></div>` : '',
                        (bar) => {
                            const b1 = bar.querySelector('[data-act="sOk"]');
                            if (b1) b1.addEventListener('click', () => ctx.onSolved({ answerNum: sum, speech: `${a} cộng ${b} bằng ${sum}!` }));
                        }
                    );
                    return;
                }

                // Các nhánh chọn đáp án bằng bàn phím số: add_visual, add_plus_zero, add_vertical_intro, add_assess_plain
                const isVertical = subMode === 'add_vertical_intro';
                const isPlainAssess = subMode === 'add_assess_plain';
                const isPlusZero = subMode === 'add_plus_zero';

                ctx.setQuestionSpeech(`${a} cộng ${b} bằng mấy? Bé tính rồi chọn đáp án đúng nhé!`);
                ctx.setFeedback(
                    isPlainAssess
                        ? `🏆 Kiểm tra Unit 1: ${a} + ${b} = ?`
                        : (isVertical
                            ? `📐 Cộng đặt tính dọc: ${a} + ${b} = ? (Có thể bấm nút 💡 mở que tính nếu cần!)`
                            : (isPlusZero
                                ? `✨ Quy luật cộng với 0: ${a} + ${b} bằng mấy nhỉ?`
                                : `${theme.title}: ${a} + ${b} = ? Bé đếm gộp 2 nhóm nhé!`)),
                    'normal'
                );

                const makeTray = (cnt, bgClass) => {
                    if (cnt === 0) {
                        return `<div class="px-3 py-2 rounded-xl border-2 border-dashed border-[#CBD5E1] bg-white/80 text-[11px] font-bold text-[#94A3B8]">Trống (0)</div>`;
                    }
                    if (cnt > 8) {
                        return `<div class="px-3 py-1.5 rounded-xl border-2 ${bgClass} font-num text-xl text-[#1E293B]">${theme.icon} × ${cnt}</div>`;
                    }
                    return `<div class="px-2.5 py-1.5 rounded-xl border-2 ${bgClass} flex flex-wrap items-center justify-center gap-0.5 max-w-[135px]">${
                        Array.from({ length: cnt }, () => `<span class="${ctx.compact ? 'text-base' : 'text-lg sm:text-2xl'}">${theme.icon}</span>`).join('')
                    }</div>`;
                };

                if (isVertical) {
                    const helperHTML = showSticksHint ? `
                        <div class="flex items-center justify-center gap-2 mt-1 bg-[#FFFBEB] border border-[#FCD34D] rounded-xl px-2.5 py-1">
                            <span>${Array.from({ length: a }, () => '🥢').join('')}</span>
                            <span class="font-bold text-[#EA580C]">+</span>
                            <span>${Array.from({ length: b }, () => '🥢').join('')}</span>
                        </div>
                    ` : '';
                    ctx.stageEl.innerHTML = `
                        <div class="w-full flex flex-col items-center gap-1.5 px-1">
                            <div class="bg-white border-2 border-[#93C5FD] rounded-2xl px-7 py-2.5 shadow-sm flex flex-col items-end font-num text-3xl sm:text-4xl text-[#1E3A8A] leading-tight min-w-[120px]">
                                <div>${a}</div>
                                <div class="flex items-center gap-3"><span class="text-[#EC4899]">+</span><span>${b}</span></div>
                                <div class="w-full h-[3px] bg-[#1E3A8A] rounded my-1"></div>
                                <div class="text-[#16A34A]">${solved ? sum : '?'}</div>
                            </div>
                            ${helperHTML}
                        </div>
                    `;
                    ctx.setActionBar(
                        `<div class="flex justify-center"><button type="button" data-act="toggleHint" class="px-3 py-1.5 rounded-xl bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#92400E] font-bold text-xs">${showSticksHint ? '🙈 Ẩn que tính' : '💡 Mở que tính hỗ trợ'}</button></div>`,
                        (bar) => {
                            const hb = bar.querySelector('[data-act="toggleHint"]');
                            if (hb) hb.addEventListener('click', () => { showSticksHint = !showSticksHint; SoundFX.playCountChime(4); render(); });
                        }
                    );
                } else {
                    ctx.setActionBar('');
                    const visualsHTML = isPlainAssess ? '' : `
                        <div class="flex items-center justify-center gap-2 sm:gap-3 transition-all ${solved ? 'scale-105' : ''}">
                            ${makeTray(a, 'bg-[#EFF6FF] border-[#93C5FD]')}
                            <span class="font-num text-2xl text-[#7E22CE]">+</span>
                            ${makeTray(b, 'bg-[#FFF0F5] border-[#F9A8D4]')}
                        </div>
                    `;
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            ${visualsHTML}
                            <div class="bg-white border-2 border-[#FDBA74] rounded-2xl px-5 py-2 shadow-sm font-num text-3xl sm:text-4xl text-[#1E293B] flex items-center gap-2">
                                <span class="text-[#2563EB]">${a}</span>
                                <span class="text-[#7E22CE]">+</span>
                                <span class="text-[#DB2777]">${b}</span>
                                <span class="text-[#15803D]">=</span>
                                <span class="inline-flex items-center justify-center min-w-[44px] h-10 sm:h-12 px-2 rounded-xl border-2 ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-dashed border-[#F59E0B] text-[#B45309]'}">${solved ? sum : '?'}</span>
                            </div>
                        </div>
                    `;
                }

                const choices = ctx.singleAnswerMode
                    ? [sum]
                    : ExerciseRegistry.buildSmartChoices(sum, null, 5, 0, Math.max(10, sum + 2));
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === sum) {
                        solved = true;
                        btn.classList.add(ctx.scope === 'adventure' ? 'correct-pick' : 'duel-key-correct');
                        render();
                        ctx.onSolved({
                            answerNum: sum,
                            speech: `Đúng rồi! ${a} cộng ${b} bằng ${sum}!`,
                            banner: `➕🌟 Chuẩn xác! ${a} + ${b} = ${sum}!`
                        });
                    } else {
                        ctx.onMistake({
                            banner: isPlusZero
                                ? `💡 Nhớ nhé: bất kì số nào cộng với 0 vẫn giữ nguyên số đó!`
                                : `➕ Chưa phải ${picked}! Bé đếm gộp ${a} với ${b} xem được mấy nhé!`,
                            speech: isPlusZero ? `Số cộng với không thì vẫn bằng chính nó nhé!` : `Chưa phải ${picked}, bé đếm gộp lại nhé!`,
                            wrongPickLabel: `chọn ${picked}`,
                            wrongBtnEl: btn
                        });
                    }
                });
            }

            return {
                render,
                revealSolvedState() {
                    solved = true;
                    signSlot1 = '+';
                    signSlot2 = '=';
                    builtSeq = [...targetSeq];
                    render();
                }
            };
        }
    });

    /* =====================================================================
     * 6. TALLY MARKS — GẠCH ĐẾM ĐẾN 5 (TỰ BÓ NÉT THỨ 5) (L19, L26, L39)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'tally_marks',
        unit: 1,
        stages: [3, 4, 6, 9],
        icon: '🪵',
        shortTag: '🪵 Gạch đếm',
        title: 'Gạch đếm đến 10 (Tally)',
        subtitle: 'Đọc gạch, tự bó 5 & hai bó 10 (L19, L41)',
        desc: '🪵 Gạch đếm đến 5 & đến 10 (Lessons 19, 41): Đọc nhanh bó 5 và hai bó 10, chạm tạo gạch tự động kéo chéo bó 5 và làm phép cộng bằng gạch đếm!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const rawNum = Number(ctx.task.num) || 5;
            const stageId = ctx.task.stageId || '';
            const hint = ctx.task.subModeHint || null;
            const isUpTo10 = stageId.startsWith('u2_') || hint === 'tally_make_10' || rawNum >= 6;
            const maxTally = isUpTo10 ? 10 : 5;
            const subMode = (hint === 'tally_make_10' ? 'tally_make' : hint) || (ctx.compact
                ? (seed % 2 === 0 ? 'tally_read' : 'tally_add')
                : (['tally_read', 'tally_make', 'tally_add'][seed % 3]));

            const targetNum = hint === 'tally_make_10'
                ? 10
                : (isUpTo10
                    ? Math.max(5, Math.min(10, rawNum >= 5 && rawNum <= 10 ? rawNum : (6 + (seed % 5))))
                    : Math.max(1, Math.min(5, ((rawNum - 1) % 5 + 5) % 5 + 1)));
            const addPairs = isUpTo10
                ? [[3, 3], [4, 2], [5, 2], [5, 3], [5, 4], [5, 5], [4, 4]]
                : [[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2], [4, 1]];
            const [ta, tb] = (Array.isArray(ctx.task.customPair) && ctx.task.customPair.length === 2)
                ? ctx.task.customPair
                : addPairs[seed % addPairs.length];
            const addSum = Math.min(maxTally, ta + tb);
            const answerNum = subMode === 'tally_add' ? addSum : targetNum;
            ctx.setAnswerNum(answerNum);

            let createdCount = ctx.singleAnswerMode ? targetNum : 0;
            let solved = false;

            function render() {
                if (subMode === 'tally_read') {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(isUpTo10
                        ? 'Khung gỗ này có bao nhiêu gạch đếm? Nhớ mỗi bó gạch chéo là 5, hai bó là 10 nhé!'
                        : 'Khung gỗ này có bao nhiêu gạch đếm? Nhớ bó có gạch chéo là 5 nhé!');
                    ctx.setFeedback(isUpTo10
                        ? '🪵 Đếm từ bó 5 (5 ➔ 6, 7, 8... hoặc 2 bó = 10!) rồi chọn số đúng nhé!'
                        : '🪵 Đếm số gạch trong bảng gỗ (bó gạch chéo là 5!) rồi chọn số đúng nhé!', 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[380px] flex flex-col items-center gap-2 px-1">
                            <div class="text-[11px] font-bold text-[#166534] bg-[#DCFCE7] border border-[#86EFAC] px-3 py-0.5 rounded-full">
                                🪵 Đọc gạch đếm (${isUpTo10 ? '1–10 • Lesson 41' : '1–5 • Lesson 19'})
                            </div>
                            <div class="bg-[#FFFBEB] border-[3px] border-[#D97706] rounded-2xl px-6 py-3 shadow-md">
                                ${Unit1Art.buildTallySVG(targetNum, { width: isUpTo10 ? 120 : 112, height: 64 })}
                            </div>
                        </div>
                    `;
                    const choices = ctx.singleAnswerMode
                        ? [targetNum]
                        : (isUpTo10 ? ExerciseRegistry.buildSmartChoices(targetNum, [5, 6, 7, 8, 9, 10], 5, 1, 10) : [1, 2, 3, 4, 5]);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === targetNum) {
                            solved = true;
                            btn.classList.add(ctx.scope === 'adventure' ? 'correct-pick' : 'duel-key-correct');
                            ctx.onSolved({
                                answerNum: targetNum,
                                speech: targetNum === 10 ? 'Tuyệt vời! Hai bó năm chính là mười!' : (targetNum === 5 ? 'Tuyệt vời! Bó có nét gạch chéo chính là năm!' : `Đúng rồi! Có ${targetNum} gạch đếm!`),
                                banner: `🪵🌟 Chuẩn xác! Có đúng ${targetNum} gạch đếm!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: isUpTo10 ? '🪵 Mẹo hay: 1 bó chéo = 5, 2 bó chéo = 10! Đếm tiếp từ 5 nhé!' : '🪵 Mẹo hay: 4 gạch đứng + 1 gạch chéo luôn là BÓ 5 đấy!',
                                speech: isUpTo10 ? 'Một bó chéo là năm, hai bó chéo là mười, bé đếm tiếp từ năm nhé!' : `Chưa phải ${picked}, bé đếm lại các nét gạch nhé!`,
                                wrongPickLabel: `chọn ${picked}`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                } else if (subMode === 'tally_make') {
                    ctx.hideKeypad();
                    const itemEmoji = isUpTo10 ? '🧵' : '🦉';
                    const itemWord = isUpTo10 ? 'cuộn chỉ' : 'chú cú';
                    const iconsHTML = Array.from({ length: targetNum }, () => `<span class="${isUpTo10 ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'}">${itemEmoji}</span>`).join('');
                    ctx.setQuestionSpeech(`Có ${targetNum} ${itemWord}! Bé bấm thêm gạch để tạo đủ ${targetNum} gạch đếm vào bảng xanh nhé!`);
                    ctx.setFeedback(
                        createdCount === 10
                            ? '✨ Hai bó năm là MƯỜI rồi! Bấm "✅ Xong!" để nộp bài nhé!'
                            : (createdCount === 5
                                ? '✨ Đã bó thành 1 BÓ NĂM! Tiếp tục thêm hoặc bấm "✅ Xong!" nhé!'
                                : `🪵 Đếm ${itemWord} rồi chạm bảng xanh thêm đủ gạch (đang có: ${createdCount})!`),
                        createdCount === 5 || createdCount === 10 ? 'encourage' : 'normal'
                    );
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] flex flex-col items-center gap-2 px-1">
                            <div class="bg-[#FEF3C7] border-2 border-[#FBBF24] rounded-2xl px-3 py-1.5 flex flex-wrap items-center justify-center gap-1 shadow-sm">
                                ${iconsHTML}
                            </div>
                            <button type="button" data-tally-board="1"
                                class="w-full max-w-[290px] bg-[#ECFDF5] hover:bg-[#D1FAE5] border-[3px] border-[#10B981] rounded-2xl py-2 px-4 shadow-md transition active:scale-95 flex flex-col items-center">
                                ${Unit1Art.buildTallySVG(createdCount, { width: 112, height: 56 })}
                                <span class="text-[11px] font-bold text-[#047857] mt-0.5">👆 Chạm bảng để +1 gạch (${createdCount}/${maxTally})</span>
                            </button>
                        </div>
                    `;
                    const addOneTally = () => {
                        if (!ctx.canInteract() || ctx.singleAnswerMode) return;
                        if (createdCount < maxTally) {
                            createdCount++;
                            SoundFX.playCountChime(((createdCount - 1) % 10) + 1);
                            if (createdCount === 5 && ctx.scope === 'adventure') {
                                speakVietnamese('Năm! Bó lại thành một bó năm!');
                            } else if (createdCount === 10 && ctx.scope === 'adventure') {
                                speakVietnamese('Năm cộng năm là mười! Hai bó năm!');
                            }
                            render();
                        }
                    };
                    const board = ctx.stageEl.querySelector('[data-tally-board]');
                    if (board) board.addEventListener('click', addOneTally);
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            ${ctx.singleAnswerMode ? '' : `
                                <button type="button" data-act="minus" class="px-3 py-2 rounded-2xl bg-white border-2 border-[#FDA4AF] text-[#BE123C] font-bold text-xs">➖ Bớt 1</button>
                                <button type="button" data-act="plus" class="px-3 py-2 rounded-2xl bg-[#ECFDF5] border-2 border-[#34D399] text-[#047857] font-bold text-xs">➕ Thêm 1 gạch |</button>
                            `}
                            <button type="button" data-act="submit" class="btn-candy-green px-4 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">✅ Xong!</button>
                        </div>
                    `, (bar) => {
                        const mBtn = bar.querySelector('[data-act="minus"]');
                        if (mBtn) mBtn.addEventListener('click', () => { if (!ctx.canInteract()) return; createdCount = Math.max(0, createdCount - 1); SoundFX.playCountChime(2); render(); });
                        const pBtn = bar.querySelector('[data-act="plus"]');
                        if (pBtn) pBtn.addEventListener('click', addOneTally);
                        const sBtn = bar.querySelector('[data-act="submit"]');
                        if (sBtn) sBtn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (createdCount === targetNum) {
                                solved = true;
                                render();
                                ctx.onSolved({
                                    answerNum: targetNum,
                                    speech: `Xuất sắc! Bé đã tạo đúng ${targetNum} gạch đếm!`,
                                    banner: `🪵🌟 Chuẩn xác! Đúng ${targetNum} gạch đếm cho ${targetNum} ${itemWord}!`
                                });
                            } else {
                                ctx.onMistake({
                                    banner: `${itemEmoji} Có ${targetNum} ${itemWord}, nhưng bảng mới có ${createdCount} gạch! Bé chỉnh lại nhé!`,
                                    speech: `Có ${targetNum} ${itemWord}, bảng đang có ${createdCount} gạch, bé chỉnh lại nhé!`,
                                    wrongPickLabel: `tạo ${createdCount}/${targetNum} gạch`
                                });
                            }
                        });
                    });
                } else {
                    // tally_add: [ || ] + [ || ] = ? (hỗ trợ tổng đến 10!)
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Phép cộng gạch đếm: ${ta} gạch cộng ${tb} gạch bằng bao nhiêu? Bé chọn đáp án đúng nhé!`);
                    ctx.setFeedback(`🪵 Cộng gạch đếm: ${ta} + ${tb} = ?`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[450px] flex flex-col items-center gap-2 px-1">
                            <div class="flex items-center justify-center gap-1.5 sm:gap-2 bg-[#FFFBEB] border-2 border-[#F59E0B] rounded-2xl px-2.5 py-2 shadow-sm flex-wrap">
                                <div class="bg-white border border-[#FCD34D] rounded-xl px-1.5 py-1">${Unit1Art.buildTallySVG(ta, { width: ctx.compact ? 52 : 68, height: 40 })}</div>
                                <span class="font-num text-xl sm:text-2xl text-[#EA580C]">+</span>
                                <div class="bg-white border border-[#FCD34D] rounded-xl px-1.5 py-1">${Unit1Art.buildTallySVG(tb, { width: ctx.compact ? 52 : 68, height: 40 })}</div>
                                <span class="font-num text-xl sm:text-2xl text-[#15803D]">=</span>
                                <div class="min-w-[54px] h-11 rounded-xl border-2 flex items-center justify-center font-num text-2xl ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-dashed border-[#F59E0B] text-[#B45309]'}">
                                    ${solved ? Unit1Art.buildTallySVG(addSum, { width: 64, height: 36 }) : '?'}
                                </div>
                            </div>
                        </div>
                    `;
                    const choices = ctx.singleAnswerMode
                        ? [addSum]
                        : (isUpTo10 ? ExerciseRegistry.buildSmartChoices(addSum, [4, 5, 6, 7, 8, 9, 10], 5, 2, 10) : [1, 2, 3, 4, 5]);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === addSum) {
                            solved = true;
                            btn.classList.add(ctx.scope === 'adventure' ? 'correct-pick' : 'duel-key-correct');
                            render();
                            ctx.onSolved({
                                answerNum: addSum,
                                speech: `Giỏi quá! ${ta} gạch cộng ${tb} gạch bằng ${addSum}!`,
                                banner: `🪵✨ Đúng rồi! ${ta} + ${tb} = ${addSum} gạch đếm!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `🪵 Chưa đúng rồi! Bé đếm gộp tất cả các gạch ở cả hai bên nhé!`,
                                speech: `Bé đếm gộp tất cả các gạch ở hai bên nhé!`,
                                wrongPickLabel: `chọn ${picked}`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                }
            }

            return {
                render,
                revealSolvedState() {
                    solved = true;
                    createdCount = targetNum;
                    render();
                }
            };
        }
    });

    /* =====================================================================
     * 7. MULTI REP NUMBER & ZERO CONCEPT — 4 CÁCH BIỂU DIỄN & SỐ 0 (L18, L20)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'multi_rep_number',
        unit: 1,
        stages: [3],
        icon: '🎲',
        shortTag: '🎲 4 cách & Số 0',
        title: 'Số 0 & 4 biểu diễn số',
        subtitle: 'Tìm hộp 0 vật & kết nối Xúc xắc–Số–Gạch–Khung',
        desc: '🎲 Khái niệm Số 0 (Lesson 18) & 4 cách biểu diễn 1 con số (Lesson 20): Tìm chiếc hộp trống có 0 đồ vật và hoàn thiện thẻ cam gồm Xúc xắc, Chữ số, Gạch đếm & Khung 5 ô!',
        tracePolicy: 'optional_target',
        duelReady: 'compact',
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const rawNum = Number(ctx.task.num);
            const useZeroEmpty = rawNum === 0 || (seed % 3 === 0);

            if (useZeroEmpty) {
                // Lesson 18: Tìm các hộp có 0 chiếc đồng hồ / bánh / trứng
                ctx.setAnswerNum(0);
                const zeroThemes = [
                    { name: 'chiếc đồng hồ', emoji: '⌚', box: 'Hộp đồng hồ' },
                    { name: 'chiếc bánh ngọt', emoji: '🧁', box: 'Hộp bánh' },
                    { name: 'quả trứng', emoji: '🥚', box: 'Tổ chim' }
                ];
                const zt = zeroThemes[seed % zeroThemes.length];
                const boxes = ExerciseRegistry.seededShuffle([
                    { count: 0 },
                    { count: ctx.compact ? 2 : 0 },
                    { count: 1 + (seed % 3) },
                    { count: 2 + (seed % 3) }
                ], seed + 19);
                const emptyIds = boxes.map((b, i) => (b.count === 0 ? i : -1)).filter(i => i >= 0);
                let pickedEmpty = new Set(ctx.singleAnswerMode ? emptyIds : []);
                let solved = false;

                function renderZero() {
                    ctx.hideKeypad();
                    ctx.setQuestionSpeech(`Số không nghĩa là không có cái nào cả! Bé hãy chạm vào chiếc hộp có 0 ${zt.name} nhé!`);
                    ctx.setFeedback(
                        emptyIds.length > 1
                            ? `0️⃣ Chạm vào TẤT CẢ các hộp có 0 ${zt.name} (${pickedEmpty.size}/${emptyIds.length})!`
                            : `0️⃣ Chiếc hộp nào có 0 ${zt.name} (trống rỗng)? Chạm vào nhé!`,
                        'normal'
                    );
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] flex flex-col items-center gap-2 px-1">
                            <div class="text-[11px] font-bold text-[#9A3412] bg-[#FFEDD5] border border-[#FDBA74] px-3 py-0.5 rounded-full">
                                0️⃣ Khái niệm Số 0 = Không có gì! (Lesson 18)
                            </div>
                            <div class="w-full grid grid-cols-2 sm:grid-cols-4 gap-2">
                                ${boxes.map((b, idx) => {
                                    const ok = pickedEmpty.has(idx);
                                    return `
                                        <button type="button" data-zbox="${idx}"
                                            class="p-2.5 min-h-[76px] rounded-2xl border-2 flex flex-col items-center justify-center gap-1 shadow-sm transition active:scale-95 ${
                                                ok ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#CBD5E1] hover:border-[#F59E0B]'
                                            }">
                                            <div class="flex flex-wrap items-center justify-center gap-0.5 min-h-[34px]">
                                                ${b.count === 0
                                                    ? `<span class="text-[11px] font-bold ${ok ? 'text-[#15803D]' : 'text-[#94A3B8]'}">${ok ? '✓ Số 0!' : '(Trống)'}</span>`
                                                    : Array.from({ length: b.count }, () => `<span class="text-xl">${zt.emoji}</span>`).join('')}
                                            </div>
                                            <span class="text-[10px] font-bold text-[#64748B]">${zt.box} ${idx + 1}</span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-zbox]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const idx = Number(btn.dataset.zbox);
                            if (boxes[idx].count === 0) {
                                pickedEmpty.add(idx);
                                SoundFX.playCountChime(6);
                                renderZero();
                                if (emptyIds.every(id => pickedEmpty.has(id))) {
                                    solved = true;
                                    ctx.onSolved({
                                        answerNum: 0,
                                        speech: `Đúng rồi! Hộp trống rỗng chính là số không!`,
                                        banner: `0️⃣🌟 Tuyệt vời! Số 0 nghĩa là không có ${zt.name} nào cả!`
                                    });
                                }
                            } else {
                                ctx.onMistake({
                                    banner: `👀 Hộp này đang có ${boxes[idx].count} ${zt.name}! Mình tìm hộp TRỐNG RỖNG (0 vật) cơ!`,
                                    speech: `Hộp này vẫn có ${boxes[idx].count} cái, bé tìm hộp trống không có cái nào nhé!`,
                                    wrongPickLabel: `hộp có ${boxes[idx].count}`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                    ctx.setActionBar(
                        ctx.singleAnswerMode ? `<div class="flex justify-center"><button type="button" data-act="zGo" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">✍️ Đã hiểu Số 0 — Tiếp tục!</button></div>` : '',
                        (bar) => {
                            const b = bar.querySelector('[data-act="zGo"]');
                            if (b) b.addEventListener('click', () => ctx.onSolved({ answerNum: 0, speech: 'Số không nghĩa là không có cái nào cả!' }));
                        }
                    );
                }
                return {
                    render: renderZero,
                    revealSolvedState() { solved = true; pickedEmpty = new Set(emptyIds); renderZero(); }
                };
            }

            // Lesson 20: 4 cách biểu diễn 1 con số (1..5)
            const targetN = Math.max(1, Math.min(5, ((rawNum - 1) % 5 + 5) % 5 + 1));
            ctx.setAnswerNum(targetN);
            let pickedNum = ctx.singleAnswerMode ? targetN : null;
            let tallyCount = ctx.singleAnswerMode ? targetN : 0;
            let frameCount = ctx.singleAnswerMode ? targetN : 0;
            let solved = false;

            function renderMulti() {
                if (ctx.compact) {
                    // Bản Duel rút gọn: hiện 3 biểu diễn (Xúc xắc + Gạch đếm + Khung 5) -> bấm chọn chữ số nhanh!
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Thẻ cam đang biểu diễn số mấy? Nhìn xúc xắc, gạch đếm và khung chấm rồi chọn số đúng nhé!`);
                    ctx.setFeedback('🎲 Thẻ cam đang biểu diễn SỐ MẤY?', 'normal');
                    const dots = Array.from({ length: 5 }, (_, i) =>
                        `<span class="w-4 h-4 rounded-full border ${i < targetN ? 'bg-[#F59E0B] border-[#B45309]' : 'bg-white border-[#CBD5E1]'}"></span>`
                    ).join('');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full flex flex-col items-center gap-1.5">
                            <div class="bg-[#FFF7ED] border-2 border-[#FB923C] rounded-2xl p-2 flex items-center justify-center gap-2.5 shadow-sm">
                                ${Unit1Art.buildDieSVG(targetN, 42)}
                                ${Unit1Art.buildTallySVG(targetN, { width: 58, height: 36 })}
                                <div class="flex gap-1 bg-white p-1.5 rounded-xl border border-[#FDBA74]">${dots}</div>
                            </div>
                        </div>
                    `;
                    ctx.setKeypad([1, 2, 3, 4, 5], (picked, btn) => {
                        if (picked === targetN) {
                            solved = true;
                            btn.classList.add('duel-key-correct');
                            ctx.onSolved({ answerNum: targetN, banner: `🎲✨ Chuẩn xác số ${targetN}!` });
                        } else {
                            ctx.onMistake({ banner: `🎲 Nhìn xúc xắc và gạch đếm xem là số mấy nhé!`, wrongBtnEl: btn });
                        }
                    });
                    return;
                }

                // Bản đầy đủ Về Lâu Đài (Lesson 20 Book p.36): Hoàn thành 3 ô trên thẻ cam theo mặt xúc xắc N
                ctx.hideKeypad();
                ctx.setQuestionSpeech(`Mặt xúc xắc có ${targetN} chấm! Bé hãy hoàn thành cả ba ô bên cạnh: chọn chữ số ${targetN}, tạo ${targetN} gạch đếm và chấm ${targetN} ô trong khung nhé!`);
                ctx.setFeedback(`🎲 Hoàn thành đủ 3 ô trên thẻ cam sao cho đều bằng mặt xúc xắc nhé!`, 'normal');

                const numOk = pickedNum === targetN;
                const tallyOk = tallyCount === targetN;
                const frameOk = frameCount === targetN;

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[460px] bg-[#FFF7ED] border-[3px] border-[#FB923C] rounded-2xl p-2.5 shadow-md flex flex-col gap-2">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                ${Unit1Art.buildDieSVG(targetN, 48)}
                                <div class="text-left">
                                    <div class="text-xs font-bold text-[#9A3412]">🎲 4 cách biểu diễn (Lesson 20)</div>
                                    <div class="text-[10px] font-semibold text-[#C2410C]">Hoàn thiện 3 ô dưới khớp với xúc xắc!</div>
                                </div>
                            </div>
                            <span class="font-num text-xs px-2 py-0.5 rounded-full ${numOk && tallyOk && frameOk ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-white text-[#9A3412] border border-[#FDBA74]'}">
                                ${(numOk ? 1 : 0) + (tallyOk ? 1 : 0) + (frameOk ? 1 : 0)}/3 ô
                            </span>
                        </div>
                        <div class="grid grid-cols-3 gap-2">
                            <!-- Ô 1: Chữ số -->
                            <div class="bg-white rounded-xl border-2 p-1.5 flex flex-col items-center justify-between gap-1 ${numOk ? 'border-[#22C55E] bg-[#F0FDF4]' : 'border-[#FDBA74]'}">
                                <span class="text-[10px] font-bold text-[#9A3412]">1. Chữ số</span>
                                <div class="flex flex-wrap justify-center gap-1">
                                    ${[1, 2, 3, 4, 5].map(n => `
                                        <button type="button" data-mr-num="${n}"
                                            class="w-6 h-6 rounded-lg font-num text-xs border transition ${pickedNum === n ? 'bg-[#EA580C] border-[#C2410C] text-white' : 'bg-[#FFF7ED] border-[#FDBA74] text-[#7C2D12]'}">${n}</button>
                                    `).join('')}
                                </div>
                            </div>
                            <!-- Ô 2: Gạch đếm -->
                            <button type="button" data-mr-tally="1"
                                class="bg-white rounded-xl border-2 p-1.5 flex flex-col items-center justify-between gap-1 transition active:scale-95 ${tallyOk ? 'border-[#22C55E] bg-[#F0FDF4]' : 'border-[#FDBA74]'}">
                                <span class="text-[10px] font-bold text-[#9A3412]">2. Gạch đếm (+1)</span>
                                ${Unit1Art.buildTallySVG(tallyCount, { width: 64, height: 38 })}
                            </button>
                            <!-- Ô 3: Khung 5 ô -->
                            <div class="bg-white rounded-xl border-2 p-1.5 flex flex-col items-center justify-between gap-1 ${frameOk ? 'border-[#22C55E] bg-[#F0FDF4]' : 'border-[#FDBA74]'}">
                                <span class="text-[10px] font-bold text-[#9A3412]">3. Khung 5 ô</span>
                                <div class="grid grid-cols-5 gap-1 w-full">
                                    ${[1, 2, 3, 4, 5].map(i => `
                                        <button type="button" data-mr-dot="${i}"
                                            class="aspect-square rounded-md border flex items-center justify-center ${i <= frameCount ? 'bg-[#38BDF8] border-[#0284C7]' : 'bg-[#F8FAFC] border-[#CBD5E1]'}">
                                            ${i <= frameCount ? '<span class="w-2 h-2 rounded-full bg-white"></span>' : ''}
                                        </button>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                `;

                ctx.stageEl.querySelectorAll('[data-mr-num]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract() || ctx.singleAnswerMode) return;
                        pickedNum = Number(btn.dataset.mrNum);
                        SoundFX.playCountChime(pickedNum);
                        renderMulti();
                    });
                });
                const tBtn = ctx.stageEl.querySelector('[data-mr-tally]');
                if (tBtn) {
                    tBtn.addEventListener('click', () => {
                        if (!ctx.canInteract() || ctx.singleAnswerMode) return;
                        tallyCount = (tallyCount % 5) + 1;
                        SoundFX.playCountChime(tallyCount + 2);
                        renderMulti();
                    });
                }
                ctx.stageEl.querySelectorAll('[data-mr-dot]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract() || ctx.singleAnswerMode) return;
                        const lvl = Number(btn.dataset.mrDot);
                        frameCount = (lvl === frameCount) ? lvl - 1 : lvl;
                        SoundFX.playCountChime(Math.max(1, frameCount));
                        renderMulti();
                    });
                });

                ctx.setActionBar(`
                    <div class="flex items-center justify-center gap-2">
                        <button type="button" data-act="checkMulti" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                            ✅ Kiểm tra thẻ số!
                        </button>
                    </div>
                `, (bar) => {
                    const cb = bar.querySelector('[data-act="checkMulti"]');
                    if (cb) {
                        cb.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (pickedNum === targetN && tallyCount === targetN && frameCount === targetN) {
                                solved = true;
                                renderMulti();
                                ctx.onSolved({
                                    answerNum: targetN,
                                    speech: `Tuyệt vời! Số ${targetN} có ${targetN} chấm xúc xắc, ${targetN} gạch đếm và ${targetN} ô trong khung!`,
                                    banner: `🎲🌟 Hoàn hảo! Cả 4 cách biểu diễn đều khớp số ${targetN}!`
                                });
                            } else {
                                const missing = [];
                                if (pickedNum !== targetN) missing.push('Ô Chữ số');
                                if (tallyCount !== targetN) missing.push('Ô Gạch đếm');
                                if (frameCount !== targetN) missing.push('Ô Khung chấm');
                                ctx.onMistake({
                                    banner: `🔎 Kiểm tra lại ${missing.join(', ')} nhé — tất cả đều phải bằng ${targetN} chấm xúc xắc!`,
                                    speech: `Còn ô chưa khớp với ${targetN} chấm xúc xắc, bé kiểm tra lại nhé!`,
                                    wrongPickLabel: `lệch ${missing.join('+')}`
                                });
                            }
                        });
                    }
                });
            }

            return {
                render: renderMulti,
                revealSolvedState() {
                    solved = true;
                    pickedNum = targetN;
                    tallyCount = targetN;
                    frameCount = targetN;
                    renderMulti();
                }
            };
        }
    });
})();
