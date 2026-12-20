/* =========================================================================
 * 8 BỘ MÁY BÀI TẬP TIẾNG VIỆT (TẬP ĐÁNH VẦN 4–6 TUỔI)
 * Đăng ký qua ExerciseRegistry với subject: 'vn'
 * Viết 1 lần -> chạy đồng bộ 🏰 Về Lâu Đài, 🌱 Chế độ 1 đáp án & ⚔️ Đối Kháng!
 * ========================================================================= */
(function () {
    if (typeof ExerciseRegistry === 'undefined' || typeof VnDataRegistry === 'undefined') return;

    function resolveCriteria(ctx) {
        const task = ctx.task || {};
        const stageId = task.sourceStageId || task.stageId || '';
        const baseStage = stageId.replace(/_practice$/, '');

        if (baseStage === 'vn_u1_assess') {
            return { stageIds: ['vn_u1_s1', 'vn_u1_s2', 'vn_u1_s3', 'vn_u1_s4', 'vn_u1_s5'] };
        }
        if (baseStage === 'vn_u2_assess') {
            return { stageIds: ['vn_u2_s6', 'vn_u2_s7', 'vn_u2_s8'] };
        }
        if (baseStage === 'vn_u3_assess') {
            return { stageIds: ['vn_u3_s9', 'vn_u3_s10', 'vn_u3_s11', 'vn_u3_s12', 'vn_u3_s13'] };
        }
        if (baseStage === 'vn_u4_assess') {
            return {};
        }
        if (baseStage && baseStage.startsWith('vn_')) {
            return { stageId: baseStage };
        }
        return {
            scopeKey: task.vnScope || ctx.vnFreeScope || 'all_available',
            customSymbols: task.vnCustomSymbols || ctx.vnCustomSymbols || []
        };
    }

    function isRimeStage(stageId, item, criteria) {
        if (item && item.isRimeMode) return true;
        const st = String(stageId || (item && item.stageId) || '');
        if (st.startsWith('vn_u3_') || st.startsWith('vn_u4_')) return true;
        const sc = (criteria && criteria.scopeKey) || '';
        return ['open_rimes', 'closed_rimes', 'complex_rimes'].includes(sc);
    }

    function pickSeeded(list, seed) {
        if (!Array.isArray(list) || !list.length) return null;
        const idx = Math.abs(Math.floor(Number(seed) || 0)) % list.length;
        return list[idx];
    }

    // Trọng số 75% vần chính (primary) / 25% vần hiếm (rare) xác định theo seed (cho Chặng 15 & Đối Kháng!)
    function pickWeightedSeeded(list, seed) {
        if (!Array.isArray(list) || !list.length) return null;
        const primary = list.filter(it => it && it.priority !== 'rare');
        const rare = list.filter(it => it && it.priority === 'rare');
        if (primary.length && rare.length) {
            const s = Math.abs(Math.floor(Number(seed) || 0));
            if (s % 4 === 3) {
                return rare[Math.floor(s / 4) % rare.length];
            }
            return primary[(Math.floor(s / 4) * 3 + (s % 4)) % primary.length];
        }
        return pickSeeded(list, seed);
    }

    function reportAttemptLabel(ctx, label) {
        if (ctx && typeof ctx.setAttemptLabel === 'function' && label) {
            ctx.setAttemptLabel(label);
        }
    }

    function escapeH(s) {
        return ExerciseRegistry.escapeHTML(s);
    }

    // Xác định chữ cái đơn (29 chữ cái thường) cần mở Bước 2 Tập tô (CHỈ ở Học phần 1 hoặc Tự do Nguyên âm/Phụ âm đơn/Tự chọn)
    const VN_UNIT1_TRACE_STAGES = new Set(['vn_u1_s1', 'vn_u1_s2', 'vn_u1_s3', 'vn_u1_s4', 'vn_u1_s5']);
    const VN_UNIT1_TRACE_SCOPES = new Set(['vowels_tones', 'single_cons', 'custom']);
    function resolveVnUnit1TraceLetter(ctx, rawCandidate) {
        if (!ctx || ctx.scope !== 'adventure') return null;
        const task = ctx.task || {};
        if (task.assessmentCat) return null;
        const stId = String(task.stageId || '');
        if (stId) {
            if (!VN_UNIT1_TRACE_STAGES.has(stId)) return null;
        } else {
            const sc = String(task.vnScope || ctx.vnFreeScope || '');
            if (!VN_UNIT1_TRACE_SCOPES.has(sc)) return null;
        }
        const cand = String(rawCandidate || '').trim().toLowerCase();
        if (!cand) return null;
        if (typeof isTraceableVnLetter === 'function' && isTraceableVnLetter(cand)) {
            return cand;
        }
        return null;
    }

    function buildVnTraceSolvedPatch(ctx, rawCandidate) {
        const letter = resolveVnUnit1TraceLetter(ctx, rawCandidate);
        if (letter) {
            return { forceSkipTrace: false, traceTarget: letter };
        }
        return { forceSkipTrace: true };
    }

    /* =====================================================================
     * 1. VN_LISTEN_LETTER — 🔊 NGHE ÂM BẮT CHỮ
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'vn_listen_letter',
        subject: 'vn',
        unit: 1,
        stages: [1, 2, 3, 4, 5, 6, 9],
        icon: '🔊',
        shortTag: '🔊 Nghe âm bắt chữ',
        title: 'Nghe âm bắt chữ',
        subtitle: 'Nghe âm đọc chuẩn & chạm đúng thẻ chữ/vần',
        desc: '🔊 Nghe âm bắt chữ: Loa đọc âm vị tiểu học chuẩn (bờ, cờ, ng, vần ôi…), bé chạm đúng thẻ chữ cái hoặc vần tương ứng!',
        tracePolicy: 'vn_letter',
        duelReady: true,
        aiComplexity: 1,
        createInstance(ctx) {
            const seed = (ctx.task && ctx.task.variantSeed) || 1;
            const criteria = resolveCriteria(ctx);
            const payload = (ctx.task && ctx.task.vnPayload) || null;
            const stageId = (ctx.task && (ctx.task.sourceStageId || ctx.task.stageId)) || '';

            // Xây kho ứng viên theo chặng/phạm vi (nguyên âm, phụ âm hoặc vần)
            let pool = [];
            if (payload && payload.kind === 'vowel') {
                pool = VnDataRegistry.getVowels().map(v => ({
                    symbol: v.symbol,
                    readAs: v.readAs || VnSpeech.normalizePhonetic(v.symbol),
                    kind: 'vowel',
                    group: v.group || 'vowel',
                    keyword: v.keyword || null,
                    stageId: v.stageId
                }));
            } else if (stageId === 'vn_u1_s1' || criteria.scopeKey === 'vowels_tones') {
                pool = VnDataRegistry.getVowels().map(v => ({
                    symbol: v.symbol,
                    readAs: v.readAs || VnSpeech.normalizePhonetic(v.symbol),
                    kind: 'vowel',
                    group: v.group || 'vowel',
                    keyword: v.keyword || null,
                    stageId: v.stageId
                }));
            } else {
                const rimes = VnDataRegistry.getRimes(criteria);
                if (isRimeStage(stageId, null, criteria) && rimes.length) {
                    pool = rimes.map(r => ({
                        symbol: r.rime,
                        readAs: `vần ${r.rime}`,
                        kind: 'rime',
                        group: r.groupCoda || 'rime',
                        priority: r.priority || 'primary',
                        keyword: r.keyword || null,
                        stageId: r.stageId
                    }));
                } else {
                    const cons = VnDataRegistry.getConsonants(criteria);
                    pool = cons.map(c => ({
                        symbol: c.symbol,
                        readAs: c.readAs || VnSpeech.normalizePhonetic(c.symbol),
                        kind: 'consonant',
                        group: c.isDigraph ? 'digraph' : 'single',
                        keyword: c.keyword || null,
                        stageId: c.stageId
                    }));
                }
            }

            let target = null;
            if (payload && payload.symbol) {
                const globalPool = (payload.kind === 'vowel')
                    ? VnDataRegistry.getVowels().map(v => ({
                        symbol: v.symbol,
                        readAs: v.readAs || VnSpeech.normalizePhonetic(v.symbol),
                        kind: 'vowel',
                        group: v.group || 'vowel',
                        keyword: v.keyword || null,
                        stageId: v.stageId
                    }))
                    : (payload.kind === 'consonant'
                        ? VnDataRegistry.getConsonants().map(c => ({
                            symbol: c.symbol,
                            readAs: c.readAs || VnSpeech.normalizePhonetic(c.symbol),
                            kind: 'consonant',
                            group: c.isDigraph ? 'digraph' : 'single',
                            keyword: c.keyword || null,
                            stageId: c.stageId
                        }))
                        : pool);
                target = pool.find(p => p.symbol === payload.symbol)
                    || globalPool.find(p => p.symbol === payload.symbol)
                    || {
                        symbol: payload.symbol,
                        readAs: payload.readAs || VnSpeech.normalizePhonetic(payload.symbol),
                        kind: payload.kind || 'vowel',
                        keyword: payload.keyword || null
                    };
            } else {
                target = pickWeightedSeeded(pool, seed);
            }
            if (!target) {
                target = { symbol: 'a', readAs: 'a', kind: 'vowel', keyword: { word: 'ca', artKey: 'cup' } };
            }

            // Chọn 3–5 thẻ gây nhiễu ưu tiên cùng nhóm dễ nhầm (hoặc dùng đúng danh sách payload.choices của Cổng Kiểm Tra!)
            const choiceCount = ctx.compact ? 4 : Math.min(6, Math.max(4, pool.length >= 6 ? 6 : 4));
            const allDistPool = target.kind === 'vowel'
                ? VnDataRegistry.getVowels().map(v => ({ symbol: v.symbol, readAs: v.readAs, kind: 'vowel', group: v.group }))
                : (target.kind === 'rime'
                    ? VnDataRegistry.getRimes().map(r => ({ symbol: r.rime, readAs: `vần ${r.rime}`, kind: 'rime', group: r.groupCoda || 'rime' }))
                    : VnDataRegistry.getConsonants().map(c => ({ symbol: c.symbol, readAs: c.readAs, kind: 'consonant', group: c.isDigraph ? 'digraph' : 'single' })));

            let picked = [];
            if (payload && Array.isArray(payload.choices) && payload.choices.length >= 2) {
                const seen = new Set();
                payload.choices.forEach(sym => {
                    if (seen.has(sym)) return;
                    seen.add(sym);
                    const found = allDistPool.find(x => x.symbol === sym);
                    picked.push(found || {
                        symbol: sym,
                        readAs: VnSpeech.normalizePhonetic(sym),
                        kind: target.kind,
                        group: target.group
                    });
                });
                if (!seen.has(target.symbol)) picked.unshift(target);
            } else {
                const sameGroup = ExerciseRegistry.seededShuffle(
                    allDistPool.filter(x => x.symbol !== target.symbol && x.group === target.group),
                    seed + 7
                );
                const others = ExerciseRegistry.seededShuffle(
                    allDistPool.filter(x => x.symbol !== target.symbol && x.group !== target.group),
                    seed + 19
                );
                picked = [target];
                [...sameGroup, ...others].forEach(item => {
                    if (picked.length < choiceCount && !picked.some(p => p.symbol === item.symbol)) {
                        picked.push(item);
                    }
                });
            }
            const choices = ExerciseRegistry.seededShuffle(picked, seed + 31);
            const hasAmbiguousPair = choices.some(c =>
                (target.symbol === 'i' && c.symbol === 'y') ||
                (target.symbol === 'y' && c.symbol === 'i') ||
                (target.symbol === 'g' && c.symbol === 'gh') ||
                (target.symbol === 'gh' && c.symbol === 'g') ||
                (target.symbol === 'ng' && c.symbol === 'ngh') ||
                (target.symbol === 'ngh' && c.symbol === 'ng')
            );
            const spokenSound = target.kind === 'rime'
                ? target.readAs
                : VnSpeech.normalizePhonetic(target.symbol, { disambiguate: hasAmbiguousPair });
            const keywordHint = target.keyword && target.keyword.word ? ` như trong tiếng "${target.keyword.word}"` : '';

            reportAttemptLabel(ctx, `Chữ "${target.symbol}"`);

            let solved = false;
            const isParallelSilent = Boolean(ctx.compact && ctx.vnAutoSpeakAllowed === false);

            function playTargetSound() {
                SoundFX.playCountChime(4);
                let tokenKey = `${target.kind}_${target.symbol}`;
                if (hasAmbiguousPair) {
                    const disMap = {
                        g: 'onset_g_don',
                        gh: 'onset_gh_kep',
                        ng: 'onset_ng_don',
                        ngh: 'onset_ngh_kep',
                        i: 'vowel_i_ngan',
                        y: 'vowel_y_dai'
                    };
                    if (disMap[target.symbol]) tokenKey = disMap[target.symbol];
                }
                VnSpeech.playToken(
                    tokenKey,
                    `${spokenSound}${keywordHint}`,
                    { manual: true, rate: 0.88 }
                );
            }

            function getCardColor(kind) {
                if (kind === 'vowel') return VnArt.COLORS.vowelEarly;
                if (kind === 'rime') return VnArt.COLORS.rimeNucleus;
                return VnArt.COLORS.onsetEarly;
            }

            function render() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                const isRimeTarget = target.kind === 'rime';
                const promptSpeech = isRimeTarget
                    ? `Bé hãy nghe thật kĩ và chọn ${spokenSound}${keywordHint} nhé!`
                    : `Bé hãy nghe thật kĩ và chọn chữ ${spokenSound}${keywordHint} nhé!`;
                ctx.setQuestionSpeech(promptSpeech);

                if (ctx.singleAnswerMode) {
                    ctx.setFeedback(`🌱 Học mẫu: Đây là chữ "${target.symbol}" (đọc là "${spokenSound}"). Bấm loa để nghe lại nhé!`, 'normal');
                    const artHTML = target.keyword && target.keyword.artKey
                        ? VnArt.renderIllustration(target.keyword.artKey, 'w-16 h-16 sm:w-20 sm:h-20')
                        : '';
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[420px] flex flex-col items-center gap-2.5 px-2">
                            <div class="flex items-center justify-center gap-4 bg-white border-[3px] border-[#34D399] rounded-3xl px-6 py-4 shadow-md">
                                <button type="button" data-vn-play="1"
                                    class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#ECFDF5] border-2 border-[#10B981] flex items-center justify-center text-5xl sm:text-6xl font-bold shadow-sm active:scale-95 transition"
                                    style="color:${getCardColor(target.kind)}">
                                    ${escapeH(target.symbol)}
                                </button>
                                ${artHTML ? `<div class="flex flex-col items-center gap-1">${artHTML}<span class="text-sm font-bold text-[#4A2538]">${escapeH(target.keyword.word)}</span></div>` : ''}
                            </div>
                            <button type="button" data-vn-play="1"
                                class="px-4 py-1.5 rounded-full bg-[#EFF6FF] border-2 border-[#60A5FA] text-[#1D4ED8] font-bold text-xs sm:text-sm flex items-center gap-1.5 active:scale-95 transition">
                                <span>🔊</span><span>Nghe phát âm "${escapeH(spokenSound)}"</span>
                            </button>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-vn-play]').forEach(el => {
                        el.addEventListener('click', playTargetSound);
                    });
                    ctx.setActionBar(`
                        <div class="flex justify-center">
                            <button type="button" data-act="vnNext" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                                🌱 Đã nhớ chữ "${escapeH(target.symbol)}" — Tiếp!
                            </button>
                        </div>
                    `, (bar) => {
                        const btn = bar.querySelector('[data-act="vnNext"]');
                        if (btn) btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            solved = true;
                            ctx.onSolved({
                                ...buildVnTraceSolvedPatch(ctx, target.symbol),
                                speech: `Giỏi quá! Chữ ${spokenSound}!`,
                                banner: `🌟 Tuyệt vời! Bé đã làm quen với chữ "${target.symbol}"!`
                            });
                        });
                    });
                    return;
                }

                ctx.setFeedback(
                    isParallelSilent
                        ? `🔊 Chạm loa hoặc nhìn hình gợi ý để bắt đúng chữ nhé!`
                        : `🔊 Nghe âm đọc rồi chạm đúng thẻ chữ tương ứng nhé!`,
                    'normal'
                );

                const showVisualHint = isParallelSilent && target.keyword && target.keyword.artKey;
                const gridCols = choices.length <= 4
                    ? 'grid-cols-2 sm:grid-cols-4'
                    : (choices.length === 5 ? 'grid-cols-3 sm:grid-cols-5' : 'grid-cols-3');

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                        <div class="flex items-center justify-center gap-2.5 flex-wrap">
                            <button type="button" data-vn-play="1"
                                class="px-3.5 py-2 rounded-2xl bg-gradient-to-b from-[#EFF6FF] to-[#DBEAFE] border-2 border-[#3B82F6] text-[#1D4ED8] font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-sm active:scale-95 transition">
                                <span class="text-base sm:text-lg">🔊</span>
                                <span>${ctx.compact ? 'Nghe âm' : 'Bấm nghe lại âm đọc'}</span>
                            </button>
                            ${showVisualHint ? `
                                <div class="flex items-center gap-1.5 bg-[#FFFBEB] border-2 border-[#FBBF24] rounded-2xl px-2.5 py-1">
                                    ${VnArt.renderIllustration(target.keyword.artKey, 'w-9 h-9', { emojiClass: 'text-2xl' })}
                                    <span class="text-[11px] font-bold text-[#92400E]">${escapeH(target.keyword.word)}</span>
                                </div>
                            ` : ''}
                        </div>
                        <div class="w-full grid ${gridCols} gap-2">
                            ${choices.map((ch, idx) => {
                                const isRight = ch.symbol === target.symbol;
                                const isHi = solved && isRight;
                                return `
                                    <button type="button" data-vn-ch="${idx}"
                                        class="${ctx.compact ? 'h-14 text-3xl' : 'h-16 sm:h-20 text-4xl sm:text-5xl'} rounded-2xl border-[3px] font-bold flex items-center justify-center shadow-sm transition active:scale-95 ${
                                            isHi
                                                ? 'bg-[#DCFCE7] border-[#22C55E] scale-105'
                                                : 'bg-white border-[#FFC2D4] hover:border-[#FF5C8A]'
                                        }"
                                        style="color:${getCardColor(ch.kind)}">
                                        ${escapeH(ch.symbol)}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;

                ctx.stageEl.querySelectorAll('[data-vn-play]').forEach(btn => {
                    btn.addEventListener('click', playTargetSound);
                });
                ctx.stageEl.querySelectorAll('[data-vn-ch]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const pickedItem = choices[Number(btn.dataset.vnCh)];
                        if (!pickedItem) return;
                        if (pickedItem.symbol === target.symbol) {
                            solved = true;
                            render();
                            ctx.onSolved({
                                ...buildVnTraceSolvedPatch(ctx, target.symbol),
                                speech: isRimeTarget ? `Chính xác! Đây là ${spokenSound}!` : `Chính xác! Đây là chữ ${spokenSound}!`,
                                banner: isRimeTarget
                                    ? `🔊🌟 Đúng rồi! Vần "${target.symbol}"!`
                                    : `🔊🌟 Đúng rồi! Chữ "${target.symbol}" (${spokenSound})!`
                            });
                        } else {
                            const wrongRead = pickedItem.kind === 'rime'
                                ? `vần ${pickedItem.symbol}`
                                : VnSpeech.normalizePhonetic(pickedItem.symbol);
                            ctx.onMistake({
                                banner: isRimeTarget
                                    ? `🧐 Đó là vần "${pickedItem.symbol}"! Bé bấm 🔊 nghe lại rồi chọn ${spokenSound} nhé!`
                                    : `🧐 Đó là chữ "${pickedItem.symbol}" (${wrongRead})! Bé bấm 🔊 nghe lại rồi chọn chữ "${spokenSound}" nhé!`,
                                speech: isRimeTarget
                                    ? `Đó là ${wrongRead}, bé tìm ${spokenSound} nhé!`
                                    : `Đó là chữ ${wrongRead}, bé tìm chữ ${spokenSound} nhé!`,
                                wrongPickLabel: `chọn "${pickedItem.symbol}"`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }

            return {
                render,
                revealSolvedState() { solved = true; render(); },
                destroy() { if (ctx.scope === 'adventure') VnSpeech.stop(); }
            };
        }
    });

    /* =====================================================================
     * 2. VN_TONE_MATCH — 🎭 ĐỘI MŨ DẤU THANH (KHUÔN MẶT TR.4 & 6 MŨ MÀU)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'vn_tone_match',
        subject: 'vn',
        unit: 1,
        stages: [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15],
        icon: '🎭',
        shortTag: '🎭 Đội mũ Dấu thanh',
        title: 'Đội mũ Dấu thanh',
        subtitle: 'Mẹo khuôn mặt 5 dấu (tr.4) & đội mũ 6 thanh',
        desc: '🎭 Đội mũ Dấu thanh: Nhìn khuôn mặt mẹo nhớ dấu (tr.4) hoặc nghe tiếng có dấu để đội đúng chiếc mũ dấu thanh lên chữ!',
        tracePolicy: 'vn_letter',
        duelReady: true,
        aiComplexity: 1.5,
        createInstance(ctx) {
            const seed = (ctx.task && ctx.task.variantSeed) || 1;
            const criteria = resolveCriteria(ctx);
            const payload = (ctx.task && ctx.task.vnPayload) || null;
            const stageId = (ctx.task && (ctx.task.sourceStageId || ctx.task.stageId)) || '';

            const isStage1 = stageId === 'vn_u1_s1' || criteria.scopeKey === 'vowels_tones';
            const forceVowelTone = Boolean(payload && payload.variant === 'vowel_tone');
            const useFaceHint = Boolean(
                (payload && payload.variant === 'face_hint') ||
                (!forceVowelTone && !(payload && payload.text) && isStage1 && (seed % 2 === 0))
            );

            let targetTone = 'sac';
            let baseText = 'a';
            let fullText = 'á';
            let artKey = null;
            let allowedTones = [...VnSpeech.TONE_ORDER];
            let spellSpec = null;

            if (useFaceHint) {
                const fiveTones = ['sac', 'huyen', 'hoi', 'nga', 'nang'];
                targetTone = (payload && payload.tone) || pickSeeded(fiveTones, seed);
                baseText = '';
                fullText = VnSpeech.TONE_META[targetTone].label;
                allowedTones = fiveTones;
            } else if (payload && payload.text) {
                const parsed = VnSpeech.parseSyllable(payload.text);
                targetTone = payload.tone || (parsed ? parsed.tone : 'sac');
                baseText = payload.base || (parsed ? parsed.base : 'ca');
                fullText = payload.text;
                artKey = payload.artKey || null;
                allowedTones = Array.isArray(payload.allowedTones) ? payload.allowedTones : [...VnSpeech.TONE_ORDER];
                spellSpec = payload;
            } else if (isStage1) {
                const vowels = VnDataRegistry.getTonedVowels();
                const v = pickSeeded(vowels, seed) || { symbol: 'a' };
                const nonNgang = ['sac', 'huyen', 'hoi', 'nga', 'nang'];
                targetTone = pickSeeded(nonNgang, seed + 3);
                baseText = v.symbol;
                fullText = VnSpeech.applyToneToVowel(v.symbol, targetTone);
                spellSpec = { text: fullText, onset: '', rime: v.symbol, base: v.symbol, tone: targetTone };
            } else {
                const allSyls = VnDataRegistry.getSyllables(criteria);
                const preferArt = ctx.compact ? allSyls.filter(s => s.artKey && s.tone !== 'ngang') : allSyls.filter(s => s.tone !== 'ngang');
                const pool = preferArt.length ? preferArt : (allSyls.length ? allSyls : [{ text: 'cá', onset: 'c', rime: 'a', base: 'ca', tone: 'sac', artKey: 'fish' }]);
                const chosen = pickWeightedSeeded(pool, seed);
                targetTone = chosen.tone || 'sac';
                baseText = chosen.base || VnSpeech.stripTone(chosen.text);
                fullText = chosen.text;
                artKey = chosen.artKey || null;
                allowedTones = Array.isArray(chosen.allowedTones) ? chosen.allowedTones : [...VnSpeech.TONE_ORDER];
                spellSpec = chosen;
            }

            const toneMeta = VnSpeech.TONE_META[targetTone] || VnSpeech.TONE_META.sac;
            const restrictedToneLabel = !useFaceHint && allowedTones.length === 1
                ? `🔒 Vần đặc biệt (tr.36): chỉ có ${VnSpeech.TONE_META[allowedTones[0]].label}!`
                : (!useFaceHint && allowedTones.length === 2
                    ? '🔒 Vần tắc: chỉ Sắc / Nặng'
                    : (!useFaceHint && allowedTones.length < 6
                        ? `🔒 Sách bỏ trống: ${VnSpeech.TONE_ORDER.filter(t => !allowedTones.includes(t)).map(t => VnSpeech.TONE_META[t].shortLabel).join(', ')}`
                        : ''));
            const shownTones = useFaceHint ? ['sac', 'huyen', 'hoi', 'nga', 'nang'] : VnSpeech.TONE_ORDER;
            reportAttemptLabel(ctx, useFaceHint ? toneMeta.label : `Đội dấu "${fullText}"`);

            let solved = false;

            function playAudioCue() {
                SoundFX.playCountChime(4);
                if (useFaceHint) {
                    VnSpeech.speakText(`${toneMeta.label}! ${toneMeta.facePart}: ${toneMeta.rhyme}!`, { manual: true });
                } else {
                    VnSpeech.spellSyllable(spellSpec || fullText, { manual: true });
                }
            }

            function render() {
                ctx.hideKeypad();
                ctx.setActionBar('');

                if (useFaceHint) {
                    ctx.setQuestionSpeech(`Nhìn bộ phận đang phát sáng trên khuôn mặt nhé! ${toneMeta.facePart} tượng trưng cho dấu thanh nào?`);
                } else {
                    ctx.setQuestionSpeech(`Bé hãy đội đúng mũ dấu thanh lên chữ "${baseText}" để tạo thành tiếng "${fullText}" nhé!`);
                }

                if (ctx.singleAnswerMode) {
                    ctx.setFeedback(
                        useFaceHint
                            ? `🌱 Mẹo khuôn mặt (tr.4): ${toneMeta.facePart} là ${toneMeta.label} ("${toneMeta.rhyme}")!`
                            : `🌱 Học mẫu: Chữ "${baseText}" đội ${toneMeta.label} thành "${fullText}"!`,
                        'normal'
                    );
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="flex items-center justify-center gap-3 bg-white border-[3px] rounded-3xl px-5 py-3 shadow-md" style="border-color:${toneMeta.borderColor}">
                                ${useFaceHint
                                    ? VnArt.renderToneFaceSVG(targetTone, { sizeClass: 'w-28 h-28 sm:w-32 sm:h-32' })
                                    : `${artKey ? VnArt.renderIllustration(artKey, 'w-16 h-16') : ''}
                                       <div class="flex flex-col items-center">
                                           <span class="text-4xl sm:text-5xl font-bold" style="color:${toneMeta.color}">${escapeH(fullText)}</span>
                                           <span class="text-xs font-bold text-[#64748B]">${escapeH(baseText)} + ${escapeH(toneMeta.label)}</span>
                                       </div>`
                                }
                                <div class="flex flex-col items-center px-3 py-2 rounded-2xl border-2" style="background:${toneMeta.bgSoft};border-color:${toneMeta.borderColor}">
                                    ${VnArt.renderToneMarkSVG(targetTone, 32)}
                                    <span class="text-xs font-bold mt-0.5" style="color:${toneMeta.color}">${escapeH(toneMeta.label)}</span>
                                    <span class="text-[10px] font-semibold text-[#64748B]">${escapeH(toneMeta.rhyme)}</span>
                                </div>
                            </div>
                            <button type="button" data-vn-tone-play="1"
                                class="px-4 py-1.5 rounded-full bg-[#EFF6FF] border-2 border-[#60A5FA] text-[#1D4ED8] font-bold text-xs sm:text-sm active:scale-95 transition">
                                🔊 Nghe đánh vần mẫu
                            </button>
                        </div>
                    `;
                    const playBtn = ctx.stageEl.querySelector('[data-vn-tone-play]');
                    if (playBtn) playBtn.addEventListener('click', playAudioCue);
                    ctx.setActionBar(`
                        <div class="flex justify-center">
                            <button type="button" data-act="toneOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                                🌱 Đã nhớ ${escapeH(toneMeta.label)} — Tiếp!
                            </button>
                        </div>
                    `, (bar) => {
                        const btn = bar.querySelector('[data-act="toneOk"]');
                        if (btn) btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            solved = true;
                            const toneTraceCand = useFaceHint ? null : (baseText.length === 1 ? baseText : (spellSpec && spellSpec.onset));
                            ctx.onSolved({ ...buildVnTraceSolvedPatch(ctx, toneTraceCand), speech: `Tuyệt vời! ${toneMeta.label}!`, banner: `🎭🌟 Giỏi quá! Đã học xong ${toneMeta.label}!` });
                        });
                    });
                    return;
                }

                ctx.setFeedback(
                    useFaceHint
                        ? `🎭 Mẹo khuôn mặt (tr.4): Bộ phận đang phát sáng là dấu thanh nào? (${toneMeta.facePart})`
                        : `🎭 Đội chiếc mũ dấu thanh đúng lên chữ "${baseText}" để tạo thành tiếng "${ctx.compact ? 'cần tìm' : fullText}" nhé!`,
                    'normal'
                );

                const showWordHintText = !ctx.vnSilentReadMode && !useFaceHint;

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[460px] flex flex-col items-center gap-2 px-1">
                        <div class="flex items-center justify-center gap-3 flex-wrap">
                            ${useFaceHint
                                ? `<div class="bg-[#FFFBEB] border-2 border-[#FBBF24] rounded-2xl p-1.5 shadow-sm">
                                       ${VnArt.renderToneFaceSVG(targetTone, { sizeClass: ctx.compact ? 'w-20 h-20' : 'w-28 h-28 sm:w-32 sm:h-32' })}
                                   </div>
                                   <div class="flex flex-col items-start gap-1">
                                       <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]">
                                           ✨ ${escapeH(toneMeta.facePart)}
                                       </span>
                                       <button type="button" data-vn-tone-play="1" class="px-3 py-1 rounded-xl bg-[#EFF6FF] border-2 border-[#60A5FA] text-[#1D4ED8] font-bold text-xs active:scale-95 transition">
                                           🔊 Nghe gợi ý
                                       </button>
                                   </div>`
                                : `${artKey ? `<div class="bg-white border-2 border-[#FFC2D4] rounded-2xl p-1.5 shadow-sm">${VnArt.renderIllustration(artKey, ctx.compact ? 'w-12 h-12' : 'w-16 h-16', { emojiClass: ctx.compact ? 'text-3xl' : 'text-4xl' })}</div>` : ''}
                                   <div class="flex flex-col items-center bg-white border-[3px] rounded-2xl px-4 py-1.5 shadow-sm" style="border-color:${solved ? '#22C55E' : '#F472B6'}">
                                       <span class="${ctx.compact ? 'text-3xl' : 'text-4xl sm:text-5xl'} font-bold leading-tight" style="color:${solved ? toneMeta.color : '#1E293B'}">
                                           ${escapeH(solved ? fullText : baseText)}
                                       </span>
                                       ${restrictedToneLabel ? `<span class="text-[9px] font-bold text-[#B45309] bg-[#FEF3C7] px-1.5 rounded-full text-center">${escapeH(restrictedToneLabel)}</span>` : ''}
                                   </div>
                                   <button type="button" data-vn-tone-play="1" class="px-3 py-2 rounded-2xl bg-[#EFF6FF] border-2 border-[#3B82F6] text-[#1D4ED8] font-bold text-xs active:scale-95 transition">
                                       🔊 ${showWordHintText ? 'Nghe tiếng' : 'Đánh vần'}
                                   </button>`
                            }
                        </div>

                        <div class="w-full grid ${shownTones.length === 5 ? 'grid-cols-5' : 'grid-cols-3 sm:grid-cols-6'} gap-1.5">
                            ${shownTones.map(tKey => {
                                const tm = VnSpeech.TONE_META[tKey];
                                const locked = !allowedTones.includes(tKey);
                                const isRight = tKey === targetTone;
                                const isHi = solved && isRight;
                                return `
                                    <button type="button" data-vn-tone="${tKey}" ${locked ? 'disabled' : ''}
                                        class="py-1.5 px-1 rounded-2xl border-2 flex flex-col items-center justify-center gap-0.5 transition active:scale-95 ${
                                            locked
                                                ? 'opacity-35 bg-[#F1F5F9] border-[#CBD5E1] cursor-not-allowed'
                                                : (isHi ? 'scale-105 shadow-md ring-2 ring-[#22C55E]' : 'shadow-sm hover:brightness-95')
                                        }"
                                        style="${locked ? '' : `background:${tm.bgSoft};border-color:${isHi ? '#22C55E' : tm.borderColor};color:${tm.color}`}">
                                        ${locked ? '<span class="text-sm">🔒</span>' : VnArt.renderToneMarkSVG(tKey, ctx.compact ? 22 : 28)}
                                        <span class="text-[10px] sm:text-xs font-bold leading-tight">${escapeH(tm.shortLabel)}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;

                const playBtn = ctx.stageEl.querySelector('[data-vn-tone-play]');
                if (playBtn) playBtn.addEventListener('click', playAudioCue);

                ctx.stageEl.querySelectorAll('[data-vn-tone]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract() || btn.disabled) return;
                        const pickedKey = btn.dataset.vnTone;
                        if (pickedKey === targetTone) {
                            solved = true;
                            render();
                            if (!useFaceHint) {
                                VnSpeech.spellSyllable(spellSpec || fullText, { manual: false });
                            }
                            const toneTraceCand = useFaceHint ? null : (baseText.length === 1 ? baseText : (spellSpec && spellSpec.onset));
                            ctx.onSolved({
                                ...buildVnTraceSolvedPatch(ctx, toneTraceCand),
                                speech: useFaceHint
                                    ? `Chính xác! ${toneMeta.label}: ${toneMeta.rhyme}!`
                                    : `Tuyệt vời! ${baseText} thêm ${toneMeta.label} thành ${fullText}!`,
                                banner: useFaceHint
                                    ? `🎭🌟 Đúng rồi! ${toneMeta.label} — "${toneMeta.rhyme}"!`
                                    : `🎭🌟 Chuẩn luôn! "${baseText}" + ${toneMeta.label} = "${fullText}"!`
                            });
                        } else {
                            const wrongMeta = VnSpeech.TONE_META[pickedKey];
                            ctx.onMistake({
                                banner: `🎭 Đó là ${wrongMeta.label} (${wrongMeta.rhyme})! Gợi ý: ${toneMeta.tip}`,
                                speech: `Chưa đúng rồi! Đó là ${wrongMeta.label}. ${toneMeta.tip}`,
                                wrongPickLabel: wrongMeta.label,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }

            return {
                render,
                revealSolvedState() { solved = true; render(); },
                destroy() { if (ctx.scope === 'adventure') VnSpeech.stop(); }
            };
        }
    });

    /* =====================================================================
     * 3. VN_BLEND_SYLLABLE — 🧩 GHÉP LEGO ĐÁNH VẦN
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'vn_blend_syllable',
        subject: 'vn',
        unit: 1,
        stages: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        icon: '🧩',
        shortTag: '🧩 Ghép Lego Đánh vần',
        title: 'Ghép Lego Đánh vần',
        subtitle: 'Lắp Phụ âm + Nguyên âm/Vần (+ Dấu) thành tiếng',
        desc: '🧩 Ghép Lego Đánh vần: Mô phỏng sơ đồ mũi tên trong sách — bé chọn mảnh ghép còn thiếu để lắp thành tiếng hoàn chỉnh và nghe đánh vần sáng chữ!',
        tracePolicy: 'vn_letter',
        duelReady: 'compact',
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = (ctx.task && ctx.task.variantSeed) || 1;
            const criteria = resolveCriteria(ctx);
            const payload = (ctx.task && ctx.task.vnPayload) || null;
            const stageId = (ctx.task && (ctx.task.sourceStageId || ctx.task.stageId)) || '';

            let syl = null;
            if (payload && payload.text) {
                const parsed = VnSpeech.parseSyllable(payload.text);
                syl = {
                    text: payload.text,
                    onset: payload.onset || (parsed ? parsed.onset : 'b'),
                    rime: payload.rime || (parsed ? parsed.rime : 'o'),
                    base: payload.base || (parsed ? parsed.base : 'bo'),
                    tone: payload.tone || (parsed ? parsed.tone : 'huyen'),
                    artKey: payload.artKey || null,
                    isRimeMode: Boolean(payload.isRimeMode || isRimeStage(stageId, payload, criteria))
                };
            } else {
                const allSyls = VnDataRegistry.getSyllables(criteria);
                const withArt = allSyls.filter(s => s.artKey && s.onset && s.rime);
                const pool = withArt.length ? withArt : allSyls.filter(s => s.onset && s.rime);
                syl = pickWeightedSeeded(pool, seed) || { text: 'bò', onset: 'b', rime: 'o', base: 'bo', tone: 'huyen', artKey: 'cow', isRimeMode: false };
            }

            const rimeMode = isRimeStage(stageId, syl, criteria);
            const onsetColor = rimeMode ? VnArt.COLORS.onsetRime : VnArt.COLORS.onsetEarly;
            const rimeColor = rimeMode ? VnArt.COLORS.rimeNucleus : VnArt.COLORS.vowelEarly;
            const hasTone = syl.tone && syl.tone !== 'ngang';
            const toneMeta = VnSpeech.TONE_META[syl.tone || 'ngang'];

            // Chọn mảnh khuyết: compact/Duel luôn 1 mảnh khuyết (âm đầu hoặc vần); Adventure có thể hỏi âm đầu hoặc vần
            const missingSlot = (seed % 2 === 0) ? 'onset' : 'rime';
            const homophoneAvoid = {
                c: ['k'], k: ['c'],
                g: ['gh'], gh: ['g'],
                ng: ['ngh'], ngh: ['ng'],
                d: ['gi'], gi: ['d'],
                i: ['y'], y: ['i']
            };
            const skipSet = new Set(homophoneAvoid[missingSlot === 'onset' ? syl.onset : syl.rime] || []);
            let optionPool = [];
            if (missingSlot === 'onset') {
                const allCons = VnDataRegistry.getConsonants();
                const targetCons = allCons.find(c => c.symbol === syl.onset);
                const wantDigraph = Boolean(targetCons && targetCons.isDigraph);
                const sameKind = allCons
                    .filter(c => c.symbol !== syl.onset && !skipSet.has(c.symbol) && Boolean(c.isDigraph) === wantDigraph)
                    .map(c => c.symbol);
                const diffKind = allCons
                    .filter(c => c.symbol !== syl.onset && !skipSet.has(c.symbol) && Boolean(c.isDigraph) !== wantDigraph)
                    .map(c => c.symbol);
                const ordered = [
                    ...ExerciseRegistry.seededShuffle(sameKind, seed + 11),
                    ...ExerciseRegistry.seededShuffle(diffKind, seed + 17)
                ];
                const distractors = ordered.slice(0, ctx.compact ? 2 : 3);
                optionPool = ExerciseRegistry.seededShuffle([syl.onset, ...distractors], seed + 23);
            } else {
                const allRimes = rimeMode ? VnDataRegistry.getRimes() : [];
                if (rimeMode && allRimes.length) {
                    const targetRimeObj = allRimes.find(r => r.rime === syl.rime);
                    const targetCoda = targetRimeObj ? targetRimeObj.groupCoda : null;
                    const sameCoda = allRimes
                        .filter(r => r.rime !== syl.rime && !skipSet.has(r.rime) && targetCoda && r.groupCoda === targetCoda)
                        .map(r => r.rime);
                    const otherRimes = allRimes
                        .filter(r => r.rime !== syl.rime && !skipSet.has(r.rime) && (!targetCoda || r.groupCoda !== targetCoda))
                        .map(r => r.rime);
                    const orderedR = [
                        ...ExerciseRegistry.seededShuffle(sameCoda, seed + 13),
                        ...ExerciseRegistry.seededShuffle(otherRimes, seed + 19)
                    ];
                    const distractors = orderedR.slice(0, ctx.compact ? 2 : 3);
                    optionPool = ExerciseRegistry.seededShuffle([syl.rime, ...distractors], seed + 29);
                } else {
                    const rimeCandidates = ['a', 'e', 'ê', 'i', 'o', 'ô', 'ơ', 'u', 'ư', 'y'];
                    const distractors = ExerciseRegistry.seededShuffle(
                        rimeCandidates.filter(r => r !== syl.rime && !skipSet.has(r)),
                        seed + 13
                    ).slice(0, ctx.compact ? 2 : 3);
                    optionPool = ExerciseRegistry.seededShuffle([syl.rime, ...distractors], seed + 29);
                }
            }

            reportAttemptLabel(ctx, `Ghép tiếng "${syl.text}"`);
            let solved = false;
            let activeSpellStep = -1;

            function runSpellDemo() {
                VnSpeech.spellSyllable(syl, {
                    manual: true,
                    onStep(idx) {
                        activeSpellStep = idx;
                        highlightPieces();
                    },
                    onDone() {
                        activeSpellStep = -1;
                        highlightPieces();
                    }
                });
            }

            function highlightPieces() {
                const map = ['onset', 'rime', 'base', 'tone', 'word'];
                const activePart = activeSpellStep >= 0 ? map[activeSpellStep] : null;
                ctx.stageEl.querySelectorAll('[data-lego-part]').forEach(el => {
                    const hit = activePart && el.dataset.legoPart === activePart;
                    el.classList.toggle('ring-4', Boolean(hit));
                    el.classList.toggle('ring-[#FACC15]', Boolean(hit));
                    el.classList.toggle('scale-105', Boolean(hit));
                });
            }

            function render() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                const needStr = missingSlot === 'onset' ? 'phụ âm đầu' : (rimeMode ? 'phần vần' : 'nguyên âm');
                ctx.setQuestionSpeech(`Bé hãy chọn mảnh ghép ${needStr} còn thiếu để tạo thành tiếng "${syl.text}" nhé!`);

                const showOnset = solved || ctx.singleAnswerMode || missingSlot !== 'onset';
                const showRime = solved || ctx.singleAnswerMode || missingSlot !== 'rime';

                const diagramHTML = `
                    <div class="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
                        <button type="button" data-lego-part="onset" data-speak-part="${escapeH(syl.onset)}"
                            class="${ctx.compact ? 'min-w-[44px] h-12 text-2xl' : 'min-w-[54px] h-14 text-3xl'} px-2.5 rounded-2xl border-[3px] font-bold flex items-center justify-center transition ${
                                showOnset ? 'bg-white shadow-sm' : 'bg-[#FEF9C3] border-dashed border-[#F59E0B] text-[#B45309] animate-pulse'
                            }"
                            style="${showOnset ? `border-color:${onsetColor};color:${onsetColor}` : ''}">
                            ${showOnset ? escapeH(syl.onset) : '?'}
                        </button>
                        <span class="text-lg font-bold text-[#94A3B8]">+</span>
                        <button type="button" data-lego-part="rime" data-speak-part="${escapeH(syl.rime)}"
                            class="${ctx.compact ? 'min-w-[44px] h-12 text-2xl' : 'min-w-[54px] h-14 text-3xl'} px-2.5 rounded-2xl border-[3px] font-bold flex items-center justify-center transition ${
                                showRime ? 'bg-white shadow-sm' : 'bg-[#FEF9C3] border-dashed border-[#F59E0B] text-[#B45309] animate-pulse'
                            }"
                            style="${showRime ? `border-color:${rimeColor};color:${rimeColor}` : ''}">
                            ${showRime ? escapeH(syl.rime) : '?'}
                        </button>
                        ${hasTone ? `
                            <span class="text-lg font-bold text-[#94A3B8]">+</span>
                            <button type="button" data-lego-part="tone" data-speak-part="${escapeH(toneMeta.readAs)}"
                                class="${ctx.compact ? 'h-12 px-2' : 'h-14 px-2.5'} rounded-2xl border-[3px] font-bold flex flex-col items-center justify-center transition"
                                style="background:${toneMeta.bgSoft};border-color:${toneMeta.borderColor};color:${toneMeta.color}">
                                ${VnArt.renderToneMarkSVG(syl.tone, ctx.compact ? 18 : 22)}
                                <span class="text-[9px] leading-none">${escapeH(toneMeta.shortLabel)}</span>
                            </button>
                        ` : ''}
                        <span class="text-lg font-bold text-[#10B981]">➔</span>
                        <div data-lego-part="word"
                            class="${ctx.compact ? 'min-w-[54px] h-12 text-2xl' : 'min-w-[68px] h-14 text-3xl'} px-3 rounded-2xl border-[3px] font-bold flex items-center justify-center transition ${
                                (solved || ctx.singleAnswerMode)
                                    ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] shadow-md'
                                    : 'bg-[#FFF0F5] border-[#F472B6] text-[#9D174D]'
                            }">
                            ${(solved || ctx.singleAnswerMode) ? escapeH(syl.text) : '?'}
                        </div>
                    </div>
                `;

                if (ctx.singleAnswerMode) {
                    ctx.setFeedback(`🌱 Đánh vần mẫu: Chạm từng mảnh ghép hoặc nút loa để nghe ghép tiếng "${syl.text}"!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[460px] flex flex-col items-center gap-2.5 px-1">
                            ${syl.artKey ? VnArt.renderIllustration(syl.artKey, 'w-16 h-16') : ''}
                            ${diagramHTML}
                            <button type="button" data-vn-spell="1"
                                class="px-4 py-1.5 rounded-full bg-[#EFF6FF] border-2 border-[#60A5FA] text-[#1D4ED8] font-bold text-xs sm:text-sm active:scale-95 transition">
                                🔊 Đánh vần sáng chữ "${escapeH(syl.text)}"
                            </button>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-speak-part]').forEach(el => {
                        el.addEventListener('click', () => {
                            const tok = el.dataset.speakPart;
                            VnSpeech.playToken(`part_${tok}`, VnSpeech.normalizePhonetic(tok), { manual: true });
                        });
                    });
                    const spBtn = ctx.stageEl.querySelector('[data-vn-spell]');
                    if (spBtn) spBtn.addEventListener('click', runSpellDemo);
                    ctx.setActionBar(`
                        <div class="flex justify-center">
                            <button type="button" data-act="blendOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                                🌱 Đã hiểu cách ghép "${escapeH(syl.text)}" — Tiếp!
                            </button>
                        </div>
                    `, (bar) => {
                        const btn = bar.querySelector('[data-act="blendOk"]');
                        if (btn) btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            solved = true;
                            ctx.onSolved({ ...buildVnTraceSolvedPatch(ctx, syl.onset), speech: `Giỏi quá! ${syl.text}!`, banner: `🧩🌟 Tuyệt vời! Bé đã học ghép tiếng "${syl.text}"!` });
                        });
                    });
                    return;
                }

                ctx.setFeedback(`🧩 Chọn mảnh ${needStr} còn thiếu để ghép thành tiếng đúng nhé!`, 'normal');
                const optColor = missingSlot === 'onset' ? onsetColor : rimeColor;

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[460px] flex flex-col items-center gap-2 px-1">
                        <div class="flex items-center justify-center gap-2.5">
                            ${syl.artKey ? `<div class="bg-white border-2 border-[#FFC2D4] rounded-2xl p-1 shadow-sm">${VnArt.renderIllustration(syl.artKey, ctx.compact ? 'w-11 h-11' : 'w-14 h-14', { emojiClass: ctx.compact ? 'text-2xl' : 'text-4xl' })}</div>` : ''}
                            <button type="button" data-vn-spell="1"
                                class="px-3 py-1.5 rounded-2xl bg-[#EFF6FF] border-2 border-[#3B82F6] text-[#1D4ED8] font-bold text-xs active:scale-95 transition">
                                🔊 Nghe tiếng cần ghép
                            </button>
                        </div>
                        ${diagramHTML}
                        <div class="w-full grid ${optionPool.length === 3 ? 'grid-cols-3' : 'grid-cols-4'} gap-2 mt-0.5">
                            ${optionPool.map((val, idx) => {
                                const expected = missingSlot === 'onset' ? syl.onset : syl.rime;
                                const isHi = solved && val === expected;
                                return `
                                    <button type="button" data-vn-piece="${idx}"
                                        class="${ctx.compact ? 'h-12 text-2xl' : 'h-14 text-3xl'} rounded-2xl border-[3px] font-bold flex items-center justify-center shadow-sm transition active:scale-95 ${
                                            isHi ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#CBD5E1] hover:border-[#3B82F6]'
                                        }"
                                        style="color:${optColor}">
                                        ${escapeH(val)}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;

                const spBtn = ctx.stageEl.querySelector('[data-vn-spell]');
                if (spBtn) spBtn.addEventListener('click', () => VnSpeech.speakText(syl.text, { manual: true }));

                ctx.stageEl.querySelectorAll('[data-vn-piece]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const picked = optionPool[Number(btn.dataset.vnPiece)];
                        const expected = missingSlot === 'onset' ? syl.onset : syl.rime;
                        if (picked === expected) {
                            solved = true;
                            render();
                            if (ctx.scope === 'adventure') runSpellDemo();
                            ctx.onSolved({
                                ...buildVnTraceSolvedPatch(ctx, syl.onset),
                                speech: `Đúng rồi! Ghép thành tiếng ${syl.text}!`,
                                banner: `🧩🌟 Xuất sắc! ${syl.onset} + ${syl.rime}${hasTone ? ' + ' + toneMeta.shortLabel : ''} = "${syl.text}"!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `🧩 Mảnh "${picked}" chưa khớp để tạo tiếng "${syl.text}"! Bé thử mảnh khác nhé!`,
                                speech: `Chưa khớp rồi! Bé nghe lại tiếng ${syl.text} rồi chọn lại nhé!`,
                                wrongPickLabel: `ghép "${picked}"`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }

            return {
                render,
                revealSolvedState() { solved = true; render(); },
                destroy() { if (ctx.scope === 'adventure') VnSpeech.stop(); }
            };
        }
    });

    /* =====================================================================
     * 4. VN_WORD_TO_PIC — 📖 TỰ ĐỌC – CHỌN TRANH (SILENT READING!)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'vn_word_to_pic',
        subject: 'vn',
        unit: 1,
        stages: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        icon: '📖',
        shortTag: '📖 Tự đọc – Chọn tranh',
        title: 'Tự đọc – Chọn tranh',
        subtitle: 'Bé tự đánh vần chữ (không đọc sẵn) rồi chọn tranh',
        desc: '📖 Tự đọc – Chọn tranh: Kiểm tra khả năng tự đánh vần thực sự — hiện to chữ/từ ghép (không tự đọc sẵn đáp án), bé tự đọc rồi chọn đúng bức tranh!',
        tracePolicy: 'vn_letter',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = (ctx.task && ctx.task.variantSeed) || 1;
            const criteria = resolveCriteria(ctx);
            const payload = (ctx.task && ctx.task.vnPayload) || null;
            const stageId = (ctx.task && (ctx.task.sourceStageId || ctx.task.stageId)) || '';

            const allWords = VnDataRegistry.getWords(criteria);
            const globalWords = VnDataRegistry.getWords();
            let target = null;
            if (payload && payload.word) {
                target = globalWords.find(w => w.word === payload.word) || payload;
            } else {
                target = pickSeeded(allWords, seed) || globalWords[0];
            }
            if (!target) {
                target = { word: 'cá cờ', artKey: 'fish', stageId: 'vn_u1_s2' };
            }

            const picCount = ctx.compact ? 3 : 4;
            const localOtherPics = ExerciseRegistry.seededShuffle(
                allWords.filter(w => w.word !== target.word && w.artKey && w.artKey !== target.artKey),
                seed + 13
            );
            const globalOtherPics = ExerciseRegistry.seededShuffle(
                globalWords.filter(w => w.word !== target.word && w.artKey && w.artKey !== target.artKey),
                seed + 17
            );
            const picked = [target];
            [...localOtherPics, ...globalOtherPics].forEach(w => {
                if (picked.length < picCount && !picked.some(p => p.artKey === w.artKey)) {
                    picked.push(w);
                }
            });
            const options = ExerciseRegistry.seededShuffle(picked, seed + 41);
            const rimeMode = isRimeStage(stageId, target, criteria);
            reportAttemptLabel(ctx, `Đọc "${target.word}"`);

            let solved = false;

            function render() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                // QUAN TRỌNG: KHÔNG tự đọc sẵn đáp án để kiểm tra năng lực tự giải mã chữ!
                ctx.setQuestionSpeech('Bé hãy tự đánh vần chữ trên màn hình rồi chọn bức tranh đúng nhé!');

                if (ctx.singleAnswerMode) {
                    ctx.setFeedback(`🌱 Tự đọc mẫu: Bé đánh vần từ "${target.word}" cùng tranh minh họa nhé!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[420px] flex flex-col items-center gap-2.5 px-1">
                            <div class="flex items-center justify-center gap-4 bg-white border-[3px] border-[#34D399] rounded-3xl px-6 py-3 shadow-md">
                                <div class="text-4xl sm:text-5xl font-bold tracking-wide">
                                    ${VnArt.formatColoredPhraseHTML(target.word, { rimeMode })}
                                </div>
                                ${VnArt.renderIllustration(target.artKey, 'w-20 h-20')}
                            </div>
                            <button type="button" data-vn-hint-spell="1"
                                class="px-4 py-1.5 rounded-full bg-[#EFF6FF] border-2 border-[#60A5FA] text-[#1D4ED8] font-bold text-xs sm:text-sm active:scale-95 transition">
                                🔊 Đánh vần từng tiếng
                            </button>
                        </div>
                    `;
                    const hintBtn = ctx.stageEl.querySelector('[data-vn-hint-spell]');
                    if (hintBtn) hintBtn.addEventListener('click', () => VnSpeech.spellPhrase(target.word, { manual: true }));
                    ctx.setActionBar(`
                        <div class="flex justify-center">
                            <button type="button" data-act="w2pOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                                🌱 Bé đã đọc "${escapeH(target.word)}" — Tiếp!
                            </button>
                        </div>
                    `, (bar) => {
                        const btn = bar.querySelector('[data-act="w2pOk"]');
                        if (btn) btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            solved = true;
                            ctx.onSolved({ ...buildVnTraceSolvedPatch(ctx, target.focus), speech: `Giỏi quá! ${target.word}!`, banner: `📖🌟 Tuyệt vời! Bé đã đọc đúng "${target.word}"!` });
                        });
                    });
                    return;
                }

                ctx.setFeedback(`📖 Tự đánh vần chữ to ở trên rồi chọn đúng bức tranh nhé!`, 'normal');

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[460px] flex flex-col items-center gap-2 px-1">
                        <div class="relative w-full max-w-[340px] bg-white border-[3px] border-[#F472B6] rounded-2xl px-4 py-2 flex items-center justify-center shadow-sm">
                            <div class="${ctx.compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'} font-bold tracking-wide leading-tight">
                                ${VnArt.formatColoredPhraseHTML(target.word, { rimeMode })}
                            </div>
                            <button type="button" data-vn-hint-spell="1" title="Gợi ý đánh vần"
                                class="absolute right-1.5 top-1/2 -translate-y-1/2 px-2 py-1 rounded-xl bg-[#EFF6FF] border border-[#93C5FD] text-[#1D4ED8] text-[10px] font-bold active:scale-95 transition">
                                🔊${ctx.compact ? '' : ' Gợi ý'}
                            </button>
                        </div>
                        <div class="w-full grid ${options.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'} gap-2">
                            ${options.map((opt, idx) => {
                                const isRight = opt.word === target.word;
                                const isHi = solved && isRight;
                                return `
                                    <button type="button" data-vn-pic="${idx}"
                                        class="p-2 rounded-2xl border-[3px] flex flex-col items-center justify-center gap-1 shadow-sm transition active:scale-95 ${
                                            isHi ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#FFC2D4] hover:border-[#3B82F6]'
                                        }">
                                        ${VnArt.renderIllustration(opt.artKey, ctx.compact ? 'w-14 h-14' : 'w-16 h-16 sm:w-20 sm:h-20', { emojiClass: ctx.compact ? 'text-4xl' : 'text-5xl' })}
                                        ${isHi ? `<span class="text-xs font-bold text-[#15803D]">${escapeH(opt.word)}</span>` : ''}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;

                const hintBtn = ctx.stageEl.querySelector('[data-vn-hint-spell]');
                if (hintBtn) hintBtn.addEventListener('click', () => VnSpeech.spellPhrase(target.word, { manual: true }));

                ctx.stageEl.querySelectorAll('[data-vn-pic]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const pickedOpt = options[Number(btn.dataset.vnPic)];
                        if (!pickedOpt) return;
                        if (pickedOpt.word === target.word) {
                            solved = true;
                            render();
                            ctx.onSolved({
                                ...buildVnTraceSolvedPatch(ctx, target.focus),
                                speech: `Chính xác! ${target.word}! Bé tự đọc siêu quá!`,
                                banner: `📖🌟 Tuyệt vời! Đúng tranh "${target.word}" rồi!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `📖 Bức tranh đó là "${pickedOpt.word}" đấy! Bé thử đánh vần lại chữ ở trên (hoặc bấm 🔊 Gợi ý) nhé!`,
                                speech: `Bức tranh đó là ${pickedOpt.word}, bé đánh vần lại chữ ở trên nhé!`,
                                wrongPickLabel: `chọn tranh "${pickedOpt.word}"`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }

            return {
                render,
                revealSolvedState() { solved = true; render(); },
                destroy() { if (ctx.scope === 'adventure') VnSpeech.stop(); }
            };
        }
    });

    /* =====================================================================
     * 5. VN_PIC_TO_WORD — 🖼️ NHÌN TRANH – BẮT CHỮ
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'vn_pic_to_word',
        subject: 'vn',
        unit: 1,
        stages: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        icon: '🖼️',
        shortTag: '🖼️ Nhìn tranh – Bắt chữ',
        title: 'Nhìn tranh – Bắt chữ',
        subtitle: 'Nhìn tranh chọn đúng thẻ chữ giữa các từ gần âm',
        desc: '🖼️ Nhìn tranh – Bắt chữ: Quan sát bức tranh minh họa rồi chọn đúng thẻ chữ tương ứng giữa 3–4 từ gần âm, gần dấu!',
        tracePolicy: 'vn_letter',
        duelReady: true,
        aiComplexity: 2,
        createInstance(ctx) {
            const seed = (ctx.task && ctx.task.variantSeed) || 1;
            const criteria = resolveCriteria(ctx);
            const payload = (ctx.task && ctx.task.vnPayload) || null;
            const stageId = (ctx.task && (ctx.task.sourceStageId || ctx.task.stageId)) || '';

            const allWords = VnDataRegistry.getWords(criteria);
            const globalWords = VnDataRegistry.getWords();
            let target = null;
            if (payload && payload.word) {
                target = globalWords.find(w => w.word === payload.word) || payload;
            } else {
                target = pickSeeded(allWords, seed) || globalWords[0];
            }
            if (!target) {
                target = { word: 'bò bê', artKey: 'cow_calf', distractors: ['bà ba', 'bé bi', 'cá cờ'] };
            }

            const choiceCount = ctx.compact ? 3 : 4;
            const rawDist = Array.isArray(target.distractors) ? [...target.distractors] : [];
            globalWords.forEach(w => {
                if (w.word !== target.word && !rawDist.includes(w.word)) rawDist.push(w.word);
            });
            const pickedWords = [target.word, ...ExerciseRegistry.seededShuffle(rawDist, seed + 13).slice(0, choiceCount - 1)];
            const choices = ExerciseRegistry.seededShuffle(pickedWords, seed + 29);
            const rimeMode = isRimeStage(stageId, target, criteria);
            const silentMode = Boolean(ctx.vnSilentReadMode || (ctx.compact && ctx.vnAutoSpeakAllowed === false));
            reportAttemptLabel(ctx, `Bắt chữ "${target.word}"`);

            let solved = false;

            function render() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(
                    silentMode
                        ? 'Bé hãy nhìn bức tranh và chọn thẻ chữ đúng nhé!'
                        : `Bức tranh này là "${target.word}". Bé hãy chọn đúng thẻ chữ "${target.word}" nhé!`
                );

                if (ctx.singleAnswerMode) {
                    ctx.setFeedback(`🌱 Học mẫu: Bức tranh này viết là "${target.word}"!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[420px] flex flex-col items-center gap-2.5 px-1">
                            <div class="flex items-center justify-center gap-4 bg-white border-[3px] border-[#34D399] rounded-3xl px-6 py-3 shadow-md">
                                ${VnArt.renderIllustration(target.artKey, 'w-20 h-20')}
                                <div class="text-4xl font-bold tracking-wide">
                                    ${VnArt.formatColoredPhraseHTML(target.word, { rimeMode })}
                                </div>
                            </div>
                            <button type="button" data-vn-p2w-play="1"
                                class="px-4 py-1.5 rounded-full bg-[#EFF6FF] border-2 border-[#60A5FA] text-[#1D4ED8] font-bold text-xs sm:text-sm active:scale-95 transition">
                                🔊 Đọc &amp; đánh vần "${escapeH(target.word)}"
                            </button>
                        </div>
                    `;
                    const pBtn = ctx.stageEl.querySelector('[data-vn-p2w-play]');
                    if (pBtn) pBtn.addEventListener('click', () => VnSpeech.spellPhrase(target.word, { manual: true }));
                    ctx.setActionBar(`
                        <div class="flex justify-center">
                            <button type="button" data-act="p2wOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                                🌱 Đã nhớ chữ "${escapeH(target.word)}" — Tiếp!
                            </button>
                        </div>
                    `, (bar) => {
                        const btn = bar.querySelector('[data-act="p2wOk"]');
                        if (btn) btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            solved = true;
                            ctx.onSolved({ ...buildVnTraceSolvedPatch(ctx, target.focus), speech: `Tuyệt vời! ${target.word}!`, banner: `🖼️🌟 Bé đã ghi nhớ chữ "${target.word}"!` });
                        });
                    });
                    return;
                }

                ctx.setFeedback(`🖼️ Nhìn tranh rồi chọn đúng thẻ chữ bên dưới nhé!`, 'normal');

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[460px] flex flex-col items-center gap-2 px-1">
                        <div class="flex items-center justify-center gap-3">
                            <div class="bg-white border-[3px] border-[#FBBF24] rounded-2xl p-2 shadow-sm">
                                ${VnArt.renderIllustration(target.artKey, ctx.compact ? 'w-14 h-14' : 'w-20 h-20', { emojiClass: ctx.compact ? 'text-4xl' : 'text-5xl' })}
                            </div>
                            <button type="button" data-vn-p2w-play="1"
                                class="px-3 py-1.5 rounded-2xl bg-[#EFF6FF] border-2 border-[#3B82F6] text-[#1D4ED8] font-bold text-xs active:scale-95 transition">
                                🔊 ${silentMode ? 'Nghe gợi ý' : 'Nghe tên hình'}
                            </button>
                        </div>
                        <div class="w-full grid ${choices.length === 3 ? 'grid-cols-3' : 'grid-cols-2'} gap-2">
                            ${choices.map((wText, idx) => {
                                const isRight = wText === target.word;
                                const isHi = solved && isRight;
                                return `
                                    <button type="button" data-vn-word="${idx}"
                                        class="${ctx.compact ? 'py-2.5 text-xl' : 'py-3 text-2xl sm:text-3xl'} px-2 rounded-2xl border-[3px] font-bold flex items-center justify-center shadow-sm transition active:scale-95 ${
                                            isHi ? 'bg-[#DCFCE7] border-[#22C55E] scale-105' : 'bg-white border-[#FFC2D4] hover:border-[#FF5C8A]'
                                        }">
                                        ${VnArt.formatColoredPhraseHTML(wText, { rimeMode })}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;

                const pBtn = ctx.stageEl.querySelector('[data-vn-p2w-play]');
                if (pBtn) pBtn.addEventListener('click', () => VnSpeech.speakText(target.word, { manual: true }));

                ctx.stageEl.querySelectorAll('[data-vn-word]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const pickedWord = choices[Number(btn.dataset.vnWord)];
                        if (pickedWord === target.word) {
                            solved = true;
                            render();
                            ctx.onSolved({
                                ...buildVnTraceSolvedPatch(ctx, target.focus),
                                speech: `Đúng rồi! Đây là ${target.word}!`,
                                banner: `🖼️🌟 Chính xác! Thẻ chữ "${target.word}"!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `🖼️ Thẻ chữ bé vừa chạm đọc là "${pickedWord}"! Nhìn kĩ dấu thanh & chữ cái để tìm "${target.word}" nhé!`,
                                speech: `Chữ đó là ${pickedWord}, bé tìm thẻ chữ ${target.word} nhé!`,
                                wrongPickLabel: `chọn "${pickedWord}"`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }

            return {
                render,
                revealSolvedState() { solved = true; render(); },
                destroy() { if (ctx.scope === 'adventure') VnSpeech.stop(); }
            };
        }
    });

    /* =====================================================================
     * 6. VN_SPELLING_RULE — 🛡️ PHÁ BÙA CHÍNH TẢ (C/K, G/GH, NG/NGH, QU, VẦN TẮC)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'vn_spelling_rule',
        subject: 'vn',
        unit: 1,
        stages: [3, 7, 8, 12, 13, 14],
        icon: '🛡️',
        shortTag: '🛡️ Phá Bùa Chính tả',
        title: 'Phá Bùa Chính tả',
        subtitle: 'Luật vàng c/k, g/gh, ng/ngh, qu & vần tắc',
        desc: '🛡️ Phá Bùa Chính tả: Rèn phản xạ chuẩn 100% các luật chính tả khung xanh trong sách (c/k, g/gh, ng/ngh, qu và vần đuôi tắc c/t/p/ch)!',
        tracePolicy: 'vn_letter',
        duelReady: true,
        aiComplexity: 1.5,
        createInstance(ctx) {
            const seed = (ctx.task && ctx.task.variantSeed) || 1;
            const criteria = resolveCriteria(ctx);
            const payload = (ctx.task && ctx.task.vnPayload) || null;

            const pool = VnDataRegistry.getSpellingRules(criteria);
            const allRules = VnDataRegistry.getSpellingRules();
            let item = null;
            if (payload && payload.id) {
                item = allRules.find(r => r.id === payload.id) || payload;
            } else if (payload && payload.promptTemplate) {
                item = allRules.find(r => r.promptTemplate === payload.promptTemplate && (!payload.fullWord || r.fullWord === payload.fullWord)) || payload;
            } else if (payload && payload.fullWord) {
                item = allRules.find(r => r.fullWord === payload.fullWord) || payload;
            } else {
                item = pickSeeded(pool, seed) || allRules[0];
            }
            if (!item) {
                item = {
                    ruleTitle: 'Luật chính tả c / k',
                    ruleHint: 'Chữ k chỉ đi cùng e, ê, i, y; còn a, o, ô, ơ, u, ư đi cùng chữ c!',
                    promptTemplate: '_ệ gỗ',
                    fullWord: 'kệ gỗ',
                    correctChoice: 'k',
                    choices: ['c', 'k'],
                    artKey: 'wood_shelf'
                };
            }

            const isTwoToneRule = item.ruleVariant === 'pick_two_tones';
            const choices = isTwoToneRule
                ? [...VnSpeech.TONE_ORDER]
                : ExerciseRegistry.seededShuffle([...item.choices], seed + 17);
            const requiredTwoTones = Array.isArray(item.correctChoices) && item.correctChoices.length
                ? item.correctChoices
                : ['sac', 'nang'];
            const pickedTwoTones = new Set();
            const isWitchBoss = Boolean(ctx.task && ctx.task.encounterType === 'witch');
            const isVowelChoice = item.choiceKind === 'vowel';
            const hasLongWordChoice = !isTwoToneRule && choices.some(c => String(c).length >= 3);
            const choiceColor = isVowelChoice ? VnArt.COLORS.vowelEarly : VnArt.COLORS.onsetEarly;
            reportAttemptLabel(ctx, `${item.ruleTitle}: ${item.targetRime || item.fullWord}`);
            let solved = false;
            let showRuleTip = Boolean(ctx.singleAnswerMode);

            function renderPromptHTML() {
                if (solved || ctx.singleAnswerMode) {
                    return `<span class="text-[#15803D]">${escapeH(item.displaySolvedText || item.fullWord)}</span>`;
                }
                const parts = String(item.promptTemplate || '_').split('_');
                return `${escapeH(parts[0])}<span class="inline-flex items-center justify-center min-w-[34px] px-1.5 mx-0.5 rounded-xl bg-[#FEF9C3] border-2 border-dashed border-[#D97706] text-[#B45309] animate-pulse">?</span>${escapeH(parts.slice(1).join('_'))}`;
            }

            function renderTwoToneMiniGame() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                const rimeTxt = item.targetRime || 'ôt';
                const codaTxt = item.codaLabel || 't';
                const sf = item.sampleForms || {
                    sac: VnSpeech.applyToneToSyllable(rimeTxt, 'sac'),
                    nang: VnSpeech.applyToneToSyllable(rimeTxt, 'nang')
                };
                ctx.setQuestionSpeech(
                    item.promptSpeech || `Luật hai dấu vần tắc: Vần ${rimeTxt} kết thúc bằng âm ${codaTxt} chỉ ghép được với hai dấu nào? Bé chọn đủ hai dấu nhé!`
                );

                if (ctx.singleAnswerMode) {
                    ctx.setFeedback(`🌱 Quy tắc vàng vần tắc: ${item.ruleHint}`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="w-full bg-[#EFF6FF] border-2 border-[#3B82F6] rounded-2xl px-3 py-2 text-center">
                                <div class="text-xs font-bold text-[#1D4ED8]">🔒 ${escapeH(item.ruleTitle)}</div>
                                <div class="text-xs font-semibold text-[#1E3A8A] mt-0.5">${escapeH(item.ruleHint)}</div>
                            </div>
                            <div class="flex items-center justify-center gap-3 bg-white border-[3px] border-[#34D399] rounded-2xl px-5 py-2.5 shadow-sm">
                                ${item.artKey ? VnArt.renderIllustration(item.artKey, 'w-14 h-14') : ''}
                                <div class="flex items-center gap-2.5 text-3xl sm:text-4xl font-bold">
                                    <span style="color:${VnSpeech.TONE_META.sac.color}">${escapeH(sf.sac)}</span>
                                    <span class="text-[#94A3B8] text-xl">&amp;</span>
                                    <span style="color:${VnSpeech.TONE_META.nang.color}">${escapeH(sf.nang)}</span>
                                </div>
                            </div>
                        </div>
                    `;
                    ctx.setActionBar(`
                        <div class="flex justify-center">
                            <button type="button" data-act="rule2Ok" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                                🌱 Đã thuộc Luật 2 dấu (Sắc &amp; Nặng) — Tiếp!
                            </button>
                        </div>
                    `, (bar) => {
                        const btn = bar.querySelector('[data-act="rule2Ok"]');
                        if (btn) btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            requiredTwoTones.forEach(t => pickedTwoTones.add(t));
                            solved = true;
                            ctx.onSolved({ forceSkipTrace: true, speech: `Giỏi quá! Vần ${rimeTxt} chỉ đi với dấu sắc và dấu nặng!`, banner: `🔒🌟 Bé đã thuộc Luật 2 dấu vần tắc (${sf.sac} / ${sf.nang})!` });
                        });
                    });
                    return;
                }

                const bannerText = item.promptBanner
                    || `🔒 ${item.ruleTitle}: Chạm chọn ĐỦ 2 dấu thanh hợp lệ cho vần "${rimeTxt}" nhé!`;
                ctx.setFeedback(bannerText, 'normal');

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[460px] flex flex-col items-center gap-2 px-1">
                        ${isWitchBoss && !ctx.compact ? `
                            <div class="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FAF5FF] border border-[#C084FC] text-[#6B21A8] text-[11px] font-bold">
                                <span>🧙‍♀️🔒</span><span>Phá Bùa Vần Tắc — Chọn đủ 2 dấu hợp lệ!</span>
                            </div>
                        ` : ''}
                        <div class="flex items-center justify-center gap-2.5 bg-white border-[3px] ${isWitchBoss ? 'border-[#9333EA]' : 'border-[#8B5CF6]'} rounded-2xl px-4 py-2 shadow-sm flex-wrap">
                            ${item.artKey ? VnArt.renderIllustration(item.artKey, ctx.compact ? 'w-11 h-11' : 'w-14 h-14', { emojiClass: ctx.compact ? 'text-3xl' : 'text-4xl' }) : ''}
                            <div class="flex flex-col items-center">
                                <span class="${ctx.compact ? 'text-2xl' : 'text-3xl sm:text-4xl'} font-bold leading-tight" style="color:${VnArt.COLORS.rimeNucleus}">
                                    ${escapeH(rimeTxt)}
                                </span>
                                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]">
                                    🔒 Đuôi -${escapeH(codaTxt)} • Chọn đủ ${pickedTwoTones.size}/${requiredTwoTones.length} dấu
                                </span>
                            </div>
                            <div class="flex items-center gap-1.5">
                                ${requiredTwoTones.map(tKey => {
                                    const got = solved || pickedTwoTones.has(tKey);
                                    const formStr = sf[tKey] || VnSpeech.applyToneToSyllable(rimeTxt, tKey);
                                    return `
                                        <span class="min-w-[44px] px-2 py-1 rounded-xl border-2 text-center font-bold ${ctx.compact ? 'text-base' : 'text-lg'} ${
                                            got
                                                ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]'
                                                : 'bg-[#F8FAFC] border-dashed border-[#CBD5E1] text-[#94A3B8]'
                                        }">${got ? `${escapeH(formStr)} ✓` : '?'}</span>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                        ${showRuleTip ? `
                            <div class="w-full bg-[#EFF6FF] border border-[#60A5FA] rounded-xl px-2.5 py-1 text-[11px] font-bold text-[#1E40AF] text-center">
                                💡 ${escapeH(item.ruleHint)}
                            </div>
                        ` : ''}
                        <div class="w-full grid ${ctx.compact ? 'grid-cols-3' : 'grid-cols-3 sm:grid-cols-6'} gap-1.5">
                            ${choices.map(tKey => {
                                const tm = VnSpeech.TONE_META[tKey];
                                const isPicked = solved ? requiredTwoTones.includes(tKey) : pickedTwoTones.has(tKey);
                                return `
                                    <button type="button" data-vn-2tone="${tKey}" ${isPicked ? 'disabled' : ''}
                                        class="py-1.5 px-1 rounded-2xl border-2 flex flex-col items-center justify-center gap-0.5 transition active:scale-95 ${
                                            isPicked
                                                ? 'bg-[#DCFCE7] border-[#22C55E] ring-2 ring-[#22C55E] scale-105'
                                                : 'shadow-sm hover:brightness-95'
                                        }"
                                        style="${isPicked ? 'color:#15803D' : `background:${tm.bgSoft};border-color:${tm.borderColor};color:${tm.color}`}">
                                        ${VnArt.renderToneMarkSVG(tKey, ctx.compact ? 22 : 26)}
                                        <span class="text-[10px] sm:text-xs font-bold leading-tight">${escapeH(tm.shortLabel)}${isPicked ? ' ✓' : ''}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;

                ctx.stageEl.querySelectorAll('[data-vn-2tone]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract() || btn.disabled || solved) return;
                        const tKey = btn.dataset.vn2tone;
                        if (requiredTwoTones.includes(tKey)) {
                            pickedTwoTones.add(tKey);
                            SoundFX.playCountChime(pickedTwoTones.size === 1 ? 5 : 8);
                            if (requiredTwoTones.every(k => pickedTwoTones.has(k))) {
                                solved = true;
                                showRuleTip = true;
                                renderTwoToneMiniGame();
                                ctx.onSolved({
                                    forceSkipTrace: true,
                                    speech: `Chuẩn xác! Vần ${rimeTxt} chỉ đi với dấu sắc và dấu nặng: ${sf.sac} và ${sf.nang}!`,
                                    banner: `🔒🌟 Phá bùa vần tắc thành công: "${sf.sac}" (Sắc) & "${sf.nang}" (Nặng)!`
                                });
                            } else {
                                renderTwoToneMiniGame();
                                const formGot = sf[tKey] || VnSpeech.applyToneToSyllable(rimeTxt, tKey);
                                ctx.setFeedback(`✅ Đúng 1/2 dấu rồi (${formGot})! Bé chọn nốt dấu hợp lệ thứ 2 nhé!`, 'normal');
                            }
                        } else {
                            const wrongMeta = VnSpeech.TONE_META[tKey];
                            showRuleTip = true;
                            renderTwoToneMiniGame();
                            ctx.onMistake({
                                banner: `🔒 Vần tắc đuôi "${codaTxt}" KHÔNG đi với ${wrongMeta.label}! Chỉ đi với 2 dấu Sắc & Nặng thôi nhé!`,
                                speech: `Vần tắc không đi với ${wrongMeta.label}. Bé nhớ luật chỉ có dấu sắc và dấu nặng nhé!`,
                                wrongPickLabel: `chọn ${wrongMeta.label}`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }

            function render() {
                if (isTwoToneRule) {
                    renderTwoToneMiniGame();
                    return;
                }
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(
                    item.promptSpeech || `Phá bùa chính tả cho từ "${item.fullWord}"! Bé chọn chữ nào điền vào chỗ trống nhé?`
                );

                if (ctx.singleAnswerMode) {
                    ctx.setFeedback(`🌱 Quy tắc vàng: ${item.ruleHint}`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                            <div class="w-full bg-[#EFF6FF] border-2 border-[#3B82F6] rounded-2xl px-3 py-2 text-center">
                                <div class="text-xs font-bold text-[#1D4ED8]">🛡️ ${escapeH(item.ruleTitle)}</div>
                                <div class="text-xs font-semibold text-[#1E3A8A] mt-0.5">${escapeH(item.ruleHint)}</div>
                            </div>
                            <div class="flex items-center justify-center gap-3 bg-white border-[3px] border-[#34D399] rounded-2xl px-5 py-2.5 shadow-sm">
                                ${item.artKey ? VnArt.renderIllustration(item.artKey, 'w-14 h-14') : ''}
                                <div class="text-3xl sm:text-4xl font-bold text-[#15803D]">${escapeH(item.displaySolvedText || item.fullWord)}</div>
                            </div>
                        </div>
                    `;
                    ctx.setActionBar(`
                        <div class="flex justify-center">
                            <button type="button" data-act="ruleOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                                🌱 Đã thuộc luật "${escapeH(item.ruleTitle)}" — Tiếp!
                            </button>
                        </div>
                    `, (bar) => {
                        const btn = bar.querySelector('[data-act="ruleOk"]');
                        if (btn) btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            solved = true;
                            ctx.onSolved({ ...buildVnTraceSolvedPatch(ctx, item.correctChoice), speech: `Giỏi quá! ${item.fullWord}!`, banner: `🛡️🌟 Bé đã nắm chắc ${item.ruleTitle}!` });
                        });
                    });
                    return;
                }

                // Không lộ chính tả item.fullWord trong dòng chữ gợi ý trước khi bé trả lời!
                const bannerText = item.promptBanner
                    || (isWitchBoss
                        ? `🧙‍♀️🛡️ Phá Bùa Phù Thủy (${item.ruleTitle}): Nghe tiếng rồi chọn chữ đúng điền vào dấu ? nhé!`
                        : `🛡️ ${item.ruleTitle}: Nghe tiếng rồi chọn chữ đúng điền vào dấu ? nhé!`);
                ctx.setFeedback(bannerText, 'normal');

                const gridCols = choices.length === 2
                    ? 'grid-cols-2'
                    : (choices.length === 4 ? (hasLongWordChoice ? 'grid-cols-2' : 'grid-cols-4') : 'grid-cols-3');

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex flex-col items-center gap-2 px-1">
                        ${isWitchBoss && !ctx.compact ? `
                            <div class="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FAF5FF] border border-[#C084FC] text-[#6B21A8] text-[11px] font-bold">
                                <span>🧙‍♀️✨</span><span>Phá Bùa Chính Tả — ${escapeH(item.ruleTitle)}</span>
                            </div>
                        ` : ''}
                        <div class="flex items-center justify-center gap-3 bg-white border-[3px] ${isWitchBoss ? 'border-[#9333EA]' : 'border-[#8B5CF6]'} rounded-2xl px-4 py-2 shadow-sm">
                            ${item.artKey ? VnArt.renderIllustration(item.artKey, ctx.compact ? 'w-12 h-12' : 'w-16 h-16', { emojiClass: ctx.compact ? 'text-3xl' : 'text-4xl' }) : ''}
                            <div class="${ctx.compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'} font-bold text-[#1E293B] tracking-wide">
                                ${renderPromptHTML()}
                            </div>
                            <button type="button" data-vn-rule-play="1" class="px-2.5 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#60A5FA] text-[#1D4ED8] text-xs font-bold active:scale-95 transition">
                                🔊
                            </button>
                        </div>
                        ${showRuleTip ? `
                            <div class="w-full bg-[#EFF6FF] border border-[#60A5FA] rounded-xl px-2.5 py-1 text-[11px] font-bold text-[#1E40AF] text-center">
                                💡 ${escapeH(item.ruleHint)}
                            </div>
                        ` : ''}
                        <div class="w-full ${choices.length === 4 && !hasLongWordChoice ? 'max-w-[360px]' : 'max-w-[320px]'} grid ${gridCols} gap-2.5">
                            ${choices.map((ch, idx) => {
                                const isHi = solved && ch === item.correctChoice;
                                const btnSizeClass = hasLongWordChoice
                                    ? (ctx.compact ? 'h-11 text-xl' : 'h-14 text-2xl sm:text-3xl')
                                    : (ctx.compact ? 'h-12 text-2xl' : 'h-16 text-3xl sm:text-4xl');
                                return `
                                    <button type="button" data-vn-rule-ch="${idx}"
                                        class="${btnSizeClass} rounded-2xl border-[3px] font-bold flex items-center justify-center shadow-sm transition active:scale-95 ${
                                            isHi ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-white border-[#C084FC] hover:border-[#7E22CE]'
                                        }"
                                        style="${isHi ? '' : `color:${choiceColor}`}">
                                        ${escapeH(ch)}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;

                const pBtn = ctx.stageEl.querySelector('[data-vn-rule-play]');
                if (pBtn) pBtn.addEventListener('click', () => VnSpeech.speakText(item.fullWord, { manual: true }));

                ctx.stageEl.querySelectorAll('[data-vn-rule-ch]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const picked = choices[Number(btn.dataset.vnRuleCh)];
                        if (picked === item.correctChoice) {
                            solved = true;
                            showRuleTip = true;
                            render();
                            ctx.onSolved({
                                ...buildVnTraceSolvedPatch(ctx, item.correctChoice),
                                speech: `Phá bùa thành công! Đúng là ${item.fullWord}!`,
                                banner: `🛡️🌟 Phá bùa chính tả thành công: "${item.fullWord}"!`
                            });
                        } else {
                            showRuleTip = true;
                            render();
                            ctx.onMistake({
                                banner: `🛡️ Chưa đúng rồi! Nhớ mẹo xanh nhé: ${item.ruleHint}`,
                                speech: `Chưa đúng rồi! ${item.ruleHint}`,
                                wrongPickLabel: `chọn "${picked}"`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }

            return {
                render,
                revealSolvedState() {
                    if (isTwoToneRule) {
                        requiredTwoTones.forEach(t => pickedTwoTones.add(t));
                    }
                    solved = true;
                    showRuleTip = true;
                    render();
                },
                destroy() { if (ctx.scope === 'adventure') VnSpeech.stop(); }
            };
        }
    });

    /* =====================================================================
     * 7. VN_BUILD_WORD — 🚂 XẾP TIẾNG THÀNH TỪ / ĐIỀN TỪ VÀO CÂU NGẮN
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'vn_build_word',
        subject: 'vn',
        unit: 1,
        stages: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        icon: '🚂',
        shortTag: '🚂 Xếp Từ & Câu',
        title: 'Xếp tiếng thành Từ / Câu',
        subtitle: 'Xếp toa tàu thành từ ghép & điền từ vào câu ngắn',
        desc: '🚂 Xếp tiếng thành Từ / Câu: Chạm lần lượt các thẻ tiếng để xếp thành từ ghép đúng nghĩa, hoặc chọn 1 tiếng điền vào câu ngắn từ Phần II Luyện Đọc!',
        tracePolicy: 'skip',
        duelReady: 'compact',
        aiComplexity: 2.5,
        createInstance(ctx) {
            const seed = (ctx.task && ctx.task.variantSeed) || 1;
            const criteria = resolveCriteria(ctx);
            const payload = (ctx.task && ctx.task.vnPayload) || null;
            const stageId = (ctx.task && (ctx.task.sourceStageId || ctx.task.stageId)) || '';

            const sentences = VnDataRegistry.getSentences(criteria);
            const words = VnDataRegistry.getWords(criteria).filter(w => Array.isArray(w.syllables) && w.syllables.length >= 2 && w.syllables[0] !== w.syllables[1]);

            // Duel compact luôn dùng dạng điền 1 từ vào câu cho nhịp nhanh!
            const useFillSentence = Boolean(
                ctx.compact ||
                (payload && payload.variant === 'fill_sentence') ||
                (!payload && sentences.length && (seed % 2 === 0 || !words.length))
            );

            if (useFillSentence) {
                const sent = (payload && payload.text)
                    ? payload
                    : (pickSeeded(sentences, seed) || {
                        text: 'Bà bế bé Bi.',
                        words: ['Bà', 'bế', 'bé', 'Bi'],
                        blankIdx: 1,
                        blankAnswer: 'bế',
                        blankDistractors: ['bò', 'bó'],
                        artKey: 'grandma_baby'
                    });
                const blankIdx = Number.isInteger(sent.blankIdx) ? sent.blankIdx : Math.max(0, sent.words.length - 1);
                const splitPunct = (s) => {
                    const m = String(s || '').match(/^(.+?)([.,!?;:…]*)$/);
                    return m ? { word: m[1], punct: m[2] || '' } : { word: String(s || ''), punct: '' };
                };
                const targetSlotToken = splitPunct(sent.words[blankIdx] || sent.blankAnswer);
                const answerWord = splitPunct(sent.blankAnswer || sent.words[blankIdx]).word;
                const slotPunct = targetSlotToken.punct;
                const cleanDistractors = (Array.isArray(sent.blankDistractors) ? sent.blankDistractors : ['cá', 'bò'])
                    .map(d => splitPunct(d).word)
                    .filter(d => d && d !== answerWord);
                const choices = ExerciseRegistry.seededShuffle(
                    [answerWord, ...cleanDistractors].slice(0, 3),
                    seed + 19
                );
                reportAttemptLabel(ctx, `Điền câu: "${answerWord}"`);
                let solved = false;

                function renderFill() {
                    ctx.hideKeypad();
                    ctx.setActionBar('');
                    ctx.setQuestionSpeech(`Bé hãy chọn tiếng đúng điền vào chỗ trống để hoàn thành câu nhé!`);

                    const sentHTML = sent.words.map((w, i) => {
                        if (i !== blankIdx) return `<span>${escapeH(w)}</span>`;
                        if (solved || ctx.singleAnswerMode) {
                            return `<span class="px-2 py-0.5 rounded-xl bg-[#DCFCE7] border-2 border-[#22C55E] text-[#15803D]">${escapeH(answerWord)}</span>${escapeH(slotPunct)}`;
                        }
                        return `<span class="inline-block min-w-[44px] px-2 py-0.5 rounded-xl bg-[#FEF9C3] border-2 border-dashed border-[#D97706] text-[#B45309] animate-pulse">___</span>${escapeH(slotPunct)}`;
                    }).join(' ');

                    if (ctx.singleAnswerMode) {
                        ctx.setFeedback(`🌱 Đọc câu mẫu: "${sent.text}"`, 'normal');
                        ctx.stageEl.innerHTML = `
                            <div class="w-full max-w-[450px] flex flex-col items-center gap-2.5 px-1">
                                ${sent.artKey ? VnArt.renderIllustration(sent.artKey, 'w-16 h-16') : ''}
                                <div class="bg-white border-[3px] border-[#34D399] rounded-2xl px-4 py-3 text-xl sm:text-2xl font-bold text-[#1E293B] text-center leading-relaxed shadow-sm">
                                    ${sentHTML}
                                </div>
                                <button type="button" data-vn-splay="1" class="px-4 py-1.5 rounded-full bg-[#EFF6FF] border-2 border-[#60A5FA] text-[#1D4ED8] font-bold text-xs active:scale-95 transition">
                                    🔊 Nghe đọc cả câu
                                </button>
                            </div>
                        `;
                        const p = ctx.stageEl.querySelector('[data-vn-splay]');
                        if (p) p.addEventListener('click', () => VnSpeech.speakText(sent.text, { manual: true }));
                        ctx.setActionBar(`
                            <div class="flex justify-center">
                                <button type="button" data-act="fillOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                                    🌱 Đã đọc câu mẫu — Tiếp!
                                </button>
                            </div>
                        `, (bar) => {
                            const btn = bar.querySelector('[data-act="fillOk"]');
                            if (btn) btn.addEventListener('click', () => {
                                if (!ctx.canInteract()) return;
                                solved = true;
                                ctx.onSolved({ forceSkipTrace: true, speech: sent.text, banner: `🚂🌟 Giỏi quá! "${sent.text}"` });
                            });
                        });
                        return;
                    }

                    ctx.setFeedback(`🚂 Chọn 1 tiếng đúng điền vào chỗ trống của câu nhé!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[460px] flex flex-col items-center gap-2 px-1">
                            <div class="w-full flex items-center justify-center gap-2.5 bg-white border-[3px] border-[#38BDF8] rounded-2xl px-3 py-2 shadow-sm">
                                ${sent.artKey ? VnArt.renderIllustration(sent.artKey, ctx.compact ? 'w-10 h-10' : 'w-14 h-14', { emojiClass: ctx.compact ? 'text-2xl' : 'text-4xl' }) : ''}
                                <div class="${ctx.compact ? 'text-base sm:text-lg' : 'text-xl sm:text-2xl'} font-bold text-[#1E293B] leading-snug text-center">
                                    ${sentHTML}
                                </div>
                            </div>
                            <div class="w-full grid grid-cols-3 gap-2">
                                ${choices.map((ch, idx) => {
                                    const isHi = solved && ch === answerWord;
                                    return `
                                        <button type="button" data-vn-fill="${idx}"
                                            class="${ctx.compact ? 'py-2 text-lg' : 'py-3 text-2xl'} px-2 rounded-2xl border-[3px] font-bold shadow-sm transition active:scale-95 ${
                                                isHi ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105' : 'bg-white border-[#93C5FD] text-[#1E3A8A] hover:border-[#2563EB]'
                                            }">
                                            ${escapeH(ch)}
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;

                    ctx.stageEl.querySelectorAll('[data-vn-fill]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const picked = choices[Number(btn.dataset.vnFill)];
                            if (picked === answerWord) {
                                solved = true;
                                renderFill();
                                ctx.onSolved({
                                    forceSkipTrace: true,
                                    speech: `Chuẩn luôn! ${sent.text}`,
                                    banner: `🚂🌟 Tuyệt vời! "${sent.text}"`
                                });
                            } else {
                                ctx.onMistake({
                                    banner: `🚂 Thử ghép "${picked}" vào câu thấy hơi lạ nhỉ! Bé đọc lại tranh và chọn tiếng hợp nghĩa hơn nhé!`,
                                    speech: `Thử lại nhé, bé tìm tiếng hợp nghĩa với câu nào!`,
                                    wrongPickLabel: `điền "${picked}"`,
                                    wrongBtnEl: btn
                                });
                            }
                        });
                    });
                }

                return {
                    render: renderFill,
                    revealSolvedState() { solved = true; renderFill(); },
                    destroy() { if (ctx.scope === 'adventure') VnSpeech.stop(); }
                };
            }

            // Nhánh 2 (Adventure): Xếp toa tàu 2–3 tiếng thành từ ghép có nghĩa
            const targetWord = (payload && payload.syllables)
                ? payload
                : (pickSeeded(words, seed) || { word: 'bò bê', syllables: ['bò', 'bê'], artKey: 'cow_calf' });
            const targetSyls = [...targetWord.syllables];
            // Xáo trộn chắc chắn khác thứ tự gốc nếu có thể
            let shuffled = ExerciseRegistry.seededShuffle(targetSyls.map((s, i) => ({ text: s, origIdx: i })), seed + 37);
            if (shuffled.length === 2 && shuffled[0].origIdx === 0) {
                shuffled = [shuffled[1], shuffled[0]];
            }
            const rimeMode = isRimeStage(stageId, targetWord, criteria);
            reportAttemptLabel(ctx, `Xếp từ "${targetWord.word}"`);

            let placedIndices = ctx.singleAnswerMode ? targetSyls.map((_, i) => shuffled.findIndex(x => x.origIdx === i)) : [];
            let solved = false;

            function renderArrange() {
                ctx.hideKeypad();
                ctx.setActionBar('');
                ctx.setQuestionSpeech(`Bé hãy chạm lần lượt các toa tàu để xếp thành từ "${targetWord.word}" nhé!`);

                if (ctx.singleAnswerMode) {
                    ctx.setFeedback(`🌱 Xếp từ mẫu: "${targetWord.syllables.join(' + ')}" = "${targetWord.word}"!`, 'normal');
                    ctx.stageEl.innerHTML = `
                        <div class="w-full max-w-[440px] flex flex-col items-center gap-2.5 px-1">
                            ${targetWord.artKey ? VnArt.renderIllustration(targetWord.artKey, 'w-16 h-16') : ''}
                            <div class="flex items-center justify-center gap-2">
                                <span class="text-2xl">🚂</span>
                                ${targetSyls.map(s => `
                                    <button type="button" data-tap-syl="${escapeH(s)}"
                                        class="px-4 py-2 rounded-2xl bg-[#DCFCE7] border-[3px] border-[#22C55E] text-2xl sm:text-3xl font-bold shadow-sm active:scale-95 transition">
                                        ${VnArt.formatColoredSyllableHTML(s, { rimeMode })}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    ctx.stageEl.querySelectorAll('[data-tap-syl]').forEach(btn => {
                        btn.addEventListener('click', () => VnSpeech.spellWordOnTap(btn.dataset.tapSyl));
                    });
                    ctx.setActionBar(`
                        <div class="flex justify-center">
                            <button type="button" data-act="arrOk" class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                                🌱 Đã xếp mẫu "${escapeH(targetWord.word)}" — Tiếp!
                            </button>
                        </div>
                    `, (bar) => {
                        const btn = bar.querySelector('[data-act="arrOk"]');
                        if (btn) btn.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            solved = true;
                            ctx.onSolved({ forceSkipTrace: true, speech: `Giỏi quá! ${targetWord.word}!`, banner: `🚂🌟 Tuyệt vời! "${targetWord.word}"!` });
                        });
                    });
                    return;
                }

                ctx.setFeedback(`🚂 Chạm lần lượt các thẻ tiếng ở dưới để xếp thành từ "${ctx.vnSilentReadMode ? 'đúng với tranh' : targetWord.word}"!`, 'normal');

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[440px] flex flex-col items-center gap-2.5 px-1">
                        <div class="flex items-center justify-center gap-3">
                            ${targetWord.artKey ? `<div class="bg-white border-2 border-[#FFC2D4] rounded-2xl p-1.5 shadow-sm">${VnArt.renderIllustration(targetWord.artKey, 'w-14 h-14')}</div>` : ''}
                            <button type="button" data-vn-wplay="1" class="px-3 py-1.5 rounded-2xl bg-[#EFF6FF] border-2 border-[#3B82F6] text-[#1D4ED8] font-bold text-xs active:scale-95 transition">
                                🔊 Nghe từ cần xếp
                            </button>
                        </div>

                        <!-- Đường ray toa tàu đáp án -->
                        <div class="flex items-center justify-center gap-2 bg-[#FFFBEB] border-2 border-[#F59E0B] rounded-2xl px-4 py-2 shadow-inner">
                            <span class="text-2xl">🚂</span>
                            ${targetSyls.map((_, slotIdx) => {
                                const shIdx = placedIndices[slotIdx];
                                const hasCard = shIdx !== undefined;
                                return `
                                    <button type="button" data-vn-slot="${slotIdx}" ${!hasCard || solved ? 'disabled' : ''}
                                        class="min-w-[68px] h-12 px-3 rounded-xl border-[3px] text-2xl font-bold flex items-center justify-center transition ${
                                            hasCard
                                                ? (solved ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]' : 'bg-white border-[#3B82F6] text-[#1D4ED8] shadow-sm')
                                                : 'bg-white/70 border-dashed border-[#F59E0B] text-[#D97706]'
                                        }">
                                        ${hasCard ? escapeH(shuffled[shIdx].text) : `${slotIdx + 1}`}
                                    </button>
                                `;
                            }).join('')}
                        </div>

                        <!-- Các thẻ tiếng xáo trộn -->
                        <div class="flex items-center justify-center gap-2.5 flex-wrap">
                            ${shuffled.map((card, idx) => {
                                const used = placedIndices.includes(idx);
                                return `
                                    <button type="button" data-vn-pick-car="${idx}" ${used || solved ? 'disabled' : ''}
                                        class="min-w-[78px] h-14 px-4 rounded-2xl border-[3px] text-2xl sm:text-3xl font-bold shadow-sm transition active:scale-95 ${
                                            used ? 'opacity-30 bg-[#F1F5F9] border-[#CBD5E1] cursor-default' : 'bg-white border-[#FF85A8] hover:border-[#FF3B6B]'
                                        }">
                                        ${VnArt.formatColoredSyllableHTML(card.text, { rimeMode })}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;

                const pBtn = ctx.stageEl.querySelector('[data-vn-wplay]');
                if (pBtn) pBtn.addEventListener('click', () => VnSpeech.speakText(targetWord.word, { manual: true }));

                // Chạm toa đã đặt để gỡ ra
                ctx.stageEl.querySelectorAll('[data-vn-slot]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract() || solved) return;
                        const sIdx = Number(btn.dataset.vnSlot);
                        if (sIdx < placedIndices.length) {
                            placedIndices.splice(sIdx, 1);
                            SoundFX.playCountChime(2);
                            renderArrange();
                        }
                    });
                });

                ctx.stageEl.querySelectorAll('[data-vn-pick-car]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract() || solved) return;
                        const shIdx = Number(btn.dataset.vnPickCar);
                        if (placedIndices.includes(shIdx)) return;
                        placedIndices.push(shIdx);
                        SoundFX.playCountChime(placedIndices.length + 3);

                        if (placedIndices.length < targetSyls.length) {
                            renderArrange();
                            return;
                        }

                        const built = placedIndices.map(i => shuffled[i].text).join(' ');
                        if (built === targetWord.word) {
                            solved = true;
                            renderArrange();
                            ctx.onSolved({
                                forceSkipTrace: true,
                                speech: `Xuất sắc! Bé xếp đúng từ ${targetWord.word} rồi!`,
                                banner: `🚂🌟 Chuẩn luôn! "${targetWord.word}"!`
                            });
                        } else {
                            placedIndices = [];
                            renderArrange();
                            ctx.onMistake({
                                banner: `🚂 "${built}" bị ngược thứ tự rồi! Bé xếp lại thành "${targetWord.word}" nhé!`,
                                speech: `Hơi ngược thứ tự rồi, bé xếp lại thành ${targetWord.word} nhé!`,
                                wrongPickLabel: `xếp "${built}"`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });
            }

            return {
                render: renderArrange,
                revealSolvedState() {
                    solved = true;
                    placedIndices = targetSyls.map((_, i) => shuffled.findIndex(x => x.origIdx === i));
                    renderArrange();
                },
                destroy() { if (ctx.scope === 'adventure') VnSpeech.stop(); }
            };
        }
    });

    /* =====================================================================
     * 8. VN_READ_ALOUD — 🎤 ĐỌC TO CÙNG BỐ MẸ (CHẠM TỪNG CHỮ ĐỂ ĐÁNH VẦN!)
     * ===================================================================== */
    ExerciseRegistry.register({
        key: 'vn_read_aloud',
        subject: 'vn',
        unit: 1,
        stages: [5, 8, 10, 15],
        icon: '🎤',
        shortTag: '🎤 Đọc to cùng Bố Mẹ',
        title: 'Đọc to cùng Bố Mẹ',
        subtitle: 'Đọc câu/truyện ngắn & chạm bất kỳ chữ nào để máy đánh vần',
        desc: '🎤 Đọc to cùng Bố Mẹ: Hiện câu ngắn hoặc đoạn truyện từ Phần II (tr. 101–123); bé chạm bất kỳ chữ nào để máy đánh vần hỗ trợ, bố mẹ chấm kết quả!',
        tracePolicy: 'skip',
        duelReady: false,
        aiComplexity: 1,
        createInstance(ctx) {
            const seed = (ctx.task && ctx.task.variantSeed) || 1;
            const criteria = resolveCriteria(ctx);
            const payload = (ctx.task && ctx.task.vnPayload) || null;
            const stageId = (ctx.task && (ctx.task.sourceStageId || ctx.task.stageId)) || '';

            const stories = VnDataRegistry.getStories();
            const sentences = VnDataRegistry.getSentences(criteria);
            let readingItem = null;
            if (payload && payload.text) {
                readingItem = payload;
            } else if (stageId === 'vn_u3_stories' && stories.length) {
                readingItem = pickSeeded(stories, seed);
            } else {
                readingItem = pickSeeded(sentences, seed) || {
                    text: 'Bà bế bé Bi. Bò bê có bó cỏ.',
                    artKey: 'grandma_baby',
                    bookPage: 101
                };
            }

            const fullTokens = String(readingItem.text || '').trim().split(/\s+/).filter(Boolean);
            const rimeMode = isRimeStage(stageId, readingItem, criteria);
            const hasComprehension = Boolean(
                readingItem.comprehension &&
                readingItem.comprehension.question &&
                Array.isArray(readingItem.comprehension.options) &&
                readingItem.comprehension.options.length >= 2
            );
            const storySentences = Array.isArray(readingItem.sentences) && readingItem.sentences.length
                ? readingItem.sentences
                : [readingItem.text];
            const quizOptions = hasComprehension
                ? ExerciseRegistry.seededShuffle([...readingItem.comprehension.options], seed + 43)
                : [];
            reportAttemptLabel(ctx, `Đọc to: "${readingItem.storyTitle || readingItem.text.slice(0, 22)}"`);

            let phase = 'read'; // 'read' | 'quiz' (dành cho Góc Truyện Ngắn có câu hỏi đọc hiểu)
            let sentIdx = 0;
            let showAllSentences = !hasComprehension;
            let activeIdx = -1;
            let quizSolved = false;
            const tappedSet = new Set();

            function renderQuiz() {
                ctx.hideKeypad();
                const qText = readingItem.comprehension.question;
                ctx.setQuestionSpeech(`Câu hỏi đọc hiểu: ${qText}`);
                ctx.setFeedback(`🎯 Đọc hiểu truyện: ${qText}`, 'normal');

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[480px] flex flex-col items-center gap-2.5 px-1">
                        <div class="flex items-center justify-center gap-2 flex-wrap">
                            ${readingItem.storyTitle ? `<span class="text-xs font-bold px-3 py-0.5 rounded-full bg-[#FAF5FF] border border-[#C084FC] text-[#6B21A8]">📖 ${escapeH(readingItem.storyTitle)}</span>` : ''}
                            <button type="button" data-vn-qplay="1"
                                class="px-3 py-1 rounded-full bg-[#EFF6FF] border-2 border-[#60A5FA] text-[#1D4ED8] font-bold text-xs active:scale-95 transition">
                                🔊 Nghe câu hỏi
                            </button>
                            <button type="button" data-vn-back-story="1"
                                class="px-2.5 py-1 rounded-full bg-[#FFF7ED] border border-[#FDBA74] text-[#C2410C] font-bold text-xs active:scale-95 transition">
                                📖 Xem lại truyện
                            </button>
                        </div>

                        <div class="w-full bg-white border-[3px] border-[#A855F7] rounded-2xl px-4 py-2.5 text-center shadow-sm">
                            <div class="text-base sm:text-lg font-bold text-[#4C1D95] leading-snug">
                                ❓ ${escapeH(qText)}
                            </div>
                        </div>

                        <div class="w-full grid grid-cols-3 gap-2">
                            ${quizOptions.map((opt, idx) => {
                                const isHi = quizSolved && opt.isCorrect;
                                return `
                                    <button type="button" data-vn-qopt="${idx}"
                                        class="p-2 rounded-2xl border-[3px] flex flex-col items-center justify-center gap-1.5 shadow-sm transition active:scale-95 ${
                                            isHi
                                                ? 'bg-[#DCFCE7] border-[#22C55E] scale-105'
                                                : 'bg-white border-[#FFC2D4] hover:border-[#A855F7]'
                                        }">
                                        ${opt.artKey ? VnArt.renderIllustration(opt.artKey, 'w-14 h-14 sm:w-16 sm:h-16', { emojiClass: 'text-4xl' }) : ''}
                                        <span class="text-xs sm:text-sm font-bold text-center leading-tight ${isHi ? 'text-[#15803D]' : 'text-[#4A2538]'}">
                                            ${escapeH(opt.label)}
                                        </span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;

                const qPlay = ctx.stageEl.querySelector('[data-vn-qplay]');
                if (qPlay) qPlay.addEventListener('click', () => VnSpeech.speakText(qText, { manual: true }));

                const backBtn = ctx.stageEl.querySelector('[data-vn-back-story]');
                if (backBtn) backBtn.addEventListener('click', () => {
                    phase = 'read';
                    render();
                });

                ctx.stageEl.querySelectorAll('[data-vn-qopt]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const picked = quizOptions[Number(btn.dataset.vnQopt)];
                        if (!picked) return;
                        if (picked.isCorrect) {
                            quizSolved = true;
                            renderQuiz();
                            ctx.onSolved({
                                forceSkipTrace: true,
                                speech: `Đúng rồi! ${picked.label}! Bé đọc truyện và hiểu bài giỏi quá!`,
                                banner: `📖🌟 Chính xác! "${picked.label}" — Bé hiểu truyện thật siêu!`
                            });
                        } else {
                            ctx.onMistake({
                                banner: `📖 Hình như chưa phải "${picked.label}" đâu! Bé thử nhớ lại truyện (hoặc bấm "Xem lại truyện") nhé!`,
                                speech: `Chưa phải ${picked.label} đâu, bé thử chọn lại nhé!`,
                                wrongPickLabel: `chọn "${picked.label}"`,
                                wrongBtnEl: btn
                            });
                        }
                    });
                });

                ctx.setActionBar('');
            }

            function render() {
                if (hasComprehension && phase === 'quiz') {
                    renderQuiz();
                    return;
                }

                ctx.hideKeypad();
                const displayText = showAllSentences ? readingItem.text : (storySentences[sentIdx] || readingItem.text);
                const tokens = String(displayText || '').trim().split(/\s+/).filter(Boolean);
                const isLastSent = sentIdx >= storySentences.length - 1;

                if (hasComprehension) {
                    ctx.setQuestionSpeech(`Góc Truyện Ngắn: ${readingItem.storyTitle || 'Đọc truyện vui'}. Bé đọc từng câu rồi trả lời câu hỏi vui nhé!`);
                    ctx.setFeedback(`📖 ${readingItem.storyTitle || 'Đọc truyện'}: Bé đọc to câu trên màn hình (chạm chữ để nghe đánh vần)!`, 'normal');
                } else {
                    ctx.setQuestionSpeech('Phần đọc to cùng bố mẹ: Bé hãy đọc thành tiếng câu trên màn hình nhé! Nếu chữ nào khó, bé chạm vào chữ đó để máy đánh vần giúp.');
                    ctx.setFeedback('🎤 Bé đọc to cho bố mẹ nghe! Chạm vào bất kỳ chữ nào để máy đánh vần hỗ trợ nhé!', 'normal');
                }

                ctx.stageEl.innerHTML = `
                    <div class="w-full max-w-[480px] flex flex-col items-center gap-2 px-1">
                        <div class="flex items-center justify-center gap-1.5 flex-wrap">
                            ${readingItem.storyTitle ? `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FAF5FF] border border-[#C084FC] text-[#6B21A8]">📖 ${escapeH(readingItem.storyTitle)}</span>` : ''}
                            ${hasComprehension && !showAllSentences ? `<span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FEF3C7] border border-[#F59E0B] text-[#92400E]">Câu ${sentIdx + 1}/${storySentences.length}</span>` : ''}
                            ${readingItem.artKey ? VnArt.renderIllustration(readingItem.artKey, 'w-11 h-11', { emojiClass: 'text-3xl' }) : ''}
                            <button type="button" data-vn-read-all="1"
                                class="px-2.5 py-1 rounded-full bg-[#EFF6FF] border-2 border-[#60A5FA] text-[#1D4ED8] font-bold text-xs active:scale-95 transition">
                                🔊 ${showAllSentences ? 'Máy đọc mẫu' : 'Đọc câu này'}
                            </button>
                            ${hasComprehension && storySentences.length > 1 ? `
                                <button type="button" data-vn-toggle-full="1"
                                    class="px-2.5 py-1 rounded-full bg-[#F8FAFC] border border-[#CBD5E1] text-[#475569] font-bold text-[11px] active:scale-95 transition">
                                    ${showAllSentences ? '📑 Từng câu' : '📄 Cả truyện'}
                                </button>
                            ` : ''}
                        </div>

                        <div class="w-full bg-white border-[3px] border-[#F472B6] rounded-2xl p-3 flex flex-wrap items-center justify-center gap-1.5 shadow-sm max-h-[168px] overflow-y-auto">
                            ${tokens.map((tok, idx) => {
                                const tokKey = `${showAllSentences ? 'all' : sentIdx}_${idx}`;
                                const isCur = idx === activeIdx;
                                const isRead = tappedSet.has(tokKey);
                                return `
                                    <button type="button" data-vn-tok="${idx}"
                                        class="px-2.5 py-1 rounded-xl border-2 ${showAllSentences && fullTokens.length > 26 ? 'text-base sm:text-lg' : 'text-xl sm:text-2xl'} font-bold transition active:scale-95 ${
                                            isCur
                                                ? 'bg-[#FEF08A] border-[#CA8A04] scale-105 shadow-md'
                                                : (isRead ? 'bg-[#ECFDF5] border-[#34D399]' : 'bg-[#FFF9FB] border-[#FBCFE8] hover:border-[#F472B6]')
                                        }">
                                        ${VnArt.formatColoredSyllableHTML(tok, { rimeMode })}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                        <div class="text-[10px] sm:text-[11px] font-semibold text-[#8A5A70]">
                            💡 Chạm bất kỳ chữ nào để nghe máy đánh vần chi tiết${rimeMode ? ' (Phụ âm xanh • Vần đỏ)' : ''}
                        </div>
                    </div>
                `;

                const allBtn = ctx.stageEl.querySelector('[data-vn-read-all]');
                if (allBtn) {
                    allBtn.addEventListener('click', () => {
                        VnSpeech.speakText(displayText, { manual: true });
                    });
                }

                const toggleFullBtn = ctx.stageEl.querySelector('[data-vn-toggle-full]');
                if (toggleFullBtn) {
                    toggleFullBtn.addEventListener('click', () => {
                        showAllSentences = !showAllSentences;
                        activeIdx = -1;
                        render();
                    });
                }

                ctx.stageEl.querySelectorAll('[data-vn-tok]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const idx = Number(btn.dataset.vnTok);
                        const tokKey = `${showAllSentences ? 'all' : sentIdx}_${idx}`;
                        activeIdx = idx;
                        tappedSet.add(tokKey);
                        SoundFX.playCountChime((idx % 10) + 1);
                        render();
                        VnSpeech.spellWordOnTap(tokens[idx], {
                            onDone() {
                                if (activeIdx === idx) {
                                    activeIdx = -1;
                                    render();
                                }
                            }
                        });
                    });
                });

                if (hasComprehension) {
                    const hasAssessCat = Boolean(ctx.task && ctx.task.assessmentCat);
                    ctx.setActionBar(`
                        <div class="flex items-center justify-center gap-2 flex-wrap">
                            ${!showAllSentences && sentIdx > 0 ? `
                                <button type="button" data-act="storyPrev"
                                    class="px-3 py-2 rounded-2xl bg-white border-2 border-[#CBD5E1] text-[#475569] font-bold text-xs sm:text-sm active:scale-95 transition">
                                    ◀ Câu trước
                                </button>
                            ` : ''}
                            ${!showAllSentences && !isLastSent ? `
                                <button type="button" data-act="storyNext"
                                    class="btn-candy-green px-4 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                                    ➡️ Câu tiếp (${sentIdx + 2}/${storySentences.length})
                                </button>
                                <button type="button" data-act="storyQuiz"
                                    class="px-3 py-2 rounded-2xl bg-[#FAF5FF] border-2 border-[#C084FC] text-[#6B21A8] font-bold text-xs sm:text-sm active:scale-95 transition">
                                    🎯 Trả lời câu hỏi
                                </button>
                            ` : `
                                <button type="button" data-act="storyQuiz"
                                    class="btn-candy-green px-5 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                                    🎯 Đọc xong — Trả lời câu hỏi Đọc hiểu!
                                </button>
                            `}
                            ${hasAssessCat ? `
                                <button type="button" data-act="storyNeed"
                                    class="px-3 py-2 rounded-2xl bg-[#FFF7ED] border-2 border-[#FB923C] text-[#C2410C] font-bold text-xs sm:text-sm active:scale-95 transition">
                                    🟠 Cần luyện đọc thêm
                                </button>
                            ` : ''}
                        </div>
                    `, (bar) => {
                        const prevB = bar.querySelector('[data-act="storyPrev"]');
                        const nextB = bar.querySelector('[data-act="storyNext"]');
                        const quizB = bar.querySelector('[data-act="storyQuiz"]');
                        const needB = bar.querySelector('[data-act="storyNeed"]');
                        if (prevB) prevB.addEventListener('click', () => {
                            if (sentIdx > 0) { sentIdx--; activeIdx = -1; SoundFX.playCountChime(3); render(); }
                        });
                        if (nextB) nextB.addEventListener('click', () => {
                            if (sentIdx < storySentences.length - 1) { sentIdx++; activeIdx = -1; SoundFX.playCountChime(5); render(); }
                        });
                        if (quizB) quizB.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            SoundFX.playCountChime(7);
                            phase = 'quiz';
                            render();
                        });
                        if (needB) needB.addEventListener('click', () => {
                            if (!ctx.canInteract()) return;
                            const catKey = ctx.task && ctx.task.assessmentCat;
                            if (catKey && typeof state !== 'undefined' && Array.isArray(state.assessmentWeakSet) && !state.assessmentWeakSet.includes(catKey)) {
                                state.assessmentWeakSet.push(catKey);
                            }
                            ctx.onSolved({
                                forceSkipTrace: true,
                                speech: 'Đã ghi nhận phần đọc truyện để bé luyện thêm nhé! Mình đi tiếp nào!',
                                banner: '🟠 Đã ghi nhận cần luyện đọc truyện thêm! Mình sang chặng tiếp nhé!',
                                delayMs: 1100
                            });
                        });
                    });
                    return;
                }

                ctx.setActionBar(`
                    <div class="flex items-center justify-center gap-2 flex-wrap">
                        <button type="button" data-act="vnReadNeed"
                            class="px-3.5 py-2 rounded-2xl bg-[#FFF7ED] border-2 border-[#FB923C] text-[#C2410C] font-bold text-xs sm:text-sm active:scale-95 transition">
                            🟠 Cần luyện thêm
                        </button>
                        <button type="button" data-act="vnReadPass"
                            class="btn-candy-green px-4 py-2 rounded-2xl text-white font-bold text-xs sm:text-sm">
                            ✅ Bé đọc tốt!
                        </button>
                    </div>
                `, (bar) => {
                    const needBtn = bar.querySelector('[data-act="vnReadNeed"]');
                    const passBtn = bar.querySelector('[data-act="vnReadPass"]');
                    if (needBtn) needBtn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        const catKey = ctx.task && ctx.task.assessmentCat;
                        if (catKey && typeof state !== 'undefined' && Array.isArray(state.assessmentWeakSet) && !state.assessmentWeakSet.includes(catKey)) {
                            state.assessmentWeakSet.push(catKey);
                        }
                        ctx.onSolved({
                            forceSkipTrace: true,
                            speech: 'Đã ghi nhận phần đọc to để bé luyện thêm nhé! Mình đi tiếp nào!',
                            banner: '🟠 Đã ghi nhận cần luyện đọc thêm! Mình sang chặng tiếp nhé!',
                            delayMs: 1100
                        });
                    });
                    if (passBtn) passBtn.addEventListener('click', () => {
                        if (!ctx.canInteract()) return;
                        ctx.onSolved({
                            forceSkipTrace: true,
                            speech: 'Hoan hô! Bé đọc tiếng Việt to rõ và giỏi quá!',
                            banner: '🎤🌟 Xuất sắc! Bé đọc to thật trôi chảy!',
                            delayMs: 1100
                        });
                    });
                });
            }

            return {
                render,
                destroy() { VnSpeech.stop(); }
            };
        }
    });
})();
