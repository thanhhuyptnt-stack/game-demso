# 📚 TÀI LIỆU ĐẶC TẢ LỘ TRÌNH UNIT 2 (CHẶNG 6 → CHẶNG 9)
**Nguồn tham chiếu:** `Math-K-Course-Book_1.7.pdf` (*Simply Good and Beautiful Math K Course Book v1.7* — Jenny Phillips)  
**Phạm vi tài liệu:** Unit 2 — **Lessons 41 đến 80** (Trang in sách `tr. 77–160` | Trang PDF `p. 84–167`)  
**Tài liệu tiền nhiệm:** `docs/LO_TRINH_UNIT1_CHANG_1_DEN_5.md` (Unit 1 — Chặng 1 → Chặng 5)  
**Mục đích:** Đặc tả chi tiết toàn bộ bài học, vị trí trang tham khảo và thiết kế cơ chế game cho từng Chặng 6 → 9 (kèm Bài kiểm tra cuối Unit 2) để dùng cho các phiên lập trình mở rộng sau này.

> **Quy ước tra cứu số trang trong Unit 2:**  
> Toàn bộ Unit 2 vẫn giữ nguyên công thức chính xác: **`Trang PDF = Trang in sách + 7`**.  
> Ví dụ: Unit 2 Overview nằm ở `Book p. 77 / PDF p. 84`; Lesson 80 kết thúc ở `Book p. 160 / PDF p. 167`.

---

## 1. Tổng quan Unit 2 & Bản đồ 4 Chặng học (Chặng 6 → Chặng 9)

Nếu Unit 1 xây nền tảng số `0–20` và phép cộng sơ khai, thì Unit 2 mở rộng tầm nhìn số học lên **`100–110`**, đưa toán học gắn chặt với đời sống (**đồng hồ, lịch tháng, biểu đồ, phân loại, ước lượng, toán có lời văn**) và đặt nền móng tư duy đại số sơ khai (**quy luật lặp, bằng/không bằng, cộng đặt tính dọc, hàng chục–đơn vị**).

> **Lưu ý sư phạm quan trọng từ sách (Book p. 80 & p. 90):**
> - Ở Unit 2, trẻ tập **nhận diện & đọc** các số từ `20` đến `100`, nhưng **chỉ tập viết đến số `20`** (việc viết số `21–100` để sang Math 1).
> - **Giá trị hàng Chục–Đơn vị (*Place Value*)** và **12 Tháng** ở Unit 2 được dạy ở mức giới thiệu trực quan, sẽ tiếp tục củng cố ở Unit 3 và Math 1.
> - Từ **Lesson 48 & Lesson 74**, sách bắt đầu lược bỏ dần hình đếm minh họa ở một số bài cộng (kể cả cộng `+1` với số lớn như `18 + 1`, `19 + 1`) để bé tập tính nhẩm hoặc tự dùng que tính/ngón tay.

| Chặng | Phạm vi bài học | Trang sách / PDF | Trọng tâm kiến thức | Phạm vi số | Trạng thái hiện tại |
|---|---|---|---|---|---|
| **Chặng 6** | Lessons 41–50 | Book p. 78–95<br>PDF p. 85–102 | Gạch đếm đến `10`, Số `20–40` (P1), Tam giác, Bảng trăm `1–100`, Đếm nhảy cách `10`, Hàng Chục–Đơn vị (P1), Số thứ tự `1st–6th`, Phân loại Màu & Hình | Đọc `0–100`<br>Viết `0–19` | ❌ **Chưa làm** |
| **Chặng 7** | Lessons 51–62 | Book p. 96–124<br>PDF p. 103–131 | Làm quen & Đọc Đồng hồ giờ đúng (P1–P3), Viết số `20`, Số `20–40` (P2), Trái–Phải (P1), Toán cộng có lời văn (P1–P2), Ghép khối *Pattern Blocks*, Bằng / Không bằng (`=`, `≠`) | Đọc `0–100`<br>Viết `0–20` | ❌ **Chưa làm** |
| **Chặng 8** | Lessons 63–71 | Book p. 125–143<br>PDF p. 132–150 | Số thứ tự nâng cao (P3), Tách–Gộp số (P2: tách `6, 7`), **Đếm ngược `10 → 1`**, Quy luật lặp (P1–P2: màu & hình), Số `40–60` (P1), Hàng Chục–Đơn vị (P2), Đồng hồ (P4), Trái–Phải (P2) | Đọc `0–100`<br>Đếm ngược `10→1` | ❌ **Chưa làm** |
| **Chặng 9** | Lessons 72–78 | Book p. 144–157<br>PDF p. 151–164 | Lịch & Hôm nay/Hôm qua (P1), Số `40–60` (P2), **Đọc & Lập Biểu đồ** (*Graphs*), Tìm cặp 3 tiêu chí (*Matching P2*), **Ước lượng** (*Estimating*), **Cộng dọc & Domino**, Quy luật số lặp (*Number Patterns*) | Đọc `0–100`<br>Cộng tổng `≤ 10` & `+1/+0` tới `20` | ❌ **Chưa làm** |
| **Đánh giá Unit 2** | Lessons 79–80 | Book p. 158–160<br>PDF p. 165–167 | Kiểm tra miệng tổng hợp + 4 bài viết chuẩn đầu ra & Luyện bổ sung (*Additional Practice*) | `0–100` | ❌ **Chưa làm** |

---

## 2. Các nâng cấp nền tảng dùng chung cho Unit 2 (tiếp nối Unit 1)

Trước khi lập trình Chặng 6 → Chặng 9, cần bổ sung 5 thành phần nền tảng sau vào dự án:

1. **Hoàn tất bộ tập viết chữ số `0–20` (`js/tracing.js`):**
   - Bổ sung tọa độ nét chuẩn + chấm xanh cho số **`20`** (*Lesson 53, Book p. 100 / PDF p. 107*), cùng nét tô ký hiệu **`=`** và **`≠`** (*Lesson 60, Book p. 118 / PDF p. 125*).
2. **Mở rộng nhận diện số đến `100` (`js/data.js`):**
   - Không biến bàn phím số thành 100 nút — với các bài đọc số `20–100`, dùng cơ chế **thẻ trắc nghiệm 3–4 đáp án thông minh** (luôn gài đáp án nhiễu kinh điển như đảo chữ số `13` vs `31`, `20` vs `12`, hoặc lệch 1 chục `30` vs `40` giống đúng đề Lesson 67 & Unit 2 Assessment!).
3. **Thư viện Component SVG tương tác dùng chung cho Unit 2 (`js/components_u2.js` đề xuất):**
   - **Đồng hồ kim SVG (*Interactive Analog Clock*):** Vẽ rõ 12 vạch số, kim phút dài gần chạm số `12`, kim giờ ngắn dễ phân biệt; hỗ trợ cả chế độ hiển thị tĩnh lẫn chế độ bấm/xoay kim giờ vào đúng 12 vị trí tròn giờ `1:00–12:00`.
   - **Bảng trăm `1–100` (*Hundreds Chart Grid `10×10`*):** Hỗ trợ làm nổi bật từng hàng/cột (cột tròn chục `10..100`, cột cùng hàng đơn vị `7, 17, 27...`), chạm đọc to từng ô, và thu gọn vùng nhìn (`1–40`, `40–60`, `80–100`) trên điện thoại.
   - **Domino SVG (Ngang & Dọc):** Hiển thị chấm `0–6` mỗi nửa, hỗ trợ xoay 90° trực quan hóa sự tương đương giữa cộng ngang và cộng dọc.
   - **Biểu đồ thanh ngang & cột đứng (`1–10`)** + **Lưới Lịch tháng (`1–31`)** tối ưu chạm bằng ngón tay trẻ nhỏ.
4. **Nút "💡 Bật que tính hỗ trợ" cho bài cộng không hình ảnh:**
   - Từ Chặng 6 trở đi (Lesson 48, 74, 77), nhiều phép tính bỏ hình đếm trực tiếp. Cung cấp 1 nút nhỏ để bé tự mở khay que tính ảo đếm khi cần, còn nếu tính nhẩm được ngay thì cộng điểm thưởng sao!
5. **Tương thích `singleAnswerMode` & `duel.js`:**
   - Các dạng phản xạ nhanh rất hợp đưa vào **Chế độ Đối kháng (`duel.js`)**: đọc đồng hồ giờ đúng, bằng/không bằng (`=`/`≠`), đọc gạch đếm `1–10`, đếm cách 10, chọn hình tam giác, cộng dọc Domino, quy luật màu/hình, đọc biểu đồ.

---

## 3. Đặc tả chi tiết từng Chặng (Chặng 6 → Chặng 9)

---

### 🌾 CHẶNG 6: Gạch Đếm đến 10, Số 20–40, Tam Giác, Bảng Trăm, Đếm Cách 10, Hàng Chục–Đơn Vị & Phân Loại (Lessons 41–50)

- **Nguồn sách:** `Book p. 78–95` | `PDF p. 85–102` (kèm Unit 2 Overview tại `Book p. 77 / PDF p. 84`).
- **Mục tiêu sư phạm:**
  - Mở rộng **Gạch đếm (*Tally Marks*)** vượt quá `5` lên `6–10` (1 bó 5 + gạch lẻ; `10` = 2 bó 5).
  - Làm quen thế giới số lớn **`20–40`** và cấu trúc quy luật tuyệt đẹp của **Bảng trăm (*Hundreds Chart 1–100*)** (cột hàng đơn vị giống nhau, cột cuối toàn số tròn chục).
  - Bắt đầu **Đếm nhảy cách 10 (*Skip Counting by 10s*: `10 → 100`)** — công cụ trực tiếp để đọc **Giá trị hàng Chục–Đơn vị (*Place Value*)**.
  - Nắm định nghĩa chính xác **Hình tam giác (*Triangle*)**: đúng 3 cạnh thẳng **khép kín tại 3 góc** (không cần 3 cạnh bằng nhau).
  - Mở rộng **Số thứ tự đến `6th`** (cả hàng ngang lẫn chồng dọc) và biết **Phân loại (*Sorting*)** theo 2 tiêu chí độc lập: màu sắc và hình dạng.
- **Review Box Chặng 6:** Đếm `1–90` → `110`, đếm cách 10 (`10–100`), gạch đếm `2–10`, viết số `13–19`, vẽ hình chữ nhật/tam giác, 7 thứ trong tuần.

#### A. Bảng tra cứu toàn bộ bài học gốc Chặng 6

| Lesson | Trang sách / PDF | Tên bài & Toàn bộ hoạt động gốc trong sách | Mức độ đưa vào game |
|---|---|---|---|
| **Lesson 41** | Book p. 78–79<br>PDF p. 85–86 | *Tally Marks to 10 — Tiệm may của bà Adisa:*<br>1. Gạch đếm bằng kim ghim may mặc: `5` máy may, `7` cuộn chỉ (`5+2`), `8` gối ghim (`5+3`), `10` (`5+5`), `6` (`5+1`)<br>2. Đếm cúc áo (`9` tím, `8` vàng, `10` đỏ san hô) → vẽ gạch đếm vào ô xanh<br>3. ***Thread Addition* & *Plus One Addition* (Book p. 79 / PDF p. 86):** Cộng cuộn chỉ (`2+2`, `2+3`, `2+5`, `4+2`, `3+3`) & cộng `+1` (`2+1`, `1+1`, `5+1`, `4+1`, `7+1`) | • #1, #2: Mở rộng **`tally_marks`** lên `6–10`<br>• #3: `addition_basic` (tổng tới 8 & nhánh `+1`) |
| **Lesson 42** | Book p. 80–81<br>PDF p. 87–88 | *Numbers 20 to 40: Part 1:*<br>1. Trục số `20–40` (các số tròn chục `20, 30, 40` in **đỏ**): chạm đếm chậm rồi nhanh; nghe đọc số (`30`...) rồi đặt quân cờ lên đúng số<br>2. ***Baby Bighorn Addition*:** Cộng `+1` (`2+1`, `1+1`, `5+1`, `4+1`)<br>3. ***Baby Bighorn Cliff Hop* (Book p. 81 / PDF p. 88):** Viết ít hơn 1 / nhiều hơn 1 cho `16, 18, 19` và vẽ ô chấm tròn `[n-1] [n] [n+1]` | • #1: **Dạng mới `large_numbers_id`** (`20–40`)<br>• #2, #3: Ôn `addition_basic` & `one_more_less` |
| **Lesson 43** | Book p. 82–83<br>PDF p. 89–90 | *Triangles:*<br>1. Xếp tam giác bằng 3 que (đều) và 5 que (cân cao — vẫn chỉ **3 cạnh**!), mở rộng 6 que & 8 que<br>2. **Phân biệt Tam giác chuẩn vs Hình bẫy:** Khoanh các hình tam giác (gài bẫy: hình hở đáy 3 nét, hình thang 4 cạnh, góc chữ V 2 nét hở)<br>3. **Vẽ cạnh thứ 3 còn thiếu** để khép kín 3 góc thành tam giác<br>4. **Tìm và tô 2 hình tam giác** trên mỗi con vật (Book p. 83 / PDF p. 90)<br>5. Tập viết `7, 8, 9, 10, 11` | • #1–#4: Mở rộng **`shapes_spatial`** thêm chuyên đề **Tam giác (`triangles_mastery`)** |
| **Lesson 44** | Book p. 84–85<br>PDF p. 91–92 | *Hundreds Chart:*<br>1. Câu chuyện 100 chú cừu mất 1 còn `99` trên **Bảng trăm `1–100`**<br>2. Khám phá quy luật cột dọc (`7 → 17 → 27 → 37` đều tận cùng bằng `7`), tô vàng cột tròn chục (`10..100`)<br>3. Đếm tiếp từ `79 → 100`, `88 → 100`; tìm **số liền trước** trên bảng trăm (`100, 5, 27, 40, 18`)<br>4. ***Sheep Searches* (Book p. 85 / PDF p. 92):** 2 mê cung giúp người chăn cừu đi theo thứ tự `1 → 40` tìm cừu lạc | • #1–#3: **Dạng mới cốt lõi (`hundreds_chart`)**<br>• #4: Nâng cấp `number_maze` (chặng `1–40` chia 2 vòng `1–20` & `21–40`) |
| **Lesson 45** | Book p. 86–87<br>PDF p. 93–94 | *Counting by 10s:*<br>1. Tô màu cột cuối bảng trăm (`10, 20, …, 100`) & đọc nhảy cách 10<br>2. ***Skipping Stones* (Book p. 86 / PDF p. 93):** Ném đá thia lia qua sông — tìm đúng đường đá nhảy theo `10 → 20 → 30 → 40 → 50 → 60` giữa các viên đá nhiễu (`1..9`)<br>3. Tô màu & **đếm số hình tam giác** trong mỗi bức hình (Book p. 87 / PDF p. 94)<br>4. **Xếp 3 mảnh cắt từ Bảng trăm** bị đảo lộn (`7–18`, `1–6`, `19–30`) theo đúng thứ tự `1, 2, 3` | • #1, #2: **Dạng mới cốt lõi (`skip_counting_10s`)**<br>• #3: `shapes_spatial` (đếm tam giác)<br>• #4: Nhánh mới trong `hundreds_chart` (`chart_order_chunks`) |
| **Lesson 46** | Book p. 88<br>PDF p. 95 | *Addition Practice:*<br>1. Xếp que & xúc xắc dấu giải 4 phép cộng và tự sáng tạo phép cộng<br>2. ***Color by Number* phép cộng `+1` (Book p. 88 / PDF p. 95):** Bảng màu `15, 16, 17, 18, 19`, các vùng trong tranh ghi `14+1`, `15+1`, `16+1`, `17+1`, `18+1` | • #2: Nâng cấp `bonus_puzzles` → **`color_by_addition`** |
| **Lesson 47** | Book p. 89<br>PDF p. 96 | *Spatial Activities:*<br>1. Xếp 2 hình theo mẫu que → đếm tổng số que dùng và viết bằng **gạch đếm**; chỉ ra hình nào là tam giác<br>2. **Vẽ sao chép đồ vật** từ ô trái sang ô phải<br>3. Tập tô `16, 17, 18, 19` | • #1: Kết hợp `shapes_spatial` + `tally_marks`<br>• #2: Hoạt động vẽ tay tự do *(chuyển thành ghép nét trên lưới chấm ở game)* |
| **Lesson 48** | Book p. 90–91<br>PDF p. 97–98 | *Place Value: Part 1:*<br>1. **Bảng phấn xanh `tens | ones` (6 bảng tr.90 + 4 bảng tr.91):** Đọc số thanh chục (có cả trường hợp **0 thanh chục** như số `4`!) + số ô đơn vị rời → ghép thành số tổng (`12, 13, 15, 4, 11, 14` và các số nhiều chục)<br>2. ***Chalk Addition* (Book p. 91 / PDF p. 98):** Cộng phấn bảng gồm cả phép cộng số lớn `+1` **không có hình đếm** (`2+2`, `3+2`, `18+1`, `2+4`, `5+2`) | • #1: **Nâng cấp lớn `place_value_chalkboard`** (mở rộng từ `place_value_teens` lên 0–4 thanh chục)<br>• #2: `addition_basic` (chế độ tính nhẩm không hình) |
| **Lesson 49** | Book p. 92–93<br>PDF p. 99–100 | *Ordinal Numbers: Part 2:*<br>1. 6 chiếc cúp vô địch (`1st → 6th`)<br>2. Lái xe dừng lần lượt ở 6 biển báo giao thông dọc đường (`1st–6th`), gọi tên hình & nội dung biển báo<br>3. **Vali xếp chồng dọc trên nóc xe (`1st` ở dưới cùng → `3rd` trên cùng)** & **5 cửa sổ xe (`1st` phía trước → `5th` phía sau)**<br>4. ***Number Signs* (Book p. 93 / PDF p. 100):** Liền trước/sau cho `15, 13, 18` dựa trên biển báo `12–19` + phần hình cắt chuẩn bị cho L50 | • #1–#3: Mở rộng **`ordinal_numbers`** lên `1st–6th` & thêm **trục dọc (vali xếp chồng)**<br>• #4: `one_more_less` |
| **Lesson 50** | Book p. 94–95<br>PDF p. 101–102 | *Sorting by Color and Shape:*<br>1. **Phân loại theo Màu sắc** (đặt các hình vào đúng ô màu cam, xanh dương, xanh lá, vàng)<br>2. **Phân loại theo Hình dạng** (tròn, vuông, tam giác, chữ nhật — bất kể màu gì)<br>3. **Ghép cặp cùng màu/hình rồi Cộng số ghi trên hình** (ví dụ 2 hình vuông cam mang số `3` và `4` → `3 + 4 = 7`)<br>4. **Xây nhà bằng hình theo màu chỉ định** (Nhà xanh dương, Nhà xanh lá, Nhà cam) rồi lái xe dọc đường đếm cách 10 (`10 → 80`) + tập tô `7–11` | • #1–#3: **Dạng mới cốt lõi (`sorting_classify`)**<br>• #4: Kết hợp `skip_counting_10s` |

#### B. Đặc tả chi tiết các dạng bài tập cần xây dựng cho Chặng 6

##### 6.1. Nâng cấp `tally_marks` lên `6–10` (*Lesson 41*)
- **Mục tiêu:** Thành thạo đọc nhanh và tạo nhóm gạch đếm có 1 bó `5` + lẻ (`6–9`) và 2 bó `5` (`10`), mô phỏng tiệm may của bà Adisa (kim ghim / que gỗ).
- **Cơ chế nâng cấp:**
  - Khi tạo gạch đếm (`tally_make`): chạm lần 1–4 vẽ 4 nét đứng, lần 5 tự động bó chéo thành **Bó 5 đầu tiên**; chạm lần 6–9 mở nhóm mới bên phải; chạm lần 10 tự động bó chéo thành **Bó 5 thứ hai** kèm giọng đọc *"Năm cộng năm là mười — hai bó năm!"*.
  - Khi đọc gạch đếm (`tally_read`): thêm gợi ý chạm vào cả bó 5 sẽ vang ngay tiếng *"Năm!"* rồi đếm nối tiếp *"Sáu, Bảy, Tám!"*.

##### 6.2. `shapes_spatial` → Nhánh `triangles_mastery` (*Lesson 43, 45*)
- **Các biến thể:**
  - **6.2A — Săn tam giác chuẩn vs Hình bẫy (`triangle_filter` — L43 tr.82):** Hiện 6 hình (3 tam giác thật xoay nhiều tư thế: đều, cân nhọn, nằm ngang; 3 hình bẫy: hình 3 nét nhưng hở góc/hở đáy, hình thang 4 cạnh, góc chữ V 2 cạnh). Bé chạm chọn đúng tất cả hình tam giác. Khi bấm nhầm hình bẫy, giọng đọc chỉ rõ nguyên nhân: *"Ôi, hình này bị hở góc rồi / có tận 4 cạnh rồi — tam giác phải có đúng 3 cạnh thẳng nối kín nhau nhé!"*.
  - **6.2B — Khép cạnh thứ 3 (`triangle_close_side` — L43 tr.82):** Hiện 2 cạnh tạo thành góc mở với 2 chấm sáng ở 2 đầu mút → bé chạm nối 2 chấm để vẽ cạnh thứ 3 hoàn thiện hình tam giác!
  - **6.2C — Đếm & Tô tam giác trong hình ghép (`triangle_count_scene` — L43 tr.83, L45 tr.87):** Chạm tô màu từng tam giác ẩn trong hình con vật/ngôi nhà/thuyền rồi chọn tổng số tam giác.

##### 6.3. `hundreds_chart` — Bảng trăm `1–100` (*Lesson 44, 45*)
- **Các biến thể:**
  - **6.3A — Khám phá quy luật cột & Tìm số (`chart_find_and_pattern` — L44 tr.84):** Hiện Bảng trăm `10×10` (màu sáng dịu, số to rõ; trên mobile có nút phóng to theo nửa trên `1–50` / nửa dưới `51–100` hoặc hiển thị dạng cuộn gọn). Gồm 3 nhiệm vụ:
    1. Chạm tìm số được đọc to (ví dụ `27`, `40`, `99`, `100`).
    2. Quan sát 1 cột dọc (ví dụ `7, 17, 27, 37...`) rồi chạm chọn số tiếp theo trong cột (`47`).
    3. Tìm **số liền trước** ngay bên trái trên bảng trăm (`100 → 99`, `40 → 39`, `27 → 26`).
  - **6.3B — Xếp 3 mảnh Bảng trăm bị xáo trộn (`chart_order_chunks` — L45 tr.87):** Hiện 3 băng số cắt từ bảng trăm bị trộn thứ tự (ví dụ `[19..30]`, `[1..6]`, `[7..18]`). Bé chạm đánh số `1 → 2 → 3` để xếp lại đúng thứ tự tăng dần.

##### 6.4. `skip_counting_10s` — Đếm nhảy cách 10 (`10 → 100`) (*Lesson 45, 50*)
- **Các biến thể:**
  - **6.4A — Ném đá thia lia qua sông (*Skipping Stones* — L45 tr.86 / PDF p. 93):** Bức tranh mặt sông rộng có 15–18 viên đá đánh số trộn lẫn (`10, 20, 30, 40, 50, 60` xen với các số nhiễu `1, 2, 3, 4, 5, 7, 8, 9`). Bé chạm lần lượt vào các viên đá `10 → 20 → 30 → 40 → 50 → 60` (hoặc lên tới `100`) để viên đá nhảy thia lia tung bọt nước sang bờ bên kia!
  - **6.4B — Điền số tròn chục còn thiếu (`tens_sequence_fill`):** Đoàn tàu / đường ô tô mang các số `10, 20, [?], 40, 50, [?], 70...` → bé chọn số tròn chục điền vào chỗ trống.

##### 6.5. `place_value_chalkboard` — Bảng phấn Hàng Chục & Hàng Đơn vị mở rộng (*Lesson 48*)
- **Mục tiêu:** Chuyển từ `place_value_teens` (chỉ có 1 thanh chục ở Unit 1) sang tổng quát hóa **0, 1, 2, 3, 4 thanh chục** (`4`, `11–19`, `20–49`).
- **Cơ chế (mô phỏng Book p. 90 / PDF p. 97):**
  - Bảng phấn xanh chia 2 cột: **`Hàng Chục (tens)`** (các thanh dọc 10 ô vàng) | **`Hàng Đơn vị (ones)`** (các ô vuông vàng rời).
  - Đặc biệt có cả bài **0 thanh chục** (ví dụ cột `tens` trống trơn, cột `ones` có 4 ô → số **`4`**) để bé không điền máy móc số `1`!
  - Bé điền 2 ô trắng (mấy chục? mấy đơn vị?) → ghép thành số tổng ở ô xanh bên dưới (hoặc chọn 1 trong 3 đáp án trắc nghiệm có gài bẫy đảo vị trí như `13` vs `31`).

##### 6.6. `sorting_classify` — Phân loại theo Màu sắc & Hình dạng (*Lesson 50*)
- **Các biến thể:**
  - **6.6A — Phân loại 1 tiêu chí (`sort_by_color` / `sort_by_shape` — L50 tr.94):** Hiện 6–8 thẻ hình (vuông, tròn, tam giác, chữ nhật nhiều màu) và 3–4 khay đích.
    - Vòng 1: Khay gắn nhãn **Màu sắc** (Cam / Xanh dương / Xanh lá / Vàng) → bé chạm thẻ rồi chạm khay đúng màu.
    - Vòng 2: Khay gắn nhãn **Hình dạng** (Vuông / Tròn / Tam giác / Chữ nhật) → bé phải bỏ qua màu sắc và chỉ xếp theo đúng hình!
  - **6.6B — Chọn cặp cùng thuộc tính & Cộng số (`sort_match_add` — L50 tr.94):** Mỗi hình có ghi sẵn một số nhỏ (`1–5`). Bé chọn 2 hình giống nhau (cùng hình hoặc cùng màu theo yêu cầu) đặt vào 2 ô cộng rồi tính tổng `[a] + [b] = ?`.

---

### ⏰ CHẶNG 7: Đọc Đồng Hồ Giờ Đúng, Viết Số 20, Trái–Phải, Toán Có Lời Văn, Pattern Blocks & Bằng/Không Bằng (Lessons 51–62)

- **Nguồn sách:** `Book p. 96–124` | `PDF p. 103–131`.
- **Mục tiêu sư phạm:**
  - Làm chủ hoàn toàn kỹ năng **Đọc & Đặt giờ đúng trên Đồng hồ kim (`Analog`) và Đồng hồ điện tử (`Digital`)**: thuộc vị trí 1–12 theo chiều kim đồng hồ, phân biệt kim giờ (ngắn) và kim phút (dài chỉ đúng `12`), biết đọc & viết định dạng `X:00`.
  - Hiểu bản chất số **`20 = 10 + 10`** và tập viết chuẩn số **`20`**, đọc mượt dải số **`20–40`**.
  - Phân biệt vững **Trái – Phải (*Right & Left*)** bằng mẹo bàn tay trái tạo hình chữ **`L`** (*Left*).
  - Bắt đầu giải **Toán cộng có lời văn (*Addition Stories*)** — chuyển hóa câu chuyện đời thực thành phép tính `a + b = ?`.
  - Trải nghiệm **Ghép hình học (*Pattern Blocks*)**: nhiều hình nhỏ ghép lại tạo thành hình lớn mới.
  - Hiểu ý nghĩa và ký hiệu **Bằng nhau (`=`)** và **Không bằng nhau (`≠`)**.
- **Review Box Chặng 7:** Đếm `0–100`, đếm cách 10 (`10–100`), nhận biết màu đậm/nhạt (*dark/light*), gạch đếm `6, 10`, viết số `11–20`, đọc đồng hồ, giơ tay trái/phải, 7 thứ trong tuần.

#### A. Bảng tra cứu toàn bộ bài học gốc Chặng 7

| Lesson | Trang sách / PDF | Tên bài & Toàn bộ hoạt động gốc trong sách | Mức độ đưa vào game |
|---|---|---|---|
| **Lesson 51** | Book p. 96–97<br>PDF p. 103–104 | *Introduction to Clocks:*<br>1. Phân biệt **Đồng hồ điện tử** (`1:55`) và **Đồng hồ kim** (12 số `1–12` xếp theo chiều kim đồng hồ)<br>2. Điền các số còn thiếu quanh mặt đồng hồ lớn (`1, 3, 5, 7, 8, 10, 11`)<br>3. **8 mặt đồng hồ khuyết 1 số (Book p. 97 / PDF p. 104):** Tìm đúng 1 số bị thiếu trên mỗi đồng hồ (`12, 6, 3, 9, 5, 10, 1, 8`) + đếm tổng số đồng hồ (`8`) | • #1–#3: **Dạng mới cốt lõi (`clock_time` — giai đoạn 1: Mặt đồng hồ)** |
| **Lesson 52** | Book p. 98–99<br>PDF p. 105–106 | *Time: Part 1 — Nala đi chọn mèo con:*<br>1. Học **kim phút dài** (luôn chỉ số `12` khi tròn giờ) và **kim giờ ngắn** (chỉ vào số giờ); so sánh `8:00` trên đồng hồ số & kim<br>2. Theo chân Nala: đến tiệm thú cưng lúc `9:00`, nông trại `10:00`, tiệm thứ hai `11:00`<br>3. **Nối đồng hồ số với đồng hồ kim** (`8:00`, `1:00`, `10:00`)<br>4. ***Clock Addition* (Book p. 99 / PDF p. 106):** `2+1`, `18+1`, `6+1`, `2+2`, `3+2` | • #1–#3: **`clock_time` — giai đoạn 2 (Đọc & Ghép giờ đúng)**<br>• #4: `addition_basic` |
| **Lesson 53** | Book p. 100–101<br>PDF p. 107–108 | *Writing the Number 20:*<br>1. Tập viết số **`20`** (số `2` đứng trước số `0`)<br>2. **Đếm nối tiếp từ 18 cây nhỏ** + 1 hoặc 2 cây lớn = `19` hoặc `20`<br>3. Nhận biết **`10 + 10 = 20`** qua 2 thanh chục đầy và 2 khung 10 ô đầy<br>4. **Đồng hồ (Book p. 101 / PDF p. 108):** Chọn đồng hồ số khớp với đồng hồ kim (3 bài); **vẽ kim chỉ `3:00`** | • #1: Thêm nét số **`20`** vào `tracing.js`<br>• #2, #3: `count_on_group` & `ten_sticks`/`ten_frame_count` (mốc 20)<br>• #4: `clock_time` (đặt kim giờ) |
| **Lesson 54** | Book p. 102–103<br>PDF p. 109–110 | *Numbers 20 to 40: Part 2 — Thomas ở Úc:*<br>1. Nhận diện hàng 20 (`20–30`, bắt đầu bằng số `2`) và hàng 30 (`30–40`)<br>2. Đọc số từ **2 thanh chục đầy (`20`) + thanh lẻ**<br>3. ***Outback Racing* (Book p. 103 / PDF p. 110):** Đường đua `20–40` — lái xe tới số được gọi (`31, 35, 29, 37, 39`) và **lái lùi** từ `40` về `30`, `24`<br>4. Cộng số trên ô tô (`3+3`, `4+2`, `4+3`, `5+3`) | • #1–#3: Mở rộng **`large_numbers_id`** (bản đồ đường đua *Outback Racing* `20–40`) & `place_value_chalkboard`<br>• #4: `addition_basic` |
| **Lesson 55** | Book p. 104–105<br>PDF p. 111–112 | *Time: Part 2:*<br>1. ***Clocks Around the World Game* (Book p. 104 / PDF p. 111):** Vòng quanh 6 đồng hồ theo chiều kim đồng hồ đọc nhanh giờ đúng (có thể đua thời gian)<br>2. **Tung xúc xắc `1–6` → đặt kim giờ ngắn** tương ứng trên đồng hồ (Book p. 105)<br>3. Đọc đồng hồ kim chọn đồng hồ số đúng (3 bài) | • Toàn bộ #1–#3: **`clock_time`** (chế độ đọc liên hoàn & tung xúc xắc xoay kim) |
| **Lesson 56** | Book p. 106–108<br>PDF p. 113–115 | *Right and Left: Part 1:*<br>1. **Ngã ba đường của Sam:** Chỉ đường rẽ phải, đường rẽ trái<br>2. **Quy tắc bàn tay chữ `L` (*L for Left*):** Bàn tay trái úp xuống tạo chữ `L` giữa ngón cái & ngón trỏ + trò giấu quân cờ trong tay đoán trái/phải<br>3. **Định vị trái/phải theo vật mốc:** Vịt bên phải/trái ao, ngôi sao bên trái/phải mặt trăng, ngôi nhà ở giữa & bên phải<br>4. Tập tô `16–19`, **Ghép tranh không gian** & ghép thẻ tạo 4 phép tính cộng (Book p. 107 / PDF p. 114) | • #1–#3: **Dạng mới cốt lõi (`right_and_left`)**<br>• #4: `addition_basic` → `add_build_equation` |
| **Lesson 57** | Book p. 109–110<br>PDF p. 116–117 | *Addition Stories: Part 1 — Sân sau của Kate & Sarah:*<br>1. 5 câu chuyện cộng (nhà cây `1+1`, xích đu `1+1`, mời bạn `1+2`, ống nhòm chim `3+2`, mang sách `2+4`) — đọc chuyện → tự lập phương trình & giải<br>2. ***Clock Practice* (Book p. 110 / PDF p. 117):** Viết giờ (`__:00`) cho 7 đồng hồ kim | • #1: **Dạng mới cốt lõi (`addition_stories`)**<br>• #2: `clock_time` |
| **Lesson 58** | Book p. 111–115<br>PDF p. 118–122 | *Pattern Blocks:*<br>1. Khám phá **2 hình thang đỏ ghép thành 1 lục giác vàng**<br>2. ***Color by Number* cộng `+1` (Book p. 113 / PDF p. 120):** Các vùng `14+1`..`18+1` ứng với màu `15–19`<br>3. **Ghép khối vào hình mẫu có sẵn** (Book p. 114 / PDF p. 121)<br>4. **Thử thách ghép khối (Book p. 115 / PDF p. 122):** Dùng **1 lục giác vàng + 3 tam giác xanh** lấp đầy hình tam giác tím lớn; dùng **4 hình vuông cam** ghép thành 1 hình vuông lớn (`2×2`) và 1 hình chữ nhật dài (`1×4`)<br>5. ***Pattern Block Addition*:** `4+3`, `3+2`, `2+5`, `19+1`, `2+2` | • #1, #3, #4: **Dạng mới cốt lõi (`pattern_blocks`)**<br>• #2: `bonus_puzzles` → `color_by_addition`<br>• #5: `addition_basic` |
| **Lesson 59** | Book p. 116–117<br>PDF p. 123–124 | *One More, One Less: Part 3 — Gấu trúc ăn tre:*<br>1. Cây tre số `1–19`: viết ít hơn 1 / nhiều hơn 1 cho `12, 13, 15, 16` + bài toán miệng lá tre (`14-1`, `17+1`)<br>2. ***Panda Path* (Book p. 117 / PDF p. 124):** Liền trước/sau cho `16, 17, 18` & ô chấm tròn `[n-1] [n] [n+1]` | • Ôn mở rộng **`one_more_less`** (bối cảnh Gấu trúc) |
| **Lesson 60** | Book p. 118–119<br>PDF p. 125–126 | *Equal and Not Equal:*<br>1. Dạy khái niệm **Bằng nhau (`=`)** và **Không bằng nhau (`≠` — dấu `=` có gạch chéo)** qua 2 đống que tính<br>2. So sánh 2 nhóm đồ vật (sỏi `5 = 5`, cây thông `5 ≠ 3`) → điền dấu `=` hoặc `≠`<br>3. **Vẽ gạch đếm `=` (bằng)** số cây (6, 10) và **vẽ gạch đếm `≠` (không bằng)** số lá (6, 9)<br>4. ***National Park Road Trip Game* (Book p. 119 / PDF p. 126):** Tung xúc xắc `7–12` + lệnh "Bằng" hoặc "Không bằng" → lái xe tới địa điểm đúng hoặc bất kỳ điểm nào khác | • Toàn bộ #1–#4: **Dạng mới cốt lõi (`equal_not_equal`)** |
| **Lesson 61** | Book p. 120–121<br>PDF p. 127–128 | *Time: Part 3 — Bài tập của Belle:*<br>1. Ôn `5:00`, viết giờ cho phiếu bài tập của Belle<br>2. ***Four in a Row Clock Game* (Book p. 121 / PDF p. 128):** Tung 2 xúc xắc (`1–6` & `7–12`), chọn 1 trong 2 số rồi đánh dấu ô đồng hồ tương ứng để tạo hàng 4 liên tiếp (ngang/dọc/chéo) | • #1: `clock_time`<br>• #2: Rất hợp làm biến thể **Cờ ca-rô Đồng hồ 4-in-a-row** (hoặc chế độ Đối kháng `duel.js`!) |
| **Lesson 62** | Book p. 122–124<br>PDF p. 129–131 | *Addition Stories: Part 2 — Nhà kính xương rồng của Caleb:*<br>1. Đếm chậu xương rồng theo hàng 10 (**đếm cách 10**), chỉ chậu hoa bên trái/bên phải bàn<br>2. 5 câu chuyện cộng về Caleb (`3+3`, `4+4`, `2+2`, `3+4`, `19+1`)<br>3. ***Cactus Addition* & *Mama's Pots Addition* (Book p. 124 / PDF p. 131):** Cộng ngang gồm cả `20+0`, `19+1`, `18+1`, `3+4`, `2+5` | • #2: **`addition_stories`** (bộ chuyện mở rộng tổng đến `8` và `19+1=20`)<br>• #1, #3: Ôn `skip_counting_10s`, `right_and_left`, `addition_basic` |

#### B. Đặc tả chi tiết các dạng bài tập cần xây dựng cho Chặng 7

##### 7.1. `clock_time` — Làm quen & Đọc Đồng hồ giờ đúng (*Lessons 51, 52, 53, 55, 57, 61, 69*)
- **Mục tiêu:** Đọc chính xác giờ đúng `1:00 → 12:00`, chuyển đổi mượt giữa đồng hồ kim (*Analog*) và đồng hồ điện tử (*Digital*), và tự đặt kim giờ đúng.
- **Các biến thể (Sub-modes theo đúng độ khó tăng dần của sách):**
  - **7.1A — Tìm số bị thiếu trên mặt đồng hồ (`clock_missing_num` — L51 tr.96–97):** Hiển thị mặt đồng hồ tròn thiếu 1–2 con số (đánh dấu `?` nhấp nháy). Bé dựa theo thứ tự vòng tròn `1 → 12` theo chiều kim đồng hồ để chọn số điền vào.
  - **7.1B — Nhận biết kim giờ / kim phút & Đồng hồ đúng giờ (`clock_parts_check` — L52 tr.98, L69 tr.138):** Hỏi *"Kim NGẮN đang chỉ số mấy?"*, *"Đồng hồ nào đang chỉ ĐÚNG GIỜ (kim dài chỉ đúng số 12)?"* (chọn 1 trong 3 đồng hồ, 2 đồng hồ kia kim dài chỉ lệch sang số `3` hoặc `6`).
  - **7.1C — Đọc đồng hồ kim chọn đồng hồ số (`clock_read_to_digital` — L52, L53, L55, L57):** Hiển thị đồng hồ kim lớn (có câu chuyện dẫn nhập như Nala đi thăm mèo con) và 3–4 đồng hồ điện tử (`8:00`, `9:00`, `12:00`…) — bé chạm chọn đúng giờ.
  - **7.1D — Xoay/Đặt kim giờ đúng (`clock_set_hands` — L53 tr.101, L55 tr.105, L63, L65, L75):** Cho đề giờ (ví dụ **`3:00`** hoặc tung xúc xắc ra số `5`), kim phút dài cố định sẵn ở số **`12`**. Bé chạm trực tiếp vào số `3` trên mặt đồng hồ (hoặc bấm nút xoay ↺/↻) để kim giờ ngắn quay tới đúng số `3`, rồi bấm "✅ Đặt xong!".

##### 7.2. `right_and_left` — Phân biệt Trái & Phải chuyên sâu (*Lessons 56, 71*)
- **Mục tiêu:** Nhận biết chính xác hướng Trái / Phải cả trên cơ thể lẫn so với một vật làm mốc trong tranh.
- **Các biến thể:**
  - **7.2A — Quy tắc bàn tay chữ `L` & Ngã rẽ (`rl_hand_and_fork` — L56 tr.106):**
    - Hiện 2 bàn tay úp xuống (một tay sáng nổi bật chữ **`L`** ở ngón cái–ngón trỏ bên trái) kèm lời nhắc vui *"Tay TRÁI tạo thành chữ L nhé!"*.
    - Hiện con đường phân nhánh hình chữ Y (ngã ba của Sam): bé chạm chọn nhánh rẽ **BÊN PHẢI** hoặc **BÊN TRÁI** theo giọng đọc.
  - **7.2B — Tìm vật bên trái / bên phải vật mốc (`rl_scene_relative` — L56 tr.106, L71 tr.142):**
    - Hiển thị bức tranh trực quan có vật trung tâm rõ ràng (ao vịt, mặt trăng, thân cây lớn, cánh cửa) và các vật ở 2 phía (chú hươu, xe đạp, cái thang, xích đu, 2 bóng đèn, 3 ngôi nhà).
    - Câu hỏi 2 chiều:
      1. *"Bé hãy chạm vào chú vịt ở **BÊN PHẢI** cái ao!"*
      2. *"Chiếc xe đạp đang ở **BÊN TRÁI** hay **BÊN PHẢI** cái cây?"* → chọn 2 nút lớn `⬅️ BÊN TRÁI` | `BÊN PHẢI ➡️`.

##### 7.3. `addition_stories` — Toán cộng có lời văn (*Lessons 57, 62*)
- **Mục tiêu:** Đọc/nghe hiểu tình huống truyện, trích xuất được 2 số hạng và lập phép cộng tìm tổng.
- **Cơ chế chơi (tối ưu cho trẻ chưa đọc sõi chữ):**
  - **Giọng đọc tiếng Việt tự động kể truyện chậm rãi**, đồng thời minh họa động từng cảnh ngắn trên sân khấu (ví dụ: cảnh 1 hiện *Kate mời 1 bạn nhỏ*, cảnh 2 hiện *Sarah mời thêm 2 bạn nhỏ* bước vào nhà cây).
  - Bên dưới hiển thị thanh phương trình 3 ô: **`[ ? ]  +  [ ? ]  =  [ ? ]`** (hoặc ở mức Dễ điền sẵn 2 số hạng `1 + 2 = [ ? ]`, ở mức Vừa/Khó bé chạm điền đủ cả 3 số!).
  - Kho câu chuyện mẫu bám sát sách: Sân sau Kate & Sarah (nhà cây `1+1`, xích đu `1+1`, bạn bè `1+2`, chim `3+2`, sách `2+4`), Nhà kính Caleb (hạt xương rồng `3+3`, gai `4+4`, tưới cây `2+2`, hoa đêm `3+4`, chậu cây `19+1`), cộng thêm bộ chuyện Công Chúa / Hoàng Tử cổ tích.

##### 7.4. `pattern_blocks` — Ghép hình học Pattern Blocks (*Lesson 58*)
- **Mục tiêu:** Nhận thức sự phân tách và hợp nhất hình học (2 hình thang = 1 lục giác; 1 lục giác + 3 tam giác = 1 tam giác lớn; 4 hình vuông nhỏ = 1 hình vuông lớn hoặc 1 hình chữ nhật dài).
- **Cơ chế tương tác tối giản cho trẻ 4–6 tuổi (chạm lắp khít — không bắt xoay góc phức tạp):**
  - Hiển thị khung viền mục tiêu màu tím (có đường nét đứt chia ô mờ ở chế độ Dễ, và khung trơn ở chế độ Vừa/Khó).
  - Bên dưới có khay các khối màu chuẩn Pattern Blocks: **Lục giác vàng**, **Hình thang đỏ**, **Tam giác xanh lá**, **Hình vuông cam**, **Hình thoi xanh dương**.
  - Bé chạm chọn khối ở khay rồi chạm vào vùng trống tương ứng trong khung (khối tự bay khớp khít vào đúng hướng) đến khi lấp đầy hoàn toàn khung tím!
  - Các bài toán chuẩn từ L58:
    1. Lấp đầy 1 Lục giác vàng bằng **2 Hình thang đỏ** (hoặc 6 Tam giác xanh).
    2. Lấp đầy Tam giác tím lớn bằng **1 Lục giác vàng + 3 Tam giác xanh** (Book p. 115 / PDF p. 122).
    3. Dùng **4 Hình vuông cam** bấm xếp thành **Hình vuông lớn `2×2`** hoặc **Hình chữ nhật dài `1×4`**.

##### 7.5. `equal_not_equal` — Bằng nhau (`=`) & Không bằng nhau (`≠`) (*Lesson 60*)
- **Mục tiêu:** Phân biệt chính xác 2 ký hiệu `=` và `≠` khi so sánh hai tập hợp đồ vật, gạch đếm hoặc chữ số.
- **Các biến thể:**
  - **7.5A — So sánh 2 nhóm đặt dấu `=` hoặc `≠` (`eq_pick_sign` — L60 tr.118):** Hai khay đồ vật (viên sỏi, cây thông, quả dâu, gạch đếm) đặt 2 bên, giữa là ô trống `?`. Bé chọn 1 trong 2 nút lớn: **`=` (Bằng nhau)** hoặc **`≠` (Không bằng nhau)**.
  - **7.5B — Tạo nhóm gạch đếm `=` hoặc `≠` (`eq_make_tally` — L60 tr.118):** Trái là nhóm `N` cái cây/chiếc lá, giữa hiện rõ dấu **`=`** hoặc **`≠`**, phải là bảng tạo gạch đếm.
    - Nếu dấu `=`: bé phải tạo đúng `N` gạch.
    - Nếu dấu `≠`: bé tạo **bất kỳ số gạch nào khác `N`** (từ `1–10`) đều được tính đúng — giúp bé hiểu sâu bản chất "không bằng nghĩa là nhiều hơn hoặc ít hơn đều được"!
  - **7.5C — Lái xe Công viên Quốc gia (*National Park Road Trip* — L60 tr.119):** Tung xúc xắc ra số `X` (`7–12`), hệ thống ra lệnh **"Đi tới điểm `=` số X"** hoặc **"Đi tới điểm `≠` số X"** → bé chạm chọn đúng điểm trên bản đồ công viên.

---

### 🚀 CHẶNG 8: Đếm Ngược `10→1`, Quy Luật Lặp (Màu & Hình), Số `40–60`, Tách–Gộp Nâng Cao & Luyện Tổng Hợp (Lessons 63–71)

- **Nguồn sách:** `Book p. 125–143` | `PDF p. 132–150`.
- **Mục tiêu sư phạm:**
  - Thành thạo **Đếm ngược từ `10` về `1`** (*Counting Backward*) — bước đệm trực tiếp chuẩn bị cho **Phép trừ** ở Unit 3.
  - Hiểu bản chất **Quy luật lặp (*Patterns*)**: phân biệt các mẫu `AB`, `ABC`, `ABB`, `AAB`; biết xác định **đơn vị lặp cốt lõi (*repeating unit*)**, điền phần tiếp theo và tự sáng tạo quy luật.
  - Mở rộng nhận diện số lên **`40–60`** (kết hợp đọc nhiều thanh chục `40, 42, 51, 52` và bảng phấn `Place Value Part 2`).
  - Nâng cấp **Số thứ tự** sang tình huống động (có người rời hàng thì vị trí thay đổi!) và **Tách–Gộp số** tìm nhiều cách tách khác nhau của cùng 1 số (`6`, `7`).
- **Review Box Chặng 8:** Đếm `0–100`, đếm ngược `10→1`, đếm cách 10 (`10–100`), đọc đồng hồ kim giờ/phút, nhận biết màu đậm/nhạt, gạch đếm `7, 10`, viết `11–20`.

#### A. Bảng tra cứu toàn bộ bài học gốc Chặng 8

| Lesson | Trang sách / PDF | Tên bài & Toàn bộ hoạt động gốc trong sách | Mức độ đưa vào game |
|---|---|---|---|
| **Lesson 63** | Book p. 125–127<br>PDF p. 132–134 | *Ordinal Numbers: Part 3 — Tiệm bánh mì của John:*<br>1. **Tình huống xếp hàng động:** John đứng sau 4 người → vị trí mấy? (`5th`). Thêm 1 người đứng sau John → người đó là? (`6th`). 1 người phía trước rời đi → John lên vị trí mấy? (`4th`)<br>2. **Số phiếu đặt bánh:** John cầm phiếu số 4 (`4th`) → có mấy đơn trước John? (`3`)<br>3. Phát bánh mì lần lượt từ bố (trái) đến bà (phải); khoanh vị trí `1st–5th` của 5 món đồ (Book p. 126)<br>4. ***Bread Addition*** + điền số thiếu trên 2 đồng hồ & vẽ kim `5:00`, `9:00` (Book p. 127) | • #1, #2: Nâng cấp **`ordinal_numbers`** thêm nhánh **Xếp hàng động (`ordinal_dynamic_line`)**<br>• #4: `addition_basic` & `clock_time` |
| **Lesson 64** | Book p. 128–129<br>PDF p. 135–136 | *Number Bonds: Part 2 — Chú hải ly đốn cây:*<br>1. Đếm 6 cây gỗ → dùng sơ đồ *Whole – Part – Part* tách `6` theo nhiều cách<br>2. Đếm 7 cây gỗ → **tìm đủ 5 cách tách khác nhau của số `7`** và viết 5 phép cộng `[a] + [b] = 7` | • Nâng cấp **`number_bonds`** thêm chế độ **Thử thách tìm `K` cách tách khác nhau** (cho `6, 7`, không trùng cặp trước đó) |
| **Lesson 65** | Book p. 130–131<br>PDF p. 137–138 | *Counting Backward: 10 to 1:*<br>1. Bớt dần từng que tính từ `10 → 0`<br>2. **Phóng tàu con thoi (*Space Shuttle Countdown*):** Đếm ngược dọc `10 → 1`<br>3. **Hành tinh số liền trước:** Viết số đứng ngay trước `10, 8, 6, 5, 3, 2`<br>4. **Trục số đếm ngược khuyết (`10, _, 8, _, 6, _, 4, _, _, _`)** & **Dãy 10 hành tinh đếm ngược** (`[10], 9, [8], 7, [6], 5, [4], 3, [2], 1`)<br>5. ***Space Addition*** + điền mặt đồng hồ & vẽ kim `4:00`, `8:00` (Book p. 131) | • #1–#4: **Dạng mới cốt lõi (`counting_backward`)**<br>• #5: `addition_basic` & `clock_time` |
| **Lesson 66** | Book p. 132–133<br>PDF p. 139–140 | *Patterns: Part 1 — Chăn dệt & Thắt lưng hạt cườm của Nina:*<br>1. Khám phá họa tiết sọc zigzag lặp trên chăn: `AB` (trắng–xám), `ABC` (vàng–xanh–trắng), `ABB` (vàng–xanh–xanh)<br>2. **Hoàn thiện sọc chăn còn trống** (`đỏ–xanh–đỏ–xanh–?–?–?`)<br>3. Tự tạo quy luật màu trên chiếc chăn trống<br>4. ***Nina's Beaded Belts* (Book p. 133 / PDF p. 140):** Tô màu các hạt cườm trắng để tiếp tục quy luật + ***Bead Addition*** | • #1–#4: **Dạng mới cốt lõi (`patterns_visual` — Màu sắc)** |
| **Lesson 67** | Book p. 134–135<br>PDF p. 141–142 | *Numbers 40 to 60: Part 1 — Đảo Hawaii của Melia:*<br>1. **Bản đồ bờ biển Hawaii `40–60` (Book p. 135 / PDF p. 142):** Lái xe đọc số `40 → 60`; dừng ở điểm `48, 52, 57, 43` xem bắt gặp loài thú biển nào (ngỗng nene, hải cẩu, rùa biển)<br>2. **Đọc thanh chục lớn (`40/30`, `40/42`, `52/51`):** Đếm thanh đầy theo chục rồi đếm tiếp lẻ | • #1: Mở rộng **`large_numbers_id`** (bản đồ Hawaii `40–60`)<br>• #2: `place_value_chalkboard` (nhiều thanh chục) |
| **Lesson 68** | Book p. 136–137<br>PDF p. 143–144 | *Place Value: Part 2 — Bảng phấn của Calvin & Tina:*<br>1. 4 bảng phấn `tens | ones` → đọc chục, đọc đơn vị, ghép số tổng và chọn 1 trong 2 sticker thưởng<br>2. ***Chalk Addition*** + **Liền trước / Liền sau từ bảng `Tens | Ones`** (`21`, `20` — Book p. 137 / PDF p. 144) | • #1, #2: **`place_value_chalkboard`** (có sticker thưởng & nối `one_more_less` mốc `20, 21`) |
| **Lesson 69** | Book p. 138–139<br>PDF p. 145–146 | *Time: Part 4 — Phiếu đồng hồ của Belle:*<br>1. **Khoanh đồng hồ có kim phút chỉ đúng số `12`** (phân biệt tròn giờ vs lệch giờ)<br>2. Tự viết đầy đủ cả số giờ lẫn `:00` (`[h] : [0][0]`)<br>3. Chơi lại ***Four in a Row Clock Game*** (Book p. 139) | • Toàn bộ #1–#3: **`clock_time`** (nhánh kiểm tra tròn giờ & nhập `:00`) |
| **Lesson 70** | Book p. 140–141<br>PDF p. 147–148 | *Patterns: Part 2 — Thiệp zigzag của Amy:*<br>1. Quy luật hình dạng (`tim–tim–tròn` = `AAB`) & quy luật màu sắc (`xanh–đỏ–đỏ` = `ABB`)<br>2. **Chọn đúng "Khối lặp cốt lõi" (*Repeating Unit*):** Nhìn dây zigzag (`○ △ ○ △…`, `○ ✿ ✿ ○ ✿ ✿…`) rồi khoanh khung chứa đoạn lặp gốc (`[○ △]`, `[○ ✿ ✿]`)<br>3. Vẽ tiếp hình màu còn thiếu trên dây zigzag (`▲ ● ▲ ▲ ● ▲ …`) & tự sáng tạo<br>4. ***Special Delivery on Lilac Lane* (Book p. 141 / PDF p. 148):** Lái xe giao thiệp giải 7 phép cộng ở các ngôi nhà + tập tô `11–14` | • #1–#3: Mở rộng **`patterns_visual`** thêm **Quy luật Hình học** & **Tìm khối lặp cốt lõi (`pattern_find_unit`)**<br>• #4: `addition_basic` |
| **Lesson 71** | Book p. 142–143<br>PDF p. 149–150 | *Right and Left: Part 2:*<br>1. Bức tranh ngôi nhà & cây lớn: xác định hươu, xe đạp, thang, xích đu ở **bên trái/phải cái cây**, đèn ở **bên phải cửa**<br>2. Trò nhanh tay đặt `N` que vào tay trái/phải + vận động cơ thể (ngoài màn hình)<br>3. ***Toy Car Addition***, tìm & tô **2 hình vuông chuẩn (4 cạnh bằng nhau)** trên mỗi hình, và **Điền số thiếu trên Bảng số `1–20`** (Book p. 143 / PDF p. 150) | • #1: Mở rộng **`right_and_left`**<br>• #3: Ôn `shapes_spatial` & `hundreds_chart` (`1–20`) |

#### B. Đặc tả chi tiết các dạng bài tập cần xây dựng cho Chặng 8

##### 8.1. `counting_backward` — Đếm ngược `10 → 1` phóng tên lửa (*Lesson 65*)
- **Mục tiêu:** Đếm xuôi–ngược linh hoạt từ `10` về `1`, biết tìm số đứng ngay trước một số bất kỳ (bước đệm tự nhiên cho phép trừ `-1`).
- **Các biến thể:**
  - **8.1A — Bệ phóng Tên lửa đếm ngược (`rocket_countdown` — L65 tr.130):** Tên lửa cổ tích đứng trên bệ phóng, bên cạnh là thang đếm ngược `10 → 1` với các nút số xáo trộn (hoặc một số bậc bị khuyết như `10, [?], 8, [?], 6, [?], 4, [?], [?], [?]`). Bé chạm chọn lần lượt từng số đếm ngược — mỗi bậc đúng lửa động cơ sáng mạnh hơn; chạm tới `1` tên lửa phóng vút lên bầu trời sao!
  - **8.1B — Hành tinh liền trước (`planet_before` — L65 tr.130):** Hiện một hành tinh rỗng đứng bên trái con số (ví dụ `[ 🪐? ]  8`). Hỏi: *"Khi đếm ngược từ 10, số nào đứng ngay sau số 8 (số đứng trước 8)?"* → bé chọn **`7`**.

##### 8.2. `patterns_visual` — Quy luật lặp Màu sắc & Hình dạng (*Lessons 66, 70*)
- **Mục tiêu:** Nhận ra cấu trúc lặp có chu kỳ (`AB`, `ABC`, `ABB`, `AAB`) — tư duy cốt lõi về quy luật toán học.
- **Các biến thể:**
  - **8.2A — Hoàn thiện chăn zigzag & chuỗi hạt cườm (`pattern_complete` — L66 tr.132–133, L70 tr.140):**
    - Hiện dải băng chăn zigzag (hoặc vòng hạt cườm / đường zigzag hình học) đã có sẵn 2 chu kỳ đầu và chừa trống 2–3 vị trí cuối (ví dụ: 🟡🔵⚪ 🟡🔵⚪ `[?]` `[?]` `[?]`, hoặc 🔺🟡🔺 🔺🟡🔺 `[?]` `[?]`).
    - Bé chạm bảng màu/hình ở dưới để điền đúng các ô trống theo đúng quy luật. Khi bé đọc sai, giọng đọc nhịp nhàng đọc lại chuỗi từ đầu để bé tự nghe ra nhịp lặp (*"Vàng, xanh, trắng — vàng, xanh, trắng — tiếp theo là màu gì nhỉ?"*).
  - **8.2B — Tìm khối lặp cốt lõi (*Repeating Unit* — L70 tr.140 / PDF p. 147):**
    - Hiện dây zigzag dài: `⚪ ✿ ✿  ⚪ ✿ ✿  ⚪ ✿ ✿`.
    - Dưới có 3 khung thẻ: `[ ⚪ ⚪ ✿ ]`, `[ ⚪ ✿ ✿ ]`, `[ ⚪ ⚪ ⚪ ]`.
    - Hỏi: *"Nhóm hình nào đang lặp đi lặp lại trên dây?"* → Bé chạm chọn đúng `[ ⚪ ✿ ✿ ]`. Khi chọn đúng, game tự động đóng khung sáng từng chu kỳ trên dây để bé nhìn rõ!
  - **8.2C — *(Thưởng sáng tạo)* Tự dệt chiếc chăn quy luật của bé (`pattern_create` — L66 tr.132):** Cho 6 sọc trắng; bé chọn 2 hoặc 3 màu tự tô thành quy luật lặp hợp lệ (`ABABAB` hoặc `ABCABC`).

##### 8.3. `large_numbers_id` — Thám hiểm bản đồ nhận diện số `20–60` (*Lessons 42, 54, 67, 73*)
- **Mục tiêu:** Đọc chính xác tên số có 2 chữ số `20–60`, phân biệt các số dễ nhầm (`21` vs `12`, `43` vs `34`, `52` vs `51`).
- **Cơ chế:**
  - Bản đồ phiêu lưu 2 chủ đề sát sách: **Đường đua Úc *Outback Racing* (`20–40`)** (L54) và **Đảo Hawaii & Núi lửa Kilauea (`40–60`)** (L67, L73).
  - Giọng đọc gọi một số (ví dụ *"Hãy lái xe tới điểm số 48 để thăm chú rùa biển!"*), trên đường có 4–6 trạm gắn số gần nhau (`43, 48, 52, 57, 40`). Bé chạm đúng trạm `48` → xe chạy tới mở khóa hình ảnh chú rùa biển vui nhộn!

---

### 📊 CHẶNG 9: Lịch, Đọc & Lập Biểu Đồ, Tìm Cặp 3 Tiêu Chí, Ước Lượng, Cộng Dọc Domino & Quy Luật Số (Lessons 72–78)

- **Nguồn sách:** `Book p. 144–157` | `PDF p. 151–164`.
- **Mục tiêu sư phạm:**
  - Làm quen **Lịch tháng & 12 tháng trong năm**, hiểu mối quan hệ thời gian **Hôm nay (*Today*) ↔ Hôm qua (*Yesterday*)**.
  - Biết **Đọc biểu đồ thanh ngang** (gióng từ đầu thanh xuống trục số) và **Tự dựng biểu đồ cột đứng** (tô từ dưới lên theo dữ liệu đếm), trả lời câu hỏi phân tích dữ liệu (nhiều nhất, ít nhất, bằng nhau).
  - Nâng cấp kỹ năng so khớp (**Matching Part 2**): kiểm tra đồng thời **3 thuộc tính: Màu + Hình dạng + Kích thước**.
  - Xây dựng trực giác **Ước lượng (*Estimating*)** — nhìn tổng thể đoán khoảng bao nhiêu trước khi đếm kiểm chứng.
  - Làm chủ **Phép cộng đặt tính dọc (*Vertical Addition*)** thông qua mô hình trực quan **quân cờ Domino**, cộng tổng tới `10`.
  - Nhận diện **Quy luật lặp của con số (*Number Patterns*)** trên xúc xắc, thanh chục và khung 10 ô.
- **Review Box Chặng 9:** Đếm `80–100`, đếm ngược `10→1`, viết `16–20`, đọc đồng hồ kim, trả lời hôm nay là thứ mấy & hôm qua là thứ mấy.

#### A. Bảng tra cứu toàn bộ bài học gốc Chặng 9

| Lesson | Trang sách / PDF | Tên bài & Toàn bộ hoạt động gốc trong sách | Mức độ đưa vào game |
|---|---|---|---|
| **Lesson 72** | Book p. 144–145<br>PDF p. 151–152 | *The Calendar: Part 1 — Khu vườn của Erik ở Scotland:*<br>1. Làm quen 12 tháng trên tờ lịch cả năm (Book p. 145): đếm đủ `12` tháng; tính số tháng từ Tháng 5 (gieo hạt) đến Tháng 8 (thu hoạch) = `3` tháng<br>2. **Lịch Tháng 1 (Book p. 144 / PDF p. 151):** Khái niệm **Hôm nay (*Today*)** và **Hôm qua (*Yesterday*)** — khoanh ngày `8`, hỏi hôm qua là ngày mấy (`7`), tương tự với ngày `10 → 9`, `15 → 14`<br>3. ***Calendar Game*:** Tung xúc xắc `7–12` đặt quân cờ lên lịch → đọc ngày hôm nay & hôm qua | • Toàn bộ #1–#3: **Dạng mới cốt lõi (`calendar_basic`)** |
| **Lesson 73** | Book p. 146–147<br>PDF p. 153–154 | *Numbers 40 to 60: Part 2 — Núi lửa Kilauea:*<br>1. **Bản đồ Núi lửa (Book p. 147 / PDF p. 154):** Lái xe qua từng vùng phân cách đọc số `40–60` cạnh các con vật để tới chân núi lửa<br>2. Đọc các nhóm thanh chục lớn (`40–60`) bằng cách đếm cách 10 rồi đếm tiếp 1 | • #1: `large_numbers_id` (Bản đồ Kilauea)<br>• #2: `place_value_chalkboard` |
| **Lesson 74** | Book p. 148–149<br>PDF p. 155–156 | *Reading and Creating Graphs — Tokoni ở đảo Tonga:*<br>1. **Đọc biểu đồ thanh ngang Cá nhiệt đới (Book p. 148 / PDF p. 155):** 5 loài cá màu (vàng `9`, đỏ `6`, xanh dương `8`, hồng `5`, cam `4`) trên trục `1–10` — gióng xuống số để đọc<br>2. **Lập biểu đồ cột đứng San hô (Book p. 149 / PDF p. 156):** Cho sẵn số lượng 5 màu san hô (`7, 3, 4, 5, 5`) → tô cột từ dưới lên; hỏi màu nào nhiều nhất (*hồng*), 2 màu nào bằng nhau (*đỏ & xanh lá*)<br>3. ***Fish Addition*** (không hình đếm: `2+3`, `1+3`, `2+2`, `0+11`, `3+3`) | • #1, #2: **Dạng mới cốt lõi (`bar_graphs`)**<br>• #3: `addition_basic` (chế độ tính nhẩm) |
| **Lesson 75** | Book p. 150–151<br>PDF p. 157–158 | *Matching: Part 2 — Vườn bí ngô & Joseph:*<br>1. **Vườn bí ngô:** Tìm từng cặp bí ngô khớp cả **màu sắc, hình dáng và kích thước** để ghép đôi hết vườn<br>2. **Giày và tất của em gái Joseph:** Nhìn 1 chiếc tất + 1 chiếc giày trong ô xanh → chọn đúng chiếc còn lại khớp **cả hình, cỡ và màu**<br>3. Điền mặt đồng hồ & vẽ kim `7:00`, `9:00` + ***Pumpkin Addition*** (`3+1`, `2+3`, `4+2`, `0+12`, `5+3` — Book p. 151) | • #1, #2: Nâng cấp **`matching_pairs`** thêm nhánh **Khớp 3 tiêu chí (`matching_3attr`)**<br>• #3: `clock_time` & `addition_basic` |
| **Lesson 76** | Book p. 152–153<br>PDF p. 159–160 | *Estimating — Bữa tiệc vẽ lá của Kimball:*<br>1. Nhìn đống lá (không đếm từng cái!) ước lượng xem khoảng `2` hay `10` chiếc (và đống lớn `12` hay `30` chiếc) → sau đó đánh dấu đếm kiểm chứng<br>2. **Ước lượng dung tích hộp:** Đoán xem vừa mấy viên xúc xắc vào hộp tím / hộp xanh rồi xếp thử kiểm chứng<br>3. ***Leaf Graphing* (Book p. 153 / PDF p. 160):** Đếm từng loại lá rồi tô cột hoàn thiện biểu đồ | • #1, #2: **Dạng mới cốt lõi (`estimating_quantity`)**<br>• #3: `bar_graphs` (biến thể đếm hình rồi lập biểu đồ) |
| **Lesson 77** | Book p. 154–155<br>PDF p. 161–162 | *Vertical Addition — Domino:*<br>1. **So sánh Domino ngang vs Domino dọc (Book p. 154 / PDF p. 161):** `[4 | 1]` → `4 + 1 = 5` chuyển sang `[4 / 1]` → `4 / +1 / ___`<br>2. ***Domino Addition*:** 6 phép cộng dọc có quân Domino bên cạnh (`3+3`, `2+4`, `2+5`, `4+6`, `5+3`, `1+2`)<br>3. **3 hoạt động Domino (Book p. 155 / PDF p. 162):** *Domino Number Bonds* (tổng trên, 2 nửa dưới), *Missing Dots* (vẽ thêm chấm vào nửa trống cho đủ tổng `4, 5, 8, 7`), và *Matching Dice* | • #1, #2: **Dạng mới cốt lõi (`vertical_addition_domino`)**<br>• #3: Mở rộng `number_bonds` thêm biến thể **Domino** |
| **Lesson 78** | Book p. 156–157<br>PDF p. 163–164 | *Number Patterns:*<br>1. **Quy luật số trên Xúc xắc:** `1, 2, 1, [?], [?], [?]` và `3, 2, 3, 2, [?], [?]`<br>2. **Quy luật số trên Thanh chục:** Đọc số `1, 2, 1, 2` rồi tô 2 thanh trống tiếp theo (`1, 2`)<br>3. **Quy luật số trên Khung 10 ô cà chua:** `5, 1, 5, 1` → thêm cà chua vào 2 khung trống (`5, 1`)<br>4. **Cộng gạch đếm** (trả lời bằng gạch đếm) & **Đếm rau củ mọc dưới đất** (Book p. 157 / PDF p. 164) | • #1–#3: **Dạng mới cốt lõi (`number_patterns`)**<br>• #4: Ôn `tally_marks` & `scene_count` |

#### B. Đặc tả chi tiết các dạng bài tập cần xây dựng cho Chặng 9

##### 9.1. `calendar_basic` — Làm quen Lịch tháng & Hôm nay / Hôm qua (*Lesson 72*)
- **Mục tiêu:** Đọc ngày trên tờ lịch tháng, tìm ngày **Hôm qua** (ô đứng ngay trước) và đếm số tháng cách nhau trên lịch 12 tháng.
- **Các biến thể:**
  - **9.1A — Hôm nay & Hôm qua trên tờ lịch (`calendar_yesterday` — L72 tr.144):** Hiển thị tờ lịch Tháng 1 (hoặc tháng ngẫu nhiên `1–31`) có khoanh tròn xanh ngày **"Hôm nay"** (ví dụ ngày `8`, `10`, `15`). Hỏi: *"Nếu hôm nay là ngày 8, thì HÔM QUA là ngày mấy?"* → bé chạm thẳng vào ô số **`7`** trên tờ lịch (hoặc chọn thẻ số). *(Lưu ý tránh chọn ngày `1` để không phải lùi sang tháng trước ở cấp độ Math K).*
  - **9.1B — Đếm bước nhảy giữa các Tháng (`calendar_months_count` — L72 tr.144–145):** Hiện 12 ô **Tháng 1 → Tháng 12**. Gắn biểu tượng 🌱 hạt giống ở Tháng 5 và 🍎 giỏ quả ở Tháng 8. Bé chạm nhảy từng tháng (`Tháng 6 → 1, Tháng 7 → 2, Tháng 8 → 3`) để trả lời *"Cần chờ mấy tháng?"* (`3`).

##### 9.2. `bar_graphs` — Đọc & Lập Biểu đồ trực quan (*Lessons 74, 76*)
- **Mục tiêu:** Đọc nhanh số liệu từ độ dài cột/thanh màu, biết dựng biểu đồ từ số liệu hoặc từ nhóm hình đếm, và trả lời câu hỏi so sánh trên biểu đồ.
- **Các biến thể:**
  - **9.2A — Đọc biểu đồ thanh ngang (*Tokoni's Fish Graph* — L74 tr.148 / PDF p. 155):** Biểu đồ 4–5 hàng cá nhiệt đới nhiều màu với trục số `1–10` ở đáy. Khi bé chạm vào hàng cá mục tiêu, một đường gióng nét đứt màu sáng chạy từ đầu thanh xuống đúng con số trên trục → bé chọn số lượng (ví dụ *"Có mấy chú cá vàng?"* → `9`) hoặc trả lời câu phân tích (*"Loài cá nào nhiều nhất / ít nhất?"*).
  - **9.2B — Lập biểu đồ cột đứng (*Coral / Leaf Graph* — L74 tr.149, L76 tr.153):**
    - Dạng 1 (Cho sẵn số): Phía trên mỗi cột san hô có ghi sẵn số (`7, 3, 4, 5`). Bé chạm vào từng cột từ dưới lên để tô đúng số ô màu, rồi trả lời câu hỏi tổng kết (*"Màu nào nhiều nhất?"* hoặc *"Hai màu nào bằng nhau?"*).
    - Dạng 2 (Đếm hình → tô biểu đồ): Hiện 1 giỏ 3–4 loại lá khác nhau, bé đếm từng loại rồi tô số ô tương ứng vào biểu đồ (kèm nút đánh dấu gạch từng chiếc lá đã đếm!).

##### 9.3. `estimating_quantity` — Ước lượng nhanh không cần đếm (*Lesson 76*)
- **Mục tiêu:** Rèn cảm giác về độ lớn số lượng (phân biệt rõ một nhúm rất ít vs một đống vừa vs một đống rất nhiều) mà không phải đếm từng cái ngay lập tức.
- **Cơ chế 2 bước (Đoán nhanh → Kiểm chứng vui):**
  - **Bước 1 (Ước lượng nhanh):** Hiển thị 1 đống lá / viên ngọc / hạt sồi (ví dụ `10` hoặc `28` chiếc) trong khung quan sát nhanh. Hỏi: *"Không cần đếm từng cái nhé! Bé đoán xem có khoảng **`2`** hay **`10`** chiếc lá?"* (2 lựa chọn chênh lệch rất lớn đúng tinh thần Math K: `2 vs 10`, `3 vs 15`, `12 vs 30`, `4 vs 20`).
  - **Bước 2 (Kiểm chứng):** Ngay sau khi bé chọn, game tự động gom xếp gọn các vật thành hàng `5` hoặc `10` (hoặc cho bé chạm đếm nhanh) để xác nhận *"Có đúng 10 chiếc lá — bé ước lượng quá chuẩn luôn!"*.
  - **Biến thể hộp xúc xắc (`estimate_box_fit` — L76 tr.152):** Nhìn khung hình chữ nhật dài trống so với kích thước 1 viên xúc xắc mẫu → đoán xem đặt vừa `2` hay `4` viên xúc xắc, rồi bấm thả xúc xắc vào kiểm chứng!

##### 9.4. `vertical_addition_domino` — Phép cộng đặt tính dọc qua Domino (*Lesson 77*)
- **Mục tiêu:** Hiểu hoàn toàn cách đọc và tính phép cộng đặt tính dọc (dấu gạch ngang bên dưới có ý nghĩa giống hệt dấu `=`), tính vững tổng đến `10`.
- **Các biến thể:**
  - **9.4A — Domino cộng dọc (`domino_vertical_add` — L77 tr.154 / PDF p. 161):**
    - Lần đầu tiên mở mode, chiếu hoạt ảnh ngắn 2 giây xoay 1 quân Domino ngang `[4 | 1]` (`4 + 1 = 5`) thành Domino dọc `[4 / 1]` (`4 / +1 / ___`) để bé hiểu 2 cách viết hoàn toàn giống nhau!
    - Mỗi câu hiển thị 1 quân Domino đứng bên trái phép cộng dọc (tổng `3–10`: `3+3`, `2+4`, `2+5`, `4+6`, `5+3`, `1+2`). Bé có thể chạm đếm chấm trên Domino (nếu cần) rồi chọn thẻ số điền vào vòng tròn dưới vạch ngang.
  - **9.4B — Vẽ chấm còn thiếu trên Domino (`domino_missing_dots` — L77 tr.155):** Cho quân Domino có sẵn chấm ở 1 nửa và ghi tổng mục tiêu ở dưới (ví dụ tổng `8`, nửa trên đã có `5` chấm). Bé chạm vào nửa dưới để thêm đủ `3` chấm rồi bấm "✅ Đủ rồi!".
  - **9.4C — Domino Number Bonds (`domino_bonds` — L77 tr.155):** Nhìn quân Domino đầy đủ chấm, điền tổng vào vòng tròn `Whole` ở trên và số chấm từng nửa vào 2 ô `Part` ở dưới.

##### 9.5. `number_patterns` — Quy luật lặp của con số (*Lesson 78*)
- **Mục tiêu:** Chuyển tư duy quy luật lặp từ màu/hình sang **giá trị số lượng** (`1–2–1–2`, `3–2–3–2`, `5–1–5–1`, `1–2–3–1–2–3`).
- **Cơ chế (mô phỏng trực tiếp Book p. 156 / PDF p. 163):**
  - Hiển thị dãy 6 đối tượng cùng loại, đã có sẵn 4 đối tượng đầu theo quy luật lặp và để trống 2 đối tượng cuối:
    - **Biến thể Xúc xắc:** `[1 chấm] [2 chấm] [1 chấm] [2 chấm] [ ? ] [ ? ]` (hoặc `3–2–3–2–?–?`).
    - **Biến thể Thanh chục:** Cột cao `1–2–1–2–?–?` (bé chạm tô số ô trên 2 cột cuối).
    - **Biến thể Khung 10 ô cà chua:** `5–1–5–1–?–?` (bé chạm đặt cà chua hoặc chọn đáp án số cho 2 khung cuối).

---

### 🏆 MỐC KIỂM TRA CUỐI UNIT 2 (Lessons 79–80 — *Unit 2 Assessment*)

- **Nguồn sách:** `Book p. 158–160` | `PDF p. 165–167`.
- **Cơ chế 2 ngày giống Unit 1:**
  - **Lesson 79 (Tiêu đề tím):** Làm bài kiểm tra chính (gồm **Phần Kiểm tra miệng / tương tác** + **4 Phần Kiểm tra viết**).
  - **Lesson 80 (Tiêu đề cam — *Additional Practice*):** Chỉ đánh dấu luyện bổ sung đúng những mục bé làm sai ở Lesson 79.

| Hạng mục kiểm tra Unit 2 | Nguồn trang | Nội dung kiểm tra gốc trong sách | Cách chuyển thể vào "Cổng Kiểm Tra Lâu Đài Unit 2" |
|---|---|---|---|
| **1. Oral — Trái & Phải** | Book p. 158<br>PDF p. 165 | Giơ tay phải rồi tay trái | 2 câu chọn nhanh `right_and_left` (tay chữ L & hướng vật) |
| **2. Oral — Hình 2D, Màu sắc & Đọc số `20–62`** | Book p. 158<br>PDF p. 165 | 8 hình màu gắn số: tròn xanh dương `20`, bầu dục hồng `33`, tam giác xám `41`, vuông nâu `29`, chữ nhật tím `45`, tam giác xanh lá `58`, bầu dục đỏ `60`, tròn vàng `62` — hỏi hình, màu và đọc số | Bảng 8 hình y hệt sách: hệ thống đọc yêu cầu (*"Chạm vào hình tam giác có số 58"*, *"Hình chữ nhật màu tím ghi số mấy?"*) |
| **3. Oral — Viết `20`, `10` gạch đếm, Đếm `80–100`, Thứ, Cách 10, Đếm ngược `10→1`** | Book p. 158<br>PDF p. 165 | Viết `20` & `10` tally marks; đếm `80–100`; đọc 7 thứ; đếm cách 10 (`10–100`); đếm ngược `10–1` | 1 câu tập viết `20`, 1 câu tạo `10` gạch đếm, 1 câu nhảy cách `10`, 1 câu đếm ngược `10→1` + thẻ xác nhận cùng bố mẹ cho phần đọc miệng `80–100` |
| **4. Oral — Làm quen Số chẵn (có gợi ý quy tắc)** | Book p. 158<br>PDF p. 165 | Nhắc quy tắc *"Số chẵn tận cùng là 0, 2, 4, 6, 8"* → chỉ ra số/gạch đếm chẵn trong: `|||`, `2`, `bó 5`, `7` | *(Lưu ý: Sách chỉ giới thiệu trước quy tắc tại đây, bài dạy chính thức nằm ở Unit 3 Lesson 85)* — hiển thị câu hỏi có hiện thanh gợi ý `0, 2, 4, 6, 8` |
| **5. Viết — Giá trị hàng Chục & Đơn vị (*Place Value*)** | Book p. 159<br>PDF p. 166 | Khoanh số đúng cho 2 bảng phấn `tens | ones` (gài bẫy đảo chữ số: `31` vs `13`, `41` vs `31`; phần bổ sung: `20` vs `12`, `20` vs `10`) | 2 câu `place_value_chalkboard` không gợi ý, nếu sai sinh 2 câu bổ sung |
| **6. Viết — Số thứ tự (*Ordinal Numbers `1st–5th`*)** | Book p. 159<br>PDF p. 166 | Khoanh vị trí `1st–5th` của 3 vật trong hàng (từ trái sang phải) | 3 câu `ordinal_numbers` |
| **7. Viết — Đặt kim Đồng hồ (*Telling Time*)** | Book p. 160<br>PDF p. 167 | Vẽ kim giờ & kim phút chỉ **`3:00`** (phần bổ sung: **`6:00`**) | 1 câu `clock_set_hands` (`3:00`), sai thì mở câu bổ sung (`6:00`) |
| **8. Viết — Phép cộng đặt tính dọc (*Vertical Addition*)** | Book p. 160<br>PDF p. 167 | Tính `3+3`, `6+4` xếp dọc (phần bổ sung: `4+2`, `3+5`) | 2 câu `vertical_addition_domino` (không hiện chấm Domino trừ khi bấm gợi ý) |

---

## 4. Tổng hợp kiến trúc `modeKey` cho Unit 2 & Thứ tự Sprint triển khai

Unit 2 tái sử dụng mượt mà **9 `modeKey` từ Unit 1** (nâng cấp thêm phạm vi/biến thể) và bổ sung **16 `modeKey` hoàn toàn mới**:

### A. Các `modeKey` kế thừa & nâng cấp từ Unit 1 (9 mode)
| `modeKey` (từ Unit 1) | Nội dung nâng cấp thêm ở Unit 2 | Chặng áp dụng |
|---|---|---|
| `tally_marks` | Mở rộng phạm vi lên **`6–10`** (2 bó 5) & cộng gạch đếm kết quả tới 10 | Chặng 6, 9 |
| `shapes_spatial` | Thêm chuyên đề **Tam giác** (`triangle_filter`, `triangle_close_side`, đếm tam giác) & phân biệt hình vuông chuẩn | Chặng 6, 8 |
| `ordinal_numbers` | Mở rộng lên **`1st–6th`**, thêm xếp chồng dọc (vali) & **xếp hàng động** (L63) | Chặng 6, 8 |
| `place_value_teens` → đổi tên thành `place_value_chalkboard` | Mở rộng từ `1` thanh chục sang **`0–4` thanh chục** (`4`, `11–60`) + sticker thưởng + liền trước/sau mốc `20` | Chặng 6, 8, 9 |
| `addition_basic` | Thêm chế độ **tính nhẩm không hình** (có nút que tính hỗ trợ), cộng `+1` số lớn (`18+1`, `19+1`) & tổng đến `10` | Chặng 6–9 |
| `one_more_less` | Thêm chủ đề Bighorn / Biển báo / Gấu trúc (`12–21`) | Chặng 6, 7, 8 |
| `number_bonds` | Thêm thử thách **tìm 5 cách tách khác nhau của `6, 7`** (L64) & biến thể **Domino** (L77) | Chặng 8, 9 |
| `matching_pairs` | Thêm **Matching Part 2** khớp đồng thời 3 tiêu chí: Màu + Hình + Cỡ (vườn bí ngô, giày/tất — L75) | Chặng 9 |
| `bonus_puzzles` | Thêm *Color by Addition* (`14+1..18+1` — L46, L58) & Mê cung `1–40` (*Sheep Searches* — L44) | Chặng 6, 7 |

### B. Các `modeKey` hoàn toàn mới của Unit 2 (16 mode)
| # | `modeKey` mới | Tên hiển thị tiếng Việt | Các `subMode` chính | Chặng |
|---|---|---|---|---|
| 1 | `large_numbers_id` | 🗺️ Thám hiểm Số lớn `20–60` | Trục số `20–40`, *Outback Racing*, Đảo Hawaii `40–60`, Núi lửa Kilauea | Chặng 6, 7, 8, 9 |
| 2 | `hundreds_chart` | 🔢 Bảng trăm `1–100` | `chart_find_and_pattern`, `chart_prev_num`, `chart_order_chunks`, điền bảng `1–20` | Chặng 6, 8 |
| 3 | `skip_counting_10s` | 🪨 Đếm nhảy cách 10 | `skipping_stones` (`10→60/100`), `tens_sequence_fill`, tô cột tròn chục | Chặng 6 |
| 4 | `sorting_classify` | 🗂️ Phân loại Màu & Hình | `sort_by_color`, `sort_by_shape`, `sort_match_add` | Chặng 6 |
| 5 | `clock_time` | ⏰ Đồng hồ Giờ đúng | `clock_missing_num`, `clock_parts_check`, `clock_read_to_digital`, `clock_set_hands`, *4-in-a-Row Clock* | Chặng 7, 8, 9 |
| 6 | `right_and_left` | 🤚 Phân biệt Trái – Phải | `rl_hand_and_fork` (tay chữ L & ngã ba), `rl_scene_relative` (vật mốc trong tranh) | Chặng 7, 8 |
| 7 | `addition_stories` | 📖 Toán cộng có lời văn | Chuyện sân sau Kate–Sarah & nhà kính Caleb (kể giọng + minh họa 2 cảnh + lập phép tính) | Chặng 7 |
| 8 | `pattern_blocks` | 🧩 Ghép khối Pattern Blocks | Ghép lục giác, tam giác tím lớn (`1+3`), 4 hình vuông cam (`2×2` & `1×4`) | Chặng 7 |
| 9 | `equal_not_equal` | ⚖️ Bằng (`=`) & Không bằng (`≠`) | `eq_pick_sign`, `eq_make_tally`, *National Park Road Trip* (`7–12`) | Chặng 7 |
| 10 | `counting_backward` | 🚀 Đếm ngược `10 → 1` | `rocket_countdown`, `planet_before`, trục số đếm ngược khuyết | Chặng 8 |
| 11 | `patterns_visual` | 🎨 Quy luật lặp Màu & Hình | `pattern_complete` (chăn zigzag, hạt cườm, thiệp hình), `pattern_find_unit` (khối lặp cốt lõi), `pattern_create` | Chặng 8 |
| 12 | `calendar_basic` | 📅 Lịch & Hôm nay – Hôm qua | `calendar_yesterday`, `calendar_months_count` (12 tháng) | Chặng 9 |
| 13 | `bar_graphs` | 📊 Đọc & Lập Biểu đồ | Biểu đồ ngang Cá nhiệt đới, Biểu đồ cột đứng San hô & Đếm lá lập biểu đồ | Chặng 9 |
| 14 | `estimating_quantity` | 🔍 Ước lượng nhanh | Ước lượng đống lá (`2 vs 10`, `12 vs 30`) + đếm kiểm chứng, `estimate_box_fit` | Chặng 9 |
| 15 | `vertical_addition_domino` | 🁣 Cộng dọc & Domino | `domino_vertical_add`, `domino_missing_dots`, `domino_bonds` | Chặng 9 |
| 16 | `number_patterns` | 🎲 Quy luật lặp Số | Chuỗi lặp `ABAB` trên Xúc xắc, Thanh chục & Khung 10 ô cà chua (`1-2`, `3-2`, `5-1`) | Chặng 9 |

> *(Lưu ý gộp gọn khi lập trình: có thể gộp `patterns_visual` + `number_patterns` thành 1 mode **`patterns_master`** và gộp `vertical_addition_domino` vào nhánh dọc của **`addition_basic`** để tổng số nút chọn mới ở Unit 2 gọn lại còn **13–14 mode** dễ quản lý trên giao diện.)*

---

### 🛠️ Thứ tự Sprint đề xuất cho Unit 2 (sau khi hoàn tất Unit 1)

1. **Sprint U2-0 — Hạ tầng Unit 2:** Thêm nét viết số **`20`** (và `=`, `≠`) vào `js/tracing.js`; xây thư viện component SVG dùng chung (Đồng hồ kim, Bảng trăm `10×10`, Domino, Biểu đồ, Lịch tháng); mở tab **Unit 2 (Chặng 6 → Chặng 9)** trong bộ chọn lộ trình.
2. **Sprint U2-1 — Chặng 6 (L41–L50):** Nâng cấp `tally_marks` (`6–10`), `triangles_mastery`, `ordinal_numbers` (`1st–6th`), `place_value_chalkboard`; xây mới `hundreds_chart`, `skip_counting_10s`, `sorting_classify`, `large_numbers_id` (`20–40`).
3. **Sprint U2-2 — Chặng 7 (L51–L62):** Xây `clock_time` (đủ 4 nhánh), `right_and_left`, `addition_stories`, `pattern_blocks`, `equal_not_equal`.
4. **Sprint U2-3 — Chặng 8 (L63–L71):** Xây `counting_backward`, `patterns_visual` (màu, hình & tìm khối lặp cốt lõi); mở rộng `large_numbers_id` (`40–60`), `ordinal_dynamic_line` & `number_bonds` (tìm 5 cách tách).
5. **Sprint U2-4 — Chặng 9 & Kiểm tra Unit 2 (L72–L80):** Xây `calendar_basic`, `bar_graphs`, `estimating_quantity`, `vertical_addition_domino`, `number_patterns`, `matching_3attr` + chế độ **Cổng Kiểm Tra Unit 2 (Lessons 79–80)** và tích hợp chọn lọc vào `js/duel.js`.
