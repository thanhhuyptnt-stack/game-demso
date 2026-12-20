/* =========================================================================
 * EXERCISE REGISTRY & CONTEXT ADAPTER (VIẾT 1 LẦN -> CHẠY CẢ VỀ LÂU ĐÀI & ĐỐI KHÁNG)
 * ========================================================================= */
const ExerciseRegistry = (function () {
    const modes = new Map();
    const order = [];

    function register(def) {
        if (!def || !def.key || typeof def.createInstance !== 'function') {
            console.warn('[ExerciseRegistry] Invalid mode definition:', def);
            return;
        }
        const normalized = {
            key: def.key,
            subject: def.subject || 'math', // 'math' | 'vn'
            unit: def.unit || 1,
            stages: Array.isArray(def.stages) ? [...def.stages] : [2],
            icon: def.icon || '✨',
            shortTag: def.shortTag || `${def.icon || '✨'} ${def.title || def.key}`,
            title: def.title || def.key,
            subtitle: def.subtitle || '',
            desc: def.desc || def.subtitle || '',
            tracePolicy: def.tracePolicy || 'auto', // 'auto' | 'optional_target' | 'skip'
            duelReady: def.duelReady !== undefined ? def.duelReady : true, // true | 'compact' | false
            aiComplexity: Number(def.aiComplexity) || 2,
            isBonus: Boolean(def.isBonus),
            hiddenFromFreePick: Boolean(def.hiddenFromFreePick),
            createInstance: def.createInstance
        };

        modes.set(normalized.key, normalized);
        if (!order.includes(normalized.key)) {
            order.push(normalized.key);
        }

        // Đồng bộ tự động sang EXERCISE_MODES (giữ CONCRETE_EXERCISE_KEYS thuần Toán Math K 100%)
        if (typeof EXERCISE_MODES !== 'undefined') {
            EXERCISE_MODES[normalized.key] = {
                key: normalized.key,
                subject: normalized.subject,
                unit: normalized.unit,
                stages: normalized.stages,
                icon: normalized.icon,
                shortTag: normalized.shortTag,
                title: normalized.title,
                subtitle: normalized.subtitle,
                desc: normalized.desc,
                tracePolicy: normalized.tracePolicy,
                duelReady: normalized.duelReady,
                aiComplexity: normalized.aiComplexity,
                isBonus: normalized.isBonus,
                hiddenFromFreePick: normalized.hiddenFromFreePick
            };
        }
        if (
            normalized.subject === 'math' &&
            typeof CONCRETE_EXERCISE_KEYS !== 'undefined' &&
            !normalized.hiddenFromFreePick &&
            !CONCRETE_EXERCISE_KEYS.includes(normalized.key)
        ) {
            CONCRETE_EXERCISE_KEYS.push(normalized.key);
        }
    }

    function has(key) {
        return modes.has(key);
    }

    function get(key) {
        return modes.get(key) || null;
    }

    function getAll() {
        return order.map(k => modes.get(k)).filter(Boolean);
    }

    function getBySubject(subject = 'math') {
        return getAll().filter(m => (m.subject || 'math') === subject);
    }

    function getFreePickKeysBySubject(subject = 'math') {
        if (subject === 'vn') {
            return getBySubject('vn').filter(m => !m.hiddenFromFreePick).map(m => m.key);
        }
        return typeof CONCRETE_EXERCISE_KEYS !== 'undefined' ? [...CONCRETE_EXERCISE_KEYS] : [];
    }

    function getDuelReadyKeysBySubject(subject = 'math') {
        return getFreePickKeysBySubject(subject).filter(k => isDuelReady(k));
    }

    function normalizeModesForSubject(inputModes, subject = 'math') {
        const universe = getFreePickKeysBySubject(subject);
        if (!universe.length) return [];
        if (typeof inputModes === 'string') {
            if (inputModes === 'mixed') return [...universe];
            if (universe.includes(inputModes)) return [inputModes];
        }
        if (!Array.isArray(inputModes) || !inputModes.length) {
            return [...universe];
        }
        const validSet = new Set(inputModes.filter(k => universe.includes(k)));
        if (!validSet.size) return [...universe];
        return universe.filter(k => validSet.has(k));
    }

    function getByUnit(unit) {
        return getAll().filter(m => m.unit === unit);
    }

    function getTracePolicy(modeKey) {
        if (modes.has(modeKey)) {
            return modes.get(modeKey).tracePolicy || 'auto';
        }
        if (typeof EXERCISE_MODES !== 'undefined' && EXERCISE_MODES[modeKey] && EXERCISE_MODES[modeKey].tracePolicy) {
            return EXERCISE_MODES[modeKey].tracePolicy;
        }
        return 'auto';
    }

    function isDuelReady(modeKey) {
        if (modes.has(modeKey)) {
            return modes.get(modeKey).duelReady !== false;
        }
        if (typeof EXERCISE_MODES !== 'undefined' && EXERCISE_MODES[modeKey]) {
            return EXERCISE_MODES[modeKey].duelReady !== false;
        }
        return true;
    }

    function getAIComplexity(modeKey) {
        if (modes.has(modeKey)) {
            return modes.get(modeKey).aiComplexity || 2;
        }
        return 2;
    }

    function shouldTraceForResult(modeKey, answerNum, tracingEnabled) {
        if (!tracingEnabled) return false;
        const policy = getTracePolicy(modeKey);
        if (policy === 'skip') return false;
        if (policy === 'vn_letter') {
            return typeof isTraceableVnLetter === 'function' && isTraceableVnLetter(answerNum);
        }
        const n = Number(answerNum);
        return Number.isInteger(n) && n >= 0 && n <= 20;
    }

    // Sinh bộ lựa chọn thông minh (4–6 nút gọn đẹp cho màn hình nhỏ khi dải số lớn tới 0–20)
    function buildSmartChoices(correctNum, poolNums = null, maxChoices = 5, minVal = 0, maxVal = 20) {
        const target = Number(correctNum);
        const safePool = Array.isArray(poolNums) && poolNums.length
            ? [...new Set(poolNums.map(Number).filter(n => Number.isFinite(n)))]
            : [];
        if (safePool.length > 0 && safePool.length <= maxChoices && safePool.includes(target)) {
            return [...safePool].sort((a, b) => a - b);
        }

        const picked = new Set([target]);
        const candidates = [];

        // Ưu tiên các số lân cận dễ nhầm (+/-1, +/-2, +/-3) trước
        const offsets = [-1, 1, -2, 2, -3, 3, -4, 4, 5, -5, 10, -10];
        offsets.forEach(off => {
            const v = target + off;
            if (v >= minVal && v <= maxVal && v !== target) {
                if (!safePool.length || safePool.includes(v)) {
                    candidates.push(v);
                }
            }
        });
        safePool.forEach(v => {
            if (v !== target && !candidates.includes(v)) candidates.push(v);
        });
        for (let v = minVal; v <= maxVal; v++) {
            if (v !== target && !candidates.includes(v)) candidates.push(v);
        }

        for (let i = 0; i < candidates.length && picked.size < maxChoices; i++) {
            picked.add(candidates[i]);
        }
        return Array.from(picked).sort((a, b) => a - b);
    }

    function createRng(seed) {
        let s = ((Number(seed) || 1) * 1664525 + 1013904223) >>> 0;
        return function () {
            s = (s * 1664525 + 1013904223) >>> 0;
            return s / 4294967296;
        };
    }

    function seededShuffle(arr, seed) {
        const out = [...arr];
        const rand = createRng(seed);
        for (let i = out.length - 1; i > 0; i--) {
            const j = Math.floor(rand() * (i + 1));
            [out[i], out[j]] = [out[j], out[i]];
        }
        return out;
    }

    function escapeHTML(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // Dựng bàn phím số chung cho cả Adventure và Duel (hỗ trợ singleAnswerMode & smart choices)
    function renderManagedKeypad(ctx, numbers, onPickFn) {
        if (!ctx.keypadEl) return;
        const cleanNums = Array.isArray(numbers) ? numbers : [];
        if (ctx.scope === 'adventure') {
            const keypadSec = document.getElementById('numberCardsSection');
            if (keypadSec) keypadSec.classList.remove('hidden');
            const isSingle = Boolean(ctx.singleAnswerMode);
            const layout = typeof getKeypadLayoutClasses === 'function'
                ? getKeypadLayoutClasses(cleanNums.length)
                : { gridClass: 'grid-cols-5 gap-2', cardSizeClass: 'h-12 text-2xl' };

            ctx.keypadEl.dataset.level = isSingle ? 'single' : 'registry';
            ctx.keypadEl.dataset.count = String(cleanNums.length);
            ctx.keypadEl.dataset.singleAnswer = isSingle ? 'true' : 'false';
            ctx.keypadEl.className = `grid ${layout.gridClass}`;
            ctx.keypadEl.innerHTML = '';

            cleanNums.forEach(n => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.id = `numCard_${n}`;
                if (isSingle) {
                    btn.className = `num-card single-answer-card font-num ${layout.cardSizeClass} rounded-2xl flex items-center justify-center gap-2.5 text-[#1D4ED8]`;
                    btn.innerHTML = `<span class="single-answer-num leading-none">${n}</span><span class="single-answer-hint text-xs sm:text-sm font-bold text-[#1E40AF] bg-[#DBEAFE] border border-[#93C5FD] px-2.5 py-0.5 rounded-xl whitespace-nowrap">✍️ Xem &amp; tiếp</span>`;
                } else {
                    btn.className = `num-card text-[#6D2E46] font-num ${layout.cardSizeClass} rounded-2xl flex items-center justify-center`;
                    btn.innerHTML = `<span>${n}</span>`;
                }
                btn.addEventListener('click', () => {
                    if (!ctx.canInteract() || btn.disabled) return;
                    onPickFn(n, btn);
                });
                ctx.keypadEl.appendChild(btn);
            });
        } else {
            const side = ctx.side;
            const sec = document.getElementById(`duelKeypadSec_${side}`);
            if (sec) sec.classList.remove('hidden');
            const cols = cleanNums.length <= 5 ? Math.max(1, cleanNums.length) : 5;
            ctx.keypadEl.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
            ctx.keypadEl.innerHTML = '';

            cleanNums.forEach(n => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.id = `duelKey_${side}_${n}`;
                btn.className = `duel-num-key font-num ${cleanNums.length > 5 ? 'duel-key-compact' : ''}`;
                btn.textContent = String(n);
                btn.addEventListener('click', () => {
                    if (!ctx.canInteract() || btn.disabled) return;
                    onPickFn(n, btn);
                });
                ctx.keypadEl.appendChild(btn);
            });
        }
    }

    // Adapter chạy trong chế độ Về Lâu Đài (Adventure)
    function mountAdventure(task, customBannerMsg = null) {
        const def = get(task.modeKey);
        if (!def) return null;

        const stageEl = document.getElementById('exerciseStageArea');
        const keypadEl = document.getElementById('numberCardsContainer');
        const keypadSec = document.getElementById('numberCardsSection');
        const actionEl = document.getElementById('customActionSection');
        const cfg = typeof getActiveLevelConfig === 'function' ? getActiveLevelConfig() : { numbers: [1, 2, 3, 4, 5] };

        // Dọn controller cũ nếu có
        if (state.activeExercise && state.activeExercise.registryCtrl && typeof state.activeExercise.registryCtrl.destroy === 'function') {
            try { state.activeExercise.registryCtrl.destroy(); } catch (_) {}
        }

        if (stageEl) stageEl.innerHTML = '';
        if (actionEl) {
            actionEl.innerHTML = '';
            actionEl.classList.add('hidden');
        }
        if (keypadSec) keypadSec.classList.add('hidden');

        let solvedFlag = false;
        let usesManagedKeypad = false;
        let currentAnswerNum = task.num;
        let firstBannerApplied = false;

        const ctx = {
            scope: 'adventure',
            side: 'adventure',
            subject: def.subject || 'math',
            compact: false,
            stageEl,
            keypadEl,
            actionEl,
            task,
            levelNumbers: [...cfg.numbers],
            singleAnswerMode: Boolean(state.singleAnswerMode),
            vnSilentReadMode: Boolean(state.vnSilentReadMode),
            vnFreeScope: (task && task.vnScope) || state.vnFreeScope || 'vowels_tones',
            vnCustomSymbols: (task && task.vnCustomSymbols) || state.vnCustomSymbols || [],
            showEnglishTerms: Boolean(typeof MathKProgress !== 'undefined' && MathKProgress.getPref('showEnglishTerms', false)),
            setAttemptLabel(label) {
                if (label && state.activeAttemptRecord) {
                    state.activeAttemptRecord.itemLabel = String(label);
                }
            },
            canInteract() {
                return !solvedFlag && !state.isTransitioning && state.stepPhase === 'count' && state.queue.length > 0;
            },
            setFeedback(message, tone = 'normal') {
                if (!firstBannerApplied && customBannerMsg) {
                    firstBannerApplied = true;
                    setFeedback(customBannerMsg, 'encourage');
                    return;
                }
                firstBannerApplied = true;
                setFeedback(message, tone);
            },
            setQuestionSpeech(text) {
                state.currentQuestionSpeech = text || '';
            },
            setAnswerNum(n) {
                currentAnswerNum = n;
                if (state.activeExercise) state.activeExercise.answerNum = n;
            },
            setKeypad(nums, onPickFn) {
                usesManagedKeypad = true;
                if (state.activeExercise) state.activeExercise.usesNumberKeypad = true;
                renderManagedKeypad(ctx, nums, onPickFn);
            },
            hideKeypad() {
                usesManagedKeypad = false;
                if (state.activeExercise) state.activeExercise.usesNumberKeypad = false;
                if (keypadSec) keypadSec.classList.add('hidden');
            },
            setActionBar(html, bindFn) {
                if (!actionEl) return;
                if (html) {
                    actionEl.innerHTML = html;
                    actionEl.classList.remove('hidden');
                    if (state.activeExercise) {
                        state.activeExercise.usesCustomActionBar = true;
                        state.activeExercise.actionBarHTML = html;
                    }
                    if (typeof bindFn === 'function') bindFn(actionEl);
                } else {
                    actionEl.innerHTML = '';
                    actionEl.classList.add('hidden');
                    if (state.activeExercise) {
                        state.activeExercise.usesCustomActionBar = false;
                        state.activeExercise.actionBarHTML = '';
                    }
                }
            },
            onSolved({ answerNum, traceTarget, speech, banner, delayMs, forceSkipTrace } = {}) {
                if (solvedFlag || state.isTransitioning) return;
                solvedFlag = true;
                const finalNum = answerNum !== undefined ? answerNum : currentAnswerNum;
                if (state.activeExercise) state.activeExercise.answerNum = finalNum;
                if (state.queue[0]) {
                    const activeT = typeof getActiveStageExerciseTask === 'function' ? getActiveStageExerciseTask(state.queue[0]) : state.queue[0];
                    if (activeT && Number.isInteger(Number(finalNum))) {
                        activeT.resolvedAnswerNum = Number(finalNum);
                    }
                }
                completeInteractiveStage(
                    speech || `Đúng rồi! Bé giỏi quá!`,
                    banner || `🌟 Tuyệt vời! Bé trả lời chính xác rồi!`,
                    delayMs !== undefined ? delayMs : 1900,
                    {
                        answerNum: finalNum,
                        traceTarget: traceTarget || null,
                        forceSkipTrace: Boolean(forceSkipTrace),
                        modeKey: def.key
                    }
                );
            },
            onMistake({ banner, speech, wrongPickLabel, wrongBtnEl } = {}) {
                if (solvedFlag || state.isTransitioning) return;
                if (wrongBtnEl) {
                    wrongBtnEl.classList.add('wrong-pick');
                    setTimeout(() => wrongBtnEl.classList.remove('wrong-pick'), 520);
                }
                registerExerciseMistake(
                    banner || 'Chưa đúng rồi! Bé quan sát kĩ lại rồi thử nhé!',
                    speech || 'Chưa đúng rồi, bé nhìn kĩ lại nhé!',
                    { wrongPickLabel: wrongPickLabel || 'chọn nhầm' }
                );
            }
        };

        state.activeExercise = {
            modeKey: def.key,
            isRegistryMode: true,
            usesNumberKeypad: false,
            usesCustomActionBar: false,
            actionBarHTML: '',
            answerNum: currentAnswerNum,
            tracePolicy: def.tracePolicy,
            registryCtrl: null
        };

        const ctrl = def.createInstance(ctx);
        state.activeExercise.registryCtrl = ctrl;
        if (ctrl && typeof ctrl.render === 'function') {
            ctrl.render();
        }
        if (usesManagedKeypad && keypadSec) {
            keypadSec.classList.remove('hidden');
        }
        return ctrl;
    }

    // Adapter chạy trong chế độ Đối Kháng chia đôi màn hình (Duel)
    function mountDuel(duelMode, side, task) {
        const def = get(task.modeKey);
        if (!def) return null;

        const pane = duelMode.panes[side];
        const stageEl = document.getElementById(`duelStage_${side}`);
        const keypadEl = document.getElementById(`duelKeypadGrid_${side}`);
        const keypadSec = document.getElementById(`duelKeypadSec_${side}`);
        const actionEl = document.getElementById(`duelActionSec_${side}`);

        if (pane.registryCtrl && typeof pane.registryCtrl.destroy === 'function') {
            try { pane.registryCtrl.destroy(); } catch (_) {}
        }
        pane.registryCtrl = null;

        if (stageEl) stageEl.innerHTML = '';
        if (keypadEl) keypadEl.innerHTML = '';
        if (keypadSec) keypadSec.classList.add('hidden');
        if (actionEl) {
            actionEl.innerHTML = '';
            actionEl.classList.add('hidden');
        }

        let solvedFlag = false;
        let currentAnswerNum = task.num;
        let usesManagedKeypad = false;

        const ctx = {
            scope: `duel-${side}`,
            side,
            subject: def.subject || 'math',
            battleFormat: duelMode.settings ? duelMode.settings.battleFormat : 'parallel',
            compact: true,
            stageEl,
            keypadEl,
            actionEl,
            task,
            levelNumbers: Array.isArray(task.levelNumbers) ? [...task.levelNumbers] : duelMode.getLevelNumbers(),
            singleAnswerMode: false,
            vnSilentReadMode: Boolean(duelMode.settings && duelMode.settings.vnSilentReadMode),
            vnAutoSpeakAllowed: Boolean(duelMode.settings && duelMode.settings.battleFormat !== 'parallel'),
            vnFreeScope: (task && task.vnScope) || (duelMode.settings && duelMode.settings.vnFreeScope) || 'vowels_tones',
            vnCustomSymbols: (task && task.vnCustomSymbols) || (duelMode.settings && duelMode.settings.vnCustomSymbols) || [],
            showEnglishTerms: Boolean(typeof MathKProgress !== 'undefined' && MathKProgress.getPref('showEnglishTerms', false)),
            canInteract() {
                return !solvedFlag && duelMode.canSideInteract(side);
            },
            setFeedback(message, tone = 'normal') {
                duelMode.setPaneFeedback(side, message, tone === 'encourage' ? 'encourage' : (tone === 'success' ? 'success' : 'normal'));
            },
            setQuestionSpeech(text) {
                pane.speechText = text || '';
            },
            setAnswerNum(n) {
                currentAnswerNum = n;
                if (pane.ex) pane.ex.answerNum = n;
            },
            setKeypad(nums, onPickFn) {
                usesManagedKeypad = true;
                if (pane.ex) pane.ex.usesNumberKeypad = true;
                renderManagedKeypad(ctx, nums, onPickFn);
            },
            hideKeypad() {
                usesManagedKeypad = false;
                if (pane.ex) pane.ex.usesNumberKeypad = false;
                if (keypadSec) keypadSec.classList.add('hidden');
            },
            setActionBar(html, bindFn) {
                if (!actionEl) return;
                if (html) {
                    actionEl.innerHTML = html;
                    actionEl.classList.remove('hidden');
                    if (pane.ex) {
                        pane.ex.usesCustomActionBar = true;
                        pane.ex.actionBarHTML = html;
                        pane.ex.managedActionBar = true;
                    }
                    if (typeof bindFn === 'function') bindFn(actionEl);
                } else {
                    actionEl.innerHTML = '';
                    actionEl.classList.add('hidden');
                    if (pane.ex) {
                        pane.ex.usesCustomActionBar = false;
                        pane.ex.actionBarHTML = '';
                    }
                }
            },
            onSolved({ answerNum, banner } = {}) {
                if (solvedFlag) return;
                solvedFlag = true;
                const finalNum = answerNum !== undefined ? answerNum : currentAnswerNum;
                if (pane.ex) pane.ex.answerNum = finalNum;
                duelMode.onExerciseSolved(side, banner || '🌟 Chính xác! Tung phép!', {
                    answerNum: finalNum,
                    tracePolicy: def.tracePolicy
                });
            },
            onMistake({ banner, wrongBtnEl } = {}) {
                if (solvedFlag) return;
                if (wrongBtnEl) {
                    wrongBtnEl.classList.add('duel-key-wrong');
                    setTimeout(() => wrongBtnEl.classList.remove('duel-key-wrong'), 480);
                }
                duelMode.onExerciseMistake(side, banner || '😊 Chưa đúng rồi, nhìn kĩ lại nhé!');
            }
        };

        pane.ex = {
            modeKey: def.key,
            isRegistryMode: true,
            usesNumberKeypad: false,
            managedKeypad: true,
            usesCustomActionBar: false,
            managedActionBar: true,
            actionBarHTML: '',
            answerNum: currentAnswerNum,
            tracePolicy: def.tracePolicy,
            aiComplexity: def.aiComplexity
        };

        const ctrl = def.createInstance(ctx);
        pane.registryCtrl = ctrl;
        if (ctrl && typeof ctrl.render === 'function') {
            ctrl.render();
        }
        if (usesManagedKeypad && keypadSec) {
            keypadSec.classList.remove('hidden');
        }
        return ctrl;
    }

    return {
        register,
        has,
        get,
        getAll,
        getBySubject,
        getFreePickKeysBySubject,
        getDuelReadyKeysBySubject,
        normalizeModesForSubject,
        getByUnit,
        getTracePolicy,
        isDuelReady,
        getAIComplexity,
        shouldTraceForResult,
        buildSmartChoices,
        createRng,
        seededShuffle,
        escapeHTML,
        mountAdventure,
        mountDuel
    };
})();
