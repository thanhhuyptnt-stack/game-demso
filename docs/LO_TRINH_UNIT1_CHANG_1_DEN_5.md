# 📚 TÀI LIỆU ĐẶC TẢ LỘ TRÌNH UNIT 1 (CHẶNG 1 → CHẶNG 5)
**Nguồn tham chiếu:** `Math-K-Course-Book_1.7.pdf` (*Simply Good and Beautiful Math K Course Book v1.7* — Jenny Phillips)  
**Phạm vi tài liệu:** Unit 1 — **Lessons 1 đến 40** (Trang in sách `tr. 1–76` | Trang PDF `p. 8–83`)  
**Mục đích:** Đặc tả chi tiết toàn bộ bài học, nguồn trang tham khảo và thiết kế cơ chế bài tập cho từng Chặng 1 → 5 (kèm Bài kiểm tra cuối Unit 1) để làm bản thiết kế chuẩn cho các phiên lập trình mở rộng game về sau.

> **Quy ước tra cứu số trang trong tài liệu:**  
> Trong file `Math-K-Course-Book_1.7.pdf`, mọi trang của Unit 1 tuân theo công thức chính xác: **`Trang PDF = Trang in sách + 7`**.  
> Ví dụ: `Book p. 22 / PDF p. 29` nghĩa là trang có in số **22** ở chân trang sách, mở tới trang **29** trong trình đọc PDF.

---

## 1. Tổng quan Unit 1 & Bản đồ 5 Chặng học

Unit 1 xây dựng toàn bộ nền tảng số học `0–20`, tư duy trực quan không gian, thứ tự, tách–gộp số và khởi đầu phép cộng cho trẻ 4–6 tuổi theo phương pháp **xoắn ốc (Spiral Curriculum)** — kiến thức mới luôn xen kẽ ôn luyện kiến thức cũ.

| Chặng | Phạm vi bài học | Trang sách / PDF | Trọng tâm kiến thức | Phạm vi số | Trạng thái hiện tại trong game |
|---|---|---|---|---|---|
| **Chặng 1** | Lessons 1–6 | Book p. 2–13<br>PDF p. 9–20 | Số 1–5, Khung 10 ô, Tạo/Tô số lượng, Đếm trong tranh, Nhiều–Ít, Thứ tự 1–2–3, Vị trí không gian | `1–5` *(game đã mở rộng lên `1–10`)* | ✅ **~90% hoàn thiện** (8 mode + tập viết 1–10) |
| **Chặng 2** | Lessons 7–14 | Book p. 14–27<br>PDF p. 21–34 | Số 6–11, Đếm nối tiếp, Tìm cặp giống nhau, Số thứ tự (`1st–5th`), Thanh chục, Dấu `+` `=`, Điền số khuyết | `1–11` *(đếm miệng đến 20)* | 🟡 **~15%** (mới có đếm/viết 6–10 cơ bản) |
| **Chặng 3** | Lessons 15–24 | Book p. 28–45<br>PDF p. 35–52 | Số `0` & `12`, Phép cộng ngang & `+0`, Gạch đếm đến 5 (*Tally Marks*), Đa biểu diễn số, Đếm lớn 30–60 | `0–12` *(đếm miệng đến 60)* | ❌ **Chưa làm** |
| **Chặng 4** | Lessons 25–30 | Book p. 46–57<br>PDF p. 53–64 | Số tuổi teen (`13–19`), 7 Thứ trong tuần, Trục số (`1–19`), Tạo thành 5 (*Making 5*), Thêm 1 / Bớt 1 (P1) | `0–19` *(đếm miệng đến 70)* | ❌ **Chưa làm** |
| **Chặng 5** | Lessons 31–38 | Book p. 58–73<br>PDF p. 65–80 | Hình 2D, Tư duy không gian (lưới chấm 3×3), Cộng nhảy cóc trên trục số & cộng dọc sơ khai, Tách–Gộp số (*Number Bonds*), Tạo thành 4, Bảng Chục–Đơn vị, Dài–Ngắn & đo chấm | `0–19` *(đếm miệng đến 80)* | ❌ **Chưa làm** |
| **Đánh giá Unit 1** | Lessons 39–40 | Book p. 74–76<br>PDF p. 81–83 | Kiểm tra tổng hợp 6 chuẩn đầu ra + Luyện bổ sung (*Additional Practice*) cho phần sai | `0–20` *(đếm miệng đến 80)* | ❌ **Chưa làm** |

---

## 2. Các nâng cấp nền tảng dùng chung trước khi lập trình Chặng 2–5

Hiện tại dự án (`js/data.js`, `js/tracing.js`, `js/exercises.js`, `js/game.js`, `js/duel.js`) được thiết kế xoay quanh phạm vi số nguyên `1–10`. Để triển khai mượt mà Chặng 2 → 5 trong các phiên code sau, cần chuẩn bị trước 4 nền tảng sau:

1. **Mở rộng dải số từ `1–10` lên `0–20` (`js/data.js`):**
   - Nới chặn trong `normalizeCustomRange` và `normalizeCustomNumbers` từ `[1..10]` thành `[0..20]`.
   - Bổ sung preset cấp độ mới vào `LEVEL_CONFIGS`:
     - `'1-5'` (Chặng 1)
     - `'6-10'` hoặc `'5-10'` (Chặng 1–2)
     - `'0-12'` (Chặng 3)
     - `'10-20'` hoặc `'12-19'` (Chặng 4–5)
     - `'0-20'` (Tổng hợp Unit 1)
   - Bổ sung layout bàn phím số gọn cho màn hình điện thoại/iPad khi số lượng đáp án lớn (chỉ hiển thị 4–6 thẻ đáp án lựa chọn thông minh quanh đáp án đúng khi phạm vi là `0–20`, thay vì nhồi cả 21 nút).
2. **Mở rộng mô-đun Tập viết chữ số (`js/tracing.js`):**
   - Thêm tọa độ nét chuẩn + chấm xanh xuất phát cho:
     - **Số `0`** (1 nét cong khép kín ngược chiều kim đồng hồ từ đỉnh trên — *Lesson 18, Book p. 32 / PDF p. 39*).
     - **Các số 2 chữ số `11–20`** (ghép 2 khung chữ số cạnh nhau trên cùng canvas `320×250` theo đúng mẫu chấm xanh của *Lesson 11 PDF p. 27, Lesson 26 PDF p. 55, Lesson 32 PDF p. 67*).
     - *(Tùy chọn cho Chặng 2)* Nét tô dấu **`+`** (2 nét: dọc rồi ngang) và dấu **`=`** (2 nét ngang song song) theo *Lesson 13, Book p. 24 / PDF p. 31*.
3. **Chế độ chọn theo Chặng (Roadmap / Chapter Selector) song song với chọn Tự do (`index.html`, `js/game.js`):**
   - Giữ nguyên khả năng tick chọn tự do từng dạng bài như hiện tại, đồng thời bổ sung tab **"Lộ trình Math K — Unit 1"** gồm 5 nút **Chặng 1 → Chặng 5 + Cổng Kiểm Tra Unit 1**. Khi bấm vào một Chặng, game tự nạp đúng bộ `selectedExerciseModes` + dải số + bài tập ôn xen kẽ (*Review Box*) của Chặng đó.
4. **Quy chuẩn thống nhất cho mọi dạng bài mới:**
   - Hỗ trợ **Giọng đọc tiếng Việt (`speakVietnamese`)** đọc rõ đề bài và phản hồi khi bé làm đúng/nhầm.
   - Hỗ trợ **`singleAnswerMode` (Chế độ xem mẫu 1 đáp án)** cho bé mới làm quen lần đầu.
   - Tương thích hệ thống lỗi (`registerExerciseMistake` — Dễ/Vừa/Khó/Hoàn hảo) và có thiết kế gọn gàng để chạy được trên màn hình chia đôi của **Chế độ Đối kháng (`js/duel.js`)** đối với các dạng bài chọn nhanh/tính nhanh.

---

## 3. Đặc tả chi tiết từng Chặng (Chặng 1 → Chặng 5)

---

### 🌱 CHẶNG 1: Nền tảng Số 1–5, Khung 10 ô, Thứ tự & Vị trí Không gian (Lessons 1–6)

- **Nguồn sách:** `Book p. 2–13` | `PDF p. 9–20` (kèm Unit 1 Overview tại `Book p. 1 / PDF p. 8`).
- **Mục tiêu sư phạm:**
  - Nhận diện, đếm và tập viết chuẩn nét các số `1–5` *(trong game đã mở rộng sẵn phạm vi luyện tới `1–10`)*.
  - Hiểu bản chất số lượng qua **Khung 10 ô (Ten Frame)** — nền tảng nhận biết nhanh (*subitizing*) không cần đếm từng cái về sau.
  - Tạo đủ số lượng theo yêu cầu (vẽ thêm, tô màu 1–2 màu, đánh dấu tập con), lọc chi tiết mục tiêu trong tranh có vật gây nhiễu.
  - So sánh nhiều hơn / ít hơn trực quan, sắp xếp trình tự thời gian `1–2–3`, xếp thứ tự dãy số và hiểu từ chỉ vị trí không gian.
- **Nội dung ôn tập đầu bài (Review Box L1–L6):** Đếm miệng đến `15`, nhận biết màu sắc cơ bản, nhận biết hình dạng cơ bản, đọc số `1–5`, ghi nhớ số điện thoại bố mẹ *(kỹ năng đời sống ngoài game)*.

#### A. Bảng đối chiếu toàn bộ bài tập gốc của Chặng 1 trong sách

| Lesson | Trang sách / PDF | Tên bài & Hoạt động trong sách | Trạng thái trong game hiện tại |
|---|---|---|---|
| **Lesson 1** | Book p. 2–3<br>PDF p. 9–10 | *Numbers 1 to 3:*<br>1. Đếm đồ vật trong ô & khoanh số (1–3)<br>2. Vẽ đủ số bông hoa ghi trên mỗi chậu cây<br>3. Tô nét & viết số bắt đầu từ chấm xanh (`1, 2, 3`)<br>4. *A Drive Across the Hill:* Lái xe qua đồi đọc số `1–2–3`, xếp xe theo thứ tự `1, 2, 3`<br>5. Đếm cừu (3), chim (2), thỏ (1) trên đồi | ✅ Đã làm đủ cả 5:<br>• `classic` (`exercises.js` L290)<br>• `make_quantity` → `flower_pot` (`exercises.js` L604)<br>• `tracing.js` (hỗ trợ cả chấm xanh)<br>• `order_sequence` → `hill_cars` (`exercises.js` L1538)<br>• `scene_count` → Đồi cừu (`exercises.js` L1124) |
| **Lesson 2** | Book p. 4–7<br>PDF p. 11–14 | *Ten Frames:*<br>1. Đếm vật trong Khung 10 ô xanh & tô số (1–3)<br>2. Cắt dán nội thất đặt vào nhà theo lệnh (2 ghế vàng, 1 bồn tắm, 2 ghế cam) rồi đếm tổng<br>3. *Color Matching* (Book p. 7 / PDF p. 14): Tô ngọn hải đăng bên phải giống màu ngọn hải đăng mẫu bên trái | 🟡 Đã làm phần cốt lõi #1:<br>• `ten_frame_count` (`exercises.js` L350)<br>• Phần #2 (đặt nội thất) & #3 (tô màu giống mẫu ngọn hải đăng) **chưa có** |
| **Lesson 3** | Book p. 8<br>PDF p. 15 | *Numbers 4 to 5:*<br>1. Đếm số lá cờ trên 2 dây cờ & chỉ dây nhiều hơn<br>2. Gạch chọn 4 xe tải, 5 chiếc thuyền<br>3. Tô màu 4 lá vàng và 5 lá xanh<br>4. Đếm chân chó (4) & số sọc vàng trên mình cá (5)<br>5. Tập viết số `4, 5` | ✅ Đã làm đủ cả 5:<br>• `compare_more_less` (`exercises.js` L1307)<br>• `make_quantity` → `select_subset` (`exercises.js` L888)<br>• `make_quantity` → `color_leaves` (`exercises.js` L711)<br>• `scene_count` → Cá vằn vàng (`exercises.js` L1168)<br>• `tracing.js` |
| **Lesson 4** | Book p. 9<br>PDF p. 16 | *Order of Events:*<br>1. Đánh số `1 – 2 – 3` theo trình tự xảy ra trước–sau của câu chuyện (3 tranh)<br>2. Đếm đồ vật trong ô & tập viết số `4, 5` | ✅ Đã làm trọn vẹn:<br>• `order_sequence` → `story_events` (`exercises.js` L1499 — 5 câu chuyện: trứng nở, chậu hoa, người tuyết, cây mọc, sâu hóa bướm) |
| **Lesson 5** | Book p. 10–11<br>PDF p. 17–18 | *Position Words:*<br>1. Hoạt động tay với ô tô (dưới bàn, sau lưng, trước trán, trên đầu, ở giữa)<br>2. Bản đồ lái xe qua các cây cầu đánh số `2, 3, 4, 5`, vòng quanh ao vịt, băng qua sông, đỗ cạnh cây<br>3. Tìm và tô chữ số theo vị trí quanh bướm/ếch/hoa vàng (*between, above, below, beside, next to*) | ✅ Đã làm trọn vẹn #2 & #3:<br>• `position_spatial` → `garden_4dir` & `garden_between` (`exercises.js` L1801)<br>• `position_spatial` → `bridge_map` (`exercises.js` L2003)<br>• #1 là hoạt động vận động ngoài màn hình |
| **Lesson 6** | Book p. 12–13<br>PDF p. 19–20 | *Number Practice — Rosie's Home & Rosie's Rabbit:*<br>1. Quan sát ngôi nhà của Rosie, đếm từng loại chi tiết (chim, cửa sổ...) & chọn số<br>2. Đếm số chú thỏ (3), khoanh 3 bó rau chân vịt<br>3. Vẽ thêm cà rốt vào Khung 10 ô cho đủ 3 củ mỗi khung | ✅ Đã làm đủ cả 3:<br>• `scene_count` → Nhà Rosie (`exercises.js` L1073)<br>• `make_quantity` → `select_subset` (bó rau xanh)<br>• `ten_frame_make` (`exercises.js` L406) |

#### B. Đề xuất hoàn thiện nhỏ cho Chặng 1 (nếu muốn đạt 100% phủ Lessons 1–6)
Ba mảnh ghép nhỏ từ Lessons 1–6 chưa có trong game (có thể gộp gọn thành 1–2 biến thể bổ sung nhẹ, ưu tiên thấp hơn Chặng 2):
1. **Nhận biết Màu sắc cơ bản (Review L1–L2) & Tô màu theo mẫu Ngọn hải đăng (*Color Matching* — L2, Book p. 7 / PDF p. 14):**
   - *Thiết kế:* Hiển thị 2 bức tranh SVG đặt song song (bên trái tô sẵn 4–5 mảng màu như ngọn hải đăng / lâu đài / cầu vồng, bên phải để trắng). Bé chọn bảng màu bên dưới và chạm từng mảng để tô y hệt mẫu.
2. **Xếp đồ nội thất vào ngôi nhà (*House Furniture* — L2, Book p. 4–5 / PDF p. 11–12):**
   - *Thiết kế:* Ngôi nhà mặt cắt 2 tầng; hệ thống đọc lệnh từng bước ("Đặt 2 ghế sofa vàng vào nhà", "Đặt 1 bồn tắm vào nhà") → bé chạm khay đồ vật đặt vào phòng rồi chọn tổng số món đã đặt. *(Cùng họ `make_quantity` nên rất dễ bổ sung làm biến thể `4D` nếu muốn).*
3. **Mở rộng `scene_count`:** Thêm thêm tranh "Đếm chân chó / tai thỏ" (L3) hoặc giữ nguyên 4 tranh hiện có (đã rất phong phú).

---

### 🌿 CHẶNG 2: Số 6–11, Tìm Cặp Giống Nhau, Số Thứ Tự, Thanh Chục & Dấu `+`, `=` (Lessons 7–14)

- **Nguồn sách:** `Book p. 14–27` | `PDF p. 21–34`.
- **Mục tiêu sư phạm:**
  - Mở rộng khả năng đếm, nhận biết và tập viết từ `6` đến `11` (lần đầu tiên trẻ gặp **số có 2 chữ số**: `10` và `11`).
  - Hình thành chiến lược **Đếm nối tiếp (*Counting On*)**: nhìn thấy nhóm 6 hoặc nhóm 10 đã khoanh sẵn thì đọc ngay "6…" hoặc "10…" rồi đếm tiếp, không đếm lại từ 1.
  - Rèn luyện kỹ năng quan sát tinh tế (**Tìm cặp giống hệt — Matching**), hiểu **Số thứ tự (`1st–5th`)** phân biệt với số đếm.
  - Làm quen công cụ cốt lõi của Math K: **Thanh chục (*Ten Sticks* — cột dọc 10 ô)** để chuẩn bị cho hàng Chục–Đơn vị và bù số thành `5` / `10`.
  - Lần đầu tiên giới thiệu **dấu cộng `+`**, **dấu bằng `=`** và ý nghĩa "gộp 2 nhóm lại".
- **Review Box Chặng 2:** Đếm miệng đến `20`, nhận biết số `1–11`, nhận biết màu sắc, số điện thoại bố mẹ.

#### A. Bảng tra cứu toàn bộ bài học gốc Chặng 2

| Lesson | Trang sách / PDF | Tên bài & Toàn bộ hoạt động gốc trong sách | Mức độ đưa vào game |
|---|---|---|---|
| **Lesson 7** | Book p. 14<br>PDF p. 21 | *Numbers 6 to 7:*<br>1. Giới thiệu số `6, 7` & đếm que<br>2. Đếm số cửa sổ trên 3 ngôi nhà, gạch chân đáp án (`5 6 7`)<br>3. *Fruit Snack Chart:* Bảng 2×4 chứa số `6,5,4,3 / 7,2,1` — nghe đọc số nào thì đặt viên kẹo vào ô số đó<br>4. Tập viết số `6, 7`<br>5. Đếm hàng hoa (7) & bọ rùa (6) rồi nối đường tới số `6` hoặc `7`<br>6. Đếm nhím (7) & rắn (6) trong khung rồi tô số<br>7. *Spatial Reasoning:* Xếp lại hình 3 xúc xắc + 4 que xiên theo mẫu | • #1, #2, #4, #6: Đã hỗ trợ cơ bản ở `classic` + `tracing` (mở rộng thêm tranh nhà cửa sổ)<br>• #3, #5, #7: **Dạng mới cần xây** |
| **Lesson 8** | Book p. 15–16<br>PDF p. 22–23 | *Matching: Part 1:*<br>1. **Tất của Vanessa:** Khoanh các đôi tất giống hệt nhau trong 4 đôi (2 đôi khớp, 2 đôi lệch)<br>2. **May váy cho em gái Vanessa:** Chọn đúng mảnh vải (xanh lá kẻ dọc), dây ren (đỏ răng cưa) và khuy áo (tím tròn 4 lỗ) giống váy Vanessa đang mặc<br>3. **Jacob chơi bóng đá:** Đếm số đồ màu vàng (5) & màu xanh (4) trên người Jacob; chọn chiếc áo giống hệt áo Jacob (1/3); chọn quả bóng giống hệt (gợi ý gạch loại bóng sai, 1/4)<br>4. Tập viết `6, 7`<br>5. **Chuồng chim của Jacob:** Chọn 2 chuồng chim giống hệt nhau<br>6. **Ngắm chim của Vanessa:** Khoanh 3 chú chim giống nhau<br>7. *Spatial Reasoning:* Xếp hình theo mẫu que + xúc xắc | • #1, #2, #3, #5, #6: **Dạng mới cốt lõi (`matching_pairs`)**<br>• #3a (đếm đồ vàng/xanh trên Jacob): Có thể thêm vào `scene_count`<br>• #7: Gộp vào nhóm `spatial_recreate` |
| **Lesson 9** | Book p. 17–18<br>PDF p. 24–25 | *Numbers 8 to 9:*<br>1. Giới thiệu `8, 9` & tập viết `8, 9`<br>2. Tô đủ số hình tròn yêu cầu (`8` hoặc `9`)<br>3. **Đếm nối tiếp từ 6:** Trong mỗi ô có sẵn 6 vật đã khoanh vòng, bé chỉ vào vòng nói "6" rồi đếm tiếp các vật bên ngoài thành `8` hoặc `9`<br>4. **Tranh *In the Country* (Book p. 18 / PDF p. 25):** Bức tranh nông trại lớn — đếm 5 nhóm đối tượng khác nhau (số lượng từ `2` đến `9`) | • #1, #2: Đã có nền tảng<br>• #3: **Biến thể mới `count_on_group`**<br>• #4: Bổ sung thêm tranh vào `scene_count` |
| **Lesson 10** | Book p. 19<br>PDF p. 26 | *Ordinal Numbers: Part 1:*<br>1. Đặt 3 vật thiên nhiên vào 5 chiếc hộp (`1st` đến `5th`), chỉ đúng chiếc hộp được gọi<br>2. Nhận diện ký hiệu `1st, 2nd, 3rd, 4th, 5th` (thứ nhất → thứ năm)<br>3. **Hàng cây xương rồng:** Nhìn 1 cây xương rồng trong ô mẫu, khoanh vị trí của nó trong hàng 5 cây (tính từ trái sang phải)<br>4. Tập viết `8, 9` & tô đủ số hình tròn | • #1, #2, #3: **Dạng mới cốt lõi (`ordinal_numbers`)** |
| **Lesson 11** | Book p. 20–21<br>PDF p. 27–28 | *Numbers 10 to 11:*<br>1. Giới thiệu & tập viết `10, 11`<br>2. **Đếm nối tiếp từ 10:** Nhóm 10 vật khoanh sẵn + 0 hoặc 1 vật ngoài = `10` hoặc `11`<br>3. Gạch chân số hình tròn trên mỗi chiếc thuyền (`2–5`), tô đủ 11 chiếc lá<br>4. **Hộp xanh 6 vs 9 que:** 2 hộp kích thước khác nhau, đoán hộp nào chứa vừa 9 que, hộp nào chứa vừa 6 que rồi xếp que vào<br>5. Tìm 2 chiếc vương miện giống hệt nhau<br>6. **Hàng cây:** Khoanh số thứ tự `1st–5th` của từng cây trong hàng | • #1: Mở rộng `tracing.js` thêm số **`11`**<br>• #2: `count_on_group` (từ mốc 10)<br>• #4: Mini-puzzle so sánh kích thước–số lượng<br>• #5: `matching_pairs`<br>• #6: `ordinal_numbers` |
| **Lesson 12** | Book p. 22–23<br>PDF p. 29–30 | *Ten Sticks: Part 1:*<br>1. Làm quen Thanh chục (cột dọc 10 ô): chỉ thanh 1 ô, 10 ô, 9 ô<br>2. **Lái xe qua đồi sa mạc:** Xe chạy qua 5 tòa tháp thanh chục (hiển thị 1, 10, 4, 9, 8 ô vàng), dừng ở mỗi tháp đọc số<br>3. **Tô khối trên thanh chục:** Cho số `4, 9, 5, 3` — tô đủ số ô từ dưới lên<br>4. **Color by Number (Book p. 23 / PDF p. 30):** Bức tranh sa mạc xương rồng có gắn số `1–5` tương ứng bảng màu (1=xanh lá, 2=xanh dương, 3=nâu, 4=trắng, 5=vàng) | • #1, #2, #3: **Dạng mới cốt lõi (`ten_sticks`)**<br>• #4: **Mini-game thưởng (`color_by_number`)** |
| **Lesson 13** | Book p. 24–25<br>PDF p. 31–32 | *Plus and Equal Signs:*<br>1. **Ao chuồn chuồn của Carlos:** Giới thiệu dấu `+` (gộp thêm) và `=` (bằng tổng). Đếm 1 chuồn chuồn trên đá + 2 trên cành = 3 (`1+2=3`, `2+1=3`, `2+2=4`, `3+1=4`)<br>2. Vẽ dấu `+` vào ô tím và dấu `=` vào ô xanh<br>3. Tìm 2 con chuồn chuồn giống hệt nhau<br>4. Tập viết `8, 9, 10, 11`<br>5. **Mê cung số 1–11 (*Maze*):** Đi theo thứ tự `1 → 2 → … → 11` rồi lặp lại từ `1` để thoát mê cung<br>6. *Spatial Reasoning:* Xếp hình theo mẫu | • #1, #2: **Dạng mới cốt lõi (`addition_basic` — giai đoạn nhận diện `+`, `=`)**<br>• #3: `matching_pairs`<br>• #5: **Mini-game mới (`number_maze`)** |
| **Lesson 14** | Book p. 26–27<br>PDF p. 33–34 | *Ten Sticks: Part 2:*<br>1. **Tô thêm trên thanh chục để thành 5:** Thanh có sẵn `4, 2, 1` ô cam → tô thêm cho đủ 5 và viết số ô vừa thêm vào hình tròn vàng<br>2. **Đọc nhanh thanh chục không cần đếm:** Thanh ngang 10 ô có 9 ô tô, 1 ô trống → suy ra `9` (`10 - 1`)<br>3. **Tô thêm trên thanh chục để thành 10:** Thanh có sẵn `8, 6, 7` ô tím → tô thêm cho đủ 10 và viết số ô vừa thêm vào hình tròn xanh<br>4. **Số thứ tự theo lệnh đa bước:** Hàng 5 chiếc lá cạnh ô vuông tím — tô lá thứ 2, đóng khung lá thứ 4, khoanh tròn lá thứ 5<br>5. **Điền số còn thiếu trong dãy:** `1  2  [__]  4  5  6`<br>6. **Leo núi đếm trẻ (Book p. 27 / PDF p. 34):** Đi từng chặng lên núi, đếm từng nhóm trẻ dọc đường (bắt đầu lại từ 1 sau mỗi ô)<br>7. **Hàng con vật:** Khoanh số thứ tự `1st–5th` của từng con vật | • #1, #2, #3: Mở rộng nhánh **`ten_sticks`** (chế độ đọc nhanh & bù đủ 5/10)<br>• #4, #7: `ordinal_numbers`<br>• #5: Mở rộng `order_sequence` thêm nhánh **`missing_number`** |

#### B. Đặc tả chi tiết các dạng bài tập cần xây dựng cho Chặng 2

##### 2.1. `matching_pairs` — Tìm cặp & Chi tiết giống hệt (*Lesson 8, 11, 13*)
- **Mục tiêu:** Rèn quan sát thuộc tính hình học, họa tiết, màu sắc, loại trừ vật khác biệt.
- **Các biến thể (Sub-modes):**
  - **2.1A — Ghép đôi / Chọn đôi khớp (`matching_socks` — L8 tr.15):** Hiển thị 3–4 đôi tất/vương miện/chuồng chim/chuồn chuồn; chỉ có 1 hoặc 2 cặp khớp hoàn toàn họa tiết (sọc, chấm bi, ngôi sao, hoa). Bé chạm chọn đúng đôi giống hệt nhau.
  - **2.1B — Chọn đồ khớp với nhân vật (`matching_outfit` — L8 tr.15):** Bên trái hiện nhân vật mẫu (ví dụ công chúa/bạn nhỏ mặc váy kẻ xanh + viền ren đỏ + cúc tròn, hoặc cậu bé mặc áo bóng đá sọc vàng–xanh & quả bóng họa tiết đặc biệt). Bên phải có 3–4 lựa chọn chỉ khác chi tiết rất nhỏ. Bé chọn đúng món giống hệt (có thể bấm nút ❌ nhỏ để gạch loại món sai như gợi ý của sách!).
  - **2.1C — Tìm nhóm 3 vật giống nhau (`matching_trio` — L8 tr.16):** Trong 5–6 chú chim/chiếc nơ khác nhau về màu cánh/mỏ/đuôi, bé chạm chọn đủ 3 chú chim giống hệt nhau rồi bấm "✅ Chọn xong".
- **Lời thoại mẫu:** *"Nhìn thật tinh chiếc áo của bạn Jacob nhé! Chiếc áo nào ở dưới giống hệt chiếc áo bạn ấy đang mặc?"*
- **Chế độ 1 đáp án (`singleAnswerMode`):** Làm mờ các vật gây nhiễu, khoanh sáng đúng cặp/vật khớp để bé quan sát điểm giống nhau.

##### 2.2. `ordinal_numbers` — Số thứ tự Thứ nhất đến Thứ năm (`1st–5th`) (*Lesson 10, 11, 14*)
- **Mục tiêu:** Phân biệt vị trí trong hàng ngang (tính từ trái sang phải, có mũi tên/ô vuông đánh dấu điểm bắt đầu giống ô vuông tím ở L14 tr.26).
- **Các biến thể:**
  - **2.2A — Nhìn vật đoán vị trí (`ordinal_identify` — L10, L11, L14):** Hàng 5 vật khác nhau (5 cây xương rồng / 5 loài cây / 5 con vật dễ thương) xếp ngang có đánh dấu **"Bắt đầu ➔"** ở bên trái. Trên khung đề phóng to 1 vật trong hàng, hỏi: *"Chú cáo nhỏ đứng ở vị trí thứ mấy từ trái sang?"* → Bé chọn 1 trong 3–5 thẻ: **`Thứ 1 (1st)`**, **`Thứ 2 (2nd)`**, **`Thứ 3 (3rd)`**, **`Thứ 4 (4th)`**, **`Thứ 5 (5th)`**. *(Tùy chọn hiển thị song ngữ Việt/Anh hoặc thuần Việt có số `1st–5th` theo cài đặt).*
  - **2.2B — Chọn đúng vật theo vị trí (`ordinal_pick` — L10 hộp thiên nhiên, L14 hàng lá):** Hiển thị hàng 5 chiếc hộp hoặc 5 chiếc lá. Đọc lệnh: *"Bé hãy chạm vào chiếc lá THỨ 3 tính từ ô vuông tím nhé!"* (Ở mức nâng cao L14: thực hiện 2–3 lệnh liên tiếp — tô lá thứ 2, khoanh lá thứ 5).
- **Gợi ý trực quan khi sai:** Hiển thị nhẹ nhãn đếm chạy lần lượt `1 → 2 → 3…` từ trái sang phải để bé thấy vì sao vật đó đứng ở vị trí `k`.

##### 2.3. `ten_sticks` — Thanh chục 10 ô (*Lesson 12, 14*)
- **Mục tiêu:** Nhận diện lượng `1–10` theo cột dọc 10 ô và làm tiền đề cho phép cộng bù thành `5` / `10` và giá trị hàng chục.
- **Các biến thể:**
  - **2.3A — Đọc tháp Thanh chục qua sa mạc (`ten_stick_read` — L12 tr.22):** Mô phỏng con đường sa mạc xương rồng có xe ô tô nhỏ dừng trước cột tháp 10 tầng đang sáng `N` tầng màu vàng (từ dưới lên; ở L14 có thêm thanh ngang tô `9` hoặc `8` ô để luyện suy luận `10 - số ô trống`). Bé chọn thẻ số đúng (`1–10`) để xe chạy qua tháp!
  - **2.3B — Tô đủ khối trên Thanh chục (`ten_stick_build` — L12 tr.22):** Cột 10 ô trống gắn số mục tiêu `N` bên cạnh (`3, 4, 5, 9…`). Bé chạm lần lượt từ dưới lên (hoặc chạm thẳng vào tầng thứ `N` sẽ tự tô kín `1..N` mượt mà) rồi bấm "✅ Đủ rồi!".
  - **2.3C — Bù thêm khối cho đủ 5 hoặc đủ 10 (`ten_stick_make_target` — L14 tr.26):** Cột đã tô sẵn `A` ô màu cam/tím (ví dụ `4` ô khi mục tiêu là `5`, hoặc `7` ô khi mục tiêu là `10`). Bước 1: bé chạm tô thêm các ô màu mới cho tới vạch mốc 5 hoặc đầy 10. Bước 2: bé chọn số lượng ô **vừa tô thêm** (`5 - A` hoặc `10 - A`) để ghi vào hình tròn kết quả!
- **Ưu điểm lớn:** Khớp cực đẹp với cơ chế tương tác chạm từng ô đã có sẵn ở `ten_frame_make`.

##### 2.4. `count_on_group` — Đếm nối tiếp từ nhóm khoanh sẵn (*Lesson 9, 11*)
- **Mục tiêu:** Tập thói quen không đếm lại từ 1 khi đã biết số lượng của một nhóm chuẩn (`6` ở L9, `10` ở L11).
- **Cơ chế chơi:**
  - Một khung vòng tròn nét đứt bao quanh sẵn `6` vật (gắn nhãn rõ **"6"**) hoặc `10` vật (gắn nhãn **"10"**), bên ngoài khung có thêm `1–3` vật rời (tổng `8, 9` hoặc `10, 11`).
  - Bước 1: Bé chạm vào vòng tròn lớn → game vang tiếng *"Sáu!"* (hoặc *"Mười!"*) và phát sáng cả vòng.
  - Bước 2: Bé chạm từng vật bên ngoài → tiếng đếm nối tiếp *"Bảy… Tám… Chín!"* (hoặc *"Mười một!"*).
  - Bước 3: Chọn thẻ số đúng trên bàn phím.

##### 2.5. `addition_intro` — Làm quen dấu `+`, `=` & Cộng hình ảnh sơ khai (*Lesson 13*)
- **Mục tiêu:** Hiểu `+` nghĩa là gộp 2 nhóm lại, `=` nghĩa là kết quả tổng cộng.
- **Các biến thể:**
  - **2.5A — Nhận diện ký hiệu `+` và `=` (L13 tr.24):** Hiện câu hỏi trực quan (*"Bé chạm vào DẤU CỘNG (+)"* / *"Bé chạm vào DẤU BẰNG (=)"*) hoặc cho bé đặt đúng thẻ `+`, `=` vào đúng vị trí trong phép tính `1 [ ] 2 [ ] 3`.
  - **2.5B — Ao chuồn chuồn của Carlos (L13 tr.24):** Bên trái tảng đá có `a` chú chuồn chuồn, bên phải cành cây có `b` chú chuồn chuồn (`1+2`, `2+1`, `2+2`, `3+1`). Bé chạm đếm gộp cả 2 nhóm rồi chọn tổng `a + b` (khi chọn đúng, 2 nhóm chuồn chuồn bay hội tụ vào giữa thành đàn 3 hoặc 4 con!).

##### 2.6. Mở rộng nhỏ & Mini-game thưởng cho Chặng 2
- **Điền số còn thiếu trong dãy (`order_sequence` → `missing_number` — L14 tr.26):** Dãy `1  2  [?]  4  5  6` (hoặc bất kỳ đoạn 5–6 số liên tiếp trong `1–11`) bị khuyết 1 ô → bé chọn thẻ số điền vào.
- **Bảng chấm số theo giọng đọc (*Fruit Snack Grid* — L7 tr.14):** Bảng 2×4 xáo trộn các số `1–7` (hoặc `1–11`). Giọng đọc gọi từng số ngẫu nhiên → bé chạm đặt viên kẹo/dâu tây lên đúng số đó.
- **Mê cung số `1–11` (`number_maze` — L13 tr.25):** Lưới đường đi chứa nhiều số nhiễu; bé chạm từng ô liền kề theo đúng thứ tự `1 → 2 → … → 11` để nhân vật đi từ Start tới kho báu.
- **Tô màu theo số `1–5` (`color_by_number` — L12 tr.23):** Bức tranh SVG sa mạc xương rồng chia 8–10 vùng đánh số `1–5`; bé chọn bút màu theo bảng chú giải `1–5` rồi chạm tô đúng vùng (làm màn thưởng cuối chặng cực vui!).
- **Tập viết mở rộng:** Thêm số **`11`** vào `tracing.js`.

---

### 🌻 CHẶNG 3: Số 0 & 12, Phép Cộng Ngang, Gạch Đếm đến 5 & Đa Biểu Diễn Số (Lessons 15–24)

- **Nguồn sách:** `Book p. 28–45` | `PDF p. 35–52`.
- **Mục tiêu sư phạm:**
  - Hiểu sâu ý nghĩa **Số `0` ("không có gì")** và tính chất **cộng với `0`** (`a + 0 = a`, `0 + 0 = 0`).
  - Luyện **Phép cộng ngang** tổng trong phạm vi `0–7` bằng hình minh họa (ốc sên, sóc, nhím, cam) và lắp ghép phương trình.
  - Làm chủ **Gạch đếm đến 5 (*Tally Marks*)**: 4 nét đứng + nét thứ 5 gạch chéo bó thành 1 bó 5 — bước đệm cực tốt để sau này đếm nhảy cách 5.
  - Kết nối tư duy đa biểu diễn: hiểu cùng một con số có thể thể hiện qua **xúc xắc, chữ số, gạch đếm, khung 10 ô, thanh chục** (Lesson 20).
  - Làm quen kỹ năng nhìn nhanh hàng 5 trên khung 10 ô (Lesson 22), đọc số `11–12` qua cột cửa sổ tòa nhà 10 ô (Lesson 23) và đếm miệng nối tiếp lên `30 → 40 → 60`.
- **Review Box Chặng 3:** Đếm đến `30 → 40 → 50`, nhận biết số `0–12`, biết số đứng trước `1` là `0`, màu sắc & hình dạng.

#### A. Bảng tra cứu toàn bộ bài học gốc Chặng 3

| Lesson | Trang sách / PDF | Tên bài & Toàn bộ hoạt động gốc trong sách | Mức độ đưa vào game |
|---|---|---|---|
| **Lesson 15** | Book p. 28<br>PDF p. 35 | *Counting to 30 Practice:*<br>1. **Cửa hàng thú bông của Angela:** Đếm nhóm chuẩn 30 chú cá voi bông<br>2. So sánh trực quan với nhóm 30 cá voi để đoán nhóm thú bông nào có **ít hơn 30**, rồi đếm kiểm chứng | • Đếm 30 vật quá nhiều cho 1 câu nhỏ; chuyển thể thành màn tương tác đếm theo nhóm 5/10 hoặc mini-game ước lượng/so sánh số lớn |
| **Lesson 16** | Book p. 29<br>PDF p. 36 | *Addition:*<br>1. Gộp que tính (`2 + 1 = 3`) & xếp phép tính bằng que + xúc xắc dấu `+`, `=`<br>2. **Cộng ốc sên:** `2+2`, `1+3`, `1+2`, `2+3`<br>3. Tập tô `7, 8, 9, 10, 11` | • #1, #2: **Dạng mới cốt lõi (`addition_horizontal`)** |
| **Lesson 17** | Book p. 30–31<br>PDF p. 37–38 | *Counting to 40 Practice:*<br>1. **Cây lớn của Brayden:** Đếm đống 39 chiếc lá mùa thu → hỏi thêm 1 lá là mấy? (`40`); đếm cành & chim mùa đông<br>2. **Lắp phép tính từ lời đọc:** Nghe `2+1=3`, `1+1=2` → xếp que & dấu<br>3. **Tranh *On Safari* (Book p. 31 / PDF p. 38):** Bức tranh thảo nguyên Safari — đếm các loài thú (`2` đến `11`) | • #2: Nhánh xây phép tính (`addition_build`)<br>• #3: Thêm tranh **On Safari** vào `scene_count` (mở rộng lên 11) |
| **Lesson 18** | Book p. 32–33<br>PDF p. 39–40 | *Zero and Number 12:*<br>1. Giới thiệu số `0` (bàn tay rỗng, không có gì) & số `12` trên trục số `0–12`<br>2. **Gạch bỏ các hộp có 0 chiếc đồng hồ**<br>3. **Thanh chục 2 màu làm thành 10:** Đếm ô cam, tô phần còn lại màu xanh rồi hoàn thiện `8+_=10`, `10+_=10`, `9+_=10`<br>4. Đọc nhanh số ô đã tô trên thanh chục<br>5. ***Squirrel Addition* & *Hedgehog Addition* (Book p. 33 / PDF p. 40):** Cộng ngang có kèm số `0` (`0+2`, `1+2`, `0+0`, `2+3`, `3+3`, `2+1`, `1+1`, `0+3`, `1+3`, `2+2`) | • #1, #2: **Dạng mới `zero_concept`** + mở rộng `tracing.js` thêm số **`0`** và **`12`**<br>• #3: Nhánh thanh chục bù 10 (`ten_sticks`)<br>• #5: `addition_horizontal` (bổ sung phép cộng có `0`) |
| **Lesson 19** | Book p. 34–35<br>PDF p. 41–42 | *Tally Marks up to 5:*<br>1. Làm quen gạch đếm `1–4` (nét thẳng đứng)<br>2. Đếm cú trên cây → vẽ gạch đếm<br>3. **Quy tắc số 5:** 4 gạch đứng + gạch thứ 5 kéo chéo bó thành 1 bó 5<br>4. Đếm hình (5 cú, 3 cú) → vẽ gạch đếm<br>5. Đọc gạch đếm (`||||`, bó 5, `|||`) → chọn số đúng<br>6. **Phép cộng bằng gạch đếm:** `|| + || = ?`, `|||| + | = ?`, `||| + | = ?` (trả lời bằng gạch đếm) | • Toàn bộ #1–#6: **Dạng mới cốt lõi (`tally_marks`)** với 3 nhánh (đọc, tạo, cộng) |
| **Lesson 20** | Book p. 36–37<br>PDF p. 43–44 | *Number Practice:*<br>1. **Trò chơi *"That's My House!"* (Book p. 36–37):** Lái xe qua dãy nhà đánh số `1–11` tìm đúng ngôi nhà bí mật<br>2. **Bảng Đa biểu diễn số (Book p. 36 / PDF p. 43):** 1 ô cam mẫu cho số `2` gồm đủ 5 biểu diễn: **Xúc xắc (2 chấm) — Chữ số `2` — Gạch đếm `||` — Khung 10 ô (2 chấm) — Thanh chục ngang (2 ô)**. Làm tương tự với `1, 3, 4, 5` | • #1: Mini-game lái xe tìm nhà số `1–11`<br>• #2: **Dạng mới cực hay (`multi_rep_number`)** |
| **Lesson 21** | Book p. 38–39<br>PDF p. 45–46 | *Counting to 60 Practice:*<br>1. **Racetrack Game `1–60` (Book p. 39 / PDF p. 46):** Đường đua 60 ô số, di chuyển quân cờ vừa đi vừa đọc từ 1 đến 60 (có bấm giờ đua tốc độ)<br>2. **Tháp gỗ của Sarah:** Đếm 59 khối gỗ (+1 = 60), so sánh các tháp xem tháp nào dùng đúng 59 khối | • #1: Mini-game đường đua đếm số tương tác (chạm ô tiếp theo/đọc to 1–60 theo chặng 10 số) |
| **Lesson 22** | Book p. 40–41<br>PDF p. 47–48 | *Number Practice — Raven's Orange Orchard:*<br>1. Tập tô `7–11`<br>2. **Khung 10 ô quy tắc "Hàng trên đầy = 5":** Đếm số cam trong khung 10 ô làm nước ép (khuyến khích đếm tiếp từ 5 thay vì từ 1)<br>3. **Cộng quả cam:** `3+3`, `2+4`, `3+4`<br>4. **Board Game *Count the Oranges* (Book p. 41 / PDF p. 48):** Tung xúc xắc `1–6` → tìm cây cam có đúng số quả tương ứng | • #2: Bổ sung giọng gợi ý *"Cả hàng trên đã đủ 5 rồi, bé đếm tiếp từ 5 nhé!"* vào `ten_frame_count`<br>• #3: `addition_horizontal` (tổng đến 7)<br>• #4: Biến thể tung xúc xắc tìm cây cam |
| **Lesson 23** | Book p. 42–44<br>PDF p. 49–51 | *Number Practice — John in the City:*<br>1. **Tòa nhà bật đèn đêm:** Mỗi tòa chung cư có dãy cửa sổ xếp thành cột 10 ô như thanh chục — đếm tổng số cửa sổ sáng (`10 + lẻ`, không đếm lại cột đủ 10)<br>2. Đếm các nhóm ngôi sao trên trời đêm<br>3. **Ghép tranh thành phố (Spatial Jigsaw — Book p. 43 / PDF p. 50):** Cắt cảnh thành phố thành mảnh ghép rồi ráp lại<br>4. **Ghép thẻ tạo phép tính cộng:** Từ các thẻ rời (`1+`, `4`, `=`, `3`, `2+`, `2`, `5`…) tự ghép thành phép tính đúng | • #1: Biến thể thành phố đêm của `ten_sticks` (đọc `10 + lẻ`)<br>• #3: Mini-game ghép mảnh tranh không gian<br>• #4: Nhánh `addition_build` |
| **Lesson 24** | Book p. 45<br>PDF p. 52 | *Number Practice (10–12):*<br>1. Đếm nối tiếp từ nhóm 10 khoanh sẵn thành `11` hoặc `12`<br>2. **Vẽ 10 vật trong hộp cam + 1 (hoặc 2) vật ngoài hộp** rồi ghi tổng (`11` hoặc `12`)<br>3. Đếm nhóm đồ vật tổng hợp & viết số | • #1: `count_on_group` (mốc `10 → 11, 12`)<br>• #2: Nhánh `make_quantity` (đặt đủ 10 trong hộp + `k` ngoài hộp) |

#### B. Đặc tả chi tiết các dạng bài tập cần xây dựng cho Chặng 3

##### 3.1. `zero_concept` — Khái niệm Số 0 (*Lesson 18*)
- **Mục tiêu:** Nhận biết tập hợp rỗng chính là số `0`, không bị nhầm giữa `0` và `1`.
- **Các biến thể:**
  - **3.1A — Tìm ô có 0 vật (`zero_find_empty` — L18 tr.32):** Hiện 4 khung hộp/giỏ/tổ chim (ví dụ hộp đồng hồ, đĩa bánh, tổ trứng); trong đó 1–2 ô hoàn toàn trống rỗng (`0` vật). Bé chạm đánh dấu đúng tất cả các ô có **0 đồ vật**.
  - **3.1B — Cho phép `targetNum = 0` trong `classic` và `ten_frame_count`:** Đĩa trống trơn / Khung 10 ô không có vật nào → bé chọn thẻ số **`0`** rồi tập viết số **`0`**!
- **Lời thoại mẫu:** *"Số 0 nghĩa là không có cái nào cả! Bé hãy chạm vào chiếc hộp có 0 chiếc đồng hồ nhé!"*

##### 3.2. `tally_marks` — Gạch đếm đến 5 (*Lesson 19*)
- **Mục tiêu:** Đọc thành thạo gạch đếm `1–5` (đặc biệt nhận diện ngay **bó 5 gạch có nét chéo** mà không cần đếm từng nét) và biết tạo gạch đếm biểu diễn số lượng.
- **Các biến thể:**
  - **3.2A — Đọc gạch đếm chọn số (`tally_read` — L19 tr.35):** Hiển thị nhóm gạch đếm (`|`, `||`, `|||`, `||||`, hoặc bó `5` gạch chéo) → bé chọn thẻ số tương ứng `1–5`.
  - **3.2B — Đếm vật & Bấm tạo gạch đếm (`tally_make` — L19 tr.34–35):** Hiển thị `N` chú cú/ô tô (`1–5`) và khung xanh trống. Mỗi lần bé chạm nút **`+ Thêm 1 gạch |`** (hoặc chạm vào bảng xanh), một que thẳng xuất hiện; **đến lần chạm thứ 5, que thứ 5 tự động xoay chéo ôm gọn 4 que kia kèm hiệu ứng lấp lánh** và tiếng *"Năm — bó lại thành một bó năm!"*. Có nút "➖ Bớt 1" và "✅ Xong!".
  - **3.2C — Cộng bằng gạch đếm (`tally_add` — L19 tr.35):** Hiện phép cộng trực quan dạng `[ || ] + [ || ] = [ ? ]` hoặc `[ |||| ] + [ | ] = [ ? ]` (tổng ≤ 5). Bé chạm tạo đủ số gạch đếm ở ô kết quả (hoặc chọn ô đáp án gạch đếm đúng).

##### 3.3. `addition_horizontal` — Phép cộng ngang cơ bản & Cộng với 0 (*Lesson 16, 17, 18, 22, 23*)
- **Mục tiêu:** Hiểu và tính thành thạo phép cộng ngang trong phạm vi tổng `0–7`, đặc biệt nhận ra quy luật cộng với `0` thì giữ nguyên số đó.
- **Các biến thể:**
  - **3.3A — Cộng có hình minh họa trực quan (`add_visual` — L16 ốc sên, L18 sóc/nhím, L22 cam):** Hai nhóm hình đặt phía trên phương trình `a + b = ?` (khi `a = 0` hoặc `b = 0`, khay tương ứng trống trơn). Bé có thể chạm đếm từng hình ở cả 2 nhóm để tìm tổng, rồi chọn thẻ số đáp án (`0–7`).
  - **3.3B — Lắp ghép phương trình cộng (`add_build_equation` — L17 tr.31, L23 tr.43):** Cho 2 nhóm hình (ví dụ `2` que xanh và `3` que hồng) và các thẻ rời `[2]`, `[3]`, `[5]`, `[+]`, `[=]`. Bé chạm xếp các thẻ vào 5 ô trống thành phương trình hoàn chỉnh `2 + 3 = 5`.

##### 3.4. `multi_rep_number` — 4 cách biểu diễn 1 con số (*Lesson 20*)
- **Mục tiêu:** Củng cố hiểu sâu bản chất số lượng bằng cách liên kết cùng lúc 4–5 hình ảnh toán học.
- **Cơ chế chơi (mô phỏng trực tiếp Book p. 36 / PDF p. 43):**
  - Hiển thị **1 mặt xúc xắc** có `N` chấm (`1–5`, mở rộng đến `6`) làm mốc cố định.
  - Bé lần lượt hoàn thành 3 ô bên cạnh trên cùng 1 thẻ cam:
    1. Chọn **Chữ số** tương ứng (`N`)
    2. Chạm tạo đủ **`N` gạch đếm** (*Tally Marks*)
    3. Chạm điền đủ **`N` chấm trên Khung 10 ô** (hoặc **`N` ô trên Thanh chục ngang**)
  - Khi cả 3 ô đều khớp `N`, toàn bộ thẻ cam phát sáng rực rỡ và giọng đọc tổng kết: *"Tuyệt vời! Số 4 có 4 chấm xúc xắc, 4 gạch đếm, 4 ô trong khung mười và 4 khối trên thanh chục!"*

##### 3.5. Nâng cấp & Mở rộng cho các dạng bài sẵn có ở Chặng 3
- **`ten_sticks` — Biến thể Tòa nhà đèn đêm (`city_windows` — L23 tr.42):** Cột cửa sổ trái sáng đủ 10 ô, cột phải sáng `1–2` ô → luyện đọc nhanh `10 + lẻ = 11, 12`.
- **`ten_sticks` — Biến thể Thanh chục 2 màu bù 10 (`two_color_make_10` — L18 tr.32):** Có `8, 9, 10` ô cam, tô xanh phần còn lại và điền `8 + [?] = 10`.
- **`scene_count`:** Thêm bức tranh **Thảo nguyên Safari (*On Safari* — L17 tr.31)** hỗ trợ đếm đến `11`.
- **`tracing.js`:** Bổ sung nét viết chuẩn cho số **`0`** và số **`12`**.

---

### 🌼 CHẶNG 4: Nhóm Số Tuổi "Teen" (13–19), Các Thứ Trong Tuần, Trục Số, Tạo Thành 5 & Thêm 1 / Bớt 1 (Lessons 25–30)

- **Nguồn sách:** `Book p. 46–57` | `PDF p. 53–64`.
- **Mục tiêu sư phạm:**
  - Làm chủ cấu tạo nhóm số **13–19** (*The Teens*): mọi số từ `11` đến `19` đều là **"1 chục (`10`) + thêm đơn vị lẻ (`1–9`)"**.
  - Ghi nhớ thứ tự **7 thứ trong tuần** (Chủ Nhật / Thứ Hai → Thứ Bảy).
  - Hiểu và sử dụng **Trục số (*Number Line 1–19*)** để đếm, ước lượng khoảng cách và nhảy tiến `+2`.
  - Ghi nhớ mọi cặp số cộng lại bằng 5 (**Ways to Make 5**: `0+5`, `1+4`, `2+3`, `3+2`, `4+1`, `5+0`).
  - Nắm vững khái niệm **Ít hơn 1 / Nhiều hơn 1 (*One Less / One More*)** — bước đệm cực quan trọng cho cả phép cộng `+1` và phép trừ `-1`.
- **Review Box Chặng 4:** Đếm miệng `1–60` → `1–70` (đếm bắt đầu từ `40`, `50`, `60`), viết gạch đếm `5`, viết số `11–18`, thuộc số điện thoại bố mẹ.

#### A. Bảng tra cứu toàn bộ bài học gốc Chặng 4

| Lesson | Trang sách / PDF | Tên bài & Toàn bộ hoạt động gốc trong sách | Mức độ đưa vào game |
|---|---|---|---|
| **Lesson 25** | Book p. 46–47<br>PDF p. 53–54 | *The Teens: Part 1:*<br>1. Đọc & chạm các số `10–19`; **Đàn cá nối đường `10 → 19`** theo thứ tự<br>2. **Đếm nối tiếp từ nhóm 10 khoanh sẵn** lên các số `13–19` (chọn `16/17`, `18/19`, `14/15`, `13/14`)<br>3. *Spatial Reasoning:* Xếp hình theo mẫu que + xúc xắc<br>4. ***Rabbit Addition* & *Fox Addition* (Book p. 47 / PDF p. 54):** Cộng ngang tổng đến 6 có số `0` (`0+1`, `1+2`, `1+3`, `3+2`, `2+2`, `0+0`, `3+3`, `2+0`, `2+3`) | • #1, #2: **Mở rộng `count_on_group` & `order_sequence` lên `10–19`**<br>• #4: `addition_horizontal` |
| **Lesson 26** | Book p. 48–49<br>PDF p. 55–56 | *The Teens: Part 2:*<br>1. **Hai thanh chục cấu tạo số Teen (`10 + _ = 13, 15, 14, 16, 17, 19`):** Thanh 1 đã đầy 10 ô, tô thêm vào thanh 2 cho đủ số mục tiêu rồi điền số ô vừa tô vào phương trình `10 + [?] = N`<br>2. **Tập tô viết số `12–19`**<br>3. Tô màu những chiếc ô có hình tam giác (làm quen hình)<br>4. **Mê cung `12–19` (*12–19 Maze* — Book p. 49 / PDF p. 56):** Đi theo `12 → 19` lặp vòng<br>5. **Cộng gạch đếm viết đáp án bằng chữ số** (`+ =`)<br>6. Vẽ `15, 16` hoặc `17` giọt mưa rơi từ đám mây rồi ghi số | • #1: **Nhánh mới `teens_ten_sticks`**<br>• #2: Mở rộng `tracing.js` thêm **`13–19`**<br>• #4: `number_maze` (dải `12–19`)<br>• #5: `tally_marks` → cộng viết chữ số |
| **Lesson 27** | Book p. 50–51<br>PDF p. 57–58 | *Days of the Week:*<br>1. Học tên & thứ tự 7 ngày trong tuần (đếm 7 que tính = 7 ngày)<br>2. **Trò chơi *"Ngày tiếp theo là ngày nào?"*** (Đọc chuỗi thứ liên tiếp rồi dừng để bé điền thứ tiếp theo)<br>3. Đếm nối tiếp từ nhóm 10 lên `13–19`<br>4. **Điền nhiều số còn thiếu trong dãy:** `1  [_]  3  [_]  5  [_]  7`<br>5. ***Cupcake Addition* & *Plus Zero Addition* (Book p. 51 / PDF p. 58):** Cộng bánh kem + Cộng với 0 cho số lớn (`11+0`, `0+10`, `0+13`, `0+12`, `14+0`) | • #1, #2: **Dạng mới (`days_of_week`)**<br>• #4: `order_sequence` → `missing_number`<br>• #5: `addition_horizontal` (nhánh **Cộng với 0 số lớn `10–19`**) |
| **Lesson 28** | Book p. 52–53<br>PDF p. 59–60 | *Number Line Practice:*<br>1. Làm quen **Trục số `1–19`**: chú ếch nhảy từng vạch, đếm số bước từ `1 → 6` (`5` bước) hay `6 → 19` (`13` bước)<br>2. **Nhảy thêm +2 bước trên trục số:** Tìm số xanh (`5, 15, 10, 17, 2`) trên trục số rồi nhảy tiến 2 ô, ghi số nơi hạ cánh (`7, 17, 12, 19, 4`)<br>3. Tập tô `12–19`<br>4. Đếm chuồn chuồn, ếch, lá súng, cỏ nến ở ao → vẽ gạch đếm (Book p. 53 / PDF p. 60)<br>5. **Tìm số ẩn `1–9` trong tranh** (*Hidden Numbers*)<br>6. Ếch nhảy qua các lá súng theo số thứ tự `1st → 5th` | • #1, #2: **Dạng mới cốt lõi (`number_line_hop`)**<br>• #4: `tally_marks`<br>• #5: Biến thể tìm số ẩn trong tranh<br>• #6: `ordinal_numbers` |
| **Lesson 29** | Book p. 54–55<br>PDF p. 61–62 | *Ways to Make 5:*<br>1. **Bàn tay 5 ngón:** Gập `k` ngón, hỏi còn mấy ngón dựng và cần giơ thêm mấy ngón để đủ 5<br>2. **Khung 5 ô (`1×5`):** Đã có sẵn `3, 2, 4` hình tròn → vẽ thêm cho đủ 5 và nói số vừa vẽ thêm<br>3. Tìm toàn bộ 6 cách tạo thành 5 (`2+3`, `3+2`, `4+1`, `1+4`, `5+0`, `0+5`)<br>4. **Sóc *Squeak & Scratch* chia hạt sồi (Book p. 55 / PDF p. 62):** Đặt nhóm hạt sồi vào 2 ô để lập phương trình `[a] + [b] = 5` | • Toàn bộ #1–#4: **Dạng mới cốt lõi (`make_five`)** |
| **Lesson 30** | Book p. 56–57<br>PDF p. 63–64 | *One More, One Less: Part 1 — Anika's Snow Village:*<br>1. **Lái xe thăm 3 ngôi nhà tuyết:** Tương tác thêm 1 ống khói / gạch bớt 1 cọc rào / 1 con chim bay đi (còn 0) rồi vẽ thêm 1 / gạch bớt 1 cây / thêm 1 thú để cảm nhận trực quan "ít hơn 1" và "nhiều hơn 1"<br>2. **Hộp bông tuyết `[N-1] [N] [N+1]`:** Điền số ít hơn 1 và nhiều hơn 1 cho `4`, `1`, `5`<br>3. **Ít hơn 1 / Nhiều hơn 1 bằng Gạch đếm (Book p. 57 / PDF p. 64):** `[ ] |||| [ ]`, `[ ] || [ ]`, `[ ] | [ ]` | • Toàn bộ #1–#3: **Dạng mới cốt lõi (`one_more_less`)** |

#### B. Đặc tả chi tiết các dạng bài tập cần xây dựng cho Chặng 4

##### 4.1. `teens_ten_sticks` — Cấu tạo số 11–19 bằng 2 Thanh chục (*Lesson 26*)
- **Mục tiêu:** Hiểu trực quan `13 = 10 + 3`, `17 = 10 + 7`, không chỉ học vẹt mặt chữ số.
- **Cơ chế chơi (mô phỏng Book p. 48 / PDF p. 55):**
  - Màn hình hiển thị 2 cột thanh chục đặt cạnh nhau: Cột trái đã tô kín **10 ô vàng** (khóa sẵn, gắn nhãn `10`), cột phải để **10 ô trống**.
  - Đề bài hiện: **`10 + [ ? ] = 15`** (mục tiêu `13–19`).
  - Bé chạm vào cột phải để tô thêm các ô xanh cho đến khi tổng 2 cột bằng `15` (cột phải sáng `5` ô), rồi bấm "✅ Đủ rồi!" hoặc chọn thẻ số **`5`** điền vào ô `[ ? ]`.
- **Phản hồi khi đúng:** Đọc to *"Mười cộng năm bằng mười lăm!"* và hiện hiệu ứng gộp 2 thanh thành số `15`.

##### 4.2. `days_of_week` — 7 Thứ trong tuần (*Lesson 27*)
- **Mục tiêu:** Ghi nhớ đủ 7 ngày và biết ngày đứng liền sau / liền trước trong vòng tuần hoàn.
- **Lưu ý bản địa hóa Việt Nam:** Sách Mỹ bắt đầu tuần bằng *Sunday → Monday → … → Saturday* (nhưng ngay tại Lesson 27 tr. 50 sách cũng lưu ý tùy quốc gia/gia đình chọn thứ bắt đầu tuần là Thứ Hai hay Chủ Nhật). Trong game tiếng Việt nên dùng chuỗi quen thuộc **`Thứ Hai → Thứ Ba → Thứ Tư → Thứ Năm → Thứ Sáu → Thứ Bảy → Chủ Nhật`** (có thể bật tùy chọn song ngữ tiếng Anh nếu phụ huynh thích).
- **Các biến thể:**
  - **4.2A — Ngày tiếp theo là thứ mấy? (`days_next` — L27 tr.50):** Hiện đoàn tàu 7 toa ghi tên các thứ, che mất toa kế tiếp sau 2–3 toa đã mở (ví dụ: *Thứ Hai → Thứ Ba → Thứ Tư → [ ? ]*). Bé chạm thẻ thứ đúng để nối toa tàu.
  - **4.2B — Hôm nay & Ngày mai / Thứ thứ mấy trong tuần (`days_count`):** Hỏi *"Một tuần có mấy ngày?"* (`7`), hoặc ghép đúng thứ vào vị trí còn thiếu trên vòng tròn 7 ngày.

##### 4.3. `number_line_hop` — Chú ếch nhảy trên Trục số `1–19` (*Lesson 28*)
- **Mục tiêu:** Đọc trục số, định vị số và hiểu hành động "nhảy tiến sang phải `k` bước" chính là cộng thêm `k`.
- **Cơ chế chơi (mô phỏng Book p. 52 / PDF p. 59):**
  - Hiển thị thanh trục số ngang có vạch số `1–19` (trên màn hình nhỏ hiển thị cửa sổ trượt mượt 8–10 số quanh điểm xuất phát để các nút đủ to dễ chạm).
  - Chú ếch xanh ngồi sẵn trên vạch số màu xanh lá (ví dụ số `10`).
  - Đề bài: *"Chú ếch đang đứng ở số 10. Hãy giúp ếch nhảy tiến thêm **2 bước** nhé! Ếch đáp xuống số mấy?"*
  - **Tương tác 2 giai đoạn cực trực quan:**
    1. Bé bấm nút **`🐸 Nhảy +1`** (hoặc chạm vào vạch số tiếp theo từng bước) — mỗi lần chạm, chú ếch vẽ 1 vòng cung nhảy sang phải kèm tiếng *"Một bước… Hai bước!"*.
    2. Sau khi nhảy đủ số bước, bé chạm vào số đích (`12`) trên trục số (hoặc xác nhận trên thẻ số).

##### 4.4. `make_five` — Các cách tạo thành 5 (*Lesson 29*)
- **Mục tiêu:** Thành thạo bộ nhớ cộng tạo thành `5` (`1+4`, `2+3`, `3+2`, `4+1`, `0+5`, `5+0`).
- **Các biến thể:**
  - **4.4A — Khung 5 ô (`five_frame_make` — L29 tr.54):** Khung ngang `1×5` có sẵn `a` hình tròn tím (`0–4`). Bé chạm các ô trống để vẽ thêm hình tròn cho đầy cả 5 ô, sau đó chọn số hình tròn vừa thêm để hoàn thiện `a + [?] = 5`.
  - **4.4B — Bàn tay 5 ngón (`fingers_make_5` — L29 tr.54):** Hình bàn tay SVG đang giơ `a` ngón và gập `5 - a` ngón. Hỏi: *"Bàn tay đang giơ 3 ngón, cần giơ thêm mấy ngón nữa để đủ 5 ngón?"* → Bé chạm vào từng ngón đang gập để bật dựng lên rồi chọn số `2`.
  - **4.4C — Sóc Squeak & Scratch chia 5 hạt sồi (`acorns_make_5` — L29 tr.55):** Bạn sóc Squeak đã có sẵn `a` hạt sồi, bên dưới có 3 khay hạt sồi lựa chọn. Bé chọn đúng khay có `5 - a` hạt cho bạn Scratch để tổng cộng đúng `5` hạt (`a + b = 5`).

##### 4.5. `one_more_less` — Thêm 1 / Bớt 1 (*Lesson 30*)
- **Mục tiêu:** Xác định nhanh số **liền trước (ít hơn 1)** và **liền sau (nhiều hơn 1)** cho cả số nhỏ `1–9` và gạch đếm.
- **Các biến thể:**
  - **4.5A — Hộp bông tuyết `[ ? ]  [ N ]  [ ? ]` (`snowflake_neighbors` — L30 tr.56):** Ở giữa có số `N` (ví dụ `4`), bên trái có nhãn **"Ít hơn 1 (➖1)"**, bên phải có nhãn **"Nhiều hơn 1 (➕1)"**. Bé chọn số điền vào từng ô (hỗ trợ cả trường hợp `N = 1` → ít hơn 1 là **`0`**!).
  - **4.5B — Làng tuyết tương tác (`snow_village_story` — L30 tr.56–57):** Bức tranh ngôi nhà mùa đông có `N` bông tuyết / chú chim / cây thông. Đề hỏi 1 trong 2 tình huống: *"Nếu thêm 1 chú chim nữa bay tới thì có mấy chú chim?"* (bé chạm nút `+1` xem chim bay tới) hoặc *"Nếu 1 chú chim bay đi mất thì còn mấy?"* (bé chạm gạch bớt 1 chú chim) rồi chọn số.
  - **4.5C — Ít hơn 1 / Nhiều hơn 1 bằng Gạch đếm (`tally_neighbors` — L30 tr.57):** Giữa là `||` (`2` gạch) hoặc `||||` (`4` gạch) → bé chọn ô gạch đếm ít hơn 1 (`|`) và nhiều hơn 1 (`|||` / bó `5`).

---

### 👑 CHẶNG 5: Hình 2D, Không Gian Lưới Chấm, Cộng Trục Số & Dọc, Tách–Gộp Số, Hàng Chục–Đơn Vị & Đo Độ Dài (Lessons 31–38)

- **Nguồn sách:** `Book p. 58–73` | `PDF p. 65–80`.
- **Mục tiêu sư phạm:**
  - Phân biệt rõ 4 hình phẳng 2D cơ bản theo **đặc điểm hình học** (số cạnh & độ dài cạnh, tròn đều vs bầu dục), tìm hình ẩn trong tranh phức hợp.
  - Phát triển tư duy không gian thị giác: đếm số cạnh hình ghép từ que và sao chép nét trên **lưới chấm 3×3**.
  - Nâng cấp kỹ năng cộng: cộng nhảy cóc trên trục số `1–8` và `12–19` (tổng tới `19`), làm quen **phép cộng đặt tính dọc**.
  - Làm chủ mô hình **Tách – Gộp số (*Number Bonds*: Toàn thể `Whole` ↔ 2 Phần `Part + Part`)** và **Tạo thành 4 (*Making 4*)**.
  - Chuyển từ Thanh chục sang **Bảng Hàng Chục – Hàng Đơn vị (`Tens | Ones`)** cho số `11–19`.
  - So sánh **Dài hơn / Ngắn hơn, Cao hơn / Thấp hơn** và đo chiều dài bằng đơn vị phi tiêu chuẩn (đếm chấm tròn).
- **Review Box Chặng 5:** Đếm miệng `20–30`, `60–80`, thuộc 7 thứ trong tuần, viết số `13–19`, phân biệt dấu `+`, `=`, viết 5 gạch đếm.

#### A. Bảng tra cứu toàn bộ bài học gốc Chặng 5

| Lesson | Trang sách / PDF | Tên bài & Toàn bộ hoạt động gốc trong sách | Mức độ đưa vào game |
|---|---|---|---|
| **Lesson 31** | Book p. 58–59<br>PDF p. 65–66 | *Shapes:*<br>1. Xếp **Hình vuông** (4 que = 4 cạnh bằng nhau) & **Hình chữ nhật** (6 que & 8 que = 4 cạnh, 2 cạnh đối bằng nhau)<br>2. Đặt quân cờ chọn đúng 2 hình chữ nhật, 2 hình vuông<br>3. Nối chấm vẽ hình vuông, chữ nhật, tròn, bầu dục (*Make a Shape*)<br>4. Phân biệt **Hình tròn (*Circle*)** vs **Hình bầu dục (*Oval*)**<br>5. ***Shape Search* (Book p. 59 / PDF p. 66):** 12 con vật gấp giấy Origami (ngựa, gà, mèo, khủng long, thiên nga, bướm, gấu, rùa, cá, ếch, voi, chim ruồi) có giấu hình bên trong — tô hình tròn vàng, bầu dục nâu, vuông cam, chữ nhật xám | • Toàn bộ #1–#5: **Dạng mới cốt lõi (`shapes_2d`)** |
| **Lesson 32** | Book p. 60–61<br>PDF p. 67–68 | *Spatial Activities:*<br>1. Xếp que theo mẫu (vuông = 4 cạnh, tam giác = 3 cạnh, chữ nhật rộng 6 que = **4 cạnh**) rồi ghi **số cạnh** vào ô xanh<br>2. **Sao chép đường thẳng trên lưới chấm 3×3 (Book p. 60 / PDF p. 67):** Nhìn đường ngang / chéo / dọc ở bảng chấm trái rồi vẽ lại y hệt ở bảng chấm phải<br>3. Tập tô `16, 17, 18, 19`<br>4. ***Frog Hop Addition* (Book p. 61 / PDF p. 68):** Cộng bằng chú ếch nhảy trên trục số `1–8` (`2+2`, `3+3`, `2+4`, `4+3`, `3+2`, `5+3`) | • #1, #2: **Dạng mới cốt lõi (`spatial_grid_shapes`)**<br>• #4: Nâng cấp **`number_line_hop`** (nhánh cộng `a + b` trục `1–8`) |
| **Lesson 33** | Book p. 62–63<br>PDF p. 69–70 | *One More, One Less: Part 2:*<br>1. **Cầu thang chuồng thỏ (`0–19`):** Dựa vào đường số của thỏ, điền số ít hơn 1 & nhiều hơn 1 cho `12, 13, 15, 16`<br>2. Bài toán miệng rau chân vịt của 2 chú thỏ (ít hơn 1 / nhiều hơn 1)<br>3. ***Bunny Bush Jump* (Book p. 63 / PDF p. 70):** Dựa vào trục số `1–18`, điền ít hơn 1 / nhiều hơn 1 cho `16, 17, 18` VÀ **vẽ số chấm tròn ít hơn 1 / nhiều hơn 1** ở 2 ô bên cạnh ô chấm giữa | • Mở rộng **`one_more_less`** lên dải **`10–19`** + nhánh **Ô chấm tròn `[n-1] [n] [n+1]`** |
| **Lesson 34** | Book p. 64–65<br>PDF p. 71–72 | *Number Bonds: Part 1:*<br>1. Giới thiệu sơ đồ **Whole (hình tròn) → 2 ô vuông Part**, dùng 5 que tách thành nhiều cặp (`2+3`, `4+1`...)<br>2. **Tách số tự do:** Cho `Whole = 6, 4, 7, 8` → điền 2 số bất kỳ vào 2 ô Part sao cho cộng lại bằng Whole<br>3. **Điền phần còn thiếu:** `Whole = 3` (biết 1 Part = `1` → tìm `2`); `Whole = 6` (biết 1 Part = `4` → tìm `2`)<br>4. **Mê cung `12–19`** & ***Plus Zero Addition*** (`_+0`, `0+9`, `0+15`, `0+13`, `0+0`) | • #1, #2, #3: **Dạng mới cốt lõi (`number_bonds`)**<br>• #4: `number_maze` & `addition_horizontal` |
| **Lesson 35** | Book p. 66–67<br>PDF p. 73–74 | *Making 4 — Antonio's Apple Orchard:*<br>1. **Hạt táo tạo thành 4:** Trên mặt cắt quả táo bổ đôi, đặt tổng 4 hạt táo sang 2 nửa trái–phải và viết phương trình `[a] + [b] = 4`<br>2. **Whole → Part + Part với 4 quả táo cắt rời:** Di chuyển 4 quả táo từ ô Whole xuống 2 ô Part theo 3 cách khác nhau và viết phép tính<br>3. **Vườn táo Antonio (Book p. 67 / PDF p. 74):** Đếm số táo trên từng cây & ghi số | • #1, #2: Gộp thành biến thể **Tạo thành 4 (Quả táo)** trong **`number_bonds`** (hoặc chung nhóm với `make_five` thành `make_target_sum`)<br>• #3: Thêm cảnh vườn táo vào `scene_count` |
| **Lesson 36** | Book p. 68–69<br>PDF p. 75–76 | *Addition Practice:*<br>1. **Đường lái xe phép cộng:** Lái xe qua 12 phép cộng trên đường (`3+2`, `4+3`, `2+4`, `1+9`, `13+1`, `15+1`, `4+4`...)<br>2. **Làm quen Cộng đặt tính dọc:** `4+1`, `5+2`, `3+2`, `3+3` viết xếp cột có gạch ngang bên dưới<br>3. ***Kangaroo Hop* (Book p. 69 / PDF p. 76):** Cộng nhảy cóc trên trục số `12–19` (`15+1`, `16+2`, `14+1`, `18+1`, `15+2`, `12+2`) | • #1, #2: Mở rộng **`addition_horizontal`** thêm nhánh **Cộng đặt tính dọc sơ khai** (`addition_vertical_intro`)<br>• #3: Mở rộng **`number_line_hop`** lên dải **`12–19`** (Kangaroo Hop) |
| **Lesson 37** | Book p. 70–71<br>PDF p. 77–78 | *Ten Sticks: Part 3:*<br>1. **Bảng 2 cột `Tens | Ones` (Hàng Chục | Hàng Đơn vị):** Cột trái có 1 thanh chục đầy (ghi `1`), cột phải có `3, 4, 6, 8, 9` ô (ghi chữ số đơn vị) → đọc số 2 chữ số (`14, 19, 13, 16, 18`)<br>2. **Ít hơn 1 / Nhiều hơn 1 từ bảng `Tens | Ones`:** Cho bảng `1 chục 2 đơn vị = 12` → viết `11` bên trái & `13` bên phải<br>3. **Leo lâu đài đếm nhóm trẻ** (Book p. 71 / PDF p. 78) & **Hàng con vật số thứ tự `1st–5th`** | • #1, #2: **Dạng mới cốt lõi (`place_value_teens`)** (nâng cấp từ `ten_sticks`)<br>• #3: `ordinal_numbers` |
| **Lesson 38** | Book p. 72–73<br>PDF p. 79–80 | *Longer and Shorter:*<br>1. **Nông trại chuồng bò đỏ:** Quan sát 2 chú vịt trên mái (chú nào **thấp hơn**?) và 2 chậu cây trước cửa (chậu nào **cao hơn**?)<br>2. Vẽ đoạn thẳng **dài hơn** đoạn đỏ; vẽ tam giác **cao hơn** tam giác đỏ<br>3. **Đo độ dài bằng thước chấm tròn (Book p. 72 / PDF p. 79):** Hàng chấm xám lớn dưới đáy trang — đếm chuồng bò dài bao nhiêu chấm (`6` chấm), hàng rào dài bao nhiêu chấm (`9` chấm)<br>4. ***Duck Addition* & *Plus Zero Addition* (Book p. 73 / PDF p. 80):** Cộng ngang vịt + Cộng với 0 (`12+0`, `0+13`, `0+18`, `15+0`, `19+0`) | • #1, #2, #3: **Dạng mới cốt lõi (`measure_length`)**<br>• #4: `addition_horizontal` |

#### B. Đặc tả chi tiết các dạng bài tập cần xây dựng cho Chặng 5

##### 5.1. `shapes_2d` — Nhận biết Hình học phẳng 2D (*Lesson 31*)
- **Mục tiêu:** Phân biệt chính xác **Hình vuông (Square)**, **Hình chữ nhật (Rectangle)**, **Hình tròn (Circle)**, **Hình bầu dục (Oval)** *(và giới thiệu sơ Hình tam giác — Triangle, sẽ học sâu ở Unit 2 L43)*.
- **Các biến thể:**
  - **5.1A — Tìm đúng loại hình (`shape_identify` — L31 tr.58):** Hiện 4–6 hình xoay nhiều góc/kích thước khác nhau. Đề hỏi: *"Bé hãy chạm vào TẤT CẢ các **HÌNH CHỮ NHẬT** nhé!"* hoặc *"Hình nào là **HÌNH BẦU DỤC** (không tròn đều)?"*
  - **5.1B — Săn hình trong tranh Origami (*Shape Search* — L31 tr.59 / PDF p. 66):** Hiện 3–4 con vật gấp giấy Origami SVG (cá, ếch, thiên nga, rùa, gấu…) có các mảnh hình tròn, bầu dục, vuông, chữ nhật nổi bật bên trong. Bảng màu gắn nhãn rõ: 🟡 Hình tròn | 🟤 Hình bầu dục | 🟠 Hình vuông | ⬜ Hình chữ nhật. Bé chọn cọ rồi chạm tô đúng các mảnh hình được yêu cầu!
  - **5.1C — Đếm số cạnh hình học (`shape_count_sides` — L32 tr.60):** Hiện hình tạo bằng các que tính xanh (vuông = 4 cạnh, tam giác = 3 cạnh, chữ nhật ghép từ 6 que = **4 cạnh**). Giải thích nhẹ khi bé nhầm 6 que thành 6 cạnh: *"2 que nối thẳng hàng chỉ tính là 1 cạnh dài thôi nhé!"*.

##### 5.2. `spatial_dot_grid` — Sao chép đường nét trên Lưới chấm 3×3 (*Lesson 32*)
- **Mục tiêu:** Rèn tư duy không gian thị giác, tọa độ tương đối (trên–dưới, trái–phải, đường chéo).
- **Cơ chế chơi (mô phỏng trực tiếp Book p. 60 / PDF p. 67):**
  - Màn hình chia đôi 2 bảng chấm tròn `3×3` giống bảng Geoboard:
    - **Bảng trái (Mẫu):** Đã nối sẵn 1 đoạn thẳng (ngang hàng trên, dọc cột phải, chéo từ góc dưới trái lên góc trên phải, hoặc góc chữ L cho cấp độ nâng cao).
    - **Bảng phải (Của bé):** 9 chấm tròn to rõ, dễ chạm.
  - Bé chạm điểm đầu và điểm cuối (hoặc kéo ngón tay qua các chấm) để vẽ lại đoạn thẳng giống hệt bảng mẫu. Nếu nối sai, có nút "🔄 Xóa vẽ lại" và gợi ý sáng nhẹ chấm xuất phát.

##### 5.3. `number_bonds` — Sơ đồ Tách–Gộp số & Tạo thành 4 (*Lesson 34, 35*)
- **Mục tiêu:** Hiểu một số lớn (`Whole`) có thể tách thành 2 phần (`Part + Part`) theo nhiều cách khác nhau — nền tảng cốt lõi cho phép cộng và phép trừ nhẩm.
- **Các biến thể:**
  - **5.3A — Tìm phần còn thiếu (`bond_missing_part` — L34 tr.64):** Sơ đồ 1 hình tròn lớn **`Toàn bộ (Whole)`** ở trên nối nhánh xuống 2 ô vuông **`Phần (Part)`** ở dưới. Cho sẵn Whole (ví dụ `6`) và 1 ô Part (`4`) → kèm `6` chấm/que trực quan để bé kéo hoặc bấm chia thử, rồi chọn số điền vào ô Part còn lại (`2`).
  - **5.3B — Tự do tách số (`bond_open_split` — L34 tr.64, L35 tr.66):** Cho `Whole = 4, 5, 6, 7, 8` và `Whole` quả táo / que tính ở vòng tròn trên. Bé bấm nút **`⬅️ Sang trái`** / **`Sang phải ➡️`** (hoặc chạm phân chia vào 2 ô Part) đến khi chia hết tất cả vật ở Whole sang 2 ô Part → game tự đếm số ở 2 ô Part và xác nhận phép cộng đúng (ví dụ `3 + 1 = 4` hoặc `2 + 2 = 4`)!
  - **5.3C — Hạt táo bổ đôi tạo thành 4 (`apple_seeds_4` — L35 tr.66):** Hình quả táo đỏ cắt đôi cực xinh; bé chạm đặt tổng cộng đúng `4` hạt đen vào nửa trái & nửa phải (mỗi bên ít nhất 1 hạt, hoặc cho phép `0+4`) rồi viết/chọn phương trình `[a] + [b] = 4`.

##### 5.4. `place_value_teens` — Bảng Hàng Chục & Hàng Đơn vị (`Tens | Ones`) (*Lesson 37*)
- **Mục tiêu:** Hiểu rõ chữ số bên trái của các số `11–19` là **số thanh chục (1)**, chữ số bên phải là **số ô lẻ (1–9)**.
- **Cơ chế chơi (mô phỏng trực tiếp Book p. 70 / PDF p. 77):**
  - Hiển thị bảng 2 cột: **`Hàng Chục (Tens)`** (có 1 thanh chục đầy 10 ô) | **`Hàng Đơn vị (Ones)`** (có `1–9` ô).
  - Bên dưới có ô kết quả hình bầu dục chia 2 gạch **`[ _ ] [ _ ]`**.
  - Bước 1: Hỏi *"Có mấy thanh chục đầy?"* → bé chọn **`1`** (điền vào ô trái).
  - Bước 2: Hỏi *"Có mấy ô lẻ ở cột đơn vị?"* → bé chọn **`4`** (điền vào ô phải).
  - Cả 2 chữ số xích lại gần nhau sáng bừng thành **`14`**, giọng đọc: *"Một chục và bốn đơn vị tạo thành số mười bốn!"*
  - **Biến thể nâng cao (L37 tr.70 đáy trang):** Hiện bảng `Tens | Ones` của số `12` ở giữa, bé chọn số **Ít hơn 1 (`11`)** và **Nhiều hơn 1 (`13`)**.

##### 5.5. `measure_length` — So sánh Dài–Ngắn / Cao–Thấp & Đo bằng Chấm tròn (*Lesson 38*)
- **Mục tiêu:** Phân biệt chiều dài (ngang) & chiều cao (dọc), biết đo độ dài bằng cách đếm các đơn vị chuẩn lặp lại nối tiếp nhau.
- **Các biến thể:**
  - **5.5A — So sánh Cao–Thấp / Dài–Ngắn (`length_compare` — L38 tr.72):** Hiện 2–3 vật trong bối cảnh nông trại/cổ tích (2 chú vịt trên mái nhà, 2 chậu cây trước cửa, 2 chiếc bút chì, 2 con sâu). Hỏi: *"Chú vịt nào THẤP HƠN?"* / *"Chậu cây nào CAO HƠN?"* / *"Sợi ruy-băng nào DÀI HƠN?"* → bé chạm chọn trực tiếp.
  - **5.5B — Tạo vật dài hơn / cao hơn (`length_extend` — L38 tr.72):** Bên trái có thanh đỏ dài `k` ô (hoặc tháp tam giác cao `k` bậc). Bên phải bé bấm nút **`➕ Kéo dài thêm`** cho tới khi thanh của bé dài hơn (hoặc cao hơn) mẫu đỏ rồi bấm "✅ Xong!".
  - **5.5C — Đo độ dài bằng thước chấm tròn (`measure_dots` — L38 tr.72):** Vật cần đo (ngôi nhà chuồng bò đỏ, hàng rào gỗ, chiếc xe tải, củ cà rốt) nằm ngay phía trên **hàng chấm tròn lớn** có vạch gióng đầu–cuối rõ ràng (giống hệt trang 72 của sách!). Bé chạm đếm từng chấm tròn nằm trong đoạn vạch gióng (`3–10` chấm) rồi chọn chữ số đáp án!

##### 5.6. Nâng cấp `number_line_hop` & `addition_horizontal` trong Chặng 5
- **Frog Hop (`1–8` — L32 tr.61) & Kangaroo Hop (`12–19` — L36 tr.69):** Trục số gắn phép tính `a + b = ?` (`2+2`, `4+3`, `15+2`, `16+2`, `18+1`). Chú ếch / chú chuột túi Kangaroo đứng sẵn ở `a`, bé bấm nhảy `b` bước trên trục số rồi chọn đáp án tại vạch hạ cánh.
- **Cộng đặt tính dọc sơ khai (`addition_vertical_intro` — L36 tr.68):** Hiển thị phép cộng xếp dọc với gạch ngang ở dưới (`4 / +1 / ___`, `5 / +2 / ___`, `3 / +3 / ___`), kèm nút gợi ý bật que tính minh họa nếu bé cần đếm.

---

### 🏆 MỐC KIỂM TRA CUỐI UNIT 1 (Lessons 39–40 — *Unit 1 Assessment*)

- **Nguồn sách:** `Book p. 74–76` | `PDF p. 81–83`.
- **Cơ chế đặc biệt của sách:** Sách chia bài kiểm tra thành **2 ngày**:
  - **Lesson 39 (Tiêu đề tím — Kiểm tra chính):** Đánh giá đúng 6 kỹ năng bắt buộc cần vững trước khi sang Unit 2.
  - **Lesson 40 (Tiêu đề cam — *Additional Practice*):** Chỉ làm luyện tập bổ sung cho đúng những mục bé làm sai ở Lesson 39!

| Hạng mục kiểm tra Unit 1 | Nguồn trang | Nội dung bài kiểm tra chuẩn trong sách | Cách chuyển thể thành "Cổng Kiểm Tra Lâu Đài Unit 1" trong game |
|---|---|---|---|
| **1. Tập viết số `1–11`** | Book p. 74<br>PDF p. 81 | Chép viết lại lần lượt các số từ `1` đến `11` | Chế độ tập viết nhanh trên `tracing.js` (chế độ chấm xanh hoặc nét đứt) cho 4–5 số đại diện trong `1–11` |
| **2. Phép cộng cơ bản** | Book p. 75<br>PDF p. 82 | Tính `0+2`, `3+2`, `4+1`, `1+3` (và phần bổ sung cộng có hình) | 4 câu `addition_horizontal` không gợi ý sẵn |
| **3. Gạch đếm đến 5 (*Tally Marks*)** | Book p. 75<br>PDF p. 82 | Đếm hình vẽ gạch đếm vào ô xanh; cộng `2+2`, `3+3` ghi đáp án bằng gạch đếm | 3 câu `tally_marks` (tạo gạch đếm & cộng gạch đếm) |
| **4. Viết số `12–20` & Thêm 1 / Bớt 1** | Book p. 76<br>PDF p. 83 | Điền ít hơn 1 và nhiều hơn 1 cho `18, 13, 15, 17, 14` | 3–4 câu `one_more_less` trong dải `12–20` kèm tập viết số kết quả |
| **5. Đếm miệng `1–80`** | Book p. 76<br>PDF p. 83 | Chỉ từng số trên bảng đếm từ `1` đến `80` | Thẻ kiểm tra cùng bố mẹ (bảng số tương tác `1–80` cho bé chạm đọc & bố mẹ bấm "✅ Bé đọc tốt / 🔁 Cần ôn") |
| **6. Thứ tự 7 ngày trong tuần** | Book p. 76<br>PDF p. 83 | Đọc đúng thứ tự 7 thứ trong tuần | 2 câu `days_of_week` xếp thứ tự / điền thứ tiếp theo |

> **Thiết kế thông minh cho Game:** Nếu bé làm sai mục nào trong **Bài Kiểm Tra Unit 1**, hệ thống tự động tạo ra một **"Chuyến Ôn Tập Bổ Sung (Additional Practice)"** chỉ chứa đúng các dạng bài bé vừa làm nhầm — mô phỏng chính xác triết lý Purple/Orange của Lessons 39–40!

---

## 4. Kiến trúc `modeKey` & Lộ trình Triển khai cho các Phiên Lập trình sau

Để tránh phình to giao diện cài đặt, toàn bộ **Unit 1 (Chặng 1 → 5)** được gom gọn vào **22 `modeKey` rõ ràng** (8 mode hiện có + 14 mode mới, kèm 1 nhóm mini-game thưởng tùy chọn `bonus_puzzles` cho `color_by_number` và `number_maze`):

| Nhóm / Chặng | `modeKey` | Trạng thái | Các `subMode` chính |
|---|---|---|---|
| **Chặng 1** (L1–L6) | `classic` | ✅ Có sẵn | Đếm cơ bản (mở rộng thêm số `0` ở Chặng 3 & `11–20` ở Chặng 4) |
| **Chặng 1** (L1–L6) | `ten_frame_count` | ✅ Có sẵn | Đếm khung 10 ô (thêm mẹo "hàng trên = 5" ở Chặng 3) |
| **Chặng 1** (L1–L6) | `ten_frame_make` | ✅ Có sẵn | Thêm vật cho đủ số trên khung 10 ô |
| **Chặng 1** (L1–L6) | `make_quantity` | ✅ Có sẵn | `flower_pot`, `color_leaves`, `select_subset` *(+ tùy chọn `house_furniture`, `box_ten_plus`)* |
| **Chặng 1** (L1–L6) | `scene_count` | ✅ Có sẵn | Nhà Rosie, Đồi cừu, Cá vằn, Bọ rùa *(+ thêm tranh Nông trại L9, Safari L17, Vườn táo L35)* |
| **Chặng 1** (L1–L6) | `compare_more_less` | ✅ Có sẵn | Dây cờ, Khay bánh dâu |
| **Chặng 1** (L1–L6) | `order_sequence` | ✅ Có sẵn | `story_events`, `hill_cars` *(+ thêm `missing_number` ở Chặng 2 & 4)* |
| **Chặng 1** (L1–L6) | `position_spatial` | ✅ Có sẵn | `garden_4dir`, `garden_between`, `bridge_map` |
| **Chặng 2** (L7–L14) | `matching_pairs` | 🆕 Mới | `matching_socks`, `matching_outfit`, `matching_trio` |
| **Chặng 2** (L7–L14) | `ordinal_numbers` | 🆕 Mới | `ordinal_identify`, `ordinal_pick` (`1st–5th`) |
| **Chặng 2** (L7–L14) | `ten_sticks` | 🆕 Mới | `ten_stick_read`, `ten_stick_build`, `ten_stick_make_target` (đủ 5/10), `teens_ten_sticks` (`10+?=13..19`) |
| **Chặng 2** (L7–L14) | `count_on_group` | 🆕 Mới | Đếm nối tiếp từ nhóm khoanh sẵn (`6` → `8–9`, `10` → `11–19`) |
| **Chặng 3** (L15–L24) | `addition_basic` | 🆕 Mới | `signs_intro` (`+`,`=`), `add_visual`, `add_build_equation`, `add_plus_zero`, `add_vertical_intro` |
| **Chặng 3** (L15–L24) | `tally_marks` | 🆕 Mới | `tally_read`, `tally_make` (tự bó nét thứ 5), `tally_add` |
| **Chặng 3** (L15–L24) | `multi_rep_number` | 🆕 Mới | Kết nối 4 biểu diễn (Xúc xắc ↔ Số ↔ Gạch đếm ↔ Khung 10 / Thanh chục) + `zero_find_empty` |
| **Chặng 4** (L25–L30) | `number_line_hop` | 🆕 Mới | Nhảy `+2` (L28), *Frog Hop Addition* `1–8` (L32), *Kangaroo Hop* `12–19` (L36) |
| **Chặng 4** (L25–L30) | `days_of_week` | 🆕 Mới | Điền thứ tiếp theo & thứ tự 7 ngày trong tuần |
| **Chặng 4–5** (L29–L35) | `number_bonds` | 🆕 Mới | `five_frame_make` / `fingers_make_5` / `acorns_make_5` (L29), `apple_seeds_4` (L35), `bond_missing_part`, `bond_open_split` (L34) |
| **Chặng 4–5** (L30, L33, L37) | `one_more_less` | 🆕 Mới | `snowflake_neighbors`, `snow_village_story`, `tally_neighbors`, `dots_neighbors` (`0–19`) |
| **Chặng 5** (L31–L38) | `shapes_spatial` | 🆕 Mới | `shape_identify`, `shape_search_origami`, `shape_count_sides`, `spatial_dot_grid` (lưới 3×3) |
| **Chặng 5** (L37) | `place_value_teens` | 🆕 Mới | Bảng `Tens | Ones` ghép số `11–19` & liền trước/sau từ bảng `Tens | Ones` |
| **Chặng 5** (L38) | `measure_length` | 🆕 Mới | `length_compare` (cao/thấp, dài/ngắn), `length_extend`, `measure_dots` (đo bằng chấm tròn) |
| **Thưởng tùy chọn** | `bonus_puzzles` | 🆕 Mới | `color_by_number` (L12 sa mạc), `number_maze` (`1–11` L13 & `12–19` L26, L34) |

---

### 🛠️ Thứ tự Sprint đề xuất khi bắt đầu lập trình ở cửa sổ sau

1. **Sprint 0 — Nền tảng:** Mở rộng dải số `0–20` trong `js/data.js`, bổ sung nét tập viết số `0` và `11–20` trong `js/tracing.js`, thêm bộ chọn **Chặng 1 → Chặng 5** trong `index.html` & `js/game.js`.
2. **Sprint 1 — Hoàn tất Chặng 2 (L7–L14):** Xây `matching_pairs`, `ordinal_numbers`, `ten_sticks`, `count_on_group`, nhánh `missing_number` và `addition_basic` (dấu `+`, `=` & cộng chuồn chuồn).
3. **Sprint 2 — Hoàn tất Chặng 3 (L15–L24):** Xây khái niệm số `0`, `tally_marks`, `multi_rep_number`, mở rộng `addition_basic` (cộng ngang + cộng với `0`).
4. **Sprint 3 — Hoàn tất Chặng 4 (L25–L30):** Xây `teens_ten_sticks`, `days_of_week`, `number_line_hop`, `make_five` (trong `number_bonds`) và `one_more_less`.
5. **Sprint 4 — Hoàn tất Chặng 5 & Kiểm tra Unit 1 (L31–L40):** Xây `shapes_spatial`, `number_bonds` (Whole–Part–Part & Making 4), `place_value_teens`, `measure_length`, *Frog/Kangaroo Hop* & chế độ **Cổng Kiểm Tra Unit 1 (Lessons 39–40)** + tích hợp chọn lọc sang `js/duel.js`.
