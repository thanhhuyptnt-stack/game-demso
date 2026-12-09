/* =========================================================================
 * CÁC DẠNG BÀI TẬP UNIT 2 — CHẶNG 6 & CHẶNG 7 (LESSONS 41–62)
 * Gồm 10 mode mới:
 *  1. place_value_chalkboard (L48, L54, L67, L68, L73, L79)
 *  2. large_numbers_id       (L42, L54, L67, L73)
 *  3. hundreds_chart         (L44, L45, L71)
 *  4. skip_counting_10s      (L45, L50, L62, L79)
 *  5. sorting_classify       (L50)
 *  6. clock_time             (L51, L52, L53, L55, L57, L61, L63, L65, L69, L75, L79)
 *  7. right_and_left         (L56, L71, L79)
 *  8. addition_stories       (L57, L62)
 *  9. pattern_blocks         (L58)
 * 10. equal_not_equal        (L60)
 * ========================================================================= */
(function () {
    if (typeof ExerciseRegistry === 'undefined') return;

    function buildPlaceValueChoices(tens, ones, count, seed) {
        const total = tens * 10 + ones;
        const pool = [total];
        // Bẫy đảo chữ số kinh điển (31 vs 13, 24 vs 42, 20 vs 12/10)
        if (ones > 0 && ones !== tens) pool.push(ones * 10 + tens);
        if (ones === 0 && tens > 0) {
            pool.push(10 + tens); // 20 -> 12, 30 -> 13
            if (tens > 1) pool.push((tens - 1) * 10);
            pool.push((tens + 1) * 10);
        }
        if (tens === 0) {
            pool.push(10 + ones); // 4 -> 14 (bẫy máy móc thêm 1 chục!)
            pool.push(ones * 10); // 4 -> 40
            if (ones > 1) pool.push(ones - 1);
            pool.push(ones + 1);
        } else {
            if (total + 10 <= 99) pool.push(total + 10);
            if (total - 10 >= 1) pool.push(total - 10);
            if (total + 1 <= 99) pool.push(total + 1);
            if (total - 1 >= 1) pool.push(total - 1);
        }
        const unique = Array.from(new Set(pool.filter(v => v >= 1 && v <= 99)));
        while (unique.length < count) {
            const cand = Math.max(1, Math.min(99, total + unique.length * 3 - 5));
            if (!unique.includes(cand)) unique.push(cand);
            else unique.push(((total + unique.length * 7) % 60) + 1);
        }
        return ExerciseRegistry.seededShuffle(unique.slice(0, count), seed + total * 13);
    }

    /* =====================================================================
     * 1. PLACE VALUE CHALKBOARD — BẢNG PHẤN CHỤC & ĐƠN VỊ (0–59)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'place_value_chalkboard',
        unit: 2,
        stages: [6, 8, 9],
        icon: '🟩',
        shortTag: '🟩 Chục–Đơn vị (0–60)',
        title: 'Bảng phấn Hàng Chục & Đơn vị',
        subtitle: '0–5 thanh chục & ô lẻ, phân biệt bẫy đảo số (L48, L68)',
        desc: '🟩 Bảng phấn Chục–Đơn vị (Lessons 48, 67, 68, 79): Đọc 0 đến 5 thanh chục và các ô đơn vị rời, tránh bẫy đảo chữ số như 31 vs 13 hay 0 chục = 4!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const stageId = ctx.task.stageId || '';
            const hint = ctx.task.subModeHint || null;

            const presetsCh6 = [[0, 4], [1, 2], [1, 5], [0, 7], [2, 3], [2, 0], [3, 1], [1, 8], [2, 6], [0, 5]];
            const presetsCh89 = [[3, 1], [4, 2], [5, 1], [4, 0], [2, 8], [5, 4], [3, 7], [2, 0], [4, 6], [5, 8]];
            const pool = (stageId === 'u2_s8' || stageId === 'u2_s9') ? presetsCh89 : presetsCh6;

            let tens, ones;
            if (Array.isArray(ctx.task.customPair) && ctx.task.customPair.length === 2) {
                tens = Number(ctx.task.customPair[0]);
                ones = Number(ctx.task.customPair[1]);
            } else {
                const pick = pool[Math.abs(seed) % pool.length];
                tens = pick[0];
                ones = pick[1];
            }
            const total = tens * 10 + ones;
            ctx.setAnswerNum(total);

            const isAssessMC = hint === 'pv_assess_mc';
            const twoStep = !ctx.compact && !isAssessMC && (seed % 2 === 0);
            let step = (twoStep && !ctx.singleAnswerMode) ? 1 : 3; // 1=tens, 2=ones, 3=total
            let pickedTens = ctx.singleAnswerMode ? tens : null;
            let pickedOnes = ctx.singleAnswerMode ? ones : null;
            let solved = false;
            const stickers = ['🌟', '🦋', '🦖', '🦄', '🚀', '🌈'];
            const rewardSticker = stickers[Math.abs(seed) % stickers.length];

            function render() {
                ctx.setActionBar('');
                const boardHTML = MathKWidgets.buildChalkboardPlaceValueHTML(tens, ones, { compact: ctx.compact });

                if (twoStep && step <= 2) {
                    const askTens = (step === 1);
                    ctx.setQuestionSpeech(askTens
                        ? 'Nhìn bảng phấn xanh nhé! Có mấy thanh chục màu vàng ở cột bên trái?'
                        : `Đúng rồi, có ${tens} thanh chục! Còn ở cột bên phải có mấy ô đơn vị màu xanh?`);
                    ctx.setFeedback(askTens
                        ? '🟩 Bước 1: Đếm số THANH CHỤC (cột trái) — nhớ cẩn thận cả trường hợp 0 thanh nhé!'
                        : `🟩 Bước 2: Có ${tens} chục rồi! Giờ đếm số Ô ĐƠN VỊ (cột phải) nhé!`, 'normal');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[400px] flex flex-col items-center gap-2 px-1">
                            ${boardHTML}
                            <div class="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold">
                                <span class="px-3 py-1 rounded-xl border-2 ${askTens ? 'bg-[#FEF9C3] border-[#EAB308] text-[#854D0E] scale-105' : 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]'}">
                                    Chục: <strong class="font-num text-base">${pickedTens === null ? '?' : pickedTens}</strong>
                                </span>
                                <span class="px-3 py-1 rounded-xl border-2 ${!askTens ? 'bg-[#E0F2FE] border-[#0284C7] text-[#0369A1] scale-105' : 'bg-white border-[#CBD5E1] text-[#64748B]'}">
                                    Đơn vị: <strong class="font-num text-base">${pickedOnes === null ? '?' : pickedOnes}</strong>
                                </span>
                            </div>
                        </div>
                    `;
                    const expected = askTens ? tens : ones;
                    const choices = ExerciseRegistry.buildSmartChoices(expected, [0, 1, 2, 3, 4, 5], 6, 0, 9);
                    ctx.setKeypad(choices, (val, btn) => {
                        if (val === expected) {
                            SoundFX.playCountChime(expected + 2);
                            if (askTens) {
                                pickedTens = tens;
                                step = 2;
                                render();
                            } else {
                                pickedOnes = ones;
                                step = 3;
                                render();
                            }
                        } else {
                            ctx.onMistake({
                                banner: askTens
                                    ? `🟩 Đếm kỹ cột Chục bên trái xem có bao nhiêu thanh dài màu vàng nhé!${tens === 0 ? ' (Không có thanh nào là 0!)' : ''}`
                                    : `🟩 Đếm kỹ từng ô vuông màu xanh ở cột Đơn vị bên phải nhé!`,
                                wrongPickLabel: `chọn ${val}`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                    return;
                }

                // Bước cuối hoặc trắc nghiệm trực tiếp (Duel / Assessment)
                ctx.setQuestionSpeech(`Nhìn bảng phấn: ${tens} thanh chục và ${ones} ô đơn vị ghép thành số nào?`);
                ctx.setFeedback(
                    isAssessMC
                        ? `🏆 Chọn số đúng với bảng phấn (cẩn thận bẫy đảo số nhé)!`
                        : (twoStep ? `🟩 ${tens} chục và ${ones} đơn vị ghép lại thành số mấy?` : `🟩 Bảng phấn đang biểu diễn số nào?`),
                    'normal'
                );

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[400px] flex flex-col items-center gap-2 px-1">
                        ${boardHTML}
                        <div class="flex items-center justify-center gap-2">
                            ${twoStep ? `<span class="text-xs font-bold text-[#15803D] bg-[#DCFCE7] border border-[#4ADE80] px-2.5 py-0.5 rounded-full">${tens} chục • ${ones} đơn vị</span>` : ''}
                            <div class="px-4 py-1 rounded-2xl border-2 ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FFFBEB] border-dashed border-[#F59E0B] text-[#B45309]'} font-num text-2xl sm:text-3xl">
                                ${solved ? `${total} ${rewardSticker}` : '?'}
                            </div>
                        </div>
                    </div>
                `;

                const choices = ctx.singleAnswerMode
                    ? [total]
                    : buildPlaceValueChoices(tens, ones, isAssessMC ? 3 : 4, seed);

                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === total) {
                        solved = true;
                        btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                        render();
                        ctx.onSolved({
                            answerNum: total,
                            speech: `Tuyệt vời! ${tens} chục và ${ones} đơn vị là số ${total}!`,
                            banner: `🟩${rewardSticker} Chuẩn xác! Số ${total} — tặng bé sticker ${rewardSticker}!`
                        });
                    } else {
                        const swapped = ones * 10 + tens;
                        const hintMsg = picked === swapped
                            ? `🟩 Ôi, số ${picked} bị đảo ngược hàng chục và đơn vị rồi! Hàng chục đứng trước (${tens}), đơn vị đứng sau (${ones}) nhé!`
                            : `🟩 Đếm kỹ lại số thanh chục (mỗi thanh là 10) rồi đếm tiếp các ô đơn vị nhé!`;
                        ctx.onMistake({ banner: hintMsg, wrongPickLabel: `chọn ${picked}`, wrongBtnEl: btn });
                    }
                });
            }

            return {
                render,
                revealSolvedState() {
                    pickedTens = tens;
                    pickedOnes = ones;
                    step = 3;
                    solved = true;
                    render();
                }
            };
        }
    });

    /* =====================================================================
     * 2. LARGE NUMBERS ID — THÁM HIỂM BẢN ĐỒ SỐ 20–60 (L42, L54, L67, L73)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'large_numbers_id',
        unit: 2,
        stages: [6, 7, 8, 9],
        icon: '🗺️',
        shortTag: '🗺️ Số lớn 20–60',
        title: 'Thám hiểm Bản đồ Số 20–60',
        subtitle: 'Đường đua Úc (20–40) & Đảo Hawaii / Kilauea (40–60)',
        desc: '🗺️ Nhận diện số 20–60 (Lessons 42, 54, 67, 73): Nghe giọng đọc gọi số và lái xe qua đường đua Úc Outback hay đảo Hawaii khám phá động vật!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const stageId = ctx.task.stageId || '';
            const mapKey = stageId === 'u3_s10'
                ? 'train_60_80'
                : (stageId === 'u3_s12'
                    ? 'flight_80_100'
                    : ((stageId === 'u2_s8' || stageId === 'u2_s9') || (stageId === '' && seed % 2 === 1) ? 'hawaii' : 'outback'));
            const isHawaii = mapKey === 'hawaii';

            const outbackTargets = [
                { n: 20, critter: '🦘', place: 'chú Chuột túi Kangaroo' },
                { n: 24, critter: '🐨', place: 'chú Gấu túi Koala' },
                { n: 29, critter: '🦡', place: 'chú Gấu Wombat' },
                { n: 30, critter: '🪃', place: 'chiếc Boomerang' },
                { n: 31, critter: '🦜', place: 'chú Vẹt Úc' },
                { n: 35, critter: '🦎', place: 'chú Thằn lằn sa mạc' },
                { n: 37, critter: '🐪', place: 'chú Lạc đà' },
                { n: 39, critter: '🦅', place: 'chú Đại bàng' },
                { n: 40, critter: '🏁', place: 'vạch đích 40' }
            ];
            const hawaiiTargets = [
                { n: 40, critter: '🌺', place: 'đồi Hoa Dâm Bụt' },
                { n: 43, critter: '🦆', place: 'chú Ngỗng Nene' },
                { n: 45, critter: '🐬', place: 'chú Cá heo xanh' },
                { n: 48, critter: '🐢', place: 'chú Rùa biển Hawaii' },
                { n: 50, critter: '🌴', place: 'rừng Dừa biển' },
                { n: 52, critter: '🦭', place: 'chú Hải cẩu biển' },
                { n: 57, critter: '🌋', place: 'chân Núi lửa Kilauea' },
                { n: 59, critter: '🐠', place: 'rạn San hô sắc màu' },
                { n: 60, critter: '🏝️', place: 'đảo Kho báu 60' }
            ];
            const train6080Targets = [
                { n: 60, critter: '🐑', place: 'đàn cừu Ireland' },
                { n: 62, critter: '🚂', place: 'toa tàu hỏa 62' },
                { n: 65, critter: '🐼', place: 'chú gấu trúc Trung Quốc' },
                { n: 68, critter: '⛴️', place: 'bến phà xanh 68' },
                { n: 70, critter: '🏯', place: 'lâu đài cổ 70' },
                { n: 73, critter: '🏮', place: 'lễ hội đèn lồng 73' },
                { n: 76, critter: '⛵', place: 'thuyền buồm 76' },
                { n: 79, critter: '🌈', place: 'cầu vồng 79' },
                { n: 80, critter: '🏁', place: 'bến phà đích 80' }
            ];
            const flight80100Targets = [
                { n: 80, critter: '🛫', place: 'đường băng cất cánh 80' },
                { n: 83, critter: '☁️', place: 'đám mây bông 83' },
                { n: 86, critter: '🎈', place: 'khinh khí cầu 86' },
                { n: 89, critter: '🦅', place: 'chú đại bàng 89' },
                { n: 90, critter: '✈️', place: 'độ cao bay 90' },
                { n: 94, critter: '🌟', place: 'ngôi sao sáng 94' },
                { n: 97, critter: '🛸', place: 'trạm vũ trụ 97' },
                { n: 99, critter: '🚀', place: 'tên lửa 99' },
                { n: 100, critter: '🏆', place: 'sân bay 100 điểm!' }
            ];

            const list = mapKey === 'train_60_80'
                ? train6080Targets
                : (mapKey === 'flight_80_100' ? flight80100Targets : (isHawaii ? hawaiiTargets : outbackTargets));
            const item = list[Math.abs(seed) % list.length];
            const target = item.n;
            const tens = Math.floor(target / 10);
            const ones = target % 10;
            ctx.setAnswerNum(target);

            const stationCount = ctx.compact ? 4 : 5;
            const stations = ctx.singleAnswerMode
                ? [target]
                : (target === 100 ? ExerciseRegistry.seededShuffle([100, 99, 90, 80, 91].slice(0, stationCount), seed + 19) : buildPlaceValueChoices(tens, ones, stationCount, seed + 19));
            let solved = false;

            function render() {
                ctx.hideKeypad();
                ctx.setQuestionSpeech(`Hãy đi tới trạm mang số ${target} để gặp ${item.place} nhé!`);
                const mapBanner = mapKey === 'train_60_80'
                    ? `🚂 Đoàn tàu & Bến phà (60–80): Tìm đúng trạm số ${target} gặp ${item.critter}!`
                    : (mapKey === 'flight_80_100'
                        ? `✈️ Đường bay 80–100 (L109): Hạ cánh đúng trạm số ${target} gặp ${item.critter}!`
                        : (isHawaii
                            ? `🏝️ Bản đồ Hawaii (40–60): Bấm 🔊 nghe hoặc tìm đúng trạm số ${target} gặp ${item.critter}!`
                            : `🏜️ Đường đua Úc Outback (20–40): Lái xe tới đúng trạm số ${target} gặp ${item.critter}!`));
                ctx.setFeedback(mapBanner, 'normal');

                const bgGrad = (isHawaii || mapKey === 'flight_80_100')
                    ? 'from-[#E0F2FE] via-[#ECFEFF] to-[#FEF9C3] border-[#38BDF8]'
                    : (mapKey === 'train_60_80' ? 'from-[#ECFDF5] via-[#F0FDF4] to-[#FEF9C3] border-[#34D399]' : 'from-[#FEF3C7] via-[#FFEDD5] to-[#FED7AA] border-[#FB923C]');

                const mapPillLabel = mapKey === 'train_60_80'
                    ? '🚂 Tàu & Phà (60–80 • L87/L91)'
                    : (mapKey === 'flight_80_100'
                        ? '✈️ Đường bay (80–100 • L109)'
                        : (isHawaii ? '🌋 Hawaii & Kilauea (40–60)' : '🏎️ Outback Racing (20–40)'));

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                        <div class="flex items-center justify-center gap-2 flex-wrap">
                            <span class="text-xs font-bold px-3 py-1 rounded-full ${isHawaii || mapKey === 'flight_80_100' ? 'bg-[#E0F2FE] text-[#0369A1] border border-[#7DD3FC]' : 'bg-[#FFF7ED] text-[#C2410C] border border-[#FDBA74]'}">
                                ${mapPillLabel}
                            </span>
                            <button type="button" data-replay-num="1" class="px-3 py-1 rounded-full bg-white border-2 border-[#38BDF8] text-[#0284C7] font-bold text-xs shadow-sm active:scale-95">
                                🔊 Nghe số cần tìm
                            </button>
                        </div>
                        <div class="w-full bg-gradient-to-br ${bgGrad} border-2 rounded-2xl p-2.5 sm:p-3 flex flex-col items-center gap-2 shadow-inner">
                            <div class="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#1E293B]">
                                <span class="text-2xl">${solved ? item.critter : '🚙'}</span>
                                <span>${solved ? `Tuyệt vời! Bé đã tới trạm ${target} gặp ${item.place}!` : `Tìm trạm có số bắt đầu bằng hàng chục ${tens}0...`}</span>
                            </div>
                            <div class="w-full flex flex-wrap items-center justify-center gap-2">
                                ${stations.map(num => {
                                    const isDecade = num % 10 === 0;
                                    const isRight = solved && num === target;
                                    return `
                                        <button type="button" data-station="${num}"
                                            class="min-w-[66px] sm:min-w-[74px] py-2 px-2.5 rounded-2xl border-[3px] font-num text-xl sm:text-2xl flex flex-col items-center transition active:scale-95 shadow-sm ${
                                                isRight ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105'
                                                    : (isDecade ? 'bg-white border-[#F87171] text-[#DC2626] hover:border-[#EA580C]' : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#0284C7]')
                                            }">
                                            <span>${num}</span>
                                            <span class="text-xs leading-none mt-0.5">${isRight ? item.critter : '🪧'}</span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    </div>
                `;

                const rep = ctx.stageEl.querySelector('[data-replay-num]');
                if (rep) rep.addEventListener('click', () => speakVietnamese(`Hãy tìm trạm số ${target} nhé!`));

                ctx.stageEl.querySelectorAll('[data-station]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const picked = Number(btn.dataset.station);
                        if (picked === target) {
                            solved = true;
                            render();
                            ctx.onSolved({
                                answerNum: target,
                                forceSkipTrace: true,
                                speech: `Hoan hô! Trạm số ${target}! Bé gặp được ${item.place} rồi!`,
                                banner: `${item.critter}🌟 Chuẩn xác! Đã lái xe tới đúng trạm số ${target}!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `🚙 Đó là số ${picked}! Bé tìm số ${target} (${tens} chục và ${ones} đơn vị) nhé!`,
                                speech: `Đó là số ${picked}, bé tìm số ${target} nhé!`,
                                wrongPickLabel: `trạm ${picked}`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });

                ctx.setActionBar('');
            }

            return {
                render,
                revealSolvedState() { solved = true; render(); }
            };
        }
    });

    /* =====================================================================
     * 3. HUNDREDS CHART — BẢNG TRĂM 1–100 & XẾP MẢNH (L44, L45, L71)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'hundreds_chart',
        unit: 2,
        stages: [6, 8],
        icon: '🔢',
        shortTag: '🔢 Bảng trăm 1–100',
        title: 'Khám phá Bảng trăm 1–100',
        subtitle: 'Quy luật cột dọc, số liền trước & xếp mảnh bảng (L44, L45)',
        desc: '🔢 Bảng trăm 1–100 (Lessons 44, 45, 71): Chạm tìm số trên bảng trăm, phát hiện quy luật cột dọc (7→17→27→37→47), tìm số liền trước và xếp 3 mảnh bảng bị xáo trộn!',
        tracePolicy: 'skip',
        duelReady: 'compact',
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const hint = ctx.task.subModeHint || null;
            const subMode = hint || (ctx.compact
                ? 'duel_column_pattern'
                : (seed % 3 === 2 ? 'chart_order_chunks' : 'chart_find_and_pattern'));

            if (subMode === 'duel_column_pattern') {
                // Bản nhanh cho Đối kháng: điền tiếp cột dọc (7,17,27,?) hoặc số liền trước (40->39, 100->99)
                const isPrev = seed % 2 === 1;
                const prevTargets = [100, 40, 27, 50, 30, 80, 18, 60];
                const colDigits = [2, 3, 4, 5, 6, 7, 8, 9];
                const digit = colDigits[Math.abs(seed) % colDigits.length];
                const startRow = (Math.abs(seed) % 3); // 0,1,2
                const seq = [startRow * 10 + digit, (startRow + 1) * 10 + digit, (startRow + 2) * 10 + digit];
                const refPrev = prevTargets[Math.abs(seed) % prevTargets.length];
                const expected = isPrev ? refPrev - 1 : (startRow + 3) * 10 + digit;
                ctx.setAnswerNum(expected);
                let solved = false;

                function renderDuel() {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(isPrev
                        ? `Trên bảng trăm, số nào đứng liền trước số ${refPrev}?`
                        : `Theo quy luật cột dọc: ${seq.join(', ')}, số tiếp theo là mấy?`);
                    ctx.setFeedback(isPrev
                        ? `🔢 Tìm số LIỀN TRƯỚC của ${refPrev} trên bảng trăm!`
                        : `🔢 Quy luật cột dọc: ${seq.join(' ➔ ')} ➔ ?`, 'normal');

                    ctx.stageEl.innerHTML = isPrev
                        ? `<div class="flex items-center justify-center gap-2">
                               <div class="w-14 h-12 rounded-2xl border-2 border-dashed border-[#0284C7] bg-[#E0F2FE] font-num text-2xl text-[#0369A1] flex items-center justify-center">${solved ? expected : '?'}</div>
                               <span class="font-bold text-[#64748B]">⬅️</span>
                               <div class="w-16 h-12 rounded-2xl border-2 border-[#F59E0B] bg-[#FFFBEB] font-num text-2xl text-[#B45309] flex items-center justify-center shadow-sm">${refPrev}</div>
                           </div>`
                        : `<div class="flex items-center justify-center gap-1.5 flex-wrap">
                               ${seq.map(v => `<span class="w-11 h-11 rounded-xl border-2 border-[#38BDF8] bg-[#F0F9FF] font-num text-xl text-[#0369A1] flex items-center justify-center">${v}</span>`).join('<span class="text-xs font-bold text-[#94A3B8]">↓</span>')}
                               <span class="text-xs font-bold text-[#94A3B8]">↓</span>
                               <span class="w-12 h-11 rounded-xl border-2 border-dashed border-[#EC4899] bg-[#FFF0F5] font-num text-xl text-[#BE185D] flex items-center justify-center">${solved ? expected : '?'}</span>
                           </div>`;

                    const choices = buildPlaceValueChoices(Math.floor(expected / 10), expected % 10, 4, seed + 5);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === expected) {
                            solved = true;
                            btn.classList.add('duel-key-correct');
                            renderDuel();
                            ctx.onSolved({ answerNum: expected, forceSkipTrace: true, banner: `🔢✨ Chuẩn rồi! Đáp án là ${expected}!` });
                        } else {
                            ctx.onMistake({ banner: `🔢 Nhìn kỹ hàng chục và hàng đơn vị nhé!`, wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderDuel, revealSolvedState() { solved = true; renderDuel(); } };
            }

            if (subMode === 'chart_order_chunks') {
                // Lesson 45 tr.87: Xếp 3 mảnh bảng trăm bị xáo trộn theo thứ tự 1 -> 2 -> 3
                const chunkSets = [
                    [
                        { order: 1, label: '1 → 6', nums: [1, 2, 3, 4, 5, 6] },
                        { order: 2, label: '7 → 18', nums: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] },
                        { order: 3, label: '19 → 30', nums: [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30] }
                    ],
                    [
                        { order: 1, label: '31 → 36', nums: [31, 32, 33, 34, 35, 36] },
                        { order: 2, label: '37 → 48', nums: [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48] },
                        { order: 3, label: '49 → 60', nums: [49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60] }
                    ]
                ];
                const chunks = ExerciseRegistry.seededShuffle(chunkSets[Math.abs(seed) % chunkSets.length], seed + 11);
                let pickedOrder = ctx.singleAnswerMode ? [1, 2, 3] : [];

                function renderChunks() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    const nextNeed = pickedOrder.length + 1;
                    ctx.setQuestionSpeech('Ba mảnh cắt của Bảng trăm bị xáo trộn rồi! Bé chạm lần lượt từ mảnh nhỏ nhất đến mảnh lớn nhất để ghép lại nhé!');
                    ctx.setFeedback(
                        nextNeed <= 3
                            ? `🧩 Xếp mảnh Bảng trăm (L45): Chạm mảnh đứng thứ ${nextNeed} (từ nhỏ đến lớn)!`
                            : `🧩🌟 Ghép xong 3 mảnh Bảng trăm rồi!`,
                        'normal'
                    );

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col gap-2 px-1">
                            ${chunks.map(ch => {
                                const rankIdx = pickedOrder.indexOf(ch.order);
                                const isDone = rankIdx !== -1;
                                return `
                                    <button type="button" data-chunk="${ch.order}"
                                        class="w-full p-2 rounded-2xl border-2 text-left flex items-center gap-2 transition active:scale-[0.99] ${
                                            isDone ? 'bg-[#DCFCE7] border-[#22C55E]' : 'bg-white border-[#93C5FD] hover:border-[#2563EB] shadow-sm'
                                        }">
                                        <span class="w-8 h-8 rounded-xl flex items-center justify-center font-num text-base shrink-0 ${
                                            isDone ? 'bg-[#22C55E] text-white' : 'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]'
                                        }">${isDone ? rankIdx + 1 : '?'}</span>
                                        <div class="flex flex-wrap gap-1">
                                            ${ch.nums.map(n => `<span class="px-1.5 py-0.5 rounded text-xs font-num ${n % 10 === 0 ? 'bg-[#FEF3C7] text-[#B45309] font-bold' : 'bg-[#F8FAFC] text-[#334155] border border-[#E2E8F0]'}">${n}</span>`).join('')}
                                        </div>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-chunk]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || pickedOrder.length >= 3) return;
                            const ord = Number(btn.dataset.chunk);
                            if (pickedOrder.includes(ord)) return;
                            if (ord === pickedOrder.length + 1) {
                                pickedOrder.push(ord);
                                SoundFX.playCountChime(pickedOrder.length + 3);
                                renderChunks();
                                if (pickedOrder.length === 3) {
                                    ctx.onSolved({
                                        forceSkipTrace: true,
                                        speech: 'Xuất sắc! Bé đã xếp 3 mảnh bảng trăm đúng thứ tự từ nhỏ đến lớn rồi!',
                                        banner: '🧩🌟 Tuyệt vời! 3 mảnh bảng trăm đã khớp hoàn hảo!'
                                    });
                                }
                            } else {
                                ctx.onMistake({
                                    banner: `🧩 Nhìn số đầu tiên của mỗi mảnh xem mảnh nào nhỏ hơn để chọn trước nhé!`,
                                    wrongPickLabel: `mảnh #${ord}`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                    if (ctx.singleAnswerMode) {
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="chOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Tiếp tục!</button></div>`, (b) => {
                            b.querySelector('[data-act="chOk"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                        });
                    }
                }
                return { render: renderChunks, revealSolvedState() { pickedOrder = [1, 2, 3]; renderChunks(); } };
            }

            // 6.3A — Khám phá Bảng trăm thu gọn 5x10 (1–50 hoặc 51–100)
            const taskType = seed % 3; // 0: tìm số được gọi, 1: quy luật cột dọc, 2: tìm số liền trước
            const upperHalf = (seed % 2 === 1); // true: 51..100, false: 1..50
            const rangeStart = upperHalf ? 51 : 1;
            const rangeEnd = upperHalf ? 100 : 50;

            let targetNum, promptText, speechText, highlightNums = [];
            if (taskType === 1) {
                const col = [2, 3, 4, 6, 7, 8, 9][Math.abs(seed) % 7];
                const base = upperHalf ? 50 : 0;
                highlightNums = [base + col, base + 10 + col, base + 20 + col, base + 30 + col];
                targetNum = base + 40 + col;
                promptText = `🔎 Quy luật cột dọc: ${highlightNums.join(' → ')} → chạm số tiếp theo ngay bên dưới!`;
                speechText = `Nhìn cột dọc sáng màu xanh: ${highlightNums.join(', ')}. Chạm vào số tiếp theo ngay bên dưới nhé!`;
            } else if (taskType === 2) {
                const refs = upperHalf ? [100, 90, 75, 60, 84] : [40, 27, 18, 50, 32];
                const ref = refs[Math.abs(seed) % refs.length];
                highlightNums = [ref];
                targetNum = ref - 1;
                promptText = `🐑 Tìm số LIỀN TRƯỚC ngay bên trái số ${ref} trên bảng trăm!`;
                speechText = `Chú cừu đang đứng ở ô số ${ref}. Hãy chạm vào số liền trước số ${ref} nhé!`;
            } else {
                const calls = upperHalf ? [58, 64, 70, 89, 99, 100] : [17, 25, 30, 38, 44, 50];
                targetNum = calls[Math.abs(seed) % calls.length];
                promptText = `🐑 Nghe và chạm đúng ô số ${targetNum} trên Bảng trăm (${rangeStart}–${rangeEnd})!`;
                speechText = `Hãy tìm và chạm vào ô số ${targetNum} trên bảng trăm nhé!`;
            }
            ctx.setAnswerNum(targetNum);
            let solved = false;

            function renderChart() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(speechText);
                ctx.setFeedback(promptText, 'normal');

                let cells = '';
                for (let n = rangeStart; n <= rangeEnd; n++) {
                    const isTen = n % 10 === 0;
                    const isHi = highlightNums.includes(n);
                    const isFound = solved && n === targetNum;
                    const isTargetHint = ctx.singleAnswerMode && n === targetNum;
                    cells += `
                        <button type="button" data-hc="${n}"
                            class="h-7 sm:h-8 rounded-md text-[11px] sm:text-xs font-num border transition active:scale-95 ${
                                isFound || isTargetHint ? 'bg-[#22C55E] border-[#15803D] text-white font-bold scale-105 shadow'
                                    : (isHi ? 'bg-[#DBEAFE] border-[#2563EB] text-[#1D4ED8] font-bold'
                                        : (isTen ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#B45309] font-bold' : 'bg-white border-[#E2E8F0] text-[#334155] hover:border-[#38BDF8]'))
                            }">${n}</button>
                    `;
                }

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex flex-col items-center gap-1.5 px-1">
                        <div class="text-[11px] font-bold text-[#0369A1] bg-[#E0F2FE] border border-[#7DD3FC] px-3 py-0.5 rounded-full">
                            🔢 Bảng trăm (${rangeStart}–${rangeEnd}) • Cột vàng là số tròn chục
                        </div>
                        <div class="w-full grid grid-cols-10 gap-0.5 sm:gap-1 bg-[#F8FAFC] border-2 border-[#94A3B8] rounded-xl p-1.5 shadow-inner">
                            ${cells}
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-hc]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const picked = Number(btn.dataset.hc);
                        if (picked === targetNum) {
                            solved = true;
                            renderChart();
                            ctx.onSolved({
                                answerNum: targetNum,
                                forceSkipTrace: true,
                                speech: `Đúng rồi! Số ${targetNum} trên bảng trăm!`,
                                banner: `🔢🌟 Xuất sắc! Bé đã tìm đúng số ${targetNum}!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `🔢 Đó là ô số ${picked}! ${taskType === 1 ? 'Bé nhìn thẳng xuống dưới cột màu xanh nhé!' : (taskType === 2 ? 'Lùi lại 1 bước ngay trước ô màu xanh nhé!' : `Bé tìm đúng ô số ${targetNum} nhé!`)}`,
                                wrongPickLabel: `ô ${picked}`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }

            return {
                render: renderChart,
                revealSolvedState() { solved = true; renderChart(); }
            };
        }
    });

    /* =====================================================================
     * 4. SKIP COUNTING BY 10s — ĐẾM NHẢY CÁCH 10 (10 → 100) (L45, L50, L79)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'skip_counting_10s',
        unit: 2,
        stages: [6],
        icon: '🪨',
        shortTag: '🪨 Đếm cách 10',
        title: 'Đếm nhảy cách 10 (10 → 100)',
        subtitle: 'Ném đá thia lia qua sông & điền số tròn chục (L45)',
        desc: '🪨 Đếm nhảy cách 10 (Lessons 45, 50, 79): Chạm từng viên đá thia lia 10 → 20 → 30 → 40 → 50 → 60 tránh đá nhiễu, hoặc điền số tròn chục còn thiếu!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const hint = ctx.task.subModeHint || null;
            const subMode = hint || (ctx.compact ? 'tens_sequence_fill' : (seed % 2 === 0 ? 'skipping_stones' : 'tens_sequence_fill'));

            if (subMode === 'skipping_stones') {
                // Lesson 45 tr.86: Skipping Stones 10 -> 60 (hoặc 10 -> 100 ở Assessment / seed lớn)
                const maxTarget = (ctx.task.stageId === 'u2_assess' || seed % 4 === 2) ? 100 : 60;
                const sequence = [];
                for (let n = 10; n <= maxTarget; n += 10) sequence.push(n);
                const decoys = maxTarget === 100 ? [2, 5, 7, 9, 15, 25] : [1, 3, 4, 6, 7, 8, 9, 15];
                const stones = ExerciseRegistry.seededShuffle(
                    sequence.map(v => ({ v, isDecade: true })).concat(decoys.map(v => ({ v, isDecade: false }))),
                    seed + 37
                );
                let stepIdx = ctx.singleAnswerMode ? sequence.length : 0;

                function renderStones() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    const nextNeed = sequence[stepIdx];
                    ctx.setQuestionSpeech(nextNeed
                        ? `Ném đá thia lia nhảy cách mười qua sông! Chạm viên đá số ${nextNeed} nhé!`
                        : `Hoan hô! Đá thia lia đã nhảy qua tận bờ số ${maxTarget} rồi!`);
                    ctx.setFeedback(
                        nextNeed
                            ? `🪨 Ném đá thia lia cách 10: Đã nhảy ${stepIdx}/${sequence.length} bước ➔ Chạm đá số ${nextNeed}!`
                            : `🪨🌊 Xuất sắc! 10 → ${maxTarget} qua sông thành công!`,
                        'normal'
                    );

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-1.5 px-1">
                            <div class="flex items-center gap-1 flex-wrap justify-center text-[11px] font-num">
                                ${sequence.map((v, i) => `<span class="px-1.5 py-0.5 rounded-full border ${i < stepIdx ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] font-bold' : (i === stepIdx ? 'bg-[#FEF9C3] border-[#EAB308] text-[#854D0E] font-bold' : 'bg-white border-[#CBD5E1] text-[#94A3B8]')}">${v}</span>`).join('')}
                            </div>
                            <div class="w-full bg-gradient-to-b from-[#BAE6FD] via-[#7DD3FC] to-[#38BDF8] border-2 border-[#0284C7] rounded-2xl p-2.5 grid grid-cols-4 sm:grid-cols-5 gap-1.5 shadow-inner">
                                ${stones.map((st, idx) => {
                                    const seqPos = sequence.indexOf(st.v);
                                    const isDone = st.isDecade && seqPos < stepIdx;
                                    const isHint = ctx.singleAnswerMode && st.isDecade;
                                    return `
                                        <button type="button" data-stone="${st.v}" data-sidx="${idx}"
                                            class="h-10 sm:h-11 rounded-full border-2 font-num text-base sm:text-lg flex items-center justify-center transition active:scale-90 shadow ${
                                                isDone || isHint ? 'bg-[#FEF08A] border-[#CA8A04] text-[#713F12] scale-105'
                                                    : 'bg-[#F1F5F9] border-[#64748B] text-[#1E293B] hover:bg-white'
                                            }">
                                            ${isDone ? `✨${st.v}` : st.v}
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-stone]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || stepIdx >= sequence.length) return;
                            const val = Number(btn.dataset.stone);
                            if (val === nextNeed) {
                                stepIdx++;
                                SoundFX.playCountChime(Math.min(10, stepIdx));
                                if (ctx.scope === 'adventure') speakVietnamese(`${val}`);
                                renderStones();
                                if (stepIdx >= sequence.length) {
                                    ctx.onSolved({
                                        answerNum: maxTarget,
                                        forceSkipTrace: true,
                                        speech: `Siêu quá! Bé đếm nhảy cách mười tới ${maxTarget} thật mượt mà!`,
                                        banner: `🪨🌊🌟 Tuyệt đỉnh! Đếm cách 10 từ 10 đến ${maxTarget} thành công!`
                                    });
                                }
                            } else {
                                ctx.onMistake({
                                    banner: `🪨 Ôi, chạm đá số ${nextNeed} (số tròn chục tiếp theo) nhé — tránh đá nhỏ 1–9 nha!`,
                                    wrongPickLabel: `đá ${val}`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                    if (ctx.singleAnswerMode) {
                        ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="stOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Đã xem cách 10 — Tiếp!</button></div>`, (b) => {
                            b.querySelector('[data-act="stOk"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                        });
                    }
                }
                return { render: renderStones, revealSolvedState() { stepIdx = sequence.length; renderStones(); } };
            }

            // 6.4B — Điền số tròn chục còn thiếu (Duel + Adventure)
            const windows = [
                [10, 20, 30, 40, 50],
                [20, 30, 40, 50, 60],
                [40, 50, 60, 70, 80],
                [60, 70, 80, 90, 100]
            ];
            const seq = windows[Math.abs(seed) % windows.length];
            const missIdx = 1 + (Math.abs(seed * 3) % 3); // 1, 2, hoặc 3
            const target = seq[missIdx];
            ctx.setAnswerNum(target);
            let solved = false;

            function renderFill() {
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Đếm nhảy cách mười: ${seq.map((v, i) => i === missIdx ? 'chấm hỏi' : v).join(', ')}. Số tròn chục nào bị thiếu?`);
                ctx.setFeedback(`🚂 Đoàn tàu cách 10: Chọn số tròn chục điền vào toa ? nhé!`, 'normal');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap px-1">
                        ${seq.map((v, i) => i === missIdx
                            ? `<div class="w-14 h-12 sm:w-16 sm:h-14 rounded-2xl border-[3px] border-dashed ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-[#EAB308] text-[#B45309]'} font-num text-xl sm:text-2xl flex items-center justify-center shadow">${solved ? target : '?'}</div>`
                            : `<div class="w-12 h-11 sm:w-14 sm:h-13 rounded-2xl border-2 border-[#38BDF8] bg-[#F0F9FF] font-num text-lg sm:text-xl text-[#0369A1] flex items-center justify-center shadow-sm">${v}</div>`
                        ).join('<span class="text-[#94A3B8] font-bold">➔</span>')}
                    </div>
                `;
                const decChoices = ExerciseRegistry.seededShuffle(
                    Array.from(new Set([target, Math.max(10, target - 10), Math.min(100, target + 10), target === 20 ? 12 : Math.max(10, target - 20), Math.min(100, target + 20)])).slice(0, 4),
                    seed + 7
                );
                ctx.setKeypad(ctx.singleAnswerMode ? [target] : decChoices, (picked, btn) => {
                    if (picked === target) {
                        solved = true;
                        btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                        renderFill();
                        ctx.onSolved({ answerNum: target, forceSkipTrace: true, speech: `Đúng rồi! ${target}!`, banner: `🚂🌟 Chuẩn xác! Số tròn chục còn thiếu là ${target}!` });
                    } else {
                        ctx.onMistake({ banner: `🚂 Đếm lại cách 10 từ ${seq[0]}: ${seq[0]}, ${seq[1]}... nhé!`, wrongPickLabel: `chọn ${picked}`, wrongBtnEl: btn });
                    }
                });
            }
            return { render: renderFill, revealSolvedState() { solved = true; renderFill(); } };
        }
    });

    /* =====================================================================
     * 5. SORTING CLASSIFY — PHÂN LOẠI THEO MÀU SẮC & HÌNH DẠNG (L50)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'sorting_classify',
        unit: 2,
        stages: [6],
        icon: '🗂️',
        shortTag: '🗂️ Phân loại Màu/Hình',
        title: 'Phân loại theo Màu & Hình dạng',
        subtitle: 'Xếp khay màu, khay hình & ghép cặp cộng số (L50)',
        desc: '🗂️ Phân loại (Lesson 50): Xếp các thẻ hình học vào đúng khay Màu sắc hoặc khay Hình dạng (bỏ qua màu), và ghép cặp cùng thuộc tính để tính tổng!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const COLORS = [
                { id: 'orange', name: 'Cam', hex: '#F97316', bg: '#FFF7ED', border: '#FB923C' },
                { id: 'blue', name: 'Xanh dương', hex: '#3B82F6', bg: '#EFF6FF', border: '#60A5FA' },
                { id: 'green', name: 'Xanh lá', hex: '#22C55E', bg: '#F0FDF4', border: '#4ADE80' },
                { id: 'yellow', name: 'Vàng', hex: '#EAB308', bg: '#FEFCE8', border: '#FACC15' }
            ];
            const SHAPES = [
                { id: 'circle', name: 'Hình tròn' },
                { id: 'square', name: 'Hình vuông' },
                { id: 'triangle', name: 'Tam giác' },
                { id: 'rect', name: 'Chữ nhật' }
            ];

            const subMode = ctx.compact
                ? (seed % 2 === 0 ? 'duel_color' : 'duel_shape')
                : ['sort_by_color', 'sort_by_shape', 'sort_match_add'][seed % 3];

            if (subMode === 'duel_color' || subMode === 'duel_shape') {
                const byColor = subMode === 'duel_color';
                const cardCol = COLORS[Math.abs(seed) % COLORS.length];
                const cardShp = SHAPES[Math.abs(seed * 3 + 1) % SHAPES.length];
                const trays = byColor ? COLORS : SHAPES;
                const correctId = byColor ? cardCol.id : cardShp.id;
                let solved = false;

                function renderDuelSort() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(byColor
                        ? `Xếp hình này vào đúng khay theo MÀU SẮC nhé!`
                        : `Xếp hình này vào đúng khay theo HÌNH DẠNG — không nhìn màu nhé!`);
                    ctx.setFeedback(byColor ? '🎨 Phân loại theo MÀU SẮC!' : '🔷 Phân loại theo HÌNH DẠNG!', 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full flex flex-col items-center gap-2 px-1">
                            <div class="p-2 rounded-2xl bg-white border-2 border-[#CBD5E1] shadow-sm">
                                ${MathKWidgets.buildColoredShapeSVG(cardShp.id, cardCol.hex, { size: 52 })}
                            </div>
                            <div class="w-full grid grid-cols-2 gap-1.5">
                                ${trays.map(t => `
                                    <button type="button" data-dtray="${t.id}"
                                        class="py-1.5 px-2 rounded-xl border-2 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 ${
                                            solved && t.id === correctId ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-white border-[#CBD5E1] text-[#334155]'
                                        }">
                                        ${byColor
                                            ? `<span style="background:${t.hex}" class="w-4 h-4 rounded-full border border-[#334155]"></span><span>${t.name}</span>`
                                            : `${MathKWidgets.buildColoredShapeSVG(t.id, '#94A3B8', { size: 22 })}<span>${t.name}</span>`}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-dtray]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (btn.dataset.dtray === correctId) {
                                solved = true;
                                renderDuelSort();
                                ctx.onSolved({ forceSkipTrace: true, banner: `🗂️✨ Chuẩn rồi!` });
                            } else {
                                ctx.onMistake({ banner: byColor ? '🎨 Nhìn đúng MÀU của hình nhé!' : '🔷 Nhìn đúng HÌNH DẠNG (bỏ qua màu) nhé!', wrongBtnEl: btn });
                            }
                        });
                    });
                }
                return { render: renderDuelSort, revealSolvedState() { solved = true; renderDuelSort(); } };
            }

            if (subMode === 'sort_match_add') {
                // Lesson 50 tr.94: Chọn 2 hình cùng màu/hình rồi cộng 2 số ghi trên chúng
                const targetShp = SHAPES[Math.abs(seed) % SHAPES.length];
                const targetCol = COLORS[Math.abs(seed + 1) % COLORS.length];
                const a = 1 + (Math.abs(seed) % 4);
                const b = 2 + (Math.abs(seed * 3) % 4);
                const sum = a + b;
                ctx.setAnswerNum(sum);

                const decoyShp = SHAPES[(Math.abs(seed) + 1) % SHAPES.length];
                const decoyCol = COLORS[(Math.abs(seed) + 2) % COLORS.length];
                const cards = ExerciseRegistry.seededShuffle([
                    { id: 'c1', shp: targetShp.id, col: targetCol.hex, val: a, isTarget: true },
                    { id: 'c2', shp: targetShp.id, col: targetCol.hex, val: b, isTarget: true },
                    { id: 'd1', shp: decoyShp.id, col: targetCol.hex, val: 5, isTarget: false },
                    { id: 'd2', shp: targetShp.id, col: decoyCol.hex, val: 1, isTarget: false }
                ], seed + 23);

                let selectedIds = ctx.singleAnswerMode ? ['c1', 'c2'] : [];
                let pairFound = ctx.singleAnswerMode;
                let solved = false;

                function renderMatchAdd() {
                    ctx.setActionBar('');
                    if (!pairFound) {
                        ctx.hideKeypad();
                        ctx.setQuestionSpeech(`Tìm 2 ${targetShp.name} màu ${targetCol.name} giống hệt nhau để ghép cặp cộng số nhé!`);
                        ctx.setFeedback(`🗂️ Bước 1: Chạm 2 ${targetShp.name} màu ${targetCol.name} giống nhau (${selectedIds.length}/2)!`, 'normal');
                    } else {
                        ctx.setQuestionSpeech(`Giỏi lắm! Hai hình mang số ${a} và ${b}. Tính ${a} cộng ${b} bằng mấy?`);
                        ctx.setFeedback(`➕ Bước 2: Tính tổng ${a} + ${b} = ?`, 'normal');
                    }

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] flex flex-col items-center gap-2 px-1">
                            <div class="flex items-center justify-center gap-2.5 flex-wrap">
                                ${cards.map(c => {
                                    const sel = selectedIds.includes(c.id);
                                    return `
                                        <button type="button" data-scard="${c.id}"
                                            class="p-2 rounded-2xl border-[3px] transition active:scale-95 ${
                                                sel ? 'bg-[#DCFCE7] border-[#22C55E] scale-105 shadow-md' : 'bg-white border-[#CBD5E1] hover:border-[#38BDF8]'
                                            }">
                                            ${MathKWidgets.buildColoredShapeSVG(c.shp, c.col, { size: 54, label: String(c.val) })}
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                            ${pairFound ? `
                                <div class="px-4 py-1.5 rounded-2xl bg-[#FFFBEB] border-2 border-[#F59E0B] font-num text-2xl text-[#92400E]">
                                    ${a} + ${b} = <span class="${solved ? 'text-[#15803D]' : 'text-[#EA580C]'}">${solved ? sum : '?'}</span>
                                </div>
                            ` : ''}
                        </div>
                    `;

                    if (!pairFound) {
                        ctx.stageEl.querySelectorAll('[data-scard]').forEach(btn => {
                            btn.addEventListener('click', () => {
                                if (!ctx.canInteract()) return;
                                const card = cards.find(x => x.id === btn.dataset.scard);
                                if (!card || selectedIds.includes(card.id)) return;
                                if (card.isTarget) {
                                    selectedIds.push(card.id);
                                    SoundFX.playCountChime(selectedIds.length + 4);
                                    if (selectedIds.length === 2) pairFound = true;
                                    renderMatchAdd();
                                } else {
                                    ctx.onMistake({ banner: `🗂️ Tìm đúng 2 ${targetShp.name} màu ${targetCol.name} nhé!`, wrongBtnEl: btn });
                                }
                            });
                        });
                    } else {
                        const choices = ctx.singleAnswerMode ? [sum] : ExerciseRegistry.buildSmartChoices(sum, null, 5, 1, 10);
                        ctx.setKeypad(choices, (picked, btn) => {
                            if (picked === sum) {
                                solved = true;
                                btn.classList.add('correct-pick');
                                renderMatchAdd();
                                ctx.onSolved({ answerNum: sum, forceSkipTrace: true, speech: `Chính xác! ${a} cộng ${b} bằng ${sum}!`, banner: `🗂️➕🌟 Tuyệt vời! ${a} + ${b} = ${sum}!` });
                            } else {
                                ctx.onMistake({ banner: `➕ Đếm gộp ${a} và ${b} lại xem bằng mấy nhé!`, wrongBtnEl: btn });
                            }
                        });
                    }
                }
                return { render: renderMatchAdd, revealSolvedState() { selectedIds = ['c1', 'c2']; pairFound = true; solved = true; renderMatchAdd(); } };
            }

            // 6.6A — Phân loại 5 hình vào 3 khay (theo Màu sắc hoặc Hình dạng)
            const byColor = (subMode === 'sort_by_color');
            const activeTrays = (byColor ? COLORS : SHAPES).slice(0, 3);
            const items = [];
            for (let i = 0; i < 5; i++) {
                const c = byColor ? activeTrays[i % 3] : COLORS[(i + seed) % COLORS.length];
                const s = byColor ? SHAPES[(i + seed) % SHAPES.length] : activeTrays[i % 3];
                items.push({ id: `it${i}`, colorId: c.id, colorHex: c.hex, shapeId: s.id, expectedTray: byColor ? c.id : s.id });
            }
            const shuffledItems = ExerciseRegistry.seededShuffle(items, seed + 29);
            const placed = new Map();
            if (ctx.singleAnswerMode) shuffledItems.forEach(it => placed.set(it.id, it.expectedTray));

            function renderSort() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                const remaining = shuffledItems.filter(it => !placed.has(it.id));
                const activeItem = remaining[0] || null;
                ctx.setQuestionSpeech(byColor
                    ? 'Phân loại theo MÀU SẮC! Chạm vào khay có cùng màu với hình đang sáng nhé!'
                    : 'Phân loại theo HÌNH DẠNG — không nhìn màu nhé! Chạm vào khay có cùng hình dạng!');
                ctx.setFeedback(
                    activeItem
                        ? `🗂️ Phân loại theo ${byColor ? 'MÀU SẮC' : 'HÌNH DẠNG'} (${placed.size}/${shuffledItems.length}): Chạm khay khớp với hình đang nổi bật!`
                        : `🗂️🌟 Xếp xong tất cả các hình vào đúng khay rồi!`,
                    'normal'
                );

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                        <div class="flex items-center justify-center gap-2 min-h-[58px] bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-2xl px-3 py-1.5 w-full">
                            ${remaining.length === 0
                                ? `<span class="text-sm font-bold text-[#15803D]">🎉 Hết thẻ rồi! Bé phân loại siêu chuẩn!</span>`
                                : remaining.map((it, idx) => `
                                    <div class="p-1 rounded-xl border-2 transition ${idx === 0 ? 'bg-[#FEF9C3] border-[#EAB308] scale-110 shadow-md' : 'bg-white border-[#CBD5E1] opacity-65 scale-90'}">
                                        ${MathKWidgets.buildColoredShapeSVG(it.shapeId, it.colorHex, { size: 38 })}
                                    </div>
                                `).join('')}
                        </div>
                        <div class="w-full grid grid-cols-3 gap-2">
                            ${activeTrays.map(t => {
                                const inside = shuffledItems.filter(it => placed.get(it.id) === t.id);
                                return `
                                    <button type="button" data-tray="${t.id}"
                                        class="p-2 rounded-2xl border-2 flex flex-col items-center gap-1 min-h-[96px] transition active:scale-95 shadow-sm"
                                        style="background:${byColor ? t.bg : '#F8FAFC'};border-color:${byColor ? t.border : '#94A3B8'}">
                                        <div class="flex items-center gap-1 text-[11px] font-bold text-[#1E293B]">
                                            ${byColor
                                                ? `<span style="background:${t.hex}" class="w-3.5 h-3.5 rounded-full border border-[#334155]"></span><span>${t.name}</span>`
                                                : `${MathKWidgets.buildColoredShapeSVG(t.id, '#64748B', { size: 18 })}<span>${t.name}</span>`}
                                        </div>
                                        <div class="flex flex-wrap justify-center gap-0.5 mt-1">
                                            ${inside.map(it => MathKWidgets.buildColoredShapeSVG(it.shapeId, it.colorHex, { size: 22 })).join('')}
                                        </div>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;

                ctx.stageEl.querySelectorAll('[data-tray]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract() || !activeItem) return;
                        const tid = btn.dataset.tray;
                        if (tid === activeItem.expectedTray) {
                            placed.set(activeItem.id, tid);
                            SoundFX.playCountChime(placed.size + 3);
                            renderSort();
                            if (placed.size === shuffledItems.length) {
                                ctx.onSolved({
                                    forceSkipTrace: true,
                                    speech: `Hoan hô! Bé phân loại theo ${byColor ? 'màu sắc' : 'hình dạng'} không sai chiếc nào!`,
                                    banner: `🗂️🌟 Xuất sắc! Hoàn thành phân loại theo ${byColor ? 'Màu sắc' : 'Hình dạng'}!`
                                });
                            }
                        } else {
                            ctx.onMistake({
                                banner: byColor
                                    ? `🎨 Nhìn kỹ MÀU của hình đang sáng trong khung vàng rồi chọn đúng khay màu nhé!`
                                    : `🔷 Quên màu sắc đi — nhìn đúng HÌNH DẠNG của hình đang sáng nhé!`,
                                wrongPickLabel: `khay ${tid}`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
                if (ctx.singleAnswerMode) {
                    ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="srOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Tiếp tục!</button></div>`, (b) => {
                        b.querySelector('[data-act="srOk"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                    });
                }
            }
            return {
                render: renderSort,
                revealSolvedState() { shuffledItems.forEach(it => placed.set(it.id, it.expectedTray)); renderSort(); }
            };
        }
    });

    /* =====================================================================
     * 6. CLOCK TIME — ĐỒNG HỒ GIỜ ĐÚNG (L51, L52, L53, L55, L57, L61, L69, L79)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'clock_time',
        unit: 2,
        stages: [7, 8, 9],
        icon: '⏰',
        shortTag: '⏰ Đồng hồ giờ đúng',
        title: 'Xem & Đặt Đồng hồ Giờ đúng',
        subtitle: 'Mặt đồng hồ 1–12, kim giờ/phút, đọc & xoay kim X:00',
        desc: '⏰ Đồng hồ (Lessons 51–69, 79): Tìm số thiếu trên mặt đồng hồ, phân biệt kim phút chỉ 12, đọc đồng hồ kim chọn đồng hồ số và tự xoay kim giờ đúng!',
        tracePolicy: 'auto',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const hint = ctx.task.subModeHint || null;
            const stageId = ctx.task.stageId || '';
            const subMode = hint || (ctx.compact
                ? (stageId === 'u3_s13' ? 'clock_am_pm' : 'clock_read_to_digital')
                : (stageId === 'u3_s13'
                    ? 'clock_am_pm'
                    : (stageId === 'u2_s8' || stageId === 'u2_s9'
                        ? ['clock_set_hands', 'clock_parts_check', 'clock_read_to_digital'][seed % 3]
                        : ['clock_missing_num', 'clock_read_to_digital', 'clock_set_hands', 'clock_parts_check'][seed % 4])));

            if (subMode === 'clock_am_pm') {
                // Unit 3 Lesson 115 (Book p.238–239): Đồng hồ Ngày & Đêm (12:00 AM nửa đêm vs 12:00 PM giữa trưa & các mốc trong ngày)
                const ampmCases = [
                    { hour: 12, period: 'AM', scene: '🌙⭐🛌', label: 'Nửa đêm trời đầy sao, bé ngủ say', desc: '12:00 AM (Nửa đêm)' },
                    { hour: 12, period: 'PM', scene: '☀️🍽️🏞️', label: 'Giữa trưa nắng sáng, ăn cơm trưa', desc: '12:00 PM (Giữa trưa)' },
                    { hour: 8, period: 'AM', scene: '🌅🎒🏫', label: 'Buổi sáng mặt trời mọc, bé đi học', desc: '8:00 AM (Buổi sáng)' },
                    { hour: 4, period: 'PM', scene: '🌤️⚽🛝', label: 'Buổi chiều tan học, chơi công viên', desc: '4:00 PM (Buổi chiều)' },
                    { hour: 7, period: 'PM', scene: '🌆🍲🌙', label: 'Buổi tối trăng lên, cả nhà ăn tối', desc: '7:00 PM (Buổi tối)' },
                    { hour: 3, period: 'AM', scene: '🌌🦉😴', label: 'Đêm khuya tĩnh lặng, cú mèo thức', desc: '3:00 AM (Đêm khuya)' }
                ];
                const cs = ampmCases[Math.abs(seed) % ampmCases.length];
                ctx.setAnswerNum(cs.hour);
                let solvedAP = false;

                function renderAMPM() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Nhìn đồng hồ chỉ ${cs.hour} giờ và bức tranh: ${cs.label}! Đang là ${cs.hour} giờ AM hay PM?`);
                    ctx.setFeedback(`🌗 Đồng hồ AM / PM (L115): ${cs.label} ➔ Chọn ${cs.hour}:00 AM hay ${cs.hour}:00 PM?`, 'normal');

                    const isDark = cs.period === 'AM' && (cs.hour === 12 || cs.hour <= 5);
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[430px] flex flex-col items-center gap-2.5 px-1">
                            <div class="w-full flex items-center justify-center gap-3 p-2.5 rounded-2xl border-2 ${isDark ? 'bg-[#0F172A] border-[#6366F1] text-white' : 'bg-[#FFFBEB] border-[#FBBF24] text-[#78350F]'} shadow-inner">
                                ${MathKWidgets.buildAnalogClockSVG({ hour: cs.hour, minute: 0, size: ctx.compact ? 92 : 112, ringColor: isDark ? '#818CF8' : '#F59E0B' })}
                                <div class="flex flex-col items-center text-center gap-1 max-w-[180px]">
                                    <span class="text-3xl sm:text-4xl">${cs.scene}</span>
                                    <span class="text-xs font-bold leading-snug">${cs.label}</span>
                                </div>
                            </div>
                            <div class="grid grid-cols-2 gap-3 w-full max-w-[330px]">
                                <button type="button" data-ampm="AM" class="py-2.5 px-2 rounded-2xl border-[3px] font-bold transition active:scale-95 flex flex-col items-center ${
                                    (solvedAP || ctx.singleAnswerMode) && cs.period === 'AM' ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-[#EFF6FF] border-[#60A5FA] text-[#1D4ED8]'
                                }">
                                    <span class="font-num text-lg sm:text-xl">${cs.hour}:00 AM</span>
                                    <span class="text-[10px]">🌙 Đêm / Sáng sớm</span>
                                </button>
                                <button type="button" data-ampm="PM" class="py-2.5 px-2 rounded-2xl border-[3px] font-bold transition active:scale-95 flex flex-col items-center ${
                                    (solvedAP || ctx.singleAnswerMode) && cs.period === 'PM' ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-[#FFF7ED] border-[#FB923C] text-[#C2410C]'
                                }">
                                    <span class="font-num text-lg sm:text-xl">${cs.hour}:00 PM</span>
                                    <span class="text-[10px]">☀️ Trưa / Chiều / Tối</span>
                                </button>
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-ampm]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (btn.dataset.ampm === cs.period) {
                                solvedAP = true;
                                renderAMPM();
                                ctx.onSolved({
                                    answerNum: cs.hour,
                                    forceSkipTrace: true,
                                    speech: `Chuẩn xác! Đó là ${cs.desc}!`,
                                    banner: `🌗🌟 Chính xác! ${cs.desc}!`
                                });
                            } else {
                                ctx.onMistake({
                                    banner: `🌗 Nhớ nhé: AM là từ 12 giờ đêm đến buổi sáng; PM là từ 12 giờ trưa đến chiều tối!`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                }
                return { render: renderAMPM, revealSolvedState() { solvedAP = true; renderAMPM(); } };
            }

            const targetHour = ctx.task.forcedHour
                ? Number(ctx.task.forcedHour)
                : (1 + (Math.abs(seed * 5 + 2) % 12));
            ctx.setAnswerNum(targetHour);

            if (subMode === 'clock_missing_num') {
                // Lesson 51: Tìm 1 số bị thiếu trên mặt đồng hồ (không hiện kim)
                let solved = false;
                function renderMissing() {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech('Trên mặt đồng hồ có một con số bị giấu dưới dấu chấm hỏi. Đếm theo vòng tròn chiều kim đồng hồ để tìm số bị thiếu nhé!');
                    ctx.setFeedback(`⏰ Mặt đồng hồ 1–12 (L51): Số nào đang bị thiếu ở vị trí ? nhỉ?`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full flex flex-col items-center gap-1.5">
                            ${MathKWidgets.buildAnalogClockSVG({ showHands: false, missingNum: solved ? null : targetHour, size: 156, ringColor: '#F59E0B' })}
                        </div>
                    `;
                    const choices = ctx.singleAnswerMode
                        ? [targetHour]
                        : ExerciseRegistry.buildSmartChoices(targetHour, [targetHour === 1 ? 12 : targetHour - 1, targetHour === 12 ? 1 : targetHour + 1], 5, 1, 12);
                    ctx.setKeypad(choices, (picked, btn) => {
                        if (picked === targetHour) {
                            solved = true;
                            btn.classList.add('correct-pick');
                            renderMissing();
                            ctx.onSolved({ answerNum: targetHour, speech: `Chính xác! Số bị thiếu trên mặt đồng hồ là số ${targetHour}!`, banner: `⏰🌟 Chuẩn rồi! Vị trí đó là số ${targetHour}!` });
                        } else {
                            ctx.onMistake({ banner: `⏰ Đếm theo chiều kim đồng hồ từ số 12 → 1 → 2 → 3... xem thiếu số nào nhé!`, wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderMissing, revealSolvedState() { solved = true; renderMissing(); } };
            }

            if (subMode === 'clock_parts_check') {
                // Lesson 52 & 69: Khoanh đồng hồ chỉ ĐÚNG GIỜ (kim phút dài xanh chỉ đúng số 12)
                const h1 = targetHour;
                const h2 = (targetHour % 12) + 1;
                const h3 = ((targetHour + 3) % 12) + 1;
                const clocks = ExerciseRegistry.seededShuffle([
                    { id: 'ok', hour: h1, minute: 0, isExact: true },
                    { id: 'bad1', hour: h2, minute: 15, isExact: false },
                    { id: 'bad2', hour: h3, minute: 30, isExact: false }
                ], seed + 19);
                let solved = false;

                function renderParts() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech('Nhớ quy tắc nhé: Khi tròn giờ, kim phút dài màu xanh phải chỉ thẳng lên số 12! Hãy chạm vào đồng hồ đang chỉ đúng giờ nhé!');
                    ctx.setFeedback(`⏰ Đồng hồ nào chỉ TRÒN GIỜ (kim dài màu xanh chỉ thẳng số 12)?`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] grid grid-cols-3 gap-2 px-1">
                            ${clocks.map(c => {
                                const mark = (solved || ctx.singleAnswerMode) && c.isExact;
                                return `
                                    <button type="button" data-clk="${c.id}"
                                        class="p-2 rounded-2xl border-[3px] flex flex-col items-center gap-1 transition active:scale-95 ${
                                            mark ? 'bg-[#DCFCE7] border-[#22C55E] scale-105 shadow-md' : 'bg-white border-[#CBD5E1] hover:border-[#0284C7]'
                                        }">
                                        ${MathKWidgets.buildAnalogClockSVG({ hour: c.hour, minute: c.minute, size: 102, ringColor: mark ? '#22C55E' : '#38BDF8' })}
                                        <span class="text-[10px] font-bold text-[#475569]">${mark ? `✅ ${c.hour}:00` : 'Chọn'}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-clk]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (btn.dataset.clk === 'ok') {
                                solved = true;
                                renderParts();
                                ctx.onSolved({
                                    answerNum: h1,
                                    forceSkipTrace: true,
                                    speech: `Tuyệt vời! Kim dài chỉ số 12, kim ngắn chỉ số ${h1} — đúng ${h1} giờ!`,
                                    banner: `⏰🌟 Chuẩn xác! Đồng hồ chỉ đúng ${h1}:00!`
                                });
                            } else {
                                ctx.onMistake({
                                    banner: `⏰ Ôi, đồng hồ đó kim dài màu xanh KHÔNG chỉ thẳng số 12! Tìm chiếc có kim xanh chỉ thẳng lên số 12 nhé!`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                }
                return { render: renderParts, revealSolvedState() { solved = true; renderParts(); } };
            }

            if (subMode === 'clock_set_hands') {
                // Lessons 53, 55, 63, 65, 75 & Unit 2 Assessment L79 (3:00 / 6:00)
                let curHour = ctx.singleAnswerMode ? targetHour : (targetHour === 12 ? 1 : 12);
                let solved = false;

                function renderSet() {
                    ctx.hideKeypad();
                    ctx.setQuestionSpeech(`Hãy xoay kim giờ ngắn màu đỏ đến đúng ${targetHour} giờ (${targetHour} giờ đúng), rồi bấm nút Đặt xong nhé!`);
                    ctx.setFeedback(`⏰ Đặt đồng hồ chỉ ${targetHour}:00! Chạm trực tiếp số trên mặt đồng hồ hoặc bấm ↺ / ↻!`, 'normal');

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[420px] flex items-center justify-center gap-3 sm:gap-5 px-1">
                            <div class="flex flex-col items-center gap-2">
                                <span class="text-[11px] font-bold text-[#0369A1]">Đề bài yêu cầu:</span>
                                ${MathKWidgets.buildDigitalClockHTML(targetHour, 0)}
                                <div class="flex items-center gap-1.5 mt-1">
                                    <button type="button" data-spin="-1" class="w-9 h-9 rounded-xl bg-white border-2 border-[#38BDF8] text-[#0284C7] font-bold text-lg shadow-sm active:scale-90">↺</button>
                                    <button type="button" data-spin="1" class="w-9 h-9 rounded-xl bg-white border-2 border-[#38BDF8] text-[#0284C7] font-bold text-lg shadow-sm active:scale-90">↻</button>
                                </div>
                                <span class="text-[10px] font-bold text-[#64748B]">Đang đặt: <strong class="text-[#DC2626] font-num">${curHour}:00</strong></span>
                            </div>
                            <div class="shrink-0">
                                ${MathKWidgets.buildAnalogClockSVG({
                                    hour: curHour,
                                    minute: 0,
                                    interactiveHours: true,
                                    highlightHourHand: true,
                                    size: 158,
                                    ringColor: solved ? '#22C55E' : '#EC4899'
                                })}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-clock-hour]').forEach(g => {
                        g.addEventListener('click', () => {
                            if (!ctx.canInteract() || solved) return;
                            curHour = Number(g.dataset.clockHour);
                            SoundFX.playCountChime(((curHour - 1) % 10) + 1);
                            renderSet();
                        });
                    });
                    ctx.stageEl.querySelectorAll('[data-spin]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract() || solved) return;
                            const d = Number(btn.dataset.spin);
                            curHour = ((curHour - 1 + d + 12) % 12) + 1;
                            SoundFX.playCountChime(((curHour - 1) % 10) + 1);
                            renderSet();
                        });
                    });
                    ctx.setActionBar(`
                        <div class="flex justify-center">
                            <button type="button" data-act="chkClk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                                ✅ Đặt xong ${curHour}:00!
                            </button>
                        </div>
                    `, (bar) => {
                        bar.querySelector('[data-act="chkClk"]').addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            if (curHour === targetHour) {
                                solved = true;
                                renderSet();
                                ctx.onSolved({
                                    answerNum: targetHour,
                                    speech: `Xuất sắc! Kim ngắn chỉ số ${targetHour}, kim dài chỉ số 12 — đúng ${targetHour} giờ!`,
                                    banner: `⏰🌟 Hoàn hảo! Đồng hồ đã chỉ đúng ${targetHour}:00!`
                                });
                            } else {
                                ctx.onMistake({
                                    banner: `⏰ Kim ngắn màu đỏ đang chỉ số ${curHour}! Hãy chạm vào số ${targetHour} trên mặt đồng hồ nhé!`,
                                    speech: `Kim ngắn đang chỉ số ${curHour}, bé chạm vào số ${targetHour} nhé!`,
                                    wrongPickLabel: `${curHour}:00`
                                });
                            }
                        });
                    });
                }
                return { render: renderSet, revealSolvedState() { curHour = targetHour; solved = true; renderSet(); } };
            }

            // 7.1C — Đọc đồng hồ kim chọn đồng hồ số (mặc định + Duel)
            let solved = false;
            const hourOpts = ctx.singleAnswerMode
                ? [targetHour]
                : ExerciseRegistry.seededShuffle(
                    Array.from(new Set([
                        targetHour,
                        (targetHour % 12) + 1,
                        ((targetHour + 10) % 12) + 1,
                        ((targetHour + 5) % 12) + 1
                    ])).slice(0, ctx.compact ? 3 : 4),
                    seed + 31
                );

            function renderRead() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech('Nhìn đồng hồ kim nhé! Kim ngắn màu đỏ chỉ số mấy? Đồng hồ đang chỉ mấy giờ đúng?');
                ctx.setFeedback(`⏰ Đồng hồ kim đang chỉ mấy giờ? (Kim dài chỉ 12, nhìn kim ngắn đỏ!)`, 'normal');
                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[430px] flex flex-col items-center gap-2 px-1">
                        ${MathKWidgets.buildAnalogClockSVG({ hour: targetHour, minute: 0, size: ctx.compact ? 116 : 148, ringColor: solved ? '#22C55E' : '#38BDF8' })}
                        <div class="flex flex-wrap items-center justify-center gap-2">
                            ${hourOpts.map(h => `
                                <button type="button" data-dig="${h}"
                                    class="px-3.5 py-1.5 rounded-xl border-[3px] font-num text-lg sm:text-xl transition active:scale-95 shadow-sm ${
                                        solved && h === targetHour ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105'
                                            : 'bg-[#0F172A] border-[#38BDF8] text-[#38BDF8] hover:border-[#FACC15]'
                                    }">${h}:00</button>
                            `).join('')}
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-dig]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const picked = Number(btn.dataset.dig);
                        if (picked === targetHour) {
                            solved = true;
                            renderRead();
                            ctx.onSolved({
                                answerNum: targetHour,
                                speech: `Đúng rồi! Đồng hồ đang chỉ ${targetHour} giờ đúng!`,
                                banner: `⏰🌟 Chuẩn xác! Đúng ${targetHour}:00!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `⏰ Nhìn mũi kim NGẮN màu đỏ xem đang chỉ thẳng vào số nào nhé!`,
                                wrongPickLabel: `${picked}:00`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }
            return { render: renderRead, revealSolvedState() { solved = true; renderRead(); } };
        }
    });

    /* =====================================================================
     * 7. RIGHT AND LEFT — PHÂN BIỆT TRÁI & PHẢI (L56, L71, L79)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'right_and_left',
        unit: 2,
        stages: [7, 8],
        icon: '🤚',
        shortTag: '🤚 Trái – Phải',
        title: 'Phân biệt Trái – Phải (Tay chữ L)',
        subtitle: 'Mẹo tay trái chữ L, ngã ba & vật mốc (L56, L71)',
        desc: '🤚 Phân biệt Trái–Phải (Lessons 56, 71, 79): Ghi nhớ tay TRÁI tạo hình chữ L, chọn hướng rẽ ở ngã ba và tìm đồ vật ở bên trái hoặc bên phải vật mốc!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 1,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const hint = ctx.task.subModeHint || null;
            const subMode = hint || (seed % 2 === 0 ? 'rl_hand_and_fork' : 'rl_scene_relative');
            const targetSide = ctx.task.forcedSide || (seed % 3 === 0 ? 'left' : (seed % 3 === 1 ? 'right' : (seed % 2 === 0 ? 'left' : 'right')));
            const sideVN = targetSide === 'left' ? 'BÊN TRÁI' : 'BÊN PHẢI';
            let solved = false;

            if (subMode === 'rl_hand_and_fork') {
                const useHands = (seed % 4 < 2) || !!ctx.task.forcedSide;

                function renderHandOrFork() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    if (useHands) {
                        ctx.setQuestionSpeech(`Nhớ mẹo bàn tay chữ L nhé! Bé hãy chạm vào BÀN TAY ${sideVN}!`);
                        ctx.setFeedback(`🤚 Quy tắc chữ L (L56): Chạm vào BÀN TAY ${sideVN}!`, 'normal');
                        ctx.stageEl.innerHTML = `
                            <div class="w-full max-w-[420px] flex flex-col items-center gap-2 px-1">
                                <div class="text-xs font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#93C5FD] px-3 py-0.5 rounded-full">
                                    💡 Mẹo nhớ: Tay TRÁI tạo chữ L màu xanh!
                                </div>
                                ${MathKWidgets.buildLeftRightHandsSVG({ highlight: (solved || ctx.singleAnswerMode) ? targetSide : null, interactive: true })}
                            </div>
                        `;
                        ctx.stageEl.querySelectorAll('[data-hand]').forEach(btn => {
                            btn.addEventListener('click', () => {
                                if (!ctx.canInteract()) return;
                                if (btn.dataset.hand === targetSide) {
                                    solved = true;
                                    renderHandOrFork();
                                    ctx.onSolved({
                                        forceSkipTrace: true,
                                        speech: `Đúng rồi! Đó là bàn tay ${targetSide === 'left' ? 'trái' : 'phải'}!`,
                                        banner: `🤚🌟 Chuẩn xác! Bàn tay ${sideVN}!`
                                    });
                                } else {
                                    ctx.onMistake({
                                        banner: `🤚 Nhìn bàn tay có chữ L xanh là Tay TRÁI, tay còn lại là Tay PHẢI nhé!`,
                                        wrongPickLabel: btn.dataset.hand,
                                        wrongBtnEl: btn
                                    });
                                }
                            });
                        });
                    } else {
                        // Ngã ba đường chữ Y của Sam (L56 tr.106)
                        ctx.setQuestionSpeech(`Bạn Sam đi tới ngã ba đường! Hãy chỉ cho Sam rẽ sang nhánh đường ${sideVN} nhé!`);
                        ctx.setFeedback(`🛣️ Ngã ba của Sam (L56): Chạm mũi tên rẽ ${sideVN}!`, 'normal');
                        ctx.stageEl.innerHTML = `
                            <div class="w-full max-w-[380px] flex flex-col items-center gap-2 px-1">
                                <svg viewBox="0 0 260 120" class="w-full max-w-[260px] h-28 rounded-2xl bg-[#ECFDF5] border-2 border-[#4ADE80]">
                                    <path d="M130 116 L130 68 L52 18" fill="none" stroke="${solved && targetSide === 'left' ? '#22C55E' : '#CBD5E1'}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M130 116 L130 68 L208 18" fill="none" stroke="${solved && targetSide === 'right' ? '#22C55E' : '#CBD5E1'}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
                                    <text x="130" y="106" text-anchor="middle" font-size="22">🧒</text>
                                    <text x="44" y="28" text-anchor="middle" font-size="20">🏰</text>
                                    <text x="216" y="28" text-anchor="middle" font-size="20">🌲</text>
                                </svg>
                                <div class="grid grid-cols-2 gap-3 w-full max-w-[300px]">
                                    <button type="button" data-dir="left" class="py-2.5 rounded-2xl border-[3px] font-bold text-sm transition active:scale-95 ${solved && targetSide === 'left' ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#EFF6FF] border-[#60A5FA] text-[#1D4ED8]'}">⬅️ Rẽ TRÁI</button>
                                    <button type="button" data-dir="right" class="py-2.5 rounded-2xl border-[3px] font-bold text-sm transition active:scale-95 ${solved && targetSide === 'right' ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FFF0F5] border-[#F472B6] text-[#BE185D]'}">Rẽ PHẢI ➡️</button>
                                </div>
                            </div>
                        `;
                        ctx.stageEl.querySelectorAll('[data-dir]').forEach(btn => {
                            btn.addEventListener('click', () => {
                                if (!ctx.canInteract()) return;
                                if (btn.dataset.dir === targetSide) {
                                    solved = true;
                                    renderHandOrFork();
                                    ctx.onSolved({ forceSkipTrace: true, speech: `Hoan hô! Rẽ ${targetSide === 'left' ? 'trái' : 'phải'} chuẩn rồi!`, banner: `🛣️🌟 Đúng hướng ${sideVN} rồi!` });
                                } else {
                                    ctx.onMistake({ banner: `🛣️ Giơ tay chữ L xem hướng nào là ${sideVN} nhé!`, wrongBtnEl: btn });
                                }
                            });
                        });
                    }
                }
                return { render: renderHandOrFork, revealSolvedState() { solved = true; renderHandOrFork(); } };
            }

            // 7.2B — Định vị vật bên Trái / bên Phải vật làm mốc (L56 & L71)
            const scenes = [
                { centerIcon: '🌊', centerName: 'cái ao', leftIcon: '🦆', leftName: 'chú vịt', rightIcon: '🐸', rightName: 'chú ếch' },
                { centerIcon: '🌙', centerName: 'mặt trăng', leftIcon: '⭐', leftName: 'ngôi sao', rightIcon: '☁️', rightName: 'đám mây' },
                { centerIcon: '🌳', centerName: 'cây lớn', leftIcon: '🦌', leftName: 'chú hươu', rightIcon: '🚲', rightName: 'chiếc xe đạp' },
                { centerIcon: '🚪', centerName: 'cánh cửa', leftIcon: '🪴', leftName: 'chậu hoa', rightIcon: '💡', rightName: 'bóng đèn' }
            ];
            const sc = scenes[Math.abs(seed) % scenes.length];
            const askTapItem = (seed % 2 === 0);
            const targetItemName = targetSide === 'left' ? sc.leftName : sc.rightName;

            function renderScene() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                if (askTapItem) {
                    ctx.setQuestionSpeech(`Nhìn ${sc.centerName} ở giữa nhé! Bé hãy chạm vào vật nằm ở ${sideVN} ${sc.centerName}!`);
                    ctx.setFeedback(`🤚 Chạm vào vật nằm ở ${sideVN} ${sc.centerName}!`, 'normal');
                } else {
                    ctx.setQuestionSpeech(`Nhìn ${sc.centerName} ở giữa nhé! Hỏi ${targetItemName} đang ở BÊN TRÁI hay BÊN PHẢI ${sc.centerName}?`);
                    ctx.setFeedback(`🤚 ${targetItemName.charAt(0).toUpperCase() + targetItemName.slice(1)} ở BÊN TRÁI hay BÊN PHẢI ${sc.centerName}?`, 'normal');
                }

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[420px] flex flex-col items-center gap-2.5 px-1">
                        <div class="w-full bg-gradient-to-r from-[#EFF6FF] via-[#FFFFFF] to-[#FFF0F5] border-2 border-[#CBD5E1] rounded-2xl p-3 grid grid-cols-3 items-center text-center shadow-inner">
                            <button type="button" ${askTapItem ? 'data-rlpick="left"' : 'disabled'}
                                class="flex flex-col items-center p-2 rounded-2xl border-2 transition ${
                                    (solved || ctx.singleAnswerMode) && targetSide === 'left' ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : (askTapItem ? 'bg-white border-[#93C5FD] hover:border-[#2563EB] cursor-pointer active:scale-95' : 'bg-white/80 border-transparent')
                                }">
                                <span class="text-4xl sm:text-5xl">${sc.leftIcon}</span>
                                <span class="text-[11px] font-bold text-[#334155] mt-1">${sc.leftName}</span>
                            </button>
                            <div class="flex flex-col items-center">
                                <span class="text-4xl sm:text-5xl">${sc.centerIcon}</span>
                                <span class="text-[10px] font-bold text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded-full mt-1">Ở giữa: ${sc.centerName}</span>
                            </div>
                            <button type="button" ${askTapItem ? 'data-rlpick="right"' : 'disabled'}
                                class="flex flex-col items-center p-2 rounded-2xl border-2 transition ${
                                    (solved || ctx.singleAnswerMode) && targetSide === 'right' ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : (askTapItem ? 'bg-white border-[#F9A8D4] hover:border-[#EC4899] cursor-pointer active:scale-95' : 'bg-white/80 border-transparent')
                                }">
                                <span class="text-4xl sm:text-5xl">${sc.rightIcon}</span>
                                <span class="text-[11px] font-bold text-[#334155] mt-1">${sc.rightName}</span>
                            </button>
                        </div>
                        ${askTapItem ? '' : `
                            <div class="grid grid-cols-2 gap-3 w-full max-w-[300px]">
                                <button type="button" data-rlpick="left" class="py-2.5 rounded-2xl border-[3px] font-bold text-sm transition active:scale-95 ${solved && targetSide === 'left' ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#EFF6FF] border-[#60A5FA] text-[#1D4ED8]'}">⬅️ BÊN TRÁI</button>
                                <button type="button" data-rlpick="right" class="py-2.5 rounded-2xl border-[3px] font-bold text-sm transition active:scale-95 ${solved && targetSide === 'right' ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FFF0F5] border-[#F472B6] text-[#BE185D]'}">BÊN PHẢI ➡️</button>
                            </div>
                        `}
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-rlpick]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        if (btn.dataset.rlpick === targetSide) {
                            solved = true;
                            renderScene();
                            ctx.onSolved({
                                forceSkipTrace: true,
                                speech: `Chính xác! ${targetItemName} nằm ở ${targetSide === 'left' ? 'bên trái' : 'bên phải'} ${sc.centerName}!`,
                                banner: `🤚🌟 Tuyệt vời! ${targetItemName} ở ${sideVN} ${sc.centerName}!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `🤚 Dùng mẹo tay chữ L kiểm tra lại phía nào là ${sideVN} so với ${sc.centerName} nhé!`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }
            return { render: renderScene, revealSolvedState() { solved = true; renderScene(); } };
        }
    });

    /* =====================================================================
     * 8. ADDITION STORIES — TOÁN CỘNG CÓ LỜI VĂN (L57, L62)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'addition_stories',
        unit: 2,
        stages: [7],
        icon: '📖',
        shortTag: '📖 Toán có lời văn',
        title: 'Toán cộng có Lời văn',
        subtitle: 'Sân sau Kate–Sarah (L57) & Nhà kính Caleb (L62)',
        desc: '📖 Toán cộng có lời văn (Lessons 57, 62): Nghe giọng đọc kể chuyện minh họa 2 cảnh sinh động rồi lập phép cộng tìm tổng (có nút que tính hỗ trợ)!',
        tracePolicy: 'auto',
        duelReady: 'compact',
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const STORIES = [
                { title: 'Nhà cây của Kate & Sarah (L57)', a: 1, b: 2, iconA: '👧', iconB: '🧒', text: 'Kate mời 1 bạn lên nhà cây. Sarah mời thêm 2 bạn nữa. Hỏi có tất cả mấy bạn nhỏ?' },
                { title: 'Ống nhòm ngắm chim (L57)', a: 3, b: 2, iconA: '🐦', iconB: '🐤', text: 'Kate nhìn thấy 3 chú chim trên cành. Sarah thấy thêm 2 chú chim bay tới. Có tất cả mấy chú chim?' },
                { title: 'Mang sách đọc truyện (L57)', a: 2, b: 4, iconA: '📘', iconB: '📕', text: 'Kate mang 2 quyển sách ra sân. Sarah mang thêm 4 quyển nữa. Hai bạn có tất cả mấy quyển sách?' },
                { title: 'Hạt xương rồng của Caleb (L62)', a: 3, b: 3, iconA: '🌵', iconB: '🌵', text: 'Caleb trồng 3 chậu xương rồng buổi sáng, buổi chiều trồng thêm 3 chậu nữa. Có tất cả mấy chậu?' },
                { title: 'Tưới hoa nhà kính (L62)', a: 4, b: 4, iconA: '🌸', iconB: '🌺', text: 'Caleb tưới 4 bông hoa hồng và 4 bông hoa đỏ. Hỏi Caleb đã tưới tất cả mấy bông hoa?' },
                { title: 'Hoa nở ban đêm (L62)', a: 3, b: 4, iconA: '🌼', iconB: '🌼', text: 'Trong nhà kính có 3 nụ hoa nở trước, lát sau nở thêm 4 nụ nữa. Tổng cộng có mấy bông hoa?' },
                { title: 'Chậu cây lớn của Caleb (L62)', a: 19, b: 1, iconA: '🪴', iconB: '🪴', text: 'Trong vườn đã có 19 chậu cây, Caleb đặt thêm 1 chậu mới nữa. Hỏi vườn có tất cả bao nhiêu chậu cây?' }
            ];
            const st = STORIES[Math.abs(seed) % STORIES.length];
            const sum = st.a + st.b;
            ctx.setAnswerNum(sum);
            let showSticks = false;
            let solved = false;

            function render() {
                ctx.setQuestionSpeech(st.text);
                ctx.setFeedback(`📖 ${st.title}: Nghe câu chuyện và tính ${st.a} + ${st.b} = ?`, 'normal');

                const renderIcons = (cnt, ico) => cnt > 10
                    ? `<div class="px-2.5 py-1 rounded-xl bg-[#DCFCE7] border border-[#4ADE80] font-num text-xl text-[#15803D]">${ico} × ${cnt}</div>`
                    : `<div class="flex flex-wrap justify-center gap-0.5 text-xl sm:text-2xl">${Array.from({ length: cnt }, () => `<span>${ico}</span>`).join('')}</div>`;

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                        ${ctx.compact ? '' : `
                            <div class="w-full bg-[#FFFBEB] border-2 border-[#FCD34D] rounded-2xl px-3 py-2 text-xs sm:text-sm font-bold text-[#78350F] leading-snug text-center">
                                📖 ${st.text}
                            </div>
                        `}
                        <div class="w-full grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 bg-white border-2 border-[#E2E8F0] rounded-2xl p-2 shadow-sm">
                            <div class="flex flex-col items-center gap-1">${renderIcons(st.a, st.iconA)}<span class="font-num text-sm text-[#2563EB]">${st.a}</span></div>
                            <span class="font-num text-2xl text-[#EA580C]">+</span>
                            <div class="flex flex-col items-center gap-1">${renderIcons(st.b, st.iconB)}<span class="font-num text-sm text-[#DB2777]">${st.b}</span></div>
                        </div>
                        <div class="flex items-center justify-center gap-2 font-num text-2xl sm:text-3xl">
                            <span class="px-2.5 py-0.5 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] border border-[#93C5FD]">${st.a}</span>
                            <span class="text-[#EA580C]">+</span>
                            <span class="px-2.5 py-0.5 rounded-xl bg-[#FFF0F5] text-[#BE185D] border border-[#F9A8D4]">${st.b}</span>
                            <span class="text-[#64748B]">=</span>
                            <span class="px-3 py-0.5 rounded-xl border-2 ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-dashed border-[#EAB308] text-[#B45309]'}">${solved ? sum : '?'}</span>
                        </div>
                        ${showSticks && st.a <= 10 ? `
                            <div class="flex items-center gap-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl px-3 py-1 text-xs font-bold text-[#334155]">
                                <span>💡 Que tính:</span>
                                <span class="text-[#2563EB] tracking-widest">${'|'.repeat(st.a)}</span>
                                <span>+</span>
                                <span class="text-[#DB2777] tracking-widest">${'|'.repeat(st.b)}</span>
                            </div>
                        ` : ''}
                    </div>
                `;

                if (!ctx.compact) {
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            <button type="button" data-act="repStory" class="px-3 py-1 rounded-full bg-white border-2 border-[#38BDF8] text-[#0284C7] font-bold text-xs">🔊 Nghe lại chuyện</button>
                            ${st.a <= 10 ? `<button type="button" data-act="togSticks" class="px-3 py-1 rounded-full bg-[#FFFBEB] border-2 border-[#F59E0B] text-[#B45309] font-bold text-xs">${showSticks ? '🙈 Ẩn que tính' : '💡 Bật que tính'}</button>` : ''}
                        </div>
                    `, (bar) => {
                        const r = bar.querySelector('[data-act="repStory"]');
                        if (r) r.addEventListener('click', () => speakVietnamese(st.text));
                        const t = bar.querySelector('[data-act="togSticks"]');
                        if (t) t.addEventListener('click', () => { showSticks = !showSticks; render(); });
                    });
                } else {
                    ctx.setActionBar('');
                }

                const choices = ctx.singleAnswerMode ? [sum] : ExerciseRegistry.buildSmartChoices(sum, null, 5, 1, Math.max(10, sum + 2));
                ctx.setKeypad(choices, (picked, btn) => {
                    if (picked === sum) {
                        solved = true;
                        btn.classList.add(ctx.compact ? 'duel-key-correct' : 'correct-pick');
                        render();
                        ctx.onSolved({
                            answerNum: sum,
                            speech: `Tuyệt vời! ${st.a} cộng ${st.b} bằng ${sum}!`,
                            banner: `📖🌟 Chính xác! ${st.a} + ${st.b} = ${sum}!`
                        });
                    } else {
                        ctx.onMistake({ banner: `📖 Đếm nối tiếp từ ${st.a} thêm ${st.b} nữa xem bằng mấy nhé!`, wrongBtnEl: btn });
                    }
                });
            }
            return { render, revealSolvedState() { solved = true; render(); } };
        }
    });

    /* =====================================================================
     * 9. PATTERN BLOCKS — GHÉP KHỐI HÌNH HỌC (L58)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'pattern_blocks',
        unit: 2,
        stages: [7],
        icon: '🧩',
        shortTag: '🧩 Ghép Pattern Blocks',
        title: 'Ghép khối Pattern Blocks',
        subtitle: 'Lục giác = 2 thang, Tam giác lớn = 1 lục + 3 tam giác (L58)',
        desc: '🧩 Ghép khối Pattern Blocks (Lesson 58): Chạm đặt các khối hình thang đỏ, lục giác vàng, tam giác xanh và hình vuông cam để lấp đầy hình lớn!',
        tracePolicy: 'skip',
        duelReady: 'compact',
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;

            if (ctx.compact) {
                // Bản nhanh cho Đối kháng: câu hỏi trực quan ghép khối L58
                const quizzes = [
                    { q: 'Cần mấy hình thang đỏ để ghép thành 1 lục giác vàng?', ans: 2, svg: `<svg viewBox="0 0 140 80" class="w-32 h-18"><polygon points="40,8 100,8 124,40 16,40" fill="#EF4444" stroke="#7F1D1D" stroke-width="2.5"/><polygon points="16,40 124,40 100,72 40,72" fill="#FCA5A5" stroke="#7F1D1D" stroke-width="2" stroke-dasharray="4 3"/></svg>` },
                    { q: 'Ghép 1 lục giác vàng + mấy tam giác xanh thành tam giác tím lớn?', ans: 3, svg: `<svg viewBox="0 0 140 100" class="w-32 h-22"><polygon points="70,8 126,92 14,92" fill="#F3E8FF" stroke="#7E22CE" stroke-width="3"/><polygon points="51,36 89,36 107,64 89,92 51,92 33,64" fill="#FACC15" stroke="#A16207" stroke-width="2"/></svg>` },
                    { q: 'Dùng mấy hình vuông cam xếp thành hình vuông lớn 2×2?', ans: 4, svg: `<svg viewBox="0 0 100 100" class="w-22 h-22"><rect x="14" y="14" width="36" height="36" fill="#FB923C" stroke="#9A3412" stroke-width="2"/><rect x="50" y="14" width="36" height="36" fill="#FED7AA" stroke="#9A3412" stroke-width="2" stroke-dasharray="3 2"/><rect x="14" y="50" width="36" height="36" fill="#FED7AA" stroke="#9A3412" stroke-width="2" stroke-dasharray="3 2"/><rect x="50" y="50" width="36" height="36" fill="#FED7AA" stroke="#9A3412" stroke-width="2" stroke-dasharray="3 2"/></svg>` }
                ];
                const qz = quizzes[Math.abs(seed) % quizzes.length];
                ctx.setAnswerNum(qz.ans);
                let solved = false;
                function renderDuelPB() {
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(qz.q);
                    ctx.setFeedback(`🧩 ${qz.q}`, 'normal');
                    ctx.stageEl.innerHTML = `<div class="flex flex-col items-center">${qz.svg}</div>`;
                    ctx.setKeypad([1, 2, 3, 4, 5], (picked, btn) => {
                        if (picked === qz.ans) {
                            solved = true;
                            btn.classList.add('duel-key-correct');
                            ctx.onSolved({ answerNum: qz.ans, forceSkipTrace: true, banner: `🧩✨ Chính xác! Cần ${qz.ans} khối!` });
                        } else {
                            ctx.onMistake({ banner: `🧩 Đếm số mảnh cần ghép vào khung nhé!`, wrongBtnEl: btn });
                        }
                    });
                }
                return { render: renderDuelPB, revealSolvedState() { solved = true; renderDuelPB(); } };
            }

            // Adventure interactive tap-to-fill puzzles (Lesson 58 Book p.111–115)
            const puzzles = [
                {
                    name: 'Ghép 2 Hình thang đỏ thành Lục giác vàng (L58)',
                    speech: 'Chọn khối hình thang đỏ ở dưới rồi chạm vào 2 ô trống để ghép thành hình lục giác hoàn chỉnh nhé!',
                    tray: [{ type: 'trap', label: 'Hình thang đỏ', shape: 'trapezoid', color: '#EF4444' }],
                    viewBox: '0 0 220 130',
                    slots: [
                        { id: 't1', need: 'trap', color: '#EF4444', poly: '68,14 152,14 188,65 32,65' },
                        { id: 't2', need: 'trap', color: '#EF4444', poly: '32,65 188,65 152,116 68,116' }
                    ]
                },
                {
                    name: 'Lấp đầy Tam giác tím lớn = 1 Lục giác + 3 Tam giác xanh (L58 tr.115)',
                    speech: 'Chọn đúng khối lục giác vàng đặt vào giữa và 3 khối tam giác xanh đặt vào 3 góc của tam giác tím lớn nhé!',
                    tray: [
                        { type: 'hex', label: 'Lục giác vàng', shape: 'hex', color: '#FACC15' },
                        { type: 'tri', label: 'Tam giác xanh', shape: 'triangle', color: '#22C55E' }
                    ],
                    viewBox: '0 0 220 156',
                    slots: [
                        { id: 'mid', need: 'hex', color: '#FACC15', poly: '82,58 138,58 166,102 138,146 82,146 54,102' },
                        { id: 'top', need: 'tri', color: '#22C55E', poly: '110,14 138,58 82,58' },
                        { id: 'bl', need: 'tri', color: '#22C55E', poly: '54,102 82,146 26,146' },
                        { id: 'br', need: 'tri', color: '#22C55E', poly: '166,102 194,146 138,146' }
                    ]
                },
                {
                    name: 'Xếp 4 Hình vuông cam thành Hình vuông lớn 2×2 (L58 tr.115)',
                    speech: 'Dùng 4 hình vuông cam xếp kín khung hình vuông lớn hai nhân hai nhé!',
                    tray: [{ type: 'sq', label: 'Hình vuông cam', shape: 'square', color: '#F97316' }],
                    viewBox: '0 0 200 132',
                    slots: [
                        { id: 's1', need: 'sq', color: '#F97316', poly: '46,12 100,12 100,66 46,66' },
                        { id: 's2', need: 'sq', color: '#F97316', poly: '100,12 154,12 154,66 100,66' },
                        { id: 's3', need: 'sq', color: '#F97316', poly: '46,66 100,66 100,120 46,120' },
                        { id: 's4', need: 'sq', color: '#F97316', poly: '100,66 154,66 154,120 100,120' }
                    ]
                },
                {
                    name: 'Xếp 4 Hình vuông cam thành Hình chữ nhật dài 1×4 (L58 tr.115)',
                    speech: 'Dùng 4 hình vuông cam xếp nối tiếp thành hình chữ nhật dài nhé!',
                    tray: [{ type: 'sq', label: 'Hình vuông cam', shape: 'square', color: '#F97316' }],
                    viewBox: '0 0 240 96',
                    slots: [
                        { id: 'r1', need: 'sq', color: '#F97316', poly: '20,24 70,24 70,74 20,74' },
                        { id: 'r2', need: 'sq', color: '#F97316', poly: '70,24 120,24 120,74 70,74' },
                        { id: 'r3', need: 'sq', color: '#F97316', poly: '120,24 170,24 170,74 120,74' },
                        { id: 'r4', need: 'sq', color: '#F97316', poly: '170,24 220,24 220,74 170,74' }
                    ]
                }
            ];

            const pz = puzzles[Math.abs(seed) % puzzles.length];
            let selectedType = pz.tray[0].type;
            const filled = new Set();
            if (ctx.singleAnswerMode) pz.slots.forEach(s => filled.add(s.id));

            function renderPB() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(pz.speech);
                ctx.setFeedback(`🧩 ${pz.name} (${filled.size}/${pz.slots.length} khối)`, 'normal');

                const slotsSVG = pz.slots.map(s => {
                    const done = filled.has(s.id);
                    return `
                        <polygon data-pbslot="${s.id}" points="${s.poly}"
                            fill="${done ? s.color : '#FAF5FF'}"
                            stroke="${done ? '#1E293B' : '#9333EA'}"
                            stroke-width="${done ? 2.5 : 2.2}"
                            stroke-dasharray="${done ? '' : '5 3'}"
                            class="cursor-pointer transition"/>
                    `;
                }).join('');

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[430px] flex flex-col items-center gap-2 px-1">
                        <svg viewBox="${pz.viewBox}" class="w-full max-w-[260px] h-36 bg-white border-2 border-[#C084FC] rounded-2xl shadow-inner p-1">
                            ${slotsSVG}
                        </svg>
                        <div class="flex items-center justify-center gap-2 flex-wrap">
                            ${pz.tray.map(t => `
                                <button type="button" data-pbtray="${t.type}"
                                    class="px-3 py-1.5 rounded-2xl border-2 font-bold text-xs flex items-center gap-1.5 transition ${
                                        selectedType === t.type ? 'bg-[#FEF9C3] border-[#CA8A04] scale-105 shadow-md' : 'bg-white border-[#CBD5E1]'
                                    }">
                                    ${MathKWidgets.buildColoredShapeSVG(t.shape, t.color, { size: 24 })}
                                    <span>${t.label}</span>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-pbtray]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        selectedType = btn.dataset.pbtray;
                        SoundFX.playCountChime(5);
                        renderPB();
                    });
                });
                ctx.stageEl.querySelectorAll('[data-pbslot]').forEach(el => {
                    el.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const s = pz.slots.find(x => x.id === el.dataset.pbslot);
                        if (!s || filled.has(s.id)) return;
                        if (selectedType === s.need) {
                            filled.add(s.id);
                            SoundFX.playCountChime(filled.size + 4);
                            renderPB();
                            if (filled.size === pz.slots.length) {
                                ctx.onSolved({
                                    forceSkipTrace: true,
                                    speech: 'Tuyệt đỉnh! Bé đã ghép kín hoàn hảo hình mẫu Pattern Blocks rồi!',
                                    banner: '🧩🌟 Xuất sắc! Khối hình học khớp khít hoàn hảo!'
                                });
                            }
                        } else {
                            ctx.onMistake({
                                banner: `🧩 Ô này cần hình khác! Bé chọn đúng khối ở khay bên dưới rồi chạm lại nhé!`,
                                wrongPickLabel: selectedType
                            });
                        }
                    });
                });
                if (ctx.singleAnswerMode) {
                    ctx.setActionBar(`<div class="flex justify-center"><button type="button" data-act="pbOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs">✅ Tiếp tục!</button></div>`, (b) => {
                        b.querySelector('[data-act="pbOk"]').addEventListener('click', () => ctx.onSolved({ forceSkipTrace: true }));
                    });
                }
            }
            return { render: renderPB, revealSolvedState() { pz.slots.forEach(s => filled.add(s.id)); renderPB(); } };
        }
    });

    /* =====================================================================
     * 10. EQUAL & NOT EQUAL — BẰNG (=) & KHÔNG BẰNG (≠) (L60)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'equal_not_equal',
        unit: 2,
        stages: [7],
        icon: '⚖️',
        shortTag: '⚖️ Bằng (=) & Khác (≠)',
        title: 'Bằng nhau (=) & Không bằng (≠)',
        subtitle: 'So sánh nhóm, tạo gạch đếm =/≠ & du lịch Công viên (L60)',
        desc: '⚖️ Bằng & Không bằng (Lesson 60): Chọn dấu = hay ≠ giữa 2 nhóm, tạo số gạch đếm bằng hoặc khác số cho trước và lái xe Công viên Quốc gia!',
        tracePolicy: 'skip',
        duelReady: true,
        aiComplexity: 1,
        createInstance(ctx) {
            const seed = ctx.task.variantSeed || 1;
            const subMode = ctx.compact
                ? 'eq_pick_sign'
                : ['eq_pick_sign', 'eq_make_tally', 'national_park_trip'][seed % 3];

            if (subMode === 'eq_make_tally') {
                // Lesson 60 tr.118: Tạo gạch đếm = hoặc ≠ với nhóm cây/lá (3..9)
                const refCount = 3 + (Math.abs(seed) % 7); // 3..9
                const needEqual = (seed % 2 === 0);
                const icon = needEqual ? '🌲' : '🍃';
                let userTally = ctx.singleAnswerMode ? (needEqual ? refCount : (refCount === 5 ? 3 : 5)) : 0;
                let solved = false;

                function renderMakeTally() {
                    ctx.hideKeypad();
                    ctx.setQuestionSpeech(needEqual
                        ? `Bên trái có ${refCount} cái cây. Giữa có dấu BẰNG (=). Hãy tạo đúng ${refCount} gạch đếm bằng nhau nhé!`
                        : `Bên trái có ${refCount} chiếc lá. Giữa có dấu KHÔNG BẰNG (≠). Hãy tạo số gạch đếm KHÁC ${refCount} nhé!`);
                    ctx.setFeedback(
                        needEqual
                            ? `⚖️ Dấu = (BẰNG NHAU): Tạo ĐÚNG ${refCount} gạch đếm! (Hiện có: ${userTally})`
                            : `⚖️ Dấu ≠ (KHÔNG BẰNG): Tạo BẤT KỲ số gạch nào KHÁC ${refCount} (1–10)! (Hiện có: ${userTally})`,
                        'normal'
                    );

                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex items-center justify-center gap-2 px-1">
                            <div class="flex-1 bg-[#F0FDF4] border-2 border-[#4ADE80] rounded-2xl p-2 flex flex-col items-center">
                                <div class="flex flex-wrap justify-center gap-0.5 text-xl">${Array.from({ length: refCount }, () => `<span>${icon}</span>`).join('')}</div>
                                <span class="font-num text-sm text-[#15803D] mt-1">${refCount}</span>
                            </div>
                            <div class="w-12 h-12 rounded-2xl border-[3px] flex items-center justify-center font-num text-3xl shrink-0 ${
                                needEqual ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEE2E2] border-[#EF4444] text-[#DC2626]'
                            }">${needEqual ? '=' : '≠'}</div>
                            <button type="button" data-eqadd="1" class="flex-1 min-h-[82px] bg-[#FFFBEB] border-2 border-[#F59E0B] rounded-2xl p-2 flex flex-col items-center justify-center active:scale-95 transition">
                                ${userTally > 0 ? Unit1Art.buildTallySVG(userTally, { width: 108, height: 48 }) : '<span class="text-xs font-bold text-[#B45309]">➕ Chạm thêm gạch</span>'}
                                <span class="text-[11px] font-bold text-[#92400E] mt-1">${userTally} gạch</span>
                            </button>
                        </div>
                    `;
                    const addBtn = ctx.stageEl.querySelector('[data-eqadd]');
                    if (addBtn) addBtn.addEventListener('click', () => {
                        if (!ctx.canInteract() || solved) return;
                        userTally = (userTally % 10) + 1;
                        SoundFX.playCountChime(userTally);
                        renderMakeTally();
                    });
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2">
                            <button type="button" data-act="eqClr" class="px-3 py-1.5 rounded-2xl bg-white border-2 border-[#CBD5E1] text-[#475569] font-bold text-xs">🔄 Xóa</button>
                            <button type="button" data-act="eqChk" class="btn-candy-green px-4 py-1.5 rounded-2xl text-white font-bold text-xs sm:text-sm">✅ Kiểm tra!</button>
                        </div>
                    `, (bar) => {
                        bar.querySelector('[data-act="eqClr"]').addEventListener('click', () => { userTally = 0; renderMakeTally(); });
                        bar.querySelector('[data-act="eqChk"]').addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const isValid = needEqual ? (userTally === refCount) : (userTally >= 1 && userTally !== refCount);
                            if (isValid) {
                                solved = true;
                                renderMakeTally();
                                ctx.onSolved({
                                    forceSkipTrace: true,
                                    speech: needEqual
                                        ? `Đúng rồi! ${refCount} bằng ${userTally}!`
                                        : `Xuất sắc! ${userTally} khác ${refCount}, nên ${refCount} không bằng ${userTally}!`,
                                    banner: `⚖️🌟 Chuẩn xác! ${refCount} ${needEqual ? '=' : '≠'} ${userTally}!`
                                });
                            } else {
                                ctx.onMistake({
                                    banner: needEqual
                                        ? `⚖️ Dấu = cần tạo ĐÚNG ${refCount} gạch đếm! Hiện đang có ${userTally} gạch.`
                                        : (userTally === 0 ? `⚖️ Hãy chạm tạo ít nhất 1 gạch đếm (khác ${refCount}) nhé!` : `⚖️ Hiện đang bằng ${refCount} rồi! Dấu ≠ cần số gạch KHÁC ${refCount} nhé!`),
                                    wrongPickLabel: `${userTally} gạch`
                                });
                            }
                        });
                    });
                }
                return { render: renderMakeTally, revealSolvedState() { userTally = needEqual ? refCount : (refCount === 5 ? 3 : 5); solved = true; renderMakeTally(); } };
            }

            if (subMode === 'national_park_trip') {
                // Lesson 60 tr.119: National Park Road Trip (7..12 + rule = hoặc ≠)
                const roll = 7 + (Math.abs(seed) % 6); // 7..12
                const needEqual = (seed % 2 === 0);
                const parks = [
                    { name: 'Đỉnh Núi', icon: '🏔️', n: roll },
                    { name: 'Rừng Thông', icon: '🌲', n: roll === 12 ? 9 : roll + 1 },
                    { name: 'Hồ Xanh', icon: '🏞️', n: roll - 2 },
                    { name: 'Thác Nước', icon: '💧', n: roll === 7 ? 11 : roll - 1 }
                ];
                const shuffledParks = ExerciseRegistry.seededShuffle(parks, seed + 17);
                let solved = false;
                let pickedPark = null;

                function renderPark() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(needEqual
                        ? `Xúc xắc đổ ra số ${roll} và lệnh BẰNG (=). Lái xe tới công viên mang đúng số ${roll} nhé!`
                        : `Xúc xắc đổ ra số ${roll} và lệnh KHÔNG BẰNG (≠). Lái xe tới bất kỳ công viên nào có số KHÁC ${roll} nhé!`);
                    ctx.setFeedback(
                        needEqual
                            ? `🚐 Du lịch Công viên (L60): Tìm điểm BẰNG (=) ${roll}!`
                            : `🚐 Du lịch Công viên (L60): Tìm điểm KHÔNG BẰNG (≠) ${roll}!`,
                        'normal'
                    );
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="flex items-center gap-2 px-3.5 py-1 rounded-full border-2 ${needEqual ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEE2E2] border-[#EF4444] text-[#DC2626]'} font-bold text-sm">
                                <span>🎲 Số ${roll}</span>
                                <span>•</span>
                                <span>Lệnh: <strong class="text-lg">${needEqual ? '= (Bằng)' : '≠ (Không bằng)'}</strong></span>
                            </div>
                            <div class="w-full grid grid-cols-2 gap-2">
                                ${shuffledParks.map(p => {
                                    const okHighlight = (solved && pickedPark === p.n) || (ctx.singleAnswerMode && (needEqual ? p.n === roll : p.n !== roll));
                                    return `
                                        <button type="button" data-park="${p.n}"
                                            class="p-2.5 rounded-2xl border-[3px] flex items-center justify-between transition active:scale-95 ${
                                                okHighlight ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#CBD5E1] hover:border-[#0284C7]'
                                            }">
                                            <span class="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#334155]"><span class="text-xl">${p.icon}</span>${p.name}</span>
                                            <span class="font-num text-xl px-2 py-0.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A]">${p.n}</span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-park]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const n = Number(btn.dataset.park);
                            const ok = needEqual ? (n === roll) : (n !== roll);
                            if (ok) {
                                solved = true;
                                pickedPark = n;
                                renderPark();
                                ctx.onSolved({
                                    forceSkipTrace: true,
                                    speech: needEqual ? `Đúng rồi! ${n} bằng ${roll}!` : `Chuẩn luôn! ${n} không bằng ${roll}!`,
                                    banner: `🚐🌟 Tuyệt vời! ${n} ${needEqual ? '=' : '≠'} ${roll}!`
                                });
                            } else {
                                ctx.onMistake({
                                    banner: needEqual ? `🚐 Lệnh là = ${roll}, chọn điểm mang đúng số ${roll} nhé!` : `🚐 Lệnh là ≠ ${roll}, chọn điểm có số KHÁC ${roll} nhé!`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                }
                return { render: renderPark, revealSolvedState() { solved = true; pickedPark = needEqual ? roll : shuffledParks.find(p => p.n !== roll).n; renderPark(); } };
            }

            // 7.5A — So sánh 2 nhóm chọn dấu = hoặc ≠ (mặc định + Duel)
            const isEq = (seed % 2 === 0);
            const leftN = 2 + (Math.abs(seed) % 6); // 2..7
            const rightN = isEq ? leftN : (leftN >= 6 ? leftN - 2 : leftN + 2);
            const icons = ['🪨', '🌲', '🍓', '⭐', '🌼'];
            const ico = icons[Math.abs(seed) % icons.length];
            let solved = false;

            function renderSign() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Đếm hai nhóm đồ vật xem có bằng nhau không! Chọn dấu bằng hay dấu không bằng nhé!`);
                ctx.setFeedback(`⚖️ So sánh 2 bên: Chọn dấu = (Bằng nhau) hay ≠ (Không bằng nhau)?`, 'normal');

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[430px] flex flex-col items-center gap-2.5 px-1">
                        <div class="w-full flex items-center justify-center gap-2">
                            <div class="flex-1 bg-[#F0F9FF] border-2 border-[#7DD3FC] rounded-2xl p-2 flex flex-wrap justify-center gap-1 min-h-[64px] items-center text-xl sm:text-2xl">
                                ${Array.from({ length: leftN }, () => `<span>${ico}</span>`).join('')}
                            </div>
                            <div class="w-12 h-12 rounded-2xl border-[3px] border-dashed ${solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-[#FEF9C3] border-[#EAB308] text-[#B45309]'} font-num text-3xl flex items-center justify-center shrink-0">
                                ${solved ? (isEq ? '=' : '≠') : '?'}
                            </div>
                            <div class="flex-1 bg-[#FFF0F5] border-2 border-[#F9A8D4] rounded-2xl p-2 flex flex-wrap justify-center gap-1 min-h-[64px] items-center text-xl sm:text-2xl">
                                ${Array.from({ length: rightN }, () => `<span>${ico}</span>`).join('')}
                            </div>
                        </div>
                        <div class="grid grid-cols-2 gap-3 w-full max-w-[300px]">
                            <button type="button" data-eqsign="eq" class="py-2 rounded-2xl border-[3px] font-bold transition active:scale-95 flex flex-col items-center ${
                                (solved || ctx.singleAnswerMode) && isEq ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-white border-[#4ADE80] text-[#15803D]'
                            }"><span class="font-num text-3xl leading-none">=</span><span class="text-[11px]">Bằng nhau</span></button>
                            <button type="button" data-eqsign="neq" class="py-2 rounded-2xl border-[3px] font-bold transition active:scale-95 flex flex-col items-center ${
                                (solved || ctx.singleAnswerMode) && !isEq ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-white border-[#F87171] text-[#DC2626]'
                            }"><span class="font-num text-3xl leading-none">≠</span><span class="text-[11px]">Không bằng</span></button>
                        </div>
                    </div>
                `;
                ctx.stageEl.querySelectorAll('[data-eqsign]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const pickedEq = btn.dataset.eqsign === 'eq';
                        if (pickedEq === isEq) {
                            solved = true;
                            renderSign();
                            ctx.onSolved({
                                forceSkipTrace: true,
                                speech: isEq ? `Đúng rồi! ${leftN} bằng ${rightN}!` : `Chính xác! ${leftN} không bằng ${rightN}!`,
                                banner: `⚖️🌟 Chuẩn xác! ${leftN} ${isEq ? '=' : '≠'} ${rightN}!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `⚖️ Đếm lại 2 bên nhé: bên trái có ${leftN}, bên phải có ${rightN}!`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }
            return { render: renderSign, revealSolvedState() { solved = true; renderSign(); } };
        }
    });
})();
