# 🌿 TÀI LIỆU ĐẶC TẢ TIẾNG VIỆT — PHẦN 2 (HỌC PHẦN 2: CHẶNG 6 → CHẶNG 8)

**Nguồn tham chiếu:** `tap danh van tieng viet.pdf` (*Tập Đánh Vần Tiếng Việt*, Thanh Hương, NXB Hà Nội 2026)  
**Phạm vi trang sách:** `tr. 20–30` *(11 Phụ âm ghép `ch, gh, gi, ng, ngh, nh, kh, ph, qu, th, tr`)* + **Luyện đọc đi kèm** `tr. 108–114`  
**File code dữ liệu tương ứng:** `js/vn/vn-data-p2.js`  
**Kiến trúc lõi tham chiếu:** `docs/KIEN_TRUC_TIENG_VIET.md`

---

## 1. Tổng quan Học phần 2 & Bản đồ 3 Chặng + Cổng Kiểm Tra

Học phần 2 dạy trọn bộ **11 phụ âm ghép** của tiếng Việt (`ch, kh, nh, th, tr, gi, ph, qu, gh, ng, ngh`) — đây là bước ngoặt giúp trẻ nhận ra **2–3 chữ cái đứng liền nhau đọc thành MỘT âm đầu duy nhất** (ví dụ `ch` đọc là *"chờ"*, không tách rời *"cờ-hờ"*).

Thay vì dạy rời rạc theo thứ tự trang `20 → 30` khiến bé lẫn giữa `g/gh` và `ng/ngh`, Học phần 2 gom thành **3 chặng sư phạm cực sáng rõ**:
- **Chặng 6:** 5 chữ ghép phổ biến nhất, không có bẫy chính tả (`ch, nh, kh, th, tr`) — tạo đà tự tin.
- **Chặng 7:** 3 chữ ghép đặc biệt (`gi, ph, qu`) — làm quen luật **`qu`** và cách phân biệt **`gi / d`**, **`ph / p`**.
- **Chặng 8:** Chuyên đề **2 Cặp Chính Tả Vàng (`g / gh` & `ng / ngh`)** — rèn phản xạ tuyệt đối quy tắc *"Trước `e, ê, i` thêm chữ `h`"*.

| Chặng | Mã `id` | Trang sách | Nội dung cốt lõi | Dạng bài trong Về Lâu Đài | Dạng bài trong Đối Kháng |
|---|---|---|---|---|---|
| **Chặng 6** | `vn_u2_s6` | `tr. 20, 25, 26, 29, 30`<br>+ Đọc `108, 111, 114` | 5 phụ âm ghép: `ch, nh, kh, th, tr` + đọc câu dài 2–3 vế | `vn_listen_letter`, `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word` | `vn_listen_letter`, `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word` |
| **Chặng 7** | `vn_u2_s7` | `tr. 22, 27, 28`<br>+ Đọc `109, 112, 113` | 3 phụ âm ghép: `gi, ph, qu` + **Luật `qu`** & phân biệt `gi/d` | `vn_blend_syllable`, `vn_spelling_rule`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word` | `vn_spelling_rule`, `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word` |
| **Chặng 8** | `vn_u2_s8` | `tr. 21, 23, 24`<br>+ Đọc `109–110` | **Cặp Chính Tả Vàng `g / gh` & `ng / ngh`** (tổng hợp cùng `c / k`) | `vn_spelling_rule`, `vn_blend_syllable`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word`, `vn_read_aloud` | `vn_spelling_rule`, `vn_blend_syllable`, `vn_word_to_pic`, `vn_pic_to_word` |
| **🏆 Kiểm tra 2** | `vn_u2_assess` | Tổng hợp `tr. 20–30, 108–114` | Kiểm tra 6 chuẩn đầu ra Học phần 2 + Vòng Ôn Bổ Sung màu cam | 10 câu cố định theo 6 hạng mục (kèm 1 câu `vn_read_aloud`) | *(Tổ hợp 5 mode đối kháng nhanh toàn Học phần 2)* |

---

## 2. Đặc tả Chi tiết Từng Chặng (Chặng 6 → Chặng 8)

---

### 🐾 CHẶNG 6: 5 Phụ âm Ghép Phổ biến `ch, nh, kh, th, tr` (`vn_u2_s6`)
- **Trang sách:** `tr. 20, 25, 26, 29, 30` + Luyện đọc `tr. 108, 111, 114`
- **Tỉ lệ ôn xoắn ốc (`reviewModes`):** 20% trộn ôn phụ âm đơn & luật `c / k` từ Học phần 1.
- **Số câu mặc định:** 8 câu | **Huy hiệu thưởng:** `🐾 Người Bạn Của Chữ Ghép`

#### Bảng Dữ liệu Đầy đủ (`tr. 20, 25, 26, 29, 30` & `tr. 108, 111, 114`)

| Chữ ghép | Trang | Âm đọc | Nguyên âm ghép được | Từ khóa & Đánh vần | Lưu ý sư phạm | Kho Luyện Đọc (`tr. 108, 111, 114`) |
|---|---|---|---|---|---|---|
| **`ch`** | `tr. 20`<br>Đọc `108` | `chờ` | `a, o, ô, ơ, e, ê, i, u, ư` | **chó**<br>`chờ-o-cho-sắc-chó` | Nhấn mạnh `c + h` dính thành 1 khối đỏ `[ch]` khi ghép | • **Tranh:** `chó xù`, `xe chỉ`<br>• **Từ:** `chú chó`, `che chở`, `chỗ ở`, `cha xứ`<br>• **Câu:** *Bé có chú chó xù.* / *Bố chở mẹ và bé đi chợ.* / *Bà đi chợ về có rổ cá to.* |
| **`nh`** | `tr. 25`<br>Đọc `111` | `nhờ` | `a, o, ô, ơ, e, ê, i, u, ư` | **nho**<br>`nhờ-o-nho` | Dễ nhớ bằng chùm nho tím; tránh đọc lẫn `nh` với `n` | • **Tranh:** `nha sĩ`, `nho đỏ`<br>• **Từ:** `nho nhỏ`, `nhè nhẹ`, `nhớ nhà`<br>• **Câu:** *Bé đi nhè nhẹ.* / *Nhà bé ở ngõ nhỏ.* / *Bố đi xa, bố nhớ nhà, bố nhớ mẹ và bé.* |
| **`kh`** | `tr. 26`<br>Đọc `111` | `khờ` | `a, o, ô, ơ, e, ê, i, u, ư` | **khỉ**<br>`khờ-i-khi-hỏi-khỉ` | Khác chữ `k` đơn: **`kh` ghép được với cả `a, o, ô, ơ, u, ư`** (`cá kho, lá khô`)! | • **Tranh:** `lá khô`, `chú khỉ`<br>• **Từ:** `khe khẽ`, `khổ sở`, `cá kho`<br>• **Câu:** *Bé vẽ chú khỉ.* / *Bé khệ nệ bê bó cỏ về cho bò.* / *Chị Nga kể cho bé nghe về kì nghỉ hè ở Sa Pa.* |
| **`th`** | `tr. 29`<br>Đọc `114` | `thờ` | `a, o, ô, ơ, e, ê, i, u, ư` | **thỏ**<br>`thờ-o-tho-hỏi-thỏ` | So sánh nhẹ `t` (`tủ`) vs `th` (`thỏ`) | • **Tranh:** `thợ nề`, `chú thỏ`<br>• **Từ:** `thơ ca`, `thủ thỉ`, `lá thư`, `sở thú`<br>• **Câu:** *Bé đi thi vẽ.* / *Nghỉ hè, mẹ cho bé đi sở thú ở thủ đô.* / *Ở sở thú có sư tử, có hổ và có cả khỉ.* / *Mẹ đi xa về, bé thủ thỉ: Mẹ à, bé nhớ mẹ!* |
| **`tr`** | `tr. 30`<br>Đọc `114` | `trờ` | `a, o, ô, ơ, e, ê, i, u, ư` | **tre**<br>`trờ-e-tre` | So sánh `tr` (`lá tre, cá trê`) với `ch` (`chú chó`) qua nghĩa tranh minh họa | • **Tranh:** `lá tre`, `cá trê`<br>• **Từ:** `nhà trẻ`, `nhà trọ`, `vũ trụ`, `pha trà`<br>• **Câu:** *Bố chở bé đi nhà trẻ, bố chớ đi trễ giờ.* |

#### Cơ chế bài tập nổi bật ở Chặng 6
- **`vn_blend_syllable`:** Mảnh phụ âm đầu hiện nguyên khối dính liền (`[ch]`, `[nh]`, `[kh]`, `[th]`, `[tr]`) màu đỏ để bé hiểu đây là **1 âm đầu thống nhất**.
- **`vn_word_to_pic` (Tự đọc – Chọn tranh):** Cặp gây nhiễu thú vị giữa `ch` và `tr` (`chó xù`, `lá tre`, `cá trê`, `chú khỉ`, `chú thỏ`, `nho đỏ`).
- **`vn_build_word`:** Điền từ vào câu ngắn tr. 108, 111, 114 (*"Bố chở mẹ và bé đi ___."* → `chợ / chờ / chó`; *"Ở sở thú có sư tử, có hổ và có cả ___."* → `khỉ / khế / khô`).

---

### 🎁 CHẶNG 7: 3 Phụ âm Ghép Đặc biệt `gi, ph, qu` & Luật `qu` (`vn_u2_s7`)
- **Trang sách:** `tr. 22, 27, 28` + Luyện đọc `tr. 109, 112, 113`
- **Tỉ lệ ôn xoắn ốc:** 20% trộn ôn `ch, nh, kh, th, tr`.
- **Số câu mặc định:** 8 câu | **Huy hiệu thưởng:** `🎁 Hiệp Sĩ Chợ Quê`

#### Bảng Dữ liệu Đầy đủ (`tr. 22, 27, 28` & `tr. 109, 112, 113`)

| Chữ ghép | Trang | Âm đọc | Nguyên âm ghép được | Từ khóa & Đánh vần | Luật / Lưu ý đặc biệt | Kho Luyện Đọc (`tr. 109, 112, 113`) |
|---|---|---|---|---|---|---|
| **`gi`** | `tr. 22`<br>Đọc `109` | `di` *(đánh vần: `gi-o-gio-sắc-gió`)* | `a, o, ô, ơ, e, ê, u, ư` | **gió**<br>`gi-o-gio-sắc-gió` | Không viết 2 chữ `i` liên tiếp (`gi` đứng riêng đã là `gi, gí, gì, gỉ, gĩ, gị`); phân biệt `gi` (`giỏ cá, cụ già`) với `g` (`gà gô`) | • **Tranh:** `giỏ cá`, `cụ già`<br>• **Từ:** `giã giò`, `giả da`, `giá đỗ`<br>• **Câu:** *Bà đi chợ về có giỏ cá rô.* / *Mẹ có rổ giá đỗ.* / *Bố và mẹ đi giỗ cụ.* |
| **`ph`** | `tr. 27`<br>Đọc `112` | `phờ` | `a, o, ô, ơ, e, ê, i, u, ư` | **phở**<br>`phờ-ơ-phơ-hỏi-phở` | Phân biệt với `p` đơn (`pa tê` vs `phở bò`, `cà phê`) | • **Tranh:** `phở bò`, `cà phê`<br>• **Từ:** `phố xá`, `phố cổ`, `pha lê`, `phi cơ`<br>• **Câu:** *Mẹ pha cà phê cho bố.* / *Mẹ và bé đi chợ ở phố cổ.* / *Ở phố cổ có nhà to kề nhà nhỏ.* |
| **`qu`** | `tr. 28`<br>Đọc `113` | `quờ` | `a, ơ, e, ê, y` | **quà**<br>`quờ-a-qua-huyền-quà` | **Khung xanh `tr. 28`:** *`qu` không ghép được với `o, ô, i`* (`q` trong tiếng Việt **luôn luôn đi cùng `u`** tạo thành `qu`, không bao giờ đứng 1 mình!) | • **Tranh:** `quả khế`, `tổ quạ`<br>• **Từ:** `quà quê`, `cá quả`, `chả quế`<br>• **Câu:** *Mẹ và bé đi chợ quê.* / *Mẹ đi chợ về có quà cho bé, có quả na, quả lê, quả đu đủ và có cả chả quế.* / *Bố mẹ cho bé đi qua đò để về quê.* / *Ở quê có bà, có dì ba và có cả bé Bo.* |

#### Điểm nhấn Sư phạm Chặng 7 — Mini-game Luật `qu` (`vn_spelling_rule`)
- Hiện bảng ghép `qu` + các nguyên âm: yêu cầu bé chọn nguyên âm hợp lệ (`a, e, ê, ơ, y`) và tránh bẫy nguyên âm cấm (`o, ô, i`) — ví dụ: `qu` + `à` = `quà`, `qu` + `ê` = `quê`, `qu` + `ý` = `quý` (chứ không viết `qui` trong sách này!).

---

### 🛡️ CHẶNG 8: Cặp Chính Tả Vàng `g / gh` & `ng / ngh` (`vn_u2_s8`)
- **Trang sách:** `tr. 21, 23, 24` + Luyện đọc `tr. 109–110`
- **Tỉ lệ ôn xoắn ốc:** 25% trộn ôn **`c / k`** (Chặng 3) để bé tổng hợp trọn bộ **Bộ Ba Luật Chính Tả `e, ê, i` của Tiếng Việt**!
- **Số câu mặc định:** 10 câu | **Huy hiệu thưởng:** `🛡️ Bậc Thầy Chính Tả Hoàng Gia`

#### Bảng Dữ liệu Đầy đủ (`tr. 21, 23, 24` & `tr. 109–110`)

| Chữ ghép | Trang | Âm đọc | Nguyên âm ghép được | Từ khóa & Đánh vần | Luật Khung Xanh trong sách | Kho Luyện Đọc (`tr. 109–110`) |
|---|---|---|---|---|---|---|
| **`gh`** | `tr. 21`<br>Đọc `109` | `gờ` | **`e, ê, i`** *(chỉ 3 chữ!)* | **ghế**<br>`gờ-ê-ghê-sắc-ghế` | **Khung xanh `tr. 21`:** *`gh` chỉ ghép được với `e, ê, i`* (đối lập với `g` `tr. 9`) | • **Tranh:** `ghế gỗ`, `ghi ta`<br>• **Từ:** `gồ ghề`, `ghế đá`<br>• **Câu:** *Ở bờ hồ có ghế đá.* / *Bà có ghế gỗ đã cũ kĩ.* / *Bé kê ghế cho bà.* |
| **`ng`** | `tr. 23`<br>Đọc `110` | `ngờ` | **`a, o, ô, ơ, u, ư`** | **ngô**<br>`ngờ-ô-ngô` | **Khung xanh `tr. 23`:** *`ng` không ghép được với `e, ê, i`* | • **Tranh:** `cá ngừ`, `bí ngô`<br>• **Từ:** `ngã ba`, `lá ngổ`, `ngu ngơ`, `bỡ ngỡ`<br>• **Câu:** *Mẹ ru bé ngủ.* / *Mẹ chở bé và chị Nga đi ra chợ.* |
| **`ngh`** | `tr. 24`<br>Đọc `110` | `ngờ` | **`e, ê, i`** *(chỉ 3 chữ!)* | **nghệ**<br>`ngờ-ê-nghê-nặng-nghệ` | **Khung xanh `tr. 24`:** *`ngh` chỉ ghép được với `e, ê, i`* | • **Tranh:** `củ nghệ`, `nghệ sĩ`<br>• **Từ:** `nghỉ hè`, `nghi ngờ`, `nghé tơ`<br>• **Câu:** *Ở bờ đê có chú nghé tơ.* / *Bố mẹ cho bé và chị Nga đi nghỉ hè ở Sa Pa.* / *Bà đi chợ về có giỏ cá, lá ngổ, củ sả, củ nghệ và có cả giò chả.* |

#### Bảng Tổng hợp Bộ Ba Luật Chính Tả `e, ê, i` cho Phá Bùa Phù Thủy (`vn_spelling_rule`)

| Gặp nguyên âm sau là… | Nhóm 1 (`c / k`) | Nhóm 2 (`g / gh`) | Nhóm 3 (`ng / ngh`) | Câu hỏi Phá Bùa mẫu |
|---|---|---|---|---|
| **`e, ê, i`** *(và `y` với `k`)* | Dùng **`k`** | Dùng **`gh`** | Dùng **`ngh`** | `_ế gỗ` (`gh`), `_i ta` (`gh`), `gồ _ề` (`gh`), `củ _ệ` (`ngh`), `_ỉ hè` (`ngh`), `_é tơ` (`ngh`), `_ệ gỗ` (`k`) |
| **`a, o, ô, ơ, u, ư`** | Dùng **`c`** | Dùng **`g`** | Dùng **`ng`** | `ghế _ỗ` (`g`), `_à gô` (`g`), `bí _ô` (`ng`), `cá _ừ` (`ng`), `_ã ba` (`ng`), `bé _ủ` (`ng`) |

> **Cặp câu kinh điển lấy trực tiếp từ sách (`tr. 109`):** **`ghế gỗ`** & **`gồ ghề`** — trong cùng một từ 2 tiếng có cả `g` lẫn `gh`! Rất tuyệt để làm câu trùm đánh bại Cô Phù Thủy 2 khiên!

---

## 3. 🏆 Cổng Kiểm Tra Học phần 2 (`vn_u2_assess`) & Vòng Ôn Bổ Sung

Nạp cố định **10 câu đại diện 6 chuẩn đầu ra Học phần 2** (tự động tạo vòng Ôn bổ sung màu cam cho hạng mục sai):

| Hạng mục (`assessmentCat`) | Chuẩn đầu ra cần đạt | Đề mẫu cố định (10 câu) | Đề Vòng Ôn Bổ Sung cam (nếu sai) |
|---|---|---|---|
| `vn2_digraph_id` | 1. Nhận diện & đọc đúng 11 phụ âm ghép (`tr. 20–30`) | • `vn_listen_letter`: tìm `nh` trong `[nh, ch, th, kh, ph]`<br>• `vn_listen_letter`: tìm `ngh` trong `[ng, ngh, gh, nh, kh]` | 2 câu: tìm `tr`, `qu` |
| `vn2_blend_chnh` | 2. Ghép & đọc từ nhóm `ch, nh, kh, th, tr` | • `vn_blend_syllable`: ghép `chó` (`ch + o + sắc`)<br>• `vn_word_to_pic`: đọc `chú thỏ` / `lá tre` chọn tranh | 2 câu: `nho đỏ`, `chú khỉ` |
| `vn2_blend_giphqu` | 3. Ghép & đọc từ nhóm `gi, ph, qu` + Luật `qu` | • `vn_word_to_pic`: đọc `quả khế` / `phở bò` chọn tranh<br>• `vn_spelling_rule`: chọn nguyên âm ghép được với `qu` (`a / o / ô / i`) | 2 câu: `giỏ cá`, `cà phê`, `quà quê` |
| `vn2_rule_ggh` | 4. Thành thạo cặp Chính tả `g / gh` (`tr. 9, 21`) | • `vn_spelling_rule`: `_ế gỗ` (`gh`) & `ghế _ỗ` (`g`) | 2 câu: `gồ _ề` (`gh`), `_à gô` (`g`) |
| `vn2_rule_ngngh` | 5. Thành thạo cặp Chính tả `ng / ngh` (`tr. 23–24`) | • `vn_spelling_rule`: `củ _ệ` (`ngh`) & `bí _ô` (`ng`) | 2 câu: `_ỉ hè` (`ngh`), `cá _ừ` (`ng`) |
| `vn2_oral_read` | 6. Đọc trơn câu dài chứa chữ ghép cùng Bố Mẹ (`tr. 108–114`) | • `vn_read_aloud`: *"Bố chở bé đi nhà trẻ, bố chớ đi trễ giờ."* & *"Bà đi chợ về có giỏ cá, lá ngổ, củ sả, củ nghệ và có cả giò chả."* | 1 thẻ đọc lại câu ngắn hơn: *"Bà có ghế gỗ đã cũ kĩ. Bé kê ghế cho bà."* |

---

## 4. Danh mục Hình Minh Họa (`vn-art.js`) bổ sung cho Phần 2

- **Dùng Emoji rõ nét:** `chó xù` 🐩, `nho đỏ` 🍇, `chú khỉ` 🐒, `chú thỏ` 🐇, `quà` 🎁, `gió` 🌬️, `cà phê` ☕, `ghế gỗ` 🪑, `ghi ta` 🎸, `bí ngô` 🎃, `ngô` 🌽, `cá` 🐟, `cụ già` 👴, `nha sĩ` 🦷, `sở thú` 🦁, `thư` ✉️.
- **Cần vẽ SVG riêng trong `vn-art.js`:**
  `pho_bowl` (`phở bò`), `bamboo_leaf` (`lá tre`), `catfish` (`cá trê`), `turmeric` (`củ nghệ`), `starfruit` (`quả khế`), `crow_nest` (`tổ quạ`), `calf_buffalo` (`chú nghé tơ`), `stone_bench` (`ghế đá`), `fish_basket` (`giỏ cá`), `spinning_wheel` (`xe chỉ`), `mason` (`thợ nề`), `dry_leaf` (`lá khô`).
