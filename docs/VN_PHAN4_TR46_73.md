# 🌈 TÀI LIỆU ĐẶC TẢ TIẾNG VIỆT — PHẦN 4 (HỌC PHẦN 3B: VẦN ĐÓNG 2 CHỮ CÁI `tr. 46–73`)

**Nguồn tham chiếu:** `tap danh van tieng viet.pdf` (*Tập Đánh Vần Tiếng Việt*, Thanh Hương, NXB Hà Nội 2026)  
**Phạm vi trang sách:** `tr. 46–73` *(62 vần đóng 2 chữ cái chia theo 8 âm cuối: `n, m, c, t, p, ch, nh, ng`)*  
**File code dữ liệu tương ứng:** `js/vn/vn-data-p4.js`  
**Kiến trúc lõi tham chiếu:** `docs/KIEN_TRUC_TIENG_VIET.md`

---

## 1. Tổng quan Phần 4 (Học phần 3B) & Luật Vàng Âm Cuối Tắc

Đây là khối kiến thức cốt lõi nhất để trẻ đọc được **80% tiếng Việt đời sống**. Điểm sáng sư phạm của cuốn sách là xếp các vần theo **nhóm âm cuối** để trẻ nhìn ra ngay **2 quy luật cực lớn**:

1. **Nhóm Âm Cuối Vang (`n, m, nh, ng`) — ĐỦ 6 DẤU THANH:** Âm kết thúc ngân được bằng mũi (`an → án, àn, ản, ãn, ạn`).
2. **Nhóm Âm Cuối Tắc (`c, t, p, ch`) — CHỈ CÓ 2 DẤU SẮC (`´`) VÀ NẶNG (`.`):** Âm kết thúc ngắt đột ngột nên không bao giờ đi với thanh ngang, huyền, hỏi, ngã (`ác/ạc`, `át/ạt`, `áp/ạp`, `ách/ạch`)!

| Chặng | Mã `id` | Trang sách | Nội dung cốt lõi | Dạng bài trong Về Lâu Đài | Dạng bài trong Đối Kháng |
|---|---|---|---|---|---|
| **Chặng 11** | `vn_u3_s11` | `tr. 46–55` | 20 vần đóng vang đuôi **`n`** (`an..un`) & **`m`** (`am..um`) — đủ 6 dấu thanh | `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word` | `vn_listen_letter`, `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word` |
| **Chặng 12** | `vn_u3_s12` | `tr. 56–65` | 29 vần đóng tắc đuôi **`c, t, p`** — **Luật 2 dấu (chỉ Sắc & Nặng!)** | `vn_spelling_rule`, `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word` | `vn_spelling_rule`, `vn_tone_match`, `vn_blend_syllable`, `vn_word_to_pic`, `vn_pic_to_word` |
| **Chặng 13** | `vn_u3_s13` | `tr. 66–73` | 13 vần đóng đuôi ghép **`ch`** *(2 dấu)*, **`nh`** *(6 dấu)* & **`ng`** *(6 dấu)* | `vn_spelling_rule`, `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word` | `vn_spelling_rule`, `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word` |
| **🏆 Kiểm tra 3** | `vn_u3_assess` | Tổng hợp `tr. 31, 33–73, 115–123` | Kiểm tra 7 chuẩn đầu ra toàn Học phần 3 (Vần Mở + Vần Đóng) + Vòng Ôn Bổ Sung cam | 12 câu cố định theo 7 hạng mục (kèm 1 câu `vn_read_aloud`) | *(Tổ hợp 5 mode đối kháng nhanh toàn Học phần 3)* |

---

## 2. Đặc tả Chi tiết Chặng 11: Vần Đóng Vang Đuôi `n, m` (`vn_u3_s11`)

- **Trang sách:** `tr. 46–55` (20 vần, đủ 6 thanh)
- **Tỉ lệ ôn xoắn ốc (`reviewModes`):** 20% trộn ôn vần mở Chặng 9–10.
- **Số câu mặc định:** 10 câu | **Huy hiệu thưởng:** `🎵 Chiến Binh Âm Vang N – M`

### A. Nhóm Đuôi `n` (`tr. 46–50` — 10 vần)

| Vần | Trang | Từ khóa tranh sách | Tiếng tiêu biểu chọn lọc từ bảng sách | Câu ngắn luyện đọc gợi ý |
|---|---|---|---|---|
| **`an`** | `46, 47` | `cái bàn` | `ban, đan, lan, than, bán, rán, bàn, sàn, tràn, bản, nhẵn, bạn` | *Cái bàn gỗ mới.* / *Bạn Lan ở nhà.* |
| **`ăn`** | `46, 47` | `con rắn` | `chăn, khăn, lăn, trăn, bắn, chắn, rắn, dằn, ngắn, sẵn, dặn, mặn, nặn` | *Con rắn bò qua bãi cỏ.* / *Mẹ đan khăn len.* |
| **`ân`** | `46, 47` | `quạt trần` | `cân, chân, dân, gần, sân, vân,ấn, cấn, phấn, trần, bẩn, cẩn, nhẫn, bận, giận` | *Quạt trần quay vù vù.* / *Bé chơi ở sân.* |
| **`en`** | `46, 48` | `áo len` | `đen, hen, len, men, xen, bén, chén, đèn, kèn, rèn, bẽn, nhẹn, thẹn` | *Mẹ mua áo len đỏ.* / *Cái đèn sáng quá.* |
| **`ên`** | `46, 48` | `cây nến` | `bên, lên, nên, tên, bến, đến, mến, nến, bền, nền, rền, nhện` | *Cây nến đỏ lung linh.* / *Con nhện giăng tơ.* |
| **`in`** | `46, 48` | `chuối chín` | `tin, xin, chín, kín, tín, nhìn, thìn, chỉn, mịn, vịn` | *Nải chuối chín vàng.* / *Bé nhìn bầu trời.* |
| **`on`** | `46, 49` | `thỏi son` | `con, lon, non, son, bón, đón, món, nón, còn, hòn, mòn, tròn, chọn, dọn, gọn` | *Mẹ có thỏi son đỏ.* / *Bé dọn bàn gọn gàng.* |
| **`ôn`** | `46, 49` | `ôn bài` | `côn, chôn, khôn, bốn, trốn, bồn, chồn, ồn, tổn, hỗn, bộn, trộn, rộn` | *Bé ngồi ôn bài.* / *Bốn chú gà con.* |
| **`ơn`** | `46, 49` | `con lợn` | `cơn, đơn, hơn, sơn, trơn, lớn, đờn, sờn, vờn, giỡn, lợn, trợn` | *Con lợn hồng béo tròn.* / *Cơn mưa rào đã tạnh.* |
| **`un`** | `46, 50` | `con giun` | `đun, giun, phun, vun, bún, nhún, cùn, bùn, hùn, lùn, mủn, củn, vụn` | *Con giun đất bò chậm.* / *Mẹ mua bún chả.* |

### B. Nhóm Đuôi `m` (`tr. 51–55` — 10 vần)

| Vần | Trang | Từ khóa tranh sách | Tiếng tiêu biểu chọn lọc từ bảng sách | Câu ngắn luyện đọc gợi ý |
|---|---|---|---|---|
| **`am`** | `51, 52` | `quả cam` | `cam, ham, lam, nam, tam, cám, đám, tám, xám, đàm, làm, cảm, thảm, chạm, trạm` | *Quả cam ngọt quá.* / *Bé đếm đến tám.* |
| **`ăm`** | `51, 52` | `con tằm` | `băm, chăm, hăm, năm, tăm, cắm, đắm, lắm, mắm, nắm, tắm, cằm, nằm, tằm, dặm` | *Con tằm ăn lá dâu.* / *Bé rất chăm làm.* |
| **`âm`** | `51, 52` | `cây nấm` | `câm, đâm, hâm, lâm, mâm, tâm, cấm, gấm, nấm, tấm, cầm, hầm, mầm, ẩm, thẩm, đậm, chậm` | *Cây nấm mọc sau mưa.* / *Rùa bò chầm chậm.* |
| **`em`** | `51, 53` | `que kem` | `kem, lem, nem, tem, xem, chém, ghém, kém, ném, hèm, kèm, rèm, thèm, hẻm, kẽm` | *Bé thích ăn que kem.* / *Bé xem phim hoạt hình.* |
| **`êm`** | `51, 53` | `sao đêm` | `chêm, đêm, nêm, thêm, đếm, nếm, đềm, mềm, thềm, đệm, nệm` | *Sao đêm sáng lấp lánh.* / *Bé đếm ngôi sao.* |
| **`im`** | `51, 53` | `con chim` | `chim, kim, sim, ghim, phim, tim, bím, nhím, phím, tím, chìm, kìm, tìm, mỉm` | *Con chim hót líu lo.* / *Bé tìm quả sim tím.* |
| **`om`** | `51, 54` | `ống nhòm` | `bom, gom, hom, khom, nom, đóm, khóm, nhóm, tóm, xóm, chòm, dòm, hòm, nhòm, ngòm, bỏm, hõm` | *Bé nhìn qua ống nhòm.* / *Đom đóm bay trong đêm.* |
| **`ôm`** | `51, 54` | `chôm chôm` | `hôm, nôm, nhôm, tôm, xôm, cốm, đốm, gốm, lốm, chôm, gồm, mồm, nồm, xổm, trộm` | *Quả chôm chôm đỏ rực.* / *Chú chó có đốm nâu.* |
| **`ơm`** | `51, 54` | `bát cơm` | `bơm, cơm, đơm, nơm, rơm, thơm, chớm, gớm, sớm, bờm, chờm, rờm, hợm` | *Bát cơm nóng thơm lừng.* / *Bé dậy sớm đi học.* |
| **`um`** | `51, 55` | `tôm hùm` | `chum, lum, sum, xum, cúm, chúm, núm, túm, cùm, chùm, đùm, hùm, tùm, tủm, mũm, cụm, chụm` | *Con tôm hùm to ghê!* / *Chùm nho chín mọng.* |

> **Cặp gây nhiễu sư phạm cực hay ở Chặng 11:**
> - Nhóm nguyên âm gần hình: **`an / ăn / ân`** (`cái bàn – con rắn – quạt trần`), **`am / ăm / âm`** (`quả cam – con tằm – cây nấm`), **`on / ôn / ơn`** (`thỏi son – ôn bài – con lợn`).
> - Nhóm âm cuối gần âm: **`n / m`** (`bạn / cam`, `nến / đêm`, `lợn / cơm`).

---

## 3. Đặc tả Chi tiết Chặng 12: Vần Đóng Tắc Đuôi `c, t, p` — Luật 2 Dấu (`vn_u3_s12`)

- **Trang sách:** `tr. 56–65` (29 vần — **100% CHỈ CÓ 2 DẤU: SẮC `´` & NẶNG `.`**)
- **Tỉ lệ ôn xoắn ốc:** 20% trộn ôn vần đuôi `n, m` (Chặng 11).
- **Số câu mặc định:** 10 câu | **Huy hiệu thưởng:** `⚡ Hiệp Sĩ Vần Tắc Hai Dấu`

### A. Nhóm Đuôi `c` (`tr. 56–58` — 8 vần)

| Vần | Trang | 2 Dấu hợp lệ | Từ khóa tranh sách | Tiếng tiêu biểu chọn lọc từ bảng sách |
|---|---|---|---|---|
| **`ac`** | `56, 57` | `ác / ạc` | `củ lạc` | `bác, các, gác, khác, thác, bạc, hạc, lạc, mạc, nạc, tạc` |
| **`ăc`** | `56, 57` | `ắc / ặc` | `mắc áo` | `bắc, cắc, hắc, lắc, mắc, đặc, giặc, mặc, nặc, sặc` |
| **`âc`** | `56, 57` | `ấc / ậc` | `quả gấc` | `bấc, gấc, nhấc, nấc, tấc, bậc, chậc` |
| **`ec`** | `56, 57` | `éc / ẹc` | *(không tranh)* | `léc, méc, néc, séc, téc, khẹc` *(ôn nhanh ở ghép vần, ít hỏi tranh)* |
| **`oc`** | `56, 58` | `óc / ọc` | `đọc báo` | `bóc, cóc, dóc, góc, hóc, lóc, sóc, tóc, bọc, cọc, dọc, đọc, học, lọc` |
| **`ôc`** | `56, 58` | `ốc / ộc` | `cốc sữa` | `bốc, chốc, cốc, dốc, đốc, gốc, ốc, bộc, cộc, gộc, hộc, lộc, mộc` |
| **`uc`** | `56, 58` | `úc / ục` | `hoa cúc` | `cúc, đúc, húc, khúc, lúc, múc, trúc, bục, cục, dục, đục, gục, hục` |
| **`ưc`** | `56, 58` | `ức / ực` | `lọ mực` | `bức, chức, đức, nhức, phức, thức, mực, bực, cực, lực, rực` |

### B. Nhóm Đuôi `t` (`tr. 59–62` — 11 vần)

| Vần | Trang | 2 Dấu hợp lệ | Từ khóa tranh sách | Tiếng tiêu biểu chọn lọc từ bảng sách |
|---|---|---|---|---|
| **`at`** | `59, 60` | `át / ạt` | `gió mát` | `bát, cát, chát, hát, lát, mát, bạt, dạt, đạt, gạt, hạt, lạt` |
| **`ăt`** | `59, 60` | `ắt / ặt` | `giặt áo` | `bắt, cắt, dắt, đắt, hắt, mắt, bặt, chặt, đặt, lặt, giặt, mặt` |
| **`ât`** | `59, 60` | `ất / ật` | `lật đật` | `bất, cất, đất, hất, mất, vất, bật, cật, lật, mật, thật, vật` |
| **`et`** | `59, 60` | `ét / ẹt` | `con vẹt` | `bét, chét, ghét, hét, khét, sét, nét, bẹt, đẹt, kẹt, lẹt, vẹt` |
| **`êt`** | `59, 61` | `ết / ệt` | `quả bồ kết` | `bết, hết, kết, lết, rết, tết, bệt, hệt, mệt, sệt, vệt, trệt` |
| **`ot`** | `59, 61` | `ót / ọt` | `giọt mưa` | `cót, hót, lót, mót, tót, sót, ngọt, bọt, đọt, gọt, giọt, lọt, mọt` |
| **`ôt`** | `59, 61` | `ốt / ột` | `cà rốt` | `cốt, dốt, đốt, hốt, mốt, tốt, rốt, bột, cột, dột, hột, lột, một` |
| **`ơt`** | `59, 61` | `ớt / ợt` | `quả ớt` | `bớt, hớt, phớt, sớt, thớt, vớt, ớt, đợt, hợt, lợt, vợt, chợt` |
| **`it`** | `59, 62` | `ít / ịt` | `vịt con` | `bít, chít, đít, hít, khít, lít, mít, bịt, chịt, mịt, nịt, tịt, vịt, thịt` |
| **`ut`** | `59, 62` | `út / ụt` | `bút chì` | `bút, cút, chút, đút, hút, tút, bụt, cụt, đụt, lụt, rụt, tụt` |
| **`ưt`** | `59, 62` | `ứt / ựt` | `mứt tết` | `dứt, đứt, mứt, nứt, sứt, vứt, nhựt, phụt, giựt` |

### C. Nhóm Đuôi `p` (`tr. 63–65` — 10 vần)

| Vần | Trang | 2 Dấu hợp lệ | Từ khóa tranh sách | Tiếng tiêu biểu chọn lọc từ bảng sách |
|---|---|---|---|---|
| **`ap`** | `63, 64` | `áp / ạp` | `sáp màu` | `cáp, đáp, nháp, pháp, tháp, ráp, sáp, cạp, đạp, hạp, sạp, rạp, tạp` |
| **`ăp`** | `63, 64` | `ắp / ặp` | `cặp sách` | `bắp, cắp, đắp, gắp, lắp, nắp, cặp, chặp, gặp, lặp` |
| **`âp`** | `63, 64` | `ấp / ập` | `bài tập` | `bấp, cấp, chấp, gấp, hấp, lấp, bập, cập, đập, gập, thập, lập, tập` |
| **`ep`** | `63, 64` | `ép / ẹp` | `đôi dép` | `bép, dép, ghép, kép, lép, mép, bẹp, đẹp, hẹp, kẹp, nẹp, xẹp` |
| **`êp`** | `63, 64` | `ếp / ệp` | `bếp ga` | `bếp, nếp, sếp, thếp, xếp, rệp, tệp` |
| **`op`** | `63, 65` | `óp / ọp` | `chóp núi` | `bóp, cóp, góp, móp, thóp, tóp, chóp, cọp, họp, mọp, sọp, chọp, tọp` |
| **`ôp`** | `63, 65` | `ốp / ộp` | `lốp xe` | `bốp, cốp, đốp, lốp, xốp, bộp, cộp, độp, gộp, hộp, rộp` |
| **`ơp`** | `63, 65` | `ớp / ợp` | `tia chớp` | `chớp, đớp, hớp, lớp, nhớp, tớp, bợp, chợp, hợp, lợp, ngợp, rợp` |
| **`ip`** | `63, 65` | `íp / ịp` | `bìm bịp` | `híp, kíp, líp, chíp, nhíp, típ, bịp, dịp, kịp, nhịp` |
| **`up`** | `63, 65` | `úp / ụp` | `búp bê` | `cúp, đúp, lúp, núp, súp, túp, búp, cụp, đụp, lụp, thụp, sụp, xụp` |

> **Mini-game Đặc sản Chặng 12 (`vn_spelling_rule` — Luật 2 Dấu Vần Tắc):**
> Cô Phù Thủy tung 4 thẻ dấu giả (huyền, hỏi, ngã, sắc/nặng) lên vần đuôi `c / t / p` (ví dụ `bú_`, `cố_`, `đé_`, `vị_`), bé phải chọn đúng **dấu Sắc** hoặc **dấu Nặng** (hoặc loại bỏ tiếng sai chính tả như `cốc` vs `cồc` ❌) để phá khiên phép!

---

## 4. Đặc tả Chi tiết Chặng 13: Vần Đóng Đuôi Ghép `ch, nh, ng` (`vn_u3_s13`)

- **Trang sách:** `tr. 66–73` (13 vần — kết hợp cả đuôi tắc `ch` chỉ 2 dấu và đuôi vang `nh, ng` đủ 6 dấu)
- **Tỉ lệ ôn xoắn ốc:** 20% trộn ôn vần tắc `c, t, p` (Chặng 12).
- **Số câu mặc định:** 10 câu | **Huy hiệu thưởng:** `👑 Bậc Thầy Vần 2 Chữ Cái`

### A. Nhóm Đuôi `ch` (`tr. 66–67` — 3 vần, **CHỈ 2 DẤU SẮC & NẶNG**)
> *Đính chính từ sách gốc: Mục lục `tr. 2` in nhầm `ech - êch - ich`, trang nội dung thực tế `tr. 66–67` là **`ach - êch - ich`**.*

| Vần | Trang | 2 Dấu hợp lệ | Từ khóa tranh sách | Tiếng tiêu biểu chọn lọc từ bảng sách |
|---|---|---|---|---|
| **`ach`** | `66, 67` | `ách / ạch` | `cuốn sách` | `bách, cách, hách, lách, mách, nách, sách, khách, bạch, cạch, gạch, hạch, lạch, mạch, sạch` |
| **`êch`** | `66, 67` | `ếch / ệch` | `con ếch` | `ếch, hếch, lếch, nghếch, thếch, xếch, bệch, kệch, lệch, chệch, nghệch` |
| **`ich`** | `66, 67` | `ích / ịch` | `chim chích` | `bích, đích, mích, phích, tích, thích, chích, bịch, dịch, địch, hịch, mịch, lịch` |

### B. Nhóm Đuôi `nh` (`tr. 68–69` — 3 vần, đủ 6 thanh)

| Vần | Trang | Từ khóa tranh sách | Tiếng tiêu biểu chọn lọc từ bảng sách |
|---|---|---|---|
| **`anh`** | `68, 69` | `giá lạnh` | `banh, canh, chanh, nanh, tanh, xanh, bánh, cánh, đánh, gánh, mánh, thánh, cành, dành, đành, hành, lành, thành, bảnh, cảnh, chảnh, mảnh, lạnh, mạnh, cạnh` |
| **`ênh`** | `68, 69` | `bệnh viện` | `bênh, kênh, khênh, lênh, mênh, tênh, chếnh, bềnh, dềnh, lềnh, kềnh, ghềnh, bệnh, lệnh, mệnh, kệnh` |
| **`inh`** | `68, 69` | `gia đình` | `binh, dinh, đinh, kinh, linh, minh, xinh, bính, chính, đính, kính, lính, tính, bình, đình, hình, mình, sinh, chỉnh, đỉnh, tỉnh, vịnh, định, thịnh` |

### C. Nhóm Đuôi `ng` (`tr. 70–73` — 7 vần, đủ 6 thanh)

| Vần | Trang | Từ khóa tranh sách | Tiếng tiêu biểu chọn lọc từ bảng sách |
|---|---|---|---|
| **`ang`** | `70, 71` | `buổi sáng` | `dang, gang, khang, hang, mang, sang, tháng, sáng, dáng, láng, càng, dàng, hàng, làng, màng, nàng, vàng, bảng, cảng, tảng, dạng, hạng, mạng, nạng` |
| **`ăng`** | `70, 71` | `trời nắng` | `căng, găng, hăng, măng, tăng, xăng, trắng, đắng, gắng, lắng, mắng, nắng, bằng, chằng, dằng, hằng, giằng, rằng, cẳng, chẳng, phẳng, thẳng, vắng, nặng, tặng` |
| **`âng`** | `70, 71` | `nâng niu` | `bâng, câng, dâng, lâng, nâng, vâng, đấng, hấng, nấng, tầng, vầng, ngẩng, cẫng` |
| **`ong`** | `70, 72` | `dòng sông` *(tranh minh họa chung dòng)* | `bong, cong, đong, long, mong, xong, bóng, cóng, đóng, lóng, móng, nóng, còng, dòng, đòng, lòng, mòng, nòng, bỏng, hỏng, lỏng, mỏng, phỏng, bọng, cọng, đọng, họng, trọng` |
| **`ông`** | `70, 72` | `đồng hồ` | `bông, công, dông, đông, hông, lông, sông, bống, cống, đống, hống, mống, sống, bồng, hồng, lồng, mồng, nồng, rồng, đồng, bổng, cổng, tổng, rỗng, cộng, động, lộng, mộng, rộng` |
| **`ung`** | `70, 72` | `thùng nước` | `cung, đung, khung, lung, mung, vung, búng, cúng, đúng, nhúng, phúng, súng, cùng, dùng, đùng, hùng, mùng, phùng, thùng, bủng, ủng, khủng, lủng, rủng, cũng, dũng, thũng, bụng, dụng, rụng, tụng` |
| **`ưng`** | `70, 73` | `trứng gà` | `bưng, cưng, dưng, hưng, lưng, nhưng, bứng, cứng, đứng, hứng, chứng, trứng, bừng, dừng, đừng, gừng, mừng, rừng, hửng, lửng, rửng, xửng, chững, hững, lững, sững, dựng, đựng, nựng` |

> **Lưu ý chính tả quan trọng ở Chặng 13:** Với nhóm `ch, nh` (`ach, êch, ich, anh, ênh, inh`), chỉ có 3 nguyên âm **`a, ê, i`** đứng trước `ch, nh` — còn `o, ô, u, ư, ă, â` đi với **`c, ng`**! (Giúp bé khỏi nhầm `xanh` vs `xang`, `đình` vs `đìng`!).

---

## 5. 🏆 Cổng Kiểm Tra Học phần 3 (`vn_u3_assess`) & Vòng Ôn Bổ Sung

Nạp cố định **12 câu đại diện 7 chuẩn đầu ra Học phần 3** (bao phủ trọn vẹn cả Vần Mở `Phần 3` và Vần Đóng `Phần 4`):

| Hạng mục (`assessmentCat`) | Chuẩn đầu ra cần đạt | Đề mẫu cố định (12 câu) | Đề Vòng Ôn Bổ Sung cam (nếu sai) |
|---|---|---|---|
| `vn3_open_aiy` | 1. Đọc & ghép vần mở đuôi `a, i, y` (`tr. 33–40`) | • `vn_blend_syllable`: `cua` (`c + ua`), `voi` (`v + oi`)<br>• `vn_word_to_pic`: `máy bay` / `quả ổi` | 2 câu: `cái loa`, `cà chua`, `tàu thủy` |
| `vn3_open_ou` | 2. Đọc & ghép vần mở đuôi `o, u` (`tr. 41–45`) | • `vn_word_to_pic`: `con mèo` / `dưa hấu`<br>• `vn_pic_to_word`: `con cừu` (phân biệt `cừu / cầu / cùi`) | 2 câu: `ngôi sao`, `bó rau`, `túp lều` |
| `vn3_close_nm` | 3. Vần đóng vang `n, m` (`tr. 46–55`) | • `vn_blend_syllable`: `nến` (`n + ên + sắc`)<br>• `vn_word_to_pic`: `bát cơm` / `tôm hùm` | 2 câu: `cái bàn`, `con rắn`, `quả cam` |
| `vn3_close_ctp` | 4. Vần đóng tắc `c, t, p` & Luật 2 dấu (`tr. 56–65`) | • `vn_spelling_rule`: chọn 2 dấu hợp lệ cho vần `ôt / ăp`<br>• `vn_word_to_pic`: `cà rốt` / `búp bê` | 2 câu: `cốc sữa`, `vịt con`, `đôi dép` |
| `vn3_close_chnhng` | 5. Vần đóng đuôi ghép `ch, nh, ng` (`tr. 66–73`) | • `vn_word_to_pic`: `con ếch` / `đồng hồ`<br>• `vn_tone_match`: `trứng` (`tr + ưng + sắc`) | 2 câu: `cuốn sách`, `gia đình`, `trời nắng` |
| `vn3_build_word` | 6. Xếp từ ghép chứa vần 2 chữ (`tr. 46–73`) | • `vn_build_word`: `cặp` + `sách`, `đồng` + `hồ` | 2 câu: `chuối` + `chín`, `bút` + `chì` |
| `vn3_oral_story` | 7. Đọc thành tiếng đoạn truyện ngắn cùng Bố Mẹ (`tr. 120–123`) | • `vn_read_aloud`: 3 câu đầu truyện **Mèo dạy Hổ** (`tr. 121`) hoặc **Gà gáy** (`tr. 120`) | 1 thẻ đọc lại đoạn ngắn hơn (*"Bố lái xe qua cây cầu mới xây. Chú mèo mà trèo cây cau."*) |

---

## 6. Danh mục Hình Minh Họa (`vn-art.js`) bổ sung cho Phần 4

- **Dùng Emoji rõ nét:** `con rắn` 🐍, `cây nến` 🕯️, `chuối chín` 🍌, `thỏi son` 💄, `con lợn` 🐷, `con giun` 🪱, `quả cam` 🍊, `cây nấm` 🍄, `que kem` 🍦, `sao đêm` 🌙, `con chim` 🐦, `bát cơm` 🍚, `tôm hùm` 🦞, `củ lạc` 🥜, `cốc sữa` 🥛, `hoa cúc` 🌼, `con vẹt` 🦜, `cà rốt` 🥕, `quả ớt` 🌶️, `vịt con` 🐥, `bút chì` ✏️, `cặp sách` 🎒, `đôi dép` 🩴, `lốp xe` 🛞, `tia chớp` ⚡, `búp bê` 🪆, `cuốn sách` 📚, `con ếch` 🐸, `bệnh viện` 🏥, `gia đình` 👨‍👩‍👧, `buổi sáng` 🌅, `trời nắng` ☀️, `đồng hồ` ⏰, `trứng gà` 🥚.
- **Cần vẽ SVG riêng trong `vn-art.js`:**
  `wood_table` (`cái bàn`), `ceiling_fan` (`quạt trần`), `wool_sweater` (`áo len`), `silkworm` (`con tằm`), `binoculars` (`ống nhòm`), `rambutan` (`chôm chôm`), `hanger` (`mắc áo`), `gac_fruit` (`quả gấc`), `ink_bottle` (`lọ mực`), `roly_poly` (`lật đật`), `soapberry` (`quả bồ kết`), `tet_jam` (`mứt tết`), `crayons` (`sáp màu`), `gas_stove` (`bếp ga`), `river_flow` (`dòng sông`), `water_bucket` (`thùng nước`), `sparrow_bird` (`chim chích`).
