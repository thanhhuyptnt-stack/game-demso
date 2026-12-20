/* =========================================================================
 * 5. KHUNG CẢNH ĐƯỜNG ĐÁ VÀNG, BỘ NHÂN VẬT ĐỒNG HÀNH & CHỦ ĐỀ MÀU SẮC
 * ========================================================================= */
function renderSceneryPropsSVG(charKey = state.characterKey) {
    const propsGroup = document.getElementById('sceneryPropsLayer');
    if (!propsGroup) return;
    const isPrince = charKey === 'prince_dog';
    const treePrimary = isPrince ? '#3B82F6' : '#ff5c8a';
    const flowerPrimary = isPrince ? '#2563EB' : '#ff3b6b';
    const flowerSecondary = isPrince ? '#F59E0B' : '#ff5c8a';

    let propsHTML = '';
    for (let i = 0; i < 10; i++) {
        const bx = i * 130;
        const treeColor = i % 2 === 0 ? treePrimary : '#FFD166';
        propsHTML += `
            <g class="scenery-prop" data-base="${bx}" transform="translate(${bx}, 80)">
                <rect x="14" y="20" width="5.5" height="20" rx="2" fill="#B07D62"/>
                <circle cx="16.8" cy="14" r="13.5" fill="${treeColor}" stroke="#FFF" stroke-width="2"/>
                <circle cx="52" cy="33" r="4.8" fill="#FFF"/>
                <circle cx="52" cy="33" r="2.1" fill="${flowerPrimary}"/>
                <circle cx="88" cy="36" r="4" fill="#FFF9DB"/>
                <circle cx="88" cy="36" r="1.8" fill="${flowerSecondary}"/>
            </g>
        `;
    }
    propsGroup.innerHTML = propsHTML;
}

function updateSceneryThemeColors(charKey = state.characterKey) {
    const isPrince = charKey === 'prince_dog';

    const scenery = document.getElementById('scenerySection');
    if (scenery) {
        scenery.style.background = isPrince
            ? 'linear-gradient(180deg, #93C5FD 0%, #E0F2FE 30%, #BDEFD7 31%, #78DFAC 100%)'
            : 'linear-gradient(180deg, #C7ECFF 0%, #FFE6F0 30%, #BDEFD7 31%, #78DFAC 100%)';
    }

    const skyStop1 = document.getElementById('skyStop1');
    const skyStop2 = document.getElementById('skyStop2');
    if (skyStop1) skyStop1.setAttribute('stop-color', isPrince ? '#93C5FD' : '#BFE8FF');
    if (skyStop2) skyStop2.setAttribute('stop-color', isPrince ? '#DBEAFE' : '#FFD9E8');

    const wall1 = document.getElementById('castleWallStop1');
    const wall2 = document.getElementById('castleWallStop2');
    const roof1 = document.getElementById('castleRoofStop1');
    const roof2 = document.getElementById('castleRoofStop2');
    const mainBody = document.getElementById('castleMainBody');
    const flagLeft = document.getElementById('castleFlagLeft');
    const flagRight = document.getElementById('castleFlagRight');

    if (wall1) wall1.setAttribute('stop-color', isPrince ? '#F8FAFC' : '#FFF5F8');
    if (wall2) wall2.setAttribute('stop-color', isPrince ? '#DBEAFE' : '#FFD1DC');
    if (roof1) roof1.setAttribute('stop-color', isPrince ? '#60A5FA' : '#FF8DA1');
    if (roof2) roof2.setAttribute('stop-color', isPrince ? '#2563EB' : '#FF5C77');
    if (mainBody) mainBody.setAttribute('fill', isPrince ? '#EFF6FF' : '#FFE4EC');
    if (flagLeft) flagLeft.setAttribute('fill', isPrince ? '#FFD166' : '#70D6FF');
    if (flagRight) flagRight.setAttribute('fill', isPrince ? '#FFD166' : '#70D6FF');

    document.querySelectorAll('.castle-wall-stroke').forEach(el => {
        el.setAttribute('stroke', isPrince ? '#60A5FA' : '#FF8DA1');
    });

    renderSceneryPropsSVG(charKey);
    if (state.currentEncounterMood) {
        applySceneryEncounterMoodVisuals(state.currentEncounterMood);
    }
}

/* =========================================================================
 * 5B. HỆ THỐNG KHUNG CẢNH VẬT CẢN HOẠT ẢNH & CÔ PHÙ THỦY KẸO TÍM BẤT NGỜ
 * ========================================================================= */
let witchBubbleTimer = null;
let encounterAlertTimer = null;
let witchAnimTimer = null;
let hazardAnimTimer = null;
let magicBubblePopTimer = null;

const SCENERY_MOOD_CLASSES = [
    'scenery-witch-mode',
    'scenery-hazard-stream',
    'scenery-hazard-wind',
    'scenery-hazard-rock',
    'scenery-hazard-ice',
    'scenery-hazard-web'
];

function applySceneryEncounterMoodVisuals(moodKey) {
    const scenery = document.getElementById('scenerySection');
    const skyStop1 = document.getElementById('skyStop1');
    const skyStop2 = document.getElementById('skyStop2');
    if (!scenery) return;

    SCENERY_MOOD_CLASSES.forEach(cls => scenery.classList.remove(cls));

    if (!moodKey) {
        const isPrince = state.characterKey === 'prince_dog';
        scenery.style.background = isPrince
            ? 'linear-gradient(180deg, #93C5FD 0%, #E0F2FE 30%, #BDEFD7 31%, #78DFAC 100%)'
            : 'linear-gradient(180deg, #C7ECFF 0%, #FFE6F0 30%, #BDEFD7 31%, #78DFAC 100%)';
        if (skyStop1) skyStop1.setAttribute('stop-color', isPrince ? '#93C5FD' : '#BFE8FF');
        if (skyStop2) skyStop2.setAttribute('stop-color', isPrince ? '#DBEAFE' : '#FFD9E8');
        return;
    }

    if (moodKey === 'witch') {
        scenery.classList.add('scenery-witch-mode');
        scenery.style.background = 'linear-gradient(180deg, #A78BFA 0%, #EDE9FE 30%, #BDEFD7 31%, #78DFAC 100%)';
        if (skyStop1) skyStop1.setAttribute('stop-color', '#8B5CF6');
        if (skyStop2) skyStop2.setAttribute('stop-color', '#E9D5FF');
        return;
    }

    const hazardSkyMap = {
        broken_bridge: { cls: 'scenery-hazard-stream', bg: 'linear-gradient(180deg, #7DD3FC 0%, #E0F2FE 30%, #BDEFD7 31%, #78DFAC 100%)', s1: '#7DD3FC', s2: '#E0F2FE' },
        whirlwind:     { cls: 'scenery-hazard-wind',   bg: 'linear-gradient(180deg, #A7F3D0 0%, #FEF3C7 30%, #BDEFD7 31%, #78DFAC 100%)', s1: '#6EE7B7', s2: '#FEF3C7' },
        giant_boulder: { cls: 'scenery-hazard-rock',   bg: 'linear-gradient(180deg, #FDE68A 0%, #FFEDD5 30%, #BDEFD7 31%, #78DFAC 100%)', s1: '#FCD34D', s2: '#FFEDD5' },
        ice_wall:      { cls: 'scenery-hazard-ice',    bg: 'linear-gradient(180deg, #BAE6FD 0%, #F0F9FF 30%, #C7F2E2 31%, #86E3B8 100%)', s1: '#93C5FD', s2: '#F0F9FF' },
        candy_web:     { cls: 'scenery-hazard-web',    bg: 'linear-gradient(180deg, #F5D0FE 0%, #FCE7F3 30%, #BDEFD7 31%, #78DFAC 100%)', s1: '#E879F9', s2: '#FCE7F3' }
    };
    const spec = hazardSkyMap[moodKey];
    if (spec) {
        scenery.classList.add(spec.cls);
        scenery.style.background = spec.bg;
        if (skyStop1) skyStop1.setAttribute('stop-color', spec.s1);
        if (skyStop2) skyStop2.setAttribute('stop-color', spec.s2);
    }
}

function setSceneryEncounterMood(encounterType = 'normal', hazardKey = null) {
    if (encounterType === 'witch') {
        state.currentEncounterMood = 'witch';
    } else if (encounterType === 'hazard' && hazardKey) {
        state.currentEncounterMood = hazardKey;
    } else {
        state.currentEncounterMood = '';
    }
    applySceneryEncounterMoodVisuals(state.currentEncounterMood);
}

function clearEncounterTransientEffects() {
    if (witchBubbleTimer) { clearTimeout(witchBubbleTimer); witchBubbleTimer = null; }
    if (encounterAlertTimer) { clearTimeout(encounterAlertTimer); encounterAlertTimer = null; }
    if (witchAnimTimer) { clearTimeout(witchAnimTimer); witchAnimTimer = null; }
    if (hazardAnimTimer) { clearTimeout(hazardAnimTimer); hazardAnimTimer = null; }
    if (magicBubblePopTimer) { clearTimeout(magicBubblePopTimer); magicBubblePopTimer = null; }

    const witchWrap = document.getElementById('witchActorContainer');
    const witchVis = document.getElementById('witchVisual');
    const witchBubble = document.getElementById('witchSpeechBubble');
    if (witchWrap) {
        witchWrap.classList.add('hidden');
        witchWrap.classList.remove('witch-swoop-in', 'witch-fly-away');
    }
    if (witchVis) {
        witchVis.classList.remove('witch-hit', 'witch-casting', 'witch-defeated');
    }
    if (witchBubble) {
        witchBubble.classList.add('hidden');
        witchBubble.classList.remove('witch-bubble-anim');
    }

    const alertEl = document.getElementById('encounterAlertBanner');
    if (alertEl) {
        alertEl.classList.add('hidden');
        alertEl.classList.remove('encounter-alert-anim');
    }

    const beamLayer = document.getElementById('magicBeamLayer');
    if (beamLayer) beamLayer.innerHTML = '';

    setMagicBubbleTrap(false, false);

    const obsVisual = document.getElementById('obstacleVisual');
    if (obsVisual) {
        obsVisual.classList.remove('hazard-pushback', 'hazard-boulder-clearing', 'obstacle-clearing');
    }
}

function showEncounterAlert(text, { bg = '#FAF5FF', border = '#C084FC', color = '#6B21A8' } = {}) {
    const alertEl = document.getElementById('encounterAlertBanner');
    if (!alertEl) return;
    if (encounterAlertTimer) clearTimeout(encounterAlertTimer);

    alertEl.textContent = text;
    alertEl.style.backgroundColor = bg;
    alertEl.style.borderColor = border;
    alertEl.style.color = color;
    alertEl.classList.remove('hidden', 'encounter-alert-anim');
    void alertEl.offsetWidth;
    alertEl.classList.add('encounter-alert-anim');

    encounterAlertTimer = setTimeout(() => {
        alertEl.classList.add('hidden');
        alertEl.classList.remove('encounter-alert-anim');
        encounterAlertTimer = null;
    }, 3250);
}

function showWitchBubble(text, durationMs = 2400) {
    const bubble = document.getElementById('witchSpeechBubble');
    if (!bubble) return;
    if (witchBubbleTimer) clearTimeout(witchBubbleTimer);

    bubble.textContent = text;
    bubble.classList.remove('hidden', 'witch-bubble-anim');
    void bubble.offsetWidth;
    bubble.classList.add('witch-bubble-anim');

    witchBubbleTimer = setTimeout(() => {
        bubble.classList.add('hidden');
        bubble.classList.remove('witch-bubble-anim');
        witchBubbleTimer = null;
    }, durationMs);
}

function setMagicBubbleTrap(active, popEffect = false) {
    const petBubble = document.getElementById('petMagicBubbleOverlay');
    const vehBubble = document.getElementById('vehicleMagicBubbleOverlay');
    const isOnVehicle = Boolean(state.vehicleKey && state.vehicleKey !== 'walk');

    if (magicBubblePopTimer) {
        clearTimeout(magicBubblePopTimer);
        magicBubblePopTimer = null;
    }

    if (active) {
        if (petBubble) {
            petBubble.classList.remove('magic-bubble-popping');
            petBubble.classList.toggle('hidden', isOnVehicle);
        }
        if (vehBubble) {
            vehBubble.classList.remove('magic-bubble-popping');
            vehBubble.classList.toggle('hidden', !isOnVehicle);
        }
        return;
    }

    if (popEffect) {
        const targets = [petBubble, vehBubble].filter(el => el && !el.classList.contains('hidden'));
        if (targets.length) {
            targets.forEach(el => {
                el.classList.remove('magic-bubble-popping');
                void el.offsetWidth;
                el.classList.add('magic-bubble-popping');
            });
            spawnCustomMagicBurst(['🫧', '✨', '💖', '⭐'], 'left');
            magicBubblePopTimer = setTimeout(() => {
                targets.forEach(el => {
                    el.classList.add('hidden');
                    el.classList.remove('magic-bubble-popping');
                });
                magicBubblePopTimer = null;
            }, 460);
            return;
        }
    }

    if (petBubble) {
        petBubble.classList.add('hidden');
        petBubble.classList.remove('magic-bubble-popping');
    }
    if (vehBubble) {
        vehBubble.classList.add('hidden');
        vehBubble.classList.remove('magic-bubble-popping');
    }
}

function spawnMagicBeam(direction = 'hero-to-witch', icons = ['🌟', '✨', '💖']) {
    const layer = document.getElementById('magicBeamLayer');
    if (!layer) return;

    const beamClass = direction === 'witch-to-hero' ? 'magic-beam-witch' : 'magic-beam-hero';
    icons.forEach((sym, idx) => {
        const el = document.createElement('span');
        el.textContent = sym;
        el.className = `${beamClass} select-none pointer-events-none`;
        el.style.animationDelay = `${idx * 65}ms`;
        layer.appendChild(el);
        setTimeout(() => el.remove(), 750 + idx * 65);
    });
}

function spawnCustomMagicBurst(icons = ['✨', '⭐', '💖'], side = 'right') {
    const layer = document.getElementById('magicBurstLayer');
    if (!layer) return;
    for (let i = 0; i < 12; i++) {
        const sp = document.createElement('div');
        sp.textContent = icons[i % icons.length];
        sp.className = 'absolute text-sm sm:text-xl select-none pointer-events-none';
        if (side === 'left') {
            sp.style.left = `${4 + Math.random() * 24}%`;
        } else {
            sp.style.right = `${10 + Math.random() * 28}%`;
        }
        sp.style.bottom = `${14 + Math.random() * 56}%`;
        sp.style.animation = `sparklePop ${0.52 + Math.random() * 0.42}s ease-out forwards`;
        layer.appendChild(sp);
        setTimeout(() => sp.remove(), 1000);
    }
}

function renderWitchShieldsUI(shieldsLeft, shatterSlot = null) {
    const orb1 = document.getElementById('witchShieldOrb_1');
    const orb2 = document.getElementById('witchShieldOrb_2');
    const orbs = [orb1, orb2];

    orbs.forEach((orb, idx) => {
        if (!orb) return;
        const slotNum = idx + 1;
        orb.classList.remove('shield-shattering');

        if (shatterSlot === slotNum) {
            orb.classList.remove('shield-broken');
            void orb.offsetWidth;
            orb.classList.add('shield-shattering');
            setTimeout(() => {
                orb.classList.remove('shield-shattering');
                orb.classList.add('shield-broken');
            }, 540);
            return;
        }

        // shieldsLeft === 2 -> cả 2 sáng | shieldsLeft === 1 -> orb 1 vỡ, orb 2 sáng | 0 -> vỡ hết
        const isIntact = (slotNum === 1 && shieldsLeft >= 2) || (slotNum === 2 && shieldsLeft >= 1);
        orb.classList.toggle('shield-broken', !isIntact);
    });
}

function updateEncounterStatusTagUI(task = state.queue[0]) {
    const tag = document.getElementById('encounterStatusTag');
    if (!tag) return;

    if (!task || !task.encounterType || task.encounterType === 'normal') {
        tag.classList.add('hidden');
        return;
    }

    if (task.encounterType === 'hazard') {
        const hCfg = getSpecialHazardConfig(task.hazardKey);
        tag.classList.remove('hidden');
        tag.style.backgroundColor = hCfg.badgeBg;
        tag.style.borderColor = hCfg.badgeBorder;
        tag.style.color = hCfg.badgeColor;
        tag.textContent = `${hCfg.shortTag} • +1⭐`;
        return;
    }

    if (task.encounterType === 'witch') {
        const shieldsLeft = Math.max(0, task.witchShieldsLeft || 0);
        const shuffleActive = Boolean(state.activeKeypadOrder && state.activeExercise && state.activeExercise.usesNumberKeypad);
        tag.classList.remove('hidden');
        tag.style.backgroundColor = '#FAF5FF';
        tag.style.borderColor = '#C084FC';
        tag.style.color = '#7E22CE';

        const shieldText = shieldsLeft >= 2 ? '🧙‍♀️ Khiên 2/2' : '🧙‍♀️ Khiên cuối!';
        tag.textContent = shuffleActive ? `${shieldText} • 🪄 Đảo số!` : `${shieldText} • +2⭐`;
    }
}

// Kiểm tra và tạo thứ tự đảo thẻ số khi Phù Thủy tung Bùa Đảo Số
function refreshWitchShuffledKeypad(task, activeExerciseTask) {
    const cfg = getActiveLevelConfig();
    const isWitchShuffle = Boolean(
        task &&
        task.encounterType === 'witch' &&
        task.witchSpellKey === 'shuffle_cards' &&
        !state.singleAnswerMode &&
        cfg.numbers.length >= 2 &&
        state.activeExercise &&
        state.activeExercise.usesNumberKeypad
    );

    if (!isWitchShuffle) {
        state.activeKeypadOrder = null;
        return false;
    }

    let scrambled = shuffleArrayCopy(cfg.numbers);
    // Đảm bảo thứ tự mới thực sự khác thứ tự tăng dần ban đầu
    let tries = 0;
    while (tries < 6 && scrambled.every((val, i) => val === cfg.numbers[i])) {
        scrambled = shuffleArrayCopy(cfg.numbers);
        tries++;
    }
    if (scrambled.every((val, i) => val === cfg.numbers[i]) && scrambled.length >= 2) {
        [scrambled[0], scrambled[scrambled.length - 1]] = [scrambled[scrambled.length - 1], scrambled[0]];
    }

    state.activeKeypadOrder = scrambled;
    renderNumberCards(activeExerciseTask);
    resetNumberCardsUI();
    return true;
}

// Phá Khiên Phép 1/2 của Phù Thủy -> Bắn tia sao, Phù Thủy giật mình, mở nhanh bài tập Đợt 2!
function resolveWitchShield1Break(currentTask) {
    currentTask.witchShieldsLeft = 1;
    const spellCfg = getWitchSpellConfig(currentTask.witchSpellKey);

    spawnMagicBeam('hero-to-witch', ['🌟', '💖', '✨']);
    recoverPrincessFromFall();
    triggerCatReaction('cheer');
    SoundFX.playWitchShieldBreak();
    SoundFX.playPetSound(0.22, 1.14);

    scheduleGameTimeout(() => {
        renderWitchShieldsUI(1, 1);
        spawnCustomMagicBurst(['🔮', '✨', '⭐', '💥'], 'right');

        const witchVis = document.getElementById('witchVisual');
        if (witchVis) {
            witchVis.classList.remove('witch-hit', 'witch-casting');
            void witchVis.offsetWidth;
            witchVis.classList.add('witch-hit');
            if (witchAnimTimer) clearTimeout(witchAnimTimer);
            witchAnimTimer = setTimeout(() => {
                witchVis.classList.remove('witch-hit');
                witchAnimTimer = null;
            }, 760);
        }

        const hitQuote = WITCH_QUOTES.shield1Hit[Math.floor(Math.random() * WITCH_QUOTES.shield1Hit.length)];
        showWitchBubble(hitQuote, 2100);
        updateEncounterStatusTagUI(currentTask);
    }, 260);

    setFeedback(`💥 Phá vỡ Khiên Phép 1/2 rồi! Chuẩn bị giải câu cuối để đánh bại Phù Thủy nào! ✨`, 'success');
    speakVietnamese('Tuyệt quá! Vỡ một khiên phép rồi! Giải thêm một câu nữa để đuổi phù thủy nhé!');

    scheduleGameTimeout(() => {
        if (!state.queue.length || state.queue[0] !== currentTask) return;
        // Giữ nguyên state.stageHasMistake: chặng Phù Thủy chỉ được chọn xe/đồ uống khi đúng ngay lần đầu ở cả 2 khiên
        state.wrongCount = 0;
        nextSequentialTapCount = 0;
        resetPrincessFallState(true);
        state.activeKeypadOrder = null;

        const phase2Task = getActiveStageExerciseTask(currentTask);
        if (state.hasStartedOnce) {
            beginSessionAttemptRecord(phase2Task, currentTask);
        }
        renderNumberCards(phase2Task);
        resetNumberCardsUI();
        updateMistakeBadgeUI();
        setupAndRenderStageExercise(phase2Task, null);
        refreshWitchShuffledKeypad(currentTask, phase2Task);
        updateEncounterStatusTagUI(currentTask);

        // Giữ nguyên đề bài của Đợt 2 và gắn tiền tố ngắn báo hiệu Khiên cuối!
        const speechEl = document.getElementById('speechText');
        if (speechEl && speechEl.textContent) {
            setFeedback(`💥 Khiên cuối: ${speechEl.textContent}`, 'encourage');
        }
        showEncounterAlert(spellCfg.phase2Banner, { bg: '#FAF5FF', border: '#A855F7', color: '#6B21A8' });

        state.isTransitioning = false;
        speakCurrentQuestion({ auto: true, queue: true });
    }, 1500);
}

// Hoàn tất tập viết số ở chặng Phù Thủy -> Bắn tia sao cuối, vỡ khiên 2, Phù Thủy cười bay vút lên trời!
function resolveWitchDefeatOnTraceComplete(completedTask, wasInvalidated) {
    completedTask.witchShieldsLeft = 0;
    state.activeKeypadOrder = null;

    spawnMagicBeam('hero-to-witch', ['🌟', '🌈', '💖', '✨']);
    SoundFX.playWitchDefeated();

    scheduleGameTimeout(() => {
        renderWitchShieldsUI(0, 2);
        setMagicBubbleTrap(false, true);
        spawnCustomMagicBurst(['🌟', '✨', '💖', '🎉', '⭐', '🌈'], 'right');

        const witchWrap = document.getElementById('witchActorContainer');
        const witchVis = document.getElementById('witchVisual');
        if (witchVis) {
            witchVis.classList.remove('witch-hit', 'witch-casting');
            witchVis.classList.add('witch-defeated');
        }
        const byeQuote = WITCH_QUOTES.defeated[Math.floor(Math.random() * WITCH_QUOTES.defeated.length)];
        showWitchBubble(byeQuote, 1400);

        scheduleGameTimeout(() => {
            if (witchWrap) {
                witchWrap.classList.remove('witch-swoop-in');
                witchWrap.classList.add('witch-fly-away');
            }
            setSceneryEncounterMood('normal');
        }, 380);
    }, 240);

    if (!wasInvalidated) {
        state.stars += 2;
        state.witchesDefeated++;
    }

    const bonusMsg = wasInvalidated
        ? '🧙‍♀️✨ Phá tan bùa phép rồi! Cô Phù Thủy đã bay đi!'
        : '🧙‍♀️✨ Hoan hô! Bé đã đánh bại Cô Phù Thủy Kẹo Tím (+2 ⭐ Thưởng)!';

    showEncounterAlert(bonusMsg, { bg: '#FEF9C3', border: '#F59E0B', color: '#92400E' });

    return {
        speech: 'Hoan hô! Bé phá tan bùa phép đuổi cô phù thủy bay đi rồi! Giỏi quá!',
        banner: bonusMsg
    };
}

// Hoàn tất tập viết số ở chặng Vật Cản Đặc Biệt -> Hoạt ảnh hóa giải vật cản riêng + Thưởng +1 ⭐
function resolveHazardClearOnTraceComplete(completedTask, wasInvalidated) {
    const hCfg = getSpecialHazardConfig(completedTask.hazardKey);
    SoundFX.playHazardClear();
    spawnCustomMagicBurst(hCfg.clearBurstIcons || ['✨', '⭐', '💖'], 'right');

    const obsVisual = document.getElementById('obstacleVisual');
    const roadSign = document.getElementById('roadMysterySign');
    if (roadSign) roadSign.classList.add('obstacle-clearing');

    if (obsVisual) {
        obsVisual.classList.remove('hazard-pushback');
        if (completedTask.hazardKey === 'broken_bridge' && hCfg.resolvedSvg) {
            // Cầu gỗ gãy hóa thành cầu vồng phép thuật lấp lánh để nhân vật băng qua
            obsVisual.innerHTML = hCfg.resolvedSvg;
        } else if (completedTask.hazardKey === 'giant_boulder') {
            obsVisual.classList.add('hazard-boulder-clearing');
        } else {
            obsVisual.classList.add('obstacle-clearing');
        }
    }

    scheduleGameTimeout(() => {
        setSceneryEncounterMood('normal');
    }, 520);

    if (!wasInvalidated) {
        state.stars += 1;
        state.hazardsCleared++;
    }

    const alertText = wasInvalidated
        ? `${hCfg.icon} Đã vượt qua ${hCfg.name}!`
        : `${hCfg.icon} Vượt qua ${hCfg.name} (+1 ⭐ Thưởng)!`;
    showEncounterAlert(alertText, { bg: '#DCFCE7', border: '#34D399', color: '#15803D' });

    return {
        speech: hCfg.clearSpeech,
        banner: hCfg.clearBanner
    };
}

function renderCharacterModalPreviews() {
    CHARACTER_ORDER.forEach(cKey => {
        const box = document.getElementById(`charPreview_${cKey}`);
        if (box) {
            box.innerHTML = buildCharacterPreviewSVG(cKey);
        }
    });
}

function syncCharacterSelectionUI(animateCardKey = null) {
    const charCfg = getActiveCharacterConfig();
    const isPrince = charCfg.key === 'prince_dog';

    // Cập nhật 2 thẻ chọn nhân vật trong Modal Chọn Nhân Vật
    CHARACTER_ORDER.forEach(cKey => {
        const card = document.getElementById(`charCard_${cKey}`);
        const check = document.getElementById(`charCheck_${cKey}`);
        const active = cKey === charCfg.key;
        if (card) {
            card.classList.toggle('char-card-active', active);
            card.setAttribute('aria-pressed', active ? 'true' : 'false');
            if (animateCardKey === cKey) {
                card.classList.remove('char-card-pop');
                void card.offsetWidth;
                card.classList.add('char-card-pop');
            }
        }
        if (check) {
            check.classList.toggle('hidden', !active);
        }
    });

    // Cập nhật huy hiệu & nút bắt đầu trên Modal Chọn Nhân Vật
    const modalHero = document.getElementById('charModalBadgeHero');
    const modalPet = document.getElementById('charModalBadgePet');
    const quickBtnText = document.getElementById('btnCharQuickStartText');
    if (modalHero) modalHero.textContent = charCfg.heroEmoji;
    if (modalPet) modalPet.textContent = charCfg.petEmoji;
    if (quickBtnText) {
        quickBtnText.textContent = `${charCfg.runnerEmoji} Chơi ngay cùng ${charCfg.pairShortName}!`;
    }

    // Cập nhật thanh đổi nhân vật nhanh trong Modal Cài đặt
    const btnPink = document.getElementById('startCharBtn_princess_cat');
    const btnPrince = document.getElementById('startCharBtn_prince_dog');
    if (btnPink && btnPrince) {
        if (!isPrince) {
            btnPink.className = 'start-char-pill py-1 px-2 rounded-xl border-2 border-[#ff3b6b] bg-[#fff0f5] text-[#c9184a] font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1 shadow-sm transition';
            btnPrince.className = 'start-char-pill py-1 px-2 rounded-xl border-2 border-[#ffc2d4] bg-white text-[#5A1830] font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1 transition';
        } else {
            btnPink.className = 'start-char-pill py-1 px-2 rounded-xl border-2 border-[#BFDBFE] bg-white text-[#1E3A5F] font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1 transition';
            btnPrince.className = 'start-char-pill py-1 px-2 rounded-xl border-2 border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1 shadow-sm transition';
        }
    }

    // Cập nhật thanh trạng thái trên cùng
    const headerHero = document.getElementById('headerHeroEmoji');
    const headerPet = document.getElementById('headerPetEmoji');
    if (headerHero) headerHero.textContent = charCfg.heroEmoji;
    if (headerPet) headerPet.textContent = charCfg.petEmoji;

    // Cập nhật Modal Cài đặt
    const startBadgeHero = document.getElementById('startBadgeHero');
    const startBadgeHeart = document.getElementById('startBadgeHeart');
    const startBadgePet = document.getElementById('startBadgePet');
    const startTitle = document.getElementById('startModalTitle');
    const startBtnText = document.getElementById('startJourneyBtnText');
    if (startBadgeHero) startBadgeHero.textContent = charCfg.heroEmoji;
    if (startBadgeHeart) startBadgeHeart.textContent = charCfg.heartEmoji;
    if (startBadgePet) startBadgePet.textContent = charCfg.petEmoji;
    if (startTitle) startTitle.textContent = charCfg.gameTitle;
    if (startBtnText) startBtnText.textContent = `${charCfg.runnerEmoji} Bắt đầu hành trình kì diệu!`;

    // Cập nhật Modal Chọn Phương Tiện & Modal Chọn Đồ Uống
    const vehHero = document.getElementById('vehiclePickerHeroEmoji');
    const vehPet = document.getElementById('vehiclePickerPetEmoji');
    if (vehHero) vehHero.textContent = charCfg.heroEmoji;
    if (vehPet) vehPet.textContent = charCfg.petEmoji;

    const drinkHero = document.getElementById('drinkPickerHeroEmoji');
    const drinkPet = document.getElementById('drinkPickerPetEmoji');
    if (drinkHero) drinkHero.textContent = charCfg.heroEmoji;
    if (drinkPet) drinkPet.textContent = charCfg.petEmoji;

    // Cập nhật Modal Chiến Thắng
    const vicHero = document.getElementById('victoryTopHeroEmoji');
    const vicGreeter = document.getElementById('victoryTopGreeterEmoji');
    const vicPet = document.getElementById('victoryTopPetEmoji');
    const vicQuoteBadge = document.getElementById('victoryQuoteBadge');
    const vicQuoteEmoji = document.getElementById('victoryQuoteEmoji');
    const vicQuoteText = document.getElementById('victoryQuoteText');
    const vicIconsBanner = document.getElementById('victoryIconsBanner');

    if (vicHero) vicHero.textContent = charCfg.heroEmoji;
    if (vicGreeter) vicGreeter.textContent = charCfg.greeterEmoji;
    if (vicPet) vicPet.textContent = charCfg.petEmoji;
    if (vicQuoteEmoji) vicQuoteEmoji.textContent = charCfg.greeterEmoji;
    if (vicQuoteText) vicQuoteText.textContent = charCfg.reunionQuote;
    if (vicIconsBanner) vicIconsBanner.textContent = charCfg.victoryBannerIcons;
    if (vicQuoteBadge) {
        vicQuoteBadge.className = isPrince
            ? 'inline-flex items-center gap-1 bg-[#FFF0F6] border-2 border-[#FF85A8] text-[#C9184A] text-[11px] sm:text-xs font-bold px-3 py-0.5 rounded-full shadow-sm mt-1'
            : 'inline-flex items-center gap-1 bg-[#EFF6FF] border-2 border-[#93C5FD] text-[#1D4ED8] text-[11px] sm:text-xs font-bold px-3 py-0.5 rounded-full shadow-sm mt-1';
    }

    // Cập nhật màu bong bóng đoàn tụ theo người chạy từ Lâu Đài ra đón
    const reunionBubble = document.getElementById('reunionBubble');
    if (reunionBubble) {
        reunionBubble.classList.remove(
            'border-[#3B82F6]', 'text-[#1D4ED8]',
            'border-[#FF5C8A]', 'text-[#C9184A]'
        );
        if (isPrince) {
            reunionBubble.classList.add('border-[#FF5C8A]', 'text-[#C9184A]');
        } else {
            reunionBubble.classList.add('border-[#3B82F6]', 'text-[#1D4ED8]');
        }
    }
}

function applyCharacterPair(charKey, { playEffect = false } = {}) {
    const safeKey = CHARACTER_CONFIGS[charKey] ? charKey : 'princess_cat';
    state.characterKey = safeKey;
    const charCfg = getActiveCharacterConfig(safeKey);
    const isPrince = safeKey === 'prince_dog';

    // Áp dụng tông màu chủ đề trên toàn bộ giao diện (Hồng cổ tích <-> Xanh dương & vàng hoàng gia)
    document.documentElement.classList.toggle('theme-prince', isPrince);
    document.body.classList.toggle('theme-prince', isPrince);
    document.title = charCfg.pageTitle;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', charCfg.themeColorMeta);

    // Đổi SVG nhân vật chính, thú cưng & nhân vật đón ở Lâu Đài
    const kInner = document.getElementById('kittenInner');
    const pInner = document.getElementById('princessInner');
    const prInner = document.getElementById('princeInner');
    if (kInner) kInner.innerHTML = buildScenePetSVG(safeKey);
    if (pInner) pInner.innerHTML = buildSceneRunnerSVG(safeKey);
    if (prInner) prInner.innerHTML = buildSceneGreeterSVG(safeKey);

    // Đổi phương tiện đang đi (nếu không phải chạy bộ) & lưới chọn xe / đồ uống nếu đang mở
    if (state.vehicleKey && state.vehicleKey !== 'walk') {
        applyHeroVehicleVisual(state.vehicleKey, false);
    }
    if (state.isVehiclePickerOpen) {
        renderVehiclePickerGrid();
    }
    if (state.isDrinkPickerOpen) {
        updateDrinkPickerHeaderCopy();
        renderDrinkPickerGrid();
    }

    // Đổi cảnh bầu trời, cây hoa & Lâu Đài
    updateSceneryThemeColors(safeKey);
    syncCharacterSelectionUI(playEffect ? safeKey : null);

    // Đồng bộ các huy hiệu & màu sắc động đang hiển thị
    updateMistakeBadgeUI();
    renderProgressTrack(false);
    syncStartModalSelectionUI();
    if (typeof syncTracingDotModeBtnUI === 'function') {
        syncTracingDotModeBtnUI();
    }

    // Cập nhật nhãn chặng đường nếu đang ở trạng thái bình thường
    const tagEl = document.getElementById('obstacleNameTag');
    const topTask = state.queue[0];
    const isSpecialStage = topTask && (topTask.encounterType === 'hazard' || topTask.encounterType === 'witch');
    if (tagEl && !isSpecialStage && state.difficultyKey !== 'perfect' && !(topTask && topTask.isRetry)) {
        tagEl.className = isPrince
            ? 'bg-white/95 border-2 border-[#60A5FA] text-[#1D4ED8] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-sm mb-0.5 whitespace-nowrap'
            : 'bg-white/95 border-2 border-[#ff85a8] text-[#9e1f47] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-sm mb-0.5 whitespace-nowrap';
    }

    // Cập nhật nền thanh thông báo nếu đang ở kiểu bình thường
    const banner = document.getElementById('feedbackBanner');
    if (banner && (!banner.dataset.feedbackType || banner.dataset.feedbackType === 'normal')) {
        banner.className = isPrince
            ? 'shrink-0 text-center text-xs sm:text-sm font-bold text-[#1D4ED8] bg-[#EFF6FF] rounded-xl py-1 px-2 transition-all'
            : 'shrink-0 text-center text-xs sm:text-sm font-bold text-[#c9184a] bg-[#fff0f5] rounded-xl py-1 px-2 transition-all';
    }

    if (playEffect) {
        SoundFX.init();
        SoundFX.playPetDoubleSound(safeKey);
    }
}

function selectCharacterPair(charKey, withFeedback = true) {
    applyCharacterPair(charKey, { playEffect: withFeedback });
}

function openCharacterModal(isMidGameSwitch = false) {
    renderCharacterModalPreviews();
    syncCharacterSelectionUI();

    const entryActions = document.getElementById('charModalEntryActions');
    const switchActions = document.getElementById('charModalSwitchActions');
    const showMidGameMode = Boolean(isMidGameSwitch && state.hasStartedOnce);
    if (entryActions) entryActions.classList.toggle('hidden', showMidGameMode);
    if (switchActions) switchActions.classList.toggle('hidden', !showMidGameMode);

    document.getElementById('startModal').classList.add('hidden');
    document.getElementById('victoryModal').classList.add('hidden');
    state.returnToVictoryOnClose = false;
    state.returnToCharacterOnClose = false;

    const modal = document.getElementById('characterModal');
    const card = document.getElementById('characterModalCard');
    if (modal) modal.classList.remove('hidden');
    if (card) {
        card.classList.remove('panel-enter');
        void card.offsetWidth;
        card.classList.add('panel-enter');
    }
}

function openCharacterModalFromVictory() {
    openCharacterModal(false);
}

function closeCharacterModal() {
    const modal = document.getElementById('characterModal');
    if (modal) modal.classList.add('hidden');
    SoundFX.playPetSound(0, 1.08);
    showKittenBubble(getActiveCharacterConfig().petCallPet, 1350);
}

function startFromCharacterModal() {
    const modal = document.getElementById('characterModal');
    if (modal) modal.classList.add('hidden');
    startNewJourney();
}

function proceedFromCharacterToSettings() {
    const modal = document.getElementById('characterModal');
    if (modal) modal.classList.add('hidden');
    SoundFX.playCountChime(5);
    openStartModal(true, { returnToCharacter: true });
}

function initScenerySVG() {
    // Đá lát đường màu vàng kem cổ tích bo tròn
    const dashesGroup = document.getElementById('roadDashesLayer');
    let stonesHTML = '';
    for (let i = 0; i < 16; i++) {
        const bx = i * 80;
        stonesHTML += `
            <g class="road-dash" data-base="${bx}" transform="translate(${bx}, 0)">
                <rect x="-18" y="140" width="36" height="15" rx="7.5" fill="#FFFDF2" opacity="0.72"/>
                <rect x="18" y="168" width="32" height="14" rx="7" fill="#FFF8DC" opacity="0.62"/>
            </g>
        `;
    }
    dashesGroup.innerHTML = stonesHTML;

    // Cây cổ tích & hoa nhí ven đồi (tự thích ứng theo chủ đề nhân vật)
    renderSceneryPropsSVG(state.characterKey);
}

let vehicleBubbleTimer = null;
let vehicleReactionTimer = null;
let vehicleVanishTimer = null;
let vehicleEquipTimer = null;

function clearVehicleTransientEffects() {
    if (vehicleBubbleTimer) {
        clearTimeout(vehicleBubbleTimer);
        vehicleBubbleTimer = null;
    }
    if (vehicleReactionTimer) {
        clearTimeout(vehicleReactionTimer);
        vehicleReactionTimer = null;
    }
    if (vehicleVanishTimer) {
        clearTimeout(vehicleVanishTimer);
        vehicleVanishTimer = null;
    }
    if (vehicleEquipTimer) {
        clearTimeout(vehicleEquipTimer);
        vehicleEquipTimer = null;
    }

    const vBubble = document.getElementById('vehicleBubble');
    if (vBubble) {
        vBubble.classList.add('hidden');
        vBubble.classList.remove('cat-bubble-anim');
    }
    const ghostWrap = document.getElementById('vanishingVehicleGhost');
    const ghostInner = document.getElementById('vanishingVehicleInner');
    if (ghostWrap) ghostWrap.classList.add('hidden');
    if (ghostInner) {
        ghostInner.classList.remove('vehicle-vanish-poof');
        ghostInner.innerHTML = '';
    }
    const vInner = document.getElementById('sharedVehicleInner');
    if (vInner) {
        vInner.classList.remove('vehicle-equip-pop', 'vehicle-cheer', 'vehicle-pet-jump', 'vehicle-drinking');
    }
    const kInner = document.getElementById('kittenInner');
    if (kInner) {
        kInner.classList.remove('cat-fall-off');
    }
}

function clearDrinkTransientEffects() {
    state.isHeroDrinking = false;

    const pInner = document.getElementById('princessInner');
    if (pInner) {
        pInner.classList.remove('princess-drinking');
        if (!state.isPrincessRunning && !state.isPrincessFallen && !pInner.classList.contains('princess-hugging')) {
            pInner.classList.add('princess-idle');
        }
    }

    const vInner = document.getElementById('sharedVehicleInner');
    if (vInner) {
        vInner.classList.remove('vehicle-drinking');
    }

    const heroDrinkOverlay = document.getElementById('heroDrinkOverlay');
    const heroDrinkCup = document.getElementById('heroDrinkCup');
    if (heroDrinkOverlay) heroDrinkOverlay.classList.add('hidden');
    if (heroDrinkCup) {
        heroDrinkCup.classList.remove('drink-cup-anim');
        heroDrinkCup.innerHTML = '';
    }

    const vehicleDrinkOverlay = document.getElementById('vehicleDrinkOverlay');
    const vehicleDrinkCup = document.getElementById('vehicleDrinkCup');
    if (vehicleDrinkOverlay) vehicleDrinkOverlay.classList.add('hidden');
    if (vehicleDrinkCup) {
        vehicleDrinkCup.classList.remove('drink-cup-anim');
        vehicleDrinkCup.innerHTML = '';
    }
}

function updateHeaderVehicleBadge() {
    const iconEl = document.getElementById('headerVehicleIcon');
    if (!iconEl) return;
    if (state.vehicleKey && state.vehicleKey !== 'walk') {
        const cfg = getVehicleConfig(state.vehicleKey);
        iconEl.textContent = cfg.icon;
        iconEl.classList.remove('hidden');
    } else {
        iconEl.textContent = '';
        iconEl.classList.add('hidden');
    }
}

function showVehicleBubble(text, durationMs = 1500) {
    const bubble = document.getElementById('vehicleBubble');
    if (!bubble) return;
    if (vehicleBubbleTimer) clearTimeout(vehicleBubbleTimer);

    bubble.textContent = text;
    bubble.classList.remove('hidden', 'cat-bubble-anim');
    void bubble.offsetWidth;
    bubble.classList.add('cat-bubble-anim');

    vehicleBubbleTimer = setTimeout(() => {
        bubble.classList.add('hidden');
        bubble.classList.remove('cat-bubble-anim');
        vehicleBubbleTimer = null;
    }, durationMs);
}

function applyHeroVehicleVisual(vehicleKey, animatePop = false) {
    const safeKey = VEHICLE_CONFIGS[vehicleKey] ? vehicleKey : 'walk';
    state.vehicleKey = safeKey;
    const isWalk = safeKey === 'walk';

    const kittenWrap = document.getElementById('kittenWrapper');
    const princessWrap = document.getElementById('princessRunnerWrapper');
    const vehicleWrap = document.getElementById('sharedVehicleWrapper');
    const vehicleInner = document.getElementById('sharedVehicleInner');

    if (kittenWrap) kittenWrap.classList.toggle('hidden', !isWalk);
    if (princessWrap) princessWrap.classList.toggle('hidden', !isWalk);
    if (vehicleWrap) vehicleWrap.classList.toggle('hidden', isWalk);

    if (!isWalk && vehicleInner) {
        const cfg = getVehicleConfig(safeKey);
        vehicleInner.innerHTML = cfg.sceneSvg;
        vehicleInner.className = `${state.isPrincessRunning ? 'vehicle-running' : 'vehicle-idle'} ${cfg.sceneWidthClass || 'veh-size-compact'}`;

        if (animatePop) {
            if (vehicleEquipTimer) clearTimeout(vehicleEquipTimer);
            void vehicleInner.offsetWidth;
            vehicleInner.classList.add('vehicle-equip-pop');
            vehicleEquipTimer = setTimeout(() => {
                vehicleInner.classList.remove('vehicle-equip-pop');
                vehicleEquipTimer = null;
            }, 560);
        }
    } else if (isWalk) {
        const vBubble = document.getElementById('vehicleBubble');
        if (vBubble) {
            vBubble.classList.add('hidden');
            vBubble.classList.remove('cat-bubble-anim');
        }
    }

    updateHeaderVehicleBadge();
}

function spawnVehicleVanishSparks() {
    const layer = document.getElementById('magicBurstLayer');
    if (!layer) return;
    const icons = ['💨', '✨', '💫', '⭐', '💨', '✨'];
    icons.forEach((sym, i) => {
        const sp = document.createElement('div');
        sp.textContent = sym;
        sp.className = 'absolute text-sm sm:text-lg select-none pointer-events-none';
        sp.style.left = `${4 + (i % 3) * 7 + Math.random() * 4}%`;
        sp.style.bottom = `${18 + Math.random() * 38}%`;
        sp.style.animation = `sparklePop ${0.52 + Math.random() * 0.34}s ease-out forwards`;
        layer.appendChild(sp);
        setTimeout(() => sp.remove(), 920);
    });
}

// Khi trả lời sai lúc đang đi xe: xe hiện hoạt ảnh văng/biến mất ngay và Công Chúa + Mèo Con quay về đi bộ
function ejectFromVehicleOnMistake() {
    if (!state.vehicleKey || state.vehicleKey === 'walk') return null;

    const lostKey = state.vehicleKey;
    const lostCfg = getVehicleConfig(lostKey);
    const vehicleWrap = document.getElementById('sharedVehicleWrapper');
    const ghostWrap = document.getElementById('vanishingVehicleGhost');
    const ghostInner = document.getElementById('vanishingVehicleInner');

    const currentLeft = (vehicleWrap && vehicleWrap.style.left) ? vehicleWrap.style.left : '3%';

    if (ghostWrap && ghostInner) {
        if (vehicleVanishTimer) clearTimeout(vehicleVanishTimer);
        ghostWrap.style.left = currentLeft;
        ghostInner.className = lostCfg.sceneWidthClass || 'veh-size-compact';
        ghostInner.innerHTML = lostCfg.sceneSvg;
        ghostWrap.classList.remove('hidden');
        void ghostInner.offsetWidth;
        ghostInner.classList.add('vehicle-vanish-poof');

        vehicleVanishTimer = setTimeout(() => {
            ghostWrap.classList.add('hidden');
            ghostInner.classList.remove('vehicle-vanish-poof');
            ghostInner.innerHTML = '';
            vehicleVanishTimer = null;
        }, 700);
    }

    spawnVehicleVanishSparks();
    applyHeroVehicleVisual('walk', false);
    setHeroesPosition(currentLeft, 46);

    // Nếu đang bị bùa bong bóng của Phù Thủy thì chuyển bong bóng sang thú cưng đi bộ
    const curTask = state.queue[0];
    if (curTask && curTask.encounterType === 'witch' && curTask.witchSpellKey === 'bubble_pet' && (curTask.witchShieldsLeft || 0) > 0) {
        setMagicBubbleTrap(true, false);
    }

    return lostKey;
}

function setHeroesPosition(kittenLeftCss, princessOffsetPx = 44) {
    const kittenWrap = document.getElementById('kittenWrapper');
    const princessWrap = document.getElementById('princessRunnerWrapper');
    const vehicleWrap = document.getElementById('sharedVehicleWrapper');
    if (kittenWrap) kittenWrap.style.left = kittenLeftCss;
    if (princessWrap) princessWrap.style.left = `calc(${kittenLeftCss} + var(--princess-gap, ${princessOffsetPx}px))`;
    if (vehicleWrap) vehicleWrap.style.left = kittenLeftCss;
}

function hidePrincessBubble() {
    if (princessBubbleTimer) {
        clearTimeout(princessBubbleTimer);
        princessBubbleTimer = null;
    }
    const bubble = document.getElementById('princessBubble');
    if (bubble) {
        bubble.classList.add('hidden');
        bubble.classList.remove('princess-bubble-anim', 'princess-bubble-happy');
    }
}

function showPrincessBubble(text, durationMs = 2200, styleType = 'trip') {
    const bubble = document.getElementById('princessBubble');
    if (!bubble) return;
    if (princessBubbleTimer) clearTimeout(princessBubbleTimer);

    bubble.textContent = text;
    if (styleType === 'happy') {
        bubble.className = 'absolute left-[76%] bottom-[62%] origin-bottom-left bg-[#ECFDF5]/95 border-2 border-[#34D399] text-[#047857] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-md whitespace-nowrap pointer-events-none z-30';
    } else if (styleType === 'heavy') {
        bubble.className = 'absolute left-[46%] bottom-[56%] origin-bottom-left bg-[#FFF7ED]/95 border-2 border-[#FB923C] text-[#C2410C] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-md whitespace-nowrap pointer-events-none z-30';
    } else if (state.characterKey === 'prince_dog') {
        bubble.className = 'absolute left-[46%] bottom-[55%] origin-bottom-left bg-[#F8FBFF]/95 border-2 border-[#3B82F6] text-[#1D4ED8] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-md whitespace-nowrap pointer-events-none z-30';
    } else {
        bubble.className = 'absolute left-[46%] bottom-[55%] origin-bottom-left bg-[#FFF9FB]/95 border-2 border-[#FF85A8] text-[#C9184A] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-md whitespace-nowrap pointer-events-none z-30';
    }

    void bubble.offsetWidth;
    bubble.classList.add(styleType === 'happy' ? 'princess-bubble-happy' : 'princess-bubble-anim');

    princessBubbleTimer = setTimeout(() => {
        bubble.classList.add('hidden');
        bubble.classList.remove('princess-bubble-anim', 'princess-bubble-happy');
        princessBubbleTimer = null;
    }, durationMs);
}

function spawnPrincessTripEffects(isHeavy = false) {
    const box = document.getElementById('tripEffectContainer');
    if (!box) return;
    const icons = isHeavy ? ['💫', '⭐', '💦', '✨'] : ['💦', '⭐', '✨'];
    icons.forEach((symbol, idx) => {
        const el = document.createElement('span');
        el.textContent = symbol;
        el.className = 'trip-sparkle absolute text-[11px] sm:text-xs select-none pointer-events-none';
        const tx = -12 + idx * 14 + Math.round(Math.random() * 6 - 3);
        const ty = -18 - Math.round(Math.random() * 12);
        el.style.left = `${Math.round(Math.random() * 10 - 5)}px`;
        el.style.bottom = `${Math.round(Math.random() * 8)}px`;
        el.style.setProperty('--tx', `${tx}px`);
        el.style.setProperty('--ty', `${ty}px`);
        el.style.setProperty('--tx2', `${tx + (tx >= 0 ? 10 : -8)}px`);
        el.style.setProperty('--ty2', `${ty - 10}px`);
        box.appendChild(el);
        setTimeout(() => el.remove(), 820);
    });
}

function resetPrincessFallState(hideBubble = true) {
    if (princessTripAnimTimer) {
        clearTimeout(princessTripAnimTimer);
        princessTripAnimTimer = null;
    }
    state.isPrincessFallen = false;
    state.isPrincessFallenHeavy = false;

    const pInner = document.getElementById('princessInner');
    if (pInner) {
        pInner.classList.remove(
            'princess-fallen',
            'princess-fallen-heavy',
            'princess-trip-enter',
            'princess-trip-bump',
            'princess-standup'
        );
    }
    if (hideBubble) {
        hidePrincessBubble();
    }
}

// Công chúa vấp té (hoặc rớt khỏi xe về đi bộ) khi bé trả lời sai và nằm giữ nguyên tư thế đến khi bé trả lời đúng
function triggerPrincessTrip({ isLimitExceeded = false, bubbleText = null, fromVehicleKey = null } = {}) {
    const pInner = document.getElementById('princessInner');
    if (!pInner || state.isPrincessRunning) return;

    if (princessTripAnimTimer) {
        clearTimeout(princessTripAnimTimer);
        princessTripAnimTimer = null;
    }

    const wasAlreadyFallen = state.isPrincessFallen;
    state.isPrincessFallen = true;
    if (isLimitExceeded) {
        state.isPrincessFallenHeavy = true;
    }

    pInner.classList.remove(
        'princess-idle',
        'princess-running',
        'princess-standup',
        'princess-trip-enter',
        'princess-trip-bump'
    );
    pInner.classList.add('princess-fallen');
    pInner.classList.toggle('princess-fallen-heavy', state.isPrincessFallenHeavy);

    void pInner.offsetWidth;

    if (!wasAlreadyFallen) {
        pInner.classList.add('princess-trip-enter');
        princessTripAnimTimer = setTimeout(() => {
            pInner.classList.remove('princess-trip-enter');
            princessTripAnimTimer = null;
        }, isLimitExceeded ? 740 : 700);
    } else {
        pInner.classList.add('princess-trip-bump');
        princessTripAnimTimer = setTimeout(() => {
            pInner.classList.remove('princess-trip-bump');
            princessTripAnimTimer = null;
        }, 500);
    }

    spawnPrincessTripEffects(isLimitExceeded || state.isPrincessFallenHeavy || Boolean(fromVehicleKey));
    if (fromVehicleKey) {
        SoundFX.playVehicleFallOff(fromVehicleKey, isLimitExceeded);
    } else {
        SoundFX.playPrincessTrip(isLimitExceeded);
    }

    let chosenBubble = bubbleText;
    if (!chosenBubble) {
        if (fromVehicleKey) {
            chosenBubble = getVehicleConfig(fromVehicleKey).fallBubble;
        } else if (isLimitExceeded) {
            chosenBubble = state.difficultyKey === 'perfect'
                ? 'Ối! Chóng mặt quá! 💫'
                : PRINCESS_HEAVY_TRIP_BUBBLES[state.wrongCount % PRINCESS_HEAVY_TRIP_BUBBLES.length];
        } else {
            chosenBubble = PRINCESS_TRIP_BUBBLES[Math.max(0, state.wrongCount - 1) % PRINCESS_TRIP_BUBBLES.length];
        }
    }
    showPrincessBubble(
        chosenBubble,
        fromVehicleKey ? 2600 : 2200,
        (isLimitExceeded || state.isPrincessFallenHeavy) ? 'heavy' : 'trip'
    );
}

// Khi bé trả lời đúng: công chúa bật dậy vui mừng từ tư thế vừa té
function recoverPrincessFromFall() {
    if (!state.isPrincessFallen) return;
    if (princessTripAnimTimer) {
        clearTimeout(princessTripAnimTimer);
        princessTripAnimTimer = null;
    }

    state.isPrincessFallen = false;
    state.isPrincessFallenHeavy = false;

    const pInner = document.getElementById('princessInner');
    if (pInner) {
        pInner.classList.remove(
            'princess-fallen',
            'princess-fallen-heavy',
            'princess-trip-enter',
            'princess-trip-bump',
            'princess-idle'
        );
        void pInner.offsetWidth;
        pInner.classList.add('princess-standup');

        princessTripAnimTimer = setTimeout(() => {
            pInner.classList.remove('princess-standup');
            if (!state.isPrincessRunning && !state.isPrincessFallen) {
                pInner.classList.add('princess-idle');
            }
            princessTripAnimTimer = null;
        }, 600);
    }

    const happyText = PRINCESS_STANDUP_BUBBLES[Math.floor(Math.random() * PRINCESS_STANDUP_BUBBLES.length)];
    showPrincessBubble(happyText, 1450, 'happy');
}

function setPrincessRunningVisuals(running) {
    state.isPrincessRunning = running;
    const pInner = document.getElementById('princessInner');
    const kInner = document.getElementById('kittenInner');
    const vInner = document.getElementById('sharedVehicleInner');

    if (running) {
        resetPrincessFallState(true);
        clearDrinkTransientEffects();
    }

    if (pInner) {
        if (running) {
            pInner.classList.remove('princess-hugging', 'princess-drinking');
        }
        pInner.classList.toggle('princess-running', running);
        pInner.classList.toggle('princess-idle', !running && !state.isPrincessFallen && !state.isHeroDrinking && !pInner.classList.contains('princess-hugging'));
    }
    if (kInner) {
        kInner.classList.remove('cat-sad', 'cat-cheer', 'cat-pet-jump', 'cat-fall-off');
        kInner.classList.toggle('cat-running', running);
        kInner.classList.toggle('cat-idle', !running);
    }
    if (vInner) {
        vInner.classList.remove('vehicle-cheer', 'vehicle-pet-jump', 'vehicle-drinking');
        vInner.classList.toggle('vehicle-running', running);
        vInner.classList.toggle('vehicle-idle', !running);
    }
}

function showKittenBubble(text, durationMs = 1350) {
    const bubble = document.getElementById('kittenBubble');
    const wrapper = document.getElementById('kittenWrapper');
    if (!bubble) return;
    if (catBubbleTimer) clearTimeout(catBubbleTimer);

    if (wrapper) wrapper.style.zIndex = '28';
    bubble.textContent = text;
    bubble.classList.remove('hidden', 'cat-bubble-anim');
    void bubble.offsetWidth;
    bubble.classList.add('cat-bubble-anim');

    catBubbleTimer = setTimeout(() => {
        bubble.classList.add('hidden');
        if (wrapper) wrapper.style.zIndex = '';
    }, durationMs);
}

// Khi bé chạm vào thú cưng (mèo con / chó con) hoặc chiếc xe đang đi chung trên đường
function petCuteKitten(event) {
    if (event) event.stopPropagation();
    const charCfg = getActiveCharacterConfig();
    SoundFX.playPetSound();

    if (state.vehicleKey && state.vehicleKey !== 'walk') {
        const cfg = getVehicleConfig(state.vehicleKey);
        showVehicleBubble(`${charCfg.petCallShort} ${cfg.icon}${charCfg.heartEmoji}`, 1350);
        if (!state.isPrincessRunning) {
            const vInner = document.getElementById('sharedVehicleInner');
            if (vInner) {
                vInner.classList.remove('vehicle-pet-jump');
                void vInner.offsetWidth;
                vInner.classList.add('vehicle-pet-jump');
                setTimeout(() => vInner.classList.remove('vehicle-pet-jump'), 520);
            }
        }
        return;
    }

    showKittenBubble(charCfg.petCallPet, 1350);

    if (!state.isPrincessRunning) {
        const kInner = document.getElementById('kittenInner');
        if (kInner) {
            kInner.classList.remove('cat-pet-jump');
            void kInner.offsetWidth;
            kInner.classList.add('cat-pet-jump');
            setTimeout(() => kInner.classList.remove('cat-pet-jump'), 520);
        }
    }
}

// Biểu cảm thú cưng (hoặc xe đang đi chung) khi bé chọn sai, rớt xe, hoặc chọn đúng/viết xong
function triggerCatReaction(type) {
    if (state.isPrincessRunning) return;
    const charCfg = getActiveCharacterConfig();

    if (state.vehicleKey && state.vehicleKey !== 'walk') {
        const vInner = document.getElementById('sharedVehicleInner');
        if (!vInner) return;
        if (vehicleReactionTimer) clearTimeout(vehicleReactionTimer);
        vInner.classList.remove('vehicle-cheer', 'vehicle-pet-jump');
        void vInner.offsetWidth;
        if (type === 'cheer') {
            vInner.classList.add('vehicle-cheer');
            showVehicleBubble(charCfg.petCallCheer, 1350);
            vehicleReactionTimer = setTimeout(() => vInner.classList.remove('vehicle-cheer'), 700);
        }
        return;
    }

    const kInner = document.getElementById('kittenInner');
    if (!kInner) return;
    if (catReactionTimer) clearTimeout(catReactionTimer);

    kInner.classList.remove('cat-sad', 'cat-cheer', 'cat-pet-jump', 'cat-fall-off');
    void kInner.offsetWidth;

    if (type === 'fall-off') {
        kInner.classList.add('cat-sad', 'cat-fall-off');
        showKittenBubble(charCfg.petCallFallOff, 1600);
        catReactionTimer = setTimeout(() => kInner.classList.remove('cat-sad', 'cat-fall-off'), 1100);
    } else if (type === 'sad') {
        kInner.classList.add('cat-sad');
        showKittenBubble(charCfg.petCallSad, 1200);
        catReactionTimer = setTimeout(() => kInner.classList.remove('cat-sad'), 950);
    } else if (type === 'cheer') {
        kInner.classList.add('cat-cheer');
        showKittenBubble(charCfg.petCallCheer, 1350);
        catReactionTimer = setTimeout(() => kInner.classList.remove('cat-cheer'), 1100);
    }
}
// Lâu Đài Hoàng Gia tự động phóng to và tiến lại gần Công Chúa theo đúng tỉ lệ hoàn thành (0/N -> N/N)
function updateCastleDistanceVisual() {
    const castle = document.getElementById('castleContainer');
    if (!castle) return;

    const goals = Math.max(1, state.totalGoals);
    if (state.validCompleted >= goals) {
        castle.style.opacity = '1';
        castle.style.transform = 'translateX(-18px) translateY(0px) scale(1.02)';
        return;
    }

    const ratio = Math.min(1, Math.max(0, state.validCompleted / goals));
    const scaleVal = (0.36 + ratio * 0.50).toFixed(3);
    const shiftX = Math.round(14 - ratio * 28);
    const liftY = Math.round(-12 * (1 - ratio));
    const opacityVal = (0.54 + ratio * 0.42).toFixed(2);

    castle.style.opacity = opacityVal;
    castle.style.transform = `translateX(${shiftX}px) translateY(${liftY}px) scale(${scaleVal})`;
}

let lastStepDustTime = 0;
let lastFrameTimestamp = 0;

function spawnFootstepSparkle() {
    if (state.vehicleKey && state.vehicleKey !== 'walk') {
        const trailBox = document.getElementById('vehicleTrailContainer');
        if (trailBox) {
            const vCfg = getVehicleConfig(state.vehicleKey);
            const icons = vCfg.trailIcons || ['✨', '⭐', '💖'];
            const sp = document.createElement('span');
            sp.textContent = icons[Math.floor(Math.random() * icons.length)];
            sp.className = 'step-sparkle absolute text-xs sm:text-sm select-none pointer-events-none';
            sp.style.left = `${Math.round(Math.random() * 10 - 6)}px`;
            sp.style.bottom = state.vehicleKey === 'airplane'
                ? `${24 + Math.round(Math.random() * 16)}px`
                : `${Math.round(Math.random() * 10)}px`;
            trailBox.appendChild(sp);
            setTimeout(() => sp.remove(), 700);
        }
        return;
    }

    const charCfg = getActiveCharacterConfig();
    const princessBox = document.getElementById('footstepSparkleContainer');
    if (princessBox) {
        const sp = document.createElement('span');
        const sparkles = charCfg.heroSparkles || ['✨', '⭐', '💖'];
        sp.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        sp.className = 'step-sparkle absolute text-[11px] sm:text-xs select-none pointer-events-none';
        sp.style.left = `${Math.round(Math.random() * 8 - 4)}px`;
        sp.style.bottom = `${Math.round(Math.random() * 6)}px`;
        princessBox.appendChild(sp);
        setTimeout(() => sp.remove(), 700);
    }

    const pawBox = document.getElementById('pawDustContainer');
    if (pawBox) {
        const paw = document.createElement('span');
        const paws = charCfg.petSparkles || ['🐾', '💗', '✨'];
        paw.textContent = paws[Math.floor(Math.random() * paws.length)];
        paw.className = 'step-sparkle absolute text-[10px] sm:text-[11px] select-none pointer-events-none opacity-85';
        paw.style.left = `${Math.round(Math.random() * 6 - 3)}px`;
        paw.style.bottom = `${Math.round(Math.random() * 5)}px`;
        pawBox.appendChild(paw);
        setTimeout(() => paw.remove(), 700);
    }
}

function animateMainLoop(timestamp) {
    const dt = lastFrameTimestamp ? Math.max(0, Math.min(0.05, (timestamp - lastFrameTimestamp) / 1000)) : 0.016;
    lastFrameTimestamp = timestamp;

    state.cloudOffset = (state.cloudOffset + 0.15) % 1000;
    const clouds = document.getElementById('cloudsLayer');
    if (clouds) {
        clouds.setAttribute('transform', `translate(${-state.cloudOffset * 0.22}, 0)`);
    }

    if (state.isPrincessRunning) {
        const moveSpeed = getVehicleConfig(state.vehicleKey).speed || 5.6;
        state.roadOffset = (state.roadOffset + moveSpeed) % 1280;

        document.querySelectorAll('.road-dash').forEach(dash => {
            const base = parseFloat(dash.getAttribute('data-base'));
            let nx = (base - state.roadOffset) % 1280;
            if (nx < -60) nx += 1280;
            dash.setAttribute('transform', `translate(${nx}, 0)`);
        });

        document.querySelectorAll('.scenery-prop').forEach(prop => {
            const base = parseFloat(prop.getAttribute('data-base'));
            let nx = (base - state.roadOffset * 0.72) % 1300;
            if (nx < -100) nx += 1300;
            prop.setAttribute('transform', `translate(${nx}, 80)`);
        });

        if (timestamp - lastStepDustTime > 140) {
            spawnFootstepSparkle();
            lastStepDustTime = timestamp;
        }
    }

    if (traceState.active) {
        updateAndRenderTracingCanvas(timestamp, dt);
    }

    requestAnimationFrame(animateMainLoop);
}

/* =========================================================================
 * 6. BÀN PHÍM THÍCH ỨNG, HIỂN THỊ ĐỘ KHÓ & LUẬT CHỌN SAI / LÀM LẠI Ở CUỐI
 * ========================================================================= */
function renderNumberCards(currentTask = null) {
    const cfg = getActiveLevelConfig();
    const container = document.getElementById('numberCardsContainer');
    if (!container) return;

    const rawTask = currentTask || state.queue[0] || null;
    const taskRef = rawTask ? getActiveStageExerciseTask(rawTask) : null;
    const isSingleAnswer = Boolean(state.singleAnswerMode);
    const useShuffled = Boolean(
        !isSingleAnswer &&
        Array.isArray(state.activeKeypadOrder) &&
        state.activeKeypadOrder.length === cfg.numbers.length &&
        cfg.numbers.length <= 10
    );
    let displayNumbers = isSingleAnswer && taskRef
        ? [taskRef.num]
        : (useShuffled ? state.activeKeypadOrder : cfg.numbers);

    // Khi phạm vi > 10 số (0–12, 10–20, 0–20...), tự động chọn 6 thẻ đáp án thông minh quanh đáp án đúng cho gọn màn hình!
    if (!isSingleAnswer && displayNumbers.length > 10 && taskRef && typeof ExerciseRegistry !== 'undefined') {
        displayNumbers = ExerciseRegistry.buildSmartChoices(taskRef.num, displayNumbers, 6, 0, 20);
    }

    const layout = getKeypadLayoutClasses(displayNumbers.length);
    container.dataset.level = isSingleAnswer ? 'single' : cfg.key;
    container.dataset.count = String(displayNumbers.length);
    container.dataset.singleAnswer = isSingleAnswer ? 'true' : 'false';
    container.className = `grid ${layout.gridClass}`;

    let html = '';
    displayNumbers.forEach(n => {
        if (isSingleAnswer) {
            html += `
                <button type="button" id="numCard_${n}" onclick="handleNumberPick(${n})"
                    class="num-card single-answer-card font-num ${layout.cardSizeClass} rounded-2xl flex items-center justify-center gap-2.5 text-[#1D4ED8]">
                    <span class="single-answer-num leading-none">${n}</span>
                    <span class="single-answer-hint text-xs sm:text-sm font-bold text-[#1E40AF] bg-[#DBEAFE] border border-[#93C5FD] px-2.5 py-0.5 rounded-xl whitespace-nowrap">
                        ✍️ Xem &amp; viết
                    </span>
                </button>
            `;
        } else {
            html += `
                <button type="button" id="numCard_${n}" onclick="handleNumberPick(${n})"
                    class="num-card ${useShuffled ? 'witch-shuffled-card text-[#6B21A8]' : 'text-[#6D2E46]'} font-num ${layout.cardSizeClass} rounded-2xl flex items-center justify-center">
                    <span>${n}</span>
                </button>
            `;
        }
    });
    container.innerHTML = html;
}

function resetNumberCardsUI() {
    const container = document.getElementById('numberCardsContainer');
    if (!container) return;
    container.querySelectorAll('.num-card').forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('correct-pick', 'wrong-pick');
    });
}

// Hiển thị trạng thái giới hạn chọn sai theo đúng Cấp độ khó (Dễ: 3, Vừa: 1, Khó: 0, Hoàn hảo: đúng cả vòng)
function updateMistakeBadgeUI() {
    const badge = document.getElementById('mistakeStatusBadge');
    if (!badge) return;

    if (state.singleAnswerMode) {
        badge.className = 'bg-[#EFF6FF] border-2 border-[#60A5FA] text-[#1D4ED8] rounded-xl px-2.5 py-0.5 text-[11px] sm:text-xs font-bold flex items-center gap-1 shadow-sm transition-all';
        badge.innerHTML = `<span>👀</span><span>1 đáp án • Xem &amp; tập viết</span>`;
        return;
    }

    const diffCfg = DIFFICULTY_CONFIGS[state.difficultyKey] || DIFFICULTY_CONFIGS['easy'];
    const maxMistakes = diffCfg.maxMistakes;

    if (state.difficultyKey === 'perfect') {
        if (state.wrongCount > 0) {
            badge.className = 'bg-[#FFF7ED] border-2 border-[#FB923C] text-[#C2410C] rounded-xl px-2 py-0.5 text-[10px] sm:text-xs font-bold flex items-center gap-1 shadow-sm transition-all';
            badge.innerHTML = `<span>💎</span><span>Đã nhầm — Hết vòng mình làm tiếp nhé!</span>`;
        } else if (state.roundHasMistake) {
            badge.className = 'bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#B45309] rounded-xl px-2 py-0.5 text-[10px] sm:text-xs font-bold flex items-center gap-1 shadow-sm transition-all';
            badge.innerHTML = `<span>💎</span><span>Vòng này có nhầm — Làm hết để sang vòng mới!</span>`;
        } else {
            badge.className = 'bg-[#EFF6FF] border-2 border-[#60A5FA] text-[#1D4ED8] rounded-xl px-2.5 py-0.5 text-[11px] sm:text-xs font-bold flex items-center gap-1 shadow-sm transition-all';
            badge.innerHTML = `<span>💎</span><span>Hoàn hảo: Chưa sai câu nào!</span>`;
        }
        return;
    }

    if (state.isInvalidated) {
        badge.className = 'bg-[#FFF7ED] border-2 border-[#FB923C] text-[#C2410C] rounded-xl px-2 py-0.5 text-[10px] sm:text-xs font-bold flex items-center gap-1 shadow-sm transition-all';
        badge.innerHTML = `<span>🔄</span><span>Không tính câu này — Làm lại ở cuối!</span>`;
        return;
    }

    if (maxMistakes === 0) {
        // Độ khó Khó: Không được sai (0 lần)
        badge.className = 'bg-[#FFE4E6] border-2 border-[#FB7185] text-[#BE123C] rounded-xl px-2.5 py-0.5 text-[11px] sm:text-xs font-bold flex items-center gap-1 shadow-sm transition-all';
        badge.innerHTML = `<span>🔥</span><span>Không được sai!</span>`;
        return;
    }

    // Độ khó Dễ (3 dấu chân) hoặc Vừa (1 dấu chân)
    let pawsHTML = '';
    for (let i = 1; i <= maxMistakes; i++) {
        const remaining = i > state.wrongCount;
        pawsHTML += `<span class="${remaining ? 'opacity-100' : 'opacity-25 grayscale'}">🐾</span>`;
    }

    const atLimit = state.wrongCount === maxMistakes;
    if (atLimit) {
        badge.className = 'bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#B45309] rounded-xl px-2 py-0.5 text-[11px] sm:text-xs font-bold flex items-center gap-1 shadow-sm transition-all';
    } else if (state.characterKey === 'prince_dog') {
        badge.className = 'bg-[#EFF6FF] border-2 border-[#BFDBFE] text-[#1D4ED8] rounded-xl px-2 py-0.5 text-[11px] sm:text-xs font-bold flex items-center gap-1 shadow-sm transition-all';
    } else {
        badge.className = 'bg-[#fff0f5] border-2 border-[#ffc2d4] text-[#9e1f47] rounded-xl px-2 py-0.5 text-[11px] sm:text-xs font-bold flex items-center gap-1 shadow-sm transition-all';
    }

    if (state.wrongCount === 0) {
        badge.innerHTML = `<span class="tracking-tight">${pawsHTML}</span><span>Cho sai: ${maxMistakes}</span>`;
    } else {
        badge.innerHTML = `<span class="tracking-tight">${pawsHTML}</span><span>Sai: ${state.wrongCount}/${maxMistakes}</span>`;
    }
}

function renderProgressTrack(bounceRetryBadge = false) {
    const isVn = state.activeSubject === 'vn';
    const modeSummary = isVn && typeof getSubjectModesSummary === 'function'
        ? getSubjectModesSummary(state.selectedExerciseModes, state.singleAnswerMode, 'vn')
        : getSelectedModesSummary();
    const levelCfg = getActiveLevelConfig();
    const diffCfg = DIFFICULTY_CONFIGS[state.difficultyKey] || DIFFICULTY_CONFIGS['easy'];
    const goals = state.totalGoals;

    const levelBadge = document.getElementById('currentLevelBadge');
    if (levelBadge) {
        if (isVn) {
            const st = state.activeRoadmapStageId && typeof getRoadmapStageById === 'function'
                ? getRoadmapStageById(state.activeRoadmapStageId)
                : null;
            const vnScopeInfo = typeof VnRoadmap !== 'undefined'
                ? VnRoadmap.getScopeInfo(state.vnFreeScope || 'vowels_tones')
                : { icon: '📖', label: 'Tiếng Việt' };
            const vnShort = st
                ? (state.isAdditionalPracticeRun
                    ? '🟠 Ôn TV'
                    : `${state.singleAnswerMode ? '🌱 ' : ''}${st.icon} ${st.isAssessment ? `KT HP${st.unit}` : (st.isBonusStage ? 'Truyện' : `Chặng ${st.stageNumber}`)}`)
                : `${state.singleAnswerMode ? '🌱 ' : ''}${vnScopeInfo.icon} ${vnScopeInfo.label}`;
            levelBadge.textContent = `📖 ${vnShort} • ${diffCfg.shortTag}`;
            levelBadge.title = `Tiếng Việt • ${modeSummary.title} (${goals} câu) • ${diffCfg.shortTag} (Chạm để đổi chế độ)`;
        } else {
            levelBadge.textContent = `${modeSummary.headerPrefix} ${levelCfg.shortRange} • ${diffCfg.shortTag}`;
            levelBadge.title = `${modeSummary.title} • Cấp ${levelCfg.shortRange} (${goals} câu) • ${diffCfg.shortTag} (Chạm để đổi chế độ)`;
        }
    }

    document.getElementById('validScoreText').textContent = `${state.validCompleted}/${goals}`;

    const pct = Math.min(100, Math.round((state.validCompleted / Math.max(1, goals)) * 100));
    document.getElementById('progressFillBar').style.width = `${pct}%`;

    const retryBadge = document.getElementById('retryQueueBadge');
    if (retryBadge) {
        if (state.difficultyKey === 'perfect') {
            if (state.roundHasMistake) {
                retryBadge.textContent = '🔁 Hết vòng: Đi tiếp';
                retryBadge.title = 'Lượt này đã có câu nhầm — Hết lượt sẽ tự động tiếp tục lượt mới của cấp độ này';
                retryBadge.className = 'bg-[#FFF7ED] border-2 border-[#FB923C] text-[#C2410C] text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-xl whitespace-nowrap shadow-sm transition-all';
            } else {
                retryBadge.textContent = state.perfectRoundAttempt > 1 ? `💎 Vòng ${state.perfectRoundAttempt}` : '💎 Chuẩn 100%';
                retryBadge.title = 'Đúng trọn vẹn cả vòng không sai lần nào để về đích Lâu Đài';
                retryBadge.className = 'bg-[#EFF6FF] border-2 border-[#93C5FD] text-[#1D4ED8] text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-xl whitespace-nowrap shadow-sm transition-all';
            }
        } else {
            // Bộ đếm câu làm lại ở cuối đường: luôn hiện "🔁 Cuối: X" và nổi bật màu cam khi > 0
            let retryRemaining = 0;
            if (state.validCompleted < goals) {
                retryRemaining = state.queue.filter(item => item.isRetry).length -
                    (state.queue[0] && state.queue[0].isRetry && state.isInvalidated ? 1 : 0);
                retryRemaining = Math.max(0, retryRemaining);
            }

            retryBadge.textContent = `🔁 Cuối: ${retryRemaining}`;
            retryBadge.title = 'Số câu phải làm lại ở cuối đường';
            if (retryRemaining > 0) {
                retryBadge.className = 'bg-[#FFF7ED] border-2 border-[#FB923C] text-[#C2410C] text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-xl whitespace-nowrap shadow-sm transition-all';
            } else if (state.characterKey === 'prince_dog') {
                retryBadge.className = 'bg-[#EFF6FF] border-2 border-[#BFDBFE] text-[#1E40AF] text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-xl whitespace-nowrap transition-all';
            } else {
                retryBadge.className = 'bg-[#fff0f5] border-2 border-[#ffc2d4] text-[#9e1f47] text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-xl whitespace-nowrap transition-all';
            }
        }

        if (bounceRetryBadge) {
            retryBadge.classList.remove('badge-bounce');
            void retryBadge.offsetWidth;
            retryBadge.classList.add('badge-bounce');
        }
    }

    updateCastleDistanceVisual();
}

function switchStepView(stepName) {
    state.stepPhase = stepName;
    const countPanel = document.getElementById('countStepPanel');
    const tracePanel = document.getElementById('traceStepPanel');

    if (stepName === 'trace') {
        countPanel.classList.add('hidden');
        tracePanel.classList.remove('hidden');
        tracePanel.classList.remove('panel-enter');
        void tracePanel.offsetWidth;
        tracePanel.classList.add('panel-enter');
    } else {
        traceState.active = false;
        tracePanel.classList.add('hidden');
        countPanel.classList.remove('hidden');
        countPanel.classList.remove('panel-enter');
        void countPanel.offsetWidth;
        countPanel.classList.add('panel-enter');
    }
}

function isGameplayBlockingModalOpen() {
    const ids = ['startModal', 'characterModal', 'victoryModal'];
    return ids.some(id => {
        const el = document.getElementById(id);
        return Boolean(el && !el.classList.contains('hidden'));
    });
}

function getCurrentQuestionSpeechText() {
    if (!state.queue.length || state.validCompleted >= state.totalGoals) return '';
    if (state.currentQuestionSpeech) {
        return state.currentQuestionSpeech;
    }
    const activeTask = getActiveStageExerciseTask(state.queue[0]);
    const itemTheme = COUNTABLE_THEMES[activeTask.themeIdx % COUNTABLE_THEMES.length];
    return `Có bao nhiêu ${itemTheme.name}?`;
}

function speakCurrentQuestion(options = {}) {
    const isAuto = Boolean(options && options.auto);
    const isManual = !isAuto;
    const isQueue = Boolean(options && options.queue);

    if (!state.queue.length || state.validCompleted >= state.totalGoals) return;
    if (isAuto) {
        if (!state.hasStartedOnce || !state.voiceEnabled || !state.autoReadQuestionEnabled) return;
        if (isGameplayBlockingModalOpen()) return;
    }

    const speechText = getCurrentQuestionSpeechText();
    if (!speechText) return;

    if (isManual) {
        SoundFX.playCountChime(3);
    }
    speakVietnamese(speechText, { manual: isManual, queue: isQueue });
}

// Nối tiếp liền mạch sang vòng mới của cùng cấp độ trong chế độ Hoàn hảo (không hiện popup dừng/làm lại)
function continueNextPerfectRound() {
    state.perfectRoundAttempt++;
    state.roundHasMistake = false;
    state.validCompleted = 0;
    state.stars = 0;
    state.hazardsCleared = 0;
    state.witchesDefeated = 0;
    state.queue = buildInitialQueue(state.levelKey, state.orderMode, state.selectedExerciseModes);
    renderProgressTrack(true);
    const charCfg = getActiveCharacterConfig();
    showKittenBubble(`${charCfg.petCallShort} Vòng ${state.perfectRoundAttempt}! 💎`, 1600);
    const nextRoundMsg = `💎 Tiếp tục Vòng ${state.perfectRoundAttempt}! Bé làm thật chuẩn để đúng hết cả vòng nhé!`;
    speakVietnamese('Mình tiếp tục lượt mới, bé làm thật chuẩn để đúng hết cả vòng nhé!', { queue: true });
    loadCurrentObstacle(true, nextRoundMsg);
}

function loadCurrentObstacle(animateRunIn = true, customBannerMsg = null) {
    if (state.difficultyKey === 'perfect') {
        if (state.queue.length === 0) {
            if (!state.roundHasMistake && state.validCompleted >= state.totalGoals) {
                reachFairytaleCastle();
            } else {
                continueNextPerfectRound();
            }
            return;
        }
    } else if (state.validCompleted >= state.totalGoals || state.queue.length === 0) {
        reachFairytaleCastle();
        return;
    }

    const currentTask = state.queue[0];
    const encounterType = currentTask.encounterType || 'normal';
    const isWitchStage = encounterType === 'witch';
    const isHazardStage = encounterType === 'hazard';

    // Khi đến lượt câu mới (hoặc câu làm lại ở cuối), cấp lại trạng thái mới theo đúng maxMistakes của độ khó đang chơi
    if (typeof VnSpeech !== 'undefined') VnSpeech.stop();
    state.wrongCount = 0;
    state.stageHasMistake = false;
    state.isInvalidated = false;
    state.activeKeypadOrder = null;
    nextSequentialTapCount = 0;
    resetPrincessFallState(true);
    clearEncounterTransientEffects();
    if (isWitchStage && !currentTask.witchShieldsLeft) {
        currentTask.witchShieldsLeft = currentTask.witchMaxShields || 2;
    }
    if (!animateRunIn) {
        setPrincessRunningVisuals(false);
    }

    const activeExerciseTask = getActiveStageExerciseTask(currentTask);
    if (state.hasStartedOnce) {
        beginSessionAttemptRecord(activeExerciseTask, currentTask);
    }

    switchStepView('count');
    renderNumberCards(activeExerciseTask);
    resetNumberCardsUI();
    updateMistakeBadgeUI();
    renderProgressTrack(false);

    const retryTurnTag = document.getElementById('retryTurnTag');
    if (retryTurnTag) {
        retryTurnTag.classList.toggle('hidden', !currentTask.isRetry);
    }

    const roadSign = document.getElementById('roadMysterySign');
    if (roadSign) {
        roadSign.textContent = '?';
        roadSign.classList.remove('mystery-box-reveal', 'obstacle-clearing');
        roadSign.classList.add('mystery-box-idle');
    }

    const obsContainer = document.getElementById('obstacleContainer');
    const obsVisual = document.getElementById('obstacleVisual');
    const tagEl = document.getElementById('obstacleNameTag');
    const witchWrap = document.getElementById('witchActorContainer');
    const witchVis = document.getElementById('witchVisual');

    obsVisual.classList.remove('obstacle-clearing', 'hazard-pushback', 'hazard-boulder-clearing');

    // Thiết lập khung cảnh & diễn viên theo loại thử thách: Thường | Vật Cản Đặc Biệt | Phù Thủy
    if (isWitchStage) {
        if (obsContainer) obsContainer.classList.add('hidden');
        setSceneryEncounterMood('witch');

        if (witchWrap && witchVis) {
            witchVis.innerHTML = buildSceneWitchSVG();
            witchVis.className = 'witch-hover w-[78px] sm:w-[98px] relative';
            witchWrap.classList.remove('hidden', 'witch-fly-away', 'witch-swoop-in');
            void witchWrap.offsetWidth;
            witchWrap.classList.add('witch-swoop-in');
        }
        renderWitchShieldsUI(currentTask.witchShieldsLeft || 2);
    } else if (isHazardStage) {
        if (obsContainer) obsContainer.classList.remove('hidden');
        if (witchWrap) witchWrap.classList.add('hidden');

        const hCfg = getSpecialHazardConfig(currentTask.hazardKey);
        setSceneryEncounterMood('hazard', hCfg.key);
        obsVisual.innerHTML = hCfg.svg;

        if (tagEl) {
            tagEl.textContent = hCfg.shortTag;
            tagEl.className = 'text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-sm mb-0.5 whitespace-nowrap border-2';
            tagEl.style.backgroundColor = hCfg.badgeBg;
            tagEl.style.borderColor = hCfg.badgeBorder;
            tagEl.style.color = hCfg.badgeColor;
        }
    } else {
        if (obsContainer) obsContainer.classList.remove('hidden');
        if (witchWrap) witchWrap.classList.add('hidden');
        setSceneryEncounterMood('normal');

        const obstacleInfo = OBSTACLE_DESIGNS[currentTask.obsIdx % OBSTACLE_DESIGNS.length];
        obsVisual.innerHTML = obstacleInfo.svg;

        if (tagEl) {
            tagEl.style.backgroundColor = '';
            tagEl.style.borderColor = '';
            tagEl.style.color = '';
            if (state.difficultyKey === 'perfect') {
                const stepInRound = Math.max(1, state.totalGoals - state.queue.length + 1);
                tagEl.textContent = state.perfectRoundAttempt > 1
                    ? `💎 Vòng ${state.perfectRoundAttempt} • Câu ${stepInRound}/${state.totalGoals}`
                    : `💎 Chặng ${stepInRound} / ${state.totalGoals}`;
                tagEl.className = 'bg-[#EFF6FF]/95 border-2 border-[#60A5FA] text-[#1D4ED8] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-sm mb-0.5 whitespace-nowrap';
            } else if (currentTask.isRetry) {
                tagEl.textContent = `🔁 Câu làm lại!`;
                tagEl.className = 'bg-[#FFF7ED] border-2 border-[#FB923C] text-[#C2410C] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-sm mb-0.5 whitespace-nowrap';
            } else {
                tagEl.textContent = `Chặng ${Math.min(state.totalGoals, state.validCompleted + 1)} / ${state.totalGoals}`;
                tagEl.className = state.characterKey === 'prince_dog'
                    ? 'bg-white/95 border-2 border-[#60A5FA] text-[#1D4ED8] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-sm mb-0.5 whitespace-nowrap'
                    : 'bg-white/95 border-2 border-[#ff85a8] text-[#9e1f47] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-sm mb-0.5 whitespace-nowrap';
            }
        }
    }

    // Dựng giao diện dạng bài tập của chặng hiện tại (Đếm, Khung 10 ô, Tô màu, Tranh, So sánh, Thứ tự, Không gian)
    setupAndRenderStageExercise(activeExerciseTask, customBannerMsg);

    // Nếu là Phù Thủy & bùa đảo thẻ số không dùng được cho bài hiện tại -> tự chuyển sang Bùa Bong Bóng dễ thương!
    if (isWitchStage) {
        const cfg = getActiveLevelConfig();
        const canUseShuffle = Boolean(
            !state.singleAnswerMode &&
            cfg.numbers.length >= 2 &&
            state.activeExercise &&
            state.activeExercise.usesNumberKeypad
        );
        if (currentTask.witchSpellKey === 'shuffle_cards' && !canUseShuffle) {
            currentTask.witchSpellKey = 'bubble_pet';
        }
        refreshWitchShuffledKeypad(currentTask, activeExerciseTask);
        if (currentTask.witchSpellKey === 'bubble_pet') {
            setMagicBubbleTrap(true, false);
        }
    }

    updateEncounterStatusTagUI(currentTask);

    if (animateRunIn) {
        state.isTransitioning = true;
        if (!isWitchStage && obsContainer) {
            obsContainer.style.transition = 'none';
            obsContainer.style.transform = 'translateX(260px)';
            obsContainer.style.opacity = '1';
        }

        const isVehicle = state.vehicleKey && state.vehicleKey !== 'walk';
        setHeroesPosition('1%', 42);
        setPrincessRunningVisuals(true);
        SoundFX.playVehicleStart(state.vehicleKey);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                if (!isWitchStage && obsContainer) {
                    obsContainer.style.transition = 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease';
                    obsContainer.style.transform = 'translateX(0px)';
                }
                setHeroesPosition(isVehicle ? '3%' : '4%', 46);
            });
        });

        scheduleGameTimeout(() => {
            setPrincessRunningVisuals(false);
            state.isTransitioning = false;

            // Hiệu ứng xuất hiện bất ngờ của Phù Thủy hoặc Vật Cản Đặc Biệt
            if (isWitchStage) {
                const spellCfg = getWitchSpellConfig(currentTask.witchSpellKey);
                SoundFX.playWitchAppear();
                showEncounterAlert(spellCfg.alertText, { bg: '#FAF5FF', border: '#A855F7', color: '#6B21A8' });
                showWitchBubble(spellCfg.witchBubbleIntro, 2800);
                if (currentTask.witchSpellKey === 'bubble_pet') {
                    const charCfg = getActiveCharacterConfig();
                    if (isVehicle) {
                        showVehicleBubble(`${charCfg.petCallShort} Bong bóng bay kìa! 🫧`, 2000);
                    } else {
                        showKittenBubble(`${charCfg.petCallShort} Cứu với! 🫧`, 2000);
                    }
                }
                if (!customBannerMsg) {
                    const speechEl = document.getElementById('speechText');
                    if (speechEl && speechEl.textContent) {
                        setFeedback(`🧙‍♀️ Phá khiên 1/2: ${speechEl.textContent}`, 'encourage');
                    }
                }
                if (!isGameplayBlockingModalOpen()) {
                    const questionSpeech = state.autoReadQuestionEnabled ? getCurrentQuestionSpeechText() : '';
                    speakVietnameseSequence([spellCfg.introSpeech, questionSpeech], { queue: true });
                }
            } else if (isHazardStage) {
                const hCfg = getSpecialHazardConfig(currentTask.hazardKey);
                SoundFX.playHazardAppear(hCfg.key);
                showEncounterAlert(hCfg.alertText, { bg: hCfg.badgeBg, border: hCfg.badgeBorder, color: hCfg.badgeColor });
                if (isVehicle) {
                    showVehicleBubble(hCfg.heroBubble, 2200);
                } else {
                    showPrincessBubble(hCfg.heroBubble, 2200, 'trip');
                    showKittenBubble(hCfg.petBubble, 1900);
                }
                if (!customBannerMsg) {
                    const speechEl = document.getElementById('speechText');
                    if (speechEl && speechEl.textContent) {
                        setFeedback(`${hCfg.icon} ${hCfg.shortTag}: ${speechEl.textContent}`, 'encourage');
                    }
                }
                if (!isGameplayBlockingModalOpen()) {
                    const questionSpeech = state.autoReadQuestionEnabled ? getCurrentQuestionSpeechText() : '';
                    speakVietnameseSequence([hCfg.introSpeech, questionSpeech], { queue: true });
                }
            } else {
                speakCurrentQuestion({ auto: true, queue: true });
            }
        }, 740);
    } else {
        const isVehicle = state.vehicleKey && state.vehicleKey !== 'walk';
        setHeroesPosition(isVehicle ? '3%' : '4%', 46);
        if (obsContainer) {
            obsContainer.style.transform = 'translateX(0px)';
            obsContainer.style.opacity = '1';
        }
        speakCurrentQuestion({ auto: true });
    }
}

// Chạm từng hình để đếm: nảy nhẹ, sáng viền vàng + ngôi sao ⭐ & chuông nhạc cao dần (không hiện chữ số)
function tapCountingItem(itemIdx) {
    const itemBtn = document.getElementById(`countItem_${itemIdx}`);
    const bubble = document.getElementById(`countBubble_${itemIdx}`);
    if (!itemBtn || !bubble) return;

    let assignedStep = parseInt(itemBtn.getAttribute('data-step') || '0', 10);
    if (assignedStep === 0) {
        nextSequentialTapCount++;
        assignedStep = nextSequentialTapCount;
        itemBtn.setAttribute('data-step', String(assignedStep));
        bubble.classList.remove('hidden');
        itemBtn.classList.add('bg-[#FFFDF0]', 'border-[#FFB703]');
    }

    SoundFX.playCountChime(assignedStep);

    itemBtn.classList.remove('item-counted');
    void itemBtn.offsetWidth;
    itemBtn.classList.add('item-counted');
}

function resetSessionAttempts() {
    state.sessionAttempts = [];
    state.activeAttemptRecord = null;
}

function beginSessionAttemptRecord(activeTask, parentTask = null) {
    if (!activeTask) return null;
    const isWitch = Boolean(parentTask && parentTask.encounterType === 'witch');
    const isWitchPhase1 = Boolean(activeTask.isWitchPhase1);
    const record = {
        order: state.sessionAttempts.length + 1,
        subject: activeTask.subject || state.activeSubject || 'math',
        itemLabel: '',
        num: activeTask.num,
        modeKey: activeTask.modeKey || 'classic',
        isRetry: Boolean((parentTask && parentTask.isRetry) || activeTask.isRetry),
        isWitchPhase1,
        isWitchPhase2: isWitch && !isWitchPhase1,
        roundAttempt: state.difficultyKey === 'perfect' ? state.perfectRoundAttempt : 1,
        wrongCount: 0,
        wrongDetails: [],
        wasInvalidated: false,
        completed: false
    };
    state.sessionAttempts.push(record);
    state.activeAttemptRecord = record;
    return record;
}

function recordSessionAttemptMistake(activeTask, parentTask, mistakeMeta = null) {
    if (!state.hasStartedOnce) return;
    if (!state.activeAttemptRecord && activeTask) {
        beginSessionAttemptRecord(activeTask, parentTask);
    }
    const rec = state.activeAttemptRecord;
    if (!rec) return;
    rec.wrongCount++;
    if (mistakeMeta && mistakeMeta.wrongPickLabel) {
        rec.wrongDetails.push(String(mistakeMeta.wrongPickLabel));
    }
}

function markCurrentSessionAttemptCompleted() {
    if (state.activeAttemptRecord) {
        state.activeAttemptRecord.completed = true;
    }
}

function buildSessionAnalysisSummary() {
    const records = Array.isArray(state.sessionAttempts)
        ? state.sessionAttempts.filter(r => r && (r.completed || r.wrongCount > 0))
        : [];
    const initialRecords = records.filter(r => !r.isRetry);
    const cleanInitialCount = initialRecords.filter(r => r.wrongCount === 0).length;
    const wrongRecords = records.filter(r => r.wrongCount > 0);
    const totalWrongTaps = wrongRecords.reduce((sum, r) => sum + r.wrongCount, 0);

    const byNumberMap = new Map();
    wrongRecords.forEach(r => {
        if (!byNumberMap.has(r.num)) {
            byNumberMap.set(r.num, {
                num: r.num,
                wrongQuestions: 0,
                totalWrongs: 0,
                modes: []
            });
        }
        const entry = byNumberMap.get(r.num);
        entry.wrongQuestions++;
        entry.totalWrongs += r.wrongCount;
        if (r.modeKey && !entry.modes.includes(r.modeKey)) {
            entry.modes.push(r.modeKey);
        }
    });

    const numberBreakdown = Array.from(byNumberMap.values()).sort((a, b) => {
        if (b.totalWrongs !== a.totalWrongs) return b.totalWrongs - a.totalWrongs;
        if (b.wrongQuestions !== a.wrongQuestions) return b.wrongQuestions - a.wrongQuestions;
        return a.num - b.num;
    });

    const missedNumbersAsc = Array.from(byNumberMap.keys()).sort((a, b) => a - b);

    return {
        totalAttempts: records.length,
        initialTotal: initialRecords.length || records.length,
        cleanInitialCount,
        wrongRecords,
        totalWrongTaps,
        numberBreakdown,
        missedNumbersAsc,
        hasMultiplePerfectRounds: state.difficultyKey === 'perfect' && state.perfectRoundAttempt > 1
    };
}

// Hàm dùng chung khi bé hoàn thành phần tương tác của bất kì dạng bài nào -> Phá khiên Phù Thủy, Tập Viết hoặc Đi tiếp (skipTracing)
function completeInteractiveStage(customSuccessSpeech, customSuccessBanner, delayBeforeTraceMs = 2400, meta = {}) {
    if (!state.queue.length) return;
    const currentTask = state.queue[0];
    const activeTask = getActiveStageExerciseTask(currentTask);
    const targetNum = (meta && meta.answerNum !== undefined)
        ? meta.answerNum
        : (activeTask.resolvedAnswerNum !== undefined ? activeTask.resolvedAnswerNum : activeTask.num);
    const modeKey = (meta && meta.modeKey) || activeTask.modeKey || 'classic';

    markCurrentSessionAttemptCompleted();
    state.isTransitioning = true;
    revealStageMysteryBox(targetNum);

    // Nếu đang ở Đợt 1 của chặng Phù Thủy (còn 2 khiên) -> Phá Khiên 1 và sang ngay câu Đợt 2!
    if (currentTask.encounterType === 'witch' && (currentTask.witchShieldsLeft || 0) > 1) {
        resolveWitchShield1Break(currentTask);
        return;
    }

    // Xác định câu này CÓ mở Bước 2 Tập viết (Số 0–20 của Toán hoặc 29 Chữ cái thường Học phần 1 Tiếng Việt) hay BỎ QUA mượt mà
    const isVnTask = activeTask.subject === 'vn' || state.activeSubject === 'vn';
    const rawTraceVal = (meta && meta.traceTarget) ? meta.traceTarget : targetNum;
    const isTraceableLetter = isVnTask && typeof isTraceableVnLetter === 'function' && isTraceableVnLetter(rawTraceVal);
    const numVal = Number(targetNum);
    const isTraceableNum = !isVnTask && Number.isInteger(numVal) && numVal >= 0 && numVal <= 20;
    const traceTargetVal = isTraceableLetter ? String(rawTraceVal).trim().toLowerCase() : numVal;
    const tracingToggleOn = isVnTask ? Boolean(state.vnTracingEnabled) : Boolean(state.adventureTracingEnabled);
    let shouldOpenTrace = false;
    if (meta && meta.forceSkipTrace) {
        shouldOpenTrace = false;
    } else if (activeTask.forceTrace && (isTraceableNum || isTraceableLetter)) {
        shouldOpenTrace = true;
    } else if (typeof ExerciseRegistry !== 'undefined') {
        shouldOpenTrace = ExerciseRegistry.shouldTraceForResult(modeKey, traceTargetVal, tracingToggleOn);
    } else {
        shouldOpenTrace = tracingToggleOn && (isTraceableNum || isTraceableLetter);
    }

    const roadSign = document.getElementById('roadMysterySign');
    if (roadSign) {
        roadSign.classList.remove('mystery-box-idle');
        roadSign.classList.add('mystery-box-reveal');
        roadSign.textContent = isTraceableLetter ? traceTargetVal : (isTraceableNum ? String(numVal) : '✓');
    }

    spawnMagicBurst();
    recoverPrincessFromFall();
    triggerCatReaction('cheer');
    SoundFX.playCorrectFanfare();
    SoundFX.playPetSound(0.18, 1.12);

    if (shouldOpenTrace) {
        const targetLabel = typeof formatTraceTargetLabel === 'function' ? formatTraceTargetLabel(traceTargetVal) : `số ${traceTargetVal}`;
        const targetSpeech = typeof formatTraceTargetSpeech === 'function' ? formatTraceTargetSpeech(traceTargetVal) : `số ${traceTargetVal}`;
        if (currentTask.encounterType === 'witch') {
            speakVietnamese(`Đúng rồi! ${targetSpeech}! Bé viết ${targetSpeech} để tung phép cuối đuổi phù thủy nhé!`);
            setFeedback(`🪄 Chuẩn rồi! Bé chuẩn bị tập tô ${targetLabel} để phá tan khiên cuối của Phù Thủy!`, 'success');
        } else if (currentTask.encounterType === 'hazard') {
            const hCfg = getSpecialHazardConfig(currentTask.hazardKey);
            speakVietnamese(`Đúng rồi! Viết ${targetSpeech} để vượt qua ${hCfg.name} nhé!`);
            setFeedback(`${hCfg.icon} Đúng rồi! Bé chuẩn bị tập tô ${targetLabel} để vượt qua ${hCfg.name}!`, 'success');
        } else {
            speakVietnamese(customSuccessSpeech || `Đúng rồi! ${targetSpeech}!`);
            setFeedback(customSuccessBanner || `🌟 Đúng rồi! Bé chuẩn bị tập tô ${targetLabel} nhé!`, 'success');
        }

        scheduleGameTimeout(() => {
            openNumberTracingStep(traceTargetVal);
            state.isTransitioning = false;
        }, delayBeforeTraceMs);
    } else {
        // Nhánh KHÔNG tập viết: Ăn mừng ngắn rồi gọi thẳng finalizeCompletedStage (vẫn đánh bại Phù Thủy, vượt Vật cản & chọn thưởng bình thường!)
        const cleanBanner = customSuccessBanner || (isTraceableNum ? `🌟 Chính xác! Số ${numVal}! Tuyệt vời quá!` : `🌟 Tuyệt vời! Bé trả lời chính xác rồi!`);
        const cleanSpeech = customSuccessSpeech || (isTraceableNum ? `Đúng rồi! Số ${numVal}! Giỏi quá!` : `Tuyệt vời! Bé làm đúng rồi!`);
        setFeedback(cleanBanner, 'success');
        speakVietnamese(cleanSpeech);

        if (typeof finalizeCompletedStage === 'function') {
            finalizeCompletedStage({
                didTrace: false,
                targetNum: traceTargetVal,
                waitMs: currentTask.encounterType === 'witch' ? 1950 : 1400
            });
        }
    }
}

// Hàm dùng chung ghi nhận 1 lần làm sai cho mọi dạng bài (hỗ trợ đầy đủ Dễ, Vừa, Khó, Hoàn hảo & Hàng đợi làm lại)
function registerExerciseMistake(specificHintBanner, specificHintSpeech, mistakeMeta = null) {
    if (!state.queue.length) return;
    const currentTask = state.queue[0];
    const activeTask = getActiveStageExerciseTask(currentTask);
    const targetNum = currentTask.num;

    state.wrongCount++;
    state.stageHasMistake = true;
    recordSessionAttemptMistake(activeTask, currentTask, mistakeMeta);

    // Ghi nhận hạng mục sai nếu đang ở Cổng Kiểm Tra Unit 1 (Lesson 39) hoặc Ôn Bổ Sung (Lesson 40)
    if ((state.isAssessmentRun || state.isAdditionalPracticeRun) && currentTask.assessmentCat) {
        if (!Array.isArray(state.assessmentWeakSet)) state.assessmentWeakSet = [];
        if (!state.assessmentWeakSet.includes(currentTask.assessmentCat)) {
            state.assessmentWeakSet.push(currentTask.assessmentCat);
        }
    }

    // Hiệu ứng phản đòn tinh nghịch của Phù Thủy hoặc rung lắc của Vật Cản Đặc Biệt
    if (currentTask.encounterType === 'witch') {
        const witchVis = document.getElementById('witchVisual');
        if (witchVis) {
            witchVis.classList.remove('witch-casting', 'witch-hit');
            void witchVis.offsetWidth;
            witchVis.classList.add('witch-casting');
            if (witchAnimTimer) clearTimeout(witchAnimTimer);
            witchAnimTimer = setTimeout(() => {
                witchVis.classList.remove('witch-casting');
                witchAnimTimer = null;
            }, 560);
        }
        spawnMagicBeam('witch-to-hero', ['🔮', '💜', '✨']);
        SoundFX.playWitchSpellZap();
        const zapLine = WITCH_QUOTES.wrongZap[state.wrongCount % WITCH_QUOTES.wrongZap.length];
        showWitchBubble(zapLine, 2100);
    } else if (currentTask.encounterType === 'hazard') {
        const obsVisual = document.getElementById('obstacleVisual');
        if (obsVisual) {
            obsVisual.classList.remove('hazard-pushback');
            void obsVisual.offsetWidth;
            obsVisual.classList.add('hazard-pushback');
            if (hazardAnimTimer) clearTimeout(hazardAnimTimer);
            hazardAnimTimer = setTimeout(() => {
                obsVisual.classList.remove('hazard-pushback');
                hazardAnimTimer = null;
            }, 580);
        }
        SoundFX.playHazardPushback(currentTask.hazardKey);
    }

    // Nếu đang đi xe mà trả lời sai -> rớt khỏi xe, xe biến mất luôn và quay về đi bộ
    const lostVehicleKey = ejectFromVehicleOnMistake();
    const lostVehicleCfg = lostVehicleKey ? getVehicleConfig(lostVehicleKey) : null;
    const lostPrefixBanner = lostVehicleCfg
        ? `💨 Rớt khỏi ${lostVehicleCfg.name.toLowerCase()} rồi — đi bộ thôi! `
        : '';
    const lostPrefixSpeech = lostVehicleCfg
        ? `Ối, rớt khỏi ${lostVehicleCfg.name.toLowerCase()} rồi, đi bộ thôi! `
        : '';

    const hazardWrongBubble = currentTask.encounterType === 'hazard'
        ? getSpecialHazardConfig(currentTask.hazardKey).wrongBubble
        : null;

    triggerCatReaction(lostVehicleKey ? 'fall-off' : 'sad');

    if (state.difficultyKey === 'perfect') {
        const firstMistakeInRound = !state.roundHasMistake;
        const justInvalidated = state.wrongCount === 1;
        state.roundHasMistake = true;
        state.isInvalidated = true;
        if (state.activeAttemptRecord) state.activeAttemptRecord.wasInvalidated = true;

        updateMistakeBadgeUI();
        renderProgressTrack(firstMistakeInRound);
        triggerPrincessTrip({ isLimitExceeded: justInvalidated, fromVehicleKey: lostVehicleKey, bubbleText: lostVehicleKey ? null : hazardWrongBubble });

        if (justInvalidated) {
            setFeedback(`${lostPrefixBanner}${specificHintBanner || '💎 Chưa đúng rồi! Bé làm tiếp nhé, hết vòng mình rèn lại cho chuẩn 100%!'}`, 'encourage');
            speakVietnamese(`${lostPrefixSpeech}${specificHintSpeech || 'Chưa đúng rồi, bé nhìn kĩ lại để đi tiếp nhé!'}`);
        } else {
            setFeedback(`${lostPrefixBanner}${specificHintBanner || '😊 Bé quan sát kĩ lại để đi tiếp nào!'}`, 'encourage');
            speakVietnamese(`${lostPrefixSpeech}${specificHintSpeech || 'Bé nhìn kĩ lại nhé!'}`);
        }
        return;
    }

    const diffCfg = DIFFICULTY_CONFIGS[state.difficultyKey] || DIFFICULTY_CONFIGS['easy'];
    const maxMistakes = diffCfg.maxMistakes;

    if (!state.isInvalidated && state.wrongCount > maxMistakes) {
        state.isInvalidated = true;
        if (state.activeAttemptRecord) state.activeAttemptRecord.wasInvalidated = true;

        state.queue.push({
            num: targetNum,
            subject: currentTask.subject || state.activeSubject || 'math',
            stageId: currentTask.stageId || null,
            vnScope: currentTask.vnScope || null,
            vnCustomSymbols: Array.isArray(currentTask.vnCustomSymbols) ? [...currentTask.vnCustomSymbols] : null,
            vnPayload: currentTask.vnPayload || null,
            assessmentCat: currentTask.assessmentCat || null,
            isRetry: true,
            obsIdx: (currentTask.obsIdx + 3) % OBSTACLE_DESIGNS.length,
            themeIdx: pickRandomFreshThemeIdx(),
            modeKey: currentTask.modeKey || 'classic',
            variantSeed: (currentTask.variantSeed || 0) + 1,
            encounterType: 'normal',
            hazardKey: null,
            witchSpellKey: null
        });

        updateMistakeBadgeUI();
        renderProgressTrack(true);
        triggerPrincessTrip({ isLimitExceeded: true, fromVehicleKey: lostVehicleKey, bubbleText: lostVehicleKey ? null : hazardWrongBubble });

        const retryVoice = 'Tiếc quá, câu này mình làm lại ở cuối nhé! Giờ bé hoàn thành câu này để đi tiếp nào!';
        setFeedback(`🔄 Làm lại ở cuối! ${lostPrefixBanner}${specificHintBanner || retryVoice}`, 'warning');
        speakVietnamese(`${lostPrefixSpeech}${retryVoice}`);
    } else if (state.isInvalidated) {
        triggerPrincessTrip({ isLimitExceeded: false, fromVehicleKey: lostVehicleKey, bubbleText: lostVehicleKey ? null : hazardWrongBubble });
        setFeedback(`🔄 ${lostPrefixBanner}${specificHintBanner || 'Câu này làm lại ở cuối nhé! Giờ bé tìm đáp án đúng để đi tiếp nào!'}`, 'warning');
        speakVietnamese(`${lostPrefixSpeech}${specificHintSpeech || 'Bé nhìn kĩ lại để đi tiếp nào!'}`);
    } else {
        updateMistakeBadgeUI();
        triggerPrincessTrip({ isLimitExceeded: false, fromVehicleKey: lostVehicleKey, bubbleText: lostVehicleKey ? null : hazardWrongBubble });
        if (state.wrongCount === maxMistakes) {
            setFeedback(`⚠️ Hết lượt sai (${state.wrongCount}/${maxMistakes})! ${lostPrefixBanner}${specificHintBanner || 'Bé cẩn thận kẻo làm lại ở cuối nhé!'}`, 'encourage');
            speakVietnamese(`${lostPrefixSpeech}${specificHintSpeech || 'Bé làm thật kĩ kẻo phải làm lại ở cuối nhé!'}`);
        } else {
            setFeedback(`Sai ${state.wrongCount}/${maxMistakes}: ${lostPrefixBanner}${specificHintBanner || 'Bé thử lại nhé!'}`, 'encourage');
            speakVietnamese(`${lostPrefixSpeech}${specificHintSpeech || 'Chưa đúng rồi, bé thử lại nhé!'}`);
        }
    }
}

function handleNumberPick(chosenNum) {
    if (state.isTransitioning || state.stepPhase !== 'count' || !state.queue.length || state.validCompleted >= state.totalGoals) return;

    const currentTask = state.queue[0];
    const activeTask = getActiveStageExerciseTask(currentTask);
    const targetNum = activeTask.num;
    const cardBtn = document.getElementById(`numCard_${chosenNum}`);
    if (!cardBtn || cardBtn.disabled) return;

    if (chosenNum === targetNum) {
        cardBtn.classList.add('correct-pick');
        const isSingleMode = Boolean(state.singleAnswerMode);
        completeInteractiveStage(
            isSingleMode ? `Số ${targetNum}! Cùng tập viết số ${targetNum} nào!` : `Đúng rồi! Số ${targetNum}!`,
            isSingleMode
                ? `🌟 Số ${targetNum}! Bé sẵn sàng tập viết số ${targetNum} nhé!`
                : `🌟 Đúng rồi! Số ${targetNum}! Bé nhìn kĩ số ${targetNum} rồi chuẩn bị tập viết nhé!`,
            isSingleMode ? 1550 : 2600
        );
    } else {
        cardBtn.disabled = true;
        cardBtn.classList.add('wrong-pick');
        registerExerciseMistake(
            'Chưa đúng rồi! Bé đếm kĩ lại rồi chọn số khác nhé!',
            'Chưa đúng rồi, bé đếm kĩ lại nhé!',
            { wrongPickLabel: `chọn ${chosenNum}`, wrongNum: chosenNum }
        );
    }
}

function setFeedback(message, type = 'normal') {
    const banner = document.getElementById('feedbackBanner');
    const textEl = document.getElementById('speechText');
    textEl.textContent = message;
    banner.dataset.feedbackType = type;

    if (type === 'success') {
        banner.className = 'shrink-0 text-center text-xs sm:text-sm font-bold text-[#15803D] bg-[#DCFCE7] rounded-xl py-1 px-2 transition-all';
    } else if (type === 'warning') {
        banner.className = 'shrink-0 text-center text-xs sm:text-sm font-bold text-[#C2410C] bg-[#FFEDD5] border border-[#FB923C] rounded-xl py-1 px-2 transition-all';
    } else if (type === 'encourage') {
        banner.className = 'shrink-0 text-center text-xs sm:text-sm font-bold text-[#B45309] bg-[#FEF3C7] rounded-xl py-1 px-2 transition-all';
    } else if (state.characterKey === 'prince_dog') {
        banner.className = 'shrink-0 text-center text-xs sm:text-sm font-bold text-[#1D4ED8] bg-[#EFF6FF] rounded-xl py-1 px-2 transition-all';
    } else {
        banner.className = 'shrink-0 text-center text-xs sm:text-sm font-bold text-[#c9184a] bg-[#fff0f5] rounded-xl py-1 px-2 transition-all';
    }
}

/* =========================================================================
 * 8B. BẢNG PHẦN THƯỞNG XEN KẼ: CHỌN PHƯƠNG TIỆN <-> CHỌN ĐỒ UỐNG SAU KHI TẬP VIẾT
 * ========================================================================= */
function isNextStepCastleVictory() {
    if (state.difficultyKey === 'perfect') {
        return state.queue.length === 0 && !state.roundHasMistake && state.validCompleted >= state.totalGoals;
    }
    return state.validCompleted >= state.totalGoals || state.queue.length === 0;
}

// Luân phiên sau mỗi câu hoàn thành ĐÚNG NGAY TỪ LẦN CHỌN ĐẦU TIÊN: lượt chẵn (0, 2, 4...) chọn xe | lượt lẻ (1, 3, 5...) chọn đồ uống
// Nếu câu/chặng vừa rồi có ít nhất 1 lần chọn sai (kể cả Khiên 1 Phù Thủy) -> bỏ qua chọn thưởng, nhắc nhẹ và đi tiếp!
function openRewardPickerAfterTrace(context = {}) {
    const hadMistakeInStage = Boolean(
        context && typeof context.hadMistakeInStage === 'boolean'
            ? context.hadMistakeInStage
            : (state.stageHasMistake || state.wrongCount > 0)
    );

    if (hadMistakeInStage) {
        continueWithoutRewardAfterTrace(context);
        return;
    }

    if (state.rewardTurnIndex % 2 === 1) {
        openDrinkPickerAfterTrace(context);
    } else {
        openVehiclePickerAfterTrace(context);
    }
}

// Bỏ qua bảng chọn xe / chọn đồ uống khi học sinh đã chọn sai ở chặng vừa rồi,
// giữ nguyên lượt thưởng luân phiên cho câu đúng ngay lần đầu tiếp theo và hiện lời nhắc khích lệ nhẹ nhàng
function continueWithoutRewardAfterTrace(action = {}) {
    state.isTransitioning = true;

    const charCfg = getActiveCharacterConfig();
    const wasInvalidated = Boolean(action.wasInvalidated);
    const nextBannerMessage = action.nextBannerMessage || null;
    const isWitchEncounter = action.completedEncounterType === 'witch';
    const nextRewardIsDrink = state.rewardTurnIndex % 2 === 1;
    const nextRewardName = nextRewardIsDrink ? 'chọn đồ uống' : 'chọn xe';
    const nextRewardIcon = nextRewardIsDrink ? '🧋' : '🚲';
    const goingToCastle = isNextStepCastleVictory();
    const willRestartPerfectRound = state.difficultyKey === 'perfect' && state.queue.length === 0 && !goingToCastle;

    switchStepView('count');
    resetPrincessFallState(true);
    clearDrinkTransientEffects();

    let reminderBanner;
    let reminderSpeech;
    let alertText;

    if (goingToCastle) {
        reminderBanner = `💡 Lần này chọn sai trước nên chưa được ${nextRewardName} ${nextRewardIcon} — mình cùng đi tiếp về Lâu Đài nhé!`;
        reminderSpeech = `Lần này bé có chọn nhầm trước nên chưa được ${nextRewardName}, mình đi tiếp về lâu đài nhé!`;
        alertText = `${nextRewardIcon} Đúng ngay lần đầu mới được ${nextRewardName} nhé!`;
    } else if (willRestartPerfectRound) {
        reminderBanner = `💡 Chưa được ${nextRewardName} ${nextRewardIcon}! Vòng mới bé chọn đúng ngay từ lần đầu để được ${nextRewardName} nhé!`;
        reminderSpeech = `Lần này bé có chọn nhầm trước nên chưa được ${nextRewardName}. Vòng mới bé chọn đúng ngay từ lần đầu để được ${nextRewardName} nhé!`;
        alertText = `${nextRewardIcon} Vòng mới đúng ngay lần đầu để được ${nextRewardName} nhé!`;
    } else if (isWitchEncounter) {
        reminderBanner = `💡 Chưa được ${nextRewardName} ${nextRewardIcon} vì có lần chọn sai ở chặng Phù Thủy! Câu sau đúng ngay lần đầu sẽ được ${nextRewardName} nhé!`;
        reminderSpeech = `Chặng phù thủy vừa rồi có lần chọn nhầm nên chưa được ${nextRewardName}. Câu sau bé chọn đúng ngay từ lần đầu để được ${nextRewardName} nhé!`;
        alertText = `${nextRewardIcon} Đúng ngay lần đầu cả 2 khiên mới được ${nextRewardName} nhé!`;
    } else {
        reminderBanner = `💡 Chưa được ${nextRewardName} ${nextRewardIcon} vì lúc nãy có chọn sai! Câu sau bé chọn đúng ngay từ lần đầu để được ${nextRewardName} nhé!`;
        reminderSpeech = `Lần này bé có chọn nhầm trước nên chưa được ${nextRewardName}. Câu sau bé chọn đúng ngay từ lần đầu để được ${nextRewardName} nhé!`;
        alertText = `${nextRewardIcon} Đúng ngay lần đầu mới được ${nextRewardName} nhé!`;
    }

    setFeedback(reminderBanner, 'encourage');
    showEncounterAlert(alertText, { bg: '#FFFBEB', border: '#F59E0B', color: '#B45309' });

    const obsVisual = document.getElementById('obstacleVisual');
    const keepBridgeVisible = action.completedEncounterType === 'hazard' && action.completedHazardKey === 'broken_bridge';
    if (obsVisual && !keepBridgeVisible && !isWitchEncounter) {
        obsVisual.classList.add('obstacle-clearing');
    }
    const roadSign = document.getElementById('roadMysterySign');
    if (roadSign) roadSign.classList.add('obstacle-clearing');

    setPrincessRunningVisuals(true);
    SoundFX.playRetryNotice();
    scheduleGameTimeout(() => {
        SoundFX.playVehicleStart(state.vehicleKey);
    }, 180);
    speakVietnamese(reminderSpeech);

    if (state.vehicleKey === 'walk') {
        showKittenBubble(`${charCfg.petCallShort} Lần sau đúng ngay nhé! 💪`, 1700);
    } else {
        showVehicleBubble(`${charCfg.petCallShort} Lần sau đúng ngay nhé! 💪`, 1700);
    }

    const advanceLeft = state.vehicleKey === 'walk'
        ? (wasInvalidated ? '22%' : '36%')
        : (wasInvalidated ? '18%' : '31%');
    setHeroesPosition(advanceLeft, 48);

    scheduleGameTimeout(() => {
        if (roadSign) roadSign.classList.remove('obstacle-clearing');
        if (state.difficultyKey === 'perfect') {
            if (state.queue.length === 0) {
                if (!state.roundHasMistake && state.validCompleted >= state.totalGoals) {
                    reachFairytaleCastle();
                } else {
                    continueNextPerfectRound();
                }
            } else {
                loadCurrentObstacle(true, nextBannerMessage);
            }
        } else if (state.validCompleted >= state.totalGoals || state.queue.length === 0) {
            reachFairytaleCastle();
        } else {
            loadCurrentObstacle(true, nextBannerMessage);
        }
    }, 1850);
}

function renderVehiclePickerGrid() {
    const grid = document.getElementById('vehiclePickerGrid');
    if (!grid) return;

    let html = '';
    VEHICLE_ORDER.forEach(vKey => {
        const cfg = getVehicleConfig(vKey);
        if (!cfg) return;
        const isCurrent = state.vehicleKey === vKey;
        const previewSvg = cfg.cardSvg || cfg.sceneSvg;

        html += `
            <button type="button" id="vehChoice_${vKey}" onclick="selectVehicleAndContinue('${vKey}')"
                style="--veh-border: ${cfg.cardBorder};"
                class="vehicle-choice-card ${isCurrent ? 'vehicle-card-current' : ''} relative rounded-2xl p-2 sm:p-2.5 flex flex-col items-center text-center">
                ${isCurrent ? `
                    <span class="absolute top-1.5 right-1.5 bg-[#10B981] text-white text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm leading-none z-10">
                        ✓ Đang đi
                    </span>
                ` : ''}
                <div class="w-full h-[68px] sm:h-[82px] rounded-xl flex items-center justify-center p-1.5 overflow-hidden mb-1.5"
                    style="background-color: ${cfg.cardBg};">
                    ${previewSvg}
                </div>
                <div class="font-bold text-xs sm:text-sm leading-tight flex items-center justify-center gap-1" style="color: ${cfg.badgeColor};">
                    <span>${cfg.icon}</span>
                    <span>${cfg.name}</span>
                </div>
                <div class="text-[10px] ${state.characterKey === 'prince_dog' ? 'text-[#33557A]' : 'text-[#7A3E54]'} font-semibold leading-tight mt-0.5">
                    ${cfg.subtitle}
                </div>
            </button>
        `;
    });

    grid.innerHTML = html;
}

function openVehiclePickerAfterTrace(context = {}) {
    state.pendingPostVehicleAction = context;
    state.isVehiclePickerOpen = true;
    state.isTransitioning = true;

    const charCfg = getActiveCharacterConfig();
    const heading = document.getElementById('vehiclePickerTitle');
    const subtitle = document.getElementById('vehiclePickerSubtitle');
    const goingToCastle = isNextStepCastleVictory();

    if (heading) {
        heading.textContent = goingToCastle
            ? '🏰 Chọn xe về Lâu Đài nào!'
            : '🎉 Chọn xe đi tiếp nào!';
    }
    if (subtitle) {
        subtitle.textContent = goingToCastle
            ? `Sắp tới Lâu Đài rồi! Chạm chọn xe để ${charCfg.pairName} cùng về đích nhé! 🎉`
            : `Bé viết giỏi quá! Chạm chọn phương tiện để ${charCfg.pairName} cùng đi nhé! 🌟`;
    }

    renderVehiclePickerGrid();

    const modal = document.getElementById('vehiclePickerModal');
    const card = document.getElementById('vehiclePickerCard');
    if (modal) modal.classList.remove('hidden');
    if (card) {
        card.classList.remove('panel-enter');
        void card.offsetWidth;
        card.classList.add('panel-enter');
    }

    SoundFX.playVehiclePickChime();
    speakVietnamese(
        goingToCastle
            ? `Bé chọn xe cho ${charCfg.pairSpeech} về lâu đài nhé!`
            : `Bé chọn xe cho ${charCfg.pairSpeech} cùng đi nhé!`
    );
}

function closeVehiclePickerModal() {
    state.isVehiclePickerOpen = false;
    state.pendingPostVehicleAction = null;
    const modal = document.getElementById('vehiclePickerModal');
    if (modal) modal.classList.add('hidden');
}

function selectVehicleAndContinue(vehicleKey) {
    if (!state.isVehiclePickerOpen) return;

    const action = state.pendingPostVehicleAction || {};
    closeVehiclePickerModal();
    state.rewardTurnIndex++;

    const charCfg = getActiveCharacterConfig();
    const chosenKey = VEHICLE_CONFIGS[vehicleKey] ? vehicleKey : 'walk';
    const vCfg = getVehicleConfig(chosenKey);
    const wasInvalidated = Boolean(action.wasInvalidated);
    const nextBannerMessage = action.nextBannerMessage || null;

    applyHeroVehicleVisual(chosenKey, true);
    switchStepView('count');

    if (nextBannerMessage) {
        setFeedback(nextBannerMessage, 'encourage');
    } else if (chosenKey === 'walk') {
        setFeedback(`🌟 Tuyệt quá! ${charCfg.pairName} cùng chạy bộ tiến tới Lâu Đài (${state.validCompleted}/${state.totalGoals})!`, 'success');
    } else {
        setFeedback(`🌟 Tuyệt quá! ${charCfg.pairName} cùng đi ${vCfg.name} ${vCfg.icon} tiến tới Lâu Đài (${state.validCompleted}/${state.totalGoals})!`, 'success');
    }

    spawnMagicBurst();
    const obsVisual = document.getElementById('obstacleVisual');
    const keepBridgeVisible = action.completedEncounterType === 'hazard' && action.completedHazardKey === 'broken_bridge';
    if (obsVisual && !keepBridgeVisible && action.completedEncounterType !== 'witch') {
        obsVisual.classList.add('obstacle-clearing');
    }
    const roadSign = document.getElementById('roadMysterySign');
    if (roadSign) roadSign.classList.add('obstacle-clearing');

    setPrincessRunningVisuals(true);
    SoundFX.playVehiclePickChime();
    scheduleGameTimeout(() => {
        SoundFX.playVehicleStart(chosenKey);
        if (chosenKey === 'walk') {
            SoundFX.playPetSound(0.14, 1.1);
        }
    }, 90);
    speakVietnamese(vCfg.speechSelect);

    if (chosenKey === 'walk') {
        showKittenBubble(vCfg.rideBubble, 1450);
    } else {
        showVehicleBubble(vCfg.rideBubble, 1550);
    }

    const advanceLeft = chosenKey === 'walk'
        ? (wasInvalidated ? '22%' : '36%')
        : (wasInvalidated ? '18%' : '31%');
    setHeroesPosition(advanceLeft, 48);

    scheduleGameTimeout(() => {
        if (roadSign) roadSign.classList.remove('obstacle-clearing');
        if (state.difficultyKey === 'perfect') {
            if (state.queue.length === 0) {
                if (!state.roundHasMistake && state.validCompleted >= state.totalGoals) {
                    reachFairytaleCastle();
                } else {
                    continueNextPerfectRound();
                }
            } else {
                loadCurrentObstacle(true, nextBannerMessage);
            }
        } else if (state.validCompleted >= state.totalGoals) {
            reachFairytaleCastle();
        } else {
            loadCurrentObstacle(true, nextBannerMessage);
        }
    }, 820);
}

/* =========================================================================
 * 8C. BẢNG CHỌN 7 ĐỒ UỐNG CHO CÔNG CHÚA / HOÀNG TỬ & DIỄN HOẠT UỐNG NƯỚC
 * ========================================================================= */
const VEHICLE_DRINK_OFFSETS = {
    bicycle:  { left: '44%', bottom: '49%' },
    scooter:  { left: '47%', bottom: '50%' },
    carriage: { left: '41%', bottom: '36%' },
    airplane: { left: '63%', bottom: '48%' },
    train:    { left: '58%', bottom: '37%' }
};

function updateDrinkPickerHeaderCopy() {
    const charCfg = getActiveCharacterConfig();
    const heading = document.getElementById('drinkPickerTitle');
    const subtitle = document.getElementById('drinkPickerSubtitle');
    const goingToCastle = isNextStepCastleVictory();

    if (heading) {
        heading.textContent = goingToCastle
            ? `🏰 Chọn đồ uống cho ${charCfg.heroName} về đích!`
            : `🧋 Chọn đồ uống cho ${charCfg.heroName} nào!`;
    }
    if (subtitle) {
        subtitle.textContent = goingToCastle
            ? `Sắp tới Lâu Đài rồi! Chọn 1 món đồ uống thật ngon để ${charCfg.heroName} nạp năng lượng về đích nhé! 🎉`
            : `Bé viết giỏi quá! Chạm chọn 1 món đồ uống thật ngon để ${charCfg.heroName} thưởng thức nhé! ✨`;
    }
}

function renderDrinkPickerGrid() {
    const grid = document.getElementById('drinkPickerGrid');
    if (!grid) return;

    const subColorClass = state.characterKey === 'prince_dog' ? 'text-[#33557A]' : 'text-[#7A3E54]';
    let html = '';
    DRINK_ORDER.forEach(dKey => {
        const cfg = getDrinkConfig(dKey);
        if (!cfg) return;

        html += `
            <button type="button" id="drinkChoice_${dKey}" onclick="selectDrinkAndContinue('${dKey}')"
                style="--drink-border: ${cfg.cardBorder};"
                class="drink-choice-card relative rounded-2xl p-1.5 sm:p-2.5 flex flex-col items-center text-center">
                <div class="w-full h-[56px] sm:h-[74px] rounded-xl flex items-center justify-center p-1 overflow-hidden mb-1"
                    style="background-color: ${cfg.cardBg};">
                    ${cfg.cupSvg}
                </div>
                <div class="font-bold text-[11px] sm:text-sm leading-tight flex items-center justify-center gap-0.5 sm:gap-1" style="color: ${cfg.badgeColor};">
                    <span>${cfg.icon}</span>
                    <span>${cfg.name}</span>
                </div>
                <div class="text-[9px] sm:text-[10px] ${subColorClass} font-semibold leading-tight mt-0.5">
                    ${cfg.subtitle}
                </div>
            </button>
        `;
    });

    grid.innerHTML = html;
}

function openDrinkPickerAfterTrace(context = {}) {
    state.pendingPostDrinkAction = context;
    state.isDrinkPickerOpen = true;
    state.isTransitioning = true;

    const charCfg = getActiveCharacterConfig();
    const goingToCastle = isNextStepCastleVictory();
    updateDrinkPickerHeaderCopy();
    renderDrinkPickerGrid();

    const modal = document.getElementById('drinkPickerModal');
    const card = document.getElementById('drinkPickerCard');
    if (modal) modal.classList.remove('hidden');
    if (card) {
        card.classList.remove('panel-enter');
        void card.offsetWidth;
        card.classList.add('panel-enter');
    }

    SoundFX.playDrinkPickChime();
    speakVietnamese(
        goingToCastle
            ? `Bé chọn đồ uống cho ${charCfg.heroNameLower} nạp năng lượng về lâu đài nhé!`
            : `Bé chọn đồ uống cho ${charCfg.heroNameLower} nhé!`
    );
}

function closeDrinkPickerModal() {
    state.isDrinkPickerOpen = false;
    state.pendingPostDrinkAction = null;
    const modal = document.getElementById('drinkPickerModal');
    if (modal) modal.classList.add('hidden');
}

function spawnDrinkSparkles(drinkCfg, isOnVehicle = false) {
    const layer = document.getElementById('magicBurstLayer');
    if (!layer) return;

    const icons = (drinkCfg && drinkCfg.sparkleIcons) ? drinkCfg.sparkleIcons : ['✨', '💖', '⭐'];
    const baseLeftPct = isOnVehicle ? 13 : 16;

    for (let i = 0; i < 4; i++) {
        const sp = document.createElement('span');
        sp.textContent = icons[(i + Math.floor(Math.random() * icons.length)) % icons.length];
        sp.className = 'drink-spark-float absolute text-xs sm:text-base select-none pointer-events-none';
        sp.style.left = `${baseLeftPct + Math.round(Math.random() * 11 - 4)}%`;
        sp.style.bottom = `${38 + Math.round(Math.random() * 24)}%`;
        sp.style.setProperty('--dx1', `${Math.round(Math.random() * 16 - 8)}px`);
        sp.style.setProperty('--dx2', `${Math.round(Math.random() * 28 - 14)}px`);
        layer.appendChild(sp);
        setTimeout(() => sp.remove(), 980);
    }
}

function selectDrinkAndContinue(drinkKey) {
    if (!state.isDrinkPickerOpen) return;

    const action = state.pendingPostDrinkAction || {};
    closeDrinkPickerModal();
    state.rewardTurnIndex++;

    const charCfg = getActiveCharacterConfig();
    const chosenKey = DRINK_CONFIGS[drinkKey] ? drinkKey : 'fresh_milk';
    state.lastDrinkKey = chosenKey;
    const dCfg = getDrinkConfig(chosenKey);
    const wasInvalidated = Boolean(action.wasInvalidated);
    const nextBannerMessage = action.nextBannerMessage || null;
    const isOnVehicle = Boolean(state.vehicleKey && state.vehicleKey !== 'walk');

    switchStepView('count');
    resetPrincessFallState(true);
    clearDrinkTransientEffects();
    state.isHeroDrinking = true;

    setFeedback(`${dCfg.icon} ${charCfg.heroName} đang uống ${dCfg.name}! Thơm ngon nạp đầy năng lượng! ✨`, 'success');

    // Khởi động diễn hoạt uống đồ uống ngay trên khung cảnh cổ tích (cả khi chạy bộ lẫn đang ngồi trên xe)
    if (isOnVehicle) {
        const offset = VEHICLE_DRINK_OFFSETS[state.vehicleKey] || { left: '46%', bottom: '46%' };
        const overlay = document.getElementById('vehicleDrinkOverlay');
        const cupBox = document.getElementById('vehicleDrinkCup');
        const vInner = document.getElementById('sharedVehicleInner');

        if (overlay && cupBox) {
            overlay.style.left = offset.left;
            overlay.style.bottom = offset.bottom;
            cupBox.innerHTML = dCfg.cupSvg;
            overlay.classList.remove('hidden');
            cupBox.classList.remove('drink-cup-anim');
            void cupBox.offsetWidth;
            cupBox.classList.add('drink-cup-anim');
        }
        if (vInner) {
            vInner.classList.remove('vehicle-cheer', 'vehicle-pet-jump', 'vehicle-drinking');
            void vInner.offsetWidth;
            vInner.classList.add('vehicle-drinking');
        }
        scheduleGameTimeout(() => {
            showVehicleBubble(dCfg.drinkBubble, 1450);
        }, 200);
    } else {
        const overlay = document.getElementById('heroDrinkOverlay');
        const cupBox = document.getElementById('heroDrinkCup');
        const pInner = document.getElementById('princessInner');
        const kInner = document.getElementById('kittenInner');

        if (overlay && cupBox) {
            cupBox.innerHTML = dCfg.cupSvg;
            overlay.classList.remove('hidden');
            cupBox.classList.remove('drink-cup-anim');
            void cupBox.offsetWidth;
            cupBox.classList.add('drink-cup-anim');
        }
        if (pInner) {
            pInner.classList.remove('princess-idle', 'princess-drinking');
            void pInner.offsetWidth;
            pInner.classList.add('princess-drinking');
        }
        if (kInner) {
            kInner.classList.remove('cat-cheer');
            void kInner.offsetWidth;
            kInner.classList.add('cat-cheer');
        }
        scheduleGameTimeout(() => {
            showPrincessBubble(dCfg.drinkBubble, 1450, 'happy');
        }, 180);
        scheduleGameTimeout(() => {
            showKittenBubble(`${charCfg.petCallShort} Ngon quá! ✨`, 1300);
        }, 620);
    }

    // Âm thanh uống nước "ực - ực - ực" + giọng đọc khen ngợi + hiệu ứng lấp lánh 3 nhịp
    SoundFX.playDrinkSip();
    speakVietnamese(`${charCfg.heroName} uống ${dCfg.speechSuffix}`);

    scheduleGameTimeout(() => spawnDrinkSparkles(dCfg, isOnVehicle), 120);
    scheduleGameTimeout(() => spawnDrinkSparkles(dCfg, isOnVehicle), 520);
    scheduleGameTimeout(() => {
        spawnDrinkSparkles(dCfg, isOnVehicle);
        SoundFX.playPetSound(0, 1.14);
    }, 920);

    // Sau khi diễn hoạt uống xong (~1.55 giây) -> Tiếp tục hành trình tới chặng kế tiếp với phương tiện hiện tại!
    scheduleGameTimeout(() => {
        clearDrinkTransientEffects();

        if (nextBannerMessage) {
            setFeedback(nextBannerMessage, 'encourage');
        } else {
            setFeedback(`🌟 Tuyệt quá! ${charCfg.heroName} uống xong ${dCfg.name} ${dCfg.icon} rồi — ${charCfg.pairName} tiến tới Lâu Đài (${state.validCompleted}/${state.totalGoals})!`, 'success');
        }

        spawnMagicBurst();
        const obsVisual = document.getElementById('obstacleVisual');
        const keepBridgeVisible = action.completedEncounterType === 'hazard' && action.completedHazardKey === 'broken_bridge';
        if (obsVisual && !keepBridgeVisible && action.completedEncounterType !== 'witch') {
            obsVisual.classList.add('obstacle-clearing');
        }
        const roadSign = document.getElementById('roadMysterySign');
        if (roadSign) roadSign.classList.add('obstacle-clearing');

        setPrincessRunningVisuals(true);
        SoundFX.playVehicleStart(state.vehicleKey);

        const advanceLeft = state.vehicleKey === 'walk'
            ? (wasInvalidated ? '22%' : '36%')
            : (wasInvalidated ? '18%' : '31%');
        setHeroesPosition(advanceLeft, 48);

        scheduleGameTimeout(() => {
            if (roadSign) roadSign.classList.remove('obstacle-clearing');
            if (state.difficultyKey === 'perfect') {
                if (state.queue.length === 0) {
                    if (!state.roundHasMistake && state.validCompleted >= state.totalGoals) {
                        reachFairytaleCastle();
                    } else {
                        continueNextPerfectRound();
                    }
                } else {
                    loadCurrentObstacle(true, nextBannerMessage);
                }
            } else if (state.validCompleted >= state.totalGoals) {
                reachFairytaleCastle();
            } else {
                loadCurrentObstacle(true, nextBannerMessage);
            }
        }, 820);
    }, 1550);
}

/* =========================================================================
 * 9. CÔNG CHÚA & MÈO CON VỀ ĐÍCH TẠI LÂU ĐÀI — HOÀNG TỬ CHẠY RA ÔM CÔNG CHÚA
 * ========================================================================= */
let princeStepInterval = null;
let hugHeartsInterval = null;

function stopCastleReunionLoops() {
    if (princeStepInterval) {
        clearInterval(princeStepInterval);
        princeStepInterval = null;
    }
    if (hugHeartsInterval) {
        clearInterval(hugHeartsInterval);
        hugHeartsInterval = null;
    }
}

function resetCastleReunionState() {
    stopCastleReunionLoops();

    const princeWrap = document.getElementById('princeRunnerWrapper');
    const princeInner = document.getElementById('princeInner');
    const princessInner = document.getElementById('princessInner');
    const reunionBubble = document.getElementById('reunionBubble');
    const heartsBox = document.getElementById('hugHeartsContainer');
    const princeDustBox = document.getElementById('princeFootstepContainer');
    const castle = document.getElementById('castleContainer');
    const leftDoor = document.getElementById('castleLeftDoor');
    const rightDoor = document.getElementById('castleRightDoor');

    if (princeWrap) {
        princeWrap.classList.add('hidden');
        princeWrap.style.transition = '';
        princeWrap.style.opacity = '0';
        princeWrap.style.transform = '';
        princeWrap.style.left = '72%';
    }
    if (princeInner) {
        princeInner.classList.remove('prince-running', 'prince-hugging');
        princeInner.classList.add('prince-idle');
    }
    if (princessInner) {
        princessInner.classList.remove('princess-hugging');
    }
    if (reunionBubble) {
        reunionBubble.classList.add('hidden');
        reunionBubble.classList.remove('reunion-bubble-enter');
        reunionBubble.style.transition = '';
    }
    if (heartsBox) {
        heartsBox.innerHTML = '';
    }
    if (princeDustBox) {
        princeDustBox.innerHTML = '';
    }
    if (castle) {
        castle.classList.remove('castle-doors-open');
    }
    if (leftDoor) leftDoor.setAttribute('opacity', '0.75');
    if (rightDoor) rightDoor.setAttribute('opacity', '0.75');
}

function measureHeroCssWidth(el, fallbackPx) {
    if (!el) return fallbackPx;
    if (el.offsetWidth > 0) return el.offsetWidth;
    const computed = parseFloat(window.getComputedStyle(el).width);
    return Number.isFinite(computed) && computed > 0 ? computed : fallbackPx;
}

function getCastleReunionGeometry() {
    const scenery = document.getElementById('scenerySection');
    const castle = document.getElementById('castleContainer');
    const castleSvg = castle ? castle.querySelector('svg') : null;
    const princessInner = document.getElementById('princessInner');
    const kittenInner = document.getElementById('kittenInner');
    const vehicleInner = document.getElementById('sharedVehicleInner');

    const sceneryW = (scenery && scenery.clientWidth) ? scenery.clientWidth : 360;
    const sceneryH = (scenery && scenery.clientHeight) ? scenery.clientHeight : 120;
    const isSm = window.innerWidth >= 640;

    const princessW = measureHeroCssWidth(princessInner, isSm ? 82 : 68);
    const kittenW = measureHeroCssWidth(kittenInner, isSm ? 56 : 46);
    const vehicleW = measureHeroCssWidth(vehicleInner, isSm ? 140 : 122);
    const castleBaseW = measureHeroCssWidth(castleSvg, isSm ? 128 : 106);

    const castleRightCss = castle ? (parseFloat(window.getComputedStyle(castle).right) || (isSm ? 16 : 4)) : (isSm ? 16 : 4);
    const castleFinalW = castleBaseW * 1.02;
    const castleFinalLeft = sceneryW - castleRightCss - 18 - castleFinalW;
    const castleDoorCenterX = castleFinalLeft + castleFinalW * 0.5;

    // Khi ôm nhau: tâm Hoàng Tử cách Công Chúa ~31% chiều rộng SVG để vòng tay ôm trọn eo & má áp ấm áp
    const hugOffsetPx = Math.round(princessW * 0.31);
    const princeStartLeftPx = Math.round(castleDoorCenterX - princessW * 0.5);

    // Chừa quãng chạy rõ ràng từ cổng Lâu Đài tới Công Chúa (tự thích ứng mobile / tablet / desktop)
    const desiredRunPx = Math.round(Math.min(185, Math.max(88, sceneryW * 0.24)));
    let princeHugLeftPx = princeStartLeftPx - desiredRunPx;

    // Đảm bảo cặp đôi đứng hoàn toàn gọn đẹp phía trước cổng Lâu Đài
    const maxPrinceHugLeft = Math.round(castleFinalLeft - princessW * 0.52);
    if (princeHugLeftPx > maxPrinceHugLeft) {
        princeHugLeftPx = maxPrinceHugLeft;
    }

    let princessStopLeftPx = princeHugLeftPx - hugOffsetPx;
    const kittenGap = Math.round(kittenW * 0.96);
    const minPrincessLeft = kittenGap + 8;

    if (princessStopLeftPx < minPrincessLeft) {
        princessStopLeftPx = minPrincessLeft;
        princeHugLeftPx = princessStopLeftPx + hugOffsetPx;
    }

    const kittenStopLeftPx = Math.max(4, princessStopLeftPx - kittenGap);
    const vehicleStopLeftPx = Math.max(8, Math.round(princessStopLeftPx - vehicleW * 0.36));
    const hugCenterX = Math.round(princessStopLeftPx + (princessW + hugOffsetPx) * 0.5);

    const princessH = Math.round(princessW * (154 / 130));
    const bottomOffset = isSm ? 7 : 5;
    const heroTopFromScenery = sceneryH - bottomOffset - princessH;
    const bubbleTopPx = Math.max(4, Math.min(heroTopFromScenery - 18, Math.round(sceneryH * 0.24)));
    const hugHeartsBottomPx = Math.min(sceneryH - 18, bottomOffset + Math.round(princessH * 0.72));

    return {
        sceneryW,
        sceneryH,
        princessW,
        kittenW,
        castleFinalLeft,
        castleDoorCenterX,
        hugOffsetPx,
        princeStartLeftPx,
        princeHugLeftPx,
        princessStopLeftPx,
        kittenStopLeftPx,
        vehicleStopLeftPx,
        hugCenterX,
        bubbleTopPx,
        hugHeartsBottomPx
    };
}

function positionReunionBubble(centerX, topPx, sceneryW, animateEnter = false) {
    const bubble = document.getElementById('reunionBubble');
    if (!bubble) return;

    bubble.classList.remove('hidden');
    const bubbleW = bubble.offsetWidth || 132;
    const safeLeft = Math.max(
        Math.round(bubbleW * 0.5 + 8),
        Math.min(Math.round(sceneryW - bubbleW * 0.5 - 8), Math.round(centerX))
    );

    bubble.style.left = `${safeLeft}px`;
    bubble.style.top = `${Math.max(4, Math.round(topPx))}px`;

    if (animateEnter) {
        bubble.classList.remove('reunion-bubble-enter');
        void bubble.offsetWidth;
        bubble.classList.add('reunion-bubble-enter');
    }
}

function spawnPrinceFootstepSparkle() {
    const dustBox = document.getElementById('princeFootstepContainer');
    if (!dustBox) return;
    const icons = getActiveCharacterConfig().greeterSparkles || ['✨', '⭐', '💙', '🌟'];
    const sp = document.createElement('span');
    sp.textContent = icons[Math.floor(Math.random() * icons.length)];
    sp.className = 'prince-step-sparkle absolute text-[11px] sm:text-xs select-none pointer-events-none';
    sp.style.right = `${Math.round(Math.random() * 8 - 4)}px`;
    sp.style.bottom = `${Math.round(Math.random() * 6)}px`;
    dustBox.appendChild(sp);
    setTimeout(() => sp.remove(), 660);
}

function spawnCastleDismountSparkles(centerX) {
    const layer = document.getElementById('magicBurstLayer');
    if (!layer) return;
    const icons = ['✨', '🌟', '💖', '⭐', '✨', '🌸'];
    icons.forEach((sym, i) => {
        const sp = document.createElement('span');
        sp.textContent = sym;
        sp.className = 'absolute text-sm sm:text-base select-none pointer-events-none';
        sp.style.left = `${Math.max(12, Math.round(centerX - 28 + i * 12 + (Math.random() * 10 - 5)))}px`;
        sp.style.bottom = `${14 + Math.round(Math.random() * 34)}px`;
        sp.style.animation = `sparklePop ${0.55 + Math.random() * 0.25}s ease-out forwards`;
        layer.appendChild(sp);
        setTimeout(() => sp.remove(), 860);
    });
}

function spawnHugHeartsWave(centerX, baseBottomPx, count = 4) {
    const heartsBox = document.getElementById('hugHeartsContainer');
    if (!heartsBox) return;
    const symbols = ['💖', '💕', '❤️', '💗', '✨', '💓'];

    for (let i = 0; i < count; i++) {
        const h = document.createElement('span');
        h.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        const isLarge = i === 0 && Math.random() > 0.3;
        h.className = `hug-heart-float absolute select-none pointer-events-none ${isLarge ? 'text-base sm:text-xl' : 'text-xs sm:text-base'}`;

        const offsetX = Math.round((Math.random() - 0.5) * 44);
        const offsetY = Math.round((Math.random() - 0.5) * 14);
        const drift1 = Math.round((Math.random() - 0.5) * 18);
        const drift2 = Math.round((Math.random() - 0.5) * 28);
        const drift3 = Math.round((Math.random() - 0.5) * 34);
        const dur = (1.25 + Math.random() * 0.65).toFixed(2);

        h.style.left = `${Math.round(centerX + offsetX)}px`;
        h.style.bottom = `${Math.max(24, Math.round(baseBottomPx + offsetY))}px`;
        h.style.setProperty('--h-x1', `${drift1}px`);
        h.style.setProperty('--h-x2', `${drift2}px`);
        h.style.setProperty('--h-x3', `${drift3}px`);
        h.style.setProperty('--h-rot-start', `${Math.round((Math.random() - 0.5) * 24)}deg`);
        h.style.setProperty('--h-rot-mid', `${Math.round((Math.random() - 0.5) * 24)}deg`);
        h.style.setProperty('--h-rot-end', `${Math.round((Math.random() - 0.5) * 30)}deg`);
        h.style.setProperty('--h-dur', `${dur}s`);

        heartsBox.appendChild(h);
        setTimeout(() => h.remove(), Math.round(parseFloat(dur) * 1000) + 80);
    }
}

function snapWalkHeroesToCastleSpot(kittenLeftPx, princessLeftPx) {
    const kittenWrap = document.getElementById('kittenWrapper');
    const princessWrap = document.getElementById('princessRunnerWrapper');

    if (kittenWrap) {
        kittenWrap.style.transition = 'none';
        kittenWrap.style.left = `${kittenLeftPx}px`;
    }
    if (princessWrap) {
        princessWrap.style.transition = 'none';
        princessWrap.style.left = `${princessLeftPx}px`;
    }

    if (princessWrap) void princessWrap.offsetWidth;

    if (kittenWrap) kittenWrap.style.transition = '';
    if (princessWrap) princessWrap.style.transition = '';
}

function reachFairytaleCastle() {
    state.isTransitioning = true;
    clearEncounterTransientEffects();
    setSceneryEncounterMood('normal');
    updateEncounterStatusTagUI(null);
    resetCastleReunionState();

    const charCfg = getActiveCharacterConfig();
    const levelCfg = getActiveLevelConfig();
    const diffCfg = DIFFICULTY_CONFIGS[state.difficultyKey] || DIFFICULTY_CONFIGS['easy'];
    const vCfg = getVehicleConfig(state.vehicleKey);
    const isVehicle = state.vehicleKey && state.vehicleKey !== 'walk';

    switchStepView('count');
    renderProgressTrack(false);
    setFeedback(
        isVehicle
            ? `🏰 Hoan hô! ${charCfg.pairName} đã lái ${vCfg.name} ${vCfg.icon} tới cổng Lâu Đài Hoàng Gia!`
            : `🏰 Hoan hô! ${charCfg.pairName} đã chạy tới cổng Lâu Đài Hoàng Gia!`,
        'success'
    );

    const obsContainer = document.getElementById('obstacleContainer');
    obsContainer.style.opacity = '0';
    obsContainer.style.transform = 'translateX(-120px)';

    updateCastleDistanceVisual();

    const geoPhase1 = getCastleReunionGeometry();
    const kittenWrap = document.getElementById('kittenWrapper');
    const princessWrap = document.getElementById('princessRunnerWrapper');
    const vehicleWrap = document.getElementById('sharedVehicleWrapper');

    if (isVehicle) {
        if (vehicleWrap) vehicleWrap.style.left = `${geoPhase1.vehicleStopLeftPx}px`;
        if (kittenWrap) kittenWrap.style.left = `${geoPhase1.kittenStopLeftPx}px`;
        if (princessWrap) princessWrap.style.left = `${geoPhase1.princessStopLeftPx}px`;
    } else {
        if (kittenWrap) kittenWrap.style.left = `${geoPhase1.kittenStopLeftPx}px`;
        if (princessWrap) princessWrap.style.left = `${geoPhase1.princessStopLeftPx}px`;
    }

    setPrincessRunningVisuals(true);
    SoundFX.playVehicleStart(state.vehicleKey);

    // Giai đoạn 2: Tới trước cổng Lâu Đài -> Xuống xe (nếu đi xe) -> Mở cổng -> Hoàng Tử chạy ra đón!
    scheduleGameTimeout(() => {
        setPrincessRunningVisuals(false);

        if (isVehicle) {
            const vehicleInner = document.getElementById('sharedVehicleInner');
            if (vehicleInner) vehicleInner.classList.remove('vehicle-running', 'vehicle-cheer', 'vehicle-pet-jump');
            applyHeroVehicleVisual('walk', false);
            const geoFresh = getCastleReunionGeometry();
            snapWalkHeroesToCastleSpot(geoFresh.kittenStopLeftPx, geoFresh.princessStopLeftPx);
            spawnCastleDismountSparkles(geoFresh.princessStopLeftPx + geoFresh.princessW * 0.45);
        }

        const geo = getCastleReunionGeometry();

        // Mở rộng 2 cánh cửa Lâu Đài Hoàng Gia
        const castle = document.getElementById('castleContainer');
        if (castle) castle.classList.add('castle-doors-open');
        const leftDoor = document.getElementById('castleLeftDoor');
        const rightDoor = document.getElementById('castleRightDoor');
        if (leftDoor) leftDoor.setAttribute('opacity', '0.18');
        if (rightDoor) rightDoor.setAttribute('opacity', '0.18');

        // Hoàng Tử xuất hiện từ cổng Lâu Đài và chạy về phía Công Chúa
        const princeWrap = document.getElementById('princeRunnerWrapper');
        const princeInner = document.getElementById('princeInner');

        if (princeWrap && princeInner) {
            princeWrap.classList.remove('hidden');
            princeWrap.style.transition = 'none';
            princeWrap.style.left = `${geo.princeStartLeftPx}px`;
            princeWrap.style.opacity = '0';
            princeWrap.style.transform = 'scale(0.76)';

            princeInner.classList.remove('prince-idle', 'prince-hugging');
            princeInner.classList.add('prince-running');

            void princeWrap.offsetWidth;

            princeWrap.style.transition = 'left 820ms cubic-bezier(0.24, 0.84, 0.34, 1), opacity 220ms ease-out, transform 280ms ease-out';
            princeWrap.style.opacity = '1';
            princeWrap.style.transform = 'scale(1)';
            princeWrap.style.left = `${geo.princeHugLeftPx}px`;
        }

        // Bong bóng lời thoại người đón ("Công chúa về rồi! 💖" hoặc "Hoàng tử về rồi! 💖")
        const reunionBubble = document.getElementById('reunionBubble');
        if (reunionBubble) {
            reunionBubble.textContent = charCfg.reunionGreeting;
            reunionBubble.style.transition = 'none';
            positionReunionBubble(geo.castleDoorCenterX - 10, geo.bubbleTopPx, geo.sceneryW, true);
            void reunionBubble.offsetWidth;
            reunionBubble.style.transition = 'left 820ms cubic-bezier(0.24, 0.84, 0.34, 1)';
            scheduleGameTimeout(() => {
                positionReunionBubble(geo.hugCenterX, geo.bubbleTopPx, geo.sceneryW, false);
            }, 30);
        }

        setFeedback(charCfg.reunionFeedback, 'success');

        SoundFX.playCastleVictory();
        SoundFX.playPetDoubleSound();
        speakVietnamese(charCfg.reunionSpeech);

        spawnPrinceFootstepSparkle();
        princeStepInterval = setInterval(spawnPrinceFootstepSparkle, 155);

        // Giai đoạn 3: Hai nhân vật ôm nhau thật chặt trong mưa trái tim & pháo giấy!
        scheduleGameTimeout(() => {
            if (princeStepInterval) {
                clearInterval(princeStepInterval);
                princeStepInterval = null;
            }

            const pInner = document.getElementById('princessInner');
            const prInner = document.getElementById('princeInner');

            if (pInner) {
                pInner.classList.remove('princess-idle', 'princess-running', 'princess-fallen', 'princess-fallen-heavy');
                pInner.classList.add('princess-hugging');
            }
            if (prInner) {
                prInner.classList.remove('prince-idle', 'prince-running');
                prInner.classList.add('prince-hugging');
            }

            SoundFX.playRoyalHugChime();
            triggerCatReaction('cheer');
            showKittenBubble(charCfg.petCallVictory, 2400);

            spawnHugHeartsWave(geo.hugCenterX, geo.hugHeartsBottomPx, 6);
            hugHeartsInterval = setInterval(() => {
                spawnHugHeartsWave(geo.hugCenterX, geo.hugHeartsBottomPx, 3);
            }, 460);

            startConfettiCelebration();

            // Giai đoạn 4: Cho bé ngắm trọn khoảnh khắc đoàn tụ rồi hiện bảng tổng kết
            scheduleGameTimeout(() => {
                stopCastleReunionLoops();
                syncCharacterSelectionUI();

                // Lưu tiến độ vào localStorage (MathKProgress) nếu đang chơi theo Lộ trình Math K
                const sessionSummary = buildSessionAnalysisSummary();
                const activeStageCfg = state.activeRoadmapStageId && typeof getRoadmapStageById === 'function'
                    ? getRoadmapStageById(state.activeRoadmapStageId)
                    : null;

                if (typeof MathKProgress !== 'undefined' && activeStageCfg) {
                    const starRating = sessionSummary.totalWrongTaps === 0 ? 3 : (sessionSummary.totalWrongTaps <= 2 ? 2 : 1);
                    if (state.isAssessmentRun) {
                        const weak = Array.isArray(state.assessmentWeakSet) ? [...new Set(state.assessmentWeakSet)] : [];
                        MathKProgress.recordAssessmentResult(activeStageCfg.id, {
                            passed: weak.length === 0,
                            weakKeys: weak,
                            additionalCleared: false
                        });
                    } else if (state.isAdditionalPracticeRun) {
                        const remainWeak = Array.isArray(state.assessmentWeakSet) ? [...new Set(state.assessmentWeakSet)] : [];
                        MathKProgress.recordAssessmentResult(state.assessmentStageId || activeStageCfg.id, {
                            passed: remainWeak.length === 0,
                            weakKeys: remainWeak,
                            additionalCleared: remainWeak.length === 0
                        });
                    } else {
                        MathKProgress.recordStageResult(activeStageCfg.id, { completed: true, starRating });
                    }
                }

                const isVnRun = state.activeSubject === 'vn';
                const modeSummary = isVnRun && typeof getSubjectModesSummary === 'function'
                    ? getSubjectModesSummary(state.selectedExerciseModes, state.singleAnswerMode, 'vn')
                    : getSelectedModesSummary();
                const vnScopeInfo = isVnRun && typeof VnRoadmap !== 'undefined'
                    ? VnRoadmap.getScopeInfo(state.vnFreeScope || 'vowels_tones')
                    : null;
                document.getElementById('victoryModeSummary').textContent = activeStageCfg
                    ? `${isVnRun ? '📖 ' : ''}${modeSummary.shortTag} (${state.totalGoals} câu) • ${diffCfg.summaryTag}`
                    : (isVnRun && vnScopeInfo
                        ? `📖 ${modeSummary.shortTag} • ${vnScopeInfo.icon} ${vnScopeInfo.label} (${state.totalGoals} câu) • ${diffCfg.summaryTag}`
                        : `${modeSummary.shortTag} • Cấp ${levelCfg.shortRange} (${state.totalGoals} câu) • ${diffCfg.summaryTag}`);
                const advStatsEl = document.getElementById('victoryAdventureStats');
                if (advStatsEl) {
                    const statParts = [];
                    if (state.witchesDefeated > 0) statParts.push(`🧙‍♀️ Đánh bại ${state.witchesDefeated} Phù Thủy`);
                    if (state.hazardsCleared > 0) statParts.push(`🪨 Vượt ${state.hazardsCleared} Vật Cản đặc biệt`);
                    if (statParts.length) {
                        advStatsEl.textContent = statParts.join(' • ');
                        advStatsEl.classList.remove('hidden');
                    } else {
                        advStatsEl.classList.add('hidden');
                    }
                }
                document.getElementById('finalStarsText').textContent = `${state.stars} Sao Vàng`;
                document.getElementById('victoryHonorText').textContent = activeStageCfg
                    ? activeStageCfg.rewardBadge
                    : (isVnRun ? '📖 Huy hiệu: Hiệp Sĩ Đánh Vần Tiếng Việt 🌟' : levelCfg.honorTitle);
                document.getElementById('victoryDescText').textContent = state.difficultyKey === 'perfect'
                    ? (state.perfectRoundAttempt > 1
                        ? `${charCfg.victoryLead} Sau ${state.perfectRoundAttempt} vòng kiên trì ở chế độ "${modeSummary.title}", bé đã chinh phục HOÀN HẢO 100% (${state.totalGoals}/${state.totalGoals} chặng không sai câu nào)! 💎💖`
                        : `${charCfg.victoryLead} Bé đã chinh phục HOÀN HẢO 100% chế độ "${modeSummary.title}" ngay vòng đầu tiên (${state.totalGoals}/${state.totalGoals} chặng)! 💎💖`)
                    : `${charCfg.victoryLead} Hoan hô bé đã vượt qua đủ ${state.totalGoals}/${state.totalGoals} chặng (${modeSummary.title}) để đưa ${charCfg.pairName} về Lâu Đài! 💖🎉`;

                // Bảng phân tích nhanh kết quả bài vừa làm (câu sai & Báo cáo Cổng Kiểm Tra Unit 1 / Ôn bổ sung)
                renderVictoryAnalysisPanel();

                // Nút chuyển lên Độ khó cao hơn (nếu đang ở Dễ hoặc Vừa)
                const higherDiffBtn = document.getElementById('btnHigherDiffVictory');
                if (diffCfg.nextDifficulty && !state.isAssessmentRun && !state.isAdditionalPracticeRun) {
                    higherDiffBtn.textContent = diffCfg.nextDiffBtnText;
                    higherDiffBtn.classList.remove('hidden');
                } else {
                    higherDiffBtn.classList.add('hidden');
                }

                // Nút chuyển sang Chặng tiếp theo trong Lộ trình HOẶC Cấp độ số tiếp theo
                const nextLevelBtn = document.getElementById('btnNextLevelVictory');
                const nextStageObj = getNextRoadmapStageAfter(state.activeRoadmapStageId);
                if (activeStageCfg && nextStageObj) {
                    nextLevelBtn.textContent = `${nextStageObj.icon} Sang ${nextStageObj.shortTitle}!`;
                    nextLevelBtn.dataset.nextStageId = nextStageObj.id;
                    nextLevelBtn.classList.remove('hidden');
                } else if (!activeStageCfg && !isVnRun && levelCfg.nextLevel) {
                    nextLevelBtn.textContent = levelCfg.nextBtnText;
                    delete nextLevelBtn.dataset.nextStageId;
                    nextLevelBtn.classList.remove('hidden');
                } else {
                    delete nextLevelBtn.dataset.nextStageId;
                    nextLevelBtn.classList.add('hidden');
                }

                const victoryModal = document.getElementById('victoryModal');
                const victoryCard = document.getElementById('victoryModalCard');
                if (victoryCard) victoryCard.scrollTop = 0;
                victoryModal.classList.remove('hidden');
                state.isTransitioning = false;
            }, 2250);
        }, 840);
    }, 840);
}

function escapeAnalysisHTML(str) {
    return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function getNextRoadmapStageAfter(stageId) {
    if (!stageId) return null;
    if (typeof stageId === 'string' && stageId.startsWith('vn_') && typeof VnRoadmap !== 'undefined') {
        return VnRoadmap.getNextStageAfter(stageId);
    }
    if (typeof ROADMAP_STAGES === 'undefined') return null;
    const seq = [
        'u1_s1', 'u1_s2', 'u1_s3', 'u1_s4', 'u1_s5', 'u1_assess',
        'u2_s6', 'u2_s7', 'u2_s8', 'u2_s9', 'u2_assess',
        'u3_s10', 'u3_s11', 'u3_s12', 'u3_s13', 'u3_assess'
    ];
    const idx = seq.indexOf(stageId);
    if (idx < 0 || idx >= seq.length - 1) return null;
    return getRoadmapStageById(seq[idx + 1]);
}

function startAdditionalPracticeFromVictory(assessId = 'u1_assess') {
    const assessProg = typeof MathKProgress !== 'undefined' ? MathKProgress.getAssessmentResult(assessId) : { weakKeys: [] };
    const weakKeys = (assessProg.weakKeys && assessProg.weakKeys.length)
        ? assessProg.weakKeys
        : (state.assessmentWeakSet || []);
    if (!weakKeys.length) {
        openStartModal(true, { returnToVictory: true });
        return;
    }
    const practiceTasks = buildAdditionalPracticeTasks(assessId, weakKeys);
    if (!practiceTasks.length) return;

    if (typeof assessId === 'string' && assessId.startsWith('vn_')) {
        state.activeSubject = 'vn';
        state.pendingSubject = 'vn';
    } else {
        state.activeSubject = 'math';
        state.pendingSubject = 'math';
    }
    state.activeRoadmapStageId = assessId;
    state.isAssessmentRun = false;
    state.isAdditionalPracticeRun = true;
    state.assessmentStageId = assessId;
    state.assessmentWeakSet = [];
    state.levelKey = '0-20';
    state.customQuestionCount = practiceTasks.length;
    state.questionCountMode = 'custom';
    startNewJourney({ customQueue: practiceTasks });
}

function renderVictoryAnalysisPanel() {
    const panel = document.getElementById('victoryAnalysisPanel');
    if (!panel) return;

    // Báo cáo đặc biệt cho Cổng Kiểm Tra Unit 1 (Lessons 39–40) & Vòng Ôn Bổ Sung màu cam!
    if ((state.isAssessmentRun || state.isAdditionalPracticeRun) && typeof getRoadmapStageById === 'function') {
        const assessId = state.assessmentStageId || state.activeRoadmapStageId || 'u1_assess';
        const assessCfg = getRoadmapStageById(assessId);
        const savedAssess = typeof MathKProgress !== 'undefined' ? MathKProgress.getAssessmentResult(assessId) : { weakKeys: state.assessmentWeakSet || [] };
        const weakKeys = savedAssess.weakKeys || [];
        const cats = (assessCfg && assessCfg.assessmentCategories) || [];
        const passedCount = cats.filter(c => !weakKeys.includes(c.key)).length;

        panel.classList.remove('hidden');
        const allPass = weakKeys.length === 0;
        panel.className = allPass
            ? 'victory-analysis-card victory-analysis-perfect my-2 text-left rounded-2xl border-2 border-[#4ADE80] bg-[#F0FDF4] p-2.5 shadow-sm'
            : 'victory-analysis-card my-2 text-left rounded-2xl border-2 border-[#FB923C] bg-[#FFF7ED] p-2.5 shadow-sm';

        const catRows = cats.map(c => {
            const isWeak = weakKeys.includes(c.key);
            return `
                <div class="flex items-center justify-between gap-2 bg-white/95 border ${isWeak ? 'border-[#FDBA74]' : 'border-[#86EFAC]'} rounded-xl px-2 py-1 text-[11px] font-bold">
                    <span class="text-[#334155]">${escapeAnalysisHTML(c.label)}</span>
                    <span class="shrink-0 px-1.5 py-0.5 rounded-lg text-[10px] ${isWeak ? 'bg-[#FFEDD5] text-[#C2410C]' : 'bg-[#DCFCE7] text-[#15803D]'}">
                        ${isWeak ? '🟠 Cần ôn' : '✅ Đạt'}
                    </span>
                </div>
            `;
        }).join('');

        const isVnAssess = typeof assessId === 'string' && assessId.startsWith('vn_');
        const practiceLabel = (assessCfg && assessCfg.practiceLessonLabel) || (isVnAssess ? 'Ôn Bổ Sung' : 'Lesson 40');
        const assessTitle = (assessCfg && assessCfg.title) || 'Cổng Kiểm Tra Unit 1 (Lessons 39–40)';
        const unitLabel = assessCfg && assessCfg.unit
            ? (isVnAssess ? `Học phần ${assessCfg.unit}` : `Unit ${assessCfg.unit}`)
            : 'Unit 1';
        const isFinalGrad = Boolean(assessCfg && assessCfg.isFinalCourseAssessment);

        // Báo cáo 4 Trụ cột Sẵn sàng lên Lớp 1 riêng cho Cổng Tốt Nghiệp!
        let readinessHTML = '';
        if (isFinalGrad && Array.isArray(assessCfg.readinessPillars)) {
            const pillarRows = assessCfg.readinessPillars.map(pl => {
                const ok = pl.catKeys.every(ck => !weakKeys.includes(ck));
                return `
                    <div class="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-lg ${ok ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-[#FFEDD5] text-[#C2410C]'}">
                        <span>${escapeAnalysisHTML(pl.label)}</span>
                        <span>${ok ? '✅ Sẵn sàng' : '🟠 Nên ôn'}</span>
                    </div>
                `;
            }).join('');
            readinessHTML = `
                <div class="mt-2 p-2 rounded-xl bg-[#FAF5FF] border-2 border-[#C084FC] flex flex-col gap-1">
                    <div class="text-[11px] font-bold text-[#6B21A8]">🎓 4 Trụ cột Sẵn sàng lên Lớp 1 (${isVnAssess ? 'Tiếng Việt — Đọc thông thạo' : 'Math 1 — Book p.248'}):</div>
                    ${pillarRows}
                </div>
            `;
        }

        const orangePracticeBtn = !allPass ? `
            <button type="button" onclick="startAdditionalPracticeFromVictory('${assessId}')"
                class="mt-2 w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:brightness-105 text-white font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-1.5 transition active:scale-95">
                <span>🟠</span>
                <span>Làm vòng Ôn Bổ Sung (${practiceLabel} — chỉ ${weakKeys.length} phần vừa sai)</span>
            </button>
        ` : (isFinalGrad ? `
            <div class="mt-2 text-center text-xs sm:text-sm font-bold text-[#713F12] bg-gradient-to-r from-[#FEF08A] via-[#FDE047] to-[#FEF08A] border-2 border-[#CA8A04] rounded-xl py-2 px-2.5 shadow-sm">
                ${isVnAssess
                    ? `🎓👑 MỞ KHÓA VƯƠNG MIỆN ĐỌC THÔNG THẠO TIẾNG VIỆT! Chúc mừng bé đạt trọn vẹn ${passedCount}/${cats.length} chuẩn — Sẵn sàng lên Lớp 1!`
                    : `🎓👑 MỞ KHÓA VƯƠNG MIỆN TỐT NGHIỆP MATH K! Chúc mừng bé đạt trọn vẹn ${passedCount}/${cats.length} chuẩn — Sẵn sàng lên Lớp 1 (Math 1)!`}
            </div>
        ` : `
            <div class="mt-2 text-center text-xs font-bold text-[#15803D] bg-[#DCFCE7] border border-[#4ADE80] rounded-xl py-1.5 px-2">
                🏆 Chúc mừng bé đã đạt trọn vẹn ${passedCount}/${cats.length} chuẩn đầu ra ${unitLabel} ${isVnAssess ? 'Tiếng Việt' : 'Math K'}!
            </div>
        `);

        panel.innerHTML = `
            <div class="flex items-center justify-between gap-1.5 flex-wrap mb-1.5">
                <span class="text-xs font-bold ${allPass ? 'text-[#166534]' : 'text-[#9A3412]'}">
                    ${isFinalGrad ? '🎓' : '🏆'} Báo cáo ${escapeAnalysisHTML(assessTitle)}
                </span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${allPass ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-[#FFEDD5] text-[#C2410C]'}">
                    Đạt ${passedCount}/${cats.length} chuẩn
                </span>
            </div>
            <div class="flex flex-col gap-1 max-h-[155px] overflow-y-auto pr-0.5">${catRows}</div>
            ${readinessHTML}
            ${orangePracticeBtn}
        `;
        return;
    }

    const summary = buildSessionAnalysisSummary();
    if (!summary.totalAttempts) {
        panel.classList.add('hidden');
        panel.innerHTML = '';
        return;
    }

    panel.classList.remove('hidden');

    const isVnAnalysis = state.activeSubject === 'vn';
    if (summary.wrongRecords.length === 0) {
        panel.className = 'victory-analysis-card victory-analysis-perfect my-2 text-left rounded-2xl border-2 border-[#86EFAC] bg-[#F0FDF4] p-2.5 shadow-sm';
        panel.innerHTML = `
            <div class="flex items-center justify-between gap-2 flex-wrap">
                <span class="text-xs font-bold text-[#166534] flex items-center gap-1">
                    <span>📊</span><span>Phân tích bài làm</span>
                </span>
                <span class="bg-[#DCFCE7] border border-[#4ADE80] text-[#15803D] text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full">
                    ✅ Đúng 100% (${summary.initialTotal}/${summary.initialTotal} câu)
                </span>
            </div>
            <p class="text-[11px] sm:text-xs font-semibold text-[#166534] mt-1 leading-snug">
                ${isVnAnalysis
                    ? '🌟 Xuất sắc! Bé đánh vần & trả lời đúng ngay lần đầu toàn bộ lượt Tiếng Việt này!'
                    : '🌟 Xuất sắc! Bé làm đúng ngay lần đầu toàn bộ lượt này, chưa có chữ số nào cần ôn tập thêm.'}
            </p>
        `;
        return;
    }

    const missedCount = summary.missedNumbersAsc.length;
    const missedTextShort = missedCount === 1
        ? `riêng số ${summary.missedNumbersAsc[0]}`
        : (missedCount <= 5
            ? `${missedCount} số sai (${summary.missedNumbersAsc.join(', ')})`
            : `${missedCount} số sai`);

    const numChipsHTML = isVnAnalysis
        ? summary.wrongRecords.map(r => {
            const lbl = r.itemLabel || (EXERCISE_MODES[r.modeKey] ? EXERCISE_MODES[r.modeKey].shortTag : 'Tiếng Việt');
            return `
                <span class="victory-analysis-chip inline-flex items-center gap-1 px-2 py-0.5 rounded-xl border text-[11px] font-bold ${
                    r.wrongCount >= 2 ? 'bg-[#FFE4E6] border-[#FDA4AF] text-[#BE123C]' : 'bg-[#FEF3C7] border-[#FCD34D] text-[#92400E]'
                }">
                    <span>${escapeAnalysisHTML(lbl)}</span>
                    <span class="opacity-85">• sai ${r.wrongCount}</span>
                </span>
            `;
        }).join('')
        : summary.numberBreakdown.map(item => {
            const isHigh = item.totalWrongs >= 2;
            return `
                <span class="victory-analysis-chip inline-flex items-center gap-1 px-2 py-0.5 rounded-xl border text-[11px] font-bold ${
                    isHigh
                        ? 'bg-[#FFE4E6] border-[#FDA4AF] text-[#BE123C]'
                        : 'bg-[#FEF3C7] border-[#FCD34D] text-[#92400E]'
                }">
                    <span class="font-num text-xs">Số ${item.num}</span>
                    <span class="opacity-85">• sai ${item.totalWrongs}</span>
                </span>
            `;
        }).join('');

    const rowsHTML = summary.wrongRecords.map((rec, idx) => {
        const modeCfg = EXERCISE_MODES[rec.modeKey] || EXERCISE_MODES.classic;
        const tags = [];
        if (summary.hasMultiplePerfectRounds) {
            tags.push(`<span class="bg-[#EFF6FF] border border-[#93C5FD] text-[#1D4ED8] text-[9px] font-bold px-1.5 py-[1px] rounded-md">Vòng ${rec.roundAttempt}</span>`);
        }
        if (rec.isRetry) {
            tags.push(`<span class="bg-[#FFEDD5] border border-[#FDBA74] text-[#C2410C] text-[9px] font-bold px-1.5 py-[1px] rounded-md">Làm lại</span>`);
        }
        if (rec.isWitchPhase1) {
            tags.push(`<span class="bg-[#FAF5FF] border border-[#D8B4FE] text-[#7E22CE] text-[9px] font-bold px-1.5 py-[1px] rounded-md">Khiên 1</span>`);
        } else if (rec.isWitchPhase2) {
            tags.push(`<span class="bg-[#FAF5FF] border border-[#D8B4FE] text-[#7E22CE] text-[9px] font-bold px-1.5 py-[1px] rounded-md">Khiên 2</span>`);
        }
        if (rec.wasInvalidated && state.difficultyKey !== 'perfect') {
            tags.push(`<span class="bg-[#FFE4E6] border border-[#FDA4AF] text-[#BE123C] text-[9px] font-bold px-1.5 py-[1px] rounded-md">Đẩy về cuối</span>`);
        }

        let detailLine = '';
        if (Array.isArray(rec.wrongDetails) && rec.wrongDetails.length) {
            const shown = rec.wrongDetails.slice(0, 4).map(escapeAnalysisHTML);
            const extra = rec.wrongDetails.length > 4 ? ` +${rec.wrongDetails.length - 4}` : '';
            detailLine = `<div class="text-[10px] font-semibold text-[#8A5A70] leading-tight mt-0.5 truncate" title="${escapeAnalysisHTML(rec.wrongDetails.join(', '))}">Nhầm: ${shown.join(', ')}${extra}</div>`;
        }

        return `
            <div class="victory-analysis-row flex items-center justify-between gap-2 bg-white/95 border border-[#FED7AA] rounded-xl px-2 py-1.5">
                <div class="flex items-center gap-2 min-w-0">
                    <span class="font-num shrink-0 w-7 h-7 rounded-xl bg-[#FFE4E6] border border-[#FDA4AF] text-[#BE123C] text-sm flex items-center justify-center">
                        ${isVnAnalysis ? escapeAnalysisHTML(modeCfg.icon || '📖') : rec.num}
                    </span>
                    <div class="min-w-0">
                        <div class="flex items-center gap-1 flex-wrap">
                            <span class="text-[11px] sm:text-xs font-bold text-[#5A1830] leading-tight">${escapeAnalysisHTML(isVnAnalysis && rec.itemLabel ? rec.itemLabel : modeCfg.shortTag)}</span>
                            ${tags.join('')}
                        </div>
                        ${detailLine}
                    </div>
                </div>
                <span class="shrink-0 font-bold text-[10px] sm:text-[11px] px-2 py-0.5 rounded-lg border ${
                    rec.wrongCount >= 2
                        ? 'bg-[#FFE4E6] border-[#FDA4AF] text-[#BE123C]'
                        : 'bg-[#FEF3C7] border-[#FCD34D] text-[#B45309]'
                }">
                    Sai ${rec.wrongCount} lần
                </span>
            </div>
        `;
    }).join('');

    const perfectNote = summary.hasMultiplePerfectRounds
        ? `<div class="text-[10px] font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg px-2 py-1 mt-1.5">💎 Vòng cuối bé đã đạt 100%! Dưới đây là các câu bé từng nhầm ở vòng trước để bố/mẹ tham khảo:</div>`
        : '';

    panel.className = 'victory-analysis-card my-2 text-left rounded-2xl border-2 border-[#FDBA74] bg-[#FFFBEB] p-2.5 shadow-sm';
    panel.innerHTML = `
        <div class="flex items-center justify-between gap-1.5 flex-wrap">
            <span class="text-xs font-bold text-[#9A3412] flex items-center gap-1">
                <span>📊</span><span>Phân tích bài làm</span>
            </span>
            <div class="flex items-center gap-1 flex-wrap">
                <span class="bg-[#DCFCE7] border border-[#86EFAC] text-[#15803D] text-[10px] font-bold px-2 py-0.5 rounded-full">
                    ✅ Đúng ngay: ${summary.cleanInitialCount}/${summary.initialTotal}
                </span>
                <span class="bg-[#FFE4E6] border border-[#FDA4AF] text-[#BE123C] text-[10px] font-bold px-2 py-0.5 rounded-full">
                    ⚠️ Sai: ${summary.wrongRecords.length} câu (${summary.totalWrongTaps} lần)
                </span>
            </div>
        </div>
        ${perfectNote}
        <div class="mt-1.5">
            <div class="text-[10px] font-bold text-[#9A3412] mb-1">${isVnAnalysis ? 'Các chữ / từ bé vừa nhầm cần ôn thêm:' : 'Các số cần tập trung luyện lại:'}</div>
            <div class="flex items-center gap-1 flex-wrap">
                ${numChipsHTML}
            </div>
        </div>
        <div class="mt-2">
            <div class="text-[10px] font-bold text-[#9A3412] mb-1">Chi tiết câu có sai:</div>
            <div class="victory-analysis-list flex flex-col gap-1 max-h-[132px] sm:max-h-[155px] overflow-y-auto pr-0.5">
                ${rowsHTML}
            </div>
        </div>
        ${isVnAnalysis ? `
            <button type="button" onclick="openStartModal(true, { returnToVictory: true })"
                class="btn-setup-wrong mt-2 w-full py-2 px-3 rounded-xl text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition">
                <span>📖 Mở cài đặt Tiếng Việt để ôn lại</span>
            </button>
        ` : `
            <button type="button" id="btnVictorySetupWrongNums" onclick="openSetupForWrongNumbersFromVictory()"
                class="btn-setup-wrong mt-2 w-full py-2 px-3 rounded-xl text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition">
                <span>🎯 Setup luyện ${missedTextShort}</span>
            </button>
        `}
    `;
}

function openSetupForWrongNumbersFromVictory() {
    const summary = buildSessionAnalysisSummary();
    if (!summary.missedNumbersAsc.length) {
        openStartModal(false, { returnToVictory: true });
        return;
    }
    const nums = summary.missedNumbersAsc;
    const focusMsg = nums.length === 1
        ? `🎯 Đã chọn sẵn số ${nums[0]} bé vừa nhầm! Bố/mẹ có thể chỉnh dạng bài, số câu hoặc độ khó rồi bấm Bắt đầu.`
        : `🎯 Đã chọn sẵn ${nums.length} số bé vừa nhầm (${nums.join(', ')})! Bố/mẹ có thể chạm thêm/bớt số, chỉnh dạng bài, số câu hoặc độ khó rồi bấm Bắt đầu.`;
    SoundFX.playCountChime(6);
    openStartModal(true, {
        presetCustomNumbers: nums,
        returnToVictory: true,
        focusBannerMsg: focusMsg
    });
}

function triggerHigherDifficultyFromVictory() {
    const diffCfg = DIFFICULTY_CONFIGS[state.difficultyKey];
    if (!diffCfg || !diffCfg.nextDifficulty) return;
    state.difficultyKey = diffCfg.nextDifficulty;
    state.pendingDifficultyKey = diffCfg.nextDifficulty;
    syncStartModalSelectionUI();
    startNewJourney();
}

function triggerNextLevelFromVictory() {
    const nextLevelBtn = document.getElementById('btnNextLevelVictory');
    const nextStageId = nextLevelBtn && nextLevelBtn.dataset ? nextLevelBtn.dataset.nextStageId : null;
    if (nextStageId && typeof getRoadmapStageById === 'function') {
        const st = getRoadmapStageById(nextStageId);
        if (st) {
            state.setupTab = 'roadmap';
            selectRoadmapStage(st.id, { silent: true });
            confirmAndStartJourney();
            return;
        }
    }
    const levelCfg = getActiveLevelConfig();
    if (!levelCfg || !levelCfg.nextLevel) return;
    state.activeRoadmapStageId = null;
    state.levelKey = levelCfg.nextLevel;
    state.pendingLevelKey = levelCfg.nextLevel;
    syncStartModalSelectionUI();
    startNewJourney();
}

function spawnMagicBurst() {
    const layer = document.getElementById('magicBurstLayer');
    const emojis = ['✨', '⭐', '💖', '🐾', '👑', '🎉'];
    for (let i = 0; i < 14; i++) {
        const sp = document.createElement('div');
        sp.textContent = emojis[i % emojis.length];
        sp.className = 'absolute text-base sm:text-xl select-none';
        sp.style.right = `${12 + Math.random() * 28}%`;
        sp.style.bottom = `${12 + Math.random() * 55}%`;
        sp.style.animation = `sparklePop ${0.55 + Math.random() * 0.45}s ease-out forwards`;
        layer.appendChild(sp);
        setTimeout(() => sp.remove(), 1050);
    }
}

let confettiAnimId = null;
function startConfettiCelebration() {
    const canvas = document.getElementById('confettiCanvas');
    canvas.classList.remove('hidden');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = getActiveCharacterConfig().confettiColors || ['#FF5C77', '#FFD166', '#70D6FF', '#34D399', '#FF8DA1', '#C084FC'];
    const pieces = Array.from({ length: 95 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        w: 8 + Math.random() * 6,
        h: 6 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        vy: 2.2 + Math.random() * 3.4,
        vx: -1.5 + Math.random() * 3,
        rot: Math.random() * Math.PI * 2,
        vrot: -0.1 + Math.random() * 0.2
    }));

    const sparks = [];
    function createFireworkBurst() {
        const cx = canvas.width * (0.2 + Math.random() * 0.6);
        const cy = canvas.height * (0.15 + Math.random() * 0.35);
        const burstColor = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 24; i++) {
            const angle = (Math.PI * 2 * i) / 24;
            const speed = 2 + Math.random() * 3.2;
            sparks.push({
                x: cx,
                y: cy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                alpha: 1,
                color: burstColor
            });
        }
    }

    let frames = 0;
    createFireworkBurst();

    function drawCelebration() {
        frames++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (frames % 45 === 0 && frames < 230) {
            createFireworkBurst();
        }

        pieces.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.vrot;
            if (p.y > canvas.height + 20 && frames < 240) {
                p.y = -15;
                p.x = Math.random() * canvas.width;
            }
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        });

        for (let i = sparks.length - 1; i >= 0; i--) {
            const s = sparks[i];
            s.x += s.vx;
            s.y += s.vy;
            s.vy += 0.05;
            s.alpha -= 0.022;
            if (s.alpha <= 0) {
                sparks.splice(i, 1);
                continue;
            }
            ctx.save();
            ctx.globalAlpha = s.alpha;
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(s.x, s.y, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        if (frames < 310) {
            confettiAnimId = requestAnimationFrame(drawCelebration);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            canvas.classList.add('hidden');
        }
    }

    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);
    drawCelebration();
}

/* =========================================================================
 * 10. CÀI ĐẶT ĐA MÔN (TOÁN MATH K | TIẾNG VIỆT) • 2 TAB LỘ TRÌNH / TỰ DO & KHỞI CHẠY
 * ========================================================================= */
let pendingExerciseAllPreset = true;

function getPendingSubject() {
    return state.pendingSubject === 'vn' ? 'vn' : 'math';
}

function getModeKeysForSubject(subject = 'math') {
    if (typeof ExerciseRegistry !== 'undefined' && typeof ExerciseRegistry.getFreePickKeysBySubject === 'function') {
        return ExerciseRegistry.getFreePickKeysBySubject(subject);
    }
    return subject === 'vn' ? [] : [...CONCRETE_EXERCISE_KEYS];
}

function normalizeSubjectModes(modes, subject = 'math') {
    if (typeof ExerciseRegistry !== 'undefined' && typeof ExerciseRegistry.normalizeModesForSubject === 'function') {
        return ExerciseRegistry.normalizeModesForSubject(modes, subject);
    }
    return normalizeSelectedExerciseModes(modes);
}

function getSubjectModesSummary(selectedModes, isSingleAnswer, subject = 'math') {
    if (subject !== 'vn') {
        return getSelectedModesSummary(selectedModes, isSingleAnswer);
    }
    const universe = getModeKeysForSubject('vn');
    const list = normalizeSubjectModes(selectedModes, 'vn');
    const totalCount = universe.length || 8;
    const isAll = list.length === totalCount;

    if (state.activeRoadmapStageId && state.activeRoadmapStageId.startsWith('vn_') && typeof getRoadmapStageById === 'function' && selectedModes === state.selectedExerciseModes) {
        const st = getRoadmapStageById(state.activeRoadmapStageId);
        if (st) {
            return {
                icon: st.icon,
                headerPrefix: state.isAdditionalPracticeRun ? '🟠 Ôn bổ sung' : `${st.icon} Chặng ${st.stageNumber}`,
                shortTag: state.isAdditionalPracticeRun ? `🟠 Ôn bổ sung • ${st.shortTitle}` : st.shortTitle,
                title: state.isAdditionalPracticeRun ? `Ôn bổ sung: ${st.title}` : st.title,
                desc: st.description
            };
        }
    }

    if (isAll) {
        return {
            icon: isSingleAnswer ? '🌱' : '🎲',
            headerPrefix: isSingleAnswer ? `🌱 ${totalCount} dạng` : '🎲',
            shortTag: isSingleAnswer ? `🌱 Học mẫu • ${totalCount} dạng` : `🎲 Đủ ${totalCount} dạng TV`,
            title: isSingleAnswer ? `Học mẫu đủ ${totalCount} dạng Tiếng Việt` : 'Trộn xen kẽ đủ 8 dạng Tiếng Việt',
            desc: isSingleAnswer
                ? `🌱 Chế độ Học & Đánh vần mẫu đang bật cho cả ${totalCount} dạng Tiếng Việt: Hiện mẫu trực quan kèm nút đánh vần sáng chữ!`
                : `🎲 Trộn xen kẽ đủ ${totalCount} dạng bài Tập Đánh Vần Tiếng Việt trên đường tới Lâu Đài!`
        };
    }

    if (list.length === 1) {
        const cfg = EXERCISE_MODES[list[0]] || { icon: '📖', shortTag: list[0], title: list[0], desc: '' };
        return {
            icon: isSingleAnswer ? '🌱' : cfg.icon,
            headerPrefix: isSingleAnswer ? `🌱 ${cfg.icon}` : cfg.icon,
            shortTag: isSingleAnswer ? `🌱 ${cfg.shortTag}` : cfg.shortTag,
            title: isSingleAnswer ? `${cfg.title} (Học mẫu)` : cfg.title,
            desc: isSingleAnswer
                ? `🌱 Chế độ Học & Đánh vần mẫu áp dụng cho "${cfg.title}"!`
                : cfg.desc
        };
    }

    const shortNames = list.map(k => (EXERCISE_MODES[k] ? EXERCISE_MODES[k].shortTag : k)).join(', ');
    return {
        icon: isSingleAnswer ? '🌱' : '📖',
        headerPrefix: isSingleAnswer ? `🌱 ${list.length} dạng` : `📖 ${list.length} dạng`,
        shortTag: isSingleAnswer ? `🌱 Học mẫu • ${list.length} dạng` : `📖 ${list.length} dạng Tiếng Việt`,
        title: `${list.length} dạng Tiếng Việt${isSingleAnswer ? ' • Học mẫu' : ''}`,
        desc: isSingleAnswer
            ? `🌱 Học & Đánh vần mẫu cho ${list.length} dạng: ${shortNames}.`
            : `📖 Trộn xen kẽ ${list.length} dạng Tiếng Việt đã chọn: ${shortNames}.`
    };
}

function getSubjectUnitsList(subject = 'math') {
    if (subject === 'vn' && typeof VnRoadmap !== 'undefined') {
        return VnRoadmap.getUnits();
    }
    return typeof ROADMAP_UNITS !== 'undefined' ? ROADMAP_UNITS : [];
}

function switchSubject(nextSubject, options = {}) {
    const target = nextSubject === 'vn' ? 'vn' : 'math';
    const cur = getPendingSubject();
    if (cur === target && !options.force) return;

    // Lưu cấu hình pending hiện tại của môn cũ trước khi chuyển
    if (cur === 'vn') {
        state.vnPendingTab = state.setupTab;
        state.vnActiveRoadmapUnit = state.activeRoadmapUnit;
        state.vnPendingRoadmapStageId = state.pendingRoadmapStageId;
        state.vnPendingSelectedModes = [...normalizeSubjectModes(state.pendingSelectedExerciseModes, 'vn')];
    } else {
        state.mathPendingTab = state.setupTab;
        state.mathActiveRoadmapUnit = state.activeRoadmapUnit;
        state.mathPendingRoadmapStageId = state.pendingRoadmapStageId;
        state.mathPendingSelectedModes = [...normalizeSubjectModes(state.pendingSelectedExerciseModes, 'math')];
    }

    state.pendingSubject = target;
    if (typeof MathKProgress !== 'undefined') {
        MathKProgress.setPref('activeSubject', target);
    }

    if (target === 'vn') {
        const savedVnTab = state.vnPendingTab || (typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('vnLastTab', 'roadmap') : 'roadmap');
        const savedVnUnit = state.vnActiveRoadmapUnit || (typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('vnLastSelectedUnit', 1) : 1);
        const savedVnStageId = state.vnPendingRoadmapStageId || (typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('vnLastSelectedStageId', 'vn_u1_s1') : 'vn_u1_s1');
        const st = typeof getRoadmapStageById === 'function' ? (getRoadmapStageById(savedVnStageId) || getRoadmapStageById('vn_u1_s1')) : null;

        state.setupTab = savedVnTab === 'free' ? 'free' : 'roadmap';
        state.activeRoadmapUnit = st ? (st.unit || 1) : (Number(savedVnUnit) || 1);
        state.pendingRoadmapStageId = st ? st.id : 'vn_u1_s1';
        const vnAllKeys = getModeKeysForSubject('vn');
        const savedModes = Array.isArray(state.vnPendingSelectedModes) && state.vnPendingSelectedModes.length
            ? state.vnPendingSelectedModes
            : (st && state.setupTab === 'roadmap' ? st.modes : vnAllKeys);
        state.pendingSelectedExerciseModes = normalizeSubjectModes(savedModes, 'vn');
        pendingExerciseAllPreset = state.pendingSelectedExerciseModes.length === vnAllKeys.length;
        if (st && state.setupTab === 'roadmap') {
            state.pendingQuestionCountMode = 'custom';
            state.pendingCustomQuestionCount = st.defaultQuestionCount || 8;
        }
    } else {
        const savedMathTab = state.mathPendingTab || (typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('lastTab', 'roadmap') : 'roadmap');
        const savedMathStageId = state.mathPendingRoadmapStageId || (typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('lastSelectedStageId', 'u1_s1') : 'u1_s1');
        const st = typeof getRoadmapStageById === 'function' ? (getRoadmapStageById(savedMathStageId) || getRoadmapStageById('u1_s1')) : null;

        state.setupTab = savedMathTab === 'free' ? 'free' : 'roadmap';
        state.activeRoadmapUnit = st ? (st.unit || 1) : (Number(state.mathActiveRoadmapUnit) || 1);
        state.pendingRoadmapStageId = st ? st.id : 'u1_s1';
        const savedModes = Array.isArray(state.mathPendingSelectedModes) && state.mathPendingSelectedModes.length
            ? state.mathPendingSelectedModes
            : (st && state.setupTab === 'roadmap' ? st.modes : CONCRETE_EXERCISE_KEYS);
        state.pendingSelectedExerciseModes = normalizeSubjectModes(savedModes, 'math');
        pendingExerciseAllPreset = state.pendingSelectedExerciseModes.length === CONCRETE_EXERCISE_KEYS.length;
    }

    if (!options.silent) {
        SoundFX.playCountChime(target === 'vn' ? 7 : 5);
    }
    syncStartModalSelectionUI();
}

function toggleVnSilentReadMode() {
    state.pendingVnSilentReadMode = !state.pendingVnSilentReadMode;
    if (typeof MathKProgress !== 'undefined') {
        MathKProgress.setPref('vnSilentReadMode', state.pendingVnSilentReadMode);
    }
    SoundFX.playCountChime(state.pendingVnSilentReadMode ? 7 : 3);
    syncStartModalSelectionUI();
}

function toggleVnTracingSetting() {
    state.pendingVnTracingEnabled = !state.pendingVnTracingEnabled;
    if (typeof MathKProgress !== 'undefined') {
        MathKProgress.setPref('vnTracingEnabled', state.pendingVnTracingEnabled);
    }
    SoundFX.playCountChime(state.pendingVnTracingEnabled ? 7 : 3);
    syncStartModalSelectionUI();
}

function selectVnFreeScope(scopeKey) {
    if (typeof VnRoadmap !== 'undefined' && !VnRoadmap.isScopeAvailable(scopeKey)) {
        SoundFX.playCuteOops();
        return;
    }
    state.pendingVnFreeScope = scopeKey;
    if (typeof MathKProgress !== 'undefined') {
        MathKProgress.setPref('vnFreeScope', scopeKey);
    }
    SoundFX.playCountChime(5);
    syncStartModalSelectionUI();
}

function toggleVnCustomSymbol(sym) {
    const cur = new Set(Array.isArray(state.pendingVnCustomSymbols) ? state.pendingVnCustomSymbols : ['a', 'b', 'c']);
    if (cur.has(sym)) {
        if (cur.size <= 1) {
            SoundFX.playCuteOops();
            return;
        }
        cur.delete(sym);
    } else {
        cur.add(sym);
    }
    state.pendingVnCustomSymbols = Array.from(cur);
    SoundFX.playCountChime(Math.min(8, cur.size + 2));
    syncStartModalSelectionUI();
}

function switchSetupTab(tabName) {
    const subj = getPendingSubject();
    state.setupTab = tabName === 'free' ? 'free' : 'roadmap';
    if (subj === 'vn') {
        state.vnPendingTab = state.setupTab;
        if (state.setupTab === 'free') {
            const vnAll = getModeKeysForSubject('vn');
            state.pendingSelectedExerciseModes = [...vnAll];
            pendingExerciseAllPreset = true;
        }
        if (typeof MathKProgress !== 'undefined') MathKProgress.setPref('vnLastTab', state.setupTab);
    } else {
        state.mathPendingTab = state.setupTab;
        if (typeof MathKProgress !== 'undefined') MathKProgress.setPref('lastTab', state.setupTab);
    }
    SoundFX.playCountChime(state.setupTab === 'roadmap' ? 6 : 4);
    syncStartModalSelectionUI();
}

function selectRoadmapUnit(unitNum) {
    const subj = getPendingSubject();
    const nextUnit = Number(unitNum) || 1;
    state.activeRoadmapUnit = nextUnit;
    if (subj === 'vn') {
        state.vnActiveRoadmapUnit = nextUnit;
        if (typeof MathKProgress !== 'undefined') MathKProgress.setPref('vnLastSelectedUnit', nextUnit);
    } else {
        state.mathActiveRoadmapUnit = nextUnit;
        if (typeof MathKProgress !== 'undefined') MathKProgress.setPref('lastSelectedUnit', nextUnit);
    }
    const unitsList = getSubjectUnitsList(subj);
    if (unitsList.length && typeof getRoadmapStagesByUnit === 'function') {
        const meta = unitsList.find(u => u.unit === nextUnit);
        if (meta && meta.available) {
            const unitStages = getRoadmapStagesByUnit(nextUnit, subj).filter(s =>
                subj !== 'vn' || typeof VnRoadmap === 'undefined' || VnRoadmap.isStageAvailable(s)
            );
            const curSel = getRoadmapStageById(state.pendingRoadmapStageId);
            const curAvail = curSel && (subj !== 'vn' || typeof VnRoadmap === 'undefined' || VnRoadmap.isStageAvailable(curSel));
            if (!curAvail || curSel.unit !== nextUnit || (curSel.subject || 'math') !== subj) {
                const recId = typeof MathKProgress !== 'undefined'
                    ? MathKProgress.getRecommendedStageId(unitStages.filter(s => !s.isBonusStage))
                    : (unitStages[0] && unitStages[0].id);
                if (recId) {
                    selectRoadmapStage(recId, { silent: true });
                }
            }
        }
    }
    SoundFX.playCountChime(4);
    syncStartModalSelectionUI();
}

function selectRoadmapStage(stageId, options = {}) {
    if (typeof getRoadmapStageById !== 'function') return;
    const st = getRoadmapStageById(stageId);
    if (!st) return;

    const isVn = st.subject === 'vn' || st.id.startsWith('vn_');
    if (isVn && typeof VnRoadmap !== 'undefined' && !VnRoadmap.isStageAvailable(st)) {
        return;
    }
    state.pendingSubject = isVn ? 'vn' : 'math';
    state.pendingRoadmapStageId = st.id;
    state.activeRoadmapUnit = st.unit || 1;
    state.pendingSelectedExerciseModes = normalizeSubjectModes(st.modes, isVn ? 'vn' : 'math');
    pendingExerciseAllPreset = false;

    if (!isVn) {
        state.mathPendingRoadmapStageId = st.id;
        state.mathActiveRoadmapUnit = st.unit || 1;
        state.pendingLevelKey = st.defaultLevelKey || 'custom';
        state.pendingCustomNumbers = normalizeCustomNumbers(st.defaultNumbers);
        state.pendingCustomRangeStart = state.pendingCustomNumbers[0];
        state.pendingCustomRangeEnd = state.pendingCustomNumbers[state.pendingCustomNumbers.length - 1];
    } else {
        state.vnPendingRoadmapStageId = st.id;
        state.vnActiveRoadmapUnit = st.unit || 1;
    }

    state.pendingQuestionCountMode = 'custom';
    state.pendingCustomQuestionCount = st.defaultQuestionCount || 8;

    if (typeof MathKProgress !== 'undefined') {
        MathKProgress.setPref(isVn ? 'vnLastSelectedStageId' : 'lastSelectedStageId', st.id);
    }
    if (!options.silent) {
        SoundFX.playCountChime(6);
    }
    syncStartModalSelectionUI();
}

function toggleAdventureTracingSetting() {
    state.pendingAdventureTracingEnabled = !state.pendingAdventureTracingEnabled;
    if (typeof MathKProgress !== 'undefined') {
        MathKProgress.setPref('adventureTracingEnabled', state.pendingAdventureTracingEnabled);
    }
    SoundFX.playCountChime(state.pendingAdventureTracingEnabled ? 7 : 3);
    syncStartModalSelectionUI();
}

function toggleCoinLocaleSetting() {
    const cur = (typeof MathKProgress !== 'undefined') ? MathKProgress.getPref('coinLocale', 'vn_fantasy') : 'vn_fantasy';
    const next = cur === 'us_original' ? 'vn_fantasy' : 'us_original';
    if (typeof MathKProgress !== 'undefined') {
        MathKProgress.setPref('coinLocale', next);
    }
    SoundFX.playCountChime(next === 'us_original' ? 8 : 5);
    syncStartModalSelectionUI();
}

function selectFreeModeGroup(groupKey) {
    if (groupKey === 'stage1') {
        pendingExerciseAllPreset = false;
        state.pendingSelectedExerciseModes = [...LEGACY_STAGE1_KEYS];
    } else if (groupKey === 'unit1_new') {
        pendingExerciseAllPreset = false;
        state.pendingSelectedExerciseModes = CONCRETE_EXERCISE_KEYS.filter(k => !LEGACY_STAGE1_KEYS.includes(k) && (!EXERCISE_MODES[k] || (EXERCISE_MODES[k].unit !== 2 && EXERCISE_MODES[k].unit !== 3)));
    } else if (groupKey === 'unit2_new') {
        pendingExerciseAllPreset = false;
        state.pendingSelectedExerciseModes = CONCRETE_EXERCISE_KEYS.filter(k => EXERCISE_MODES[k] && EXERCISE_MODES[k].unit === 2);
    } else if (groupKey === 'unit3_new') {
        pendingExerciseAllPreset = false;
        state.pendingSelectedExerciseModes = CONCRETE_EXERCISE_KEYS.filter(k => EXERCISE_MODES[k] && EXERCISE_MODES[k].unit === 3);
    } else {
        pendingExerciseAllPreset = true;
        state.pendingSelectedExerciseModes = [...CONCRETE_EXERCISE_KEYS];
    }
    SoundFX.playCountChime(6);
    syncStartModalSelectionUI();
}

function renderRoadmapPanelUI() {
    const unitBar = document.getElementById('roadmapUnitTabsBar');
    const stageListEl = document.getElementById('roadmapStageCardsList');
    const descEl = document.getElementById('roadmapSelectedDesc');
    const subj = getPendingSubject();
    const unitsList = getSubjectUnitsList(subj);
    if (!unitBar || !stageListEl || !unitsList.length) return;

    const curUnit = state.activeRoadmapUnit || 1;
    unitBar.innerHTML = unitsList.map(u => {
        const active = u.unit === curUnit;
        return `
            <button type="button" onclick="selectRoadmapUnit(${u.unit})"
                class="flex-1 py-1.5 px-1.5 rounded-xl border-2 font-bold text-[10px] sm:text-xs transition flex items-center justify-center gap-1 ${
                    active
                        ? 'bg-[#fff0f5] border-[#ff3b6b] text-[#c9184a] shadow-sm'
                        : 'bg-white border-[#ffc2d4] text-[#7A3E54] hover:border-[#ff85a8]'
                }">
                <span>${u.icon}</span>
                <span class="truncate">${u.shortLabel}${u.available ? '' : ' 🔜'}</span>
            </button>
        `;
    }).join('');

    const unitMeta = unitsList.find(u => u.unit === curUnit) || unitsList[0];
    if (!unitMeta.available) {
        stageListEl.innerHTML = `
            <div class="bg-[#FFFBEB] border-2 border-dashed border-[#FBBF24] rounded-2xl p-3.5 text-center">
                <div class="text-2xl mb-1">${unitMeta.icon}</div>
                <div class="text-xs sm:text-sm font-bold text-[#92400E]">${unitMeta.title} — Sắp ra mắt!</div>
                <p class="text-[11px] text-[#B45309] mt-1 leading-snug">${unitMeta.subtitle}</p>
                <div class="mt-2 flex items-center justify-center gap-2 flex-wrap">
                    <button type="button" onclick="selectRoadmapUnit(1)" class="px-3 py-1 rounded-xl bg-[#FEF3C7] border border-[#F59E0B] text-[#92400E] font-bold text-xs">
                        ${subj === 'vn' ? '🌱 Học phần 1 (Chặng 1–5)' : '🌱 Unit 1 (Chặng 1–5)'}
                    </button>
                </div>
            </div>
        `;
        if (descEl) {
            descEl.textContent = subj === 'vn'
                ? '📖 Các học phần đã mở đã sẵn sàng cho bé tập đánh vần ngay!'
                : '🌈 Unit 1–3 đã sẵn sàng trọn bộ kèm Cổng Kiểm Tra!';
        }
        return;
    }

    const stages = getRoadmapStagesByUnit(curUnit, subj);
    const unlockedStages = stages.filter(s => subj !== 'vn' || typeof VnRoadmap === 'undefined' || VnRoadmap.isStageAvailable(s));
    const recommendedId = typeof MathKProgress !== 'undefined'
        ? MathKProgress.getRecommendedStageId(unlockedStages.filter(s => !s.isBonusStage))
        : (unlockedStages[0] ? unlockedStages[0].id : (subj === 'vn' ? 'vn_u1_s1' : 'u1_s1'));

    stageListEl.innerHTML = stages.map(st => {
        const stAvail = subj !== 'vn' || typeof VnRoadmap === 'undefined' || VnRoadmap.isStageAvailable(st);
        const isSelected = stAvail && state.pendingRoadmapStageId === st.id;
        const prog = typeof MathKProgress !== 'undefined' ? MathKProgress.getStageProgress(st.id) : { completed: false, bestStars: 0 };
        const assessProg = (st.isAssessment && typeof MathKProgress !== 'undefined')
            ? MathKProgress.getAssessmentResult(st.id)
            : null;
        const isNextHint = stAvail && st.id === recommendedId && !prog.completed;

        let statusBadge = '';
        if (!stAvail) {
            statusBadge = `<span class="shrink-0 bg-[#F1F5F9] border border-[#CBD5E1] text-[#64748B] text-[9px] font-bold px-1.5 py-0.5 rounded-lg">🔜 Sắp mở</span>`;
        } else if (st.isAssessment) {
            const totalCats = (st.assessmentCategories && st.assessmentCategories.length) || 6;
            if (assessProg && assessProg.passed) {
                statusBadge = `<span class="shrink-0 bg-[#DCFCE7] border border-[#4ADE80] text-[#15803D] text-[9px] font-bold px-1.5 py-0.5 rounded-lg">🏆 Đạt ${totalCats}/${totalCats}</span>`;
            } else if (assessProg && assessProg.weakKeys && assessProg.weakKeys.length > 0) {
                statusBadge = `<span class="shrink-0 bg-[#FFEDD5] border border-[#FB923C] text-[#C2410C] text-[9px] font-bold px-1.5 py-0.5 rounded-lg">🟠 Ôn ${assessProg.weakKeys.length} mục</span>`;
            } else {
                statusBadge = `<span class="shrink-0 bg-[#FAF5FF] border border-[#C084FC] text-[#7E22CE] text-[9px] font-bold px-1.5 py-0.5 rounded-lg">🏆 Kiểm tra</span>`;
            }
        } else if (prog.completed) {
            const starsStr = '⭐'.repeat(Math.max(1, Math.min(3, prog.bestStars || 3)));
            statusBadge = `<span class="shrink-0 bg-[#DCFCE7] border border-[#4ADE80] text-[#15803D] text-[9px] font-bold px-1.5 py-0.5 rounded-lg">${starsStr}</span>`;
        } else if (isNextHint) {
            statusBadge = `<span class="shrink-0 bg-[#FEF3C7] border border-[#F59E0B] text-[#B45309] text-[9px] font-bold px-1.5 py-0.5 rounded-lg">✨ Nên học tiếp</span>`;
        } else if (st.isBonusStage) {
            statusBadge = `<span class="shrink-0 bg-[#EFF6FF] border border-[#93C5FD] text-[#1D4ED8] text-[9px] font-bold px-1.5 py-0.5 rounded-lg">${subj === 'vn' ? '📖 Truyện' : '🎨 Thư giãn'}</span>`;
        }

        return `
            <button type="button" id="roadmapCard_${st.id}" onclick="selectRoadmapStage('${st.id}')" ${stAvail ? '' : 'disabled'}
                class="w-full p-2 rounded-2xl border-2 text-left transition flex items-start justify-between gap-2 ${
                    !stAvail
                        ? 'bg-[#F8FAFC] border-[#E2E8F0] opacity-60 cursor-not-allowed'
                        : (isSelected
                            ? 'mode-opt-active border-[#10B981] shadow-sm'
                            : 'bg-white border-[#ffc2d4] hover:border-[#ff85a8]')
                }">
                <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-1.5 flex-wrap">
                        <span class="text-sm leading-none">${st.icon}</span>
                        <span class="font-bold text-xs text-[#5A1830] leading-tight">${st.title}</span>
                    </div>
                    <div class="text-[10px] font-semibold text-[#8A5A70] mt-0.5 leading-tight">
                        ${st.lessonsLabel} (${st.bookPages}) • ${st.skillTag}
                    </div>
                </div>
                <div class="flex flex-col items-end gap-1 shrink-0">
                    ${statusBadge}
                    ${isSelected ? '<span class="w-4 h-4 rounded-full bg-[#10B981] text-white text-[10px] font-bold flex items-center justify-center">✓</span>' : ''}
                </div>
            </button>
        `;
    }).join('');

    const selStage = getRoadmapStageById(state.pendingRoadmapStageId) || stages[0];
    if (descEl && selStage) {
        const assessProg = (selStage.isAssessment && typeof MathKProgress !== 'undefined')
            ? MathKProgress.getAssessmentResult(selStage.id)
            : null;
        const practiceLbl = selStage.practiceLessonLabel || (subj === 'vn' ? 'Ôn Bổ Sung' : 'Lesson 40');
        const extraOrangeBtn = (assessProg && assessProg.weakKeys && assessProg.weakKeys.length > 0)
            ? `<div class="mt-1.5"><button type="button" onclick="startAdditionalPracticeFromVictory('${selStage.id}')" class="w-full py-1.5 px-2.5 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white font-bold text-[11px] shadow-sm">🟠 Bắt đầu ngay Vòng Ôn Bổ Sung (${practiceLbl} — ${assessProg.weakKeys.length} mục yếu)</button></div>`
            : '';
        descEl.innerHTML = `<div>${selStage.icon} <b>${selStage.shortTitle}:</b> ${selStage.description}</div>${extraOrangeBtn}`;
    }
}

function renderFreeModeGridUI() {
    const gridEl = document.getElementById('freeModeDynamicGrid');
    if (!gridEl) return;
    const subj = getPendingSubject();
    const pendingList = normalizeSubjectModes(state.pendingSelectedExerciseModes, subj);

    const makeCard = (mKey) => {
        const m = EXERCISE_MODES[mKey];
        if (!m) return '';
        const isChecked = !pendingExerciseAllPreset && pendingList.includes(mKey);
        return `
            <button type="button" id="optExMode_${mKey}" onclick="toggleExerciseMode('${mKey}')"
                class="relative ${isChecked ? 'mode-opt-active' : 'bg-white hover:border-[#ff85a8]'} py-1.5 px-2 rounded-xl border-2 border-[#ffc2d4] flex flex-col items-start text-left transition">
                <span id="checkExMode_${mKey}" class="${isChecked ? 'flex shadow-sm' : 'hidden'} absolute top-1 right-1 w-4 h-4 rounded-full bg-[#10B981] text-white text-[10px] font-bold items-center justify-center leading-none">✓</span>
                <span class="text-[11px] font-bold text-[#5A1830] leading-tight pr-3">${m.shortTag}</span>
                <span class="text-[9px] text-[#8A5A70] leading-tight mt-0.5 line-clamp-1">${m.subtitle || ''}</span>
            </button>
        `;
    };

    if (subj === 'vn') {
        const vnKeys = getModeKeysForSubject('vn');
        gridEl.innerHTML = `
            <div class="max-h-[260px] overflow-y-auto pr-0.5">
                <div class="text-[10px] font-bold text-[#047857] mb-1">📖 8 Dạng bài Tập Đánh Vần Tiếng Việt (tr. 3–123)</div>
                <div class="grid grid-cols-2 gap-1.5">
                    ${vnKeys.map(makeCard).join('')}
                </div>
            </div>
        `;
        return;
    }

    const s1Keys = CONCRETE_EXERCISE_KEYS.filter(k => LEGACY_STAGE1_KEYS.includes(k));
    const u1NewKeys = CONCRETE_EXERCISE_KEYS.filter(k => !LEGACY_STAGE1_KEYS.includes(k) && (!EXERCISE_MODES[k] || (EXERCISE_MODES[k].unit !== 2 && EXERCISE_MODES[k].unit !== 3)));
    const u2NewKeys = CONCRETE_EXERCISE_KEYS.filter(k => EXERCISE_MODES[k] && EXERCISE_MODES[k].unit === 2);
    const u3NewKeys = CONCRETE_EXERCISE_KEYS.filter(k => EXERCISE_MODES[k] && EXERCISE_MODES[k].unit === 3);

    gridEl.innerHTML = `
        <div class="max-h-[260px] overflow-y-auto pr-0.5 flex flex-col gap-2">
            <div>
                <div class="flex items-center justify-between gap-1 mb-1">
                    <span class="text-[10px] font-bold text-[#15803D]">🌱 Chặng 1 • Nền tảng (${s1Keys.length} dạng)</span>
                    <button type="button" onclick="selectFreeModeGroup('stage1')" class="text-[9px] font-bold px-1.5 py-0.5 rounded-lg bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]">Chọn nhóm</button>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    ${s1Keys.map(makeCard).join('')}
                </div>
            </div>
            <div>
                <div class="flex items-center justify-between gap-1 mb-1">
                    <span class="text-[10px] font-bold text-[#9A3412]">🌿 Unit 1 • Chặng 2–5 &amp; Góc Thưởng (${u1NewKeys.length} dạng)</span>
                    <button type="button" onclick="selectFreeModeGroup('unit1_new')" class="text-[9px] font-bold px-1.5 py-0.5 rounded-lg bg-[#FFEDD5] text-[#C2410C] border border-[#FDBA74]">Chọn nhóm</button>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    ${u1NewKeys.map(makeCard).join('')}
                </div>
            </div>
            ${u2NewKeys.length ? `
                <div>
                    <div class="flex items-center justify-between gap-1 mb-1">
                        <span class="text-[10px] font-bold text-[#0369A1]">🌈 Unit 2 • Chặng 6–9 (${u2NewKeys.length} dạng mới)</span>
                        <button type="button" onclick="selectFreeModeGroup('unit2_new')" class="text-[9px] font-bold px-1.5 py-0.5 rounded-lg bg-[#E0F2FE] text-[#0369A1] border border-[#7DD3FC]">Chọn nhóm</button>
                    </div>
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                        ${u2NewKeys.map(makeCard).join('')}
                    </div>
                </div>
            ` : ''}
            ${u3NewKeys.length ? `
                <div>
                    <div class="flex items-center justify-between gap-1 mb-1">
                        <span class="text-[10px] font-bold text-[#6B21A8]">👑 Unit 3 • Chặng 10–13 (${u3NewKeys.length} dạng mới)</span>
                        <button type="button" onclick="selectFreeModeGroup('unit3_new')" class="text-[9px] font-bold px-1.5 py-0.5 rounded-lg bg-[#F3E8FF] text-[#6B21A8] border border-[#D8B4FE]">Chọn nhóm</button>
                    </div>
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                        ${u3NewKeys.map(makeCard).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}

function renderVnFreeScopePanelUI() {
    const gridEl = document.getElementById('vnFreeScopeGrid');
    const customPanel = document.getElementById('vnCustomSymbolPanel');
    const stripEl = document.getElementById('vnCustomSymbolStrip');
    const sumEl = document.getElementById('vnCustomSymbolSummary');
    if (!gridEl || typeof VN_FREE_SCOPES === 'undefined') return;

    const curScope = state.pendingVnFreeScope || 'vowels_tones';
    gridEl.innerHTML = VN_FREE_SCOPES.map(sc => {
        const avail = typeof VnRoadmap === 'undefined' || VnRoadmap.isScopeAvailable(sc.key);
        const active = sc.key === curScope;
        return `
            <button type="button" id="optVnScope_${sc.key}" onclick="selectVnFreeScope('${sc.key}')" ${avail ? '' : 'disabled'}
                class="${active ? 'level-opt-active' : (avail ? 'bg-white hover:border-[#ff85a8]' : 'bg-[#F8FAFC] opacity-55 cursor-not-allowed')} py-1.5 px-1.5 rounded-xl border-2 border-[#ffc2d4] flex flex-col items-center justify-center text-center transition">
                <span class="text-[11px] sm:text-xs font-bold ${active ? 'text-[#c9184a]' : 'text-[#5A1830]'} leading-tight">${sc.icon} ${sc.label}</span>
                <span class="text-[9px] text-[#8A5A70] font-semibold">${avail ? sc.sub : '🔜 Sắp mở'}</span>
            </button>
        `;
    }).join('');

    if (customPanel) {
        customPanel.classList.toggle('hidden', curScope !== 'custom');
    }
    if (curScope === 'custom' && stripEl && typeof VN_CUSTOM_PICK_SYMBOLS !== 'undefined') {
        const sel = Array.isArray(state.pendingVnCustomSymbols) && state.pendingVnCustomSymbols.length
            ? state.pendingVnCustomSymbols
            : ['a', 'b', 'c'];
        stripEl.innerHTML = VN_CUSTOM_PICK_SYMBOLS.map(sym => {
            const on = sel.includes(sym);
            return `
                <button type="button" onclick="toggleVnCustomSymbol('${sym}')"
                    class="h-7 rounded-lg border-2 text-xs font-bold flex items-center justify-center transition active:scale-95 ${
                        on ? 'bg-[#ff3b6b] border-[#c9184a] text-white shadow-sm' : 'bg-white border-[#ffc2d4] text-[#7A3E54] hover:border-[#ff85a8]'
                    }">${sym}</button>
            `;
        }).join('');
        if (sumEl) {
            sumEl.textContent = `🎯 Đang chọn ${sel.length} chữ cái: ${sel.join(', ')}`;
        }
    }
}

function syncStartModalSelectionUI(customExDescMsg = null, customNumWarnMsg = null) {
    const subj = getPendingSubject();
    const isVn = subj === 'vn';
    const subjectModeKeys = getModeKeysForSubject(subj);

    // 0A. Thanh chuyển môn Toán Math K | Tiếng Việt
    const subBtnMath = document.getElementById('subjectBtn_math');
    const subBtnVn = document.getElementById('subjectBtn_vn');
    const modalSubEl = document.getElementById('startModalSubtitle');
    const mixedTitleEl = document.getElementById('startMixedBtnTitle');
    const orderTitleEl = document.getElementById('orderSectionTitle');
    if (subBtnMath && subBtnVn) {
        subBtnMath.className = !isVn
            ? 'py-1.5 px-2 rounded-xl border-2 border-[#ff3b6b] bg-white text-[#c9184a] font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm transition'
            : 'py-1.5 px-2 rounded-xl border-2 border-transparent bg-transparent text-[#7A3E54] hover:bg-white/70 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition';
        subBtnVn.className = isVn
            ? 'py-1.5 px-2 rounded-xl border-2 border-[#10B981] bg-white text-[#047857] font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm transition'
            : 'py-1.5 px-2 rounded-xl border-2 border-transparent bg-transparent text-[#7A3E54] hover:bg-white/70 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition';
    }
    if (modalSubEl) {
        modalSubEl.textContent = isVn
            ? 'Tập Đánh Vần Tiếng Việt 4–6 tuổi: Nguyên âm, 5 dấu thanh, ghép chữ, chính tả & đọc câu!'
            : 'Học đếm, tư duy logic, vị trí không gian & tập viết chữ số chuẩn nét!';
    }
    if (mixedTitleEl) {
        mixedTitleEl.textContent = isVn
            ? `Trộn tất cả dạng bài (${subjectModeKeys.length} dạng Tập Đánh Vần Tiếng Việt)`
            : 'Trộn tất cả dạng bài (Trọn bộ Math K • Unit 1–3)';
    }
    if (orderTitleEl) {
        orderTitleEl.textContent = isVn ? '5. Thứ tự câu hỏi:' : '5. Thứ tự chữ số:';
    }

    // 0. Chuyển Tab 1 (Theo Lộ Trình) <-> Tab 2 (Chọn Tự Do)
    const isRoadmapTab = state.setupTab !== 'free';
    const tabBtnRoadmap = document.getElementById('setupTabBtn_roadmap');
    const tabBtnFree = document.getElementById('setupTabBtn_free');
    const panelRoadmap = document.getElementById('setupPanelRoadmap');
    const panelFree = document.getElementById('setupPanelFree');
    const levelSectionWrap = document.getElementById('freeLevelSectionWrap');
    const vnScopeSectionWrap = document.getElementById('vnFreeScopeSectionWrap');

    if (tabBtnRoadmap && tabBtnFree) {
        tabBtnRoadmap.className = isRoadmapTab
            ? 'flex-1 py-2 px-2 rounded-xl border-2 border-[#10B981] bg-[#ECFDF5] text-[#047857] font-bold text-xs sm:text-sm flex items-center justify-center gap-1 shadow-sm transition'
            : 'flex-1 py-2 px-2 rounded-xl border-2 border-[#ffc2d4] bg-white text-[#7A3E54] font-bold text-xs sm:text-sm flex items-center justify-center gap-1 transition';
        tabBtnFree.className = !isRoadmapTab
            ? 'flex-1 py-2 px-2 rounded-xl border-2 border-[#ff3b6b] bg-[#fff0f5] text-[#c9184a] font-bold text-xs sm:text-sm flex items-center justify-center gap-1 shadow-sm transition'
            : 'flex-1 py-2 px-2 rounded-xl border-2 border-[#ffc2d4] bg-white text-[#7A3E54] font-bold text-xs sm:text-sm flex items-center justify-center gap-1 transition';
    }
    if (panelRoadmap) panelRoadmap.classList.toggle('hidden', !isRoadmapTab);
    if (panelFree) panelFree.classList.toggle('hidden', isRoadmapTab);
    if (levelSectionWrap) levelSectionWrap.classList.toggle('hidden', isRoadmapTab || isVn);
    if (vnScopeSectionWrap) vnScopeSectionWrap.classList.toggle('hidden', isRoadmapTab || !isVn);

    if (isRoadmapTab) {
        renderRoadmapPanelUI();
    } else if (isVn) {
        renderVnFreeScopePanelUI();
    }

    // 1. Dạng bài tập Tự do (Chọn 1, chọn nhiều dạng tùy thích, hoặc Trộn tất cả + Công tắc 1 đáp án)
    const pendingList = normalizeSubjectModes(state.pendingSelectedExerciseModes, subj);
    state.pendingSelectedExerciseModes = pendingList;
    const isAllSelected = pendingList.length === subjectModeKeys.length;

    const countBadge = document.getElementById('selectedModesCountBadge');
    if (countBadge) {
        countBadge.textContent = `${pendingList.length}/${subjectModeKeys.length} dạng`;
        countBadge.className = state.pendingSingleAnswerMode
            ? 'font-num shrink-0 bg-[#DBEAFE] border border-[#60A5FA] text-[#1D4ED8] text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full'
            : 'font-num shrink-0 bg-[#DCFCE7] border border-[#4ADE80] text-[#15803D] text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full';
    }

    const mixedBtn = document.getElementById('optExMode_mixed');
    const mixedPill = document.getElementById('mixedAllPill');
    if (mixedBtn) {
        mixedBtn.className = isAllSelected
            ? 'mode-opt-active w-full px-2.5 py-1.5 rounded-xl border-2 border-[#ffc2d4] flex items-center justify-between gap-1.5 text-left transition'
            : 'bg-white hover:border-[#34D399] w-full px-2.5 py-1.5 rounded-xl border-2 border-[#ffc2d4] flex items-center justify-between gap-1.5 text-left transition';
    }
    if (mixedPill) {
        mixedPill.textContent = isAllSelected ? `✓ Đủ ${subjectModeKeys.length}` : 'Chọn hết';
        mixedPill.className = isAllSelected
            ? 'shrink-0 bg-[#10B981] border border-[#059669] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-lg'
            : 'shrink-0 bg-[#F0FDF4] border border-[#86EFAC] text-[#15803D] text-[9px] font-bold px-1.5 py-0.5 rounded-lg';
    }

    const singleToggleBtn = document.getElementById('optSingleAnswerToggle');
    const singlePill = document.getElementById('singleAnswerTogglePill');
    const singleIcon = document.getElementById('singleAnswerToggleIcon');
    const singleTitle = document.getElementById('singleAnswerToggleTitle');
    const singleSub = document.getElementById('singleAnswerToggleSub');
    if (singleIcon) singleIcon.textContent = isVn ? '🌱' : '👀';
    if (singleTitle) singleTitle.textContent = isVn ? 'Học & Đánh vần mẫu' : 'Chế độ 1 đáp án';
    if (singleSub) singleSub.textContent = isVn ? 'Hiện mẫu & đánh vần từng bước' : 'Xem mẫu trực quan cho bé mới học';
    if (singleToggleBtn) {
        singleToggleBtn.setAttribute('aria-pressed', state.pendingSingleAnswerMode ? 'true' : 'false');
        singleToggleBtn.className = state.pendingSingleAnswerMode
            ? 'single-mode-active w-full px-2.5 py-1.5 rounded-xl border-2 border-[#60A5FA] flex items-center justify-between gap-1.5 text-left transition'
            : 'bg-white hover:border-[#60A5FA] w-full px-2.5 py-1.5 rounded-xl border-2 border-[#ffc2d4] flex items-center justify-between gap-1.5 text-left transition';
    }
    if (singlePill) {
        singlePill.textContent = state.pendingSingleAnswerMode ? '✓ Đang bật' : 'Tắt';
        singlePill.className = state.pendingSingleAnswerMode
            ? 'shrink-0 bg-[#2563EB] border border-[#1D4ED8] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-lg'
            : 'shrink-0 bg-[#F1F5F9] border border-[#CBD5E1] text-[#64748B] text-[9px] font-bold px-1.5 py-0.5 rounded-lg';
    }

    // Công tắc ✍️ Tập viết số (ẩn khi chọn Tiếng Việt) & 🔇 Bé tự đọc Tiếng Việt (ẩn khi chọn Toán)
    const advTraceBtn = document.getElementById('optAdvTracingToggle');
    const advTracePill = document.getElementById('advTracingTogglePill');
    if (advTraceBtn) {
        advTraceBtn.classList.toggle('hidden', isVn);
        const tOn = Boolean(state.pendingAdventureTracingEnabled);
        advTraceBtn.setAttribute('aria-pressed', tOn ? 'true' : 'false');
        advTraceBtn.className = `${isVn ? 'hidden ' : ''}${tOn
            ? 'mode-opt-active w-full px-2.5 py-1.5 rounded-xl border-2 border-[#4ADE80] flex items-center justify-between gap-1.5 text-left transition'
            : 'bg-white hover:border-[#34D399] w-full px-2.5 py-1.5 rounded-xl border-2 border-[#ffc2d4] flex items-center justify-between gap-1.5 text-left transition'}`;
        if (advTracePill) {
            advTracePill.textContent = tOn ? '✓ Đang bật' : 'Tắt';
            advTracePill.className = tOn
                ? 'shrink-0 bg-[#10B981] border border-[#059669] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-lg'
                : 'shrink-0 bg-[#F1F5F9] border border-[#CBD5E1] text-[#64748B] text-[9px] font-bold px-1.5 py-0.5 rounded-lg';
        }
    }

    const vnSilentBtn = document.getElementById('optVnSilentReadToggle');
    const vnSilentPill = document.getElementById('vnSilentReadTogglePill');
    if (vnSilentBtn) {
        const sOn = Boolean(state.pendingVnSilentReadMode);
        vnSilentBtn.setAttribute('aria-pressed', sOn ? 'true' : 'false');
        vnSilentBtn.className = `${!isVn ? 'hidden ' : ''}${sOn
            ? 'bg-[#FFFBEB] border-[#F59E0B] w-full px-2.5 py-1.5 rounded-xl border-2 flex items-center justify-between gap-1.5 text-left shadow-sm transition'
            : 'bg-white hover:border-[#F59E0B] w-full px-2.5 py-1.5 rounded-xl border-2 border-[#ffc2d4] flex items-center justify-between gap-1.5 text-left transition'}`;
        if (vnSilentPill) {
            vnSilentPill.textContent = sOn ? '✓ Đang bật' : 'Tắt';
            vnSilentPill.className = sOn
                ? 'shrink-0 bg-[#D97706] border border-[#B45309] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-lg'
                : 'shrink-0 bg-[#F1F5F9] border border-[#CBD5E1] text-[#64748B] text-[9px] font-bold px-1.5 py-0.5 rounded-lg';
        }
    }

    const vnTraceBtn = document.getElementById('optVnTracingToggle');
    const vnTracePill = document.getElementById('vnTracingTogglePill');
    if (vnTraceBtn) {
        const vtOn = Boolean(state.pendingVnTracingEnabled);
        vnTraceBtn.setAttribute('aria-pressed', vtOn ? 'true' : 'false');
        vnTraceBtn.className = `${!isVn ? 'hidden ' : ''}${vtOn
            ? 'mode-opt-active w-full px-2.5 py-1.5 rounded-xl border-2 border-[#4ADE80] flex items-center justify-between gap-1.5 text-left transition'
            : 'bg-white hover:border-[#34D399] w-full px-2.5 py-1.5 rounded-xl border-2 border-[#ffc2d4] flex items-center justify-between gap-1.5 text-left transition'}`;
        if (vnTracePill) {
            vnTracePill.textContent = vtOn ? '✓ Đang bật' : 'Tắt';
            vnTracePill.className = vtOn
                ? 'shrink-0 bg-[#10B981] border border-[#059669] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-lg'
                : 'shrink-0 bg-[#F1F5F9] border border-[#CBD5E1] text-[#64748B] text-[9px] font-bold px-1.5 py-0.5 rounded-lg';
        }
    }

    // Công tắc 🪙 Chế độ Tiền xu Unit 3 (chỉ hiện cho Toán Math K)
    const coinBtn = document.getElementById('optCoinLocaleToggle');
    const coinPill = document.getElementById('coinLocaleTogglePill');
    if (coinBtn && coinPill) {
        coinBtn.classList.toggle('hidden', isVn);
        const isUS = (typeof MathKProgress !== 'undefined') && MathKProgress.getPref('coinLocale', 'vn_fantasy') === 'us_original';
        coinPill.textContent = isUS ? '🇺🇸 Penny / Nickel / Dime' : '🇻🇳 Xu Vương Quốc (1/5/10)';
        coinPill.className = isUS
            ? 'shrink-0 bg-[#DBEAFE] border border-[#60A5FA] text-[#1D4ED8] text-[9px] font-bold px-1.5 py-0.5 rounded-lg'
            : 'shrink-0 bg-[#FEF3C7] border border-[#F59E0B] text-[#92400E] text-[9px] font-bold px-1.5 py-0.5 rounded-lg';
    }

    renderFreeModeGridUI();

    const exDescEl = document.getElementById('exerciseModeDesc');
    const pendingSummary = getSubjectModesSummary(pendingList, state.pendingSingleAnswerMode, subj);
    if (exDescEl) {
        exDescEl.textContent = customExDescMsg || pendingSummary.desc;
        if (customExDescMsg) {
            exDescEl.className = 'mt-1.5 bg-[#FEF3C7] border border-[#FBBF24] rounded-xl px-2.5 py-1 text-[10px] sm:text-xs text-[#92400E] leading-snug text-center font-bold';
        } else if (state.pendingSingleAnswerMode) {
            exDescEl.className = 'mt-1.5 bg-[#EFF6FF] border border-[#60A5FA] rounded-xl px-2.5 py-1 text-[10px] sm:text-xs text-[#1E40AF] leading-snug text-center font-bold';
        } else {
            exDescEl.className = 'mt-1.5 bg-[#F0FDF4] border border-[#86EFAC] rounded-xl px-2.5 py-1 text-[10px] sm:text-xs text-[#166534] leading-snug text-center font-semibold';
        }
    }

    // 2. Phạm vi chữ số (1–5, 5–10, 1–10, 0–12, 10–20, 0–20 & Tùy chọn 0–20)
    const pendingCustomNums = normalizeCustomNumbers(
        state.pendingCustomNumbers,
        state.pendingCustomRangeStart,
        state.pendingCustomRangeEnd
    );
    state.pendingCustomNumbers = pendingCustomNums;
    state.pendingCustomRangeStart = pendingCustomNums[0];
    state.pendingCustomRangeEnd = pendingCustomNums[pendingCustomNums.length - 1];
    const customCount = pendingCustomNums.length;
    const isContigCustom = isContiguousNumberList(pendingCustomNums);
    const customShortLabel = formatCustomNumbersShort(pendingCustomNums);

    const customRangeLabelEl = document.getElementById('customLevelBtnRange');
    const customRangeSubEl = document.getElementById('customLevelBtnSub');
    if (customRangeLabelEl) {
        customRangeLabelEl.textContent = state.pendingLevelKey === 'custom'
            ? `🎯 ${customShortLabel}`
            : '🎯 Tùy chọn';
        customRangeLabelEl.className = state.pendingLevelKey === 'custom'
            ? 'font-num text-xs sm:text-sm text-[#c9184a] truncate max-w-full'
            : 'font-num text-xs sm:text-sm text-[#5A1830]';
    }
    if (customRangeSubEl) {
        customRangeSubEl.textContent = state.pendingLevelKey === 'custom'
            ? `${customCount} số`
            : `${customShortLabel} (${customCount} số)`;
    }

    ['1-5', '5-10', '1-10', '0-12', '10-20', '0-20', 'custom'].forEach(key => {
        const btn = document.getElementById(`optLevel_${key}`);
        if (!btn) return;
        if (key === state.pendingLevelKey) {
            btn.className = 'level-opt-active py-1.5 px-1.5 rounded-xl border-2 border-[#ffc2d4] flex flex-col items-center justify-center text-center transition';
        } else {
            btn.className = 'bg-white hover:border-[#ff85a8] py-1.5 px-1.5 rounded-xl border-2 border-[#ffc2d4] flex flex-col items-center justify-center text-center transition';
        }
    });

    const customPanel = document.getElementById('customRangePanel');
    if (customPanel) {
        customPanel.classList.toggle('hidden', state.pendingLevelKey !== 'custom');
    }

    const focusBannerEl = document.getElementById('setupFocusBanner');
    if (focusBannerEl) {
        if (state.setupFocusBannerMsg && state.pendingLevelKey === 'custom') {
            focusBannerEl.textContent = state.setupFocusBannerMsg;
            focusBannerEl.classList.remove('hidden');
        } else {
            focusBannerEl.textContent = '';
            focusBannerEl.classList.add('hidden');
        }
    }

    const startSelect = document.getElementById('customRangeStartSelect');
    const endSelect = document.getElementById('customRangeEndSelect');
    if (startSelect) startSelect.value = String(state.pendingCustomRangeStart);
    if (endSelect) endSelect.value = String(state.pendingCustomRangeEnd);

    const previewStrip = document.getElementById('customRangePreviewStrip');
    const isPrinceTheme = state.characterKey === 'prince_dog';
    if (previewStrip) {
        let pillsHTML = '';
        for (let n = 0; n <= 20; n++) {
            const isSelected = pendingCustomNums.includes(n);
            pillsHTML += `
                <button type="button" onclick="togglePendingCustomNumber(${n})"
                    aria-pressed="${isSelected ? 'true' : 'false'}"
                    title="${isSelected ? `Bỏ chọn số ${n}` : `Chọn thêm số ${n}`}"
                    class="custom-num-pill font-num h-7 rounded-lg border-2 text-xs flex items-center justify-center transition active:scale-95 ${
                        isSelected
                            ? (isPrinceTheme
                                ? 'bg-[#2563EB] border-[#1D4ED8] text-white shadow-sm'
                                : 'bg-[#ff3b6b] border-[#c9184a] text-white shadow-sm')
                            : (isPrinceTheme
                                ? 'bg-white/90 border-[#BFDBFE] text-[#64748B] hover:border-[#60A5FA]'
                                : 'bg-white/90 border-[#ffc2d4] text-[#9E6B80] hover:border-[#ff85a8]')
                    }">${n}</button>
            `;
        }
        previewStrip.innerHTML = pillsHTML;
    }

    const summaryEl = document.getElementById('customRangeSummaryText');
    if (summaryEl) {
        if (customNumWarnMsg) {
            summaryEl.textContent = customNumWarnMsg;
        } else if (customCount === 1) {
            summaryEl.textContent = `🎯 Luyện riêng số ${pendingCustomNums[0]} • Bàn phím chỉ hiện đúng số ${pendingCustomNums[0]}`;
        } else if (isContigCustom) {
            summaryEl.textContent = `🎯 Luyện ${customCount} số liên tiếp: ${pendingCustomNums[0]}–${pendingCustomNums[pendingCustomNums.length - 1]}`;
        } else {
            summaryEl.textContent = `🎯 Luyện tập trung ${customCount} số chọn riêng: ${pendingCustomNums.join(', ')}`;
        }
    }

    // 3. Số câu hỏi tới Lâu Đài (Chọn nhanh + Tinh chỉnh 1–30 câu)
    const pendingLevelCfg = getActiveLevelConfig(
        state.pendingLevelKey,
        state.pendingCustomRangeStart,
        state.pendingCustomRangeEnd,
        pendingCustomNums
    );
    const levelNumCount = pendingLevelCfg.numbers.length;
    state.pendingCustomQuestionCount = clampQuestionCount(state.pendingCustomQuestionCount);
    const effectiveQCount = getEffectiveQuestionCount(
        state.pendingLevelKey,
        state.pendingCustomRangeStart,
        state.pendingCustomRangeEnd,
        state.pendingQuestionCountMode,
        state.pendingCustomQuestionCount,
        pendingCustomNums
    );

    const qCountBadgeEl = document.getElementById('questionCountLiveBadge');
    if (qCountBadgeEl) {
        qCountBadgeEl.textContent = `🏰 ${effectiveQCount} câu`;
    }

    const autoQBtn = document.getElementById('optQCount_auto');
    if (autoQBtn) {
        autoQBtn.className = state.pendingQuestionCountMode === 'auto'
            ? 'qcount-opt-active py-1 px-1 rounded-xl border-2 border-[#ffc2d4] font-bold text-[10px] sm:text-[11px] text-[#c9184a] leading-tight transition'
            : 'bg-white hover:border-[#ff85a8] py-1 px-1 rounded-xl border-2 border-[#ffc2d4] font-bold text-[10px] sm:text-[11px] text-[#5A1830] leading-tight transition';
    }

    QUESTION_COUNT_PRESETS.forEach(preset => {
        const btn = document.getElementById(`optQCount_${preset}`);
        if (!btn) return;
        const isActive = state.pendingQuestionCountMode === 'custom' && state.pendingCustomQuestionCount === preset;
        btn.className = isActive
            ? 'qcount-opt-active py-1 px-1 rounded-xl border-2 border-[#ffc2d4] font-num text-xs sm:text-sm text-[#c9184a] leading-tight transition'
            : 'bg-white hover:border-[#ff85a8] py-1 px-1 rounded-xl border-2 border-[#ffc2d4] font-num text-xs sm:text-sm text-[#5A1830] leading-tight transition';
    });

    const qInputEl = document.getElementById('customQuestionCountInput');
    if (qInputEl) {
        qInputEl.value = String(effectiveQCount);
    }

    const minusBtn = document.getElementById('btnQCountMinus');
    const plusBtn = document.getElementById('btnQCountPlus');
    if (minusBtn) {
        const atMin = effectiveQCount <= MIN_QUESTION_COUNT;
        minusBtn.disabled = atMin;
        minusBtn.classList.toggle('opacity-40', atMin);
    }
    if (plusBtn) {
        const atMax = effectiveQCount >= MAX_QUESTION_COUNT;
        plusBtn.disabled = atMax;
        plusBtn.classList.toggle('opacity-40', atMax);
    }

    const qHintEl = document.getElementById('questionCountHintText');
    if (qHintEl) {
        if (isVn) {
            qHintEl.textContent = isRoadmapTab
                ? `Theo Chặng Tiếng Việt (${effectiveQCount} câu)`
                : `Luyện Tiếng Việt tự do (${effectiveQCount} câu)`;
        } else if (state.pendingQuestionCountMode === 'auto') {
            qHintEl.textContent = `Tự động theo cấp (${levelNumCount} số)`;
        } else if (effectiveQCount > levelNumCount) {
            qHintEl.textContent = `Lặp đều ${levelNumCount} số tới đủ ${effectiveQCount} câu`;
        } else if (effectiveQCount < levelNumCount) {
            qHintEl.textContent = `Bốc ngẫu nhiên ${effectiveQCount}/${levelNumCount} số`;
        } else {
            qHintEl.textContent = `Đủ ${effectiveQCount} số trong cấp`;
        }
    }

    // 4. Cấp độ khó — Giới hạn chọn sai & Chế độ Hoàn hảo
    ['easy', 'medium', 'hard', 'perfect'].forEach(dKey => {
        const btn = document.getElementById(`optDiff_${dKey}`);
        if (!btn) return;
        if (dKey === state.pendingDifficultyKey) {
            btn.className = 'diff-opt-active py-1.5 px-1.5 rounded-xl border-2 border-[#ffc2d4] flex flex-col items-center justify-center text-center transition';
        } else {
            btn.className = 'bg-white hover:border-[#ff85a8] py-1.5 px-1.5 rounded-xl border-2 border-[#ffc2d4] flex flex-col items-center justify-center text-center transition';
        }
    });

    const diffDescEl = document.getElementById('difficultyRuleDesc');
    const pendingDiffCfg = DIFFICULTY_CONFIGS[state.pendingDifficultyKey] || DIFFICULTY_CONFIGS['easy'];
    if (diffDescEl) {
        diffDescEl.textContent = pendingDiffCfg.ruleText;
        if (state.pendingDifficultyKey === 'perfect') {
            diffDescEl.className = 'mt-1 bg-[#EFF6FF] border border-[#60A5FA] rounded-xl px-2.5 py-1 text-[10px] sm:text-xs text-[#1E40AF] leading-snug text-center font-bold';
        } else if (state.pendingDifficultyKey === 'hard') {
            diffDescEl.className = 'mt-1 bg-[#FFE4E6] border border-[#FB7185] rounded-xl px-2.5 py-1 text-[10px] sm:text-xs text-[#9F1239] leading-snug text-center font-bold';
        } else if (state.pendingDifficultyKey === 'medium') {
            diffDescEl.className = 'mt-1 bg-[#FEF3C7] border border-[#FBBF24] rounded-xl px-2.5 py-1 text-[10px] sm:text-xs text-[#92400E] leading-snug text-center font-bold';
        } else {
            diffDescEl.className = 'mt-1 bg-[#fff0f5] border border-[#ffc2d4] rounded-xl px-2.5 py-1 text-[10px] sm:text-xs text-[#6D2E46] leading-snug text-center font-semibold';
        }
    }

    // 5. Thứ tự thử thách
    const btnRand = document.getElementById('optOrderRandom');
    const btnSeq = document.getElementById('optOrderSeq');
    const orderActiveClass = isPrinceTheme
        ? 'py-1.5 px-2 rounded-xl border-2 border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] font-bold text-xs flex items-center justify-center gap-1 shadow-sm transition'
        : 'py-1.5 px-2 rounded-xl border-2 border-[#ff3b6b] bg-[#fff0f5] text-[#5A1830] font-bold text-xs flex items-center justify-center gap-1 shadow-sm transition';
    const orderIdleClass = isPrinceTheme
        ? 'py-1.5 px-2 rounded-xl border-2 border-[#BFDBFE] bg-white text-[#1E3A5F] font-bold text-xs flex items-center justify-center gap-1 transition'
        : 'py-1.5 px-2 rounded-xl border-2 border-[#ffc2d4] bg-white text-[#5A1830] font-bold text-xs flex items-center justify-center gap-1 transition';
    if (state.pendingOrderMode === 'random') {
        btnRand.className = orderActiveClass;
        btnSeq.className = orderIdleClass;
    } else {
        btnSeq.className = orderActiveClass;
        btnRand.className = orderIdleClass;
    }

    // 6. Chế độ Phiêu lưu (Vật cản hoạt ảnh & Phù Thủy bất ngờ)
    const btnAdvOn = document.getElementById('optAdventureOn');
    const btnAdvOff = document.getElementById('optAdventureOff');
    if (btnAdvOn && btnAdvOff) {
        const advIdleClass = isPrinceTheme
            ? 'py-1.5 px-2 rounded-xl border-2 border-[#BFDBFE] bg-white text-[#1E3A5F] font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1 transition'
            : 'py-1.5 px-2 rounded-xl border-2 border-[#ffc2d4] bg-white text-[#5A1830] font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1 transition';
        const advPlainActiveClass = isPrinceTheme
            ? 'py-1.5 px-2 rounded-xl border-2 border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1 shadow-sm transition'
            : 'py-1.5 px-2 rounded-xl border-2 border-[#ff3b6b] bg-[#fff0f5] text-[#5A1830] font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1 shadow-sm transition';
        if (state.pendingAdventureEncountersEnabled) {
            btnAdvOn.className = 'adventure-opt-active py-1.5 px-2 rounded-xl border-2 border-[#A855F7] bg-[#FAF5FF] text-[#6B21A8] font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1 shadow-sm transition';
            btnAdvOff.className = advIdleClass;
        } else {
            btnAdvOn.className = advIdleClass;
            btnAdvOff.className = advPlainActiveClass;
        }
    }

    // 7. Giọng đọc tiếng Việt & Tự động đọc đề bài
    const voiceBtn = document.getElementById('optVoiceEnabledToggle');
    const voiceIcon = document.getElementById('voiceEnabledIcon');
    const voicePill = document.getElementById('voiceEnabledPill');
    const autoReadBtn = document.getElementById('optAutoReadQuestionToggle');
    const autoReadPill = document.getElementById('autoReadQuestionPill');
    const voiceDesc = document.getElementById('voiceSettingDesc');

    const voiceOn = Boolean(state.voiceEnabled);
    const autoReadEffective = voiceOn && Boolean(state.autoReadQuestionEnabled);

    if (voiceBtn) {
        voiceBtn.setAttribute('aria-pressed', voiceOn ? 'true' : 'false');
        voiceBtn.className = voiceOn
            ? 'mode-opt-active w-full px-2.5 py-1.5 rounded-xl border-2 border-[#ffc2d4] flex items-center justify-between gap-1.5 text-left transition'
            : 'bg-white hover:border-[#34D399] w-full px-2.5 py-1.5 rounded-xl border-2 border-[#ffc2d4] flex items-center justify-between gap-1.5 text-left transition';
    }
    if (voiceIcon) {
        voiceIcon.textContent = voiceOn ? '🗣️' : '🔇';
    }
    if (voicePill) {
        voicePill.textContent = voiceOn ? '✓ Bật' : 'Tắt';
        voicePill.className = voiceOn
            ? 'shrink-0 bg-[#10B981] border border-[#059669] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-lg'
            : 'shrink-0 bg-[#F1F5F9] border border-[#CBD5E1] text-[#64748B] text-[9px] font-bold px-1.5 py-0.5 rounded-lg';
    }

    if (autoReadBtn) {
        autoReadBtn.setAttribute('aria-pressed', autoReadEffective ? 'true' : 'false');
        if (autoReadEffective) {
            autoReadBtn.className = 'single-mode-active w-full px-2.5 py-1.5 rounded-xl border-2 border-[#60A5FA] flex items-center justify-between gap-1.5 text-left transition';
        } else if (!voiceOn) {
            autoReadBtn.className = 'bg-white hover:border-[#60A5FA] opacity-65 w-full px-2.5 py-1.5 rounded-xl border-2 border-[#ffc2d4] flex items-center justify-between gap-1.5 text-left transition';
        } else {
            autoReadBtn.className = 'bg-white hover:border-[#60A5FA] w-full px-2.5 py-1.5 rounded-xl border-2 border-[#ffc2d4] flex items-center justify-between gap-1.5 text-left transition';
        }
    }
    if (autoReadPill) {
        if (autoReadEffective) {
            autoReadPill.textContent = '✓ Bật';
            autoReadPill.className = 'shrink-0 bg-[#2563EB] border border-[#1D4ED8] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-lg';
        } else {
            autoReadPill.textContent = voiceOn ? 'Tắt' : 'Tạm tắt';
            autoReadPill.className = 'shrink-0 bg-[#F1F5F9] border border-[#CBD5E1] text-[#64748B] text-[9px] font-bold px-1.5 py-0.5 rounded-lg';
        }
    }

    if (voiceDesc) {
        if (autoReadEffective) {
            voiceDesc.textContent = '🔊 Mở giọng đọc & tự động đọc câu hỏi mỗi khi sang câu mới (vẫn có nút 🔊 Nghe đề để nghe lại).';
            voiceDesc.className = 'mt-1 bg-[#F0FDF4] border border-[#86EFAC] rounded-xl px-2.5 py-1 text-[10px] sm:text-xs text-[#166534] leading-snug text-center font-semibold';
        } else if (voiceOn) {
            voiceDesc.textContent = '🗣️ Mở giọng đọc phản hồi, không tự đọc câu hỏi mới — bé bấm nút 🔊 Nghe đề khi cần nghe.';
            voiceDesc.className = 'mt-1 bg-[#EFF6FF] border border-[#60A5FA] rounded-xl px-2.5 py-1 text-[10px] sm:text-xs text-[#1E40AF] leading-snug text-center font-semibold';
        } else {
            voiceDesc.textContent = '🔇 Tắt giọng đọc tự động (vẫn giữ hiệu ứng âm thanh vui nhộn & nút 🔊 Nghe đề thủ công).';
            voiceDesc.className = 'mt-1 bg-[#FEF3C7] border border-[#FBBF24] rounded-xl px-2.5 py-1 text-[10px] sm:text-xs text-[#92400E] leading-snug text-center font-semibold';
        }
    }
}

function selectAllExerciseModes() {
    const subj = getPendingSubject();
    pendingExerciseAllPreset = true;
    state.pendingSelectedExerciseModes = [...getModeKeysForSubject(subj)];
    syncStartModalSelectionUI();
    SoundFX.playCountChime(6);
}

function toggleExerciseMode(modeKey) {
    const subj = getPendingSubject();
    const subjectKeys = getModeKeysForSubject(subj);
    if (!subjectKeys.includes(modeKey)) return;

    if (pendingExerciseAllPreset) {
        pendingExerciseAllPreset = false;
        state.pendingSelectedExerciseModes = [modeKey];
        syncStartModalSelectionUI();
        SoundFX.playCountChime(4);
        return;
    }

    const current = normalizeSubjectModes(state.pendingSelectedExerciseModes, subj);
    if (current.includes(modeKey)) {
        if (current.length <= 1) {
            syncStartModalSelectionUI(`💡 Cần giữ ít nhất 1 dạng bài! Chạm thêm ô khác hoặc bấm "Trộn tất cả (${subjectKeys.length} dạng)".`);
            SoundFX.playCountChime(2);
            return;
        }
        state.pendingSelectedExerciseModes = current.filter(k => k !== modeKey);
        syncStartModalSelectionUI();
        SoundFX.playCountChime(3);
    } else {
        state.pendingSelectedExerciseModes = normalizeSubjectModes([...current, modeKey], subj);
        syncStartModalSelectionUI();
        SoundFX.playCountChime(Math.min(8, state.pendingSelectedExerciseModes.length + 2));
    }
}

function toggleSingleAnswerMode() {
    state.pendingSingleAnswerMode = !state.pendingSingleAnswerMode;
    syncStartModalSelectionUI();
    SoundFX.playCountChime(state.pendingSingleAnswerMode ? 7 : 3);
}

function selectLevelMode(levelKey) {
    if (levelKey !== 'custom' && !LEVEL_CONFIGS[levelKey]) return;
    state.pendingLevelKey = levelKey;
    if (levelKey !== 'custom') {
        state.setupFocusBannerMsg = '';
    }
    syncStartModalSelectionUI();
    SoundFX.playCountChime(levelKey === 'custom' ? 5 : 4);
}

function updateCustomRangeStart(val) {
    const parsed = parseInt(val, 10);
    const s = Math.max(0, Math.min(20, Number.isFinite(parsed) ? parsed : 0));
    state.pendingLevelKey = 'custom';
    state.pendingCustomRangeStart = s;
    if (s > state.pendingCustomRangeEnd) {
        state.pendingCustomRangeEnd = s;
    }
    state.pendingCustomNumbers = buildRangeNumbers(state.pendingCustomRangeStart, state.pendingCustomRangeEnd);
    state.setupFocusBannerMsg = '';
    syncStartModalSelectionUI();
    SoundFX.playCountChime(Math.max(1, (s % 10) + 1));
}

function updateCustomRangeEnd(val) {
    const parsed = parseInt(val, 10);
    const e = Math.max(0, Math.min(20, Number.isFinite(parsed) ? parsed : 5));
    state.pendingLevelKey = 'custom';
    state.pendingCustomRangeEnd = e;
    if (e < state.pendingCustomRangeStart) {
        state.pendingCustomRangeStart = e;
    }
    state.pendingCustomNumbers = buildRangeNumbers(state.pendingCustomRangeStart, state.pendingCustomRangeEnd);
    state.setupFocusBannerMsg = '';
    syncStartModalSelectionUI();
    SoundFX.playCountChime(Math.max(1, (e % 10) + 1));
}

function togglePendingCustomNumber(numVal) {
    const parsed = parseInt(numVal, 10);
    const n = Math.max(0, Math.min(20, Number.isFinite(parsed) ? parsed : 0));
    state.pendingLevelKey = 'custom';
    const current = normalizeCustomNumbers(
        state.pendingCustomNumbers,
        state.pendingCustomRangeStart,
        state.pendingCustomRangeEnd
    );
    const exists = current.includes(n);
    if (exists) {
        if (current.length <= 1) {
            SoundFX.playCountChime(2);
            syncStartModalSelectionUI(null, `⚠️ Cần giữ lại ít nhất 1 chữ số để bé luyện nhé!`);
            return;
        }
        state.pendingCustomNumbers = current.filter(v => v !== n);
    } else {
        state.pendingCustomNumbers = [...current, n].sort((a, b) => a - b);
    }
    state.pendingCustomRangeStart = state.pendingCustomNumbers[0];
    state.pendingCustomRangeEnd = state.pendingCustomNumbers[state.pendingCustomNumbers.length - 1];
    syncStartModalSelectionUI();
    SoundFX.playCountChime(Math.max(1, (n % 10) + 1));
}

function selectQuestionCountPreset(presetVal) {
    if (presetVal === 'auto') {
        state.pendingQuestionCountMode = 'auto';
    } else {
        state.pendingQuestionCountMode = 'custom';
        state.pendingCustomQuestionCount = clampQuestionCount(presetVal);
    }
    syncStartModalSelectionUI();
    SoundFX.playCountChime(presetVal === 'auto' ? 4 : 6);
}

function stepPendingQuestionCount(delta) {
    const currentEffective = getEffectiveQuestionCount(
        state.pendingLevelKey,
        state.pendingCustomRangeStart,
        state.pendingCustomRangeEnd,
        state.pendingQuestionCountMode,
        state.pendingCustomQuestionCount,
        state.pendingCustomNumbers
    );
    const nextVal = clampQuestionCount(currentEffective + delta);
    state.pendingQuestionCountMode = 'custom';
    state.pendingCustomQuestionCount = nextVal;
    syncStartModalSelectionUI();
    SoundFX.playCountChime(Math.min(10, Math.max(1, nextVal)));
}

function updateCustomQuestionCountInput(val) {
    const clamped = clampQuestionCount(val);
    state.pendingQuestionCountMode = 'custom';
    state.pendingCustomQuestionCount = clamped;
    syncStartModalSelectionUI();
    SoundFX.playCountChime(5);
}

function selectDifficultyMode(diffKey) {
    if (!DIFFICULTY_CONFIGS[diffKey]) return;
    state.pendingDifficultyKey = diffKey;
    syncStartModalSelectionUI();
    const chimeIdx = diffKey === 'perfect' ? 9 : (diffKey === 'hard' ? 7 : (diffKey === 'medium' ? 5 : 3));
    SoundFX.playCountChime(chimeIdx);
}

function selectOrderMode(mode) {
    state.pendingOrderMode = mode;
    syncStartModalSelectionUI();
    SoundFX.playCountChime(3);
}

function selectAdventureEncounters(enabled) {
    state.pendingAdventureEncountersEnabled = Boolean(enabled);
    syncStartModalSelectionUI();
    SoundFX.playCountChime(enabled ? 8 : 4);
}

function toggleVoiceEnabledSetting() {
    state.voiceEnabled = !state.voiceEnabled;
    if (!state.voiceEnabled) {
        stopVietnameseSpeech();
    }
    syncStartModalSelectionUI();
    SoundFX.playCountChime(state.voiceEnabled ? 7 : 3);
}

function toggleAutoReadQuestionSetting() {
    if (!state.voiceEnabled) {
        // Nếu người dùng đang tắt giọng đọc mà bấm bật Tự động đọc đề -> tự bật lại cả giọng đọc
        state.voiceEnabled = true;
        state.autoReadQuestionEnabled = true;
    } else {
        state.autoReadQuestionEnabled = !state.autoReadQuestionEnabled;
    }
    syncStartModalSelectionUI();
    SoundFX.playCountChime(state.autoReadQuestionEnabled ? 6 : 3);
}

function toggleSound() {
    SoundFX.muted = !SoundFX.muted;
    document.getElementById('soundToggleBtn').textContent = SoundFX.muted ? '🔇' : '🔊';
    if (SoundFX.muted) {
        if (typeof VnSpeech !== 'undefined') VnSpeech.stop();
        stopVietnameseSpeech();
    } else {
        SoundFX.playCountChime(5);
    }
}

function openStartModal(allowClose, options = {}) {
    const opts = options || {};
    if (Array.isArray(opts.presetCustomNumbers) && opts.presetCustomNumbers.length) {
        state.pendingSubject = 'math';
    } else {
        state.pendingSubject = state.activeSubject === 'vn' ? 'vn' : 'math';
    }
    const subj = getPendingSubject();
    const subjKeys = getModeKeysForSubject(subj);
    state.pendingSelectedExerciseModes = [...normalizeSubjectModes(state.selectedExerciseModes, subj)];
    state.pendingSingleAnswerMode = Boolean(state.singleAnswerMode);
    pendingExerciseAllPreset = state.pendingSelectedExerciseModes.length === subjKeys.length;
    state.pendingVnSilentReadMode = Boolean(state.vnSilentReadMode);
    state.pendingVnTracingEnabled = Boolean(state.vnTracingEnabled);
    state.pendingVnFreeScope = state.vnFreeScope || 'vowels_tones';
    state.pendingVnCustomSymbols = Array.isArray(state.vnCustomSymbols) && state.vnCustomSymbols.length
        ? [...state.vnCustomSymbols]
        : ['a', 'b', 'c', 'd', 'đ'];

    if (Array.isArray(opts.presetCustomNumbers) && opts.presetCustomNumbers.length) {
        const presetNums = normalizeCustomNumbers(opts.presetCustomNumbers);
        state.setupTab = 'free';
        state.pendingLevelKey = 'custom';
        state.pendingCustomNumbers = presetNums;
        state.pendingCustomRangeStart = presetNums[0];
        state.pendingCustomRangeEnd = presetNums[presetNums.length - 1];
        state.setupFocusBannerMsg = opts.focusBannerMsg || '';
    } else {
        state.pendingLevelKey = state.levelKey;
        const currNums = normalizeCustomNumbers(state.customNumbers, state.customRangeStart, state.customRangeEnd);
        state.pendingCustomNumbers = [...currNums];
        state.pendingCustomRangeStart = currNums[0];
        state.pendingCustomRangeEnd = currNums[currNums.length - 1];
        state.setupFocusBannerMsg = '';
    }

    state.returnToVictoryOnClose = Boolean(opts.returnToVictory);
    state.returnToCharacterOnClose = !state.returnToVictoryOnClose && Boolean(opts.returnToCharacter || !state.hasStartedOnce);
    state.pendingQuestionCountMode = state.questionCountMode;
    state.pendingCustomQuestionCount = state.customQuestionCount;
    state.pendingDifficultyKey = state.difficultyKey;
    state.pendingOrderMode = state.orderMode;
    state.pendingAdventureEncountersEnabled = Boolean(state.adventureEncountersEnabled);
    state.pendingAdventureTracingEnabled = Boolean(state.adventureTracingEnabled);
    if (state.activeRoadmapStageId) {
        state.pendingRoadmapStageId = state.activeRoadmapStageId;
    }
    syncCharacterSelectionUI();
    syncStartModalSelectionUI();

    const charModal = document.getElementById('characterModal');
    if (charModal) charModal.classList.add('hidden');
    document.getElementById('victoryModal').classList.add('hidden');
    const startModal = document.getElementById('startModal');
    if (startModal) startModal.classList.remove('hidden');
    const startModalCard = document.getElementById('startModalCard');
    if (startModalCard) startModalCard.scrollTop = 0;

    const canClose = state.returnToVictoryOnClose || state.returnToCharacterOnClose || Boolean(allowClose && state.hasStartedOnce);
    const topCloseBtn = document.getElementById('btnCloseStartModalTop');
    if (topCloseBtn) {
        topCloseBtn.classList.toggle('hidden', !canClose);
        const topLabel = state.returnToVictoryOnClose
            ? 'Đóng và quay lại màn hình kết quả'
            : (state.returnToCharacterOnClose
                ? 'Đóng và quay lại chọn nhân vật'
                : 'Đóng bảng cài đặt');
        topCloseBtn.setAttribute('aria-label', topLabel);
        topCloseBtn.setAttribute('title', topLabel);
    }

    const cancelBtn = document.getElementById('btnCancelSettings');
    if (cancelBtn) {
        if (state.returnToVictoryOnClose) {
            cancelBtn.textContent = '← Kết quả';
            cancelBtn.classList.remove('hidden');
        } else if (state.returnToCharacterOnClose) {
            cancelBtn.textContent = '← Quay lại';
            cancelBtn.classList.remove('hidden');
        } else if (allowClose && state.hasStartedOnce) {
            cancelBtn.textContent = 'Đóng';
            cancelBtn.classList.remove('hidden');
        } else {
            cancelBtn.textContent = 'Đóng';
            cancelBtn.classList.add('hidden');
        }
    }

    if (Array.isArray(opts.presetCustomNumbers) && opts.presetCustomNumbers.length) {
        requestAnimationFrame(() => {
            const customPanel = document.getElementById('customRangePanel');
            if (customPanel && typeof customPanel.scrollIntoView === 'function') {
                customPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    }
}

function closeStartModal() {
    const startModal = document.getElementById('startModal');
    if (!startModal || startModal.classList.contains('hidden')) return;
    startModal.classList.add('hidden');
    state.setupFocusBannerMsg = '';
    if (state.returnToVictoryOnClose) {
        state.returnToVictoryOnClose = false;
        state.returnToCharacterOnClose = false;
        const victoryModal = document.getElementById('victoryModal');
        if (victoryModal) victoryModal.classList.remove('hidden');
        return;
    }
    if (state.returnToCharacterOnClose || !state.hasStartedOnce) {
        state.returnToCharacterOnClose = false;
        openCharacterModal(false);
    }
}

function initStartModalDismissHandlers() {
    const startModal = document.getElementById('startModal');
    if (startModal && !startModal.dataset.dismissBound) {
        startModal.dataset.dismissBound = '1';
        startModal.addEventListener('click', (event) => {
            if (event.target === startModal) {
                closeStartModal();
            }
        });
    }
    if (!document.documentElement.dataset.startModalEscBound) {
        document.documentElement.dataset.startModalEscBound = '1';
        document.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape') return;
            const modal = document.getElementById('startModal');
            const duelModal = document.getElementById('duelSetupModal');
            if (modal && !modal.classList.contains('hidden') && (!duelModal || duelModal.classList.contains('hidden'))) {
                closeStartModal();
            }
        });
    }
}

function shuffleArrayCopy(sourceArr) {
    const arr = [...sourceArr];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function buildNumberSequenceForQueue(baseNumbers, targetCount, orderMode) {
    const safeBase = Array.isArray(baseNumbers) && baseNumbers.length ? [...baseNumbers] : [1, 2, 3, 4, 5];
    const desired = clampQuestionCount(targetCount);

    if (desired === safeBase.length) {
        return orderMode === 'sequential'
            ? [...safeBase]
            : shuffleArrayCopy(safeBase);
    }

    if (desired < safeBase.length) {
        const picked = shuffleArrayCopy(safeBase).slice(0, desired);
        if (orderMode === 'sequential') {
            picked.sort((a, b) => a - b);
        }
        return picked;
    }

    // desired > safeBase.length: lặp đều các số trong khoảng
    if (orderMode === 'sequential') {
        const out = [];
        const fullCycles = Math.floor(desired / safeBase.length);
        for (let c = 0; c < fullCycles; c++) {
            out.push(...safeBase);
        }
        const rem = desired % safeBase.length;
        if (rem > 0) {
            const extra = shuffleArrayCopy(safeBase).slice(0, rem).sort((a, b) => a - b);
            out.push(...extra);
        }
        return out;
    }

    // Ngẫu nhiên: rút đều theo từng túi xáo trộn, tránh lặp 2 số giống nhau liên tiếp khi có >= 2 số
    const out = [];
    while (out.length < desired) {
        const bag = shuffleArrayCopy(safeBase);
        if (out.length > 0 && bag.length > 1 && bag[0] === out[out.length - 1]) {
            [bag[0], bag[1]] = [bag[1], bag[0]];
        }
        for (let i = 0; i < bag.length && out.length < desired; i++) {
            out.push(bag[i]);
        }
    }
    return out;
}

// Phân bổ bất ngờ xen kẽ Vật Cản Hoạt Ảnh & Cô Phù Thủy Kẹo Tím trên đường tới Lâu Đài
function assignJourneyEncounters(tasks, baseNumbers, selectedModes) {
    const n = tasks.length;
    if (!state.adventureEncountersEnabled || n === 0) {
        return tasks.map(t => ({
            ...t,
            encounterType: 'normal',
            hazardKey: null,
            witchSpellKey: null
        }));
    }

    const types = new Array(n).fill('normal');

    if (n === 1) {
        types[0] = Math.random() < 0.5 ? 'witch' : 'hazard';
    } else if (n === 2) {
        types[0] = 'normal';
        types[1] = Math.random() < 0.65 ? 'witch' : 'hazard';
    } else {
        // Chặng 1 luôn êm ái làm quen; Chặng 2 chắc chắn có bất ngờ; các chặng sau xen kẽ bất ngờ không lặp 2 Phù Thủy liền nhau
        types[0] = 'normal';
        types[1] = Math.random() < 0.5 ? 'witch' : 'hazard';

        for (let i = 2; i < n; i++) {
            const prev = types[i - 1];
            const roll = Math.random();
            if (prev === 'witch') {
                types[i] = roll < 0.52 ? 'normal' : 'hazard';
            } else if (prev === 'hazard') {
                types[i] = roll < 0.44 ? 'witch' : 'normal';
            } else {
                types[i] = roll < 0.42 ? 'witch' : (roll < 0.84 ? 'hazard' : 'normal');
            }
        }

        // Đảm bảo hành trình từ 3 chặng trở lên luôn có ít nhất 1 Phù Thủy & 1 Vật Cản đặc biệt
        if (!types.includes('witch')) {
            const candidateIdx = types.findIndex((tp, idx) => idx >= 1 && tp !== 'witch' && types[idx - 1] !== 'witch' && types[idx + 1] !== 'witch');
            types[candidateIdx >= 1 ? candidateIdx : n - 1] = 'witch';
        }
        if (!types.includes('hazard')) {
            const candidateIdx = types.findIndex((tp, idx) => idx >= 1 && tp === 'normal');
            if (candidateIdx >= 1) {
                types[candidateIdx] = 'hazard';
            } else {
                const altIdx = types.findIndex((tp, idx) => idx >= 1 && tp !== 'witch');
                if (altIdx >= 1) types[altIdx] = 'hazard';
            }
        }
    }

    let hazardBag = shuffleArrayCopy(SPECIAL_HAZARD_ORDER);
    let spellBag = shuffleArrayCopy(WITCH_SPELL_ORDER);
    const isVnQueue = tasks.some(t => t && (t.subject === 'vn' || (typeof t.modeKey === 'string' && t.modeKey.startsWith('vn_'))));
    const poolModes = normalizeSubjectModes(selectedModes, isVnQueue ? 'vn' : 'math');
    const safeNums = Array.isArray(baseNumbers) && baseNumbers.length ? baseNumbers : [1, 2, 3, 4, 5];

    return tasks.map((task, idx) => {
        const eType = types[idx];
        if (eType === 'hazard') {
            if (!hazardBag.length) hazardBag = shuffleArrayCopy(SPECIAL_HAZARD_ORDER);
            const hKey = hazardBag.shift();
            return {
                ...task,
                encounterType: 'hazard',
                hazardKey: hKey,
                witchSpellKey: null
            };
        }

        if (eType === 'witch') {
            if (!spellBag.length) spellBag = shuffleArrayCopy(WITCH_SPELL_ORDER);
            const sKey = spellBag.shift();

            const otherNums = safeNums.filter(v => v !== task.num);
            const phase1Num = otherNums.length
                ? otherNums[Math.floor(Math.random() * otherNums.length)]
                : task.num;

            const otherModes = poolModes.filter(m => m !== task.modeKey);
            const phase1Mode = otherModes.length
                ? otherModes[Math.floor(Math.random() * otherModes.length)]
                : task.modeKey;

            return {
                ...task,
                encounterType: 'witch',
                hazardKey: null,
                witchSpellKey: sKey,
                witchMaxShields: 2,
                witchShieldsLeft: 2,
                witchPhase1Num: phase1Num,
                witchPhase1ModeKey: phase1Mode,
                witchPhase1ThemeIdx: pickRandomFreshThemeIdx(),
                witchPhase1Seed: (task.variantSeed || 0) + 31 + idx
            };
        }

        return {
            ...task,
            encounterType: 'normal',
            hazardKey: null,
            witchSpellKey: null
        };
    });
}

function buildInitialQueue(levelKey, orderMode, selectedModes = state.selectedExerciseModes, questionCount = null) {
    // Nếu đang chơi theo Lộ trình (Toán Math K hoặc Tiếng Việt) -> dựng bộ câu hỏi chuẩn Chặng
    if (state.activeRoadmapStageId && typeof getRoadmapStageById === 'function' && typeof buildRoadmapStageTasks === 'function') {
        const stageCfg = getRoadmapStageById(state.activeRoadmapStageId);
        if (stageCfg) {
            return buildRoadmapStageTasks(stageCfg, questionCount || stageCfg.defaultQuestionCount, orderMode);
        }
    }

    // Nếu đang chơi Tiếng Việt ở Tab Chọn Tự Do -> không ép dải số 1–10 của Toán!
    if (state.activeSubject === 'vn' && typeof VnRoadmap !== 'undefined') {
        const vnCount = questionCount != null
            ? clampQuestionCount(questionCount)
            : clampQuestionCount(state.customQuestionCount || 8);
        return VnRoadmap.buildFreePickTasks({
            selectedModes: normalizeSubjectModes(selectedModes, 'vn'),
            scopeKey: state.vnFreeScope || 'vowels_tones',
            customSymbols: state.vnCustomSymbols || [],
            questionCount: vnCount,
            orderMode
        });
    }

    const cfg = getActiveLevelConfig(levelKey, state.customRangeStart, state.customRangeEnd, state.customNumbers);
    const targetCount = questionCount != null
        ? clampQuestionCount(questionCount)
        : getEffectiveQuestionCount(
            levelKey,
            state.customRangeStart,
            state.customRangeEnd,
            state.questionCountMode,
            state.customQuestionCount,
            state.customNumbers
        );
    const nums = buildNumberSequenceForQueue(cfg.numbers, targetCount, orderMode);
    const modeBag = buildExerciseModeBag(nums.length, selectedModes);
    const baseSeed = Math.floor(Math.random() * 100);

    const rawTasks = nums.map((num, idx) => ({
        num,
        isRetry: false,
        obsIdx: (((num - 1) + idx) % OBSTACLE_DESIGNS.length + OBSTACLE_DESIGNS.length) % OBSTACLE_DESIGNS.length,
        themeIdx: pickRandomFreshThemeIdx(),
        modeKey: modeBag[idx],
        variantSeed: baseSeed + idx
    }));

    return assignJourneyEncounters(rawTasks, cfg.numbers, selectedModes);
}

function confirmAndStartJourney() {
    const subj = getPendingSubject();
    const isVn = subj === 'vn';
    state.activeSubject = subj;
    state.vnSilentReadMode = Boolean(state.pendingVnSilentReadMode);
    state.vnTracingEnabled = Boolean(state.pendingVnTracingEnabled);
    state.vnFreeScope = state.pendingVnFreeScope || 'vowels_tones';
    state.vnCustomSymbols = Array.isArray(state.pendingVnCustomSymbols) && state.pendingVnCustomSymbols.length
        ? [...state.pendingVnCustomSymbols]
        : ['a', 'b', 'c', 'd', 'đ'];
    state.adventureTracingEnabled = Boolean(state.pendingAdventureTracingEnabled);
    if (typeof MathKProgress !== 'undefined') {
        MathKProgress.setPref('activeSubject', subj);
        MathKProgress.setPref('adventureTracingEnabled', state.adventureTracingEnabled);
        MathKProgress.setPref('vnSilentReadMode', state.vnSilentReadMode);
        MathKProgress.setPref('vnTracingEnabled', state.vnTracingEnabled);
        MathKProgress.setPref('vnFreeScope', state.vnFreeScope);
    }

    if (state.setupTab !== 'free' && typeof getRoadmapStageById === 'function') {
        const fallbackId = isVn ? 'vn_u1_s1' : 'u1_s1';
        let stageCfg = getRoadmapStageById(state.pendingRoadmapStageId);
        if (!stageCfg || ((stageCfg.subject || 'math') !== subj)) {
            stageCfg = getRoadmapStageById(fallbackId);
        }
        state.activeRoadmapStageId = stageCfg ? stageCfg.id : null;
        state.isAssessmentRun = Boolean(stageCfg && stageCfg.isAssessment);
        state.assessmentStageId = state.isAssessmentRun ? stageCfg.id : null;
        state.isAdditionalPracticeRun = false;
        state.assessmentWeakSet = [];
        if (stageCfg) {
            state.selectedExerciseModes = normalizeSubjectModes(stageCfg.modes, subj);
            if (!isVn) {
                state.levelKey = stageCfg.defaultLevelKey || 'custom';
                state.customNumbers = normalizeCustomNumbers(stageCfg.defaultNumbers);
                state.customRangeStart = state.customNumbers[0];
                state.customRangeEnd = state.customNumbers[state.customNumbers.length - 1];
            }
            state.questionCountMode = 'custom';
            state.customQuestionCount = stageCfg.isAssessment
                ? (stageCfg.defaultQuestionCount || 10)
                : clampQuestionCount(state.pendingCustomQuestionCount || stageCfg.defaultQuestionCount);
        }
    } else {
        state.activeRoadmapStageId = null;
        state.isAssessmentRun = false;
        state.assessmentStageId = null;
        state.isAdditionalPracticeRun = false;
        state.assessmentWeakSet = [];
        state.selectedExerciseModes = normalizeSubjectModes(state.pendingSelectedExerciseModes, subj);
        if (!isVn) {
            state.levelKey = state.pendingLevelKey;
            const normalizedNums = normalizeCustomNumbers(
                state.pendingCustomNumbers,
                state.pendingCustomRangeStart,
                state.pendingCustomRangeEnd
            );
            state.customNumbers = normalizedNums;
            state.pendingCustomNumbers = [...normalizedNums];
            state.customRangeStart = normalizedNums[0];
            state.customRangeEnd = normalizedNums[normalizedNums.length - 1];
            state.questionCountMode = state.pendingQuestionCountMode;
            state.customQuestionCount = clampQuestionCount(state.pendingCustomQuestionCount);
        } else {
            state.questionCountMode = 'custom';
            state.customQuestionCount = clampQuestionCount(state.pendingCustomQuestionCount || 8);
        }
    }

    state.singleAnswerMode = Boolean(state.pendingSingleAnswerMode);
    state.setupFocusBannerMsg = '';
    state.returnToVictoryOnClose = false;
    state.returnToCharacterOnClose = false;
    state.difficultyKey = state.pendingDifficultyKey;
    state.orderMode = state.pendingOrderMode;
    state.adventureEncountersEnabled = Boolean(state.pendingAdventureEncountersEnabled);
    startNewJourney();
}

function startNewJourney(options = {}) {
    clearAllGameTimers();
    if (confettiAnimId) {
        cancelAnimationFrame(confettiAnimId);
        confettiAnimId = null;
    }
    if (typeof VnSpeech !== 'undefined') VnSpeech.stop();
    stopVietnameseSpeech();

    SoundFX.init();
    SoundFX.playPetSound(0.05, 1.08);

    const charCfg = getActiveCharacterConfig();
    state.hasStartedOnce = true;
    state.returnToVictoryOnClose = false;
    state.returnToCharacterOnClose = false;
    state.setupFocusBannerMsg = '';
    resetSessionAttempts();
    if (!options || !options.customQueue) {
        state.assessmentWeakSet = [];
    }

    const customQueue = (options && Array.isArray(options.customQueue) && options.customQueue.length)
        ? options.customQueue
        : null;
    const builtQueue = customQueue || buildInitialQueue(state.levelKey, state.orderMode, state.selectedExerciseModes, getEffectiveQuestionCount());
    state.queue = builtQueue;
    state.totalGoals = builtQueue.length;
    state.validCompleted = 0;
    state.wrongCount = 0;
    state.stageHasMistake = false;
    state.isInvalidated = false;
    state.roundHasMistake = false;
    state.perfectRoundAttempt = 1;
    state.stars = 0;
    state.hazardsCleared = 0;
    state.witchesDefeated = 0;
    state.activeKeypadOrder = null;
    state.isTransitioning = false;
    state.rewardTurnIndex = 0;
    state.lastDrinkKey = null;
    traceState.active = false;
    closeVehiclePickerModal();
    closeDrinkPickerModal();
    clearVehicleTransientEffects();
    clearDrinkTransientEffects();
    clearEncounterTransientEffects();
    setSceneryEncounterMood('normal');
    resetCastleReunionState();
    applyHeroVehicleVisual('walk', false);
    resetPrincessFallState(true);
    setPrincessRunningVisuals(false);

    const confettiCanvas = document.getElementById('confettiCanvas');
    if (confettiCanvas) {
        const cCtx = confettiCanvas.getContext('2d');
        if (cCtx) cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confettiCanvas.classList.add('hidden');
    }
    const charModal = document.getElementById('characterModal');
    if (charModal) charModal.classList.add('hidden');
    document.getElementById('startModal').classList.add('hidden');
    document.getElementById('victoryModal').classList.add('hidden');

    const leftDoor = document.getElementById('castleLeftDoor');
    const rightDoor = document.getElementById('castleRightDoor');
    if (leftDoor) leftDoor.setAttribute('opacity', '0.75');
    if (rightDoor) rightDoor.setAttribute('opacity', '0.75');

    renderNumberCards(state.queue[0]);
    renderProgressTrack(false);
    showKittenBubble(charCfg.petCallStart, 1400);
    loadCurrentObstacle(true);
}

function handleViewportResize() {
    if (traceState.active) {
        resizeTracingCanvas();
    }
    const confettiCanvas = document.getElementById('confettiCanvas');
    if (confettiCanvas && !confettiCanvas.classList.contains('hidden')) {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
}

window.addEventListener('resize', handleViewportResize);
window.addEventListener('orientationchange', () => {
    requestAnimationFrame(handleViewportResize);
    setTimeout(handleViewportResize, 160);
});

function initGameApp() {
    state.characterKey = 'princess_cat';
    const savedSubject = typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('activeSubject', 'math') : 'math';
    const isInitVn = savedSubject === 'vn' && typeof VnRoadmap !== 'undefined';
    state.activeSubject = isInitVn ? 'vn' : 'math';
    state.pendingSubject = state.activeSubject;
    state.vnSilentReadMode = Boolean(typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('vnSilentReadMode', false) : false);
    state.pendingVnSilentReadMode = state.vnSilentReadMode;
    state.vnTracingEnabled = Boolean(typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('vnTracingEnabled', true) : true);
    state.pendingVnTracingEnabled = state.vnTracingEnabled;
    state.vnFreeScope = typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('vnFreeScope', 'vowels_tones') : 'vowels_tones';
    state.pendingVnFreeScope = state.vnFreeScope;
    state.vnCustomSymbols = ['a', 'b', 'c', 'd', 'đ'];
    state.pendingVnCustomSymbols = [...state.vnCustomSymbols];
    state.vnPendingTab = typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('vnLastTab', 'roadmap') : 'roadmap';
    state.vnActiveRoadmapUnit = typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('vnLastSelectedUnit', 1) : 1;
    state.vnPendingRoadmapStageId = typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('vnLastSelectedStageId', 'vn_u1_s1') : 'vn_u1_s1';
    state.mathPendingTab = typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('lastTab', 'roadmap') : 'roadmap';
    state.mathActiveRoadmapUnit = typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('lastSelectedUnit', 1) : 1;
    state.mathPendingRoadmapStageId = typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('lastSelectedStageId', 'u1_s1') : 'u1_s1';

    const savedTab = isInitVn ? state.vnPendingTab : state.mathPendingTab;
    const savedTracing = typeof MathKProgress !== 'undefined' ? MathKProgress.getPref('adventureTracingEnabled', true) : true;
    const savedStageId = isInitVn ? state.vnPendingRoadmapStageId : state.mathPendingRoadmapStageId;
    const fallbackStageId = isInitVn ? 'vn_u1_s1' : 'u1_s1';
    const initialStage = (typeof getRoadmapStageById === 'function' && getRoadmapStageById(savedStageId))
        ? getRoadmapStageById(savedStageId)
        : (typeof getRoadmapStageById === 'function' ? getRoadmapStageById(fallbackStageId) : null);

    state.setupTab = savedTab === 'free' ? 'free' : 'roadmap';
    state.activeRoadmapUnit = initialStage ? (initialStage.unit || 1) : 1;
    state.pendingRoadmapStageId = initialStage ? initialStage.id : fallbackStageId;
    state.activeRoadmapStageId = state.setupTab === 'roadmap' && initialStage ? initialStage.id : null;
    state.adventureTracingEnabled = Boolean(savedTracing);
    state.pendingAdventureTracingEnabled = Boolean(savedTracing);
    state.isAssessmentRun = false;
    state.assessmentStageId = null;
    state.isAdditionalPracticeRun = false;
    state.assessmentWeakSet = [];

    state.selectedExerciseModes = initialStage
        ? normalizeSubjectModes(initialStage.modes, state.activeSubject)
        : (isInitVn ? getModeKeysForSubject('vn') : [...LEGACY_STAGE1_KEYS]);
    state.pendingSelectedExerciseModes = [...state.selectedExerciseModes];
    state.singleAnswerMode = false;
    state.pendingSingleAnswerMode = false;
    pendingExerciseAllPreset = false;
    state.levelKey = (!isInitVn && initialStage) ? (initialStage.defaultLevelKey || '1-5') : '1-5';
    state.pendingLevelKey = state.levelKey;
    const initNums = (!isInitVn && initialStage) ? normalizeCustomNumbers(initialStage.defaultNumbers) : [1, 2, 3, 4, 5];
    state.customNumbers = [...initNums];
    state.pendingCustomNumbers = [...initNums];
    state.customRangeStart = initNums[0];
    state.customRangeEnd = initNums[initNums.length - 1];
    state.pendingCustomRangeStart = initNums[0];
    state.pendingCustomRangeEnd = initNums[initNums.length - 1];
    state.setupFocusBannerMsg = '';
    state.returnToVictoryOnClose = false;
    state.returnToCharacterOnClose = false;
    resetSessionAttempts();
    state.questionCountMode = initialStage ? 'custom' : 'auto';
    state.pendingQuestionCountMode = state.questionCountMode;
    state.customQuestionCount = initialStage ? (initialStage.defaultQuestionCount || 6) : 5;
    state.pendingCustomQuestionCount = state.customQuestionCount;
    state.difficultyKey = 'easy';
    state.pendingDifficultyKey = 'easy';
    state.orderMode = 'random';
    state.pendingOrderMode = 'random';
    state.adventureEncountersEnabled = true;
    state.pendingAdventureEncountersEnabled = true;
    state.voiceEnabled = true;
    state.autoReadQuestionEnabled = true;
    state.hazardsCleared = 0;
    state.witchesDefeated = 0;
    state.currentEncounterMood = '';
    state.activeKeypadOrder = null;
    state.wrongCount = 0;
    state.stageHasMistake = false;
    state.isInvalidated = false;
    state.roundHasMistake = false;
    state.perfectRoundAttempt = 1;
    state.vehicleKey = 'walk';
    state.isVehiclePickerOpen = false;
    state.pendingPostVehicleAction = null;
    state.rewardTurnIndex = 0;
    state.isDrinkPickerOpen = false;
    state.isHeroDrinking = false;
    state.lastDrinkKey = null;
    state.pendingPostDrinkAction = null;
    state.queue = buildInitialQueue(state.levelKey, state.orderMode, state.selectedExerciseModes, getEffectiveQuestionCount());
    state.totalGoals = state.queue.length;

    initScenerySVG();
    renderCharacterModalPreviews();
    applyCharacterPair(state.characterKey, { playEffect: false });
    resetCastleReunionState();
    applyHeroVehicleVisual('walk', false);
    syncStartModalSelectionUI();
    renderNumberCards(state.queue[0]);
    renderProgressTrack(false);
    initTracingPointerEvents();
    initStartModalDismissHandlers();
    loadCurrentObstacle(false);
    openCharacterModal(false);
    requestAnimationFrame(animateMainLoop);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGameApp);
} else {
    initGameApp();
}
