/* =========================================================================
 * MÔ-ĐUN 8 DẠNG BÀI TẬP ĐẾM, TƯ DUY & KHÔNG Gian (THEO MATH K WORKBOOK)
 * - classic:           Đếm hình cơ bản & chọn thẻ số
 * - ten_frame_count:   Đếm trên Khung 10 ô (Ten Frame 2x5)
 * - ten_frame_make:    Thêm vật cho đủ số lượng trên Khung 10 ô
 * - make_quantity:     Trồng hoa vào chậu, Tô màu lá (1-2 màu), Chọn đủ N vật
 * - scene_count:       Tìm & đếm chi tiết trong bức tranh (nhà Rosie, đồi, cá, bọ rùa)
 * - compare_more_less: So sánh Nhiều nhất / Ít nhất (dây cờ, khay bánh, giỏ dâu...)
 * - order_sequence:    Thứ tự sự kiện 1-2-3 (trứng nở, cây mọc...) & Đoàn xe số qua đồi
 * - position_spatial:  Từ chỉ vị trí (trên, dưới, ở giữa, bên trái/phải) & Lái xe qua cầu số
 * ========================================================================= */

const TEN_FRAME_ITEMS = [
    {
        name: 'chiếc đèn bàn',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><path d="M10 17 L14 6 L22 6 L26 17 Z" fill="#FDE68A" stroke="#D97706" stroke-width="1.8" stroke-linejoin="round"/><line x1="18" y1="17" x2="18" y2="29" stroke="#78350F" stroke-width="2.6"/><rect x="12" y="28" width="12" height="3.5" rx="1.7" fill="#92400E"/></svg>`
    },
    {
        name: 'chậu hoa tím',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><polygon points="11,19 25,19 23,31 13,31" fill="#C2410C" stroke="#7C2D12" stroke-width="1.5"/><circle cx="14" cy="14" r="4.5" fill="#C084FC"/><circle cx="22" cy="14" r="4.5" fill="#A855F7"/><circle cx="18" cy="10" r="4.8" fill="#D946EF"/><circle cx="18" cy="13" r="2" fill="#FDE047"/></svg>`
    },
    {
        name: 'chiếc ghế đỏ',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><path d="M11 7 L11 21 M25 21 L25 31 M11 21 L11 31 M15 21 L15 29" stroke="#B91C1C" stroke-width="2.6" stroke-linecap="round"/><rect x="10" y="18" width="16" height="4" rx="1.8" fill="#EF4444" stroke="#991B1B" stroke-width="1.3"/><rect x="10" y="9" width="6" height="6" rx="1.5" fill="#F87171"/></svg>`
    },
    {
        name: 'củ cà rốt',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><path d="M24 12 C27 15 16 29 9 30 C8 23 21 9 24 12 Z" fill="#F97316" stroke="#C2410C" stroke-width="1.5"/><path d="M23 12 Q27 6 31 8 M24 13 Q29 10 31 14 M22 11 Q24 5 27 5" stroke="#16A34A" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`
    },
    {
        name: 'hạt sồi nâu',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><path d="M11 16 Q18 32 25 16 Z" fill="#D97706" stroke="#92400E" stroke-width="1.6"/><path d="M9 16 C9 9 27 9 27 16 Z" fill="#78350F" stroke="#451A03" stroke-width="1.6"/><line x1="18" y1="9" x2="19" y2="5" stroke="#451A03" stroke-width="2.4" stroke-linecap="round"/></svg>`
    },
    {
        name: 'chú bọ rùa',
        svg: `<svg viewBox="0 0 36 36" class="w-full h-full"><circle cx="18" cy="10" r="4.5" fill="#1E293B"/><ellipse cx="18" cy="20" rx="9.5" ry="10.5" fill="#EF4444" stroke="#991B1B" stroke-width="1.6"/><line x1="18" y1="10" x2="18" y2="30" stroke="#1E293B" stroke-width="1.8"/><circle cx="14" cy="17" r="1.8" fill="#1E293B"/><circle cx="22" cy="17" r="1.8" fill="#1E293B"/><circle cx="14.5" cy="24" r="1.8" fill="#1E293B"/><circle cx="21.5" cy="24" r="1.8" fill="#1E293B"/></svg>`
    }
];

const SELECTABLE_POOL_THEMES = [
    {
        name: 'chiếc xe tải',
        unit: 'chiếc xe tải',
        svg: `<svg viewBox="0 0 48 38" class="w-full h-full"><rect x="4" y="10" width="24" height="17" rx="3" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/><path d="M28 15 L38 15 L43 22 L43 27 L28 27 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2" stroke-linejoin="round"/><rect x="31" y="17" width="7" height="5" rx="1" fill="#FFF"/><circle cx="13" cy="28" r="4.5" fill="#334155" stroke="#FFF" stroke-width="1.5"/><circle cx="35" cy="28" r="4.5" fill="#334155" stroke="#FFF" stroke-width="1.5"/></svg>`
    },
    {
        name: 'chiếc thuyền buồm',
        unit: 'chiếc thuyền',
        svg: `<svg viewBox="0 0 48 38" class="w-full h-full"><polygon points="23,4 23,23 9,23" fill="#FDE047" stroke="#CA8A04" stroke-width="1.8" stroke-linejoin="round"/><polygon points="25,8 25,23 38,23" fill="#FB7185" stroke="#E11D48" stroke-width="1.8" stroke-linejoin="round"/><path d="M6 25 L42 25 L36 33 L12 33 Z" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2" stroke-linejoin="round"/></svg>`
    },
    {
        name: 'bó rau xanh',
        unit: 'bó rau',
        svg: `<svg viewBox="0 0 44 40" class="w-full h-full"><ellipse cx="15" cy="16" rx="7" ry="10" transform="rotate(-22 15 16)" fill="#4ADE80" stroke="#15803D" stroke-width="1.8"/><ellipse cx="29" cy="16" rx="7" ry="10" transform="rotate(22 29 16)" fill="#4ADE80" stroke="#15803D" stroke-width="1.8"/><ellipse cx="22" cy="14" rx="7.5" ry="11" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/><rect x="18" y="24" width="8" height="9" rx="2" fill="#86EFAC" stroke="#15803D" stroke-width="1.6"/><line x1="17" y1="27" x2="27" y2="27" stroke="#EF4444" stroke-width="2.5"/></svg>`
    },
    {
        name: 'hình ngôi sao',
        unit: 'ngôi sao',
        svg: `<svg viewBox="0 0 40 40" class="w-full h-full"><polygon points="20,4 24.8,14.2 36,15.8 27.8,23.6 29.8,34.8 20,29.4 10.2,34.8 12.2,23.6 4,15.8 15.2,14.2" fill="#FDE047" stroke="#D97706" stroke-width="2" stroke-linejoin="round"/></svg>`
    },
    {
        name: 'hình tam giác tím',
        unit: 'hình tam giác',
        svg: `<svg viewBox="0 0 40 40" class="w-full h-full"><polygon points="20,6 35,33 5,33" fill="#D8B4FE" stroke="#7E22CE" stroke-width="2.2" stroke-linejoin="round"/></svg>`
    }
];

const SEQUENCE_STORIES = [
    {
        title: 'Gà con nở từ quả trứng',
        steps: [
            {
                order: 1,
                label: 'Quả trứng nguyên',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><ellipse cx="40" cy="44" rx="21" ry="27" fill="#FFFBEB" stroke="#D97706" stroke-width="2.5"/><ellipse cx="33" cy="33" rx="5" ry="8" fill="#FFFFFF" opacity="0.8"/></svg>`
            },
            {
                order: 2,
                label: 'Trứng nứt vỏ',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><circle cx="40" cy="34" r="14" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/><circle cx="36" cy="31" r="2" fill="#1E293B"/><circle cx="44" cy="31" r="2" fill="#1E293B"/><polygon points="38,35 42,35 40,39" fill="#F97316"/><path d="M19 44 L27 38 L34 45 L41 37 L48 45 L55 38 L61 44 C61 62 51 71 40 71 C29 71 19 62 19 44 Z" fill="#FFFBEB" stroke="#D97706" stroke-width="2.5" stroke-linejoin="round"/></svg>`
            },
            {
                order: 3,
                label: 'Gà con chào đời',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><line x1="35" y1="60" x2="33" y2="70" stroke="#F97316" stroke-width="2.8" stroke-linecap="round"/><line x1="45" y1="60" x2="47" y2="70" stroke="#F97316" stroke-width="2.8" stroke-linecap="round"/><ellipse cx="40" cy="48" rx="17" ry="15" fill="#FDE047" stroke="#CA8A04" stroke-width="2.2"/><circle cx="43" cy="28" r="12" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.2"/><circle cx="46" cy="26" r="2.2" fill="#1E293B"/><polygon points="54,27 61,30 54,33" fill="#F97316"/><ellipse cx="35" cy="48" rx="7" ry="4.5" fill="#FACC15" stroke="#CA8A04" stroke-width="1.5"/></svg>`
            }
        ]
    },
    {
        title: 'Chậu hoa lớn lên và nở hoa',
        steps: [
            {
                order: 1,
                label: 'Mầm nhỏ mới nhú',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><polygon points="24,48 56,48 51,71 29,71" fill="#EA580C" stroke="#9A3412" stroke-width="2.2"/><rect x="21" y="43" width="38" height="6" rx="2" fill="#F97316" stroke="#9A3412" stroke-width="2"/><path d="M40 43 Q40 33 40 31" stroke="#16A34A" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="35" cy="32" rx="5" ry="3" transform="rotate(-25 35 32)" fill="#4ADE80" stroke="#15803D" stroke-width="1.5"/></svg>`
            },
            {
                order: 2,
                label: 'Cây cao nhiều lá',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><polygon points="24,48 56,48 51,71 29,71" fill="#EA580C" stroke="#9A3412" stroke-width="2.2"/><rect x="21" y="43" width="38" height="6" rx="2" fill="#F97316" stroke="#9A3412" stroke-width="2"/><path d="M40 43 Q41 28 40 18" stroke="#15803D" stroke-width="3.2" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="34" rx="7.5" ry="3.8" transform="rotate(-28 32 34)" fill="#4ADE80" stroke="#15803D" stroke-width="1.5"/><ellipse cx="48" cy="29" rx="7.5" ry="3.8" transform="rotate(28 48 29)" fill="#4ADE80" stroke="#15803D" stroke-width="1.5"/><ellipse cx="33" cy="22" rx="6.5" ry="3.4" transform="rotate(-22 33 22)" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/></svg>`
            },
            {
                order: 3,
                label: 'Cây nở hoa rực rỡ',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><polygon points="24,50 56,50 51,72 29,72" fill="#EA580C" stroke="#9A3412" stroke-width="2.2"/><rect x="21" y="45" width="38" height="6" rx="2" fill="#F97316" stroke="#9A3412" stroke-width="2"/><path d="M40 45 L40 20" stroke="#15803D" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="31" cy="36" rx="7.5" ry="3.8" transform="rotate(-26 31 36)" fill="#4ADE80" stroke="#15803D" stroke-width="1.5"/><ellipse cx="49" cy="34" rx="7.5" ry="3.8" transform="rotate(26 49 34)" fill="#4ADE80" stroke="#15803D" stroke-width="1.5"/><g transform="translate(40,17)"><circle cx="0" cy="-7" r="5.5" fill="#FF5C8A"/><circle cx="7" cy="-2" r="5.5" fill="#FF5C8A"/><circle cx="4.5" cy="6" r="5.5" fill="#FF5C8A"/><circle cx="-4.5" cy="6" r="5.5" fill="#FF5C8A"/><circle cx="-7" cy="-2" r="5.5" fill="#FF5C8A"/><circle cx="0" cy="0" r="4.5" fill="#FDE047"/></g></svg>`
            }
        ]
    },
    {
        title: 'Đắp người tuyết mùa đông',
        steps: [
            {
                order: 1,
                label: 'Ba quả cầu tuyết',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><circle cx="40" cy="58" r="14" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/><circle cx="40" cy="39" r="10.5" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/><circle cx="40" cy="23" r="8" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/></svg>`
            },
            {
                order: 2,
                label: 'Gắn tay và cúc áo',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><line x1="30" y1="38" x2="15" y2="30" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/><line x1="50" y1="38" x2="65" y2="30" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/><circle cx="40" cy="58" r="14" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/><circle cx="40" cy="39" r="10.5" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/><circle cx="40" cy="23" r="8" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/><circle cx="40" cy="36" r="1.8" fill="#1E293B"/><circle cx="40" cy="42" r="1.8" fill="#1E293B"/><circle cx="40" cy="54" r="2" fill="#1E293B"/></svg>`
            },
            {
                order: 3,
                label: 'Đội mũ & quàng khăn',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><line x1="30" y1="40" x2="15" y2="32" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/><line x1="50" y1="40" x2="65" y2="32" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/><circle cx="40" cy="60" r="13.5" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/><circle cx="40" cy="42" r="10" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/><circle cx="40" cy="26" r="8" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/><circle cx="37.5" cy="24.5" r="1.4" fill="#1E293B"/><circle cx="42.5" cy="24.5" r="1.4" fill="#1E293B"/><polygon points="40,26 47,28 40,29.5" fill="#F97316"/><path d="M32 32 Q40 35 48 32" stroke="#EF4444" stroke-width="4.5" stroke-linecap="round"/><path d="M45 33 L49 43" stroke="#EF4444" stroke-width="4" stroke-linecap="round"/><rect x="30" y="16" width="20" height="3" rx="1.5" fill="#1E293B"/><rect x="33" y="7" width="14" height="10" rx="2" fill="#334155"/></svg>`
            }
        ]
    },
    {
        title: 'Hạt giống mọc thành cây đại thụ',
        steps: [
            {
                order: 1,
                label: 'Hạt nảy mầm trong đất',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><ellipse cx="40" cy="58" rx="28" ry="12" fill="#A16207"/><ellipse cx="40" cy="56" rx="6" ry="4" fill="#FEF08A" stroke="#713F12" stroke-width="1.8"/><path d="M40 53 Q42 44 47 43" stroke="#4ADE80" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
            },
            {
                order: 2,
                label: 'Cây con vươn hai lá',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><ellipse cx="40" cy="60" rx="28" ry="11" fill="#A16207"/><line x1="40" y1="58" x2="40" y2="34" stroke="#16A34A" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="32" cy="36" rx="8" ry="4.2" transform="rotate(-24 32 36)" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/><ellipse cx="48" cy="36" rx="8" ry="4.2" transform="rotate(24 48 36)" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/></svg>`
            },
            {
                order: 3,
                label: 'Cây cổ thụ xanh mát',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><ellipse cx="40" cy="66" rx="28" ry="8" fill="#A16207"/><path d="M35 66 Q37 48 36 38 L44 38 Q43 48 45 66 Z" fill="#92400E" stroke="#78350F" stroke-width="1.8"/><circle cx="28" cy="32" r="12" fill="#22C55E"/><circle cx="52" cy="32" r="12" fill="#22C55E"/><circle cx="40" cy="22" r="15" fill="#4ADE80" stroke="#16A34A" stroke-width="2"/></svg>`
            }
        ]
    },
    {
        title: 'Sâu nhỏ hóa thành bướm xinh',
        steps: [
            {
                order: 1,
                label: 'Chú sâu trên chiếc lá',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><ellipse cx="40" cy="52" rx="28" ry="12" fill="#86EFAC" stroke="#16A34A" stroke-width="2"/><circle cx="25" cy="46" r="6" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/><circle cx="35" cy="44" r="6.5" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/><circle cx="45" cy="45" r="6.5" fill="#4ADE80" stroke="#15803D" stroke-width="1.6"/><circle cx="55" cy="42" r="7.5" fill="#22C55E" stroke="#15803D" stroke-width="1.6"/><circle cx="57" cy="40" r="1.6" fill="#1E293B"/></svg>`
            },
            {
                order: 2,
                label: 'Chiếc kén nhỏ trên cành',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><line x1="14" y1="22" x2="66" y2="18" stroke="#78350F" stroke-width="4.5" stroke-linecap="round"/><line x1="42" y1="20" x2="42" y2="28" stroke="#92400E" stroke-width="2"/><path d="M42 28 C52 34 50 56 42 62 C34 56 32 34 42 28 Z" fill="#FDE68A" stroke="#B45309" stroke-width="2.2"/><path d="M36 40 Q42 43 48 40 M36 49 Q42 52 48 49" stroke="#D97706" stroke-width="1.6" fill="none"/></svg>`
            },
            {
                order: 3,
                label: 'Bướm xinh tung cánh',
                svg: `<svg viewBox="0 0 80 80" class="w-full h-full"><ellipse cx="26" cy="32" rx="15" ry="12" fill="#C084FC" stroke="#7E22CE" stroke-width="2"/><ellipse cx="54" cy="32" rx="15" ry="12" fill="#C084FC" stroke="#7E22CE" stroke-width="2"/><ellipse cx="29" cy="50" rx="11" ry="10" fill="#FF8DA1" stroke="#E11D48" stroke-width="2"/><ellipse cx="51" cy="50" rx="11" ry="10" fill="#FF8DA1" stroke="#E11D48" stroke-width="2"/><rect x="37" y="22" width="6" height="36" rx="3" fill="#4A2538"/><path d="M38 22 Q33 13 29 15 M42 22 Q47 13 51 15" stroke="#4A2538" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`
            }
        ]
    }
];

function renderStageMysteryBoxHTML() {
    return `
        <div id="mysteryNumberBox"
            class="ex-mystery-box mystery-box-idle w-14 h-14 sm:w-20 sm:h-20 shrink-0 rounded-2xl bg-gradient-to-b from-[#FFD166] to-[#FFB703] border-[3px] border-white shadow-md flex flex-col items-center justify-center text-[#5A1830]">
            <span id="mysteryBoxText" class="font-num text-3xl sm:text-5xl leading-none">?</span>
        </div>
    `;
}

function revealStageMysteryBox(num) {
    const mysteryBox = document.getElementById('mysteryNumberBox');
    const mysteryText = document.getElementById('mysteryBoxText');
    if (mysteryBox && mysteryText) {
        mysteryBox.classList.remove('mystery-box-idle');
        mysteryBox.classList.add('mystery-box-reveal');
        mysteryText.textContent = num;
    }
}

/* =========================================================================
 * KHỞI TẠO & VẼ BÀI TẬP CHO CHẶNG HIỆN TẠI
 * ========================================================================= */
function completeSingleAnswerPreview() {
    if (state.isTransitioning || !state.queue.length) return;
    const activeTask = typeof getActiveStageExerciseTask === 'function'
        ? getActiveStageExerciseTask(state.queue[0])
        : state.queue[0];
    if (!activeTask) return;
    const targetNum = activeTask.num;
    if (activeTask.isWitchPhase1) {
        completeInteractiveStage(
            `Số ${targetNum}! Phá tan khiên phép thứ nhất nào!`,
            `💥 Số ${targetNum}! Chuẩn bị bắn tia sao phá khiên Phù Thủy!`,
            1100
        );
        return;
    }
    completeInteractiveStage(
        `Số ${targetNum}! Cùng tập viết số ${targetNum} nào!`,
        `🌟 Bé đã xem qua số ${targetNum}! Mình cùng tập viết số ${targetNum} nhé!`,
        1550
    );
}

function buildSingleAnswerConfirmBarHTML(labelText) {
    return `
        <div class="ex-action-group flex items-center justify-center">
            <button type="button" onclick="completeSingleAnswerPreview()"
                class="ex-action-btn btn-candy-green w-full max-w-[320px] py-2.5 px-4 rounded-2xl text-white font-bold text-xs sm:text-base flex items-center justify-center gap-1.5">
                <span>✍️ ${labelText}</span>
            </button>
        </div>
    `;
}

function setupAndRenderStageExercise(currentTask, customBannerMsg = null) {
    const modeKey = (currentTask.modeKey && EXERCISE_MODES[currentTask.modeKey])
        ? currentTask.modeKey
        : 'classic';
    const seed = currentTask.variantSeed || 0;

    // Cập nhật huy hiệu tên dạng bài trên thanh câu hỏi
    const modeCfg = EXERCISE_MODES[modeKey] || EXERCISE_MODES['classic'];
    const modeBadgeEl = document.getElementById('exerciseTypeTag');
    if (modeBadgeEl) {
        const reviewPrefix = currentTask.isSpiralReview ? '🔁 Ôn • ' : '';
        modeBadgeEl.textContent = `${reviewPrefix}${state.singleAnswerMode ? '👀 ' : ''}${modeCfg.shortTag}`;
    }

    // Nếu dạng bài đăng ký qua ExerciseRegistry (Chặng 2 -> 5+) -> ủy quyền cho Adapter dùng chung
    if (typeof ExerciseRegistry !== 'undefined' && ExerciseRegistry.has(modeKey)) {
        ExerciseRegistry.mountAdventure(currentTask, customBannerMsg);
        return;
    }

    switch (modeKey) {
        case 'ten_frame_count':
            setupTenFrameCountExercise(currentTask, customBannerMsg);
            break;
        case 'ten_frame_make':
            setupTenFrameMakeExercise(currentTask, customBannerMsg);
            break;
        case 'make_quantity':
            setupMakeQuantityExercise(currentTask, customBannerMsg, seed);
            break;
        case 'scene_count':
            setupSceneCountExercise(currentTask, customBannerMsg, seed);
            break;
        case 'compare_more_less':
            setupCompareExercise(currentTask, customBannerMsg, seed);
            break;
        case 'order_sequence':
            setupOrderSequenceExercise(currentTask, customBannerMsg, seed);
            break;
        case 'position_spatial':
            setupPositionSpatialExercise(currentTask, customBannerMsg, seed);
            break;
        case 'classic':
        default:
            setupClassicCountExercise(currentTask, customBannerMsg);
            break;
    }

    // Ẩn/hiện bàn phím số & thanh nút hành động theo từng dạng bài
    const keypadSec = document.getElementById('numberCardsSection');
    const actionSec = document.getElementById('customActionSection');
    const ex = state.activeExercise || {};

    if (keypadSec) {
        keypadSec.classList.toggle('hidden', !ex.usesNumberKeypad);
    }
    if (actionSec) {
        if (ex.usesCustomActionBar && ex.actionBarHTML) {
            actionSec.innerHTML = ex.actionBarHTML;
            actionSec.classList.remove('hidden');
        } else {
            actionSec.innerHTML = '';
            actionSec.classList.add('hidden');
        }
    }
}

/* =========================================================================
 * DẠNG 1: ĐẾM HÌNH CƠ BẢN (CLASSIC — HỖ TRỢ ĐẦY ĐỦ 0 – 20)
 * ========================================================================= */
function setupClassicCountExercise(currentTask, customBannerMsg) {
    const targetNum = Math.max(0, Math.min(20, Number(currentTask.num) || 0));
    const itemTheme = COUNTABLE_THEMES[currentTask.themeIdx % COUNTABLE_THEMES.length];

    state.activeExercise = {
        modeKey: 'classic',
        usesNumberKeypad: true,
        usesCustomActionBar: false
    };
    const isSingle = Boolean(state.singleAnswerMode);
    const stageArea = document.getElementById('exerciseStageArea');

    // Trường hợp Số 0 (Lesson 18 — Zero Concept)
    if (targetNum === 0) {
        state.currentQuestionSpeech = isSingle
            ? `Đây là số không! Trên đĩa không có ${itemTheme.name} nào cả. Bé chạm số không bên dưới để tập viết nhé!`
            : `Trên đĩa có bao nhiêu ${itemTheme.name}? Đĩa trống trơn không có cái nào cả, bé chọn số mấy nhỉ?`;

        stageArea.innerHTML = `
            <div class="ex-classic-wrap flex items-center justify-center gap-3 sm:gap-5 px-1" data-density="few">
                ${renderStageMysteryBoxHTML()}
                <div class="flex flex-col items-center justify-center bg-white/95 border-2 border-dashed border-[#FDA4AF] rounded-2xl px-6 py-4 shadow-sm min-w-[170px] sm:min-w-[220px]">
                    <div class="text-3xl sm:text-4xl mb-1 opacity-70">🍽️</div>
                    <div class="text-xs sm:text-sm font-bold text-[#9E1F47]">Trống trơn — Không có gì!</div>
                </div>
            </div>
        `;
        const defaultBanner = isSingle
            ? `👀 Số 0: Không có ${itemTheme.name} nào cả! Bé chạm số 0 bên dưới nhé!`
            : `🍽️ Trên đĩa có bao nhiêu ${itemTheme.name}? (Không có cái nào là số mấy nhỉ?)`;
        setFeedback(customBannerMsg || defaultBanner, customBannerMsg ? 'encourage' : 'normal');
        return;
    }

    state.currentQuestionSpeech = isSingle
        ? `Đây là số ${targetNum}! Có ${targetNum} ${itemTheme.name}. Bé chạm đếm qua rồi bấm vào số ${targetNum} bên dưới nhé!`
        : `Có bao nhiêu ${itemTheme.name}? Bé chạm từng hình để đếm rồi chọn số nhé!`;

    const density = targetNum <= 3 ? 'few' : (targetNum <= 6 ? 'mid' : 'many');
    let sizeClass = 'w-10 h-10 sm:w-[52px] sm:h-[52px]';
    let gridWidthClass = 'max-w-[265px] sm:max-w-[375px]';
    if (targetNum <= 3) {
        sizeClass = 'w-14 h-14 sm:w-[72px] sm:h-[72px]';
        gridWidthClass = 'max-w-[260px] sm:max-w-[340px]';
    } else if (targetNum <= 6) {
        sizeClass = 'w-12 h-12 sm:w-[60px] sm:h-[60px]';
        gridWidthClass = 'max-w-[190px] sm:max-w-[255px]';
    } else if (targetNum > 10) {
        sizeClass = 'w-8 h-8 sm:w-10 sm:h-10';
        gridWidthClass = 'max-w-[340px] sm:max-w-[440px]';
    }

    let itemsHTML = '';
    for (let k = 1; k <= targetNum; k++) {
        itemsHTML += `
            <button type="button" id="countItem_${k}" data-step="0" data-density="${density}" onclick="tapCountingItem(${k})"
                class="ex-count-item relative ${sizeClass} p-1 rounded-2xl bg-white border-2 border-[#ffc2d4] shadow-sm transition transform active:scale-95 flex items-center justify-center">
                ${itemTheme.svg}
                <span id="countBubble_${k}"
                    class="ex-count-bubble hidden absolute -top-1.5 -right-1.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#FFFBEB] border border-[#FFB703] text-[9px] sm:text-[11px] flex items-center justify-center shadow-sm">
                    ⭐
                </span>
            </button>
        `;
    }

    stageArea.innerHTML = `
        <div class="ex-classic-wrap flex items-center justify-center gap-2.5 sm:gap-4 px-1" data-density="${density}">
            ${renderStageMysteryBoxHTML()}
            <div id="countingItemsGrid" data-density="${density}" class="ex-count-grid flex flex-wrap items-center justify-center gap-1 sm:gap-2 ${gridWidthClass}">
                ${itemsHTML}
            </div>
        </div>
    `;

    const defaultBanner = isSingle
        ? `👀 Số ${targetNum}: Có ${targetNum} ${itemTheme.name}! Bé xem qua rồi chạm số ${targetNum} bên dưới nhé!`
        : (currentTask.isRetry
            ? `🔁 Câu làm lại! Có bao nhiêu ${itemTheme.name}? Bé đếm thật tỉ mỉ nhé!`
            : `Có bao nhiêu ${itemTheme.name}? 👆 Chạm từng hình để đếm nhé!`);
    setFeedback(customBannerMsg || defaultBanner, customBannerMsg || currentTask.isRetry ? 'encourage' : 'normal');
}

/* =========================================================================
 * DẠNG 2: ĐẾM KHUNG 10 Ô (TEN FRAME COUNT — LESSON 2 & MẸO HÀNG 5 LESSON 22)
 * ========================================================================= */
function setupTenFrameCountExercise(currentTask, customBannerMsg) {
    const targetNum = Math.max(0, Math.min(10, Number(currentTask.num) || 0));
    const tfTheme = TEN_FRAME_ITEMS[(currentTask.themeIdx + currentTask.obsIdx) % TEN_FRAME_ITEMS.length];
    const isSingle = Boolean(state.singleAnswerMode);

    state.activeExercise = {
        modeKey: 'ten_frame_count',
        usesNumberKeypad: true,
        usesCustomActionBar: false
    };
    const topRowFullHint = targetNum >= 6
        ? ' Mẹo nhỏ: cả hàng trên đã đủ 5 rồi, bé đếm tiếp từ 5 nhé!'
        : '';
    state.currentQuestionSpeech = targetNum === 0
        ? (isSingle
            ? `Khung mười ô đang trống trơn, có 0 ${tfTheme.name}. Bé chạm số 0 bên dưới nhé!`
            : `Khung mười ô có bao nhiêu ${tfTheme.name}? Không có ô nào đầy cả, bé chọn số mấy nhỉ?`)
        : (isSingle
            ? `Trong khung mười ô có đúng ${targetNum} ${tfTheme.name}. Bé chạm đếm qua rồi bấm vào số ${targetNum} bên dưới nhé!`
            : `Trong khung mười ô có bao nhiêu ${tfTheme.name}?${topRowFullHint} Bé đếm rồi chọn chữ số đúng nhé!`);

    let cellsHTML = '';
    for (let i = 1; i <= 10; i++) {
        if (i <= targetNum) {
            cellsHTML += `
                <button type="button" id="countItem_${i}" data-step="0" onclick="tapCountingItem(${i})"
                    class="relative aspect-square w-full bg-white hover:bg-[#F0FDF4] flex items-center justify-center p-1 sm:p-1.5 transition active:scale-95">
                    ${tfTheme.svg}
                    <span id="countBubble_${i}"
                        class="ex-tenframe-cell-bubble hidden absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#FFFBEB] border border-[#FFB703] text-[9px] flex items-center justify-center shadow-sm">
                        ⭐
                    </span>
                </button>
            `;
        } else {
            cellsHTML += `<div class="aspect-square w-full bg-white/95"></div>`;
        }
    }

    const stageArea = document.getElementById('exerciseStageArea');
    stageArea.innerHTML = `
        <div class="ex-tenframe-wrap w-full flex items-center justify-center gap-2.5 sm:gap-5 px-1">
            ${renderStageMysteryBoxHTML()}
            <div class="ex-tenframe-board w-full min-w-0 max-w-[270px] sm:max-w-[340px] flex flex-col items-center">
                <div class="ex-tenframe-label text-[10px] sm:text-xs font-bold text-[#15803D] bg-[#DCFCE7] border border-[#86EFAC] px-2.5 py-0.5 rounded-full mb-1">
                    ${targetNum >= 6 ? '💡 Hàng trên đủ 5 — đếm tiếp từ 5!' : '🟩 Khung 10 ô (2 hàng × 5 ô)'}
                </div>
                <div class="w-full grid grid-cols-5 gap-[2.5px] bg-[#22C55E] p-[3px] rounded-xl shadow-md">
                    ${cellsHTML}
                </div>
            </div>
        </div>
    `;

    const promptText = targetNum === 0
        ? `🟩 Khung 10 ô trống trơn — có bao nhiêu ${tfTheme.name}? (Số 0 đấy nhé!)`
        : (isSingle
            ? `👀 Khung 10 ô có đúng ${targetNum} ${tfTheme.name}! Bé xem qua rồi chạm số ${targetNum} bên dưới nhé!`
            : `🟩 Trong khung 10 ô có bao nhiêu ${tfTheme.name}?${targetNum >= 6 ? ' (Hàng trên = 5, đếm tiếp nhé!)' : ' 👆 Chạm đếm và chọn số nhé!'}`);
    setFeedback(customBannerMsg || promptText, customBannerMsg ? 'encourage' : 'normal');
}

/* =========================================================================
 * DẠNG 3: THÊM VẬT CHO ĐỦ SỐ TRÊN KHUNG 10 Ô (ROSIE'S RABBIT — LESSON 6)
 * ========================================================================= */
function setupTenFrameMakeExercise(currentTask, customBannerMsg) {
    const targetNum = currentTask.num;
    const seed = currentTask.variantSeed || 0;
    const isSingle = Boolean(state.singleAnswerMode);

    let initialCount = 0;
    if (targetNum === 1) {
        initialCount = 0;
    } else if (seed % 4 === 0 && targetNum <= 4) {
        initialCount = 0;
    } else {
        const maxInit = Math.min(targetNum - 1, 6);
        initialCount = 1 + (seed % maxInit);
    }

    const foodThemes = [
        { animal: '🐰', animalName: 'Thỏ con Rosie', itemName: 'củ cà rốt', svg: TEN_FRAME_ITEMS[3].svg },
        { animal: '🐿️', animalName: 'Sóc nhỏ', itemName: 'hạt sồi nâu', svg: TEN_FRAME_ITEMS[4].svg },
        { animal: '🐱', animalName: 'Mèo con', itemName: 'quả dâu tây', svg: COUNTABLE_THEMES[1].svg }
    ];
    const story = foodThemes[seed % foodThemes.length];

    const cells = Array.from({ length: 10 }, (_, idx) => ({
        locked: idx < initialCount,
        filled: isSingle ? idx < targetNum : idx < initialCount
    }));

    const speech = isSingle
        ? `Khung mười ô đã xếp đủ ${targetNum} ${story.itemName} cho ${story.animalName}. Bé xem qua rồi bấm nút bên dưới để tập viết số ${targetNum} nhé!`
        : (initialCount > 0
            ? `${story.animalName} cần đủ ${targetNum} ${story.itemName} trong khung mười ô. Đã có sẵn ${initialCount} rồi, bé chạm vào các ô trống để thêm cho đủ ${targetNum} nhé!`
            : `${story.animalName} cần đủ ${targetNum} ${story.itemName} trong khung mười ô. Bé chạm vào các ô trống để đặt đủ ${targetNum} ${story.itemName} nhé!`);

    state.activeExercise = {
        modeKey: 'ten_frame_make',
        usesNumberKeypad: false,
        usesCustomActionBar: true,
        singleAnswerPreview: isSingle,
        targetNum,
        initialCount,
        story,
        cells,
        actionBarHTML: isSingle
            ? buildSingleAnswerConfirmBarHTML(`Đủ ${targetNum} ${story.itemName} — Tập viết số ${targetNum}!`)
            : `
            <div class="ex-action-group flex items-center justify-center gap-2.5">
                <button type="button" onclick="resetTenFrameMakeCells()"
                    class="ex-action-btn py-2 px-3 rounded-2xl bg-[#FFF7ED] active:bg-[#FFEDD5] border-2 border-[#FDBA74] text-[#C2410C] font-bold text-xs sm:text-sm flex items-center justify-center gap-1 shadow-sm">
                    <span>🔄</span><span>Đặt lại</span>
                </button>
                <button type="button" onclick="submitTenFrameMakeAnswer()"
                    class="ex-action-btn btn-candy-green flex-1 max-w-[230px] py-2 px-4 rounded-2xl text-white font-bold text-xs sm:text-base flex items-center justify-center gap-1.5">
                    <span>✅ Đủ số ${targetNum} rồi!</span>
                </button>
            </div>
        `
    };
    state.currentQuestionSpeech = speech;

    renderTenFrameMakeUI();

    const bannerMsg = isSingle
        ? `👀 ${story.animal} Đã xếp mẫu đủ ${targetNum} ${story.itemName} trong khung 10 ô! Bé xem qua rồi bấm nút bên dưới để tập viết số ${targetNum} nhé!`
        : (initialCount > 0
            ? `${story.animal} Cần đủ ${targetNum} ${story.itemName} (đã có ${initialCount}). 👆 Chạm ô trống để thêm cho đủ ${targetNum} nhé!`
            : `${story.animal} Khung 10 ô cần đủ ${targetNum} ${story.itemName}. 👆 Chạm vào ô trống để thêm nhé!`);
    setFeedback(customBannerMsg || bannerMsg, customBannerMsg ? 'encourage' : 'normal');
}

function renderTenFrameMakeUI() {
    const ex = state.activeExercise;
    if (!ex || ex.modeKey !== 'ten_frame_make') return;

    let cellsHTML = '';
    ex.cells.forEach((cell, idx) => {
        if (cell.locked) {
            cellsHTML += `
                <button type="button" onclick="tapTenFrameMakeSlot(${idx})"
                    class="relative aspect-square w-full bg-[#ECFDF5] flex items-center justify-center p-1 sm:p-1.5">
                    ${ex.story.svg}
                    <span class="absolute bottom-0.5 right-0.5 text-[9px] bg-white/90 text-[#047857] font-bold px-1 rounded">Sẵn</span>
                </button>
            `;
        } else if (cell.filled) {
            cellsHTML += `
                <button type="button" onclick="tapTenFrameMakeSlot(${idx})"
                    class="item-counted relative aspect-square w-full bg-[#FFFBEB] flex items-center justify-center p-1 sm:p-1.5 cursor-pointer">
                    ${ex.story.svg}
                    <span class="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#FEF08A] border border-[#F59E0B] text-[9px] flex items-center justify-center font-bold text-[#92400E]">✓</span>
                </button>
            `;
        } else {
            cellsHTML += `
                <button type="button" onclick="tapTenFrameMakeSlot(${idx})"
                    class="ex-tenframe-plus aspect-square w-full bg-white hover:bg-[#FFF9FB] active:bg-[#FFE3EC] flex items-center justify-center text-[#CBD5E1] font-bold text-lg sm:text-xl transition">
                    +
                </button>
            `;
        }
    });

    const stageArea = document.getElementById('exerciseStageArea');
    stageArea.innerHTML = `
        <div class="w-full flex flex-col items-center justify-center gap-2 px-1">
            <div class="ex-tenframe-make-header flex items-center gap-2 bg-white border-2 border-[#86EFAC] rounded-2xl px-3 py-1 shadow-sm">
                <span class="text-xl sm:text-2xl">${ex.story.animal}</span>
                <span class="text-xs sm:text-sm font-bold text-[#166534]">Mục tiêu mỗi khung:</span>
                <span class="font-num text-lg sm:text-2xl bg-[#DCFCE7] text-[#15803D] border border-[#4ADE80] px-2.5 py-0.5 rounded-xl leading-none">${ex.targetNum}</span>
            </div>
            <div class="ex-tenframe-make-board w-full max-w-[295px] sm:max-w-[375px] grid grid-cols-5 gap-[3px] bg-[#16A34A] p-[3.5px] rounded-xl shadow-md">
                ${cellsHTML}
            </div>
        </div>
    `;
}

function tapTenFrameMakeSlot(idx) {
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || ex.modeKey !== 'ten_frame_make') return;

    const cell = ex.cells[idx];
    if (!cell) return;

    if (ex.singleAnswerPreview) {
        if (cell.filled) SoundFX.playCountChime(idx + 1);
        return;
    }

    if (cell.locked) {
        SoundFX.playCountChime(idx + 1);
        setFeedback(`💡 Ô này ${ex.story.animalName} đã đặt sẵn rồi! Bé chạm vào dấu "+" ở ô trống để thêm nhé!`, 'normal');
        return;
    }

    cell.filled = !cell.filled;
    const totalFilled = ex.cells.filter(c => c.filled).length;
    SoundFX.playCountChime(Math.max(1, totalFilled));
    renderTenFrameMakeUI();
}

function resetTenFrameMakeCells() {
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || ex.modeKey !== 'ten_frame_make') return;
    ex.cells.forEach(c => {
        if (!c.locked) c.filled = false;
    });
    SoundFX.playCountChime(2);
    renderTenFrameMakeUI();
}

function submitTenFrameMakeAnswer() {
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || ex.modeKey !== 'ten_frame_make') return;

    const totalFilled = ex.cells.filter(c => c.filled).length;
    const added = totalFilled - ex.initialCount;

    if (totalFilled === ex.targetNum) {
        const msg = ex.initialCount > 0
            ? `🌟 Đúng rồi! Đã có ${ex.initialCount}, bé thêm ${added} nữa là đủ ${ex.targetNum} ${ex.story.itemName}!`
            : `🌟 Tuyệt vời! Bé đã xếp đủ ${ex.targetNum} ${ex.story.itemName} vào khung 10 ô!`;
        const voice = ex.initialCount > 0
            ? `Giỏi quá! Có sẵn ${ex.initialCount}, thêm ${added} nữa là đủ ${ex.targetNum}!`
            : `Giỏi quá! Bé đã xếp đủ số ${ex.targetNum}!`;
        completeInteractiveStage(voice, msg);
    } else {
        const diffHint = totalFilled < ex.targetNum
            ? `Đang có ${totalFilled} ${ex.story.itemName}, vẫn còn thiếu để đủ ${ex.targetNum}! Bé thêm vào ô trống nhé!`
            : `Đang có ${totalFilled} ${ex.story.itemName}, nhiều hơn ${ex.targetNum} rồi! Bé chạm bớt đi nhé!`;
        const voiceHint = totalFilled < ex.targetNum
            ? `Chưa đủ ${ex.targetNum} rồi, bé chạm thêm vào ô trống nhé!`
            : `Nhiều hơn ${ex.targetNum} rồi, bé chạm bớt đi nhé!`;
        registerExerciseMistake(`😊 ${diffHint}`, voiceHint, {
            wrongPickLabel: `đặt ${totalFilled}`
        });
    }
}

/* =========================================================================
 * DẠNG 4: TẠO & TÔ ĐỦ SỐ LƯỢNG (CHẬU HOA LESSON 1, TÔ LÁ & CHỌN VẬT LESSON 3)
 * ========================================================================= */
function setupMakeQuantityExercise(currentTask, customBannerMsg, seed) {
    const targetNum = currentTask.num;
    const subTypeIdx = seed % 3; // 0: Trồng hoa vào chậu | 1: Tô màu lá cây | 2: Chọn/khoanh đủ N vật

    if (subTypeIdx === 0) {
        setupFlowerPotSubMode(currentTask, customBannerMsg, targetNum);
    } else if (subTypeIdx === 1) {
        setupColorLeavesSubMode(currentTask, customBannerMsg, targetNum, seed);
    } else {
        setupSelectSubsetSubMode(currentTask, customBannerMsg, targetNum, seed);
    }
}

// --- 4A: Trồng đúng N bông hoa vào chậu mang số N (Lesson 1) ---
function setupFlowerPotSubMode(currentTask, customBannerMsg, targetNum) {
    const isSingle = Boolean(state.singleAnswerMode);
    const speech = isSingle
        ? `Trên chậu cây mang số ${targetNum} đã trồng sẵn đủ ${targetNum} bông hoa xinh. Bé xem qua rồi bấm nút bên dưới để tập viết số ${targetNum} nhé!`
        : `Trên chậu cây có ghi số ${targetNum}. Bé chạm trồng đúng ${targetNum} bông hoa vào chậu rồi bấm Xong nhé!`;
    state.activeExercise = {
        modeKey: 'make_quantity',
        subMode: 'flower_pot',
        usesNumberKeypad: false,
        usesCustomActionBar: true,
        singleAnswerPreview: isSingle,
        targetNum,
        flowerCount: isSingle ? targetNum : 0,
        actionBarHTML: isSingle
            ? buildSingleAnswerConfirmBarHTML(`Đủ ${targetNum} bông hoa — Tập viết số ${targetNum}!`)
            : `
            <div class="ex-action-group flex items-center justify-center gap-2">
                <button type="button" onclick="changePotFlowers(-1)"
                    class="ex-action-btn py-2 px-3 rounded-2xl bg-[#FFF0F5] active:bg-[#FFE3EC] border-2 border-[#FFA6C1] text-[#C9184A] font-bold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-1">
                    ➖ Bớt 1
                </button>
                <button type="button" onclick="changePotFlowers(1)"
                    class="ex-action-btn py-2 px-3.5 rounded-2xl bg-[#FEF3C7] active:bg-[#FDE68A] border-2 border-[#F59E0B] text-[#92400E] font-bold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-1">
                    🌸 Trồng thêm
                </button>
                <button type="button" onclick="submitMakeQuantityAnswer()"
                    class="ex-action-btn btn-candy-green flex-1 max-w-[175px] py-2 px-3 rounded-2xl text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1">
                    <span>✅ Trồng xong!</span>
                </button>
            </div>
        `
    };
    state.currentQuestionSpeech = speech;
    renderFlowerPotUI();
    const banner = isSingle
        ? `👀 Chậu cây mang số ${targetNum} đã trồng mẫu đủ ${targetNum} bông hoa! Bé xem qua rồi bấm nút bên dưới để tập viết nhé!`
        : `🪴 Chậu cây ghi số ${targetNum}! 👆 Bé chạm vào chậu hoặc nút "🌸 Trồng thêm" cho đủ ${targetNum} bông hoa nhé!`;
    setFeedback(customBannerMsg || banner, customBannerMsg ? 'encourage' : 'normal');
}

function renderFlowerPotUI() {
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'flower_pot') return;

    const colors = ['#FF5C8A', '#FBBF24', '#C084FC', '#FB7185', '#38BDF8', '#F97316', '#F472B6', '#A78BFA', '#FB923C', '#EC4899'];
    let flowersSVG = '';
    const count = ex.flowerCount;

    for (let i = 0; i < count; i++) {
        const spread = count === 1 ? 0 : ((i / (count - 1)) - 0.5) * Math.min(150, count * 24);
        const fx = 130 + spread;
        const fy = 46 + (i % 2) * 20;
        const petalCol = colors[i % colors.length];
        flowersSVG += `
            <g class="cursor-pointer" onclick="changePotFlowers(-1); event.stopPropagation();">
                <path d="M 130 128 Q ${(130 + fx) / 2} 92 ${fx} ${fy + 6}" stroke="#16A34A" stroke-width="3.6" fill="none" stroke-linecap="round"/>
                <ellipse cx="${(130 + fx) / 2 - 5}" cy="98" rx="6" ry="3" transform="rotate(-24 ${(130 + fx) / 2 - 5} 98)" fill="#4ADE80"/>
                <g transform="translate(${fx}, ${fy})">
                    <circle cx="0" cy="-8" r="6.5" fill="${petalCol}" stroke="#FFF" stroke-width="1.2"/>
                    <circle cx="7.5" cy="-2.5" r="6.5" fill="${petalCol}" stroke="#FFF" stroke-width="1.2"/>
                    <circle cx="4.8" cy="6.5" r="6.5" fill="${petalCol}" stroke="#FFF" stroke-width="1.2"/>
                    <circle cx="-4.8" cy="6.5" r="6.5" fill="${petalCol}" stroke="#FFF" stroke-width="1.2"/>
                    <circle cx="-7.5" cy="-2.5" r="6.5" fill="${petalCol}" stroke="#FFF" stroke-width="1.2"/>
                    <circle cx="0" cy="0" r="5" fill="#FDE047"/>
                </g>
            </g>
        `;
    }

    const hintGhost = count === 0
        ? `<text x="130" y="68" text-anchor="middle" fill="#9E1F47" font-size="13" font-weight="bold" opacity="0.72">👆 Chạm vào đây để trồng hoa!</text>`
        : '';

    const stageArea = document.getElementById('exerciseStageArea');
    stageArea.innerHTML = `
        <div onclick="changePotFlowers(1)" class="w-full h-full flex items-center justify-center cursor-pointer select-none">
            <svg viewBox="0 0 260 198" class="ex-flower-svg w-full max-w-[290px] sm:max-w-[330px] max-h-[215px] sm:max-h-[250px] overflow-visible drop-shadow-sm">
                ${hintGhost}
                ${flowersSVG}
                <!-- Chậu đất nung gắn nhãn số y hệt Lesson 1 -->
                <ellipse cx="130" cy="128" rx="54" ry="9" fill="#78350F"/>
                <polygon points="74,130 186,130 170,190 90,190" fill="#D97706" stroke="#92400E" stroke-width="2.5" stroke-linejoin="round"/>
                <rect x="68" y="120" width="124" height="13" rx="5" fill="#EA580C" stroke="#9A3412" stroke-width="2.2"/>
                <circle cx="130" cy="160" r="20" fill="#FFFDF9" stroke="#FDE68A" stroke-width="2.5"/>
                <text x="130" y="168" text-anchor="middle" fill="#78350F" font-family="Nunito, sans-serif" font-weight="900" font-size="25">${ex.targetNum}</text>
            </svg>
        </div>
    `;
}

function changePotFlowers(delta) {
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'flower_pot') return;
    if (ex.singleAnswerPreview) {
        SoundFX.playCountChime(Math.max(1, ex.flowerCount));
        return;
    }

    const next = Math.max(0, Math.min(10, ex.flowerCount + delta));
    if (next === ex.flowerCount) return;
    ex.flowerCount = next;
    SoundFX.playCountChime(Math.max(1, next));
    renderFlowerPotUI();
}

// --- 4B: Tô màu lá cây (Lesson 3: Tô 2 màu Vàng + Xanh hoặc 1 màu) ---
function setupColorLeavesSubMode(currentTask, customBannerMsg, targetNum, seed) {
    const isSingle = Boolean(state.singleAnswerMode);
    const totalLeaves = Math.min(12, Math.max(6, targetNum + 2));
    const twoColors = targetNum >= 3;
    let needYellow = targetNum;
    let needGreen = 0;

    if (twoColors) {
        needYellow = Math.max(1, Math.min(targetNum - 1, Math.floor(targetNum / 2) + (seed % 2 === 0 ? 0 : 1)));
        if (needYellow >= targetNum) needYellow = targetNum - 1;
        needGreen = targetNum - needYellow;
    }

    const leaves = Array.from({ length: totalLeaves }, (_, idx) => {
        if (!isSingle) return 'none';
        if (idx < needYellow) return 'yellow';
        if (idx < needYellow + needGreen) return 'green';
        return 'none';
    });

    const speech = isSingle
        ? (twoColors
            ? `Đã tô mẫu ${needYellow} chiếc lá vàng và ${needGreen} chiếc lá xanh, tổng cộng là ${targetNum} chiếc lá. Bé xem qua rồi bấm nút bên dưới để tập viết số ${targetNum} nhé!`
            : `Đã tô mẫu đủ ${targetNum} chiếc lá màu vàng. Bé xem qua rồi bấm nút bên dưới để tập viết số ${targetNum} nhé!`)
        : (twoColors
            ? `Bé hãy tô màu ${needYellow} chiếc lá màu vàng và ${needGreen} chiếc lá màu xanh lá, tổng cộng là ${targetNum} chiếc lá nhé!`
            : `Bé hãy chạm tô màu vàng cho đúng ${targetNum} chiếc lá rồi bấm Tô xong nhé!`);

    state.activeExercise = {
        modeKey: 'make_quantity',
        subMode: 'color_leaves',
        usesNumberKeypad: false,
        usesCustomActionBar: true,
        singleAnswerPreview: isSingle,
        targetNum,
        twoColors,
        needYellow,
        needGreen,
        activeBrush: 'yellow',
        leaves,
        actionBarHTML: isSingle
            ? buildSingleAnswerConfirmBarHTML(`Đủ ${targetNum} chiếc lá — Tập viết số ${targetNum}!`)
            : buildLeavesActionBarHTML(twoColors, needYellow, needGreen, 'yellow')
    };
    state.currentQuestionSpeech = speech;

    renderColorLeavesUI();
    const banner = isSingle
        ? (twoColors
            ? `👀 Đã tô mẫu ${needYellow} lá VÀNG 🟡 + ${needGreen} lá XANH 🟢 = ${targetNum} lá! Bé xem qua rồi bấm nút bên dưới để tập viết số ${targetNum} nhé!`
            : `👀 Đã tô mẫu đúng ${targetNum} chiếc lá VÀNG 🟡! Bé xem qua rồi bấm nút bên dưới để tập viết số ${targetNum} nhé!`)
        : (twoColors
            ? `🍃 Tô ${needYellow} lá VÀNG 🟡 và ${needGreen} lá XANH 🟢 (tổng ${targetNum} lá), rồi bấm Tô xong nhé!`
            : `🍃 Bé chạm tô màu VÀNG 🟡 cho đúng ${targetNum} chiếc lá nhé!`);
    setFeedback(customBannerMsg || banner, customBannerMsg ? 'encourage' : 'normal');
}

function buildLeavesActionBarHTML(twoColors, needYellow, needGreen, activeBrush) {
    if (!twoColors) {
        return `
            <div class="ex-action-group flex items-center justify-center gap-2.5">
                <button type="button" onclick="clearAllColoredLeaves()"
                    class="ex-action-btn py-2 px-3 rounded-2xl bg-[#FFF7ED] border-2 border-[#FDBA74] text-[#C2410C] font-bold text-xs sm:text-sm flex items-center justify-center gap-1">
                    🔄 Tẩy trắng
                </button>
                <button type="button" onclick="submitMakeQuantityAnswer()"
                    class="ex-action-btn btn-candy-green flex-1 max-w-[210px] py-2 px-4 rounded-2xl text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1">
                    ✅ Tô xong!
                </button>
            </div>
        `;
    }
    const yActive = activeBrush === 'yellow'
        ? 'ring-2 ring-[#D97706] bg-[#FEF08A] border-[#CA8A04] scale-105'
        : 'bg-white border-[#FDE047] opacity-80';
    const gActive = activeBrush === 'green'
        ? 'ring-2 ring-[#15803D] bg-[#BBF7D0] border-[#16A34A] scale-105'
        : 'bg-white border-[#86EFAC] opacity-80';

    return `
        <div class="ex-action-group flex items-center justify-center gap-1.5 sm:gap-2.5">
            <button type="button" onclick="selectLeafBrush('yellow')"
                class="ex-action-btn ${yActive} py-1.5 px-2.5 rounded-2xl border-2 text-[#854D0E] font-bold text-xs sm:text-sm flex items-center justify-center gap-1 transition">
                <span>🟡</span><span>Vàng: ${needYellow}</span>
            </button>
            <button type="button" onclick="selectLeafBrush('green')"
                class="ex-action-btn ${gActive} py-1.5 px-2.5 rounded-2xl border-2 text-[#14532D] font-bold text-xs sm:text-sm flex items-center justify-center gap-1 transition">
                <span>🟢</span><span>Xanh: ${needGreen}</span>
            </button>
            <button type="button" onclick="submitMakeQuantityAnswer()"
                class="ex-action-btn btn-candy-green flex-1 max-w-[150px] py-2 px-3 rounded-2xl text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1">
                ✅ Tô xong!
            </button>
        </div>
    `;
}

function selectLeafBrush(brushColor) {
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'color_leaves') return;
    ex.activeBrush = brushColor;
    const actionSec = document.getElementById('customActionSection');
    if (actionSec) {
        actionSec.innerHTML = buildLeavesActionBarHTML(ex.twoColors, ex.needYellow, ex.needGreen, ex.activeBrush);
    }
    SoundFX.playCountChime(brushColor === 'yellow' ? 4 : 6);
}

function clearAllColoredLeaves() {
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'color_leaves') return;
    ex.leaves = ex.leaves.map(() => 'none');
    SoundFX.playCountChime(2);
    renderColorLeavesUI();
}

function tapLeafToColor(idx) {
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'color_leaves') return;
    if (ex.singleAnswerPreview) {
        if (ex.leaves[idx] !== 'none') SoundFX.playCountChime(idx + 1);
        return;
    }

    const brush = ex.twoColors ? ex.activeBrush : 'yellow';
    ex.leaves[idx] = ex.leaves[idx] === brush ? 'none' : brush;

    const paintedTotal = ex.leaves.filter(c => c !== 'none').length;
    SoundFX.playCountChime(Math.max(1, paintedTotal));
    renderColorLeavesUI();
}

function renderColorLeavesUI() {
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'color_leaves') return;

    let leavesHTML = '';
    ex.leaves.forEach((col, idx) => {
        let fill = '#FFFFFF';
        let stroke = '#94A3B8';
        let vein = '#CBD5E1';
        if (col === 'yellow') {
            fill = '#FDE047';
            stroke = '#CA8A04';
            vein = '#D97706';
        } else if (col === 'green') {
            fill = '#4ADE80';
            stroke = '#15803D';
            vein = '#166534';
        }

        const leafDensity = ex.leaves.length > 8 ? 'many' : 'few';
        const sizeCls = ex.leaves.length > 8 ? 'w-11 h-12 sm:w-14 sm:h-[60px]' : 'w-[52px] h-14 sm:w-16 sm:h-16';
        leavesHTML += `
            <button type="button" data-density="${leafDensity}" onclick="tapLeafToColor(${idx})"
                class="ex-leaf-btn ${sizeCls} p-1 rounded-2xl bg-white/85 border-2 ${col !== 'none' ? 'border-[#FFB703] shadow-md scale-105' : 'border-[#E2E8F0]'} transition active:scale-95 flex items-center justify-center">
                <svg viewBox="0 0 40 46" class="w-full h-full">
                    <path d="M20 4 C34 14 35 31 20 39 C5 31 6 14 20 4 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
                    <line x1="20" y1="9" x2="20" y2="43" stroke="${vein}" stroke-width="2" stroke-linecap="round"/>
                    <path d="M20 18 L13 14 M20 24 L27 19 M20 30 L13 26" stroke="${vein}" stroke-width="1.6" stroke-linecap="round"/>
                </svg>
            </button>
        `;
    });

    const stageArea = document.getElementById('exerciseStageArea');
    stageArea.innerHTML = `
        <div class="w-full flex flex-col items-center justify-center gap-2 px-1">
            <div class="ex-leaves-grid flex flex-wrap items-center justify-center gap-2 max-w-[330px] sm:max-w-[430px]">
                ${leavesHTML}
            </div>
        </div>
    `;
}

// --- 4C: Chọn / Đánh dấu đúng N vật từ tập hợp lớn (Lesson 3 Xe tải, Thuyền & Lesson 6 Bó rau) ---
function setupSelectSubsetSubMode(currentTask, customBannerMsg, targetNum, seed) {
    const isSingle = Boolean(state.singleAnswerMode);
    const poolTheme = SELECTABLE_POOL_THEMES[seed % SELECTABLE_POOL_THEMES.length];
    const totalItems = Math.min(12, Math.max(targetNum + 2, 5));
    const selected = Array.from({ length: totalItems }, (_, idx) => isSingle ? idx < targetNum : false);

    const speech = isSingle
        ? `Đã đánh dấu mẫu đúng ${targetNum} ${poolTheme.name}. Bé xem qua rồi bấm nút bên dưới để tập viết số ${targetNum} nhé!`
        : `Bé hãy chạm chọn đúng ${targetNum} ${poolTheme.name} rồi bấm Chọn xong nhé!`;
    state.activeExercise = {
        modeKey: 'make_quantity',
        subMode: 'select_subset',
        usesNumberKeypad: false,
        usesCustomActionBar: true,
        singleAnswerPreview: isSingle,
        targetNum,
        poolTheme,
        selected,
        actionBarHTML: isSingle
            ? buildSingleAnswerConfirmBarHTML(`Đủ ${targetNum} ${poolTheme.unit} — Tập viết số ${targetNum}!`)
            : `
            <div class="ex-action-group flex items-center justify-center gap-2.5">
                <button type="button" onclick="resetSubsetSelection()"
                    class="ex-action-btn py-2 px-3 rounded-2xl bg-[#FFF7ED] border-2 border-[#FDBA74] text-[#C2410C] font-bold text-xs sm:text-sm flex items-center justify-center gap-1">
                    🔄 Bỏ chọn
                </button>
                <button type="button" onclick="submitMakeQuantityAnswer()"
                    class="ex-action-btn btn-candy-green flex-1 max-w-[220px] py-2 px-4 rounded-2xl text-white font-bold text-xs sm:text-base flex items-center justify-center gap-1">
                    ✅ Chọn xong!
                </button>
            </div>
        `
    };
    state.currentQuestionSpeech = speech;

    renderSelectSubsetUI();
    const banner = isSingle
        ? `👀 Đã chọn mẫu đúng ${targetNum} ${poolTheme.name}! Bé xem qua rồi bấm nút bên dưới để tập viết số ${targetNum} nhé!`
        : `🎯 Cần chọn đúng ${targetNum} ${poolTheme.name}! 👆 Chạm vào từng hình để đánh dấu nhé!`;
    setFeedback(customBannerMsg || banner, customBannerMsg ? 'encourage' : 'normal');
}

function toggleSubsetItem(idx) {
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'select_subset') return;
    if (ex.singleAnswerPreview) {
        if (ex.selected[idx]) SoundFX.playCountChime(idx + 1);
        return;
    }

    ex.selected[idx] = !ex.selected[idx];
    const cnt = ex.selected.filter(Boolean).length;
    SoundFX.playCountChime(Math.max(1, cnt));
    renderSelectSubsetUI();
}

function resetSubsetSelection() {
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'select_subset') return;
    ex.selected = ex.selected.map(() => false);
    SoundFX.playCountChime(2);
    renderSelectSubsetUI();
}

function renderSelectSubsetUI() {
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'select_subset') return;

    const subsetDensity = ex.selected.length > 8 ? 'many' : 'few';
    const itemSize = ex.selected.length > 8 ? 'w-12 h-11 sm:w-14 sm:h-[52px]' : 'w-14 h-12 sm:w-16 sm:h-14';
    let itemsHTML = '';
    ex.selected.forEach((isSel, idx) => {
        itemsHTML += `
            <button type="button" data-density="${subsetDensity}" onclick="toggleSubsetItem(${idx})"
                class="ex-subset-item relative ${itemSize} p-1.5 rounded-2xl transition transform active:scale-95 flex items-center justify-center ${
                    isSel
                        ? 'bg-[#ECFDF5] border-[3px] border-[#10B981] shadow-md scale-105'
                        : 'bg-white border-2 border-[#E2E8F0] opacity-85'
                }">
                ${ex.poolTheme.svg}
                ${isSel ? `<span class="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#10B981] text-white text-[11px] font-bold flex items-center justify-center shadow">✓</span>` : ''}
            </button>
        `;
    });

    const stageArea = document.getElementById('exerciseStageArea');
    stageArea.innerHTML = `
        <div class="ex-subset-wrap w-full flex items-center justify-center gap-3 sm:gap-4 px-1">
            <div class="ex-subset-badge shrink-0 w-14 h-16 sm:w-[72px] sm:h-20 rounded-2xl bg-gradient-to-b from-[#DBEAFE] to-[#BFDBFE] border-[3px] border-[#3B82F6] shadow-md flex flex-col items-center justify-center px-2">
                <span class="ex-subset-badge-label text-[9px] sm:text-[10px] font-bold text-[#1E40AF]">Chọn đủ</span>
                <span class="ex-subset-badge-num font-num text-3xl sm:text-4xl text-[#1D4ED8] leading-none">${ex.targetNum}</span>
            </div>
            <div class="ex-subset-grid flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 max-w-[255px] sm:max-w-[360px]">
                ${itemsHTML}
            </div>
        </div>
    `;
}

function submitMakeQuantityAnswer() {
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || ex.modeKey !== 'make_quantity') return;

    if (ex.subMode === 'flower_pot') {
        if (ex.flowerCount === ex.targetNum) {
            completeInteractiveStage(
                `Đúng rồi! Bé đã trồng đủ ${ex.targetNum} bông hoa xinh!`,
                `🌸 Xuất sắc! Bé đã trồng đúng ${ex.targetNum} bông hoa vào chậu!`
            );
        } else {
            const hint = ex.flowerCount < ex.targetNum
                ? `Mới có ${ex.flowerCount} bông hoa thôi, chậu cần ${ex.targetNum} bông cơ!`
                : `Đang có ${ex.flowerCount} bông hoa, nhiều hơn số ${ex.targetNum} trên chậu rồi!`;
            registerExerciseMistake(`🪴 ${hint}`, hint, {
                wrongPickLabel: `trồng ${ex.flowerCount}`
            });
        }
        return;
    }

    if (ex.subMode === 'color_leaves') {
        const yCnt = ex.leaves.filter(c => c === 'yellow').length;
        const gCnt = ex.leaves.filter(c => c === 'green').length;

        if (!ex.twoColors) {
            if (yCnt === ex.targetNum) {
                completeInteractiveStage(
                    `Giỏi quá! Bé đã tô đúng ${ex.targetNum} chiếc lá màu vàng!`,
                    `🍃 Tuyệt vời! Đúng ${ex.targetNum} chiếc lá màu vàng rồi!`
                );
            } else {
                const hint = `Đang có ${yCnt} lá màu vàng, mình cần tô đúng ${ex.targetNum} chiếc lá nhé!`;
                registerExerciseMistake(`🍃 ${hint}`, hint, {
                    wrongPickLabel: `tô ${yCnt} lá`
                });
            }
        } else {
            if (yCnt === ex.needYellow && gCnt === ex.needGreen) {
                completeInteractiveStage(
                    `Xuất sắc! ${ex.needYellow} lá vàng và ${ex.needGreen} lá xanh, tất cả là ${ex.targetNum} chiếc lá!`,
                    `🍃 Chuẩn luôn! ${ex.needYellow} lá vàng + ${ex.needGreen} lá xanh = ${ex.targetNum} chiếc lá!`
                );
            } else {
                const hint = `Hiện có ${yCnt} lá vàng và ${gCnt} lá xanh. Mình cần ${ex.needYellow} lá vàng và ${ex.needGreen} lá xanh nhé!`;
                registerExerciseMistake(`🎨 ${hint}`, hint, {
                    wrongPickLabel: `${yCnt} vàng, ${gCnt} xanh`
                });
            }
        }
        return;
    }

    if (ex.subMode === 'select_subset') {
        const selCnt = ex.selected.filter(Boolean).length;
        if (selCnt === ex.targetNum) {
            completeInteractiveStage(
                `Đúng rồi! Bé đã chọn chuẩn ${ex.targetNum} ${ex.poolTheme.name}!`,
                `🎯 Giỏi quá! Đúng ${ex.targetNum} ${ex.poolTheme.name} rồi!`
            );
        } else {
            const hint = selCnt < ex.targetNum
                ? `Bé mới chọn ${selCnt} ${ex.poolTheme.unit}, cần chọn đủ ${ex.targetNum} nhé!`
                : `Bé đã chọn ${selCnt} ${ex.poolTheme.unit}, dư mất rồi! Mình chỉ chọn ${ex.targetNum} thôi nhé!`;
            registerExerciseMistake(`😊 ${hint}`, hint, {
                wrongPickLabel: `chọn ${selCnt}`
            });
        }
    }
}

/* =========================================================================
 * DẠNG 5: TÌM & ĐẾM CHI TIẾT TRONG TRANH (SCENE COUNT — L1, L3, L6, L9, L17, L35)
 * ========================================================================= */
function setupSceneCountExercise(currentTask, customBannerMsg, seed) {
    const rawNum = Math.max(1, Math.min(11, Number(currentTask.num) || 1));
    // Nếu đang ở Chặng 3/5 hoặc số > 10 -> ưu tiên tranh Safari / Vườn táo / Nông trại
    let sceneIdx = seed % 7;
    if (rawNum > 10) sceneIdx = (seed % 2 === 0) ? 5 : 6;
    else if (currentTask.stageId === 'u1_s3') sceneIdx = (seed % 2 === 0) ? 5 : 4;
    else if (currentTask.stageId === 'u1_s5') sceneIdx = 6;

    const targetNum = sceneIdx <= 3 ? Math.min(10, rawNum) : rawNum;

    let sceneTitle = '';
    let targetItemName = '';
    let distractorName = '';
    let sceneSVG = '';

    if (sceneIdx === 4) {
        // Nông trại vùng quê (In the Country — Lesson 9, Book p.18): Đếm chú vịt vàng (tối đa 11)
        targetItemName = 'chú vịt vàng ở nông trại';
        distractorName = 'đụn rơm vàng';
        sceneTitle = '🌾 Nông trại vùng quê (L9)';
        const duckCoords = [
            [64, 152], [108, 166], [154, 148], [198, 168], [244, 150],
            [284, 168], [86, 126], [136, 178], [222, 130], [268, 130], [176, 126]
        ];
        let ducksSVG = '';
        for (let i = 0; i < targetNum; i++) {
            const [dx, dy] = duckCoords[i];
            ducksSVG += `
                <g id="sceneTarget_${i + 1}" data-counted="0" onclick="tapSceneTarget(${i + 1}, event)" class="cursor-pointer">
                    <circle id="sceneRing_${i + 1}" cx="${dx}" cy="${dy}" r="14" fill="none" stroke="#F59E0B" stroke-width="2.8" opacity="0"/>
                    <ellipse cx="${dx}" cy="${dy + 3}" rx="9" ry="6" fill="#FACC15" stroke="#CA8A04" stroke-width="1.3"/>
                    <circle cx="${dx + 7}" cy="${dy - 3}" r="4.8" fill="#FDE047" stroke="#CA8A04" stroke-width="1.2"/>
                    <polygon points="${dx + 11},${dy - 4} ${dx + 16},${dy - 2} ${dx + 11},${dy}" fill="#F97316"/>
                    <circle cx="${dx + 8}" cy="${dy - 4}" r="1" fill="#1E293B"/>
                </g>
            `;
        }
        sceneSVG = `
            <svg viewBox="0 0 330 205" class="w-full h-full rounded-2xl border-2 border-[#FDE68A] shadow-sm bg-gradient-to-b from-[#BAE6FD] via-[#E0F2FE] to-[#86EFAC]">
                <circle cx="285" cy="34" r="18" fill="#FDE047"/>
                <!-- Chuồng bò đỏ nông trại -->
                <rect x="26" y="46" width="84" height="62" fill="#EF4444" stroke="#991B1B" stroke-width="2.2"/>
                <polygon points="18,48 68,18 118,48" fill="#B91C1C" stroke="#7F1D1D" stroke-width="2.2"/>
                <rect x="52" y="72" width="32" height="36" fill="#FEF2F2" stroke="#991B1B" stroke-width="2"/>
                <line x1="52" y1="72" x2="84" y2="108" stroke="#991B1B" stroke-width="2"/>
                <line x1="84" y1="72" x2="52" y2="108" stroke="#991B1B" stroke-width="2"/>
                <!-- Đồi cỏ & Ao nước -->
                <rect x="0" y="106" width="330" height="99" fill="#4ADE80"/>
                <ellipse cx="176" cy="156" rx="126" ry="38" fill="#7DD3FC" stroke="#38BDF8" stroke-width="2.5"/>
                <!-- Đụn rơm gây nhiễu -->
                <g onclick="tapSceneDistractor('${distractorName}', '${targetItemName}', event)" class="cursor-pointer">
                    <ellipse cx="222" cy="98" rx="22" ry="14" fill="#F59E0B" stroke="#B45309" stroke-width="1.8"/>
                    <ellipse cx="264" cy="100" rx="18" ry="12" fill="#F59E0B" stroke="#B45309" stroke-width="1.8"/>
                </g>
                ${ducksSVG}
            </svg>
        `;
    } else if (sceneIdx === 5) {
        // Thảo nguyên Safari (On Safari — Lesson 17, Book p.31): Đếm chú hươu cao cổ / sư tử con (tối đa 11)
        targetItemName = 'chú sư tử con trên thảo nguyên';
        distractorName = 'cây keo châu Phi';
        sceneTitle = '🦁 Thảo nguyên Safari (L17)';
        const lionCoords = [
            [56, 150], [98, 134], [142, 160], [186, 138], [230, 158],
            [274, 140], [74, 176], [122, 118], [208, 176], [254, 174], [164, 118]
        ];
        let lionsSVG = '';
        for (let i = 0; i < targetNum; i++) {
            const [lx, ly] = lionCoords[i];
            lionsSVG += `
                <g id="sceneTarget_${i + 1}" data-counted="0" onclick="tapSceneTarget(${i + 1}, event)" class="cursor-pointer">
                    <circle id="sceneRing_${i + 1}" cx="${lx}" cy="${ly}" r="15" fill="none" stroke="#EF4444" stroke-width="2.8" opacity="0"/>
                    <circle cx="${lx}" cy="${ly}" r="10.5" fill="#D97706"/>
                    <circle cx="${lx}" cy="${ly}" r="7.2" fill="#FCD34D"/>
                    <circle cx="${lx - 5}" cy="${ly - 7}" r="2.8" fill="#F59E0B"/>
                    <circle cx="${lx + 5}" cy="${ly - 7}" r="2.8" fill="#F59E0B"/>
                    <circle cx="${lx - 2.4}" cy="${ly - 1}" r="1.2" fill="#1E293B"/>
                    <circle cx="${lx + 2.4}" cy="${ly - 1}" r="1.2" fill="#1E293B"/>
                    <polygon points="${lx - 2},${ly + 1.5} ${lx + 2},${ly + 1.5} ${lx},${ly + 3.8}" fill="#92400E"/>
                </g>
            `;
        }
        sceneSVG = `
            <svg viewBox="0 0 330 205" class="w-full h-full rounded-2xl border-2 border-[#FDBA74] shadow-sm bg-gradient-to-b from-[#FFEDD5] via-[#FEF3C7] to-[#FDE68A]">
                <circle cx="268" cy="42" r="24" fill="#FB923C" opacity="0.85"/>
                <path d="M 0 112 Q 165 86 330 112 L 330 205 L 0 205 Z" fill="#D9F99D" stroke="#A3E635" stroke-width="2"/>
                <!-- Cây keo Safari gây nhiễu -->
                <g onclick="tapSceneDistractor('${distractorName}', '${targetItemName}', event)" class="cursor-pointer">
                    <rect x="44" y="56" width="8" height="46" fill="#78350F"/>
                    <ellipse cx="48" cy="52" rx="34" ry="12" fill="#15803D"/>
                    <rect x="278" y="64" width="7" height="40" fill="#78350F"/>
                    <ellipse cx="282" cy="60" rx="28" ry="10" fill="#16A34A"/>
                </g>
                ${lionsSVG}
            </svg>
        `;
    } else if (sceneIdx === 6) {
        // Vườn táo Antonio (Lesson 35, Book p.67): Đếm quả táo đỏ trên cây (tối đa 11)
        targetItemName = 'quả táo đỏ trên cây';
        distractorName = 'chú bướm vàng';
        sceneTitle = '🍎 Vườn táo của Antonio (L35)';
        const appleCoords = [
            [118, 72], [156, 56], [196, 68], [228, 92], [102, 102],
            [144, 96], [182, 100], [216, 124], [128, 126], [168, 126], [164, 78]
        ];
        let applesSVG = '';
        for (let i = 0; i < targetNum; i++) {
            const [ax, ay] = appleCoords[i];
            applesSVG += `
                <g id="sceneTarget_${i + 1}" data-counted="0" onclick="tapSceneTarget(${i + 1}, event)" class="cursor-pointer">
                    <circle id="sceneRing_${i + 1}" cx="${ax}" cy="${ay}" r="13" fill="none" stroke="#FDE047" stroke-width="3" opacity="0"/>
                    <circle cx="${ax}" cy="${ay}" r="8.5" fill="#EF4444" stroke="#991B1B" stroke-width="1.3"/>
                    <path d="M ${ax} ${ay - 8} Q ${ax + 3} ${ay - 12} ${ax + 6} ${ay - 10}" stroke="#4D7C0F" stroke-width="2" fill="none"/>
                    <circle cx="${ax - 3}" cy="${ay - 2}" r="2" fill="#FCA5A5" opacity="0.8"/>
                </g>
            `;
        }
        sceneSVG = `
            <svg viewBox="0 0 330 205" class="w-full h-full rounded-2xl border-2 border-[#86EFAC] shadow-sm bg-gradient-to-b from-[#E0F2FE] to-[#DCFCE7]">
                <rect x="0" y="168" width="330" height="37" fill="#4ADE80"/>
                <!-- Thân cây táo lớn -->
                <rect x="148" y="122" width="34" height="58" rx="6" fill="#92400E" stroke="#78350F" stroke-width="2"/>
                <circle cx="122" cy="96" r="46" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
                <circle cx="206" cy="98" r="46" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
                <circle cx="165" cy="72" r="52" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
                <circle cx="165" cy="96" r="48" fill="#22C55E"/>
                <!-- Bướm vàng gây nhiễu -->
                <g onclick="tapSceneDistractor('${distractorName}', '${targetItemName}', event)" class="cursor-pointer">
                    <ellipse cx="46" cy="56" rx="8" ry="5" fill="#FDE047" stroke="#CA8A04" stroke-width="1.2"/>
                    <ellipse cx="56" cy="56" rx="8" ry="5" fill="#FDE047" stroke="#CA8A04" stroke-width="1.2"/>
                    <ellipse cx="282" cy="64" rx="7" ry="4.5" fill="#FDE047" stroke="#CA8A04" stroke-width="1.2"/>
                    <ellipse cx="290" cy="64" rx="7" ry="4.5" fill="#FDE047" stroke="#CA8A04" stroke-width="1.2"/>
                </g>
                ${applesSVG}
            </svg>
        `;
    } else if (sceneIdx === 0) {
        // Ngôi nhà cổ tích của Rosie (Lesson 6): Đếm chú chim đỏ (xen lẫn hoa tím)
        targetItemName = 'chú chim đỏ';
        distractorName = 'khóm hoa tím';
        sceneTitle = '🏡 Ngôi nhà của Rosie';
        const birdCoords = [
            [95, 50], [135, 38], [178, 46], [220, 56], [62, 118],
            [268, 115], [52, 174], [285, 172], [156, 26], [248, 72]
        ];
        let birdsSVG = '';
        for (let i = 0; i < targetNum; i++) {
            const [bx, by] = birdCoords[i];
            birdsSVG += `
                <g id="sceneTarget_${i + 1}" data-counted="0" onclick="tapSceneTarget(${i + 1}, event)" class="cursor-pointer">
                    <circle id="sceneRing_${i + 1}" cx="${bx}" cy="${by}" r="14" fill="none" stroke="#FBBF24" stroke-width="2.5" opacity="0"/>
                    <ellipse cx="${bx}" cy="${by + 2}" rx="8" ry="5.5" fill="#EF4444" stroke="#991B1B" stroke-width="1.2"/>
                    <circle cx="${bx + 6}" cy="${by - 2}" r="4.5" fill="#DC2626"/>
                    <polygon points="${bx + 10},${by - 3} ${bx + 14},${by - 1} ${bx + 10},${by + 1}" fill="#FBBF24"/>
                    <polygon points="${bx - 7},${by + 2} ${bx - 13},${by - 2} ${bx - 12},${by + 5}" fill="#B91C1C"/>
                    <circle cx="${bx + 7}" cy="${by - 3}" r="1" fill="#FFF"/>
                </g>
            `;
        }
        sceneSVG = `
            <svg viewBox="0 0 330 205" class="w-full h-full rounded-2xl border-2 border-[#BAE6FD] shadow-sm bg-gradient-to-b from-[#E0F2FE] via-[#F0FDF4] to-[#BBF7D0]">
                <!-- Cây thông nền -->
                <polygon points="36,80 12,175 60,175" fill="#22C55E"/>
                <polygon points="295,76 268,175 322,175" fill="#16A34A"/>
                <!-- Thân nhà Rosie -->
                <rect x="92" y="82" width="146" height="102" fill="#FEF3C7" stroke="#92400E" stroke-width="2.5"/>
                <line x1="165" y1="82" x2="165" y2="132" stroke="#92400E" stroke-width="4"/>
                <line x1="92" y1="132" x2="238" y2="132" stroke="#92400E" stroke-width="4"/>
                <!-- Ống khói & Mái ngói nâu -->
                <rect x="206" y="34" width="18" height="36" fill="#B45309" stroke="#78350F" stroke-width="2"/>
                <polygon points="78,84 165,28 252,84" fill="#9A3412" stroke="#7C2D12" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Cửa sổ & Cửa gỗ -->
                <rect x="112" y="94" width="26" height="26" rx="2" fill="#BAE6FD" stroke="#78350F" stroke-width="2.2"/>
                <rect x="192" y="94" width="26" height="26" rx="2" fill="#BAE6FD" stroke="#78350F" stroke-width="2.2"/>
                <rect x="112" y="144" width="26" height="24" rx="2" fill="#BAE6FD" stroke="#78350F" stroke-width="2.2"/>
                <rect x="182" y="140" width="32" height="44" rx="3" fill="#D97706" stroke="#78350F" stroke-width="2.2"/>
                <circle cx="208" cy="164" r="2.2" fill="#FEF08A"/>
                <!-- Chi tiết gây nhiễu: Khóm hoa tím bên cửa -->
                <g onclick="tapSceneDistractor('${distractorName}', '${targetItemName}', event)" class="cursor-pointer">
                    <circle cx="166" cy="152" r="8" fill="#A855F7"/><circle cx="172" cy="156" r="6" fill="#C084FC"/>
                    <circle cx="226" cy="152" r="8" fill="#A855F7"/><circle cx="231" cy="156" r="6" fill="#C084FC"/>
                </g>
                <!-- Thảm cỏ -->
                <rect x="0" y="183" width="330" height="22" fill="#4ADE80"/>
                ${birdsSVG}
            </svg>
        `;
    } else if (sceneIdx === 1) {
        // Ngọn đồi xanh (Lesson 1): Đếm chú cừu trắng (xen lẫn thỏ trắng trên đồi)
        targetItemName = 'chú cừu trắng';
        distractorName = 'bạn thỏ tai dài';
        sceneTitle = '⛰️ Ngọn đồi xanh mát';
        const sheepCoords = [
            [62, 152], [116, 128], [174, 146], [232, 126], [278, 156],
            [92, 174], [150, 178], [212, 174], [146, 102], [254, 106]
        ];
        let sheepSVG = '';
        for (let i = 0; i < targetNum; i++) {
            const [sx, sy] = sheepCoords[i];
            sheepSVG += `
                <g id="sceneTarget_${i + 1}" data-counted="0" onclick="tapSceneTarget(${i + 1}, event)" class="cursor-pointer">
                    <circle id="sceneRing_${i + 1}" cx="${sx}" cy="${sy}" r="16" fill="none" stroke="#FBBF24" stroke-width="2.8" opacity="0"/>
                    <line x1="${sx - 5}" y1="${sy + 6}" x2="${sx - 5}" y2="${sy + 13}" stroke="#1E293B" stroke-width="2.2"/>
                    <line x1="${sx + 5}" y1="${sy + 6}" x2="${sx + 5}" y2="${sy + 13}" stroke="#1E293B" stroke-width="2.2"/>
                    <ellipse cx="${sx}" cy="${sy}" rx="11" ry="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
                    <circle cx="${sx - 6}" cy="${sy - 2}" r="5" fill="#FFFFFF"/>
                    <circle cx="${sx + 5}" cy="${sy - 3}" r="5" fill="#FFFFFF"/>
                    <circle cx="${sx + 10}" cy="${sy - 1}" r="4.8" fill="#334155"/>
                    <circle cx="${sx + 11.5}" cy="${sy - 2}" r="1" fill="#FFF"/>
                </g>
            `;
        }
        sceneSVG = `
            <svg viewBox="0 0 330 205" class="w-full h-full rounded-2xl border-2 border-[#86EFAC] shadow-sm bg-gradient-to-b from-[#BAE6FD] to-[#E0F2FE]">
                <!-- Mây trắng -->
                <ellipse cx="68" cy="30" rx="26" ry="10" fill="#FFF"/>
                <ellipse cx="255" cy="28" rx="28" ry="11" fill="#FFF"/>
                <!-- Đồi xanh -->
                <path d="M -10 195 Q 165 28 340 195 L 340 210 L -10 210 Z" fill="#4ADE80" stroke="#16A34A" stroke-width="2"/>
                <!-- Hai bạn thỏ tai dài trên đỉnh đồi (gây nhiễu) -->
                <g onclick="tapSceneDistractor('${distractorName}', '${targetItemName}', event)" class="cursor-pointer">
                    <ellipse cx="184" cy="83" rx="2.2" ry="6.5" fill="#FFF" stroke="#94A3B8" stroke-width="1"/>
                    <ellipse cx="188" cy="83" rx="2.2" ry="6.5" fill="#FFF" stroke="#94A3B8" stroke-width="1"/>
                    <circle cx="186" cy="92" r="6" fill="#FFF" stroke="#94A3B8" stroke-width="1.2"/>
                    <ellipse cx="42" cy="120" rx="2.2" ry="6" fill="#FFF" stroke="#94A3B8" stroke-width="1"/>
                    <ellipse cx="46" cy="120" rx="2.2" ry="6" fill="#FFF" stroke="#94A3B8" stroke-width="1"/>
                    <circle cx="44" cy="128" r="5.5" fill="#FFF" stroke="#94A3B8" stroke-width="1.2"/>
                </g>
                ${sheepSVG}
            </svg>
        `;
    } else if (sceneIdx === 2) {
        // Chú cá xanh có sọc vàng (Lesson 3: "How many yellow stripes does the fish have?")
        targetItemName = 'sọc màu vàng trên mình cá';
        distractorName = 'bong bóng nước';
        sceneTitle = '🐟 Chú cá vằn vàng';
        let stripesSVG = '';
        const startX = 96;
        const endX = 216;
        for (let i = 0; i < targetNum; i++) {
            const t = targetNum === 1 ? 0.5 : i / (targetNum - 1);
            const sx = startX + t * (endX - startX);
            const distMid = Math.abs(t - 0.45);
            const halfH = Math.max(15, 36 - distMid * 34);
            stripesSVG += `
                <g id="sceneTarget_${i + 1}" data-counted="0" onclick="tapSceneTarget(${i + 1}, event)" class="cursor-pointer">
                    <path d="M ${sx} ${105 - halfH} Q ${sx + 5} 105 ${sx} ${105 + halfH}"
                        stroke="#FDE047" stroke-width="${targetNum >= 8 ? 6.5 : 9}" stroke-linecap="round" fill="none"/>
                    <circle id="sceneRing_${i + 1}" cx="${sx + 2}" cy="${105 - halfH - 7}" r="6" fill="#FBBF24" stroke="#FFF" stroke-width="1.5" opacity="0"/>
                </g>
            `;
        }
        sceneSVG = `
            <svg viewBox="0 0 330 205" class="w-full h-full rounded-2xl border-2 border-[#7DD3FC] shadow-sm bg-gradient-to-b from-[#E0F2FE] to-[#BAE6FD]">
                <!-- Rong biển & Bong bóng nước -->
                <path d="M 30 205 Q 22 170 34 145 Q 42 125 28 105" stroke="#22C55E" stroke-width="6" fill="none" stroke-linecap="round"/>
                <path d="M 300 205 Q 310 172 296 148" stroke="#16A34A" stroke-width="6" fill="none" stroke-linecap="round"/>
                <g onclick="tapSceneDistractor('${distractorName}', '${targetItemName}', event)" class="cursor-pointer">
                    <circle cx="56" cy="56" r="8" fill="#FFF" opacity="0.75"/>
                    <circle cx="72" cy="36" r="5.5" fill="#FFF" opacity="0.75"/>
                    <circle cx="272" cy="46" r="7" fill="#FFF" opacity="0.75"/>
                </g>
                <!-- Vây lưng & Đuôi cá -->
                <path d="M 115 66 Q 158 36 202 68 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
                <polygon points="236,105 288,68 278,105 288,142" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Thân cá lớn -->
                <ellipse cx="156" cy="105" rx="88" ry="44" fill="#60A5FA" stroke="#0284C7" stroke-width="3"/>
                ${stripesSVG}
                <!-- Mắt & Miệng cá tươi cười -->
                <circle cx="84" cy="95" r="6" fill="#FFF"/><circle cx="82.5" cy="95" r="3.2" fill="#0F172A"/>
                <path d="M 68 112 Q 77 120 86 113" stroke="#0F172A" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            </svg>
        `;
    } else {
        // Bọ rùa đỏ trên chiếc lá: Đếm chấm tròn đen
        targetItemName = 'chấm tròn đen trên lưng bọ rùa';
        distractorName = 'giọt sương trắng';
        sceneTitle = '🐞 Chú bọ rùa đáng yêu';
        const spotCoords = [
            [138, 86], [192, 86], [132, 115], [198, 115], [142, 144],
            [188, 144], [152, 98], [178, 98], [150, 128], [180, 128]
        ];
        let spotsSVG = '';
        for (let i = 0; i < targetNum; i++) {
            const [px, py] = spotCoords[i];
            spotsSVG += `
                <g id="sceneTarget_${i + 1}" data-counted="0" onclick="tapSceneTarget(${i + 1}, event)" class="cursor-pointer">
                    <circle id="sceneRing_${i + 1}" cx="${px}" cy="${py}" r="11" fill="none" stroke="#FDE047" stroke-width="3" opacity="0"/>
                    <circle cx="${px}" cy="${py}" r="7.2" fill="#1E293B"/>
                </g>
            `;
        }
        sceneSVG = `
            <svg viewBox="0 0 330 205" class="w-full h-full rounded-2xl border-2 border-[#86EFAC] shadow-sm bg-gradient-to-br from-[#DCFCE7] to-[#86EFAC]">
                <!-- Chiếc lá nền lớn -->
                <path d="M 18 175 C 60 20 270 20 312 175 C 220 198 110 198 18 175 Z" fill="#4ADE80" stroke="#15803D" stroke-width="2.5"/>
                <!-- Giọt sương gây nhiễu -->
                <g onclick="tapSceneDistractor('${distractorName}', '${targetItemName}', event)" class="cursor-pointer">
                    <circle cx="68" cy="128" r="7" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1.5"/>
                    <circle cx="268" cy="118" r="6" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1.5"/>
                </g>
                <!-- Đầu bọ rùa -->
                <circle cx="165" cy="54" r="22" fill="#1E293B"/>
                <circle cx="156" cy="48" r="3.5" fill="#FFF"/><circle cx="174" cy="48" r="3.5" fill="#FFF"/>
                <path d="M 155 34 Q 146 20 138 24 M 175 34 Q 184 20 192 24" stroke="#1E293B" stroke-width="2.8" fill="none" stroke-linecap="round"/>
                <!-- Thân cánh đỏ bọ rùa -->
                <ellipse cx="165" cy="114" rx="54" ry="56" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>
                <line x1="165" y1="58" x2="165" y2="170" stroke="#1E293B" stroke-width="3"/>
                ${spotsSVG}
            </svg>
        `;
    }

    const isSingle = Boolean(state.singleAnswerMode);
    state.activeExercise = {
        modeKey: 'scene_count',
        usesNumberKeypad: true,
        usesCustomActionBar: false,
        sceneCountedSteps: 0,
        targetItemName
    };
    state.currentQuestionSpeech = isSingle
        ? `Trong bức tranh có đúng ${targetNum} ${targetItemName}. Bé xem qua rồi chạm vào số ${targetNum} bên dưới để tập viết nhé!`
        : `Trong bức tranh có bao nhiêu ${targetItemName}? Bé nhìn thật tinh để đếm và chọn số nhé!`;

    const stageArea = document.getElementById('exerciseStageArea');
    stageArea.innerHTML = `
        <div class="ex-scene-wrap w-full h-full flex items-center justify-center gap-2 sm:gap-4 px-1">
            ${renderStageMysteryBoxHTML()}
            <div class="ex-scene-frame flex-1 min-w-0 h-full max-h-[205px] sm:max-h-[235px] max-w-[300px] sm:max-w-[365px] flex items-center justify-center">
                ${sceneSVG}
            </div>
        </div>
    `;

    const banner = isSingle
        ? `👀 ${sceneTitle}: Có đúng ${targetNum} ${targetItemName}! Bé xem qua rồi chạm số ${targetNum} để tập viết nhé!`
        : `${sceneTitle}: Có bao nhiêu ${targetItemName}? 👆 Chạm đếm trong tranh nhé!`;
    setFeedback(customBannerMsg || banner, customBannerMsg ? 'encourage' : 'normal');
}

function tapSceneTarget(idx, event) {
    if (event) event.stopPropagation();
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || ex.modeKey !== 'scene_count') return;

    const el = document.getElementById(`sceneTarget_${idx}`);
    const ring = document.getElementById(`sceneRing_${idx}`);
    if (!el) return;

    let step = parseInt(el.getAttribute('data-counted') || '0', 10);
    if (step === 0) {
        ex.sceneCountedSteps++;
        step = ex.sceneCountedSteps;
        el.setAttribute('data-counted', String(step));
        if (ring) ring.setAttribute('opacity', '1');
    }
    SoundFX.playCountChime(step);
}

function tapSceneDistractor(distractorName, targetItemName, event) {
    if (event) event.stopPropagation();
    if (state.isTransitioning) return;
    SoundFX.playCuteOops();
    setFeedback(`👀 Đây là ${distractorName} rồi! Mình chỉ đếm ${targetItemName} thôi nhé!`, 'encourage');
}

/* =========================================================================
 * DẠNG 6: SO SÁNH NHIỀU HƠN – ÍT HƠN (DÂY CỜ LỄ HỘI — LESSON 3)
 * ========================================================================= */
function setupCompareExercise(currentTask, customBannerMsg, seed) {
    const targetNum = currentTask.num;

    // Chọn kiểu câu hỏi sao cho nhóm đúng luôn có đúng targetNum vật!
    let askType = 'more'; // 'more' = NHIỀU NHẤT | 'less' = ÍT NHẤT
    if (targetNum <= 2) {
        askType = 'less';
    } else if (targetNum >= 9) {
        askType = 'more';
    } else {
        askType = seed % 2 === 0 ? 'more' : 'less';
    }

    let d1, d2;
    if (askType === 'more') {
        d1 = Math.max(1, targetNum - 1);
        d2 = Math.max(1, targetNum - 2);
        if (d1 === d2) d2 = Math.max(1, targetNum - 3);
    } else {
        d1 = Math.min(10, targetNum + 1);
        d2 = Math.min(10, targetNum + 3);
        if (d1 === d2) d2 = Math.min(10, targetNum + 2);
    }

    // Bảo đảm 3 số lượng hoàn toàn khác nhau
    const rawCounts = [
        { count: targetNum, isCorrect: true },
        { count: d1 === targetNum ? (askType === 'more' ? Math.max(1, targetNum - 1) : Math.min(10, targetNum + 2)) : d1, isCorrect: false },
        { count: d2 === targetNum || d2 === d1 ? (askType === 'more' ? Math.max(1, d1 - 1) : Math.min(10, d1 + 1)) : d2, isCorrect: false }
    ];
    const isSingle = Boolean(state.singleAnswerMode);
    // Xáo trộn vị trí 3 dây cờ (khi bật 1 đáp án: làm mờ & khóa 2 nhóm nhiễu, nổi bật duy nhất nhóm đúng!)
    const groups = shuffleArrayCopy(rawCounts).map(g => ({
        ...g,
        disabled: isSingle ? !g.isCorrect : false
    }));

    const isFlags = seed % 2 === 0;
    const itemLabel = isFlags ? 'lá cờ' : 'bánh dâu';
    const containerLabel = isFlags ? 'Dây cờ' : 'Khay bánh';
    const keywordText = askType === 'more' ? 'NHIỀU NHẤT' : 'ÍT NHẤT';

    const speech = isSingle
        ? `${containerLabel} được đánh dấu có ${keywordText.toLowerCase()} là ${targetNum} ${itemLabel}. Bé xem qua rồi chạm vào đó để tập viết số ${targetNum} nhé!`
        : `Bé đếm số ${itemLabel} ở mỗi hàng, rồi chạm chọn ${containerLabel.toLowerCase()} có ${keywordText.toLowerCase()} nhé!`;

    state.activeExercise = {
        modeKey: 'compare_more_less',
        usesNumberKeypad: false,
        usesCustomActionBar: false,
        singleAnswerPreview: isSingle,
        targetNum,
        askType,
        isFlags,
        itemLabel,
        containerLabel,
        keywordText,
        groups,
        revealed: false
    };
    state.currentQuestionSpeech = speech;

    renderCompareUI();
    const banner = isSingle
        ? `👀 ${containerLabel} nổi bật có ${keywordText}: ${targetNum} ${itemLabel}! Bé xem qua rồi chạm vào để tập viết số ${targetNum} nhé!`
        : `⚖️ ${containerLabel} nào có ${keywordText} (${itemLabel})? 👆 Bé đếm rồi chạm chọn nhé!`;
    setFeedback(customBannerMsg || banner, customBannerMsg ? 'encourage' : 'normal');
}

function renderCompareUI() {
    const ex = state.activeExercise;
    if (!ex || ex.modeKey !== 'compare_more_less') return;

    const flagPalette = ['#38BDF8', '#FF5C8A', '#FBBF24', '#4ADE80', '#C084FC'];
    let rowsHTML = '';

    ex.groups.forEach((g, idx) => {
        let visualHTML = '';
        if (ex.isFlags) {
            // Vẽ dây cờ tam giác y hệt Lesson 3 Page 8
            let flagsSVG = '';
            const stepW = 250 / Math.max(1, g.count);
            for (let k = 0; k < g.count; k++) {
                const xLeft = 18 + k * stepW + 2;
                const xRight = xLeft + Math.min(24, stepW - 3);
                const xMid = (xLeft + xRight) / 2;
                const sagY = 8 + Math.sin(((k + 0.5) / g.count) * Math.PI) * 7;
                const col = flagPalette[(idx + k) % flagPalette.length];
                flagsSVG += `<polygon points="${xLeft},${sagY} ${xRight},${sagY} ${xMid},${sagY + 23}" fill="${col}" stroke="#FFF" stroke-width="1.3" stroke-linejoin="round"/>`;
            }
            visualHTML = `
                <svg viewBox="0 0 286 38" class="ex-compare-flags w-full h-9 sm:h-11">
                    <path d="M 8 6 Q 143 18 278 6" stroke="#475569" stroke-width="2" fill="none"/>
                    ${flagsSVG}
                </svg>
            `;
        } else {
            let cupcakes = '';
            for (let k = 0; k < g.count; k++) {
                cupcakes += `<div class="ex-compare-cupcake w-6 h-6 sm:w-8 sm:h-8">${COUNTABLE_THEMES[6].svg}</div>`;
            }
            visualHTML = `<div class="flex items-center justify-center gap-1 flex-wrap py-0.5">${cupcakes}</div>`;
        }

        const stateCls = g.disabled
            ? 'opacity-35 bg-[#F5E4EA] border-[#DEC5CF]'
            : (ex.revealed && g.isCorrect
                ? 'bg-[#DCFCE7] border-[#16A34A] ring-2 ring-[#4ADE80]'
                : (ex.singleAnswerPreview && g.isCorrect
                    ? 'bg-[#EFF6FF] border-[#3B82F6] ring-2 ring-[#93C5FD] active:scale-[0.99]'
                    : 'bg-white hover:border-[#FF5C8A] border-[#FFC2D4] active:scale-[0.99]'));

        const pillCls = ex.revealed
            ? (g.isCorrect ? 'bg-[#16A34A] text-white' : 'bg-[#F1F5F9] text-[#64748B]')
            : (ex.singleAnswerPreview
                ? (g.isCorrect ? 'bg-[#2563EB] text-white border border-[#93C5FD]' : 'bg-[#F1F5F9] text-[#94A3B8]')
                : 'bg-[#FFF0F5] text-[#C9184A] border border-[#FF9EBB]');

        const pillLabel = ex.revealed
            ? `${g.count}`
            : (ex.singleAnswerPreview
                ? (g.isCorrect ? `${g.count} • ✍️` : `${g.count}`)
                : 'Chọn');

        rowsHTML += `
            <button type="button" ${g.disabled ? 'disabled' : ''} onclick="pickCompareGroup(${idx})"
                class="ex-compare-row w-full px-3 py-1.5 sm:py-2 rounded-2xl border-2 shadow-sm transition flex items-center justify-between gap-2 ${stateCls}">
                <div class="flex-1 min-w-0">
                    ${visualHTML}
                </div>
                <span class="ex-compare-pill shrink-0 font-num text-xs sm:text-sm px-2.5 py-1 rounded-xl ${pillCls}">
                    ${pillLabel}
                </span>
            </button>
        `;
    });

    const badgeColor = ex.askType === 'more'
        ? 'bg-[#DCFCE7] border-[#4ADE80] text-[#15803D]'
        : 'bg-[#E0F2FE] border-[#38BDF8] text-[#0369A1]';

    const stageArea = document.getElementById('exerciseStageArea');
    stageArea.innerHTML = `
        <div class="ex-compare-wrap w-full max-w-[360px] sm:max-w-[440px] flex flex-col items-center gap-1.5 sm:gap-2 px-1">
            <div class="ex-compare-badge px-3 py-0.5 rounded-full border-2 font-bold text-xs sm:text-sm ${badgeColor}">
                ${ex.askType === 'more' ? '🔺 Tìm nhóm NHIỀU NHẤT' : '🔹 Tìm nhóm ÍT NHẤT'}
            </div>
            <div class="ex-compare-list w-full flex flex-col gap-1.5 sm:gap-2">
                ${rowsHTML}
            </div>
        </div>
    `;
}

function pickCompareGroup(idx) {
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || ex.modeKey !== 'compare_more_less' || ex.revealed) return;

    const chosen = ex.groups[idx];
    if (!chosen || chosen.disabled) return;

    if (chosen.isCorrect) {
        ex.revealed = true;
        renderCompareUI();
        const word = ex.askType === 'more' ? 'nhiều nhất' : 'ít nhất';
        completeInteractiveStage(
            `Đúng rồi! ${ex.containerLabel} này có ${word}: ${ex.targetNum} ${ex.itemLabel}!`,
            `🌟 Chuẩn xác! Nhóm này có ${word} — đúng ${ex.targetNum} ${ex.itemLabel}!`,
            ex.singleAnswerPreview ? 1550 : 2400
        );
    } else {
        chosen.disabled = true;
        renderCompareUI();
        const word = ex.askType === 'more' ? 'nhiều hơn' : 'ít hơn';
        registerExerciseMistake(
            `😊 Nhóm đó có ${chosen.count} ${ex.itemLabel}, vẫn còn nhóm ${word}! Bé đếm kĩ lại nhé!`,
            `Chưa đúng rồi, vẫn còn nhóm ${word}, bé đếm kĩ lại nhé!`,
            { wrongPickLabel: `chọn nhóm ${chosen.count}` }
        );
    }
}

/* =========================================================================
 * DẠNG 7: THỨ TỰ SỰ KIỆN 1-2-3 (L4), ĐOÀN XE QUA ĐỒI (L1) & ĐIỀN SỐ KHUYẾT (L14, L27)
 * ========================================================================= */
function setupOrderSequenceExercise(currentTask, customBannerMsg, seed) {
    const targetNum = Number(currentTask.num) || 1;
    const cfg = getActiveLevelConfig();
    const isSingle = Boolean(state.singleAnswerMode);

    // Ưu tiên nhánh Điền số khuyết khi ở Chặng 2 / Chặng 4 hoặc theo seed % 3 === 2
    const forceMissing = currentTask.stageId === 'u1_s2' || currentTask.stageId === 'u1_s4';
    const useMissingNum = forceMissing || (seed % 3 === 2);

    if (useMissingNum) {
        const minSeqStart = Math.max(0, Math.min(targetNum - 2, 15));
        const seqLen = 5;
        let start = Math.max(0, targetNum - ((seed % 3) + 1));
        if (start + seqLen - 1 > 20) start = Math.max(0, 20 - seqLen + 1);
        const seqNums = [];
        for (let i = 0; i < seqLen; i++) seqNums.push(start + i);
        let missingVal = targetNum;
        if (!seqNums.includes(missingVal)) {
            missingVal = seqNums[2];
        }
        const missingIdx = seqNums.indexOf(missingVal);

        const choicePool = typeof ExerciseRegistry !== 'undefined'
            ? ExerciseRegistry.buildSmartChoices(missingVal, cfg.numbers, 5, Math.max(0, start - 2), Math.min(20, start + seqLen + 2))
            : [missingVal];

        const speech = isSingle
            ? `Dãy số đầy đủ là ${seqNums.join(', ')}. Số nằm ở ô dấu hỏi là số ${missingVal}. Bé xem qua rồi bấm nút bên dưới nhé!`
            : `Trong dãy số này có một ô đang bị thiếu! Bé đếm nối tiếp từ ${seqNums[0]} để tìm xem số nào bị khuyết nhé!`;

        state.activeExercise = {
            modeKey: 'order_sequence',
            subMode: 'missing_number',
            usesNumberKeypad: false,
            usesCustomActionBar: isSingle,
            singleAnswerPreview: isSingle,
            targetNum: missingVal,
            seqNums,
            missingIdx,
            filled: isSingle,
            choices: isSingle ? [missingVal] : choicePool,
            actionBarHTML: isSingle
                ? buildSingleAnswerConfirmBarHTML(`Đã xem số khuyết ${missingVal} — Tiếp tục!`)
                : ''
        };
        state.currentQuestionSpeech = speech;

        renderMissingNumberUI();
        const banner = isSingle
            ? `👀 Dãy số đầy đủ: ${seqNums.join(' – ')}! Ô bị khuyết chính là số ${missingVal}!`
            : `🔢 Điền số còn thiếu vào ô dấu [?] trong dãy số nhé!`;
        setFeedback(customBannerMsg || banner, customBannerMsg ? 'encourage' : 'normal');
        return;
    }

    const useCarsHill = seed % 2 === 1 && cfg.numbers.length >= 2;

    if (!useCarsHill) {
        // Thứ tự sự kiện 1 -> 2 -> 3 (Lesson 4)
        const story = SEQUENCE_STORIES[(seed + targetNum) % SEQUENCE_STORIES.length];
        let cards;
        if (isSingle) {
            cards = story.steps.map(s => ({ ...s, pickedOrder: s.order }));
        } else {
            cards = shuffleArrayCopy(story.steps.map(s => ({ ...s, pickedOrder: 0 })));
            if (cards[0].order === 1 && cards[1].order === 2 && cards[2].order === 3) {
                [cards[0], cards[1]] = [cards[1], cards[0]];
            }
        }

        const speech = isSingle
            ? `Câu chuyện ${story.title} theo thứ tự một, hai, ba. Bé xem qua rồi bấm nút bên dưới để tập viết số ${targetNum} nhé!`
            : `Câu chuyện ${story.title}. Chuyện gì xảy ra đầu tiên, tiếp theo và cuối cùng? Bé chạm lần lượt vào ba bức tranh theo đúng thứ tự một, hai, ba nhé!`;

        state.activeExercise = {
            modeKey: 'order_sequence',
            subMode: 'story_events',
            usesNumberKeypad: false,
            usesCustomActionBar: isSingle,
            singleAnswerPreview: isSingle,
            targetNum,
            storyTitle: story.title,
            cards,
            nextOrderNeeded: isSingle ? 4 : 1,
            actionBarHTML: isSingle
                ? buildSingleAnswerConfirmBarHTML(`Đã xem thứ tự 1–2–3 — Tập viết số ${targetNum}!`)
                : ''
        };
        state.currentQuestionSpeech = speech;

        renderStoryEventsUI();
        const banner = isSingle
            ? `👀 ${story.title}: Đã xếp mẫu đúng thứ tự 1 ➔ 2 ➔ 3! Bé xem qua rồi bấm nút bên dưới để tập viết số ${targetNum} nhé!`
            : `🐣 ${story.title}: Chạm tranh xảy ra ĐẦU TIÊN (số 1) nhé!`;
        setFeedback(customBannerMsg || banner, customBannerMsg ? 'encourage' : 'normal');
    } else {
        // Xếp đoàn xe số theo thứ tự từ bé đến lớn qua đồi (Lesson 1) — bám theo khoảng số đang luyện
        let seqNums;
        if (cfg.numbers.length <= 4) {
            seqNums = [...cfg.numbers];
        } else {
            const targetIdx = Math.max(0, cfg.numbers.indexOf(targetNum));
            const maxStartIdx = cfg.numbers.length - 4;
            const sliceStart = Math.max(0, Math.min(maxStartIdx, targetIdx - 1));
            seqNums = cfg.numbers.slice(sliceStart, sliceStart + 4);
        }
        let cars = seqNums.map((n, i) => ({
            num: n,
            color: ['#EF4444', '#3B82F6', '#F59E0B', '#A855F7'][i % 4],
            parked: isSingle
        }));
        if (!isSingle) {
            cars = shuffleArrayCopy(cars);
            if (cars.length >= 2 && cars.every((c, idx) => c.num === seqNums[idx])) {
                const swapIdx = cars.length - 1;
                [cars[0], cars[swapIdx]] = [cars[swapIdx], cars[0]];
            }
        }

        const speech = isSingle
            ? `Đoàn xe đã xếp sẵn theo thứ tự từ bé đến lớn ${seqNums.join(', ')}. Bé nhìn xe số ${targetNum} rồi bấm nút bên dưới để tập viết nhé!`
            : `Bé hãy chạm xếp các chiếc ô tô theo thứ tự từ bé đến lớn, bắt đầu từ xe số ${seqNums[0]}, để đoàn xe lăn bánh qua đồi nhé!`;

        state.activeExercise = {
            modeKey: 'order_sequence',
            subMode: 'hill_cars',
            usesNumberKeypad: false,
            usesCustomActionBar: isSingle,
            singleAnswerPreview: isSingle,
            targetNum,
            seqNums,
            cars,
            parkedIndex: isSingle ? seqNums.length : 0,
            actionBarHTML: isSingle
                ? buildSingleAnswerConfirmBarHTML(`Đã xem đoàn xe — Tập viết số ${targetNum}!`)
                : ''
        };
        state.currentQuestionSpeech = speech;

        renderHillCarsUI();
        const banner = isSingle
            ? `👀 Đoàn xe mẫu (${seqNums.join(' ➔ ')}) đã lên đồi! Bé nhìn xe số ${targetNum} rồi bấm nút bên dưới để tập viết nhé!`
            : `🚗 Xếp đoàn xe theo thứ tự tăng dần (${seqNums[0]} ➔ ${seqNums[seqNums.length - 1]})! Chạm xe số ${seqNums[0]} trước nhé!`;
        setFeedback(customBannerMsg || banner, customBannerMsg ? 'encourage' : 'normal');
    }
}

function renderStoryEventsUI() {
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'story_events') return;

    const stepPrompts = ['1️⃣ Tìm việc ĐẦU TIÊN', '2️⃣ Tìm việc TIẾP THEO', '3️⃣ Tìm việc CUỐI CÙNG', '🌟 Đúng thứ tự 1 ➔ 2 ➔ 3!'];
    const curStepTitle = stepPrompts[Math.min(3, ex.nextOrderNeeded - 1)];

    let cardsHTML = '';
    ex.cards.forEach((c, idx) => {
        const done = c.pickedOrder > 0;
        cardsHTML += `
            <button type="button" onclick="tapStoryEventCard(${idx})"
                class="ex-story-card flex-1 min-w-0 max-w-[125px] sm:max-w-[145px] p-2 rounded-2xl border-2 transition flex flex-col items-center gap-1.5 shadow-sm ${
                    done
                        ? 'bg-[#DCFCE7] border-[#22C55E] scale-105'
                        : 'bg-white hover:border-[#FF5C8A] border-[#FFC2D4] active:scale-95'
                }">
                <div class="ex-story-art w-16 h-16 sm:w-20 sm:h-20">
                    ${c.svg}
                </div>
                <span class="ex-story-badge font-num text-base sm:text-xl w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center ${
                    done
                        ? 'bg-[#16A34A] text-white shadow'
                        : 'bg-[#FFF0F5] text-[#C9184A] border border-[#FF9EBB]'
                }">
                    ${done ? c.pickedOrder : '?'}
                </span>
            </button>
        `;
    });

    const stageArea = document.getElementById('exerciseStageArea');
    stageArea.innerHTML = `
        <div class="ex-story-wrap w-full flex flex-col items-center justify-center gap-2.5 px-1">
            <div class="ex-story-prompt bg-[#FEF3C7] border-2 border-[#FBBF24] text-[#92400E] font-bold text-xs sm:text-sm px-3 py-0.5 rounded-full">
                ${curStepTitle}
            </div>
            <div class="ex-story-row w-full flex items-center justify-center gap-2 sm:gap-3">
                ${cardsHTML}
            </div>
        </div>
    `;
}

function tapStoryEventCard(idx) {
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'story_events') return;

    const card = ex.cards[idx];
    if (!card || card.pickedOrder > 0) return;

    if (card.order === ex.nextOrderNeeded) {
        card.pickedOrder = ex.nextOrderNeeded;
        SoundFX.playCountChime(ex.nextOrderNeeded * 2);
        ex.nextOrderNeeded++;
        renderStoryEventsUI();

        if (ex.nextOrderNeeded === 2) {
            setFeedback(`👍 Đúng bước 1 rồi! Tiếp theo (số 2) là bức tranh nào nhỉ?`, 'normal');
        } else if (ex.nextOrderNeeded === 3) {
            setFeedback(`👏 Tuyệt lắm! Cuối cùng (số 3) là bức tranh nào?`, 'normal');
        } else if (ex.nextOrderNeeded > 3) {
            completeInteractiveStage(
                `Xuất sắc! Bé đã xếp đúng thứ tự một, hai, ba! Giờ mình tập viết số ${ex.targetNum} nhé!`,
                `🌟 Giỏi quá! Đúng trình tự 1 ➔ 2 ➔ 3 rồi! Cùng viết số ${ex.targetNum} nhé!`
            );
        }
    } else {
        registerExerciseMistake(
            `🤔 Bức tranh "${card.label}" chưa phải bước ${ex.nextOrderNeeded}! Bé nhìn kĩ xem cái gì có trước nhé!`,
            `Chưa đúng thứ tự rồi, bé nghĩ xem việc gì xảy ra trước nhé!`,
            { wrongPickLabel: `sai bước ${ex.nextOrderNeeded}` }
        );
    }
}

function renderCarSVG(color, num, highlightGold = false) {
    return `
        <svg viewBox="0 0 68 44" class="w-full h-full drop-shadow-sm">
            <path d="M 8 28 L 14 14 Q 18 10 26 10 L 44 10 Q 52 10 56 18 L 62 20 Q 65 22 65 28 L 65 33 L 6 33 Z"
                fill="${color}" stroke="${highlightGold ? '#FDE047' : '#FFFFFF'}" stroke-width="${highlightGold ? '3' : '2'}" stroke-linejoin="round"/>
            <circle cx="19" cy="34" r="6.5" fill="#1E293B" stroke="#FFF" stroke-width="1.8"/>
            <circle cx="51" cy="34" r="6.5" fill="#1E293B" stroke="#FFF" stroke-width="1.8"/>
            <circle cx="35" cy="22" r="10.5" fill="#FFFFFF"/>
            <text x="35" y="27" text-anchor="middle" fill="#1E293B" font-family="Nunito, sans-serif" font-weight="900" font-size="15">${num}</text>
        </svg>
    `;
}

function renderHillCarsUI() {
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'hill_cars') return;

    let slotsHTML = '';
    ex.seqNums.forEach((n, idx) => {
        const filled = idx < ex.parkedIndex;
        const matchedCar = ex.cars.find(c => c.num === n);
        slotsHTML += `
            <div class="ex-car-slot flex-1 max-w-[78px] sm:max-w-[92px] h-12 sm:h-14 rounded-2xl border-2 flex items-center justify-center px-1 ${
                filled
                    ? (n === ex.targetNum ? 'bg-[#FEF9C3] border-[#F59E0B] shadow-md scale-105' : 'bg-[#ECFDF5] border-[#34D399]')
                    : 'bg-white/75 border-dashed border-[#86EFAC]'
            }">
                ${filled && matchedCar
                    ? renderCarSVG(matchedCar.color, n, n === ex.targetNum)
                    : `<span class="text-xs font-bold text-[#15803D] opacity-65">Ô ${idx + 1}</span>`
                }
            </div>
        `;
    });

    let poolHTML = '';
    ex.cars.forEach((car, idx) => {
        poolHTML += `
            <button type="button" ${car.parked ? 'disabled' : ''} onclick="tapHillCar(${idx})"
                class="ex-car-btn flex-1 max-w-[82px] sm:max-w-[96px] h-[52px] sm:h-[60px] p-1 rounded-2xl border-2 transition ${
                    car.parked
                        ? 'opacity-20 border-transparent scale-90'
                        : 'bg-white hover:border-[#FF5C8A] border-[#FFC2D4] shadow-sm active:scale-95'
                }">
                ${renderCarSVG(car.color, car.num, false)}
            </button>
        `;
    });

    const stageArea = document.getElementById('exerciseStageArea');
    stageArea.innerHTML = `
        <div class="ex-cars-wrap w-full max-w-[375px] sm:max-w-[440px] flex flex-col items-center gap-2.5 px-1">
            <!-- Con đường qua đồi xanh -->
            <div class="ex-cars-hill w-full rounded-2xl bg-gradient-to-b from-[#E0F2FE] via-[#DCFCE7] to-[#86EFAC] border-2 border-[#4ADE80] p-2 shadow-sm">
                <div class="ex-cars-title text-[10px] sm:text-xs font-bold text-[#166534] text-center mb-1">
                    ⛰️ Đường qua đồi (Từ bé đến lớn ➔)
                </div>
                <div class="flex items-center justify-center gap-1.5 sm:gap-2">
                    ${slotsHTML}
                </div>
            </div>
            <!-- Bãi xe chờ xuất phát (ẩn khi đang ở chế độ xem mẫu 1 đáp án) -->
            ${ex.singleAnswerPreview ? '' : `
            <div class="w-full flex items-center justify-center gap-1.5 sm:gap-2.5">
                ${poolHTML}
            </div>
            `}
        </div>
    `;
}

function tapHillCar(idx) {
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'hill_cars') return;

    const car = ex.cars[idx];
    if (!car || car.parked) return;

    const expectedNum = ex.seqNums[ex.parkedIndex];
    if (car.num === expectedNum) {
        car.parked = true;
        ex.parkedIndex++;
        SoundFX.playCountChime(ex.parkedIndex * 2);
        speakVietnamese(`Số ${car.num}!`);
        renderHillCarsUI();

        if (ex.parkedIndex >= ex.seqNums.length) {
            completeInteractiveStage(
                `Hoan hô! Đoàn xe ${ex.seqNums.join(', ')} đã qua đồi đúng thứ tự! Giờ bé viết số ${ex.targetNum} nhé!`,
                `🚗 Tuyệt vời! Đoàn xe ${ex.seqNums.join(' ➔ ')} đã lên đồi! Cùng tập viết số ${ex.targetNum} nhé!`
            );
        } else {
            const nextExpected = ex.seqNums[ex.parkedIndex];
            setFeedback(`🚗 Xe số ${car.num} lăn bánh! Tiếp theo là xe số mấy nhỉ?`, 'normal');
        }
    } else {
        registerExerciseMistake(
            `😊 Chưa đúng thứ tự! Mình cần chiếc xe nhỏ nhất còn lại (số ${expectedNum}) đi trước nhé!`,
            `Chưa đúng thứ tự rồi, bé chọn xe số nhỏ hơn đi trước nhé!`,
            { wrongPickLabel: `chọn xe ${car.num}` }
        );
    }
}

function renderMissingNumberUI() {
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'missing_number') return;

    const slotsHTML = ex.seqNums.map((n, idx) => {
        const isMissing = idx === ex.missingIdx;
        if (isMissing) {
            return `
                <div class="w-11 h-12 sm:w-14 sm:h-14 rounded-2xl border-[3px] flex items-center justify-center font-num text-2xl sm:text-3xl shadow-sm transition ${
                    ex.filled
                        ? 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D] scale-105'
                        : 'bg-[#FEF9C3] border-dashed border-[#F59E0B] text-[#B45309] animate-pulse'
                }">
                    ${ex.filled ? n : '?'}
                </div>
            `;
        }
        return `
            <div class="w-11 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white border-2 border-[#BAE6FD] text-[#0369A1] font-num text-2xl sm:text-3xl flex items-center justify-center shadow-sm">
                ${n}
            </div>
        `;
    }).join('<span class="text-[#94A3B8] font-bold text-sm">➔</span>');

    const choicesHTML = ex.singleAnswerPreview ? '' : `
        <div class="flex flex-wrap items-center justify-center gap-2 mt-1">
            ${ex.choices.map(v => `
                <button type="button" id="missingChoice_${v}" onclick="pickMissingNumberChoice(${v})"
                    class="num-card font-num min-w-[52px] h-12 sm:min-w-[60px] sm:h-14 px-3 rounded-2xl text-2xl sm:text-3xl text-[#6D2E46] flex items-center justify-center">
                    ${v}
                </button>
            `).join('')}
        </div>
    `;

    const stageArea = document.getElementById('exerciseStageArea');
    stageArea.innerHTML = `
        <div class="w-full max-w-[460px] flex flex-col items-center justify-center gap-3 px-1">
            <div class="text-[11px] sm:text-xs font-bold text-[#0369A1] bg-[#E0F2FE] border border-[#7DD3FC] px-3 py-0.5 rounded-full">
                🔢 Tìm số còn thiếu trong dãy (Lesson 14 &amp; 27)
            </div>
            <div class="w-full flex items-center justify-center gap-1 sm:gap-1.5 bg-[#F0F9FF] border-2 border-[#BAE6FD] rounded-2xl px-2 py-3 shadow-inner">
                ${slotsHTML}
            </div>
            ${choicesHTML}
        </div>
    `;
}

function pickMissingNumberChoice(val) {
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'missing_number' || ex.filled) return;

    const btn = document.getElementById(`missingChoice_${val}`);
    if (val === ex.targetNum) {
        ex.filled = true;
        if (btn) btn.classList.add('correct-pick');
        renderMissingNumberUI();
        completeInteractiveStage(
            `Chuẩn rồi! Dãy số đầy đủ là ${ex.seqNums.join(', ')}! Số còn thiếu là số ${ex.targetNum}!`,
            `🌟 Đúng rồi! Số còn thiếu chính là số ${ex.targetNum}!`,
            1800,
            { answerNum: ex.targetNum }
        );
    } else {
        if (btn) {
            btn.disabled = true;
            btn.classList.add('wrong-pick');
        }
        registerExerciseMistake(
            `🤔 Chưa phải số ${val}! Bé đọc nhẩm ${ex.seqNums[0]}, ${ex.seqNums[1]}... xem số nào đứng ở ô dấu hỏi nhé!`,
            `Chưa phải số ${val}, bé đọc nối tiếp dãy số nhé!`,
            { wrongPickLabel: `chọn ${val}` }
        );
    }
}

/* =========================================================================
 * DẠNG 8: VỊ TRÍ KHÔNG GIAN (LESSON 5: TRÊN/DƯỚI/Ở GIỮA & BẢN ĐỒ QUA CẦU SỐ)
 * ========================================================================= */
function setupPositionSpatialExercise(currentTask, customBannerMsg, seed) {
    const targetNum = currentTask.num;
    const useBridgeMap = seed % 2 === 1;

    if (!useBridgeMap) {
        setupGardenPositionSubMode(currentTask, customBannerMsg, targetNum, seed);
    } else {
        setupRiverBridgeMapSubMode(currentTask, customBannerMsg, targetNum, seed);
    }
}

function pickDistinctDistractorNums(targetNum, poolNums, neededCount) {
    const picked = [];
    const primary = shuffleArrayCopy(poolNums.filter(n => n !== targetNum));
    for (const n of primary) {
        if (picked.length >= neededCount) break;
        if (!picked.includes(n)) picked.push(n);
    }
    const fallbackPool = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(n => n !== targetNum && !picked.includes(n));
    for (const n of fallbackPool) {
        if (picked.length >= neededCount) break;
        picked.push(n);
    }
    return picked;
}

// --- 8A: Tìm đúng chữ số theo từ chỉ vị trí quanh Bướm & Ếch (Lesson 5 Page 10) ---
function setupGardenPositionSubMode(currentTask, customBannerMsg, targetNum, seed) {
    const cfg = getActiveLevelConfig();
    const isSingle = Boolean(state.singleAnswerMode);
    const distractors = pickDistinctDistractorNums(targetNum, cfg.numbers, 4);
    const pickOther = (offset) => distractors[(seed + offset) % distractors.length];

    const useBetweenLayout = seed % 3 === 0;

    if (!useBetweenLayout) {
        // Bố cục 4 hướng quanh 1 bạn trung tâm: PHÍA TRÊN, PHÍA DƯỚI, BÊN TRÁI, BÊN PHẢI
        const isButterfly = seed % 2 === 0;
        const friendName = isButterfly ? 'chú bướm xinh' : 'chú ếch xanh';
        const directions = [
            { key: 'above', label: 'PHÍA TRÊN', icon: '⬆️' },
            { key: 'below', label: 'PHÍA DƯỚI', icon: '⬇️' },
            { key: 'left', label: 'BÊN TRÁI', icon: '⬅️' },
            { key: 'right', label: 'BÊN PHẢI', icon: '➡️' }
        ];
        const targetDir = directions[(seed + targetNum) % directions.length];
        // Đặt thêm 1 số trùng targetNum ở hướng khác (giống hệt Lesson 5 Page 10!) để bé phải hiểu đúng vị trí!
        const trapDir = directions[(directions.indexOf(targetDir) + 2) % directions.length];

        const slots = {};
        directions.forEach((d, idx) => {
            if (d.key === targetDir.key) {
                slots[d.key] = { num: targetNum, isCorrect: true, label: d.label, disabled: false, highlighted: isSingle };
            } else if (d.key === trapDir.key) {
                slots[d.key] = { num: targetNum, isCorrect: false, label: d.label, disabled: isSingle, highlighted: false };
            } else {
                slots[d.key] = { num: pickOther(idx), isCorrect: false, label: d.label, disabled: isSingle, highlighted: false };
            }
        });

        const speech = isSingle
            ? `Đây là chữ số ${targetNum} nằm ở ${targetDir.label.toLowerCase()} ${friendName}. Bé xem qua rồi chạm vào số ${targetNum} sáng lên để tập viết nhé!`
            : `Bé hãy tìm và chạm vào chữ số ${targetNum} nằm ở ${targetDir.label.toLowerCase()} ${friendName} nhé!`;
        state.activeExercise = {
            modeKey: 'position_spatial',
            subMode: 'garden_4dir',
            usesNumberKeypad: false,
            usesCustomActionBar: false,
            singleAnswerPreview: isSingle,
            targetNum,
            isButterfly,
            friendName,
            targetDir,
            slots
        };
        state.currentQuestionSpeech = speech;
        renderGarden4DirUI();
        const banner = isSingle
            ? `👀 Số ${targetNum} ở ${targetDir.icon} ${targetDir.label} ${friendName}! Bé chạm vào ô sáng để tập viết số ${targetNum} nhé!`
            : `🧭 Chạm vào SỐ ${targetNum} ở ${targetDir.icon} ${targetDir.label} ${friendName} nhé!`;
        setFeedback(customBannerMsg || banner, customBannerMsg ? 'encourage' : 'normal');
    } else {
        // Bố cục 2 nhân vật (Bướm ở trên, Ếch ở dưới) cho vị trí Ở GIỮA / PHÍA TRÊN / PHÍA DƯỚI
        const posChoices = [
            { key: 'between', label: 'Ở GIỮA chú bướm và chú ếch', short: 'Ở GIỮA hai bạn' },
            { key: 'above_top', label: 'PHÍA TRÊN chú bướm', short: 'PHÍA TRÊN chú bướm' },
            { key: 'below_bot', label: 'PHÍA DƯỚI chú ếch', short: 'PHÍA DƯỚI chú ếch' }
        ];
        const targetPos = posChoices[targetNum % posChoices.length];
        const trapPos = posChoices[(posChoices.indexOf(targetPos) + 1) % posChoices.length];

        const slots = {};
        posChoices.forEach((p, idx) => {
            const isRight = p.key === targetPos.key;
            slots[p.key] = {
                num: (isRight || p.key === trapPos.key) ? targetNum : pickOther(idx + 1),
                isCorrect: isRight,
                label: p.short,
                disabled: isSingle ? !isRight : false,
                highlighted: isSingle && isRight
            };
        });

        const speech = isSingle
            ? `Đây là chữ số ${targetNum} nằm ${targetPos.label.toLowerCase()}. Bé xem qua rồi chạm vào số ${targetNum} sáng lên để tập viết nhé!`
            : `Bé hãy chạm vào chữ số ${targetNum} nằm ${targetPos.label.toLowerCase()} nhé!`;
        state.activeExercise = {
            modeKey: 'position_spatial',
            subMode: 'garden_between',
            usesNumberKeypad: false,
            usesCustomActionBar: false,
            singleAnswerPreview: isSingle,
            targetNum,
            targetPos,
            slots
        };
        state.currentQuestionSpeech = speech;
        renderGardenBetweenUI();
        const banner = isSingle
            ? `👀 Số ${targetNum} nằm ${targetPos.label}! Bé chạm vào ô sáng để tập viết số ${targetNum} nhé!`
            : `🧭 Tìm SỐ ${targetNum} nằm ${targetPos.label} nhé!`;
        setFeedback(customBannerMsg || banner, customBannerMsg ? 'encourage' : 'normal');
    }
}

function renderDottedNumBtn(slotKey, slotObj) {
    const cls = slotObj.disabled
        ? 'opacity-30 bg-[#F5E4EA] border-[#DEC5CF] text-[#94A3B8]'
        : (slotObj.highlighted
            ? 'bg-[#EFF6FF] border-[#2563EB] text-[#1D4ED8] ring-4 ring-[#93C5FD] shadow-lg scale-105 active:scale-95'
            : 'bg-white hover:bg-[#FFF0F5] border-[#FF85A8] text-[#6D2E46] shadow-md active:scale-95');
    return `
        <button type="button" ${slotObj.disabled ? 'disabled' : ''} onclick="pickGardenPositionSlot('${slotKey}')"
            class="ex-garden-btn w-[52px] h-12 sm:w-16 sm:h-14 rounded-2xl border-2 ${slotObj.highlighted ? 'border-solid' : 'border-dashed'} flex items-center justify-center font-num text-2xl sm:text-3xl transition ${cls}">
            ${slotObj.num}
        </button>
    `;
}

function renderGarden4DirUI() {
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'garden_4dir') return;

    const centerArt = ex.isButterfly
        ? `<div class="ex-garden-art w-16 h-16 sm:w-20 sm:h-20 p-1 rounded-full bg-[#FEF9C3] border-2 border-[#FDE047] flex items-center justify-center shadow-inner">${SEQUENCE_STORIES[4].steps[2].svg}</div>`
        : `<svg viewBox="0 0 72 72" class="ex-garden-art w-16 h-16 sm:w-20 sm:h-20"><ellipse cx="36" cy="54" rx="28" ry="11" fill="#4ADE80" stroke="#15803D" stroke-width="2"/><ellipse cx="36" cy="40" rx="16" ry="13" fill="#22C55E" stroke="#15803D" stroke-width="2"/><circle cx="28" cy="27" r="6" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/><circle cx="44" cy="27" r="6" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/><circle cx="28" cy="27" r="2.5" fill="#1E293B"/><circle cx="44" cy="27" r="2.5" fill="#1E293B"/><path d="M 29 41 Q 36 47 43 41" stroke="#14532D" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;

    const stageArea = document.getElementById('exerciseStageArea');
    stageArea.innerHTML = `
        <div class="ex-garden-grid grid grid-cols-3 grid-rows-3 items-center justify-items-center gap-1.5 sm:gap-2.5">
            <div></div>
            ${renderDottedNumBtn('above', ex.slots.above)}
            <div></div>
            ${renderDottedNumBtn('left', ex.slots.left)}
            ${centerArt}
            ${renderDottedNumBtn('right', ex.slots.right)}
            <div></div>
            ${renderDottedNumBtn('below', ex.slots.below)}
            <div></div>
        </div>
    `;
}

function renderGardenBetweenUI() {
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'garden_between') return;

    const stageArea = document.getElementById('exerciseStageArea');
    stageArea.innerHTML = `
        <div class="ex-between-wrap w-full flex items-center justify-center gap-1.5 sm:gap-3 px-1 flex-wrap">
            <div class="flex flex-col items-center gap-1">
                <span class="ex-between-label text-[9px] font-bold text-[#9E1F47]">Trên bướm</span>
                ${renderDottedNumBtn('above_top', ex.slots.above_top)}
            </div>
            <div class="ex-between-art w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#FEF9C3] border-2 border-[#FACC15] p-1 flex items-center justify-center" title="Chú bướm">
                ${SEQUENCE_STORIES[4].steps[2].svg}
            </div>
            <div class="flex flex-col items-center gap-1">
                <span class="ex-between-label text-[9px] font-bold text-[#15803D]">Ở giữa</span>
                ${renderDottedNumBtn('between', ex.slots.between)}
            </div>
            <div class="ex-between-art w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#DCFCE7] border-2 border-[#4ADE80] p-1 flex items-center justify-center" title="Chú ếch">
                <svg viewBox="0 0 72 72" class="w-full h-full"><ellipse cx="36" cy="54" rx="27" ry="10" fill="#86EFAC" stroke="#15803D" stroke-width="2"/><ellipse cx="36" cy="40" rx="16" ry="13" fill="#22C55E" stroke="#15803D" stroke-width="2"/><circle cx="28" cy="27" r="5.5" fill="#22C55E"/><circle cx="44" cy="27" r="5.5" fill="#22C55E"/><circle cx="28" cy="27" r="2.4" fill="#1E293B"/><circle cx="44" cy="27" r="2.4" fill="#1E293B"/><path d="M 30 41 Q 36 46 42 41" stroke="#14532D" stroke-width="2" fill="none"/></svg>
            </div>
            <div class="flex flex-col items-center gap-1">
                <span class="ex-between-label text-[9px] font-bold text-[#0369A1]">Dưới ếch</span>
                ${renderDottedNumBtn('below_bot', ex.slots.below_bot)}
            </div>
        </div>
    `;
}

function pickGardenPositionSlot(slotKey) {
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || (ex.subMode !== 'garden_4dir' && ex.subMode !== 'garden_between')) return;

    const slot = ex.slots[slotKey];
    if (!slot || slot.disabled) return;

    if (slot.isCorrect) {
        const goalLabel = ex.subMode === 'garden_4dir'
            ? `${ex.targetDir.label.toLowerCase()} ${ex.friendName}`
            : ex.targetPos.label.toLowerCase();
        completeInteractiveStage(
            `Đúng rồi! Đó chính là số ${ex.targetNum} ở ${goalLabel}!`,
            `🌟 Chuẩn xác! Số ${ex.targetNum} nằm ${goalLabel}!`,
            ex.singleAnswerPreview ? 1550 : 2400
        );
    } else {
        slot.disabled = true;
        if (ex.subMode === 'garden_4dir') renderGarden4DirUI();
        else renderGardenBetweenUI();

        const targetDesc = ex.subMode === 'garden_4dir'
            ? `${ex.targetDir.label} ${ex.friendName}`
            : ex.targetPos.label;
        const hint = slot.num === ex.targetNum
            ? `Đúng là số ${ex.targetNum}, nhưng chỗ đó là ${slot.label}! Mình tìm số ${ex.targetNum} ở ${targetDesc} nhé!`
            : `Đó là số ${slot.num}! Mình đang tìm SỐ ${ex.targetNum} ở ${targetDesc} cơ!`;
        registerExerciseMistake(`🧭 ${hint}`, hint, {
            wrongPickLabel: slot.num === ex.targetNum
                ? `nhầm vị trí (${slot.label.toLowerCase()})`
                : `chọn số ${slot.num}`
        });
    }
}

// --- 8B: Bản đồ Lái Xe Qua Cầu Số & Ao Vịt (Lesson 5 Page 11) ---
function setupRiverBridgeMapSubMode(currentTask, customBannerMsg, targetNum, seed) {
    const cfg = getActiveLevelConfig();
    const isSingle = Boolean(state.singleAnswerMode);
    const [b1, b2] = pickDistinctDistractorNums(targetNum, cfg.numbers, 2);
    const bridgeNums = shuffleArrayCopy([targetNum, b1, b2]);

    const firstStopPond = seed % 2 === 0;
    const step1Label = firstStopPond ? 'VÒNG QUA ao vịt 🦆' : 'BÊN CẠNH rừng cây 🌲';
    const step1Key = firstStopPond ? 'pond' : 'trees';

    const speech = isSingle
        ? `Bé hãy chạm vào cây cầu số ${targetNum} đang phát sáng để đưa ô tô qua sông rồi tập viết số ${targetNum} nhé!`
        : `Bước một: Từ vạch xuất phát, bé chạm đưa ô tô đi ${firstStopPond ? 'vòng qua ao vịt' : 'đỗ bên cạnh rừng cây'} trước nhé!`;

    state.activeExercise = {
        modeKey: 'position_spatial',
        subMode: 'bridge_map',
        usesNumberKeypad: false,
        usesCustomActionBar: false,
        singleAnswerPreview: isSingle,
        targetNum,
        bridgeNums,
        stepPhase: isSingle ? 2 : 1, // 1: đi qua điểm mốc địa hình | 2: đi QUA CÂY CẦU SỐ targetNum
        step1Key,
        step1Label,
        carPos: isSingle
            ? (firstStopPond ? { left: '46%', top: '22%' } : { left: '80%', top: '22%' })
            : { left: '11%', top: '20%' }
    };
    state.currentQuestionSpeech = speech;

    renderBridgeMapUI();
    const banner = isSingle
        ? `👀 Bé chạm vào CÂY CẦU SỐ ${targetNum} đang sáng để qua sông rồi tập viết số ${targetNum} nhé!`
        : `🚗 Bước 1/2: Bé chạm đưa ô tô đi ${step1Label} trước nhé!`;
    setFeedback(customBannerMsg || banner, customBannerMsg ? 'encourage' : 'normal');
}

function renderBridgeMapUI() {
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'bridge_map') return;

    const bridgeCoords = [
        { left: '24%', top: '64%' },
        { left: '53%', top: '56%' },
        { left: '81%', top: '64%' }
    ];

    let bridgesHTML = '';
    ex.bridgeNums.forEach((bNum, idx) => {
        const pos = bridgeCoords[idx];
        const isDisabledBridge = Boolean(ex.singleAnswerPreview && bNum !== ex.targetNum);
        const isHighlightedBridge = Boolean(ex.singleAnswerPreview && bNum === ex.targetNum);
        bridgesHTML += `
            <button type="button" ${isDisabledBridge ? 'disabled' : ''} onclick="tapBridgeMapSpot('bridge_${bNum}', '${pos.left}', '${pos.top}')"
                style="left: ${pos.left}; top: ${pos.top};"
                class="ex-bridge-btn absolute -translate-x-1/2 -translate-y-1/2 w-14 h-11 sm:w-16 sm:h-12 rounded-xl bg-gradient-to-b from-[#D97706] to-[#B45309] border-2 border-[#FEF3C7] shadow-md flex items-center justify-center transition z-10 ${
                    isDisabledBridge
                        ? 'opacity-30 grayscale'
                        : (isHighlightedBridge ? 'ring-4 ring-[#60A5FA] scale-110 active:scale-95' : 'active:scale-95')
                }">
                <span class="ex-bridge-num w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white font-num text-base sm:text-lg ${isHighlightedBridge ? 'text-[#1D4ED8]' : 'text-[#78350F]'} flex items-center justify-center shadow-inner">${bNum}</span>
            </button>
        `;
    });

    const stageArea = document.getElementById('exerciseStageArea');
    stageArea.innerHTML = `
        <div class="ex-bridge-map relative w-full max-w-[360px] sm:max-w-[445px] h-[185px] sm:h-[215px] rounded-2xl border-2 border-[#86EFAC] overflow-hidden shadow-md bg-[#BBF7D0] select-none">
            <!-- Sông xanh uốn lượn & Đường đất (mô phỏng trang bản đồ Lesson 5) -->
            <svg viewBox="0 0 400 210" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none">
                <path d="M 35 32 L 175 34 L 315 36 M 95 34 L 96 185 M 212 34 L 212 185 M 324 36 L 324 185"
                    stroke="#FDE68A" stroke-width="26" fill="none" stroke-linecap="round"/>
                <path d="M -10 132 Q 95 108 160 132 Q 245 156 410 124"
                    stroke="#38BDF8" stroke-width="34" fill="none"/>
                <path d="M -10 132 Q 95 108 160 132 Q 245 156 410 124"
                    stroke="#BAE6FD" stroke-width="10" stroke-dasharray="12 10" fill="none"/>
            </svg>

            <!-- Nhãn Start -->
            <div class="absolute left-2 top-1.5 bg-white/90 border border-[#94A3B8] text-[#334155] text-[10px] font-bold px-2 py-0.5 rounded-lg">
                🏁 Start
            </div>

            <!-- Điểm mốc 1: Ao vịt 🦆 -->
            <button type="button" ${ex.singleAnswerPreview ? 'disabled' : ''} onclick="tapBridgeMapSpot('pond', '46%', '22%')"
                style="left: 46%; top: 22%;"
                class="ex-bridge-landmark absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-[#7DD3FC] border-2 border-white shadow flex items-center gap-1 text-xs font-bold text-[#0C4A6E] z-10 ${ex.singleAnswerPreview ? 'opacity-65' : 'active:scale-95'} ${ex.stepPhase === 1 && ex.step1Key === 'pond' ? 'ring-2 ring-[#FBBF24]' : ''}">
                <span>🦆</span><span>Ao vịt</span>
            </button>

            <!-- Điểm mốc 2: Rừng cây 🌲 -->
            <button type="button" ${ex.singleAnswerPreview ? 'disabled' : ''} onclick="tapBridgeMapSpot('trees', '80%', '22%')"
                style="left: 80%; top: 22%;"
                class="ex-bridge-landmark absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-[#4ADE80] border-2 border-white shadow flex items-center gap-1 text-xs font-bold text-[#14532D] z-10 ${ex.singleAnswerPreview ? 'opacity-65' : 'active:scale-95'} ${ex.stepPhase === 1 && ex.step1Key === 'trees' ? 'ring-2 ring-[#FBBF24]' : ''}">
                <span>🌲</span><span>Rừng cây</span>
            </button>

            <!-- 3 Cây cầu gỗ đánh số -->
            ${bridgesHTML}

            <!-- Chiếc ô tô đỏ di chuyển mượt -->
            <div id="mapToyCar" style="left: ${ex.carPos.left}; top: ${ex.carPos.top};"
                class="ex-bridge-car absolute -translate-x-1/2 -translate-y-1/2 w-12 h-8 sm:w-14 sm:h-9 z-20 pointer-events-none transition-all duration-500 ease-out">
                ${renderCarSVG('#EF4444', '★', true)}
            </div>
        </div>
    `;
}

function tapBridgeMapSpot(spotId, leftCss, topCss) {
    if (state.isTransitioning) return;
    const ex = state.activeExercise;
    if (!ex || ex.subMode !== 'bridge_map') return;

    if (ex.stepPhase === 1) {
        if (spotId === ex.step1Key) {
            ex.carPos = { left: leftCss, top: topCss };
            ex.stepPhase = 2;
            SoundFX.playStrokeComplete();
            const step2Speech = `Bây giờ bé lái xe đi qua cây cầu số ${ex.targetNum} nhé!`;
            state.currentQuestionSpeech = step2Speech;
            renderBridgeMapUI();
            setFeedback(`🚗 Bước 2/2: Tuyệt lắm! Giờ bé chạm lái xe QUA CÂY CẦU SỐ ${ex.targetNum} nhé!`, 'normal');
            speakVietnamese(
                state.autoReadQuestionEnabled
                    ? `Giỏi lắm! ${step2Speech}`
                    : 'Giỏi lắm!'
            );
        } else {
            registerExerciseMistake(
                `🗺️ Bước 1 mình đi ${ex.step1Label} trước đã nhé!`,
                `Bé đưa xe đi ${ex.step1Key === 'pond' ? 'vòng qua ao vịt' : 'bên cạnh rừng cây'} trước nhé!`,
                { wrongPickLabel: 'nhầm điểm đến' }
            );
        }
    } else {
        if (spotId === `bridge_${ex.targetNum}`) {
            ex.carPos = { left: leftCss, top: topCss };
            const carEl = document.getElementById('mapToyCar');
            if (carEl) {
                carEl.style.left = leftCss;
                carEl.style.top = topCss;
            }
            completeInteractiveStage(
                `Bíp bíp! Ô tô đã đi qua cây cầu số ${ex.targetNum} rồi! Giờ bé viết số ${ex.targetNum} nhé!`,
                `🌉 Bíp bíp! Đã qua cây cầu số ${ex.targetNum}! Cùng tập viết số ${ex.targetNum} nhé!`,
                ex.singleAnswerPreview ? 1550 : 2400
            );
        } else if (spotId.startsWith('bridge_')) {
            const wrongNum = spotId.replace('bridge_', '');
            registerExerciseMistake(
                `🌉 Đó là cây cầu số ${wrongNum}! Bé tìm CÂY CẦU SỐ ${ex.targetNum} nhé!`,
                `Đó là cầu số ${wrongNum}, bé tìm cây cầu số ${ex.targetNum} nhé!`,
                { wrongPickLabel: `chọn cầu ${wrongNum}` }
            );
        } else {
            SoundFX.playCountChime(3);
            setFeedback(`🚗 Bây giờ là Bước 2: Bé chạm vào CÂY CẦU SỐ ${ex.targetNum} bắc qua sông nhé!`, 'normal');
        }
    }
}
