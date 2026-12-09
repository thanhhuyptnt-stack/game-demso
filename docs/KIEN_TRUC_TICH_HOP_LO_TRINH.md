# 🏗️ KIẾN TRÚC TÍCH HỢP LỘ TRÌNH MATH K VÀO GAME HIỆN TẠI
**Phạm vi:** Tài liệu kiến trúc tổng thể kết nối toàn bộ 13 Chặng + 3 Cổng Kiểm Tra (120 bài học) vào dự án **Công Chúa / Hoàng Tử Chạy Tới Lâu Đài** (`index.html`, `js/data.js`, `js/exercises.js`, `js/tracing.js`, `js/game.js`, `js/duel.js`).  
**Bộ tài liệu đặc tả chi tiết đi kèm:**
- Unit 1 (Chặng 1 → 5): `docs/LO_TRINH_UNIT1_CHANG_1_DEN_5.md`
- Unit 2 (Chặng 6 → 9): `docs/LO_TRINH_UNIT2_CHANG_6_DEN_9.md`
- Unit 3 (Chặng 10 → 13): `docs/LO_TRINH_UNIT3_CHANG_10_DEN_13.md`

---

## 1. Nguyên tắc Cốt lõi: Tách 2 Tầng Độc Lập (Giữ nguyên 100% Hồn Game)

Việc mở rộng theo sách *Math K* **KHÔNG tạo một game tách rời**, mà nâng cấp kho bài tập ngay bên trong dự án hiện tại. Hệ thống được tổ chức thành **2 tầng độc lập**:

- **Tầng 1 — Cách chơi (*Gameplay Loop*):** Giữ nguyên trọn vẹn 2 chế độ đang có:
  1. **🏰 Hành trình về Lâu Đài (`js/game.js`):** Chọn Công Chúa & Mèo Con / Hoàng Tử & Chó Con, vượt chướng ngại vật, đối đầu Phù Thủy, vật cản đặc biệt, thưởng phương tiện & đồ uống, 4 độ khó (`Dễ / Vừa / Khó / Hoàn hảo`), chế độ xem mẫu 1 đáp án (`singleAnswerMode`).
  2. **⚔️ Đối kháng chia đôi màn hình (`js/duel.js`):** 2 người chơi hoặc Người vs Máy thi kéo co phép thuật (luân phiên / thi đấu chung / độc lập), có thể đấu trực tiếp bằng nội dung của bất kỳ Chặng nào từ Chặng 1 → Chặng 13!
- **Tầng 2 — Nội dung & Lộ trình (*Curriculum Layer*):** Bổ sung chế độ chọn **🗺️ Theo Lộ Trình Math K (3 Unit • 13 Chặng + 3 Cổng Kiểm Tra)** chạy song song với chế độ **🎛️ Chọn Tự Do** hiện tại.

```mermaid
flowchart TB
    subgraph UI["Tầng 1: 2 Chế Độ Chơi Hiện Tại (Giữ nguyên)"]
        ADV["🏰 Hành trình về Lâu Đài\n(game.js + startModal)"]
        DUEL["⚔️ Đối kháng chia đôi màn hình\n(duel.js + duelSetupModal)"]
    end

    subgraph PICKER["Tầng 2: Bộ Chọn Nội Dung 2 Tab (Dùng chung)"]
        TAB1["🗺️ Tab 1: Theo Lộ Trình\nUnit 1 (Chặng 1–5) | Unit 2 (6–9) | Unit 3 (10–13)\n+ 3 Cổng Kiểm Tra"]
        TAB2["🎛️ Tab 2: Chọn Tự Do\nTick 1 hoặc nhiều dạng bài\n(gom theo 3 nhóm Unit)"]
    end

    subgraph CORE["Tầng 3: Engine Dùng Chung (Viết 1 lần -> Chạy cả 2 chế độ)"]
        REG["ExerciseRegistry (ctx)\nAdapter thống nhất cho Adventure & Duel"]
        LEGACY["8 Mode Chặng 1 hiện tại\n(Giữ tương thích ngược 100%)"]
        WIDGETS["Thư viện SVG Widgets\n(Đồng hồ, Bảng trăm, Domino, Cân, Thước, Lịch...)"]
        TRACE["Mô-đun Tập Viết (tracing.js)\nMở rộng 0–20 + Bật/Tắt thông minh"]
        STORE["Tiến độ & Cài đặt (localStorage)\nSao từng chặng + Ôn bổ sung + Bản địa hóa"]
    end

    ADV --> PICKER
    DUEL --> PICKER
    TAB1 --> REG
    TAB2 --> REG
    REG --> LEGACY
    REG --> WIDGETS
    ADV --> TRACE
    DUEL --> TRACE
    PICKER --> STORE
```

---

## 2. Thiết kế Giao diện Chọn Nội Dung 2 Tab (`startModal` & `duelSetupModal`)

Hiện tại, cả `startModal` (`index.html` L970) lẫn `duelSetupModal` (`js/duel.js` L1575) đều hiển thị danh sách 8 nút dạng bài phẳng. Khi tăng lên hơn 30–40 dạng bài, giao diện cần chuyển sang cấu trúc **2 Tab gọn gàng** (phù hợp cả màn hình điện thoại dọc lẫn iPad/PC ngang):

### A. Tab 1 — `🗺️ Theo Lộ Trình` (Mặc định gợi ý cho phụ huynh)
1. **Thanh chọn Học phần (3 viên thuốc ngang):**
   - `🌱 Unit 1 (Chặng 1–5)` | `🌈 Unit 2 (Chặng 6–9)` | `👑 Unit 3 (Chặng 10–13)`
2. **Danh sách thẻ Chặng của Unit đang chọn:**
   - Mỗi thẻ hiển thị gọn:
     - **Tên Chặng + Phạm vi bài học:** ví dụ `Chặng 2 • Thanh chục, Thứ tự & Dấu + (Bài 7–14)`
     - **Nhãn kỹ năng chính:** ví dụ `Số 6–11 • 5 dạng bài`
     - **Huy hiệu trạng thái:** `✨ Gợi ý tiếp theo` / `⭐⭐⭐ Đã qua` / `🏆 Cổng Kiểm Tra Unit`
   - Khi chạm chọn 1 Chặng:
     - Tự động nạp `selectedExerciseModes`, `levelKey`/`customNumbers`, `questionCount` mặc định của Chặng đó (vẫn cho phép phụ huynh chỉnh nhanh số câu hoặc độ khó nếu muốn).
     - Khi ở màn hình **🏰 Về Lâu Đài**, bấm **"🚀 Bắt đầu hành trình!"** sẽ vào thẳng đường chạy về Lâu Đài với đúng nội dung Chặng đó.
     - Khi bấm nút **⚔️ Đối kháng** trên thanh tiêu đề (như logic đồng bộ sẵn có tại `DuelMode.openSetup` ở `js/duel.js` L1581), modal Đối kháng **tự động thừa kế đúng Chặng đang chọn** và tự lọc giữ lại các dạng bài phù hợp nhịp đấu nhanh!
3. **Nguyên tắc Mở khóa mềm (*Soft Unlock — KHÔNG khóa cứng*):**
   - Mọi Chặng 1 → 13 đều có thể chạm chọn ngay (vì nhiều bé đã biết đếm 1–10 hoặc học giữa chừng sách muốn nhảy thẳng vào Chặng 6, Chặng 7…).
   - Chỉ hiển thị dấu sao hoàn thành và nhãn **"✨ Nên học tiếp"** theo thứ tự tuần tự để dẫn dắt phụ huynh.

### B. Tab 2 — `🎛️ Chọn Tự Do` (Giữ đúng thói quen hiện tại)
- Vẫn cho phép tick chọn 1 hoặc trộn nhiều `modeKey` bất kỳ, chọn dải số (`1–5`, `5–10`, `1–10`, `0–12`, `10–20`, `0–20`, `Tùy chọn`), số câu (`1–30`), độ khó (`Dễ / Vừa / Khó / Hoàn hảo`), thứ tự (`Ngẫu nhiên / Tăng dần`) và chế độ 1 đáp án (`singleAnswerMode`).
- Các nút dạng bài được chia thành **3 nhóm thu gọn (Accordion / Sub-tab)**: `Unit 1` | `Unit 2` | `Unit 3` kèm nút **"Chọn nhanh theo Unit"** để không làm modal quá dài.

---

## 3. Luật Xử lý Bước 2 Tập Viết (`tracing.js`) cho Toàn Bộ 13 Chặng

Trong code hiện tại:
- Ở **⚔️ Đối kháng**, `DuelMode` đã có sẵn công tắc bật/tắt tập viết (`togglePendingTracing()` tại `js/duel.js` L1773).
- Ở **🏰 Về Lâu Đài**, hàm `completeInteractiveStage()` (`js/game.js` L2053) đang **luôn** gọi `openNumberTracingStep(targetNum)` rồi chờ `celebrateTracingComplete()` (`js/tracing.js` L558) để cộng điểm tiến độ, hạ Phù Thủy và mở bảng phần thưởng (`openRewardPickerAfterTrace`).

Khi mở rộng lên Unit 1–3, cần áp dụng **2 cải tiến sạch sẽ**:

### A. Tách hàm hoàn tất chặng dùng chung (`finalizeCompletedStage`)
Tách phần cập nhật hàng đợi, cộng sao, đánh bại Phù Thủy, hóa giải Vật cản đặc biệt và mở `openRewardPickerAfterTrace` ra khỏi `celebrateTracingComplete()` thành hàm chung `finalizeCompletedStage(options)`:
- **Nếu câu này CÓ tập viết:** `completeInteractiveStage()` → `openNumberTracingStep(traceNum)` → bé tô xong → `celebrateTracingComplete()` → gọi `finalizeCompletedStage({ didTrace: true })`.
- **Nếu câu này KHÔNG tập viết:** `completeInteractiveStage()` chạy hiệu ứng ăn mừng ngắn (`~1.2s–1.6s`) → gọi thẳng `finalizeCompletedStage({ didTrace: false })` → nhân vật vẫn phóng vượt chướng ngại vật, đánh bại Phù Thủy, nhận sao và chọn phương tiện/đồ uống **y hệt như cũ**!

### B. Quy tắc `tracePolicy` cho từng dạng bài + Công tắc Tập viết cho Phụ huynh
Thêm công tắc **"✍️ Tập viết chữ số sau mỗi câu"** (`state.adventureTracingEnabled`, mặc định `true`) trong `startModal` (tương đồng với `DuelMode`), kết hợp thuộc tính `tracePolicy` khai báo ngay trên từng `modeKey`:

| `tracePolicy` | Ý nghĩa & Hành vi thực tế | Áp dụng cho các dạng bài |
|---|---|---|
| `'auto'` | Mở Tập viết nếu `adventureTracingEnabled === true` **VÀ** đáp án là số nguyên thuộc `[0..20]` (nếu đáp án `> 20` hoặc tắt tập viết → bỏ qua mượt) | `classic`, `ten_frame_count`, `ten_frame_make`, `make_quantity`, `scene_count`, `count_on_group`, `ten_sticks`, `tally_marks`, `addition_basic`, `subtraction_basic`, `doubles_addition`, `one_more_less`, `number_line_hop` (khi đáp án ≤ 20), `clock_time` (viết số giờ `1–12`), `place_value_chalkboard` (khi ≤ 20), `measure_length` / `measure_standard`, `bar_graphs` (đọc số), `addition_stories`, `subtraction_stories` |
| `'optional_target'` | Đề có nhiều đáp án hoặc tách cặp → nếu bật Tập viết thì tập viết **số mục tiêu** (ví dụ `5`, `4`, `10` hoặc `Whole`), nếu tắt thì đi tiếp ngay | `number_bonds`, `making_10`, `multi_rep_number`, `compare_more_less` (nhóm hình), `order_sequence`, `position_spatial` |
| `'skip'` | **Luôn bỏ qua Bước 2 tập viết** (kể cả khi công tắc đang bật) vì câu hỏi không có 1 chữ số đáp án trong `0–20` | `matching_pairs`, `sorting_classify`, `shapes_spatial` (nhận diện hình), `shapes_2d_3d`, `pattern_blocks`, `right_and_left`, `equal_not_equal`, `patterns_visual`, `heavier_lighter`, `even_and_odd`, `comparing_volume`, `seasons_year`, `symmetry_mirror`, `days_of_week`, `calendar_basic`, `large_numbers_id` (`20–100`), `hundreds_chart`, `skip_counting_*` (số > 20), `bonus_puzzles` |

### C. Mở rộng tọa độ nét viết trong `js/tracing.js`
- Mở rộng `buildNumberStrokes(num)` từ `1–10` lên **`0–20`**:
  - `0`: 1 nét oval khép kín ngược chiều kim đồng hồ từ chấm xanh đỉnh trên.
  - `11–20`: ghép 2 chữ số cạnh nhau (trái = hàng chục `1` hoặc `2`, phải = hàng đơn vị `0–9`) tự động căn giữa khung ảo `320×250`, đọc hướng dẫn chuyển sang chữ số thứ hai giống logic đã có sẵn cho số `10` (`js/tracing.js` L547).
  - *(Tùy chọn mở rộng)* Hỗ trợ tô các ký hiệu toán học `'+'`, `'-'`, `'='`, `'≠'` khi bé học lần đầu ở Chặng 2, 7, 11.

---

## 4. Ma trận Tương thích Chế độ Đối kháng (`js/duel.js`)

Khi bé chơi **⚔️ Đối kháng**, nhịp thi đấu cần gọn, dễ nhìn trên **nửa màn hình ngang** và kết thúc 1 câu trong `3–12 giây`. Mỗi `modeKey` khai báo rõ cờ `duelReady`:

| Mức độ | Ý nghĩa | Danh sách các `modeKey` |
|---|---|---|
| ✅ **`duelReady: true`** *(Đấu trực tiếp, cực kịch tính)* | Giao diện tự co gọn cho nửa màn hình ngang; thi bấm đáp án nhanh hoặc hoàn thành thao tác ngắn | **Chặng 1:** 8 mode hiện có (`classic`, `ten_frame_count`, `ten_frame_make`, `make_quantity`, `scene_count`, `compare_more_less`, `order_sequence`, `position_spatial`)<br>**Unit 1 (Chặng 2–5):** `matching_pairs`, `ordinal_numbers`, `ten_sticks`, `count_on_group`, `addition_basic`, `tally_marks`, `days_of_week`, `number_bonds`, `one_more_less`, `place_value_chalkboard`, `measure_length`<br>**Unit 2 (Chặng 6–9):** `skip_counting_10s` (điền số), `sorting_classify` (chọn khay nhanh), `clock_time` (đọc & đặt giờ), `right_and_left`, `equal_not_equal`, `counting_backward`, `patterns_visual` (điền tiếp & tìm khối lặp), `large_numbers_id` (chọn số theo giọng đọc), `estimating_quantity`, `vertical_addition_domino`, `number_patterns`<br>**Unit 3 (Chặng 10–13):** `skip_counting_2s`, `skip_counting_5s`, `heavier_lighter`, `even_and_odd`, `doubles_addition`, `subtraction_basic`, `dividing_in_half`, `measure_standard`, `making_10`, `comparing_volume`, `shapes_2d_3d`, `seasons_year`, `symmetry_mirror` |
| ⚡ **`duelReady: 'compact'`** *(Bản rút gọn 1 bước cho Đối kháng)* | Trong Về Lâu Đài có nhiều bước/nhiều ô; khi vào Đối kháng tự động rút còn 1 câu hỏi gọn (1 biểu đồ đọc nhanh, 1 truyện cộng/trừ 1 câu, 1 món trả tiền xu, 1 hình 2D/3D) | `multi_rep_number` (chọn mảnh ghép còn thiếu), `number_line_hop` (cửa sổ 8 số), `shapes_spatial` (đếm cạnh/chọn tam giác), `addition_stories` (1 câu ngắn + 3 đáp án), `subtraction_stories` (1 câu ngắn + 3 đáp án), `pattern_blocks` (chọn bộ khối khớp hình), `calendar_basic` (hỏi hôm qua/ngày mai 1 ngày), `bar_graphs` (đọc nhanh 1 hàng biểu đồ), `coins_money` (đếm nhanh 1 nhóm xu hoặc chọn đủ xu cho giá ≤ 10¢) |
| 🏰 **`duelReady: false`** *(Chỉ chơi ở Về Lâu Đài / Mini-game thưởng)* | Bài dài nhiều bước, mang tính thư giãn sáng tạo hoặc cần tương tác cùng bố mẹ — tự động ẩn/lọc ra khi chọn Chặng ở màn hình Đối kháng | `bonus_puzzles` (*Color by Number*, *Mê cung dài*, *Nối chấm Dot-to-Dot*), nhánh *Tự dệt chăn sáng tạo* (`pattern_create`), nhánh *Điền cả tờ lịch tháng* (L117), *Bảng trăm 10×10 đầy đủ* (`hundreds_chart` — thay bằng câu rút gọn 1 hàng/cột khi đấu), *Thẻ đọc miệng cùng bố mẹ* trong Cổng Kiểm Tra |

### Cơ chế AI Đối kháng tổng quát cho mọi dạng bài mới
Trong `js/duel.js` hiện tại, AI (`scheduleAIForCurrentQuestion` / `tickAI`) phải mô phỏng trạng thái tiến độ theo từng dạng bài. Để không phải viết code AI riêng cho 40 dạng bài:
- Mọi dạng bài đăng ký qua `ExerciseRegistry` đều cung cấp 1 thuộc tính chuẩn hóa **`aiComplexity`** (số bước chạm trung bình: `1`, `2`, `3`…) và 1 hàm **`revealSolvedState(ctx)`** (hiển thị kết quả đã giải đúng trên màn hình bên phải khi thanh tiến độ AI đạt 100%).
- Nhờ đó, **AI tự động chơi mượt toàn bộ 40+ dạng bài** (Dễ / Vừa / Khó / Siêu tốc) mà không cần sửa lõi `tickAI` mỗi khi thêm bài mới!

---

## 5. Kiến trúc Kỹ thuật Chống Phình File (Viết 1 lần → Chạy cả 2 Chế độ)

### Vấn đề cần giải quyết trước khi code Chặng 2
Hiện tại `js/exercises.js` (2.164 dòng) và `js/duel.js` (4.369 dòng) đang **viết trùng 2 lần** cho 8 dạng bài Chặng 1 (một lần dùng ID cố định như `#exerciseStageArea`, một lần dùng tiền tố `side = 'left' | 'right'`). Nếu tiếp tục viết lặp cho hơn 30 dạng bài mới của Unit 1–3, dung lượng JS sẽ phình rất lớn và cực khó sửa lỗi.

### Giải pháp: Mô hình `ExerciseRegistry` + Context Injection (`ctx`)
1. **Giữ nguyên 8 mode Chặng 1 hiện tại** chạy ổn định như cũ (không cần đập đi viết lại từ đầu).
2. **Tất cả dạng bài mới từ Chặng 2 → Chặng 13** đều được viết **1 lần duy nhất** dưới dạng module đăng ký vào `ExerciseRegistry.register(modeDef)` với hợp đồng giao diện thống nhất:

```js
// Ví dụ chuẩn hợp đồng 1 dạng bài mới (minh họa kiến trúc — chưa phải code thực thi)
ExerciseRegistry.register({
    key: 'ten_sticks',
    unit: 1,
    stages: [2, 3, 4],
    icon: '🧱',
    shortTag: '🧱 Thanh chục',
    title: 'Thanh chục 10 ô',
    subtitle: 'Đọc tháp, tô khối & bù đủ 5/10',
    tracePolicy: 'auto',         // 'auto' | 'optional_target' | 'skip'
    duelReady: true,             // true | 'compact' | false
    aiComplexity: 2,             // hệ số thời gian suy nghĩ của AI trong Duel

    // Khởi tạo câu hỏi cho BẤT KỲ bối cảnh nào (Adventure / Duel Left / Duel Right)
    createInstance(ctx) {
        // ctx cung cấp:
        // - ctx.scope: 'adventure' | 'duel-left' | 'duel-right'
        // - ctx.compact: boolean (true trong màn hình chia đôi Duel)
        // - ctx.stageEl, ctx.keypadEl, ctx.actionEl (DOM gốc đã cô lập)
        // - ctx.task: { num, variantSeed, stageId, subModeHint... }
        // - ctx.levelNumbers: number[]
        // - ctx.singleAnswerMode: boolean
        // - ctx.setFeedback(bannerHtml, tone)
        // - ctx.setQuestionSpeech(text)
        // - ctx.onSolved({ answerNum, speech, banner })
        // - ctx.onMistake({ banner, speech, wrongPickLabel })
        // Trả về controller: { render(), handleKeypadPick?(n), revealSolvedState?(), destroy?() }
    }
});
```

### Cấu trúc thư mục `js/` đề xuất (100% Static — vẫn kéo-thả thẳng lên Netlify!)
Không cần cài bundler hay server phức tạp; chỉ tách file ES5/ES6 chuẩn nạp theo thứ tự `<script>` trong `index.html`:

```text
js/
├── audio.js                  # (Giữ nguyên) Web Audio API & giọng đọc tiếng Việt
├── data.js                   # (Mở rộng) Dải số 0–20, preset Unit 1–3, state mở rộng
├── progress-store.js         # (Mới) Lưu/đọc tiến độ 13 chặng + Additional Practice vào localStorage
├── roadmap.js                # (Mới) Khai báo 3 Unit, 13 Chặng, 3 Cổng Kiểm Tra & bộ chọn 2 Tab
├── components/
│   └── svg-widgets.js        # (Mới) Thư viện SVG tái sử dụng: Đồng hồ, Bảng trăm, Domino, Cân, Thước, Lịch, Biểu đồ, Đồng xu
├── exercises/
│   ├── registry.js           # (Mới) ExerciseRegistry + Adapter kết nối Adventure & Duel
│   ├── unit1-extra.js        # (Mới) Chặng 2–5 (L7–L38)
│   ├── unit2.js              # (Mới) Chặng 6–9 (L41–L78)
│   └── unit3.js              # (Mới) Chặng 10–13 (L81–L118)
├── exercises.js              # (Giữ nguyên) 8 mode Chặng 1 hiện tại
├── tracing.js                # (Mở rộng) Thêm tọa độ nét 0, 11–20 (+ tùy chọn dấu +, −, =, ≠)
├── game.js                   # (Nâng cấp nhẹ) Gọi Registry khi gặp mode mới + hỗ trợ skipTracing + chế độ Assessment
└── duel.js                   # (Nâng cấp nhẹ) Gọi Registry khi gặp mode mới + bộ chọn Chặng trong duelSetupModal
```

---

## 6. Cấu trúc Dữ liệu Lộ trình (`js/roadmap.js`) & Lưu Tiến Độ (`localStorage`)

### A. Cấu trúc khai báo 13 Chặng + 3 Cổng Kiểm Tra
Mỗi chặng trong `ROADMAP_STAGES` có một đối tượng cấu hình rõ ràng:

```js
// Minh họa schema cấu hình 1 chặng trong js/roadmap.js
{
    id: 'u1_s2',
    unit: 1,
    stageNumber: 2,
    isAssessment: false,
    title: 'Chặng 2: Thanh chục, Thứ tự & Dấu +',
    lessonsLabel: 'Lessons 7–14',
    bookPages: 'tr. 14–27',
    defaultNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    defaultQuestionCount: 8,
    modes: ['matching_pairs', 'ordinal_numbers', 'ten_sticks', 'count_on_group', 'addition_basic', 'order_sequence'],
    reviewModes: ['classic', 'ten_frame_count'],   // 20% câu xen kẽ ôn bài cũ đúng tinh thần Spiral!
    duelModes: ['matching_pairs', 'ordinal_numbers', 'ten_sticks', 'count_on_group', 'addition_basic'],
    rewardBadge: '🌿 Nhà Thám Hiểm Thanh Chục'
}
```

> **Điểm sáng sư phạm — Tỉ lệ ôn xoắn ốc (`reviewModes`):** Khi bé chơi bất kỳ Chặng nào từ Chặng 2 trở đi ở chế độ **🏰 Về Lâu Đài**, khoảng **75–80% số câu** là kiến thức mới của Chặng đó và **20–25% số câu** tự động trộn ôn nhanh kiến thức trọng tâm của Chặng trước (mô phỏng đúng khung *Review Box* của sách Math K!).

### B. Cấu trúc Cổng Kiểm Tra (Lessons 39–40, 79–80, 119–120)
Ba Cổng Kiểm Tra (`u1_assess`, `u2_assess`, `u3_assess`) chạy ngay trên giao diện **🏰 Về Lâu Đài** nhưng với 3 điểm đặc biệt:
1. **Không trộn ngẫu nhiên tùy ý:** Nạp đúng bộ câu hỏi đại diện theo bảng tiêu chuẩn của từng Unit (Unit 1: 6 hạng mục; Unit 2: 8 hạng mục; Unit 3: 9 hạng mục).
2. **Tự động ghi nhận phần sai (*Orange Additional Practice*):** Nếu bé làm sai bất kỳ hạng mục nào, hệ thống đánh dấu mục đó vào `assessmentWeakModes` và ngay tại màn hình tổng kết hiện nút cam nổi bật: **"🟠 Làm vòng Ôn Bổ Sung (chỉ các phần vừa sai)"** — đúng hệt thiết kế Lesson 40, 80, 120 trong sách!
3. **Báo cáo Sẵn sàng lên Lớp 1 (*Math 1 Readiness*)** sau `u3_assess`: Hiển thị 4 thẻ tích xanh cho 4 trụ cột cốt lõi (Đếm `1–100`, Cộng 1 chữ số, Đếm cách 2 đến `10`, Màu sắc).

### C. Schema Lưu Tiến Độ cục bộ (`localStorage` key: `mathk_progress_v1`)
Hiện dự án chưa dùng `localStorage` nên mỗi lần tải lại trang đều mất lịch sử. Bổ sung `js/progress-store.js` lưu an toàn (có `try/catch` phòng trường hợp trình duyệt chặn storage):

```json
{
    "version": 1,
    "prefs": {
        "adventureTracingEnabled": true,
        "coinLocale": "vn_fantasy",
        "showEnglishTerms": false,
        "lastTab": "roadmap",
        "lastSelectedStageId": "u1_s1"
    },
    "stages": {
        "u1_s1": { "completed": true, "bestStars": 3, "plays": 4, "lastPlayedAt": 1765200000000 },
        "u1_s2": { "completed": false, "bestStars": 0, "plays": 0 }
    },
    "assessments": {
        "u1_assess": { "passed": false, "weakKeys": ["tally_marks", "one_more_less"], "additionalCleared": false },
        "u2_assess": { "passed": false, "weakKeys": [], "additionalCleared": false },
        "u3_assess": { "passed": false, "weakKeys": [], "additionalCleared": false }
    }
}
```

---

## 7. Hướng dẫn Mở Cửa sổ Lập trình mới (Trình tự An toàn)

Khi sang cửa sổ lập trình mới, bạn nên triển khai cuốn chiếu từng bước nhỏ (mỗi phiên chỉ làm 1 Sprint để dễ kiểm thử trên cả máy tính lẫn điện thoại):

1. **Bước Khởi động (Bắt buộc làm đầu tiên):**
   > *"Đọc `docs/KIEN_TRUC_TICH_HOP_LO_TRINH.md` và `docs/LO_TRINH_UNIT1_CHANG_1_DEN_5.md`. Thực hiện Sprint 0: tạo `js/exercises/registry.js`, `js/progress-store.js`, `js/roadmap.js`, mở rộng dải số `0–20` trong `js/data.js`, thêm nét viết `0` và `11–20` trong `js/tracing.js`, thêm cơ chế `skipTracing` vào `js/game.js`, và thêm giao diện 2 Tab (Theo Lộ Trình / Chọn Tự Do) vào cả `startModal` và `duelSetupModal` mà không làm hỏng 8 mode Chặng 1 hiện tại."*
2. **Triển khai từng Chặng tuần tự:**
   - **Unit 1:** Sprint 1 (Chặng 2) → Sprint 2 (Chặng 3) → Sprint 3 (Chặng 4) → Sprint 4 (Chặng 5 + Cổng Kiểm Tra Unit 1).
   - **Unit 2:** Sprint U2-0 (SVG Widgets) → Sprint U2-1 (Chặng 6) → Sprint U2-2 (Chặng 7) → Sprint U2-3 (Chặng 8) → Sprint U2-4 (Chặng 9 + Cổng Kiểm Tra Unit 2).
   - **Unit 3:** Sprint U3-0 (SVG Widgets Unit 3) → Sprint U3-1 (Chặng 10) → Sprint U3-2 (Chặng 11) → Sprint U3-3 (Chặng 12) → Sprint U3-4 (Chặng 13 + Cổng Tốt Nghiệp Math K).
3. **Lưu ý biên dịch CSS sau mỗi Sprint:** Theo `README.md`, nếu Sprint nào thêm class Tailwind mới chưa có sẵn trong `css/styles.css`, cần chạy lại lệnh build Tailwind (`npx tailwindcss@3 -c ./tailwind.config.js -i ./css/input.css -o ./css/styles.css --minify`) trước khi triển khai lên Netlify.
