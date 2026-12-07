/* =========================================================================
 * 1. ÂM THANH WEB AUDIO API (XYLOPHONE, TIẾNG MÈO MEO~, BƯỚC CHÂN & KHEN NGỢI)
 * ========================================================================= */
const SoundFX = {
    ctx: null,
    muted: false,

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    },

    playTone(freq, type = 'sine', duration = 0.18, startTimeOffset = 0, gainVal = 0.17) {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + startTimeOffset;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.016);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + duration + 0.02);
    },

    // Nốt nhạc xylophone trong trẻo tăng dần khi bé chạm đếm từng hình
    playCountChime(stepIndex) {
        const scale = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50, 1174.66, 1318.51];
        const freq = scale[(stepIndex - 1) % scale.length] || 659.25;
        this.playTone(freq, 'sine', 0.22, 0, 0.22);
        this.playTone(freq * 3, 'sine', 0.08, 0, 0.07);
    },

    // Tiếng kêu "Meo~" dễ thương của mèo con bằng tổng hợp tần số lướt mượt
    playCatMeow(offset = 0, pitchScale = 1) {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + offset;
        const osc = this.ctx.createOscillator();
        const subOsc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        subOsc.type = 'sine';

        osc.frequency.setValueAtTime(660 * pitchScale, now);
        osc.frequency.exponentialRampToValueAtTime(1060 * pitchScale, now + 0.09);
        osc.frequency.exponentialRampToValueAtTime(560 * pitchScale, now + 0.34);

        subOsc.frequency.setValueAtTime(1320 * pitchScale, now);
        subOsc.frequency.exponentialRampToValueAtTime(2120 * pitchScale, now + 0.09);
        subOsc.frequency.exponentialRampToValueAtTime(1120 * pitchScale, now + 0.34);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

        osc.connect(gain);
        subOsc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        subOsc.start(now);
        osc.stop(now + 0.38);
        subOsc.stop(now + 0.38);
    },

    // Tiếng "Meo meo!" mừng rỡ khi về tới Lâu Đài
    playCatDoubleMeow() {
        this.playCatMeow(0, 1.04);
        this.playCatMeow(0.32, 1.16);
    },

    // Tiếng sủa "Gâu!" vui vẻ, dễ thương của chú chó con (tổng hợp ấm áp cho bé mầm non)
    playDogBark(offset = 0, pitchScale = 1) {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + offset;
        const osc = this.ctx.createOscillator();
        const overtone = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        overtone.type = 'triangle';
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1150 * pitchScale, now);
        filter.frequency.exponentialRampToValueAtTime(520 * pitchScale, now + 0.14);

        osc.frequency.setValueAtTime(320 * pitchScale, now);
        osc.frequency.exponentialRampToValueAtTime(540 * pitchScale, now + 0.035);
        osc.frequency.exponentialRampToValueAtTime(215 * pitchScale, now + 0.14);

        overtone.frequency.setValueAtTime(640 * pitchScale, now);
        overtone.frequency.exponentialRampToValueAtTime(980 * pitchScale, now + 0.035);
        overtone.frequency.exponentialRampToValueAtTime(410 * pitchScale, now + 0.14);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.022);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

        osc.connect(filter);
        overtone.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + 0.18);
        overtone.stop(now + 0.18);
    },

    // Tiếng "Gâu gâu!" mừng rỡ khi về tới Lâu Đài hoặc khi chọn Hoàng Tử & Chó Con
    playDogDoubleBark(offset = 0) {
        this.playDogBark(offset, 1.0);
        this.playDogBark(offset + 0.19, 1.14);
    },

    // Tự động phát tiếng kêu thú cưng theo cặp nhân vật đang chọn (Meo~ hoặc Gâu!)
    playPetSound(offset = 0, pitchScale = 1, charKey = null) {
        const activeKey = charKey || (typeof state !== 'undefined' ? state.characterKey : 'princess_cat');
        if (activeKey === 'prince_dog') {
            this.playDogBark(offset, pitchScale);
        } else {
            this.playCatMeow(offset, pitchScale);
        }
    },

    playPetDoubleSound(charKey = null) {
        const activeKey = charKey || (typeof state !== 'undefined' ? state.characterKey : 'princess_cat');
        if (activeKey === 'prince_dog') {
            this.playDogDoubleBark(0);
        } else {
            this.playCatDoubleMeow();
        }
    },

    // Tiếng bước chân chạy bộ lon ton của Công Chúa & Mèo Con
    playPrincessFootsteps() {
        const stepNotes = [392.00, 493.88, 587.33, 659.25, 783.99];
        stepNotes.forEach((f, idx) => {
            this.playTone(f, 'triangle', 0.09, idx * 0.11, 0.12);
            this.playTone(f * 2, 'sine', 0.08, idx * 0.11 + 0.03, 0.06);
        });
    },

    // Chuông nhạc chọn xe vui nhộn
    playVehiclePickChime() {
        const notes = [587.33, 783.99, 987.77, 1174.66];
        notes.forEach((f, i) => {
            this.playTone(f, 'sine', 0.2, i * 0.055, 0.17);
            this.playTone(f * 1.5, 'triangle', 0.12, i * 0.055, 0.06);
        });
    },

    // Chuông mở bảng chọn đồ uống long lanh ngọt ngào
    playDrinkPickChime() {
        const notes = [659.25, 783.99, 987.77, 1318.51];
        notes.forEach((f, i) => {
            this.playTone(f, 'sine', 0.2, i * 0.055, 0.16);
            this.playTone(f * 2, 'sine', 0.1, i * 0.055, 0.05);
        });
    },

    // Âm thanh uống nước "ực - ực - ực" vui nhộn kiểu hoạt hình kèm chuông tươi mát
    playDrinkSip() {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const sips = [
            { t: 0.08, f1: 310, f2: 590 },
            { t: 0.36, f1: 350, f2: 650 },
            { t: 0.64, f1: 400, f2: 740 }
        ];

        sips.forEach(s => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(s.f1, now + s.t);
            osc.frequency.exponentialRampToValueAtTime(s.f2, now + s.t + 0.14);
            osc.frequency.exponentialRampToValueAtTime(s.f1 * 1.15, now + s.t + 0.19);

            gain.gain.setValueAtTime(0.001, now + s.t);
            gain.gain.linearRampToValueAtTime(0.17, now + s.t + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + s.t + 0.2);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + s.t);
            osc.stop(now + s.t + 0.22);
        });

        // Hợp âm lấp lánh "Aaa~ ngon quá!" sau 3 ngụm
        [783.99, 987.77, 1174.66, 1567.98].forEach((f, idx) => {
            this.playTone(f, 'triangle', 0.24, 0.96 + idx * 0.055, 0.14);
        });
    },

    // Âm thanh đặc trưng cho từng loại phương tiện khi xuất phát / lăn bánh
    playVehicleStart(vehicleKey = 'walk') {
        if (this.muted) return;
        if (vehicleKey === 'walk') {
            this.playPrincessFootsteps();
            return;
        }
        this.init();
        if (!this.ctx) return;

        if (vehicleKey === 'bicycle') {
            // Chuông xe đạp "Kính coong! Kính coong!" trong trẻo
            this.playTone(1318.51, 'sine', 0.28, 0, 0.18);
            this.playTone(2637.02, 'sine', 0.18, 0, 0.07);
            this.playTone(1567.98, 'sine', 0.34, 0.15, 0.2);
            this.playTone(3135.96, 'sine', 0.22, 0.15, 0.07);
            return;
        }

        if (vehicleKey === 'scooter') {
            // Tiếng trượt scooter "Vù vù!" tươi vui
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(340, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.28);
            osc.frequency.exponentialRampToValueAtTime(660, now + 0.45);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.16, now + 0.04);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.48);
            this.playTone(987.77, 'sine', 0.16, 0.22, 0.12);
            this.playTone(1174.66, 'sine', 0.2, 0.32, 0.14);
            return;
        }

        if (vehicleKey === 'carriage') {
            // Tiếng vó ngựa "Lộc cộc lộc cộc" kèm chuông hoàng gia
            const clops = [
                { f: 310, t: 0.00 },
                { f: 420, t: 0.10 },
                { f: 300, t: 0.25 },
                { f: 430, t: 0.35 },
                { f: 320, t: 0.50 },
                { f: 440, t: 0.60 }
            ];
            clops.forEach(c => this.playTone(c.f, 'triangle', 0.065, c.t, 0.16));
            [783.99, 987.77, 1174.66].forEach((f, i) => {
                this.playTone(f, 'sine', 0.2, 0.08 + i * 0.1, 0.09);
            });
            return;
        }

        if (vehicleKey === 'airplane') {
            // Tiếng cánh quạt cất cánh êm ái & giai điệu bầu trời
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(160, now);
            osc.frequency.exponentialRampToValueAtTime(340, now + 0.42);
            osc.frequency.exponentialRampToValueAtTime(280, now + 0.68);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.055, now + 0.12);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.72);
            [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
                this.playTone(f, 'sine', 0.18, 0.05 + i * 0.09, 0.12);
            });
            return;
        }

        if (vehicleKey === 'train') {
            // Tiếng còi tàu hỏa "Tuu~ Tuu~" cổ tích đáng yêu
            this.playTone(523.25, 'triangle', 0.24, 0.00, 0.15);
            this.playTone(659.25, 'sine', 0.24, 0.00, 0.13);
            this.playTone(523.25, 'triangle', 0.34, 0.28, 0.16);
            this.playTone(659.25, 'sine', 0.34, 0.28, 0.14);
            this.playTone(783.99, 'sine', 0.32, 0.28, 0.09);
            return;
        }

        this.playPrincessFootsteps();
    },

    // Âm thanh vui nhộn khi trả lời sai -> rớt khỏi xe và xe biến mất "bùm/vù!" nhẹ nhàng
    playVehicleFallOff(vehicleKey = 'bicycle', isHeavy = false) {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;

        // 1. Tiếng xe "phụt/vù!" biến mất kiểu phép thuật hoạt hình
        const poofOsc = this.ctx.createOscillator();
        const poofGain = this.ctx.createGain();
        poofOsc.type = 'sine';
        poofOsc.frequency.setValueAtTime(860, now);
        poofOsc.frequency.exponentialRampToValueAtTime(240, now + 0.22);
        poofGain.gain.setValueAtTime(0.001, now);
        poofGain.gain.linearRampToValueAtTime(0.14, now + 0.02);
        poofGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        poofOsc.connect(poofGain);
        poofGain.connect(this.ctx.destination);
        poofOsc.start(now);
        poofOsc.stop(now + 0.26);

        // 2. Tiếng lấp lánh phép thuật tan biến + tiếng đáp xuống êm kiểu hoạt hình
        [698.46, 587.33, 466.16].forEach((f, idx) => {
            this.playTone(f, 'triangle', 0.1, 0.04 + idx * 0.06, 0.09);
        });
        this.playPrincessTrip(isHeavy);
    },

    playTraceSparkle(progressRatio) {
        const baseFreq = 580 + Math.min(1, Math.max(0, progressRatio)) * 520;
        this.playTone(baseFreq, 'sine', 0.11, 0, 0.09);
    },

    playStrokeComplete() {
        this.playTone(783.99, 'triangle', 0.16, 0, 0.18);
        this.playTone(1174.66, 'sine', 0.24, 0.08, 0.2);
    },

    playCorrectFanfare() {
        const fanfare = [523.25, 659.25, 783.99, 1046.50, 1318.51];
        fanfare.forEach((f, i) => {
            this.playTone(f, 'triangle', 0.24, i * 0.06, 0.21);
        });
    },

    playCuteOops() {
        this.playTone(392.00, 'sine', 0.15, 0, 0.15);
        this.playTone(329.63, 'sine', 0.22, 0.12, 0.15);
    },

    // Âm thanh công chúa vấp té vui nhộn, nhẹ nhàng kiểu hoạt hình mầm non (trượt nhẹ + nảy êm)
    playPrincessTrip(isHeavy = false) {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;

        // 1. Tiếng trượt chân "uí~" vui tai (pitch lướt lên nhẹ rồi trượt xuống mềm)
        const slideOsc = this.ctx.createOscillator();
        const slideGain = this.ctx.createGain();
        slideOsc.type = 'triangle';
        slideOsc.frequency.setValueAtTime(560, now);
        slideOsc.frequency.exponentialRampToValueAtTime(710, now + 0.055);
        slideOsc.frequency.exponentialRampToValueAtTime(isHeavy ? 195 : 235, now + 0.25);

        slideGain.gain.setValueAtTime(0.001, now);
        slideGain.gain.linearRampToValueAtTime(0.15, now + 0.025);
        slideGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.27);

        slideOsc.connect(slideGain);
        slideGain.connect(this.ctx.destination);
        slideOsc.start(now);
        slideOsc.stop(now + 0.29);

        // 2. Tiếng đáp xuống êm kiểu hoạt hình "bụp!" nhẹ nhàng
        const thumpOsc = this.ctx.createOscillator();
        const thumpGain = this.ctx.createGain();
        thumpOsc.type = 'sine';
        thumpOsc.frequency.setValueAtTime(isHeavy ? 170 : 190, now + 0.21);
        thumpOsc.frequency.exponentialRampToValueAtTime(isHeavy ? 78 : 96, now + 0.35);

        thumpGain.gain.setValueAtTime(0.001, now + 0.21);
        thumpGain.gain.linearRampToValueAtTime(isHeavy ? 0.19 : 0.15, now + 0.225);
        thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

        thumpOsc.connect(thumpGain);
        thumpGain.connect(this.ctx.destination);
        thumpOsc.start(now + 0.21);
        thumpOsc.stop(now + 0.38);

        // 3. Tiếng nảy "boing" nhỏ đáng yêu cho bé bật cười thay vì giật mình
        const boingOsc = this.ctx.createOscillator();
        const boingGain = this.ctx.createGain();
        boingOsc.type = 'sine';
        boingOsc.frequency.setValueAtTime(240, now + 0.27);
        boingOsc.frequency.exponentialRampToValueAtTime(345, now + 0.34);
        boingOsc.frequency.exponentialRampToValueAtTime(265, now + 0.42);

        boingGain.gain.setValueAtTime(0.001, now + 0.27);
        boingGain.gain.linearRampToValueAtTime(0.11, now + 0.29);
        boingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.43);

        boingOsc.connect(boingGain);
        boingGain.connect(this.ctx.destination);
        boingOsc.start(now + 0.27);
        boingOsc.stop(now + 0.45);

        // 4. Khi sai vượt giới hạn: thêm tiếng sao xoay chóng mặt leng keng vui nhộn
        if (isHeavy) {
            const dizzyNotes = [783.99, 698.46, 880.00, 659.25];
            dizzyNotes.forEach((f, idx) => {
                this.playTone(f, 'sine', 0.11, 0.36 + idx * 0.075, 0.085);
            });
        }
    },

    // Âm báo nhẹ nhàng khi câu bị quá 3 lần sai và chuyển xuống làm lại ở cuối
    playRetryNotice() {
        this.playTone(440.00, 'triangle', 0.15, 0, 0.16);
        this.playTone(392.00, 'triangle', 0.15, 0.13, 0.16);
        this.playTone(349.23, 'sine', 0.26, 0.26, 0.16);
    },

    playCastleVictory() {
        const melody = [
            { f: 523.25, t: 0.00, d: 0.18 },
            { f: 659.25, t: 0.15, d: 0.18 },
            { f: 783.99, t: 0.30, d: 0.18 },
            { f: 1046.50, t: 0.46, d: 0.38 },
            { f: 783.99, t: 0.80, d: 0.18 },
            { f: 1046.50, t: 0.98, d: 0.65 }
        ];
        melody.forEach(n => this.playTone(n.f, 'triangle', n.d, n.t, 0.24));
    },

    // Âm thanh leng keng ấm áp, ngọt ngào khi Hoàng Tử ôm Công Chúa
    playRoyalHugChime() {
        const notes = [
            { f: 523.25, t: 0.00, d: 0.26, v: 0.14 },
            { f: 659.25, t: 0.07, d: 0.28, v: 0.15 },
            { f: 783.99, t: 0.14, d: 0.32, v: 0.16 },
            { f: 1046.50, t: 0.22, d: 0.48, v: 0.18 },
            { f: 1318.51, t: 0.32, d: 0.56, v: 0.14 }
        ];
        notes.forEach(n => this.playTone(n.f, 'sine', n.d, n.t, n.v));
    },

    // Âm thanh xuất hiện vật cản đặc biệt vui mắt, hơi bất ngờ kiểu cổ tích
    playHazardAppear(hazardKey = 'broken_bridge') {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;

        if (hazardKey === 'broken_bridge') {
            // Tiếng nước róc rách & giọt nước bắn
            [440, 587.33, 523.25, 698.46].forEach((f, i) => {
                this.playTone(f, 'sine', 0.14, i * 0.075, 0.15);
            });
            return;
        }
        if (hazardKey === 'whirlwind') {
            // Tiếng gió xoáy cổ tích lướt nhẹ
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(320, now);
            osc.frequency.exponentialRampToValueAtTime(760, now + 0.18);
            osc.frequency.exponentialRampToValueAtTime(420, now + 0.36);
            osc.frequency.exponentialRampToValueAtTime(640, now + 0.5);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.14, now + 0.08);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.54);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.56);
            return;
        }
        if (hazardKey === 'giant_boulder') {
            // Tiếng đá đáp "bịch!" êm ái + ngáy vui tai
            this.playTone(170, 'triangle', 0.2, 0.0, 0.18);
            this.playTone(135, 'sine', 0.24, 0.12, 0.16);
            this.playTone(260, 'sine', 0.18, 0.3, 0.1);
            return;
        }
        if (hazardKey === 'ice_wall') {
            // Tiếng tinh thể băng leng keng trong trẻo
            [1174.66, 1396.91, 1567.98, 2093.0].forEach((f, i) => {
                this.playTone(f, 'sine', 0.2, i * 0.06, 0.12);
            });
            return;
        }
        // candy_web & fallback: tiếng nảy "boing" kẹo bông
        [493.88, 659.25, 587.33, 783.99].forEach((f, i) => {
            this.playTone(f, 'triangle', 0.15, i * 0.065, 0.14);
        });
    },

    // Âm thanh khi vật cản rung nhẹ phản ứng lúc bé chọn chưa đúng
    playHazardPushback(hazardKey = 'broken_bridge') {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;

        if (hazardKey === 'ice_wall') {
            this.playTone(1046.5, 'sine', 0.14, 0, 0.1);
            this.playTone(880.0, 'sine', 0.16, 0.09, 0.1);
        } else if (hazardKey === 'giant_boulder') {
            this.playTone(165, 'triangle', 0.18, 0, 0.15);
            this.playTone(140, 'sine', 0.2, 0.12, 0.14);
        } else {
            this.playTone(440, 'triangle', 0.12, 0, 0.12);
            this.playTone(349.23, 'sine', 0.18, 0.09, 0.12);
        }
    },

    // Âm thanh hóa giải vật cản đặc biệt lấp lánh
    playHazardClear() {
        const notes = [523.25, 659.25, 783.99, 987.77, 1318.51];
        notes.forEach((f, i) => {
            this.playTone(f, 'sine', 0.26, i * 0.055, 0.17);
            this.playTone(f * 1.5, 'triangle', 0.14, i * 0.055 + 0.02, 0.06);
        });
    },

    // Âm thanh Phù Thủy Cổ Tích tinh nghịch bay xuống (kì diệu, vui nhộn, không đáng sợ)
    playWitchAppear() {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        // Tiếng chổi bay lướt xuống "vù~" mềm mại
        const swoop = this.ctx.createOscillator();
        const swoopGain = this.ctx.createGain();
        swoop.type = 'sine';
        swoop.frequency.setValueAtTime(980, now);
        swoop.frequency.exponentialRampToValueAtTime(420, now + 0.3);
        swoop.frequency.exponentialRampToValueAtTime(620, now + 0.44);
        swoopGain.gain.setValueAtTime(0.001, now);
        swoopGain.gain.linearRampToValueAtTime(0.13, now + 0.05);
        swoopGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
        swoop.connect(swoopGain);
        swoopGain.connect(this.ctx.destination);
        swoop.start(now);
        swoop.stop(now + 0.48);

        // Chùm nốt phép thuật celesta tinh nghịch kiểu cổ tích
        const magicNotes = [587.33, 698.46, 880.00, 830.61, 1046.50, 1174.66];
        magicNotes.forEach((f, idx) => {
            this.playTone(f, 'triangle', 0.18, 0.12 + idx * 0.06, 0.14);
            this.playTone(f * 2, 'sine', 0.09, 0.12 + idx * 0.06, 0.05);
        });
    },

    // Âm thanh đũa phép Phù Thủy nháy tia sao tinh nghịch khi bé làm sai hoặc tung bùa
    playWitchSpellZap() {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(760, now);
        osc.frequency.exponentialRampToValueAtTime(1180, now + 0.08);
        osc.frequency.exponentialRampToValueAtTime(460, now + 0.26);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.3);

        this.playTone(987.77, 'sine', 0.14, 0.06, 0.1);
        this.playTone(783.99, 'sine', 0.16, 0.14, 0.1);
    },

    // Âm thanh vỡ Khiên Phép 1/2 giòn tan lấp lánh
    playWitchShieldBreak() {
        const notes = [659.25, 880.00, 1174.66, 1567.98];
        notes.forEach((f, i) => {
            this.playTone(f, 'sine', 0.22, i * 0.045, 0.18);
            this.playTone(f * 2, 'triangle', 0.12, i * 0.045, 0.07);
        });
    },

    // Âm thanh đánh bại Phù Thủy (vỡ khiên cuối + Phù Thủy cười vui bay vút lên trời)
    playWitchDefeated() {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;

        const fanfare = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
        fanfare.forEach((f, i) => {
            this.playTone(f, 'triangle', 0.26, i * 0.055, 0.18);
            this.playTone(f * 1.5, 'sine', 0.16, i * 0.055, 0.07);
        });

        // Tiếng chổi bay vút lên trời vui vẻ
        const now = this.ctx.currentTime + 0.28;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(1480, now + 0.42);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.13, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.48);
    },

    // Kèn cổ tích bắt đầu trận đấu phép thuật đối kháng
    playDuelStartHorn() {
        const notes = [
            { f: 523.25, t: 0.00, d: 0.14 },
            { f: 659.25, t: 0.11, d: 0.14 },
            { f: 783.99, t: 0.22, d: 0.16 },
            { f: 1046.50, t: 0.36, d: 0.36 }
        ];
        notes.forEach(n => {
            this.playTone(n.f, 'triangle', n.d, n.t, 0.20);
            this.playTone(n.f * 1.5, 'sine', n.d * 0.7, n.t + 0.01, 0.06);
        });
    },

    // Tia phép thuật lấp lánh của phe Công Chúa / Hoàng Tử đẩy cột năng lượng
    playDuelHeroCast(isPower = false) {
        const notes = isPower
            ? [587.33, 783.99, 987.77, 1174.66, 1567.98]
            : [587.33, 783.99, 1046.50, 1318.51];
        notes.forEach((f, i) => {
            this.playTone(f, 'sine', 0.20, i * 0.042, 0.19);
            this.playTone(f * 2, 'triangle', 0.10, i * 0.042, 0.06);
        });
    },

    // Tia phép kẹo tím của Cô Phù Thủy đẩy cột năng lượng
    playDuelWitchCast(isPower = false) {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;
        const notes = isPower
            ? [698.46, 830.61, 1046.50, 1244.51, 1396.91]
            : [659.25, 783.99, 932.33, 1174.66];
        notes.forEach((f, i) => {
            this.playTone(f, 'triangle', 0.18, i * 0.045, 0.17);
            this.playTone(f * 1.5, 'sine', 0.10, i * 0.045 + 0.01, 0.06);
        });
    },

    // Tiếng đổi lượt dịu nhẹ trong chế độ Luân phiên
    playDuelTurnSwitch() {
        this.playTone(587.33, 'sine', 0.13, 0, 0.14);
        this.playTone(783.99, 'sine', 0.16, 0.09, 0.15);
    }
};

let cachedViVoice = null;
function refreshVietnameseVoice() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices() || [];
    cachedViVoice = voices.find(v => v.lang && v.lang.toLowerCase().includes('vi')) || null;
}
if ('speechSynthesis' in window) {
    refreshVietnameseVoice();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', refreshVietnameseVoice);
    }
}

function isVoiceReadingAllowed(manual = false) {
    if (SoundFX.muted || !('speechSynthesis' in window)) return false;
    if (manual) return true;
    if (typeof state !== 'undefined' && state && state.voiceEnabled === false) return false;
    return true;
}

function stopVietnameseSpeech() {
    if (!('speechSynthesis' in window)) return;
    try {
        window.speechSynthesis.cancel();
    } catch (_) {
        // Bỏ qua an toàn nếu trình duyệt không hỗ trợ hủy giọng đọc
    }
}

function speakVietnameseSequence(texts, options = {}) {
    const manual = Boolean(options && options.manual);
    const queue = Boolean(options && options.queue);
    if (!isVoiceReadingAllowed(manual)) return;

    const segments = (Array.isArray(texts) ? texts : [texts])
        .map(t => (typeof t === 'string' ? t.trim() : ''))
        .filter(Boolean);
    if (!segments.length) return;

    try {
        const synth = window.speechSynthesis;
        if (!queue || (!synth.speaking && !synth.pending)) {
            synth.cancel();
        }
        if (synth.paused) {
            synth.resume();
        }
        if (!cachedViVoice) refreshVietnameseVoice();

        segments.forEach(segment => {
            const utter = new SpeechSynthesisUtterance(segment);
            utter.lang = 'vi-VN';
            utter.rate = 1.02;
            utter.pitch = 1.15;
            if (cachedViVoice) utter.voice = cachedViVoice;
            synth.speak(utter);
        });
    } catch (err) {
        // Bỏ qua an toàn nếu thiết bị không hỗ trợ giọng đọc
    }
}

function speakVietnamese(text, options = {}) {
    speakVietnameseSequence([text], options);
}

const activeGameTimers = new Set();
function scheduleGameTimeout(callback, delayMs) {
    const timerId = setTimeout(() => {
        activeGameTimers.delete(timerId);
        callback();
    }, delayMs);
    activeGameTimers.add(timerId);
    return timerId;
}

function clearAllGameTimers() {
    activeGameTimers.forEach(id => clearTimeout(id));
    activeGameTimers.clear();
}
