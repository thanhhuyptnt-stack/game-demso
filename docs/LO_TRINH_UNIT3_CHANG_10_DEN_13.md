# 📚 TÀI LIỆU ĐẶC TẢ LỘ TRÌNH UNIT 3 (CHẶNG 10 → CHẶNG 13 & ĐÁNH GIÁ CUỐI KHÓA)
**Nguồn tham chiếu:** `Math-K-Course-Book_1.7.pdf` (*Simply Good and Beautiful Math K Course Book v1.7* — Jenny Phillips)  
**Phạm vi tài liệu:** Unit 3 — **Lessons 81 đến 120** (Trang in sách `tr. 161–253` | Trang PDF `p. 168–260`)  
**Các tài liệu cùng bộ:**  
- Unit 1 (Chặng 1 → 5): `docs/LO_TRINH_UNIT1_CHANG_1_DEN_5.md`  
- Unit 2 (Chặng 6 → 9): `docs/LO_TRINH_UNIT2_CHANG_6_DEN_9.md`  
**Mục đích:** Đặc tả chi tiết toàn bộ các chặng còn lại của cuốn sách (Chặng 10 → 13 + Bài Đánh giá cuối khóa Math K) để làm tài liệu thiết kế hoàn chỉnh cho các phiên lập trình về sau.

> **Quy ước tra cứu số trang trong Unit 3:**  
> Xuyên suốt toàn bộ Unit 3 vẫn giữ đúng công thức: **`Trang PDF = Trang in sách + 7`**.  
> Ví dụ: Unit 3 Overview nằm ở `Book p. 161 / PDF p. 168`; Lesson 120 kết thúc ở `Book p. 253 / PDF p. 260` (trang 261 là bìa sau `SKU 551`).

---

## 1. Tổng quan Unit 3 & Bản đồ 4 Chặng cuối (Chặng 10 → Chặng 13)

Unit 3 là học phần bứt phá và hoàn thiện toàn bộ tư duy toán tiền tiểu học: trẻ làm chủ **đếm nhảy cách `2` và `5`**, **số Chẵn / Lẻ**, **cộng gấp đôi & tạo thành 10**, bước sang **Phép trừ & Toán trừ có lời văn**, làm quen **phân số sơ khai (Chia đôi `1/2`)**, **hình 3D & tính Đối xứng**, **đo lường thực tế** (nặng–nhẹ, `cm`/`inch`, thể tích chất lỏng), **AM/PM**, **4 mùa** và **tiền xu**.

| Chặng | Phạm vi bài học | Trang sách / PDF | Trọng tâm kiến thức | Phạm vi số & phép tính | Trạng thái hiện tại |
|---|---|---|---|---|---|
| **Chặng 10** | Lessons 81–91 | Book p. 162–183<br>PDF p. 169–190 | **Đếm cách 2**, So sánh số (P2), Lịch *Ngày mai* (P2), **Nặng–Nhẹ**, **Số Chẵn & Lẻ**, Số `60–80`, **Cộng gấp đôi** (`1+1`→`4+4`), Tiền xu *Penny & Nickel*, **Đếm ngược `20 → 1`** | Đếm `1–100`, đếm ngược `20→1`, cộng gấp đôi `≤ 8` | ❌ **Chưa làm** |
| **Chặng 11** | Lessons 92–102 | Book p. 184–205<br>PDF p. 191–212 | **Đếm cách 5**, **Phép trừ (P1–P2)**, Đồng *Dime `10¢`*, Tách–Gộp `8, 9` (P3), Số thứ tự (P4), **Chia đôi vật & nhóm (`1/2`)**, **Đo `cm` & `inch`**, Cộng tiền xu | Trừ phạm vi `0–6`, đếm cách `5` đến `50/100` | ❌ **Chưa làm** |
| **Chặng 12** | Lessons 103–111 | Book p. 206–227<br>PDF p. 213–234 | **Tạo thành 10 (P1–P2)**, Trò chơi Trừ (Chẵn–Lẻ), **Thể tích chất lỏng**, **Hình 2D & 3D + Hình cầu (*Spheres*)**, **12 Tháng & 4 Mùa**, Đếm `80–100`, Cộng trục số đến `23` | Tạo `10`, cộng đến `15–23`, trừ đến `10` | ❌ **Chưa làm** |
| **Chặng 13** | Lessons 112–118 | Book p. 228–247<br>PDF p. 235–254 | **Toán trừ có lời văn**, Quy luật lặp (P3: màu + hình), **Tính đối xứng (*Symmetry*)**, **Đồng hồ AM / PM**, **Thanh toán bằng xu**, Lịch cột thứ (P3), Thêm 1 / Bớt 1 tổng kết (P4) | Tổng hợp toàn khóa `0–100` | ❌ **Chưa làm** |
| **Đánh giá cuối khóa** | Lessons 119–120 | Book p. 248–253<br>PDF p. 255–260 | Kiểm tra tổng hợp toàn khóa Math K (1 Oral + 8 phần viết) & Báo cáo sẵn sàng lên lớp 1 (*Math 1*) | Toàn khóa Math K | ❌ **Chưa làm** |

---

## 2. Lưu ý Bản địa hóa Việt Nam & Hạ tầng dùng chung cho Unit 3

### A. Hai chủ đề cần thiết kế chế độ bản địa hóa linh hoạt
1. **Tiền xu (*Penny `1¢`, Nickel `5¢`, Dime `10¢`* — Lessons 89, 95, 102, 116):**
   - Trong sách gốc, giá trị toán học thực sự của 3 đồng xu là dạy trẻ **đếm cách 1, đếm cách 5, đếm cách 10 và quy đổi `5×1 = 5`, `10×1 = 2×5 = 10`**.
   - **Đề xuất thiết kế:** Cho phép chuyển đổi 2 bộ giao diện đồng xu trong phần Cài đặt:
     - **Mặc định Việt hóa (Khuyên dùng cho bé VN):** **"Đồng Xu Vương Quốc"** gồm **Xu Đồng (`1 xu`)**, **Xu Bạc (`5 xu`)**, **Xu Vàng (`10 xu`)** — giữ nguyên 100% logic toán học và quy đổi của sách, dễ hiểu, không vướng tên tổng thống Mỹ.
     - **Chế độ Song ngữ chuẩn sách Mỹ:** Hiển thị đúng hình & tên *Penny (`1¢`)*, *Nickel (`5¢`)*, *Dime (`10¢`)* cho gia đình học trực tiếp kèm sách *The Good and the Beautiful*.
2. **Đơn vị đo `cm` & `inch` (Lessons 99, 100, 105, 114):**
   - Vì kích thước vật lý của màn hình điện thoại/iPad/máy tính khác nhau theo mật độ điểm ảnh (DPI), trong game **không đo bằng thước thật đặt lên màn hình**, mà hiển thị **thước chia vạch chuẩn tỉ lệ** ngay cạnh vật minh họa (`1 vạch = 1 cm` hoặc `1 inch` dài gấp ~2.5 lần `1 cm`) để bé tập đếm số khoảng vạch, so sánh ngắn–dài và phân biệt ký hiệu `cm` vs `in`.

### B. Các component UI/tương tác mới cần chuẩn bị cho Unit 3 (`js/components_u3.js` đề xuất)
1. **Cơ chế Gạch bỏ trừ (*Cross-out Subtraction*):** Chạm vào từng hình (chim trong tổ, bóng bay, bánh quy) để gạch chéo / làm nổ *"Bùm!"* / bay đi, tự đếm số vật đã bớt và nổi bật phần còn lại.
2. **Cân bàn có kim chỉ & Cân đòn bập bênh SVG:** Khi đặt vật nặng lên, đĩa cân nghiêng xuống hoặc kim cân quay mạnh sang phải tạo trực giác vật lý ngay lập tức.
3. **Ngôi nhà 10 cửa sổ bật/tắt đèn (Making 10):** 10 ô cửa sổ chạm để đổi trạng thái 🟨 Đèn bật ↔ ⬛ Đèn tắt.
4. **Bảng đối xứng gập đôi cánh giấy (*Symmetry Fold Animation*):** Cho phép bấm nút "🪞 Gập kiểm tra" để lật gập nửa trái sang phải giúp bé tự nhìn thấy 2 nửa có trùng khít hay lệch nhau!
5. **Báo cáo Đánh giá sẵn sàng lên Math 1 (Lessons 119–120):** Chấm điểm riêng 4 trụ cột bắt buộc sách nêu ở trang 248 (Đếm `1–100`, Cộng 1 chữ số, Đếm cách 2 đến `10`, Nhận biết màu sắc) + tự sinh vòng ôn *Additional Practice* cho các kỹ năng còn yếu.

---

## 3. Đặc tả chi tiết từng Chặng (Chặng 10 → Chặng 13)

---

### ⚖️ CHẶNG 10: Đếm Cách 2, So Sánh Số, Nặng–Nhẹ, Số Chẵn–Lẻ, Cộng Gấp Đôi, Tiền Xu & Đếm Ngược `20→1` (Lessons 81–91)

- **Nguồn sách:** `Book p. 162–183` | `PDF p. 169–190` (kèm Unit 3 Overview tại `Book p. 161 / PDF p. 168`).
- **Mục tiêu sư phạm:**
  - Thành thạo **Đếm nhảy cách 2 (`2 → 20`)** — đồng thời kết nối trực tiếp sang khái niệm **Số Chẵn (`0, 2, 4, 6, 8`)** và **Số Lẻ (`1, 3, 5, 7, 9`)**.
  - Nâng cấp so sánh số từ hình ảnh sang **so sánh trực tiếp hai con số thuần túy** (`4 vs 7`, `62 vs 73`) và tìm số nằm giữa.
  - Hiểu bản chất trọng lượng (**Nặng hơn / Nhẹ hơn**) độc lập với kích thước (bóng rổ nặng hơn bóng bay dù to bằng nhau!).
  - Ghi nhớ nhanh 4 phép **Cộng gấp đôi (*Doubles*: `1+1=2`, `2+2=4`, `3+3=6`, `4+4=8`)**.
  - Mở rộng Lịch sang **Ngày mai (*Tomorrow*)**, mở rộng số lên **`60–80`**, làm quen đồng **`1¢` & `5¢`**, và **Đếm ngược từ `20` về `1`**.
- **Review Box Chặng 10:** Đếm cách 2 (`2–20`), đếm cách 10 (`10–100`), đếm ngược `10→1`, viết `18–20`, trái–phải, đọc đồng hồ, thuộc tên & giá trị xu.

#### A. Bảng tra cứu toàn bộ bài học gốc Chặng 10

| Lesson | Trang sách / PDF | Tên bài & Toàn bộ hoạt động gốc trong sách | Mức độ đưa vào game |
|---|---|---|---|
| **Lesson 81** | Book p. 162–163<br>PDF p. 169–170 | *Counting by 2s — Cánh đồng hoa của Shanice:*<br>1. Nhảy cách 2 trên trục số `1–20` (`2, 4, 6, …, 20`) chậm rồi nhanh<br>2. Đếm bó hoa theo nhóm 2, điền số thiếu để đủ `10` bông làm vòng hoa<br>3. **Mê cung đếm cách 2 (*2s Maze*):** Đi theo `2 → 20` rồi quay lại `2` (đi xuyên qua rặng cây)<br>4. Nối số `22, 23, 24, 29, 30` với bộ thanh chục tương ứng + *Spatial Activities* xếp que & xúc xắc (Book p. 163) | • #1–#3: **Dạng mới cốt lõi (`skip_counting_2s`)**<br>• #4: `place_value_chalkboard` (nối số với thanh chục) |
| **Lesson 82** | Book p. 164–165<br>PDF p. 171–172 | *Comparing Numbers:*<br>1. So sánh 2 bó que tính (*more / fewer*)<br>2. **Bảng 2 hàng *More Than / Fewer Than*:** Hàng trên tô sẵn `2` ô (hoặc `4` ô) vàng → tô hàng dưới **nhiều hơn** (hoặc **ít hơn**) hàng trên<br>3. Khoanh tên lửa có **nhiều cửa sổ hơn** / **ít cửa sổ hơn**<br>4. **So sánh cặp số thuần túy:** Khoanh số lớn hơn (`4 vs 7`, `3 vs 1`, `10 vs 4`)<br>5. ***Domino Addition*** (6 bài cộng dọc) + **Nối chấm *Dot-to-Dot* đếm cách 2 (`2 → 20`, 2 hình)** (Book p. 165) | • #1–#4: **Nâng cấp lớn `compare_more_less`** (tạo hàng nhiều/ít hơn & so sánh 2 số thuần)<br>• #5: `vertical_addition_domino` & **Mini-game mới `dot_to_dot`** |
| **Lesson 83** | Book p. 166–167<br>PDF p. 173–174 | *The Calendar: Part 2 — Khu vườn của Erik:*<br>1. Ôn 12 tháng trên lịch cả năm (Tháng 7 bắt đầu thu hoạch, Tháng 9 thu hoạch nốt)<br>2. **Lịch Tháng 9 (Book p. 166):** Giới thiệu **Ngày mai (*Tomorrow*)** đi kèm *Today* & *Yesterday* (khoanh ngày `9` → hôm qua `8`, ngày mai `10`; tương tự ngày `3 → 2 / 4`)<br>3. ***Calendar Game*:** Tung xúc xắc `1–6` di chuyển trên lịch, trả lời Hôm nay / Hôm qua / Ngày mai để ăn đủ 10 que tính | • Nâng cấp **`calendar_basic`** thêm khái niệm **Ngày mai (*Tomorrow*)** |
| **Lesson 84** | Book p. 168–169<br>PDF p. 175–176 | *Heavier or Lighter:*<br>1. **Cân bàn có kim chỉ (6 cặp):** Chọn vật **nặng hơn** (bắp ngô vs chồng sách, bóng rổ vs lông vũ, bọ rùa vs dưa hấu) và chọn vật **nhẹ hơn** cho cặp gần cùng kích cỡ (bóng rổ vs bóng bay, ngô vs lông vũ, gối vs sách)<br>2. **Cặp vật không cân:** Gạch vật nặng hơn (bánh nguyên vs bánh cắt, chùm nho nhỏ vs lớn, cốc đầy vs nửa cốc)<br>3. **6 cốc nước:** Đếm có bao nhiêu cốc **nặng hơn cốc đầu tiên**<br>4. ***Food Cart Counting* (Book p. 169 / PDF p. 176):** Đếm 2 món trên xe đồ ăn rồi cộng tổng + đếm que kem bán được | • #1–#3: **Dạng mới cốt lõi (`heavier_lighter`)**<br>• #4: `addition_basic` (cộng xe đồ ăn) |
| **Lesson 85** | Book p. 170–171<br>PDF p. 177–178 | *Even and Odd:*<br>1. Quy tắc **Số Chẵn** tận cùng `0, 2, 4, 6, 8` (ếch nhảy `2 → 4 → 6...`); chạm chọn số chẵn trong dãy có số 2 chữ số (`8, 3, 2, 12, 0, 10, 5, 6`)<br>2. Quy tắc **Số Lẻ** tận cùng `1, 3, 5, 7, 9` (ếch nhảy `1 → 3 → 5...`); chạm chọn số lẻ (`1, 2, 13, 24, 33, 0, 6, 19`)<br>3. Viết số chẵn / số lẻ lên các con tem; đoán phép cộng gấp đôi (`1+1..4+4`) gồm số chẵn hay lẻ<br>4. **Hòm thư Chẵn / Lẻ (Book p. 171 / PDF p. 178):** Gửi phong bì vào các hòm thư mang số chẵn (`2, 4, 6, 8, 10`) rồi đổi sang số lẻ (`3, 5`...) | • Toàn bộ #1–#4: **Dạng mới cốt lõi (`even_and_odd`)** |
| **Lesson 86** | Book p. 172–173<br>PDF p. 179–180 | *Even and Odd Games:*<br>1. *Cactus Coloring* (tung ra số chẵn → tô hoa xương rồng) & *Lizard/Elf Owl Coloring* (tung ra số lẻ → tô thằn lằn/cú)<br>2. ***Cactus Road*:** Lái xe giải 6 phép cộng (`3+2`, `4+1`, `2+2`, `5+1`, `1+2`, `1+0`) rồi phán đáp án **Chẵn hay Lẻ**<br>3. ***Even and Odd Owls* (Book p. 173 / PDF p. 180):** Phân loại các hộp bọ vào bên **Cú Chẵn (*Even*)** hay **Cú Lẻ (*Odd*)** | • #2, #3: Các biến thể chơi nâng cao của **`even_and_odd`** (*Cactus Road* & *Even/Odd Owls*) |
| **Lesson 87** | Book p. 174–175<br>PDF p. 181–182 | *Numbers 60 to 80: Part 1 — Cara (Ireland) & Kim (Trung Quốc):*<br>1. Đếm cừu trắng (9 → lẻ) và hải đăng (lẻ) trong bức tranh vùng quê ven biển<br>2. **Đoàn tàu số `60–80` (Book p. 175 / PDF p. 182):** Đọc số từng toa tàu & gọi tên hình vẽ trên toa được gọi<br>3. **So sánh số lớn (`60 vs 70`, `71 vs 61`, `62 vs 73`)** & **Tìm số ở giữa (`13 [__] 15`)** | • #2: Mở rộng **`large_numbers_id`** (Đoàn tàu `60–80`)<br>• #3: `compare_more_less` (số lớn) & `order_sequence` |
| **Lesson 88** | Book p. 176–177<br>PDF p. 183–184 | *Doubles Addition to 4 + 4:*<br>1. Hiểu "gấp đôi (*double*)" là cộng 1 số với chính nó (`1+1`, `2+2`, `3+3`, `4+4`)<br>2. ***Doubles Addition Dominoes*** (dạng dọc & ngang)<br>3. **Đường phố Gấp đôi (Book p. 177 / PDF p. 184):** Lái lần lượt 3 xe qua 7 chốt phép cộng gấp đôi từ Start → End + tập tô `16–19` | • Toàn bộ #1–#3: **Dạng mới cốt lõi (`doubles_addition`)** |
| **Lesson 89** | Book p. 178–179<br>PDF p. 185–186 | *The Penny and the Nickel:*<br>1. Nhận diện **Penny (`1¢` — màu nâu đồng)** và **Nickel (`5¢` — màu bạc cỡ vừa)**<br>2. **Quy đổi `5 Penny = 1 Nickel`**<br>3. **Mua các loại quả mọng:** Đặt xu trả đúng giá ghi trên nhãn (`3¢` dâu tây, `4¢` việt quất, `2¢` mâm xôi, `5¢` dâu đen)<br>4. Ôn đồng hồ: nối đồng hồ kim ↔ đồng hồ số & tung xúc xắc `1–6` vẽ kim giờ (Book p. 179) | • #1–#3: **Dạng mới cốt lõi (`coins_money` — Phần 1: `1¢` & `5¢`)**<br>• #4: `clock_time` |
| **Lesson 90** | Book p. 180–181<br>PDF p. 187–188 | *Counting Backward: 20 to 1 — Joe thả diều:*<br>1. Đếm ngược `20 → 1` theo dây diều trên trục số<br>2. **Diều số liền trước:** Viết số đứng ngay trước `17, 14, 19, 11, 15, 12`<br>3. **Bảng chuỗi đếm ngược khuyết (`20 → 1`)**<br>4. ***Kite Addition*** (`3+4`, `1+2`, `2+4`, `0+13`, `4+4`), **Tô chấm màu giống mẫu trái–phải**, & cộng gạch đếm (Book p. 181) | • #1–#3: Nâng cấp **`counting_backward`** lên dải **`20 → 1`** (chủ đề Thả diều)<br>• #4: Ôn `addition_basic` & `tally_marks` |
| **Lesson 91** | Book p. 182–183<br>PDF p. 189–190 | *Numbers 60 to 80: Part 2 — Bến phà chở xe:*<br>1. Trục số `60–80`: tìm đúng 10 số được gọi<br>2. **Bến phà (Book p. 183 / PDF p. 190):** Lái 3 xe (xanh dương, vàng, xanh lá) theo 3 làn số `61–80` lên phà; đếm nối tiếp từ `59` xe đã có trên phà tới xe thứ `80` (gạch bỏ xe thừa không lên được)<br>3. **Ghép đôi 2 đàn cá cùng số lượng** (chẵn/lẻ) rồi viết phép **Cộng gấp đôi** (`1+1`, `2+2`, `3+3`, `4+4`) | • #1, #2: `large_numbers_id` (Bến phà `60–80`)<br>• #3: Kết hợp `even_and_odd` & `doubles_addition` |

#### B. Đặc tả chi tiết các dạng bài tập cần xây dựng cho Chặng 10

##### 10.1. `skip_counting_2s` — Đếm nhảy cách 2 (`2 → 20`) (*Lessons 81, 82*)
- **Các biến thể:**
  - **10.1A — Đếm đôi hoa / Nhảy cóc trên trục số (`count2s_fill` — L81 tr.162):** Hiện trục số `1–20` (với số chẵn tô đậm) hoặc các chùm 2 bông hoa dại; điền số thiếu `2, 4, [?], 8, [?], 12…`.
  - **10.1B — Mê cung đếm cách 2 (`count2s_maze` — L81 tr.162):** Lưới đường rừng có nhiều số nhiễu lẻ (`1, 3, 5, 7, 9`). Bé chạm lần lượt các ô `2 → 4 → 6 → … → 20` để đưa bạn nhỏ băng qua rừng cắm trại.
  - **10.1C — Nối chấm *Dot-to-Dot* theo bước 2 (`dot_to_dot` — L82 tr.165):** Các chấm số `2, 4, 6, …, 20` tạo hình ẩn (ngôi sao, chú cá, vương miện…). Bé chạm lần lượt đúng thứ tự cách 2 → nét vẽ nối liền và hiện ra hình vẽ rực rỡ! *(Tái dùng luôn cho nối chấm cách `5` ở L94 & cách `10` ở L100).*

##### 10.2. Nâng cấp `compare_more_less` sang So sánh Số & Tạo hàng Nhiều/Ít hơn (*Lessons 82, 87*)
- **Các biến thể mới:**
  - **10.2A — Tự tô hàng Nhiều hơn / Ít hơn (`compare_make_row` — L82 tr.164 / PDF p. 171):** Lưới 2 hàng × 6 ô. Hàng trên đã tô sẵn `k` ô vàng (`2–5`). Nếu đề là **"NHIỀU HƠN (*More Than*)"**, bé chạm tô số ô ở hàng dưới lớn hơn `k` (`k+1..6`); nếu là **"ÍT HƠN (*Fewer Than*)"**, bé tô nhỏ hơn `k` (`1..k-1`) rồi bấm "✅ Xong!".
  - **10.2B — So sánh 2 con số thuần (`compare_two_nums` — L82 tr.164, L87 tr.174):** Hiện 2 thẻ số to rõ (mức dễ: `4` vs `7`, `10` vs `4`; mức nâng cao: `60` vs `70`, `71` vs `61`, `62` vs `73`). Bé chạm chọn số **LỚN HƠN** hoặc **BÉ HƠN** theo câu hỏi (có nút gợi ý mở thanh chục so sánh nếu cần).

##### 10.3. `heavier_lighter` — So sánh Nặng hơn & Nhẹ hơn (*Lessons 84, 92, 107*)
- **Các biến thể:**
  - **10.3A — Đọc cân bàn & So sánh trực giác (`weight_scale_pair` — L84 tr.168 / PDF p. 175):** Hiện 2 chiếc cân bàn có kim đo lệch rõ rệt (vật nặng hơn kim quay sâu hơn), bao gồm cả các cặp **kích cỡ giống nhau nhưng trọng lượng khác nhau** (bóng rổ vs bóng bay, gối bông vs chồng sách, quả bóng bowling vs quả bóng nhựa). Hỏi: *"Vật nào NẶNG HƠN?"* hoặc *"Vật nào NHẸ HƠN?"*.
  - **10.3B — Cân đòn bập bênh (*Balance Scale* — L92 tr.185):** Thanh cân 2 đĩa nghiêng hẳn 1 bên xuống thấp; bé kéo/chạm đặt vật nặng hơn vào đĩa thấp hơn và vật nhẹ hơn vào đĩa cao hơn!
  - **10.3C — Đếm số cốc nặng hơn cốc mẫu (`weight_water_cups` — L84 tr.168):** Hàng 6 chiếc cốc trong suốt chứa mực nước cao thấp khác nhau. Cốc đầu tiên làm mốc → bé chạm đánh dấu và đếm có mấy cốc chứa nhiều nước hơn (nặng hơn) cốc đầu tiên.

##### 10.4. `even_and_odd` — Số Chẵn & Số Lẻ (*Lessons 85, 86, 87, 91, 97*)
- **Mục tiêu:** Thuộc nằm lòng 2 quy tắc vàng của sách: **Chẵn tận cùng `0, 2, 4, 6, 8`** (chia đôi vừa khít từng cặp), **Lẻ tận cùng `1, 3, 5, 7, 9`** (còn thừa 1).
- **Các biến thể:**
  - **10.4A — Phân loại Hòm thư / Con tem Chẵn – Lẻ (`even_odd_sort` — L85 tr.170–171):** Hiện dải 5–6 hòm thư mang số (`0, 2, 3, 5, 8, 10, 12, 13, 19, 24, 33`), tô sáng chữ số hàng đơn vị ở chế độ gợi ý. Bé chạm gửi thư vào tất cả hòm thư **SỐ CHẴN** (hoặc **SỐ LẺ**).
  - **10.4B — Cú Chẵn & Cú Lẻ (*Even & Odd Owls* — L86 tr.173):** Hiện hộp có `N` chú bọ (hoặc cây có `N` quả — L97). Bé đếm `N`, rồi xếp hộp bọ vào khay **🦉 Cú Chẵn** hay **🦉 Cú Lẻ** (khi xếp đúng, các chú bọ tự bắt từng đôi 2–2 để bé thấy rõ chẵn thì vừa khít, lẻ thì dư 1 chú!).
  - **10.4C — Đường Xương rồng (*Cactus Road* — L86 tr.172):** Giải phép cộng nhanh (`3+2=5`, `2+2=4`, `5+1=6`) rồi bấm chọn kết quả đó là **CHẴN** hay **LẺ**.

##### 10.5. `doubles_addition` — Phép cộng Gấp đôi (`1+1` đến `4+4`) (*Lessons 88, 91*)
- **Mục tiêu:** Phản xạ thuộc lòng không cần đếm que cho 4 cặp gấp đôi chuẩn (`1+1=2`, `2+2=4`, `3+3=6`, `4+4=8`, có thể mở rộng nhẹ `5+5=10` làm câu thưởng).
- **Các biến thể:**
  - **10.5A — Gấp đôi hình & Domino (`doubles_visual` — L88 tr.176, L91 tr.182):** Hiện 1 nhóm `k` vật + nút **`✨ Gấp đôi (×2)`** nhân đôi ngay thành 2 nhóm giống hệt `k + k` (hoặc Domino 2 nửa chấm y hệt nhau) → bé chọn tổng nhanh.
  - **10.5B — Đường đua Thành phố Gấp đôi (`doubles_city_drive` — L88 tr.177):** Xe chạy qua 4–6 chốt giao thông đặt phép cộng dọc/ngang gấp đôi liên tiếp (không có chấm đếm) → trả lời nhanh để xe phóng tới đích!

##### 10.6. `coins_money` — Tiền xu (`1¢`, `5¢`, `10¢`) & Quy đổi (*Lessons 89, 95, 102, 116*)
- *(Giai đoạn Chặng 10 gồm `1` & `5`; sang Chặng 11 thêm `10` và Chặng 13 thêm quầy nước chanh).*
- **Các biến thể:**
  - **10.6A — Nhận diện đồng xu & Giá trị (`coin_identify` — L89, L95):** Nghe/đọc *"Chạm vào đồng xu trị giá 5 xu (Nickel)"* / *"Đồng xu này trị giá bao nhiêu?"* (kèm phân biệt trực quan: Xu `1` màu đồng, Xu `5` bạc lớn, Xu `10` vàng/bạc nhỏ nhưng giá trị lớn nhất!).
  - **10.6B — Đổi xu tương đương (`coin_trade` — L89 tr.178, L95 tr.190):** Đặt `5` xu `1` lên bàn cân quy đổi → bấm nút **"🔄 Đổi lấy 1 xu 5"** (Chặng 11 thêm `10` xu `1` hoặc `2` xu `5` ↔ `1` xu `10`).
  - **10.6C — Đếm tổng giá trị nhóm xu (`coin_skip_count` — L92, L95, L98, L103):** Nhóm đồng loại (chỉ toàn xu `1` đếm cách 1; toàn xu `5` đếm cách 5; toàn xu `10` đếm cách 10) → chạm từng xu nghe đọc *"5… 10… 15… 20!"* rồi chọn đáp án.
  - **10.6D — Trả tiền mua trái cây / đồ uống (`coin_pay_shop` — L89 tr.178, L116 tr.240–241):** Hiện món hàng gắn nhãn giá (`2¢, 3¢, 4¢, 5¢, 6¢, 7¢, 10¢, 13¢, 15¢…`). Bé chạm khay đồng xu (`1`, `5`, `10`) bỏ vào đĩa thanh toán sao cho đủ đúng số xu rồi bấm "✅ Trả tiền!".

---

### ➖ CHẶNG 11: Đếm Cách 5, Phép Trừ Cơ Bản, Đồng `10¢`, Chia Đôi (`1/2`) & Đo `cm` / `inch` (Lessons 92–102)

- **Nguồn sách:** `Book p. 184–205` | `PDF p. 191–212`.
- **Mục tiêu sư phạm:**
  - Làm chủ **Đếm nhảy cách 5 (`5 → 50/100`)** dựa trên quy luật chữ số tận cùng luân phiên `5 – 0 – 5 – 0`.
  - Chính thức học **Phép trừ (*Subtraction*)**: hiểu dấu trừ `−` nghĩa là **lấy bớt đi / gạch bỏ**, thành thạo trừ có hình gạch bớt, trừ bằng ngón tay, trừ với `0` (`a - 0 = a`, `a - a = 0`) và trừ nhẩm trong phạm vi `0–6`.
  - Hoàn tất bộ 3 đồng xu với đồng **Dime (`10¢`)** và cộng giá trị đồng xu.
  - Nắm khái niệm phân số đầu tiên: **Chia đôi 1 vật (*Dividing Items in Half*)** thành 2 phần bằng nhau và **Chia đôi 1 nhóm đồ vật (*Dividing Groups in Half*)** bằng cách chia luân phiên đều cho 2 người.
  - Làm quen đo độ dài theo 2 đơn vị tiêu chuẩn **Xăng-ti-mét (`cm`)** và **Inch (`in`)**.
- **Review Box Chặng 11:** Đếm cách 2 (`2–20`), đếm cách 5 (`5–50`), đếm ngược `20→1`, số chẵn/lẻ, tên & giá trị 3 đồng xu, thứ trong tuần, xếp xe theo thứ tự tăng dần.

#### A. Bảng tra cứu toàn bộ bài học gốc Chặng 11

| Lesson | Trang sách / PDF | Tên bài & Toàn bộ hoạt động gốc trong sách | Mức độ đưa vào game |
|---|---|---|---|
| **Lesson 92** | Book p. 184–185<br>PDF p. 191–192 | *Counting by 5s:*<br>1. Đếm giá trị nhóm đồng Nickel (`5¢`) theo bước `5` (`5, 10, 15, 20, 25, 30`… đến `50`)<br>2. Tô vàng **2 cột tận cùng `5` và `0`** trên Bảng trăm `1–100` & đếm cách 5 từ `5 → 100`<br>3. Khoanh xanh chữ số `5`, khoanh đỏ chữ số `0`; đoán 2 số tiếp theo sau `30` (`35, 40`)<br>4. Đếm cánh hoa (mỗi bông 5 cánh) theo bước 5<br>5. ***Domino Addition*** (8 bài ngang) + **Cân đòn bập bênh (vẽ vật nặng vào đĩa thấp xuống)** (Book p. 185) | • #1–#4: **Dạng mới cốt lõi (`skip_counting_5s`)**<br>• #5: `heavier_lighter` (cân đòn) & `addition_basic` |
| **Lesson 93** | Book p. 186–187<br>PDF p. 193–194 | *Subtraction: Part 1:*<br>1. Hiểu phép trừ là "lấy bớt đi" qua ngón tay & que tính; giới thiệu **dấu trừ (`−`)** (`3-2=1`, `4-2=2`)<br>2. **Tổ chim non bay đi (Book p. 186 / PDF p. 193):** Đếm chim trong tổ, gạch bỏ số chim bay đi → ghi số chim còn lại (`3-1`, `4-2`, `2-1`, `3-2`)<br>3. **Gạch bỏ đồ vật trừ (Book p. 187 / PDF p. 194):** `4-2`, `4-3`, `2-1`, `3-2`, `4-1` + đếm trứng trong tổ rồi ghi **ít hơn 1** | • Toàn bộ #1–#3: **Dạng mới cốt lõi (`subtraction_basic` — Gạch bỏ trực quan)** |
| **Lesson 94** | Book p. 188–189<br>PDF p. 195–196 | *Subtraction: Part 2:*<br>1. Trừ bằng bàn tay `5 ngón`: `5-2`, `5-3`, `5-4`, `5-1`<br>2. Gạch bỏ đồ vật phạm vi `6` (kèm trừ `0`): `6-3`, `4-2`, `6-4`, `5-1`, `6-0`<br>3. **Trừ nhẩm trong trí tưởng tượng** (tưởng tượng 3 đồ vật): `3-1`, `3-0`, `3-3`, `3-2`<br>4. **Nối chấm *Dot-to-Dot* đếm cách 5 (`5 → 80`)** + ***Space Addition*** dọc (6 bài: `6+3`, `5+4`, `8+2`…) (Book p. 189) | • #1–#3: **`subtraction_basic`** (bàn tay 5 ngón, trừ với `0`, trừ không hình)<br>• #4: `dot_to_dot` (bước 5) & `vertical_addition_domino` |
| **Lesson 95** | Book p. 190–191<br>PDF p. 197–198 | *The Dime:*<br>1. Giới thiệu đồng **Dime (`10¢` — nhỏ nhất nhưng giá trị lớn nhất)**; đếm nhóm Dime theo bước `10`<br>2. Quy đổi **`10 Penny = 1 Dime`** & **`2 Nickel = 1 Dime`**<br>3. **Biểu đồ đếm số lượng xu:** Gạch từng đồng xu và tô cột biểu đồ đếm số đồng Penny, Nickel, Dime<br>4. Gạch vật trừ (`5-2`..`5-1`), trừ nhẩm từ `4` (`4-1`, `4-0`, `4-3`, `4-2`), & **Mê cung đồng Dime đếm cách 10** (Book p. 191) | • #1, #2, #4c: Mở rộng **`coins_money`** thêm đồng `10¢` & Mê cung Dime<br>• #3: `bar_graphs`<br>• #4a–b: `subtraction_basic` |
| **Lesson 96** | Book p. 192–193<br>PDF p. 199–200 | *Number Bonds: Part 3 — Báo gê-pa:*<br>1. Đếm `8` cái cây → tách `8` trên sơ đồ *Whole – Part – Part* theo nhiều cách<br>2. **Tìm đủ 5 cách tách khác nhau của số `9`** (`4+5`, `5+4`, `3+6`, `7+2`, `8+1`…) | • Mở rộng **`number_bonds`** lên `Whole = 8, 9` (tìm 5 cách tách) |
| **Lesson 97** | Book p. 194–195<br>PDF p. 201–202 | *Ordinal Numbers: Part 4 — Nhà trên cây của Luke:*<br>1. Danh sách 5 bước dựng nhà trên cây (`1st–5th`) & lái xe qua 6 biển báo hình học (`1st–6th`)<br>2. **Thang gỗ 6 bậc dọc (`1st` ở dưới → `6th` trên cùng):** Chỉ bậc đầu, bậc cuối, và đếm **có bao nhiêu bậc nằm ở giữa** (`4`)<br>3. Hỏi đồ vật bên trái / bên phải nhà trên cây<br>4. **Tô quả trên cây theo Chẵn (đỏ) / Lẻ (tím)** (Book p. 195 / PDF p. 202) | • #1, #2: Mở rộng **`ordinal_numbers`** (bậc thang dọc + đếm số vật ở giữa `1st` và `6th`)<br>• #4: `even_and_odd` |
| **Lesson 98** | Book p. 196–197<br>PDF p. 203–204 | *Dividing Items in Half — Anh em sinh đôi Mario & Marco (Ý):*<br>1. **3 chiếc bánh Calzone:** Chọn chiếc cắt **đúng chính giữa thành 2 nửa bằng nhau**<br>2. Vẽ nét cắt đôi chiếc **bánh Pizza**<br>3. **3 hàng hình (Tròn, Vuông, Tam giác):** Khoanh hình được chia đôi công bằng (loại hình chia lệch) + tự vẽ nét chia đôi 3 hình<br>4. Trừ gạch vật (`5-3`..`2-0`) & đếm nhóm Penny/Nickel/Dime theo `1s/5s/10s` (Book p. 197) | • #1–#3: **Dạng mới cốt lõi (`dividing_in_half` — Chia đôi 1 vật)**<br>• #4: `subtraction_basic` & `coins_money` |
| **Lesson 99** | Book p. 198–199<br>PDF p. 205–206 | *Measuring with Centimeters — Chim ruồi:*<br>1. Làm quen độ dài `1 cm` (≈ đồng xu nhỏ) và `5 cm` (chim ruồi ong nhỏ nhất thế giới)<br>2. **Đọc thước vạch đứng:** So sánh 2 chú chim ruồi `9 cm` (lớn hơn) vs `6 cm` (nhỏ hơn)<br>3. **Đọc thước vạch ngang:** So sánh 2 tổ chim ruồi `7 cm` vs `4 cm` (Book p. 199)<br>4. ***Hummingbird Addition*** + giải 3 phép trừ tìm loài hoa có đáp án lớn nhất mà chim ruồi thích nhất (`4-2`, `5-2`, `6-1`) | • #1–#3: **Dạng mới cốt lõi (`measure_standard` — `cm`)**<br>• #4: `subtraction_basic` & `addition_basic` |
| **Lesson 100** | Book p. 200–201<br>PDF p. 207–208 | *Measuring with Inches — Bướm vua:*<br>1. Làm quen độ dài `1 inch` (≈ đồng Nickel) & `4 inch` (bướm vua Monarch)<br>2. Đọc & so sánh kích thước 3 loài bướm (`3 in`, `1 in`, `2 in`); biết bướm lớn nhất thế giới sải cánh `11 in`<br>3. Viết số lẻ lên bướm; **Nối chấm *Dot-to-Dot* đếm cách 10 (`10 → 100`)** & tìm 4 cách tách số `6` (*Number Bonds*, Book p. 201) | • #1, #2: **`measure_standard` — `inch`**<br>• #3: `dot_to_dot` (bước 10), `even_and_odd`, `number_bonds` |
| **Lesson 101** | Book p. 202–203<br>PDF p. 209–210 | *Dividing Groups in Half — Người tuyết của Ben & Sarah:*<br>1. Chia đều que tính (`2, 4, 6, 8, 10`) bằng cách phát luân phiên mỗi người 1 que<br>2. **10 quả cầu tuyết:** Gắn nhãn luân phiên `B – S – B – S…` → mỗi bạn được `5` quả<br>3. ***Snowman Parts* (Book p. 202 / PDF p. 209):** Chia đôi từng nhóm phụ kiện (2 mũi cà rốt, 4 mắt than, 4 tay cành, 2 khăn, 2 mũ, 6 khối tuyết) cho 2 người tuyết<br>4. ***Snowflake Graphing* (Book p. 203 / PDF p. 210):** Đếm từng loại bông tuyết trên trời rồi tô biểu đồ cột | • #1–#3: Mở rộng **`dividing_in_half`** thêm nhánh **Chia đôi 1 nhóm (`half_group_share`)**<br>• #4: `bar_graphs` |
| **Lesson 102** | Book p. 204–205<br>PDF p. 211–212 | *Addition with Pennies — Trại gà của Andy:*<br>1. Cộng giá trị tiền xu (`1¢ + 2¢ = 3¢`, `4¢ + 1¢ = 5¢`, `3¢ + 2¢ = 5¢`)<br>2. **Lịch Tháng 5 (Book p. 205 / PDF p. 212):** Đặt xu lên Thứ Ba & Thứ Tư các tuần để cộng tổng tiền Andy kiếm được (`2+2=4`); đọc các ngày cùng thứ (mọi Thứ Sáu `4, 11, 18, 25`, mọi Thứ Bảy)<br>3. ***Chicken Addition*** (`3+4`, `2+5`, `1+8`, `4+2`) | • #1, #2: Kết hợp **`coins_money`** (cộng xu) & **`calendar_basic`** (cột cùng thứ)<br>• #3: `addition_basic` |

#### B. Đặc tả chi tiết các dạng bài tập cần xây dựng cho Chặng 11

##### 11.1. `skip_counting_5s` — Đếm nhảy cách 5 (`5 → 50 / 100`) (*Lessons 92, 94, 103*)
- **Các biến thể:**
  - **11.1A — Đếm cánh hoa 5 cánh / Đồng xu `5` (`count5s_groups` — L92 tr.184):** Hiện 3–10 bông hoa 5 cánh (hoặc đồng xu `5`). Bé chạm lần lượt từng bông hoa → mỗi lần chạm nổi lên bóng số `5 → 10 → 15 → 20…` và giọng đọc vang nhịp nhàng, sau đó chọn tổng số cánh hoa.
  - **11.1B — Tô 2 cột `5` và `0` trên Bảng trăm & Điền số thiếu (`count5s_chart` — L92 tr.184):** Tô sáng luân phiên chữ số tận cùng **`5`** (xanh dương) và **`0`** (đỏ), điền 2 số kế tiếp sau một mốc (ví dụ sau `30` là `35, 40`).
  - **11.1C — Nối đường chấm cách 5 (`dot_to_dot` — L94 `5→80`, L103 4 đường thú `5→25..35`):** Nối đúng thứ tự cách `5` để tìm con vật ở cuối đường mòn.

##### 11.2. `subtraction_basic` — Phép trừ trực quan & Trừ nhẩm (`0–10`) (*Lessons 93, 94, 95, 98, 99, 106*)
- **Mục tiêu:** Hiểu sâu phép trừ `a − b = c` qua hành động vật lý "bớt đi", nắm chắc `a − 0 = a` và `a − a = 0`.
- **Các biến thể theo bậc thang sư phạm:**
  - **11.2A — Tổ chim bay đi / Làm nổ bóng bay (*Cross-out Visual* — L93 tr.186–187, L106 *POP! the balloons*):**
    - Hiển thị `a` chú chim trong tổ (hoặc `a` quả bóng bay rực rỡ) phía trên phương trình **`a − b = ?`**.
    - Bước 1: Bé chạm vào **`b` vật** để gạch bỏ / làm bóng nổ *"Bùm!"* / chim bay vút khỏi tổ (chặn nếu bé cố chạm vượt quá `b` vật, nhắc nhẹ *"Mình chỉ trừ bớt đúng `b` cái thôi nhé!"*).
    - Bước 2: Bé đếm số vật còn nguyên lại rồi chọn thẻ số đáp án (`0–6`, mở rộng tới `10`).
  - **11.2B — Trừ bằng Bàn tay 5 ngón (`sub_fingers_5` — L94 tr.188):** Bàn tay dựng sẵn 5 ngón cho `5 − b = ?`. Bé chạm gập `b` ngón tay xuống rồi đếm số ngón còn dựng.
  - **11.2C — Trừ nhẩm không hình ảnh (`sub_mental` — L94 tr.188, L95 tr.191, L99 tr.199):** Hiện phép tính thuần (`3 − 0 = ?`, `4 − 3 = ?`, `6 − 1 = ?`) kèm nút "💡 Bật que tính gợi ý" nếu bé cần hỗ trợ.

##### 11.3. `dividing_in_half` — Chia đôi 1 vật & Chia đôi 1 nhóm (`1/2`) (*Lessons 98, 101*)
- **Các biến thể:**
  - **11.3A — Chọn hình cắt đôi công bằng (`half_item_pick` — L98 tr.196 / PDF p. 203):** Hiện 3 chiếc bánh Calzone / bánh Pizza / hình Tròn, Vuông, Tam giác có kẻ đường cắt nét đứt (1 cái cắt chuẩn giữa chia 2 nửa bằng nhau, 2 cái cắt lệch hoặc chéo lệch). Hỏi: *"Bánh nào được cắt ĐÚNG MỘT NỬA để hai bạn có phần bằng nhau?"*.
  - **11.3B — Tự cắt đôi hình (`half_item_cut` — L98 tr.196):** Hiển thị bánh Pizza / hình tròn / vuông / tam giác với 3 đường cắt mờ (1 đường tâm đúng, 2 đường lệch). Bé chạm chọn đúng đường cắt giữa → dao cắt ngọt làm 2 nửa tách nhẹ ra, phát sáng chữ **"Bằng nhau! `1/2`"**!
  - **11.3C — Chia đều 1 nhóm cho 2 bạn (`half_group_share` — L101 tr.202 / PDF p. 209):**
    - Hiện `2, 4, 6, 8` hoặc `10` quả cầu tuyết (hoặc phụ kiện người tuyết: mắt, tay cành, khăn, mũ) ở giữa và 2 chiếc giỏ **👦 Ben** | **👧 Sarah** ở 2 bên.
    - Bé chạm từng quả cầu tuyết — quả bóng tự bay luân phiên vào giỏ Ben → giỏ Sarah → giỏ Ben → giỏ Sarah (hoặc bé tự chia sao cho 2 giỏ bằng nhau), sau đó trả lời: *"Mỗi bạn nhận được mấy quả cầu tuyết?"*.

##### 11.4. `measure_standard` — Đọc thước chia vạch `cm` & `inch` (*Lessons 99, 100, 105, 114*)
- **Các biến thể:**
  - **11.4A — Đọc chiều cao/dài trên thước `cm` hoặc `in` (`ruler_read` — L99 tr.198–199, L100 tr.200):** Chim ruồi, tổ chim, bướm vua, chú bọ đặt thẳng hàng dọc/ngang với thước chia vạch rõ ràng (từ vạch `0` tới vạch `N`, kèm đơn vị `cm` hoặc `in`). Bé chạm đếm từng đoạn khoảng vạch (`1 → N`) rồi chọn số đo (`5 cm`, `9 cm`, `4 in`…).
  - **11.4B — So sánh 2 vật đã đo (`ruler_compare` — L99–L100):** Hiện 2 chú chim ruồi (`9 cm` vs `6 cm`) hoặc 3 loài bướm (`3 in`, `1 in`, `2 in`) kèm đường đo → hỏi con nào dài/cao nhất, ngắn/nhỏ nhất và dài bao nhiêu `cm`/`in`.

---

### 🧊 CHẶNG 12: Tạo Thành 10, Trò Chơi Trừ, Thể Tích Chất Lỏng, Hình 2D–3D, 12 Tháng & 4 Mùa (Lessons 103–111)

- **Nguồn sách:** `Book p. 206–227` | `PDF p. 213–234`.
- **Mục tiêu sư phạm:**
  - Nắm chắc **Các cặp số cộng lại bằng 10 (*Making 10*)** (`1+9`, `2+8`, `3+7`, `4+6`, `5+5`…) — kỹ năng then chốt nhất giúp tính nhẩm nhanh ở tiểu học.
  - Hiểu khái niệm **Thể tích chất lỏng (*Volume*)**: dung tích chứa được nhiều nhất / ít nhất và xếp hạng 3 vật chứa `1st – 2nd – 3rd`.
  - Phân biệt rõ **Hình phẳng 2D** (*flat*) và **Hình khối nổi 3D** (*not flat*: lập phương, hình nón, hình trụ, **hình cầu — Spheres** lăn đều mọi phía).
  - Nhận diện **12 Tháng trong năm** (thứ tự các tháng, tháng sinh nhật) và **4 Mùa Xuân–Hạ–Thu–Đông** qua đặc trưng thiên nhiên.
  - Đếm thuần thục dải cuối **`80–100`** và luyện cộng nhảy cóc trên trục số vượt ngưỡng `20` (tới `23`).
- **Review Box Chặng 12:** Đếm `0–100`, đếm cách `2` (`2–20`), đếm cách `5` (`5–100`), đếm ngược `20→1`, viết `15–20`, 7 thứ & bài hát 12 tháng, 3 đồng xu, hình 2D/3D.

#### A. Bảng tra cứu toàn bộ bài học gốc Chặng 12

| Lesson | Trang sách / PDF | Tên bài & Toàn bộ hoạt động gốc trong sách | Mức độ đưa vào game |
|---|---|---|---|
| **Lesson 103** | Book p. 206–209<br>PDF p. 213–216 | *Making 10: Part 1:*<br>1. **Cú mèo tạo thành 10 (*Making 10 Owls*):** Xếp 10 chú cú lên cành thành 2 nhóm để tìm **5 cách cộng bằng 10** (`1+9=10`…)<br>2. **3 Ngôi nhà ban đêm 10 cửa sổ (Book p. 206 / PDF p. 213):** Tô một số cửa sổ màu **vàng (bật đèn)**, số còn lại màu **đen (tắt đèn)** → viết `[vàng] + [đen] = 10`<br>3. Đếm nhóm xu Penny/Nickel/Dime (Book p. 208) & **Nối 4 đường chấm cách 5 tìm con vật** (Book p. 209) | • #1, #2: **Dạng mới cốt lõi (`making_10`)**<br>• #3: `coins_money` & `dot_to_dot` (bước 5) |
| **Lesson 104** | Book p. 210–211<br>PDF p. 217–218 | *Subtraction Game — Hồ Trượt Băng (*Skating Pond Game*):*<br>1. **Board Game Trừ + Chẵn/Lẻ (Book p. 211 / PDF p. 218):** Tung xúc xắc đi trên hồ, giải phép trừ (`2-1`..`6-1`). Đáp án **Chẵn → tung tiếp**, đáp án **Lẻ → lùi 1 ô**!<br>2. Ôn `=` và `≠` bằng gạch đếm & 2 đống que tính | • #1: Biến thể trò chơi **Hồ Trượt Băng** (rất hợp đưa vào `subtraction_basic` hoặc chế độ Đối kháng `duel.js`!)<br>• #2: `equal_not_equal` |
| **Lesson 105** | Book p. 212–213<br>PDF p. 219–220 | *Comparing Volumes of Liquid:*<br>1. Thí nghiệm cốc đong `1/2 cup` đổ vào `1 cup` (hiểu *volume* = lượng chất lỏng chứa được)<br>2. **5 đồ vật chứa nước** (thùng sữa, ly nhỏ, bình rót, chai, cốc): khoanh vật chứa **nhiều nhất**, gạch vật chứa **ít nhất**<br>3. **Xếp hạng dung tích `1st / 2nd / 3rd`:** Bộ 1 (bồn tắm, lọ xà phòng, lọ nước hoa nhỏ); Bộ 2 (3 bình tưới cây to–vừa–nhỏ)<br>4. Ôn đọc số đo `cm` & `in` + so sánh 2 bình nước đặt dấu `=` / `≠` (Book p. 213) | • #1–#3 & #4b: **Dạng mới cốt lõi (`comparing_volume`)**<br>• #4a: `measure_standard` |
| **Lesson 106** | Book p. 214–217<br>PDF p. 221–224 | *2D and 3D Shapes:*<br>1. Phân biệt **2D (phẳng)** vs **3D (không phẳng, có mặt bên/độ dày)** — hình vuông vs lập phương, hình tròn vs quả bóng<br>2. ***Match the Shapes* (Book p. 215 / PDF p. 222):** Phân loại 12 thẻ (hình phẳng + đồ vật thật: ốc quế kem, xúc xắc, cọc giao thông, hộp quà, cốc nước, pin) vào 6 cột **2D** (*Circle, Triangle, Square*) & **3D** (*Cylinder, Cone, Cube*)<br>3. ***Balloon Addition*** (dọc: `6+4`, `5+2`, `8+1`, `2+6`) & ***POP! the balloons*** trừ nổ bóng (`4-2`, `5-4`, `6-3`, `3-2` — Book p. 216)<br>4. ***Grasshopper Hop* (Book p. 217 / PDF p. 224):** Cộng trục số vượt `20` (`17+2`, `14+3`, `17+1`, `19+1`, `15+4`, `16+5=21`) | • #1, #2: **Dạng mới cốt lõi (`shapes_2d_3d`)**<br>• #3: `subtraction_basic` & `vertical_addition_domino`<br>• #4: `number_line_hop` (mở rộng trục số tới `23`) |
| **Lesson 107** | Book p. 218–219<br>PDF p. 225–226 | *Spheres:*<br>1. 3 đặc điểm của **Hình cầu (*Sphere*)**: (1) Không phẳng, (2) Tròn đều hoàn hảo, (3) Lăn đều mọi phía. Loại trừ **quả trứng** (bầu dục, lăn bị đảo) & **đĩa bay frisbee** (dẹt)<br>2. ***Sphere Search*:** Khoanh các vật là hình cầu thật (bóng bãi biển, cam, bi ve, quả địa cầu, bong bóng…)<br>3. **Cân 2 quả cầu:** Gạch bỏ quả cầu nặng hơn (nhấn mạnh: *to hơn chưa chắc đã nặng hơn*!) + tìm 4 cách tách số `5` (Book p. 219) | • #1, #2: Nhánh **Hình cầu (`sphere_search`)** trong `shapes_2d_3d`<br>• #3: `heavier_lighter` & `number_bonds` |
| **Lesson 108** | Book p. 220–222<br>PDF p. 227–229 | *Months of the Year:*<br>1. 12 tháng trong năm: chỉ tháng `1st` (Tháng 1), `2nd` (Tháng 2), `3rd` (Tháng 3), tháng sinh nhật<br>2. **Lịch Tháng 3 (thu hoạch si-rô phong):** Khoanh các ngày `4, 10, 18, 21` và nói **Hôm qua / Ngày mai**<br>3. ***2D / 3D Addition–Subtraction* (Book p. 222 / PDF p. 229):** Điền dấu **`+`** giữa 2 nhóm hình **3D**, điền dấu **`−`** giữa 2 nhóm hình **2D** rồi giải! + đặt dấu `=`/`≠` giữa các bình nước | • #1, #2: Mở rộng **`calendar_basic`** (12 tháng & thứ tự tháng)<br>• #3: Biến thể kết hợp cực thông minh trong `shapes_2d_3d` + `comparing_volume` |
| **Lesson 109** | Book p. 223<br>PDF p. 230 | *Practice Counting from 80 to 100:*<br>1. Trò lái xe đếm `80 → 100` (chậm, lùi, cất cánh bay ở `90` hạ cánh ở `100`), đọc xen kẽ từng số với bố mẹ<br>2. ***Domino Addition*** (6 bài dọc) & tập viết `17, 18, 19, 20` | • #1: Mở rộng `large_numbers_id` (Đường bay `80–100`)<br>• #2: `vertical_addition_domino` & `tracing.js` |
| **Lesson 110** | Book p. 224–226<br>PDF p. 231–233 | *Seasons — Hành trình di cư của Nai sừng tấm (*Moose Migration*):*<br>1. Nhận diện **4 Mùa (*Winter, Spring, Summer, Fall*)** qua màu sắc & chi tiết cảnh vật quanh chú nai sừng tấm<br>2. Lái xe dọc cung đường di cư qua đủ 4 mùa (Book p. 225)<br>3. **Tô chim xanh + vàng tạo thành 10** (`_ + _ = 10`)<br>4. ***Moose Migration Hop* (Book p. 226 / PDF p. 233):** Cộng nhảy cóc trục số tới `23` (`14+4`, `13+2`, `15+4`, `16+3`, `12+5`, `21+2=23`) | • #1, #2: **Dạng mới cốt lõi (`seasons_year`)**<br>• #3: `making_10`<br>• #4: `number_line_hop` (đến `23`) |
| **Lesson 111** | Book p. 227<br>PDF p. 234 | *Making 10: Part 2:*<br>1. **Tung xúc xắc `1–6` → Tìm số bù để thành `10`** (5 phương trình khác nhau)<br>2. **Bàn tay `10` ngón:** Giơ `6, 7, 8, 9` ngón → cần giơ thêm mấy ngón để đủ `10`?<br>3. 3 ngôi nhà 10 cửa sổ bật/tắt đèn + viết số `11, 12, 13, 14` | • Toàn bộ #1–#3: **`making_10`** (nhánh xúc xắc tìm số bù & 10 ngón tay) |

#### B. Đặc tả chi tiết các dạng bài tập cần xây dựng cho Chặng 12

##### 12.1. `making_10` — Các cách Tạo thành 10 (*Lessons 103, 110, 111*)
- **Mục tiêu:** Ghi nhớ thành phản xạ mọi cặp bù thành `10` (`1+9`, `2+8`, `3+7`, `4+6`, `5+5`, `6+4`, `7+3`, `8+2`, `9+1`, `0+10`).
- **Các biến thể:**
  - **12.1A — Ngôi nhà ban đêm 10 cửa sổ (`house_windows_10` — L103 tr.206 / PDF p. 213, L111 tr.227):**
    - Hiển thị ngôi nhà cổ tích ban đêm có đúng **10 ô cửa sổ**.
    - Chế độ 1 (Tự do sáng tạo cặp `= 10`): Bé chạm vào các ô cửa sổ để bật đèn 🟨 (số còn lại tắt đèn ⬛), rồi điền đúng 2 số `[cửa vàng] + [cửa tối] = 10`.
    - Chế độ 2 (Tìm số bù): Đã bật sẵn `a` ô cửa sổ vàng → bé đếm nhanh số ô cửa còn tắt và chọn số bù `10 - a`.
  - **12.1B — Bàn tay 10 ngón & Xúc xắc bù 10 (`fingers_dice_make_10` — L111 tr.227):** Tung xúc xắc ra số `a` (hoặc 2 bàn tay giơ `a` ngón trong `1–9`). Hiện `a + [ ? ] = 10` → bé chạm bật nốt các ngón tay đang gập để thấy ngay số bù rồi chọn đáp án!
  - **12.1C — Đàn cú mèo 10 con trên cành (`owls_make_10` — L103 tr.206–207):** 10 chú cú chia sang cành trái và cành phải; yêu cầu bé tạo 3–5 cách chia **khác nhau** đều cho tổng `10`.

##### 12.2. `comparing_volume` — So sánh Thể tích chất lỏng (*Lessons 105, 108*)
- **Các biến thể:**
  - **12.2A — Chọn vật chứa Nhiều nhất / Ít nhất (`volume_most_least` — L105 tr.212 / PDF p. 219):** 4–5 bình/cốc kích cỡ khác nhau (thùng sữa, bình rót, chai nước, ly nhỏ). Bé chạm chọn vật chứa **NHIỀU NƯỚC NHẤT** (hoặc **ÍT NƯỚC NHẤT**).
  - **12.2B — Xếp hạng dung tích `1st → 2nd → 3rd` (`volume_rank_3` — L105 tr.212):** 3 đồ vật quen thuộc (ví dụ: Bồn tắm 🛁, Chai xà phòng 🧴, Lọ nước hoa nhỏ; hoặc 3 bình tưới cây lớn–vừa–nhỏ). Bé chạm lần lượt từ vật chứa nhiều nhất (`Hạng 1`) → vừa (`Hạng 2`) → ít nhất (`Hạng 3`).
  - **12.2C — So sánh 2 bình nước đặt dấu `=` hoặc `≠` (`volume_eq_neq` — L105 tr.213, L108 tr.222):** Hai bình giống hệt nhau có mực nước bằng nhau (`=`) hoặc chênh nhau (`≠`) → bé chọn dấu đúng.

##### 12.3. `shapes_2d_3d` — Hình 2D phẳng vs Hình 3D khối nổi & Hình cầu (*Lessons 106, 107, 108*)
- **Các biến thể:**
  - **12.3A — Phân loại 2D (Phẳng) vs 3D (Khối nổi) (`sort_2d_3d` — L106 tr.214–215 / PDF p. 222):** Hiện thẻ hình học hoặc đồ vật đời thực (hình vuông phẳng, tam giác phẳng, hình tròn phẳng vs xúc xắc lập phương, kem ốc quế hình nón, cọc giao thông, cốc nước hình trụ, viên pin, hộp quà). Bé chạm phân vào 2 hộp: **`📄 Hình 2D (Phẳng)`** hay **`🧊 Hình 3D (Khối nổi)`** (ở cấp nâng cao ghép đúng 6 cột: Tròn/Vuông/Tam giác & Trụ/Nón/Lập phương).
  - **12.3B — Săn Hình cầu (*Sphere Search* — L107 tr.218):** Hiện 6 đồ vật trộn lẫn (bóng bãi biển, quả cam, viên bi ve, quả địa cầu **VS** quả trứng bầu dục, đĩa bay phẳng, đồng xu dẹt). Bé chạm chọn đúng các vật là **Hình cầu** (nếu bấm nhầm quả trứng/đĩa bay, giải thích ngay: *"Quả trứng hơi dài nên lăn sẽ bị đảo, không phải hình cầu tròn đều nhé!"*).
  - **12.3C — Quy tắc dấu `+` (3D) / `−` (2D) (`shapes_2d3d_op` — L108 tr.222):** Hiện 2 nhóm hình học 2 bên, giữa là ô trống dấu phép tính. Nếu là hình **3D nổi** → bé đặt dấu **`+`** rồi cộng; nếu là hình **2D phẳng** → bé đặt dấu **`−`** rồi trừ!

##### 12.4. `seasons_year` — 4 Mùa trong năm & 12 Tháng (*Lessons 108, 110*)
- **Các biến thể:**
  - **12.4A — Nhận diện 4 Mùa qua tranh thiên nhiên (`seasons_identify` — L110 tr.224–225):** Hiển thị 4 bức tranh mùa rõ nét (🌸 **Mùa Xuân**: hoa nở, chồi non; ☀️ **Mùa Hè**: nắng vàng, bơi lội, lá xanh rậm; 🍁 **Mùa Thu**: lá vàng/đỏ rụng; ❄️ **Mùa Đông**: tuyết rơi, cây trụi lá, áo ấm). Hỏi *"Bức tranh này là mùa nào?"* hoặc *"Chạm vào bức tranh MÙA THU!"*.
  - **12.4B — Ghép hoạt động / trang phục đúng Mùa (`seasons_match` — L110 tr.224):** Người tuyết → Mùa Đông, kính bơi/kem → Mùa Hè, lá phong vàng → Mùa Thu, nụ hoa đào/mai → Mùa Xuân.

---

### 🦋 CHẶNG 13: Toán Trừ Có Lời Văn, Đối Xứng, Đồng Hồ AM/PM, Mua Đồ Bằng Xu & Tổng Kết (Lessons 112–118)

- **Nguồn sách:** `Book p. 228–247` | `PDF p. 235–254`.
- **Mục tiêu sư phạm:**
  - Chuyển hóa tình huống truyện thành **Phép trừ có lời văn (*Subtraction Stories*)**: xác định tổng ban đầu, phần bớt đi và phần còn lại.
  - Làm chủ **Quy luật lặp nâng cao** kết hợp đồng thời **Hình + Màu sắc** (L113).
  - Hiểu sâu **Tính đối xứng (*Symmetry*)**: nếu gập đôi theo trục giữa mà 2 nửa khớp nhau hoàn toàn về hình dáng lẫn vị trí họa tiết thì đó là đối xứng.
  - Làm quen khái niệm **AM (sáng/đêm từ 12:00 đêm)** và **PM (chiều/tối từ 12:00 trưa)** — hiểu một ngày kim giờ quay hết mặt đồng hồ **2 vòng**.
  - Áp dụng đồng xu vào **mua bán thực tế** (quầy nước chanh) và đọc thành thạo **Lịch tháng theo cột thứ** (mọi Thứ Sáu, mọi Chủ Nhật).
  - Tổng ôn toàn diện Unit 3 qua bức tranh lễ diễu hành tốt nghiệp (Lesson 118).
- **Review Box Chặng 13:** Đếm cách 2 (`2–20`), đếm cách 5 (`5–50/100`), đếm ngược `20→1`, trả tiền xu kết hợp (`7¢, 13¢, 15¢, 20¢, 30¢`), trái–phải, hình 2D/3D, số lẻ `0–9`, AM/PM.

#### A. Bảng tra cứu toàn bộ bài học gốc Chặng 13

| Lesson | Trang sách / PDF | Tên bài & Toàn bộ hoạt động gốc trong sách | Mức độ đưa vào game |
|---|---|---|---|
| **Lesson 112** | Book p. 228–230<br>PDF p. 235–237 | *Subtraction Stories — Công trường khủng long của Will:*<br>1. 6 câu chuyện trừ (đào xương `4-2`, người làm rời đi `8-2`, ăn bánh quy `4-2`, uống nước `6-4`, gói xương `6-1`, lau dụng cụ `3-1`) → lập phương trình & giải<br>2. Đếm gai trên lưng 3 chú khủng long (`7–13`), so sánh cặp xúc xắc chọn mặt lớn hơn, tập tô `15–20` (Book p. 230) | • #1: **Dạng mới cốt lõi (`subtraction_stories`)**<br>• #2: Ôn `scene_count` & `compare_more_less` |
| **Lesson 113** | Book p. 231–233<br>PDF p. 238–240 | *Patterns: Part 3 — Tiệc sinh nhật Misha:*<br>1. **Dây cờ sinh nhật:** Tô 2 lá cờ cuối tiếp nối quy luật màu<br>2. **Mũ tiệc sinh nhật:** Nối đúng chiếc mũ tiếp theo vào từng bàn + tự thiết kế quy luật mũ<br>3. **Thiệp cảm ơn của Misha (Book p. 232 / PDF p. 239):** Tiếp nối quy luật **kết hợp cả Hình dạng lẫn Màu sắc** + nối đồng hồ kim ↔ đồng hồ số<br>4. Nối số `22, 23, 24, 29, 30` với bộ thanh chục + xếp que/xúc xắc (Book p. 233) | • #1–#3: Nâng cấp **`patterns_visual`** (dây cờ, mũ tiệc & quy luật kép **Hình + Màu**)<br>• #3b, #4: `clock_time` & `place_value_chalkboard` |
| **Lesson 114** | Book p. 234–237<br>PDF p. 241–244 | *Symmetry:*<br>1. Xếp que đối xứng qua trục giữa & kiểm tra chấm tròn 2 bên cánh bọ rùa<br>2. **Phân loại bọ Đối xứng vs Không đối xứng (Book p. 235 / PDF p. 242):** Gập đôi từng bức hình côn trùng xem 2 nửa có giống hệt nhau không<br>3. **Hoàn thiện cánh bọ rùa bị thiếu chấm (Book p. 234 / PDF p. 241):** Kẻ trục giữa và vẽ/tô chấm tròn trên cánh phải **đối xứng gương** với cánh trái (4 chú bọ rùa)<br>4. Đo độ dài 5 loài bọ (`2 in, 3 cm, 6 cm, 3 in, 7 cm`) rồi kẻ đường chia đôi từng nhóm bọ (Book p. 237) | • #1–#3: **Dạng mới cốt lõi (`symmetry_mirror`)**<br>• #4: `measure_standard` & `dividing_in_half` |
| **Lesson 115** | Book p. 238–239<br>PDF p. 245–246 | *Time: Part 5 (AM & PM):*<br>1. Hiểu kim giờ quay 2 vòng = 1 ngày; phân biệt **`12:00 AM` (Nửa đêm tối đen)** vs **`12:00 PM` (Giữa trưa nắng sáng)**<br>2. **6 bức tranh lúc 12:00:** Tung xúc xắc chọn tranh và phán `12:00 AM` hay `12:00 PM`<br>3. Đọc đồng hồ có gắn AM/PM (`8:00 AM`, `4:00 PM`, `7:00 PM`, `12:00 AM`, `1:00 PM`, `3:00 AM`) + ***Star Addition*** (`3+3`, `4+4`, `2+2`, `0+20`, `4+2`, `3+4` — Book p. 239) | • #1–#3: Nâng cấp **`clock_time`** thêm nhánh **AM / PM Ngày & Đêm (`clock_am_pm`)**<br>• #3b: `addition_basic` |
| **Lesson 116** | Book p. 240–241<br>PDF p. 247–248 | *Paying for Items Using Cents — Quầy nước chanh của Ben:*<br>1. Mua nguyên liệu pha nước chanh: chanh (`1¢`), đường (`5¢`), cốc giấy (`10¢`)<br>2. Đếm số quả chanh (`1¢`/quả) tính tổng tiền cần trả<br>3. ***Lemonade Lane* (Book p. 241 / PDF p. 248):** Lái xe qua 4 quầy nước chanh trả đúng giá `4¢`, `6¢`, `3¢`, `10¢` bằng đồng xu + tập tô `17–20` | • Toàn bộ #1–#3: Mở rộng **`coins_money`** (Chế độ **Quầy nước chanh** trả tiền xu kết hợp `1/5/10`) |
| **Lesson 117** | Book p. 242–245<br>PDF p. 249–252 | *The Calendar: Part 3 — Lịch Tháng 1:*<br>1. **Điền tất cả các ngày bị thiếu trên tờ lịch Tháng 1** (Book p. 243 / PDF p. 250)<br>2. **Đọc cột thứ trên lịch:** Chỉ thẳng cột Thứ Sáu (`4, 11, 18, 25`), Thứ Bảy (`5, 12, 19, 26`)<br>3. **Đặt sự kiện lên lịch:** Đặt hộp quà lên sinh nhật `8/1`, mèo con lên `2/1`, bông tuyết lên **tất cả các ngày Chủ Nhật** (`6, 13, 20, 27`) → trả lời ngày trước & ngày sau<br>4. Trừ gạch vật (`4-3`..`1-0`), tô chấm khớp mẫu, & ***Shape Search*** 3 cột (vuông/chữ nhật/tam giác trên con vật — Book p. 245) | • #1–#3: Nâng cấp **`calendar_basic`** (điền lịch khuyết, đọc cột thứ & gắn sự kiện)<br>• #4: `subtraction_basic` & `shapes_spatial` |
| **Lesson 118** | Book p. 246–247<br>PDF p. 253–254 | *One More, One Less: Part 4 — Lễ diễu hành tốt nghiệp Math K:*<br>1. **Tìm 11 số ẩn (`6, 7, 10, 11, 12, 14, 15, 16, 17, 18, 19`)** trong bức tranh lễ diễu hành ăn mừng → ghi số ít hơn 1 và nhiều hơn 1<br>2. Trừ gạch vật (`6-2`, `3-1`, `5-4`, `4-2`, `3-0`), kẻ đường chia đôi hình, & **Điền bảng đếm ngược `20 → 1` khuyết** (Book p. 247) | • #1: Màn thưởng tổng kết **`one_more_less`** (Lễ diễu hành tìm số ẩn!)<br>• #2: `subtraction_basic`, `dividing_in_half`, `counting_backward` |

#### B. Đặc tả chi tiết các dạng bài tập cần xây dựng cho Chặng 13

##### 13.1. `subtraction_stories` — Toán trừ có lời văn (*Lesson 112*)
- **Mục tiêu:** Phân biệt tình huống cộng ("thêm vào / tất cả") với tình huống trừ ("rời đi / ăn mất / đã làm xong / còn lại bao nhiêu").
- **Cơ chế chơi (tương tự `addition_stories` nhưng có hoạt ảnh "bớt đi"):**
  - Giọng đọc kể chậm câu chuyện khai quật khủng long của Will (*"Có 8 cô chú đang làm việc ở công trường, sau đó 2 người ra về. Hỏi còn lại mấy người?"*).
  - Hoạt ảnh hiển thị `8` nhân vật, rồi `2` nhân vật vẫy tay đi ra khỏi khung hình (mờ dần).
  - Bé điền phương trình **`[ 8 ] − [ 2 ] = [ 6 ]`** (mức Dễ điền sẵn `8 − 2 = [ ? ]`, mức Vừa/Khó điền cả 3 ô!).

##### 13.2. `symmetry_mirror` — Tính đối xứng gương (*Lesson 114*)
- **Các biến thể:**
  - **13.2A — Có đối xứng không? (`sym_yes_no` — L114 tr.235):** Hiển thị 1 chú bọ / con bướm / chiếc lá có đường trục nét đứt ở giữa. Bé bấm chọn **`✅ Đối xứng`** hoặc **`❌ Không đối xứng`**; ngay sau đó chạy hoạt ảnh **gập đôi nửa trái sang nửa phải** để bé tự mắt chứng kiến 2 bên có khớp khít hay không!
  - **13.2B — Vẽ chấm đối xứng trên cánh bọ rùa (`sym_ladybug_dots` — L114 tr.234 / PDF p. 241):**
    - Hiện chú bọ rùa đỏ chia đôi trục giữa. Cánh trái đã có sẵn `2–4` chấm đen ở các vị trí cố định (góc trên, giữa ngoài, giữa trong, góc dưới).
    - Cánh phải hiện lưới `6–8` ô chấm mờ nhạt. Bé chạm vào đúng các ô đối xứng gương qua trục giữa để đặt chấm đen sao cho 2 cánh giống hệt nhau!

##### 13.3. `clock_time` → Nhánh `clock_am_pm` — Đồng hồ Ngày (PM) & Đêm (AM) (*Lesson 115*)
- **Cơ chế chơi (mô phỏng Book p. 238–239 / PDF p. 245–246):**
  - **13.3A — 12:00 Trưa (PM) hay 12:00 Đêm (AM)?:** Hiển thị 1 bức tranh tình huống lúc `12:00` (bầu trời đầy sao & em bé đang ngủ say vs mặt trời lên cao & gia đình đang ăn trưa / chơi công viên). Bé chạm chọn **`🌙 12:00 AM (Nửa đêm)`** hay **`☀️ 12:00 PM (Giữa trưa)`**.
  - **13.3B — Đọc đồng hồ kèm ngữ cảnh Sáng / Chiều / Đêm:** Hiện đồng hồ chỉ `8:00` + tranh mặt trời mọc đi học → chọn `8:00 AM`; đồng hồ `7:00` + tranh ăn tối/trăng lên → chọn `7:00 PM`.

---

### 🎓 MỐC ĐÁNH GIÁ CUỐI KHÓA TOÀN DIỆN MATH K (Lessons 119–120 — *Course Assessment*)

- **Nguồn sách:** `Book p. 248–253` | `PDF p. 255–260`.
- **4 Trụ cột chuẩn đầu ra khuyến nghị nắm vững trước khi lên Math 1 (in chính thức ở Book p. 248):**
  1. ✅ Đếm thành thạo từ `1` đến `100`
  2. ✅ Phép cộng các số có 1 chữ số
  3. ✅ Đếm nhảy cách 2 đến `10`
  4. ✅ Nhận biết các màu sắc cơ bản

| # | Phần kiểm tra cuối khóa | Nguồn trang | Nội dung chuẩn trong sách (Purple Header) & Bổ sung (Orange Header) | Chế độ tương ứng trong game |
|---|---|---|---|---|
| **1** | **Oral Assessment (8 kỹ năng)** | Book p. 248<br>PDF p. 255 | Đếm cách `5` (`5–50`); Trái/Phải; Bảng 8 hình màu đọc hình + màu + số (`20, 33, 41, 29, 97, 58, 60, 89`); Đếm `1–100`; 7 Thứ; Đếm cách `10` (`10–100`); Gạch đếm `= 10` hay `≠ 10`; Tên & giá trị 3 đồng xu | Tổ hợp 6 mini-check tương tác + 2 thẻ xác nhận cùng bố mẹ (đếm `1–100`, đọc thứ) |
| **2** | **Telling Time to the Hour** | Book p. 249<br>PDF p. 256 | Nối 3 đồng hồ kim với đồng hồ số (`8:00`, `10:00`, `1:00`, `6:00`, `3:00`) | `clock_time` → `clock_read_to_digital` |
| **3** | **Ordinal Numbers (`1st–6th`)** | Book p. 249<br>PDF p. 256 | Khoanh vị trí `1st–6th` từ trái sang phải của 3 vật | `ordinal_numbers` (`1st–6th`) |
| **4** | **Subtraction (Gạch bỏ)** | Book p. 250<br>PDF p. 257 | 3 bài trừ gạch vật (`5-4`, `4-1`, `6-1`; bổ sung: `3-1`, `5-0`, `4-3`) | `subtraction_basic` |
| **5** | **2D & 3D Shapes** | Book p. 250<br>PDF p. 257 | Nối từng hình về cột `2D` (phẳng) hay `3D` (khối nổi) | `shapes_2d_3d` |
| **6** | **Evens and Odds** | Book p. 251<br>PDF p. 258 | Khoanh mọi số chẵn trong 8 hình tròn (`8, 6, 5, 10, 0, 12, 2, 3`; bổ sung: `9, 8, 2, 12, 10, 3, 5, 7`) | `even_and_odd` |
| **7** | **Comparing Volumes** | Book p. 251<br>PDF p. 258 | Đặt dấu `=` / `≠` giữa 2 bình nước; xếp hạng 3 vật chứa `1st / 2nd / 3rd` | `comparing_volume` |
| **8** | **Vertical Doubles & Horizontal Addition (Viết số `0–20`)** | Book p. 252<br>PDF p. 259 | Cộng dọc gấp đôi (`1+1`, `2+2`, `3+3`, `4+4`) & Cộng ngang tổng đến `19` (`19+0`, `4+3`, `9+1`, `5+4`, `11+0`, `17+0`, `1+7`) | `doubles_addition` + `addition_basic` |
| **9** | **One More/One Less & Counting by 2s** | Book p. 253<br>PDF p. 260 | Điền ít hơn 1 / nhiều hơn 1 cho `19`, `14` (bổ sung: `12`) & điền số thiếu đếm cách 2 (`2, 4, 6, 8, 10…`) | `one_more_less` + `skip_counting_2s` |

> **Phần thưởng tốt nghiệp Math K trong game:** Khi hoàn thành Cổng Kiểm Tra cuối khóa (và vượt qua vòng Ôn bổ sung nếu có), mở khóa **Vương Miện Tốt Nghiệp Math K 🎓👑** kèm bảng tổng kết chi tiết gửi phụ huynh xem mức độ nắm vững từng kỹ năng!

---

## 4. Tổng hợp kiến trúc `modeKey` Unit 3 & Bức tranh toàn khóa 120 bài

### A. Các `modeKey` kế thừa & nâng cấp từ Unit 1 & Unit 2 (9 mode)
| `modeKey` kế thừa | Nội dung nâng cấp thêm ở Unit 3 | Chặng |
|---|---|---|
| `compare_more_less` | Thêm tô hàng *More Than / Fewer Than* (L82) & so sánh 2 con số thuần tới `80` (L82, L87) | Chặng 10 |
| `calendar_basic` | Thêm **Ngày mai (*Tomorrow*)** (L83), **12 Tháng** (L108), điền lịch khuyết & **đọc cột thứ** (L117) | Chặng 10, 12, 13 |
| `counting_backward` | Mở rộng dải đếm ngược từ `10 → 1` lên **`20 → 1`** (chủ đề Thả diều — L90, L118) | Chặng 10, 13 |
| `large_numbers_id` | Thêm **Đoàn tàu `60–80`** (L87), **Bến phà `60–80`** (L91) & **Đường bay `80–100`** (L109) | Chặng 10, 12 |
| `number_bonds` | Mở rộng tách số lên **`8, 9`** (tìm 5 cách tách — L96) | Chặng 11 |
| `ordinal_numbers` | Thêm **bậc thang dọc `1st–6th`** & câu hỏi "có bao nhiêu vật ở giữa đầu và cuối?" (L97) | Chặng 11 |
| `number_line_hop` | Mở rộng trục số vượt `20` tới **`23`** (*Grasshopper Hop* L106 & *Moose Migration* L110) | Chặng 12 |
| `patterns_visual` | Thêm dây cờ, mũ tiệc & quy luật kép **Hình dạng + Màu sắc** (L113) | Chặng 13 |
| `clock_time` | Thêm nhánh **AM / PM Ngày & Đêm** (`12:00 AM` vs `12:00 PM` — L115) | Chặng 13 |

### B. Các `modeKey` hoàn toàn mới của Unit 3 (16 mode)
| # | `modeKey` mới | Tên hiển thị tiếng Việt | Các `subMode` chính | Chặng |
|---|---|---|---|---|
| 1 | `skip_counting_2s` | 👟 Đếm nhảy cách 2 | `count2s_fill` (`2–20`), `count2s_maze` | Chặng 10 |
| 2 | `dot_to_dot` | ✏️ Nối chấm mở tranh | Nối chấm bước `2` (L82), bước `5` (L94, L103), bước `10` (L100) | Chặng 10, 11, 12 |
| 3 | `heavier_lighter` | ⚖️ Nặng hơn – Nhẹ hơn | `weight_scale_pair` (cân bàn), cân đòn bập bênh (L92), `weight_water_cups` (6 cốc nước) | Chặng 10, 11, 12 |
| 4 | `even_and_odd` | 🦉 Số Chẵn & Số Lẻ | `even_odd_sort` (hòm thư/tem), `even_odd_owls` (bọ/quả), `cactus_road` (cộng → chẵn/lẻ) | Chặng 10, 11 |
| 5 | `doubles_addition` | 👯 Phép cộng Gấp đôi | `doubles_visual` (`1+1`→`4+4`), `doubles_city_drive` | Chặng 10 |
| 6 | `coins_money` | 🪙 Tiền xu (`1 / 5 / 10`) | `coin_identify`, `coin_trade` (đổi xu), `coin_skip_count`, cộng xu (L102), `coin_pay_shop` (*Lemonade Lane* L116) | Chặng 10, 11, 13 |
| 7 | `skip_counting_5s` | 🖐️ Đếm nhảy cách 5 | `count5s_groups` (cánh hoa/xu 5), `count5s_chart` (2 cột `5` & `0`) | Chặng 11 |
| 8 | `subtraction_basic` | ➖ Phép trừ cơ bản | Gạch bỏ tổ chim / nổ bóng bay (*POP!*), bàn tay 5 ngón, trừ nhẩm (`0–10`), *Skating Pond Game* (L104) | Chặng 11, 12 |
| 9 | `dividing_in_half` | 🍕 Chia đôi (`1/2`) | `half_item_pick` (bánh Calzone/hình), `half_item_cut`, `half_group_share` (chia cầu tuyết & *Snowman Parts*) | Chặng 11 |
| 10 | `measure_standard` | 📏 Đo thước `cm` & `inch` | `ruler_read` (chim ruồi `cm`, bướm `in`), `ruler_compare` | Chặng 11, 12 |
| 11 | `making_10` | 🔟 Tạo thành 10 | `house_windows_10` (10 cửa sổ bật/tắt đèn), `fingers_dice_make_10`, `owls_make_10` | Chặng 12 |
| 12 | `comparing_volume` | 🫗 Thể tích chất lỏng | `volume_most_least`, `volume_rank_3` (`1st–3rd`), `volume_eq_neq` (`=`/`≠`) | Chặng 12 |
| 13 | `shapes_2d_3d` | 🧊 Hình 2D & 3D + Hình cầu | `sort_2d_3d`, `sphere_search` (loại trứng/đĩa bay), `shapes_2d3d_op` (`+` 3D / `−` 2D) | Chặng 12 |
| 14 | `seasons_year` | 🍂 4 Mùa trong năm | `seasons_identify` (tranh nai sừng tấm 4 mùa), `seasons_match` | Chặng 12 |
| 15 | `subtraction_stories` | 🦕 Toán trừ có lời văn | Câu chuyện khai quật khủng long của Will (kể giọng + hoạt ảnh bớt đi + lập phương trình) | Chặng 13 |
| 16 | `symmetry_mirror` | 🐞 Tính đối xứng | `sym_yes_no` (hoạt ảnh gập đôi kiểm tra), `sym_ladybug_dots` (đặt chấm đối xứng cánh bọ rùa) | Chặng 13 |

> *(Gợi ý gộp gọn khi lập trình: có thể gộp `skip_counting_2s` + `skip_counting_5s` + `skip_counting_10s` (từ Unit 2) thành 1 mode thống nhất **`skip_counting`** có tham số bước nhảy `step = 2 | 5 | 10`, và gộp `addition_stories` + `subtraction_stories` thành **`math_stories`** để menu luôn gọn gàng!)*

---

### 🛠️ Thứ tự Sprint đề xuất cho Unit 3 (hoàn tất 100% Math K)

1. **Sprint U3-0 — Hạ tầng Unit 3:** Xây bộ component SVG dùng chung (Gạch bỏ trừ, Cân bàn/cân đòn, Thước chia vạch `cm`/`in`, Ngôi nhà 10 cửa sổ, Cánh bọ rùa đối xứng, Khay đồng xu có chuyển đổi chế độ VN/US) và mở tab **Unit 3 (Chặng 10 → Chặng 13)** trên bản đồ lộ trình.
2. **Sprint U3-1 — Chặng 10 (L81–L91):** Xây `skip_counting_2s`, `dot_to_dot`, `heavier_lighter`, `even_and_odd`, `doubles_addition`, `coins_money` (`1` & `5`); nâng cấp `compare_more_less`, `counting_backward` (`20→1`), `calendar_basic` (*Ngày mai*) và `large_numbers_id` (`60–80`).
3. **Sprint U3-2 — Chặng 11 (L92–L102):** Xây `skip_counting_5s`, `subtraction_basic`, `dividing_in_half`, `measure_standard` (`cm` & `in`); mở rộng `coins_money` (đồng `10` & cộng xu), `number_bonds` (`8, 9`) và `ordinal_numbers` (thang dọc).
4. **Sprint U3-3 — Chặng 12 (L103–L111):** Xây `making_10`, `comparing_volume`, `shapes_2d_3d` (kèm *Sphere Search*), `seasons_year`, *Skating Pond Game*; mở rộng `number_line_hop` (đến `23`) và `large_numbers_id` (`80–100`).
5. **Sprint U3-4 — Chặng 13 & Cổng Tốt Nghiệp Math K (L112–L120):** Xây `subtraction_stories`, `symmetry_mirror`, `clock_am_pm`, quầy nước chanh (`coin_pay_shop`), lịch điền khuyết & cột thứ (L117), màn diễu hành tốt nghiệp (L118) + **Cổng Đánh Giá Cuối Khóa (Lessons 119–120)** kèm **Báo cáo Sẵn sàng lên Math 1** cho phụ huynh.

---

### 🌍 Bức tranh tổng thể trọn bộ 3 file đặc tả Math K (120 Bài học)

| Tài liệu | Học phần | Các Chặng | Số bài học | Số trang sách / PDF |
|---|---|---|---|---|
| `docs/LO_TRINH_UNIT1_CHANG_1_DEN_5.md` | **Unit 1** | Chặng 1 → Chặng 5 + Đánh giá Unit 1 | Lessons 1–40 | Book p. 1–76 / PDF p. 8–83 |
| `docs/LO_TRINH_UNIT2_CHANG_6_DEN_9.md` | **Unit 2** | Chặng 6 → Chặng 9 + Đánh giá Unit 2 | Lessons 41–80 | Book p. 77–160 / PDF p. 84–167 |
| `docs/LO_TRINH_UNIT3_CHANG_10_DEN_13.md` | **Unit 3** | Chặng 10 → Chặng 13 + Đánh giá cuối khóa | Lessons 81–120 | Book p. 161–253 / PDF p. 168–260 |
