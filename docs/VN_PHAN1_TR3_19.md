# 🌱 TÀI LIỆU ĐẶC TẢ TIẾNG VIỆT — PHẦN 1 (HỌC PHẦN 1: CHẶNG 1 → CHẶNG 5)

**Nguồn tham chiếu:** `tap danh van tieng viet.pdf` (*Tập Đánh Vần Tiếng Việt*, Thanh Hương, NXB Hà Nội 2026)  
**Phạm vi trang sách:** `tr. 3–19` *(Bảng chữ cái, 5 Dấu thanh, 10 Nguyên âm có dấu, 15 Phụ âm đơn `b → x`)* + **Luyện đọc đi kèm** `tr. 101–108, 112` *(kèm làm quen `p`)*  
**File code dữ liệu tương ứng:** `js/vn/vn-data-p1.js`  
**Kiến trúc lõi tham chiếu:** `docs/KIEN_TRUC_TIENG_VIET.md`

---

## 1. Tổng quan Học phần 1 & Bản đồ 5 Chặng + Cổng Kiểm Tra

Học phần 1 xây dựng toàn bộ **nền móng giải mã chữ Việt** cho bé 4–6 tuổi: nhận mặt 12 nguyên âm + 5 dấu thanh, ghép thành thạo 15 phụ âm đơn (+ làm quen `p`), nắm vững luật chính tả vàng đầu tiên **`c / k`**, và **đọc được ngay những câu ngắn đầu tiên** bằng cách lồng Phần II Luyện Đọc (`tr. 101–108, 112`) vào cuối mỗi chặng.

| Chặng | Mã `id` | Trang sách | Nội dung cốt lõi | Dạng bài trong Về Lâu Đài | Dạng bài trong Đối Kháng |
|---|---|---|---|---|---|
| **Chặng 1** | `vn_u1_s1` | `tr. 3–4` | 12 Nguyên âm, 5 Dấu thanh (khuôn mặt mẹo nhớ) & 10 Nguyên âm có dấu | `vn_listen_letter`, `vn_tone_match` | `vn_listen_letter`, `vn_tone_match` |
| **Chặng 2** | `vn_u1_s2` | `tr. 5–8`<br>+ Đọc `101–102` | Phụ âm `b, c, d, đ` + Đọc câu đầu tiên (*Bà bế bé Bi, Bò bê có bó cỏ*) | `vn_listen_letter`, `vn_tone_match`, `vn_blend_syllable`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word` | `vn_listen_letter`, `vn_tone_match`, `vn_blend_syllable`, `vn_word_to_pic`, `vn_pic_to_word` |
| **Chặng 3** | `vn_u1_s3` | `tr. 9–12`<br>+ Đọc `103–104` | Phụ âm `g, h, k, l` + **Luật chính tả `c / k`** + phân biệt `g` không đi `e, ê, i` | `vn_blend_syllable`, `vn_spelling_rule`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word` | `vn_spelling_rule`, `vn_tone_match`, `vn_blend_syllable`, `vn_word_to_pic`, `vn_pic_to_word` |
| **Chặng 4** | `vn_u1_s4` | `tr. 13–16`<br>+ Đọc `105–106` | Phụ âm `m, n, r, s` (phân biệt cặp dễ nhầm `m/n`, đọc câu 2 vế) | `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word` | `vn_listen_letter`, `vn_tone_match`, `vn_blend_syllable`, `vn_word_to_pic`, `vn_pic_to_word` |
| **Chặng 5** | `vn_u1_s5` | `tr. 17–19`<br>+ Đọc `107–108, 112` | Phụ âm `t, v, x` + làm quen `p` (*pin, pa tê, Sa Pa*) | `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word`, `vn_read_aloud` | `vn_listen_letter`, `vn_tone_match`, `vn_blend_syllable`, `vn_word_to_pic`, `vn_pic_to_word` |
| **🏆 Kiểm tra 1** | `vn_u1_assess` | Tổng hợp `tr. 3–19, 101–108` | Kiểm tra 6 chuẩn đầu ra Học phần 1 + Vòng Ôn Bổ Sung màu cam | 10 câu cố định theo 6 hạng mục (kèm 1 câu `vn_read_aloud`) | *(Tổ hợp 5 mode đối kháng nhanh toàn Học phần 1)* |

---

## 2. Cơ sở Dữ liệu Gốc Trang 3–4 (Chặng 1: `vn_u1_s1`)

### A. Bảng 29 Chữ cái & Hình đại diện (`tr. 3`)
*Lưu ý: 11 chữ ghép ở 2 hàng cuối trang 3 sẽ học chính thức ở Phần 2 (`tr. 20–30`). Ở Chặng 1, tập trung vào **12 nguyên âm** và giới thiệu tổng quan bảng chữ cái.*

- **12 Nguyên âm (Xanh dương):**
  `a` (cốc/ca) • `ă` (bé ăn) • `â` (ấm trà) • `e` (em bé) • `ê` (con bê) • `i` (viên bi) • `o` (cái lọ) • `ô` (ô tô) • `ơ` (cái nơ) • `u` (nụ hoa) • `ư` (sư tử) • `y` (y tá)
- **17 Phụ âm đơn (Đỏ hồng — mở khóa dần từ Chặng 2 → Chặng 5):**
  `b` (bò) • `c` (cá) • `d` (dê) • `đ` (đỗ) • `g` (gà) • `h` (hổ) • `k` (kẹo) • `l` (lê) • `m` (me) • `n` (na) • `p` (pin) • `q` (quạ) • `r` (rổ) • `s` (su su) • `t` (tủ) • `v` (ve) • `x` (xô)

### B. 5 Dấu thanh & Mẹo nhớ Khuôn mặt (`tr. 4`)

| Dấu thanh | Ký hiệu | Màu chuẩn sách | Bộ phận trên khuôn mặt (`tr. 4`) | Câu thần chú (`tr. 4`) | Ví dụ 6 nguyên âm minh họa |
|---|---|---|---|---|---|
| **Không dấu (Ngang)** | `—` | Hồng mận `#C0267D` | *(Khuôn mặt bình thường)* | Không đội mũ dấu | `i, u, ư, y, o, ô, ơ, a, e, ê` |
| **Dấu Sắc** | `´` | Cam đất `#C2590A` | Lông mày xiên lên (trái) | **sắc dọc** | `í, ú, ý, ó, á, é` |
| **Dấu Huyền** | `` ` `` | Xanh dương `#3B82F6` | Lông mày xiên xuống (phải) | **huyền ngang** | `ì, ù, ỳ, ò, à, è` |
| **Dấu Hỏi** | `̉` | Xanh lá `#4D7C0F` | Chiếc mũi cong nhỏ | **hỏi đứng** | `ỉ, ủ, ỷ, ỏ, ả, ẻ` |
| **Dấu Ngã** | `˜` | Vàng đậm `#CA8A04` | Miệng cười lượn sóng | **ngã nằm** | `ĩ, ũ, ỹ, õ, ã, ẽ` |
| **Dấu Nặng** | `.` | Xám xanh `#475569` | Đôi mắt tròn xoe | **nặng tròn** | `ị, ụ, ỵ, ọ, ạ, ẹ` |

### C. Bảng 10 Nguyên âm có dấu thanh (`tr. 4` — Nòng cốt vần xuôi)
10 nguyên âm đứng mở (không gồm `ă, â` vì 2 chữ này luôn cần âm cuối):
- `i`: `i, í, ì, ỉ, ĩ, ị`
- `u`: `u, ú, ù, ủ, ũ, ụ`
- `ư`: `ư, ứ, ừ, ử, ữ, ự`
- `y`: `y, ý, ỳ, ỷ, ỹ, ỵ`
- `o`: `o, ó, ò, ỏ, õ, ọ`
- `ô`: `ô, ố, ồ, ổ, ỗ, ộ`
- `ơ`: `ơ, ớ, ờ, ở, ỡ, ợ`
- `a`: `a, á, à, ả, ã, ạ`
- `e`: `e, é, è, ẻ, ẽ, ẹ`
- `ê`: `ê, ế, ề, ể, ễ, ệ`

### D. Thiết kế Câu hỏi Chặng 1 (`vn_u1_s1` — 8 câu mặc định)
1. **Nhận mặt cặp nguyên âm dễ nhầm (`vn_listen_letter`):** Cụm `a / ă / â`, cụm `o / ô / ơ`, cụm `e / ê`, cụm `u / ư`, cụm `i / y`. Loa đọc âm → bé chạm thẻ chữ.
2. **Mẹo khuôn mặt 5 Dấu thanh (`vn_tone_match` — biến thể `face_hint`):** Hiện khuôn mặt SVG (`tr. 4`) phát sáng đúng bộ phận (vd: chiếc mũi = dấu hỏi, miệng sóng = dấu ngã, mắt tròn = dấu nặng) + loa đọc tên dấu → bé chọn đúng mũ dấu thanh.
3. **Đội mũ dấu lên 10 nguyên âm (`vn_tone_match`):** Hiện nguyên âm `a` / `o` / `ô` / `e` / `i` + loa đọc *"á"*, *"ò"*, *"ổ"*, *"ẹ"* → bé chọn đúng mũ dấu thanh đội lên chữ!

---

## 3. Đặc tả Chi tiết Từng Chặng Phụ âm đơn (Chặng 2 → Chặng 5)

---

### 🌿 CHẶNG 2: Cụm Phụ âm Mở đầu `b, c, d, đ` + Đọc Câu Đầu Tiên (`vn_u1_s2`)
- **Trang sách:** `tr. 5–8` + Luyện đọc `tr. 101–102`
- **Tỉ lệ ôn xoắn ốc (`reviewModes`):** 20% trộn ôn 1–2 câu dấu thanh/nguyên âm từ Chặng 1.
- **Số câu mặc định:** 8 câu | **Huy hiệu thưởng:** `🌱 Hiệp Sĩ Đánh Vần Đầu Tiên`

#### Bảng Dữ liệu Đầy đủ (`tr. 5–8` & `tr. 101–102`)

| Chữ | Trang | Âm đọc | Nguyên âm ghép được | Từ khóa & Đánh vần (`tr. 5–8`) | Luật / Lưu ý đặc biệt | Kho Luyện Đọc (`tr. 101–102`) |
|---|---|---|---|---|---|---|
| **`b`** | `tr. 5`<br>Đọc `101` | `bờ` | `a, o, ô, ơ, e, ê, i, u, ư` | **bò**<br>`bờ-o-bo-huyền-bò` | Ghép đủ 6 thanh × 9 nguyên âm | • **Tranh:** `bé bi`, `bò bê`<br>• **Từ:** `bà ba`, `be bé`, `bề bề`<br>• **Câu:** *Bà bế bé.* / *Bà bế bé Bi.* / *Bố bế bé Bo.* |
| **`c`** | `tr. 6`<br>Đọc `101` | `cờ` | `a, o, ô, ơ, u, ư` | **cá**<br>`cờ-a-ca-sắc-cá` | **Khung xanh `tr. 6`:** *Phụ âm `c` không ghép được với `e, ê, i, y`* | • **Tranh:** `cá cờ`, `cổ cò`<br>• **Từ:** `cụ cố`, `bể cá`, `bó cỏ`<br>• **Câu:** *Bò bê có bó cỏ.* / *Cô có cờ, bé có bi.* / *Bố bế cả Bi và Bo.* |
| **`d`** | `tr. 7`<br>Đọc `102` | `dờ` | `a, o, ô, ơ, e, ê, i, u, ư` | **dê**<br>`dờ-ê-dê` | Phân biệt trực quan nét thẳng không gạch ngang của `d` với `đ` | • **Tranh:** `da dê`, `ô dù`<br>• **Từ:** `da bò`, `dê dễ`, `e dè`<br>• **Câu:** *Dì Ba bế bé.* / *Bà dỗ bé.* / *Bò, dê có ba bó cỏ.* |
| **`đ`** | `tr. 8`<br>Đọc `102` | `đờ` | `a, o, ô, ơ, e, ê, i, u, ư` | **đỗ**<br>`đờ-ô-đô-ngã-đỗ` | **Bỏ trống đúng sách `tr. 8`:** hàng `đi` chỉ dùng `đi` (lọc bỏ ô nhạy cảm); hàng `đu` bỏ `đù, đụ` | • **Tranh:** `đu đủ`, `bí đỏ`<br>• **Từ:** `đo đỏ`, `đi đò`, `bờ đê`, `đi bộ`<br>• **Câu:** *Bé đi bộ.* / *Dì ba đi đò.* / *Ở bờ đê có dế.* |

#### Cơ chế bài tập nổi bật ở Chặng 2
- **`vn_blend_syllable`:** Lắp `[b] + [o] + [huyền] = bò`, `[c] + [a] + [sắc] = cá`, `[d] + [ê] = dê`, `[đ] + [ô] + [ngã] = đỗ`.
- **`vn_word_to_pic` (Tự đọc – Chọn tranh):** Hiện **`cá cờ`**, **`bò bê`**, **`đu đủ`**, **`bí đỏ`**, **`ô dù`** → bé tự đánh vần không có tiếng đọc sẵn rồi chọn đúng tranh!
- **`vn_build_word`:** Điền 1 tiếng vào câu cực gần gũi: *"Bà ___ bé Bi."* (`bế / bò / bó`), *"Bò bê có bó ___."* (`cỏ / cá / cổ`), *"Ở bờ đê có ___."* (`dế / dê / đỗ`).

---

### 🌻 CHẶNG 3: Cụm `g, h, k, l` & Luật Chính Tả Vàng `c / k` (`vn_u1_s3`)
- **Trang sách:** `tr. 9–12` + Luyện đọc `tr. 103–104`
- **Tỉ lệ ôn xoắn ốc:** 20% trộn ôn `b, c, d, đ`.
- **Số câu mặc định:** 8 câu | **Huy hiệu thưởng:** `🛡️ Thủ Lĩnh Luật C – K`

#### Bảng Dữ liệu Đầy đủ (`tr. 9–12` & `tr. 103–104`)

| Chữ | Trang | Âm đọc | Nguyên âm ghép được | Từ khóa & Đánh vần (`tr. 9–12`) | Luật / Lưu ý đặc biệt | Kho Luyện Đọc (`tr. 103–104`) |
|---|---|---|---|---|---|---|
| **`g`** | `tr. 9`<br>Đọc `103` | `gờ` | `a, o, ô, ơ, u, ư` | **gà**<br>`gờ-a-ga-huyền-gà` | **Khung xanh `tr. 9`:** *Phụ âm `g` không ghép được với `e, ê, i, y`* | • **Tranh:** `gà gô`, `ổ gà`<br>• **Từ:** `gỗ gụ`, `gà đẻ`<br>• **Câu:** *Gà gô đi bộ ở bờ đê.* / *Dì Ba có ổ gà đẻ.* |
| **`h`** | `tr. 10`<br>Đọc `103` | `hờ` | `a, o, ô, ơ, e, ê, i, u, ư` | **hổ**<br>`hờ-ô-hô-hỏi-hổ` | Đủ 9 nguyên âm × 6 thanh | • **Tranh:** `hồ cá`, `hổ dữ`<br>• **Từ:** `ha ha`, `hi hi`, `he hé`, `hả hê`<br>• **Câu:** *Bé bị ho.* / *Ở bờ đê có hồ cá.* |
| **`k`** | `tr. 11`<br>Đọc `104` | `ca` | `e, ê, i, y` | **kẻ**<br>`ca-e-ke-hỏi-kẻ` | **Khung xanh `tr. 11`:** *`k` không ghép được với `a, o, ô, ơ`* (chỉ đi `e, ê, i, y`!) | • **Tranh:** `ê ke`, `kệ gỗ`<br>• **Từ:** `cũ kĩ`, `cù kì`, `kì đà`<br>• **Câu:** *Ở hồ có cá đỏ kì lạ.* / *Bố có kệ gỗ đã cũ kĩ.* |
| **`l`** | `tr. 12`<br>Đọc `104` | `lờ` | `a, o, ô, ơ, e, ê, i, u, ư, y` | **lê**<br>`lờ-ê-lê` | Ghép được cả 10 nguyên âm (kèm `y`: `ly, lý, lỳ…`) | • **Tranh:** `lá cờ`, `lọ cà`<br>• **Từ:** `lá đa`, `lơ là`, `lá hẹ`, `lề hè`<br>• **Câu:** *Bé có lá cờ.* / *Bé la cà ở bờ đê.* / *Bà có lọ cà.* |

#### Điểm nhấn Sư phạm Chặng 3 — Mini-game `vn_spelling_rule` (Luật `c / k`)
- **Màn đấu Phù Thủy đặc trưng:** Hiện tiếng khuyết phụ âm đầu kèm tranh, bé chỉ chọn **`c`** hoặc **`k`**:
  - Đi với `k` (`e, ê, i, y`): `ê _e` (`ê ke`), `_ệ gỗ` (`kệ gỗ`), `cũ _ĩ` (`cũ kĩ`), `_ì đà` (`kì đà`), `_ẻ` (`kẻ`).
  - Đi với `c` (`a, o, ô, ơ, u, ư`): `_á cờ` (`cá cờ`), `_ổ cò` (`cổ cò`), `_ó cỏ` (`bó cỏ`), `_ũ kĩ` (`cũ kĩ` — câu kép siêu hay: 1 từ dùng cả `c` lẫn `k`!).
- Nhắc câu nhớ vui bằng giọng đọc: *"Chữ `k` chỉ chơi thân với `e, ê, i, y`; còn `a, o, ô, ơ, u, ư` thì đi với chữ `c` nhé!"*

---

### 🌼 CHẶNG 4: Cụm Phụ âm Quen thuộc `m, n, r, s` (`vn_u1_s4`)
- **Trang sách:** `tr. 13–16` + Luyện đọc `tr. 105–106`
- **Tỉ lệ ôn xoắn ốc:** 20% trộn ôn `g, h, k, l` & luật `c / k`.
- **Số câu mặc định:** 8 câu | **Huy hiệu thưởng:** `🌼 Thám Hiểm Gia Đình & Thiên Nhiên`

#### Bảng Dữ liệu Đầy đủ (`tr. 13–16` & `tr. 105–106`)

| Chữ | Trang | Âm đọc | Nguyên âm ghép được | Từ khóa & Đánh vần (`tr. 13–16`) | Lưu ý sư phạm | Kho Luyện Đọc (`tr. 105–106`) |
|---|---|---|---|---|---|---|
| **`m`** | `tr. 13`<br>Đọc `105` | `mờ` | `a, o, ô, ơ, e, ê, i, u, y` | **mẹ**<br>`mờ-e-me-nặng-mẹ` | Phân biệt trực quan 3 chân của **`m`** với 2 chân của **`n`** | • **Tranh:** `bố mẹ`, `lá me`<br>• **Từ:** `ba má`, `bó mạ`, `cá mè`<br>• **Câu:** *Mẹ bế bé.* / *Mẹ có cá mè, bé có cá cờ.* |
| **`n`** | `tr. 14`<br>Đọc `105` | `nờ` | `a, o, ô, ơ, e, ê, i, u, ư` | **na**<br>`nờ-a-na` | Tránh nhầm phát âm `n / l` ở trẻ miền Bắc (cho phép nghe rõ `lê / na`, `lọ / nơ`) | • **Tranh:** `nơ đỏ`, `ca nô`<br>• **Từ:** `no nê`, `na ná`, `mũ nỉ`<br>• **Câu:** *Bé có nơ đỏ.* / *Bố đi ca nô, mẹ bế bé đi bộ.* / *Mẹ có mũ nỉ.* |
| **`r`** | `tr. 15`<br>Đọc `106` | `rờ` | `a, o, ô, ơ, e, ê, i, u, ư` | **rổ**<br>`rờ-ô-rô-hỏi-rổ` | Từ vựng siêu gần gũi với bé (`rổ rá, cá rô, bộ rễ`) | • **Tranh:** `cá rô`, `rổ rá`<br>• **Từ:** `bó rạ`, `bộ rễ`<br>• **Câu:** *Mẹ có cá rô.* / *Bố bế bé ra bờ đê.* / *Ở hồ có cá rô, có cả cá cờ.* |
| **`s`** | `tr. 16`<br>Đọc `106` | `sờ` | `a, o, ô, ơ, e, ê, i, u, ư, y` | **su su**<br>`sờ-u-su` | Đủ 10 nguyên âm kể cả `y` (`sy, sý, sỳ, sỷ, sỹ, sỵ`) | • **Tranh:** `su su`, `củ sả`<br>• **Từ:** `se sẻ`, `sĩ số`, `sổ đỏ`, `lo sợ`<br>• **Câu:** *Mẹ có rổ su su.* / *Bé có sô cô la.* |

---

### 🌸 CHẶNG 5: Hoàn tất Phụ âm đơn `t, v, x` (+ Làm quen `p`) (`vn_u1_s5`)
- **Trang sách:** `tr. 17–19` + Luyện đọc `tr. 107–108, 112`
- **Tỉ lệ ôn xoắn ốc:** 25% trộn ôn toàn bộ phụ âm đơn `b → s`.
- **Số câu mặc định:** 10 câu | **Huy hiệu thưởng:** `🌸 Quán Quân 16 Phụ Âm Đơn`

#### Bảng Dữ liệu Đầy đủ (`tr. 17–19` & `tr. 107–108, 112`)

| Chữ | Trang | Âm đọc | Nguyên âm ghép được | Từ khóa & Đánh vần (`tr. 17–19`) | Lưu ý sư phạm | Kho Luyện Đọc (`tr. 107–108, 112`) |
|---|---|---|---|---|---|---|
| **`t`** | `tr. 17`<br>Đọc `107` | `tờ` | `a, o, ô, ơ, e, ê, i, u, ư, y` | **tủ**<br>`tờ-u-tu-hỏi-tủ` | Đủ 10 nguyên âm kể cả `y` | • **Tranh:** `củ từ`, `sư tử`<br>• **Từ:** `ti hí`, `tỉ tê`, `tu hú`, `tủ gỗ`<br>• **Câu:** *Bé có bể cá bé tí.* / *Mẹ có tủ gỗ to.* / *Bố có tủ gỗ bé.* |
| **`v`** | `tr. 18`<br>Đọc `107` | `vờ` | `a, o, ô, ơ, e, ê, i, u, ư, y` | **ve**<br>`vờ-e-ve` | Đủ 10 nguyên âm kể cả `y` | • **Tranh:** `vỏ sò`, `tò vò`<br>• **Từ:** `ve ve`, `hè về`, `vù vù`, `vé số`<br>• **Câu:** *Bé vẽ sư tử.* / *Ve ve, hè về.* / *Bố có tờ vé số.* |
| **`x`** | `tr. 19`<br>Đọc `108` | `xờ` | `a, o, ô, ơ, e, ê, i, u, ư` | **xô**<br>`xờ-ô-xô` | Phân biệt với `s` (Chặng 4) qua cặp tranh `su su` vs `xe bò / xô` | • **Tranh:** `lì xì`, `xe bò`<br>• **Từ:** `xa xa`, `xe cộ`, `lò xo`, `xa lạ`<br>• **Câu:** *Bố có xe đã cũ.* / *Xa xa có tổ tò vò.* |
| **`p`** *(làm quen)* | Đọc `112` | `pờ` | Từ mượn quen thuộc (`a, i, ô`) | **pa tê / pin** (`tr. 112`) | Sách không dành trang bảng riêng cho `p` ở Phần I vì hiếm gặp đầu tiếng thuần Việt, nhưng đưa vào Phần II `tr. 112` | • **Tranh:** `pin`, `pa tê`, `Sa Pa`<br>• **Câu:** *Pí pa pí pô, bé đi ô tô.* |

---

## 4. 🏆 Cổng Kiểm Tra Học phần 1 (`vn_u1_assess`) & Vòng Ôn Bổ Sung

Tương tự `u1_assess` của Toán Math K, Cổng Kiểm Tra Học phần 1 nạp cố định **10 câu đại diện cho 6 chuẩn đầu ra** (không Phù Thủy, không trộn ngẫu nhiên). Nếu bé làm sai bất kỳ hạng mục nào, hệ thống tự động gom vào `assessmentWeakSet` và mở nút cam **"🟠 Làm vòng Ôn Bổ Sung (chỉ các phần vừa sai)"** tại màn hình tổng kết!

| Hạng mục (`assessmentCat`) | Chuẩn đầu ra cần đạt | Đề mẫu cố định (10 câu) | Đề Vòng Ôn Bổ Sung cam (nếu sai) |
|---|---|---|---|
| `vn1_vowels_tones` | 1. Nhận biết 12 Nguyên âm & 5 Dấu thanh (`tr. 3–4`) | • `vn_listen_letter`: phân biệt `ă / â / a` hoặc `ô / ơ / o`<br>• `vn_tone_match`: đội đúng dấu hỏi/ngã lên nguyên âm (`ỏ / õ`) | 2 câu: khuôn mặt 5 dấu thanh + nghe phân biệt `u/ư`, `e/ê` |
| `vn1_blend_bcd` | 2. Ghép & đánh vần cụm `b, c, d, đ` (`tr. 5–8`) | • `vn_blend_syllable`: ghép `đỗ` (`đ + ô + ngã`)<br>• `vn_tone_match`: `bò` (`b + o + huyền`) | 2 câu ghép `bà / cá / dê / đi` |
| `vn1_rule_ck` | 3. Vận dụng đúng Luật chính tả `c / k` (`tr. 6, 11`) | • `vn_spelling_rule`: `_ệ gỗ` (`kệ gỗ`)<br>• `vn_spelling_rule`: `_á cờ` (`cá cờ`) | 2 câu: `ê _e` (`k`) và `_ổ cò` (`c`) |
| `vn1_blend_ghlm` | 4. Ghép & đọc từ cụm `g, h, l, m, n, r, s` (`tr. 9–16`) | • `vn_word_to_pic`: đọc `hổ dữ` hoặc `rổ rá` chọn tranh<br>• `vn_pic_to_word`: nhìn tranh `ca nô` / `lá cờ` chọn chữ | 2 câu: `gà gô`, `su su`, `nơ đỏ` |
| `vn1_blend_tvx` | 5. Đọc từ & xếp câu cụm `t, v, x, p` (`tr. 17–19, 112`) | • `vn_build_word`: xếp từ `sư` + `tử` hoặc điền câu *"Ve ve, hè ___."* (`về`) | 2 câu: `vỏ sò`, `xe bò`, `pa tê` |
| `vn1_oral_read` | 6. Đọc thành tiếng câu ngắn cùng Bố Mẹ (`tr. 101–108`) | • `vn_read_aloud`: *"Ở hồ có cá rô, có cả cá cờ."* & *"Bố đi ca nô, mẹ bế bé đi bộ."* | 1 thẻ đọc lại câu ngắn dễ hơn: *"Bà bế bé Bi. Bò bê có bó cỏ."* |

---

## 5. Danh mục Hình Minh Họa (`vn-art.js`) cần chuẩn bị cho Phần 1

- **Dùng Emoji rõ nét (sẵn có):** `bò` 🐄, `cá` 🐟, `dê` 🐐, `gà` 🐓, `hổ` 🐯, `lê` 🍐, `ô dù` ☂️, `bí đỏ` 🎃, `ô tô` 🚗, `ca nô` 🚤, `nơ đỏ` 🎀, `sư tử` 🦁, `vỏ sò` 🐚, `pin` 🔋, `sô cô la` 🍫, `lá đa/me` 🌿, `ê ke` 📐, `xô` 🪣, `tủ` 🗄️, `lì xì` 🧧, `bố mẹ` 👪.
- **Cần vẽ SVG riêng siêu dễ thương trong `vn-art.js`:**
  1. `tone_face_svg` — Khuôn mặt Mẹo nhớ 5 Dấu thanh (`tr. 4`, hỗ trợ làm sáng từng bộ phận!).
  2. `cow_calf` (`bò bê`), `flag_vn` (`lá cờ`), `pod_bean` (`hạt đỗ`), `papaya` (`đu đủ`), `stork` (`con cò`), `bundle_grass` (`bó cỏ`), `custard_apple` (`quả na`), `woven_basket` (`rổ rá`), `chayote` (`su su`), `lemongrass` (`củ sả`), `cicada` (`con ve`), `wasp` (`tò vò`), `wood_shelf` (`kệ gỗ`), `fish_tank` (`bể cá`), `grandma_baby` (`bà bế bé`).
