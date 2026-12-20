/* =========================================================================
 * LƯU TRỮ TIẾN ĐỘ & CÀI ĐẶT LỘ TRÌNH MATH K (localStorage — an toàn fallback)
 * ========================================================================= */
const MathKProgress = (function () {
    const STORAGE_KEY = 'mathk_progress_v1';

    function createDefaultData() {
        return {
            version: 1,
            prefs: {
                adventureTracingEnabled: true,
                coinLocale: 'vn_fantasy',
                showEnglishTerms: false,
                lastTab: 'roadmap',
                lastSelectedStageId: 'u1_s1',
                lastSelectedUnit: 1,
                activeSubject: 'math',
                vnLastTab: 'roadmap',
                vnLastSelectedUnit: 1,
                vnLastSelectedStageId: 'vn_u1_s1',
                vnSilentReadMode: false,
                vnTracingEnabled: true,
                vnFreeScope: 'vowels_tones'
            },
            stages: {},
            assessments: {
                u1_assess: { passed: false, weakKeys: [], additionalCleared: false, lastPlayedAt: null },
                u2_assess: { passed: false, weakKeys: [], additionalCleared: false, lastPlayedAt: null },
                u3_assess: { passed: false, weakKeys: [], additionalCleared: false, lastPlayedAt: null },
                vn_u1_assess: { passed: false, weakKeys: [], additionalCleared: false, lastPlayedAt: null },
                vn_u2_assess: { passed: false, weakKeys: [], additionalCleared: false, lastPlayedAt: null },
                vn_u3_assess: { passed: false, weakKeys: [], additionalCleared: false, lastPlayedAt: null },
                vn_u4_assess: { passed: false, weakKeys: [], additionalCleared: false, lastPlayedAt: null }
            }
        };
    }

    let cache = null;

    function load() {
        if (cache) return cache;
        const defaults = createDefaultData();
        try {
            const raw = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
            if (!raw) {
                cache = defaults;
                return cache;
            }
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') {
                cache = defaults;
                return cache;
            }
            const mergedAssessments = {};
            Object.keys(defaults.assessments).forEach(k => {
                mergedAssessments[k] = {
                    ...defaults.assessments[k],
                    ...((parsed.assessments && parsed.assessments[k]) || {})
                };
            });
            cache = {
                version: 1,
                prefs: { ...defaults.prefs, ...(parsed.prefs || {}) },
                stages: { ...(parsed.stages || {}) },
                assessments: mergedAssessments
            };
            return cache;
        } catch (_) {
            cache = defaults;
            return cache;
        }
    }

    function save() {
        const data = load();
        try {
            if (window.localStorage) {
                window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            }
        } catch (_) {
            // Trình duyệt chặn storage hoặc chế độ ẩn danh — tiếp tục dùng cache trong RAM
        }
    }

    function getPref(key, fallback) {
        const data = load();
        return (data.prefs && data.prefs[key] !== undefined) ? data.prefs[key] : fallback;
    }

    function setPref(key, val) {
        const data = load();
        data.prefs[key] = val;
        save();
    }

    function getStageProgress(stageId) {
        const data = load();
        const cur = data.stages[stageId];
        if (!cur) {
            return { completed: false, bestStars: 0, plays: 0, lastPlayedAt: null };
        }
        return {
            completed: Boolean(cur.completed),
            bestStars: Number(cur.bestStars) || 0,
            plays: Number(cur.plays) || 0,
            lastPlayedAt: cur.lastPlayedAt || null
        };
    }

    function recordStageResult(stageId, { completed = true, starRating = 3 } = {}) {
        if (!stageId) return;
        const data = load();
        const prev = getStageProgress(stageId);
        const clampedRating = Math.max(0, Math.min(3, Number(starRating) || 0));
        data.stages[stageId] = {
            completed: prev.completed || Boolean(completed),
            bestStars: Math.max(prev.bestStars, clampedRating),
            plays: prev.plays + 1,
            lastPlayedAt: Date.now()
        };
        save();
        return data.stages[stageId];
    }

    function getAssessmentResult(assessId) {
        const data = load();
        const cur = data.assessments[assessId];
        if (!cur) {
            return { passed: false, weakKeys: [], additionalCleared: false, lastPlayedAt: null };
        }
        return {
            passed: Boolean(cur.passed),
            weakKeys: Array.isArray(cur.weakKeys) ? [...cur.weakKeys] : [],
            additionalCleared: Boolean(cur.additionalCleared),
            lastPlayedAt: cur.lastPlayedAt || null
        };
    }

    function recordAssessmentResult(assessId, { passed = false, weakKeys = [], additionalCleared = false } = {}) {
        if (!assessId) return;
        const data = load();
        const prev = getAssessmentResult(assessId);
        const cleanWeak = Array.isArray(weakKeys)
            ? [...new Set(weakKeys.filter(Boolean))]
            : [];
        data.assessments[assessId] = {
            passed: Boolean(passed) || (prev.passed && cleanWeak.length === 0),
            weakKeys: cleanWeak,
            additionalCleared: Boolean(additionalCleared),
            lastPlayedAt: Date.now()
        };
        if (passed || (additionalCleared && cleanWeak.length === 0)) {
            recordStageResult(assessId, { completed: true, starRating: cleanWeak.length === 0 ? 3 : 2 });
        } else {
            recordStageResult(assessId, { completed: false, starRating: 1 });
        }
        save();
        return data.assessments[assessId];
    }

    function getRecommendedStageId(stageList) {
        if (!Array.isArray(stageList) || !stageList.length) return 'u1_s1';
        for (let i = 0; i < stageList.length; i++) {
            const st = stageList[i];
            if (!st || st.comingSoon) continue;
            const prog = getStageProgress(st.id);
            if (!prog.completed) return st.id;
        }
        const available = stageList.filter(s => s && !s.comingSoon);
        return available.length ? available[available.length - 1].id : stageList[0].id;
    }

    return {
        STORAGE_KEY,
        load,
        save,
        getPref,
        setPref,
        getStageProgress,
        recordStageResult,
        getAssessmentResult,
        recordAssessmentResult,
        getRecommendedStageId
    };
})();
