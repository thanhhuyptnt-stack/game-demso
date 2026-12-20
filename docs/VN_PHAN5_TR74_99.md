# 👑 TÀI LIỆU ĐẶC TẢ TIẾNG VIỆT — PHẦN 5 (HỌC PHẦN 4: VẦN PHỨC 3–4 CHỮ & TỐT NGHIỆP `tr. 32, 74–99`)

**Nguồn tham chiếu:** `tap danh van tieng viet.pdf` (*Tập Đánh Vần Tiếng Việt*, Thanh Hương, NXB Hà Nội 2026)  
**Phạm vi trang sách:** `tr. 32` *(Ma trận Vần 3–4 chữ cái)* + `tr. 74–99` *(56 vần phức gồm nguyên âm đôi `iê/yê, ươ, uô`, âm đệm `o/u` và vần hiếm `uêch/uênh/oong`)* + **Tổng hợp Đọc hiểu Tốt nghiệp**  
**File code dữ liệu tương ứng:** `js/vn/vn-data-p5.js`  
**Kiến trúc lõi tham chiếu:** `docs/KIEN_TRUC_TIENG_VIET.md`

---

## 1. Tổng quan Học phần 4 & Phân tầng Trọng số Thông minh

Học phần 4 hoàn thiện **tầng cao nhất của hệ thống đánh vần tiếng Việt**: vần 3–4 chữ cái. Để bé 4–6 tuổi không bị choáng bởi số lượng vần dài, sách được chia cực gọn thành **2 Chặng + 1 Cổng Tốt Nghiệp**:
- **Chặng 14 (`vn_u4_s14`):** 3 bộ **Nguyên âm đôi cốt lõi (`iê/yê`, `ươ`, `uô`)** — tần suất gặp siêu cao trong đời sống (`con kiến, quả bưởi, ngôi trường, quả chuông, thuyền buồm, chuột nhắt`…).
- **Chặng 15 (`vn_u4_s15`):** Nhóm **Âm đệm `o / u` & Vần mở rộng (`oe, uê, uâ, oa, uy, uyê, oă, oe-, uêch/uênh, oong`)** — áp dụng **trọng số 75/25** (75% ưu tiên 22 vần phổ biến có tranh quen thuộc, 25% làm quen các vần hiếm/tượng thanh như `oam, oao, oap, oeng, uâng, uêch`).
- **🏆 Cổng Tốt Nghiệp (`vn_u4_assess`):** Tổng kiểm tra toàn khóa và cấp **Báo cáo 4 Trụ cột "Sẵn Sàng Lớp 1 — Tiếng Việt"**.

| Chặng | Mã `id` | Trang sách | Nội dung cốt lõi | Dạng bài trong Về Lâu Đài | Dạng bài trong Đối Kháng |
|---|---|---|---|---|---|
| **Chặng 14** | `vn_u4_s14` | `tr. 32, 76–84` | 21 vần nguyên âm đôi: **`iê` (+ `yê`)**, **`ươ`**, **`uô`** | `vn_blend_syllable`, `vn_tone_match`, `vn_spelling_rule`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word` | `vn_blend_syllable`, `vn_tone_match`, `vn_spelling_rule`, `vn_word_to_pic`, `vn_pic_to_word` |
| **Chặng 15** | `vn_u4_s15` | `tr. 74–75, 85–99` | 35 vần âm đệm & hiếm: **`oe, uê, uâ, oa, uy, uyê, oă, oe-, uêch/uênh, oong`** | `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word`, `vn_read_aloud` | `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word` |
| **🏆 Tốt Nghiệp** | `vn_u4_assess` | Tổng hợp toàn sách `tr. 3–123` | Kiểm tra tốt nghiệp 8 chuẩn tổng hợp + Báo cáo 4 trụ cột Lớp 1 + Vòng Ôn cam | 14 câu cố định phủ toàn bộ 4 Học phần (kèm 2 câu `vn_read_aloud`) | *(Đấu tổng hợp toàn sách — mọi chặng đã mở!)* |

---

## 2. Đặc tả Chi tiết Chặng 14: Nhóm Nguyên Âm Đôi `iê (yê), ươ, uô` (`vn_u4_s14`)

- **Trang sách:** `tr. 32, 76–84` (21 vần cốt lõi + ghi chú đối ứng `iê ↔ yê` từ Ma trận `tr. 32`)
- **Tỉ lệ ôn xoắn ốc (`reviewModes`):** 20% trộn ôn vần đóng 2 chữ & luật 2 dấu vần tắc từ Chặng 12–13.
- **Số câu mặc định:** 10 câu | **Huy hiệu thưởng:** `🦋 Hoàng Gia Nguyên Âm Đôi`

### Quy tắc màu sắc & thanh điệu cần nhấn mạnh ở Chặng 14
- **Tô màu đúng sách (`tr. 76–84`):** Lõi nguyên âm đôi **`iê` / `ươ` / `uô`** tô đỏ nổi bật để bé nhìn thấy đây là **1 cặp đôi dính liền**, rồi mới ghép âm cuối (`c, n, ng, m, p, t, i, u`) và phụ âm đầu (màu xanh dương).
- **Vị trí đặt dấu thanh:** Dấu luôn đặt trên chữ thứ hai của nguyên âm đôi (**`ế`**, **`ớ/ờ/ở/ỡ/ợ`**, **`ố/ồ/ổ/ỗ/ộ`** — vd: `kiến, bưởi, chuông, muỗi`).
- **Luật 2 dấu tiếp tục áp dụng:** Các vần kết thúc bằng `c, p, t` (`iêc, iêp, iêt, ươc, ươp, ươt, uôc, uôt`) **chỉ đi với Sắc & Nặng**!

### A. Nhóm `iê` (+ `yê` trên Ma trận `tr. 32`) — `tr. 76–78` (7 vần)

| Vần | Trang | Dấu thanh hợp lệ | Từ khóa tranh sách | Tiếng tiêu biểu chọn lọc từ bảng sách |
|---|---|---|---|---|
| **`iên`** | `76, 77` | Đủ 6 thanh | `con kiến` | `chiên, hiên, kiên, tiên, biến, chiến, kiến, tiền, hiền, liền, biển, diễn, điện, hiện, kiện` |
| **`iêng`** | `76, 77` | Đủ 6 thanh | `sầu riêng` | `chiêng, kiêng, khiêng, siêng, thiêng, miếng, tiếng, viếng, riềng, kiểng, kiễng, liệng` |
| **`iêm`** | `76, 77` | Đủ 6 thanh | `que diêm` | `chiêm, diêm, kiêm, liêm, tiêm, kiếm, chiếm, hiếm, điềm, niềm, điểm, kiểm, nhiễm, tiệm, niệm` |
| **`iêc`** | `76, 78` | **2 dấu (`iếc/iệc`)** | `rạp xiếc` | `biếc, điếc, liếc, nhiếc, tiếc, xiếc, diệc, tiệc, việc` |
| **`iêp`** | `76, 78` | **2 dấu (`iếp/iệp`)** | `tấm liếp` | `chiếp, diếp, kiếp, liếp, tiếp, thiếp, diệp, điệp, hiệp, thiệp` |
| **`iêt`** | `76, 78` | **2 dấu (`iết/iệt`)** | `tập viết` | `biết, chiết, khiết, miết, riết, siết, viết, biệt, diệt, liệt, nhiệt, tiệt, thiệt` |
| **`iêu`** | `76, 78` | Đủ 6 thanh | `cái diều` | `kiêu, liêu, miêu, siêu, tiêu, biếu, chiếu, điếu, hiếu, thiếu, chiều, diều, nhiều, biểu, hiểu, kiểu, điệu, hiệu` |

> **Liên kết Ma trận `tr. 32` — Luật `iê / yê` (`vn_spelling_rule`):** Khi **không có phụ âm đầu**, `iê` đổi thành **`yê`** (`yêm, yên, yết, yêu` — vd: `chim yến`, `bình yên`, `yêu thương`, `yếm vải`). Ngoài ra, khi đứng cuối tiếng không có âm cuối thì dùng `ia` (`mía, đĩa`), có âm cuối mới dùng `iê` (`kiến, diều`).

### B. Nhóm `ươ` — `tr. 79–81` (8 vần)

| Vần | Trang | Dấu thanh hợp lệ theo `tr. 79` | Từ khóa tranh sách | Tiếng tiêu biểu chọn lọc từ bảng sách |
|---|---|---|---|---|
| **`ươc`** | `79, 80` | **2 dấu (`ước/ược`)** | `vòi nước` | `bước, cước, chước, khước, nước, thước, cược, được, lược, thược, vược` |
| **`ươi`** | `79, 80` | Đủ 6 thanh | `quả bưởi` | `bươi, mươi, ngươi, tươi, cưới, dưới, lưới, tưới, cười, lười, mười, người, bưởi, sưởi, cưỡi, lưỡi, rượi` |
| **`ươn`** | `79, 80` | 4 thanh (`ươn/ướn/ườn/ượn`) | `con lươn` | `bươn, lươn, vươn, mướn, rướn, trướn, lườn, sườn, thườn, trườn, vườn, lượn, mượn, vượn` |
| **`ươm`** | `79, 80` | 4 thanh (`ươm/ướm/ườm/ượm`) | `đàn bướm` | `bươm, gươm, hươm, lươm, tươm, bướm, rướm, cườm, lườm, rườm, đượm, gượm, lượm` |
| **`ương`** | `79, 81` | Đủ 6 thanh | `ngôi trường` | `cương, dương, đương, gương, hương, lương, bướng, chướng, hướng, sướng, tướng, vướng, cường, đường, giường, tường, trường, hưởng, thưởng, trưởng, xưởng, ngưỡng, lượng, tượng` |
| **`ươp`** | `79, 81` | **2 dấu (`ướp/ượp`)** | `quả mướp` | `cướp, mướp, nượp, chượp` |
| **`ươt`** | `79, 81` | **2 dấu (`ướt/ượt`)** | `lướt ván` | `lướt, mướt, thướt, sướt, tướt, ướt, dượt, mượt, rượt, sượt, trượt, vượt` |
| **`ươu`** | `79, 81` | 3 thanh (`ươu/ướu/ượu`) | `con hươu` | `bươu, hươu, bướu, rượu` |

### C. Nhóm `uô` — `tr. 82–84` (6 vần)

| Vần | Trang | Dấu thanh hợp lệ theo `tr. 82` | Từ khóa tranh sách | Tiếng tiêu biểu chọn lọc từ bảng sách |
|---|---|---|---|---|
| **`uôc`** | `82, 83` | **2 dấu (`uốc/uộc`)** | `ngọn đuốc` | `cuốc, đuốc, chuốc, guốc, thuốc, buộc, cuộc, chuộc, luộc, thuộc` |
| **`uôi`** | `82, 83` | Đủ 6 thanh | `con muỗi` | `chuôi, đuôi, muôi, nuôi, nguôi, xuôi, cuối, chuối, đuối, muối, nuối, suối, ruồi, truồi, tuổi, đuổi, ruổi, duỗi, muỗi, chuỗi, cuội, muội, nguội, chuội` |
| **`uôn`** | `82, 83` | 4 thanh (`uôn/uốn/uồn/uộn`) | `cuộn len` | `buôn, khuôn, luôn, muôn, tuôn, cuốn, muốn, buồn, chuồn, luồn, nguồn, tuồn, cuộn, muộn` |
| **`uông`** | `82, 84` | Đủ 6 thanh | `quả chuông` | `buông, chuông, đuông, muông, nuông, vuông, cuống, huống, luống, muống, xuống, buồng, chuồng, luồng, ruồng, tuồng, thuổng, muỗng, chuộng, ruộng` |
| **`uôm`** | `82, 84` | 5 thanh (`uôm/uốm/uồm/uỗm/uộm`) | `thuyền buồm` | `duôm, chuôm, nhuốm, buồm, cuỗm, muỗm, luộm, nhuộm, thuộm` |
| **`uôt`** | `82, 84` | **2 dấu (`uốt/uột`)** | `chuột nhắt` | `buốt, chuốt, muốt, nuốt, suốt, tuốt, buột, chuột, ruột, tuột, vuột` |

---

## 3. Đặc tả Chi tiết Chặng 15: Nhóm Âm Đệm `o / u` & Vần Hiếm (`vn_u4_s15`)

- **Trang sách:** `tr. 74–75, 85–99` (35 vần — chia trọng số **75% vần phổ biến có tranh** / **25% vần hiếm**)
- **Tỉ lệ ôn xoắn ốc:** 20% trộn ôn nhóm `iê, ươ, uô` (Chặng 14).
- **Số câu mặc định:** 10 câu | **Huy hiệu thưởng:** `💎 Chinh Phục Trọn Bộ 124 Trang Sách`

### A. Nhóm 2 chữ có âm đệm (`tr. 74–75`) & Nhóm `uâ` (`tr. 85–86`)

| Vần | Trang | Mức ưu tiên | Dấu thanh hợp lệ | Từ khóa tranh sách | Tiếng tiêu biểu từ bảng sách |
|---|---|---|---|---|---|
| **`oe`** | `74` | ⭐ Chính | 5 thanh (`oe/óe/òe/ỏe/ọe`) | `chích chòe` | `hoe, loe, khoe, ngoe, toe, xoe, khóe, lóe, tóe, hòe, lòe, xòe, chòe, khỏe, họe` |
| **`uê`** | `75` | ⭐ Chính | 5 thanh (`uê/uế/uề/uể/uệ`) | `hoa huệ` | `huê, khuê, thuê, suê, xuê, huế, quế, thuế, tuế, huề, xuề, duệ, huệ, quệ, tuệ` |
| **`uân`** | `85, 86` | ⭐ Chính | Đủ 6 thanh | `tầm xuân` | `huân, khuân, luân, quân, tuân, xuân, huấn, tuấn, quấn, tuần, thuần, quần, luẩn, quẩn, luận, quận, thuận` |
| **`uâng`** | `85, 86` | 🔹 Hiếm | Chỉ ngang (`uâng`) | *(không tranh)* | `khuâng` *(bâng khuâng)* |
| **`uât`** | `85, 86` | ⭐ Chính | **2 dấu (`uất/uật`)** | `xuất phát` | `khuất, quất, tuất, xuất, luật, quật, thuật, truật` |

### B. Nhóm `oa` (`tr. 87–90` — 11 vần)

| Vần | Trang | Mức ưu tiên | Dấu thanh hợp lệ (`tr. 87`) | Từ khóa tranh sách | Tiếng tiêu biểu từ bảng sách |
|---|---|---|---|---|---|
| **`oac`** | `87, 88` | ⭐ Chính | **2 dấu (`oác/oạc`)** | `áo khoác` | `hoác, khoác, toác, toạc, xoạc` |
| **`oach`** | `87, 88` | ⭐ Chính | **2 dấu (`oách/oạch`)** | `thu hoạch` | `hoách, quách, ngoách, hoạch, xoạch` |
| **`oai`** | `87, 88` | ⭐ Chính | Đủ 6 thanh | `quả xoài` | `khoai, thoai, đoái, khoái, ngoái, soái, đoài, hoài, loài, ngoài, xoài, thoải, hoại, loại, ngoại, thoại` |
| **`oan`** | `87, 88` | ⭐ Chính | Đủ 6 thanh | `bé ngoan` | `đoan, hoan, khoan, loan, ngoan, toan, đoán, toán, quán, đoàn, hoàn, toàn, xoàn, đoạn, hoạn, loạn, soạn` |
| **`oang`** | `87, 89` | ⭐ Chính | Đủ 6 thanh | `áo choàng` | `hoang, loang, toang, xoang, choáng, loáng, thoáng, choàng, hoàng, đoảng, hoảng, loãng, choạng, loạng` |
| **`oanh`** | `87, 89` | ⭐ Chính | 5 thanh (bỏ ngã) | `khoanh giò` | `loanh, khoanh, hoành, ngoảnh, hoạnh` |
| **`oam`** | `87, 89` | 🔹 Hiếm | 2 thanh (`oàm/oạm`) | *(không tranh)* | `ngoàm, nhoàm, xoàm, ngoạm` |
| **`oao`** | `87, 89` | 🔹 Hiếm | 2 thanh (`oao/oáo`) | *(không tranh)* | `ngoao, ngoáo` *(mèo kêu ngoao ngoao!)* |
| **`oap`** | `87, 90` | 🔹 Hiếm | **2 dấu (`oáp/oạp`)** | *(không tranh)* | `ngoáp, ngoạp` |
| **`oat`** | `87, 90` | ⭐ Chính | **2 dấu (`oát/oạt`)** | `đoạt giải` | `toát, thoát, soát, đoạt, hoạt, loạt, thoạt, xoạt` |
| **`oay`** | `87, 90` | ⭐ Chính | 4 thanh (`oay/oáy/oảy/oạy`) | `lốc xoáy` | `hoay, ngoay, xoay, hoáy, ngoáy, xoáy, ngoảy, ngoạy` |

### C. Nhóm `uy` (`tr. 91–92`) & `uyê` (`tr. 93–94`) — 7 vần

| Vần | Trang | Mức ưu tiên | Dấu thanh hợp lệ (`tr. 91, 93`) | Từ khóa tranh sách | Tiếng tiêu biểu từ bảng sách |
|---|---|---|---|---|---|
| **`uya`** | `91, 92` | ⭐ Chính | Chỉ ngang (`uya`) | `đêm khuya` | `khuya` |
| **`uych`** | `91, 92` | ⭐ Chính | **2 dấu (`uých/uỵch`)** | `ngã uỵch` | `huých, huỵch, uỵch` |
| **`uynh`** | `91, 92` | ⭐ Chính | 3 thanh (`uynh/uýnh/uỳnh`) | `hoa quỳnh` | `huynh, khuynh, quynh, luýnh, huỳnh, quỳnh` |
| **`uyt`** | `91, 92` | ⭐ Chính | Chỉ sắc (`uýt`) | `xe buýt` | `buýt, huýt, tuýt, suýt, xuýt` |
| **`uyu`** | `91, 92` | ⭐ Chính | Chỉ hỏi (`uỷu`) | `khuỷu tay` | `khuỷu` |
| **`uyên`** | `93, 94` | ⭐ Chính | Đủ 6 thanh | `bóng chuyền` | `chuyên, duyên, huyên, khuyên, nguyên, tuyên, chuyến, khuyến, luyến, quyến, tuyến, xuyến, chuyền, huyền, quyền, thuyền, chuyển, quyển, uyển, chuyện, huyện, luyện, nguyện, truyện` |
| **`uyêt`** | `93, 94` | ⭐ Chính | **2 dấu (`uyết/uyệt`)** | `sò huyết` | `huyết, khuyết, quyết, tuyết, duyệt, huyệt, nguyệt` |

### D. Nhóm `oă` (`tr. 95–96`), `oe` đóng (`tr. 97–98`), `uê` đóng & `oo` (`tr. 99`) — 12 vần
> *Đính chính từ sách gốc: Mục lục `tr. 2` in nhầm `uênh - uênh`, trang nội dung thực tế `tr. 99` là **`uêch - uênh`** kèm **`oo → oong`**.*

| Vần | Trang | Mức ưu tiên | Dấu thanh hợp lệ | Từ khóa tranh sách | Tiếng tiêu biểu từ bảng sách |
|---|---|---|---|---|---|
| **`oăc`** | `95, 96` | 🔹 Hiếm | **2 dấu (`oắc/oặc`)** | *(không tranh)* | `hoắc, ngoắc, hoặc, ngoặc` |
| **`oăn`** | `95, 96` | ⭐ Chính | 3 thanh (`oăn/oắn/oằn`) | `tóc xoăn` | `khoăn, xoăn, xoắn, ngoằn` |
| **`oăng`** | `95, 96` | ⭐ Chính | 4 thanh (`oăng/oắng/oằng/oẳng`) | `dài ngoằng` | `loăng, khoắng, ngoắng, loằng, ngoằng, hoẳng` |
| **`oăm`** | `95, 96` | 🔹 Hiếm | 2 thanh (`oăm/oắm`) | *(không tranh)* | `hoắm` |
| **`oen`** | `97, 98` | 🔹 Hiếm | Chỉ ngang (`oen`) | *(không tranh)* | `hoen, khoen` |
| **`oeng`** | `97, 98` | 🔹 Hiếm | Chỉ huyền (`oèng`) | *(không tranh)* | `xoèng` |
| **`oem`** | `97, 98` | 🔹 Hiếm | 2 thanh (`oem/oém`) | *(không tranh)* | `ngoem, ngoém` |
| **`oeo`** | `97, 98` | 🔹 Hiếm | 3 thanh (`oéo/oẻo/oẹo`) | *(không tranh)* | `ngoéo, loẻo, ngoẻo, ngoẹo` |
| **`oet`** | `97, 98` | 🔹 Hiếm | **2 dấu (`oét/oẹt`)** | *(không tranh)* | `choét, hoét, khoét, loét, toét, choẹt, loẹt, toẹt, xoẹt` |
| **`uêch`** | `99` | 🔹 Hiếm | **2 dấu (`uếch/uệch`)** | *(không tranh)* | `huếch, huệch, nguệch, tuệch` |
| **`uênh`** | `99` | 🔹 Hiếm | 2 thanh (`uênh/uềnh`) | *(không tranh)* | `huênh, tuềnh, quềnh` |
| **`oong`** | `99` | ⭐ Chính | Chỉ ngang (`oong`) | *(minh họa `cái xoong`)* | `boong, coong, toong, xoong` |

---

## 4. 🏆 Cổng Tốt Nghiệp "Bé Đọc Thông Thạo — Sẵn Sàng Lớp 1" (`vn_u4_assess`)

Tương tự `u3_assess` của Toán Math K, Cổng Tốt Nghiệp nạp cố định **14 câu đại diện cho 8 hạng mục bao trùm trọn bộ 124 trang sách** và hiển thị **Bảng Chứng Nhận 4 Trụ Cột Sẵn Sàng Lớp 1** tại màn hình chiến thắng Lâu Đài:

### A. 8 Hạng mục Kiểm tra Cố định (14 câu)

| Hạng mục (`assessmentCat`) | Phạm vi sách kiểm tra | Đề mẫu cố định | Vòng Ôn Bổ Sung cam (nếu sai) |
|---|---|---|---|
| `vn4_rules_gold` | 1. Luật chính tả vàng (`c/k, g/gh, ng/ngh, qu` & vần tắc) | • `vn_spelling_rule`: `củ _ệ` (`ngh`), `ghế _ỗ` (`g`)<br>• `vn_spelling_rule`: chọn dấu đúng cho `vòi nướ_` (Sắc/Nặng) | 2 câu: `ê _e`, `gồ _ề`, `quả bư_` |
| `vn4_v2_open_close` | 2. Tổng hợp vần 2 chữ (mở & đóng `tr. 33–73`) | • `vn_word_to_pic`: `dưa hấu` / `đồng hồ`<br>• `vn_pic_to_word`: `con ếch` / `búp bê` | 2 câu: `máy bay`, `cà rốt`, `trứng gà` |
| `vn4_ie_ye` | 3. Nguyên âm đôi `iê / yê` (`tr. 32, 76–78`) | • `vn_blend_syllable`: `kiến` (`k + iên + sắc`)<br>• `vn_word_to_pic`: `cái diều` / `sầu riêng` | 2 câu: `que diêm`, `rạp xiếc`, `tập viết` |
| `vn4_uo_horn` | 4. Nguyên âm đôi `ươ` (`tr. 79–81`) | • `vn_word_to_pic`: `quả bưởi` / `đàn bướm`<br>• `vn_pic_to_word`: `ngôi trường` / `con hươu` | 2 câu: `vòi nước`, `con lươn`, `quả mướp` |
| `vn4_uo_hat` | 5. Nguyên âm đôi `uô` (`tr. 82–84`) | • `vn_blend_syllable`: `chuông` (`ch + uông`)<br>• `vn_word_to_pic`: `thuyền buồm` / `chuột nhắt` | 2 câu: `con muỗi`, `ngọn đuốc`, `cuộn len` |
| `vn4_glide_oa_uy` | 6. Nhóm âm đệm `oa, uy, uyê, uâ, oă` (`tr. 74–75, 85–99`) | • `vn_word_to_pic`: `quả xoài` / `xe buýt`<br>• `vn_pic_to_word`: `bóng chuyền` / `áo khoác` | 2 câu: `hoa huệ`, `tóc xoăn`, `đêm khuya` |
| `vn4_build_sentence` | 7. Ghép từ & điền câu đọc hiểu ngắn | • `vn_build_word`: *"Mẹ mua cho bé chiếc ___ đỏ."* (`áo khoác` / `xe buýt` / `cái xoong`) | 2 câu điền từ chứa vần 3 chữ |
| `vn4_oral_grad` | 8. Đọc trơn truyện ngắn thành tiếng cùng Bố Mẹ (`tr. 121–123`) | • `vn_read_aloud`: đọc trọn truyện **Chạy thi** (`tr. 123`) hoặc **Mèo dạy Hổ** (`tr. 121`) + trả lời 1 câu hỏi hiểu truyện | 1 thẻ đọc lại truyện **Gà gáy** (`tr. 120`) |

### B. Báo cáo "Sẵn Sàng Lớp 1 — Tiếng Việt" (4 Thẻ Tích Xanh tại Màn Chiến Thắng)
1. 🔤 **Nhận diện chữ cái & 5 dấu thanh:** Nắm vững 29 chữ cái, 11 chữ ghép và 6 thanh điệu.
2. 🛡️ **Luật chính tả chuẩn:** Không nhầm `c/k`, `g/gh`, `ng/ngh`, `qu` và vần tắc 2 dấu (`c, t, p, ch`).
3. 🧩 **Đánh vần trơn mọi nhóm vần:** Thành thạo vần mở, vần đóng 2 chữ, nguyên âm đôi `iê/ươ/uô` và vần có âm đệm `oa/uy/oă/oe/uê`.
4. 📖 **Đọc hiểu câu & truyện ngắn:** Tự đọc thành tiếng và hiểu ý nghĩa câu/đoạn ngắn 4–6 câu.

---

## 5. Danh mục Hình Minh Họa (`vn-art.js`) bổ sung cho Phần 5

- **Dùng Emoji rõ nét:** `con kiến` 🐜, `rạp xiếc` 🎪, `tập viết` ✍️, `cái diều` 🪁, `vòi nước` 🚰, `đàn bướm` 🦋, `ngôi trường` 🏫, `lướt ván` 🏄, `con hươu` 🦒, `ngọn đuốc` 🔦, `con muỗi` 🦟, `cuộn len` 🧶, `quả chuông` 🔔, `thuyền buồm` ⛵, `chuột nhắt` 🐭, `áo khoác` 🧥, `quả xoài` 🥭, `đoạt giải` 🏆, `lốc xoáy` 🌪️, `đêm khuya` 🌃, `xe buýt` 🚌, `bóng chuyền` 🏐, `tóc xoăn` 👩‍🦱, `cái xoong` 🍲.
- **Cần vẽ SVG riêng trong `vn-art.js`:**
  `durian` (`sầu riêng`), `matchstick` (`que diêm`), `bamboo_screen` (`tấm liếp`), `pomelo` (`quả bưởi`), `eel` (`con lươn`), `luffa_gourd` (`quả mướp`), `magpie_robin` (`chích chòe`), `tuberose` (`hoa huệ`), `spring_flower` (`tầm xuân`), `cloak_cape` (`áo choàng`), `pork_roll_slice` (`khoanh giò`), `night_cereus` (`hoa quỳnh`), `blood_cockle` (`sò huyết`), `elbow_arm` (`khuỷu tay`), `good_child` (`bé ngoan`), `harvest_tree` (`thu hoạch`).
