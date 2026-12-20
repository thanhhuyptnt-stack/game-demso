# 🌈 TÀI LIỆU ĐẶC TẢ TIẾNG VIỆT — PHẦN 3 (HỌC PHẦN 3A: VẦN MỞ 2 CHỮ & 4 TRUYỆN NGẮN)

**Nguồn tham chiếu:** `tap danh van tieng viet.pdf` (*Tập Đánh Vần Tiếng Việt*, Thanh Hương, NXB Hà Nội 2026)  
**Phạm vi trang sách:** `tr. 31` *(Ma trận Vần 2 chữ cái)* + `tr. 33–45` *(20 vần mở kết thúc bằng `a, i, y, o, u`)* + **Luyện đọc & Truyện ngắn** `tr. 115–123`  
**File code dữ liệu tương ứng:** `js/vn/vn-data-p3.js`  
**Kiến trúc lõi tham chiếu:** `docs/KIEN_TRUC_TIENG_VIET.md`

---

## 1. Tổng quan Phần 3 (Học phần 3A) & Bước Chuyển sang Đánh Vần theo Vần

Từ trang `tr. 31` trở đi, sách bước sang **Phần Ghép Âm** với quy tắc đánh vần 2 bước cực kỳ khoa học:
1. **Bước A (Tạo Cốt Vần):** Ghép Nguyên âm + Âm cuối → thành 1 khối Vần cố định (vd: `o + i → oi`, `a + o → ao`) kèm 6 thanh điệu.
2. **Bước B (Ghép Tiếng):** Lắp **Phụ âm đầu (màu xanh dương)** vào trước **Vần có dấu (màu đen/đỏ)** → thành tiếng hoàn chỉnh (vd: `v + oi → voi`, `m + èo → mèo`), đánh vần theo nhịp: **`[Âm đầu] – [Vần] – [Tiếng không dấu] – [Dấu] – [Tiếng hoàn chỉnh]`**.

| Chặng | Mã `id` | Trang sách | Nội dung cốt lõi | Dạng bài trong Về Lâu Đài | Dạng bài trong Đối Kháng |
|---|---|---|---|---|---|
| **Chặng 9** | `vn_u3_s9` | `tr. 31, 33–40`<br>+ Đọc `115–120` | 13 vần mở đuôi **`a, i, y`**: `ia, oa, ua, ưa` • `ai, oi, ôi, ơi, ui, ưi` • `ay, ây, uy` | `vn_listen_letter`, `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word` | `vn_listen_letter`, `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word` |
| **Chặng 10** | `vn_u3_s10` | `tr. 41–45`<br>+ Đọc `121–123` | 7 vần mở đuôi **`o, u`**: `ao, eo` • `au, âu, êu, iu, ưu` | `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word`, `vn_build_word`, `vn_read_aloud` | `vn_listen_letter`, `vn_blend_syllable`, `vn_tone_match`, `vn_word_to_pic`, `vn_pic_to_word` |
| **📖 Góc Truyện Ngắn**<br>*(Chặng Thưởng)* | `vn_u3_stories` | `tr. 115–123` | Đọc hiểu 4 truyện ngắn có tựa (*Gà gáy, Mèo dạy Hổ, Xào rau, Chạy thi*) & 5 đoạn văn vui | `vn_build_word`, `vn_word_to_pic`, `vn_read_aloud` *(không Phù Thủy — giống `u1_bonus`)* | *(Chỉ chơi ở Về Lâu Đài — `duelModes: []`)* |

---

## 2. Đặc tả Chi tiết Chặng 9: Vần Mở Đuôi `a, i, y` (`vn_u3_s9`)

- **Trang sách:** `tr. 31, 33–40` + Luyện đọc `tr. 115–120`
- **Tỉ lệ ôn xoắn ốc (`reviewModes`):** 20% trộn ôn phụ âm ghép & luật `c/k, g/gh, ng/ngh` từ Học phần 2.
- **Số câu mặc định:** 10 câu | **Huy hiệu thưởng:** `⛵ Nhà Thám Hiểm Vần Mở`

### A. Nhóm 1 — Đuôi `a` (`tr. 33–35` + Đọc `tr. 115–116`)

| Vần | Trang | Dấu thanh hợp lệ | Từ khóa tranh (`tr. 34–35`) | Tiếng tiêu biểu chọn lọc cho trẻ | Kho Luyện Đọc (`tr. 115–116`) |
|---|---|---|---|---|---|
| **`ia`** | `33, 34`<br>Đọc `115` | Đủ 6 thanh | `cốc bia` *(gợi ý ưu tiên dùng `lá mía / đĩa sứ / bìa vở` từ tr. 115 cho trẻ mầm non!)* | `bia, chia, kia, mía, thìa, đĩa, tỉa, vỉa` | • **Tranh `115`:** `lá mía`, `đĩa sứ`, `bìa vở`<br>• **Từ:** `lá tía tô, vỉa hè, bia đá, chia quà, tỉa lá, địa lí, chia sẻ, bộ ria, nghĩa vụ`<br>• **Câu:** *Mẹ và bé đi bộ ở vỉa hè.* / *Bé có vở bìa đỏ.* / *Bà có lá tía tô.* / *Mẹ có nia đỗ đỏ.* |
| **`oa`** | `33, 34` | Đủ 6 thanh | `cái loa` | `hoa, khoa, loa, toa, khóa, xóa, hòa, tỏa, họa` | *(Từ ghép mở rộng dùng ngay: `bông hoa, cái loa, chìa khóa, tòa nhà`)* |
| **`ua`** | `33, 35`<br>Đọc `116` | Đủ 6 thanh | `con cua` | `cua, chua, đua, mua, búa, lúa, múa, chùa, đùa, rùa, mùa, của, lụa` | • **Tranh `116`:** `cà chua`, `cua bể`, `ngựa gỗ`, `quả dừa`<br>• **Từ `ua`:** `búa tạ, mùa vụ, nô đùa, rùa nhỏ, cua đá, mùa thu, lễ chùa, múa võ, giò lụa, tơ lụa` |
| **`ưa`** | `33, 35`<br>Đọc `116` | Đủ 6 thanh | `quả dưa` | `cưa, chưa, dưa, mưa, trưa, dứa, dừa, lửa, cửa, sửa, rửa, sữa, ngựa, nhựa` | • **Từ `ưa` (`116`):** `dưa lê, xô nhựa, cá ngựa, quả dứa, rửa xe, mưa gió, cựa gà, lửa đỏ, tre nứa, sửa chữa`<br>• **Câu `116`:** *Bố và mẹ đi lễ chùa.* / *Bé và chị nô đùa.* / *Bé phi ngựa gỗ.* / *Mẹ ru bé ngủ trưa.* |

### B. Nhóm 2 — Đuôi `i` (`tr. 36–38` + Đọc `tr. 117–119`)

| Vần | Trang | Dấu thanh hợp lệ | Từ khóa tranh (`tr. 37–38`) | Tiếng tiêu biểu chọn lọc cho trẻ | Kho Luyện Đọc (`tr. 117–119`) |
|---|---|---|---|---|---|
| **`ai`** | `36, 37`<br>Đọc `117` | Đủ 6 thanh | `học bài` | `hai, nai, tai, cái, gái, lái, mái, bài, dài, cải, vải, bãi, lại` | • **Tranh `117`:** `chú voi`, `củ tỏi`, `gà mái`, `quả vải`<br>• **Từ `117`:** `gói quà, quả roi, mũ cói, gọi đò, cá mòi, lái xe, củ cải, mái nhà, chai lọ, cái tai, vại cà, bài vở, cái còi, tài giỏi, tai voi`<br>• **Câu `117`:** *Chú voi có cái vòi dài.* / *Đi hỏi già, về nhà hỏi trẻ.* / *Thứ tư, bé và chị Mai đi dự trại hè ở thủ đô.* / *Nhà gà tía ở kề nhà gà mái.* |
| **`oi`** | `36, 37`<br>Đọc `117` | Đủ 6 thanh | `cá voi` | `coi, voi, gói, ngói, đói, còi, vòi, giỏi, hỏi, sỏi, tỏi, gọi` | ↑ *(gộp chung trang luyện đọc `117` cùng `ai`)* |
| **`ôi`** | `36, 37`<br>Đọc `118` | Đủ 6 thanh | `xe nôi` | `đôi, môi, nôi, xôi, gối, tối, nồi, chồi, đồi, ngồi, ổi, chổi, nổi, thổi, lỗi, đội, hội` | • **Tranh `118`:** `quả ổi`, `cái chổi`, `đồ chơi`, `phao bơi`<br>• **Từ `118`:** `cối đá, cái nồi, lối đi, bà nội, hội chợ, từ chối, cái gối, xe nôi, bộ đội, múa rối, sợi chỉ, thời sự, ca ngợi, chờ đợi, lời nói, nơi ở, lời mời, cơi nới, áo mới, trời tối`<br>• **Câu `118`:** *Trời mưa xối xả.* / *Mẹ đi chợ mua lúa mới về thổi xôi.* / *Bố cho bé và chị Nga đi hội chợ.* / *Bà nội mua đồ chơi cho bé và chị Nga.* |
| **`ơi`** | `36, 38`<br>Đọc `118` | Đủ 6 thanh | `con dơi` | `bơi, chơi, dơi, nơi, phơi, mới, tới, đời, lời, trời, mời, cởi, khởi, đợi, sợi` | ↑ *(gộp chung trang luyện đọc `118` cùng `ôi`)* |
| **`ui`** | `36, 38`<br>Đọc `119` | Đủ 6 thanh | `cái túi` | `vui, chui, múi, núi, túi, củi, mùi, đùi, ngủi, bụi, tụi` | • **Tranh `119`:** `bó củi`, `đồi núi`, `gửi thư`, `gửi quà`<br>• **Từ `119`:** `bụi cỏ, túi vải, đùi gà, chia vui, mùi vị, khe núi, múi khế, vui vẻ, tủi hổ, bùi ngùi, thưa gửi, ngửi mùi`<br>• **Câu `119`:** *Bé gửi thư cho chú bộ đội.* / *Bé thưa gửi lễ độ.* / *Quê nội bé có đồi núi, có cả hồ cá.* / *Cả nhà vui khi bố đi xa về.* |
| **`ưi`** | `36, 38`<br>Đọc `119` | **CHỈ 1 DẤU HỎI (`ửi`)!** | `khung cửi` | `cửi, gửi, ngửi` *(lọc bỏ tiếng thô)* | ↑ *(nhấn mạnh trên `tr. 36`: 5 ô thanh còn lại đều bỏ trống!)* |

### C. Nhóm 3 — Đuôi `y` (`tr. 39–40` + Đọc `tr. 120`)

| Vần | Trang | Dấu thanh hợp lệ | Từ khóa tranh (`tr. 40`) | Tiếng tiêu biểu chọn lọc cho trẻ | Kho Luyện Đọc (`tr. 120`) |
|---|---|---|---|---|---|
| **`ay`** | `39, 40`<br>Đọc `120` | Đủ 6 thanh | `máy bay` | `bay, cay, hay, may, tay, cháy, máy, váy, gáy, cày, ngày, nhảy, bảy, vảy, chạy, dạy` | • **Tranh `120`:** `máy bay`, `gà gáy`, `cây lúa`, `đôi giầy`<br>• **Từ `120`:** `cỏ may, nhà máy, may vá, dạy dỗ, máy cày, chạy nhảy, khay nhựa, ngày mai, váy mới, say xe, cây cối, thầy cô, trái cây, giỏ mây, bầy nai, giây phơi, xây nhà, trời mây, cấy lúa, nhảy dây`<br>• **Câu `120`:** *Mẹ mua váy mới cho bé.* / *Bé và chị chơi nhảy dây.* / *Bé vừa ngủ dậy, má đỏ hây hây.* / *Ngày mai, bố cho bé đi máy bay.* |
| **`ây`** | `39, 40`<br>Đọc `120` | Đủ 6 thanh | `thợ xây` | `cây, dây, mây, xây, cấy, lấy, giấy, thầy, bầy, giầy, đẩy, vẫy, dậy, gậy` | ↑ *(nhấn mạnh phân biệt cặp cực dễ nhầm `ai / ay` và `ây`: `ngày mai`, `máy bay`, `trái cây`, `nhảy dây`!)* |
| **`uy`** | `39, 40` | Đủ 6 thanh | `tàu thủy` | `huy, duy, suy, tuy, thúy, tùy, thủy, quỹ, quỵ` | *(Từ ghép: `tàu thủy`, `huy hiệu`, `lũy tre`)* |

---

## 3. Đặc tả Chi tiết Chặng 10: Vần Mở Đuôi `o, u` (`vn_u3_s10`)

- **Trang sách:** `tr. 41–45` + Luyện đọc `tr. 121–123`
- **Tỉ lệ ôn xoắn ốc:** 20% trộn ôn vần đuôi `a, i, y` (Chặng 9).
- **Số câu mặc định:** 10 câu | **Huy hiệu thưởng:** `⭐ Ngôi Sao Đọc Trơn`

### A. Nhóm 4 — Đuôi `o` (`tr. 41–42` + Đọc `tr. 121`)

| Vần | Trang | Dấu thanh hợp lệ | Từ khóa tranh (`tr. 42`) | Tiếng tiêu biểu chọn lọc cho trẻ | Kho Luyện Đọc (`tr. 121`) |
|---|---|---|---|---|---|
| **`ao`** | `41, 42`<br>Đọc `121` | Đủ 6 thanh | `cái phao` | `bao, cao, dao, sao, phao, báo, cáo, táo, giáo, đào, chào, rào, đảo, bảo, bão, gạo` | • **Tranh `121`:** `cái kẹo`, `chú mèo`, `ngôi sao`, `quả táo`<br>• **Từ `121`:** `kẹo kéo, cái kéo, khéo tay, kèo nhà, bé tẹo, cây gạo, tờ báo, cô giáo, lời chào, mưa rào, thể thao, chào cờ, trái đào, cây cao, bờ rào`<br>• **Câu `121`:** *Chị Nga cho bé cái kẹo bé tẹo teo.* / *Chú bộ đội có mũ tai bèo.* / *Nhà bà nội có cây táo đỏ.* / *Lá cờ đỏ có ngôi sao.* |
| **`eo`** | `41, 42`<br>Đọc `121` | Đủ 6 thanh | `con mèo` | `heo, leo, meo, trèo, béo, kéo, khéo, bèo, mèo, chèo, dẻo, kẻo, kẹo, tẹo` | ↑ *(gộp chung `tr. 121` cùng `ao`)* |

### B. Nhóm 5 — Đuôi `u` (`tr. 43–45` + Đọc `tr. 122–123`)

| Vần | Trang | Dấu thanh hợp lệ | Từ khóa tranh (`tr. 44–45`) | Tiếng tiêu biểu chọn lọc cho trẻ | Kho Luyện Đọc (`tr. 122–123`) |
|---|---|---|---|---|---|
| **`au`** | `43, 44`<br>Đọc `122` | 5 thanh *(sách `tr. 43` bỏ trống thanh Ngã)* | `bó rau` | `cau, đau, lau, mau, rau, sau, cháu, máu, sáu, giàu, màu, tàu` | • **Tranh `122`:** `cây cau`, `rau cải`, `dưa hấu`, `dâu tây`<br>• **Từ `122`:** `rau má, cháu gái, quý báu, lau nhà, cau có, cậu mợ, bầu trời, quả sấu, lá trầu, quả bầu, câu hỏi, dầu gió, râu ngô, dấu ngã, màu nâu`<br>• **Câu `122`:** *Bé và chị lau nhà.* / *Mẹ đi chợ mua rau cải về xào.* / *Bố lái xe qua cây cầu mới xây.* / *Bà nội ngồi khâu áo sau cửa sổ.* / *Chú mèo mà trèo cây cau.* |
| **`âu`** | `43, 44`<br>Đọc `122` | Đủ 6 thanh | `con trâu` | `câu, dâu, đâu, lâu, nâu, râu, sâu, trâu, dấu, gấu, hấu, nấu, sấu, bầu, cầu, dầu, tàu, trầu, cậu, đậu` | ↑ *(nhấn mạnh cặp đối chiếu `au / âu`: `quả cau` vs `cây cầu`, `bó rau` vs `râu ngô`!)* |
| **`êu`** | `43, 44`<br>Đọc `123` | Đủ 6 thanh | `túp lều` | `kêu, nêu, rêu, thêu, trêu, lếu, mếu, đều, kều, lều, phễu` | • **Tranh `123`:** `cái rìu`, `trĩu quả`, `cây nêu`, `cái phễu`<br>• **Từ `123`:** `líu lo, địu con, nhỏ xíu, níu kéo, chịu khó, lều vải, cao kều, gối thêu, kêu gọi, trêu đùa`<br>• **Câu `123`:** *Mẹ địu bé đi nhà trẻ.* / *Đôi giầy của bé nhỏ xíu.* / *Mẹ mua cho bé lều vải.* |
| **`iu`** | `43, 45`<br>Đọc `123` | Đủ 6 thanh | `cái rìu` | `điu, hiu, líu, xíu, dìu, rìu, thiu, trĩu, chịu, dịu, địu` | ↑ *(gộp chung `tr. 123` cùng `êu`)* |
| **`ưu`** | `43, 45` | Đủ 6 thanh | `con cừu` | `hưu, lưu, mưu, sưu, cứu, cừu, cửu, sửu, hữu, lựu` | *(Từ ghép gần gũi: `con cừu`, `quả lựu`, `cứu hộ`, `sưu tầm`)* |

---

## 4. 📖 Góc Truyện Ngắn & Đọc Hiểu (`vn_u3_stories` — `tr. 115–123`)

Đây là **Chặng thưởng đặc biệt của Học phần 3** (chỉ mở ở **🏰 Về Lâu Đài**, giống `u1_bonus`), giúp bé đọc trọn vẹn các đoạn văn & 4 truyện ngắn nguyên bản trong sách, mỗi đoạn gồm 2 bước nhẹ nhàng:
- **Bước 1 (`vn_read_aloud` tương tác):** Hiển thị đoạn truyện từng câu một, chữ nào bé bấm vào sẽ phát âm đánh vần hỗ trợ; Công Chúa / Hoàng Tử bước từng nhịp qua cầu khi bé đọc hết câu!
- **Bước 2 (Câu hỏi Đọc Hiểu siêu ngắn — 3 hình chọn):** Hỏi 1 chi tiết cực vui để đảm bảo bé đọc **hiểu nghĩa** chứ không đọc vẹt!

| Truyện / Đoạn | Trang | Toàn văn nguyên bản theo sách | Câu hỏi Đọc Hiểu mẫu (3 đáp án có hình) |
|---|---|---|---|
| **1. Chia quà** *(vần `ia`)* | `115` | *Mẹ đi chợ về, mẹ có quà chia cho bé và chị Nga. Mẹ để ở đĩa sứ đủ thứ quả: quả na, quả mơ, quả khế, quả thị. Bé chia cho chị Nga quả to.* | Bé chia cho chị Nga quả như thế nào? (`Quả to` ✅ / `Quả nhỏ` / `Không chia`) |
| **2. Mẹ đi chợ về** *(vần `ua-ưa`)* | `116` | *Mẹ đi chợ về, mẹ mua đồ cho cả nhà, mẹ mua cho bé quả dừa to, mẹ mua cho chị Nga mía đá, mẹ mua cho bố quả dưa lê, bố bổ dưa lê chia cho cả nhà.* | Mẹ mua cho bé quả gì? (`Quả dừa to` ✅ / `Quả dưa lê` / `Mía đá`) |
| **3. Về quê Sa Pa** *(vần `oi-ai`)* | `117` | *Nghỉ hè, bố lái xe đưa cả nhà về quê, quê bé ở Sa Pa. Về quê, bé và chị Nga mải mê nô đùa ở bãi cỏ, mãi mà chưa về, mẹ gọi cả hai bé về nhà ngủ trưa, bé và chị mãi chưa ngủ, lại nô đùa, bé và chị bị mẹ la.* | Quê bé ở đâu? (`Sa Pa` ✅ / `Thủ đô` / `Bờ Hồ`) |
| **4. Đi thủ đô chơi** *(vần `ôi-ơi`)* | `118` | *Thứ tư, bố cho bé và chị Nga ra thủ đô chơi. Mỗi khi ra thủ đô chơi, bố lại nhớ về thời xa xưa, khi bố là bộ đội. Ở thủ đô có Bờ Hồ, có sở thú, có đủ thứ đồ chơi, bé và chị Nga chơi mãi tới tối mới về nhà.* | Ngày xưa bố làm nghề gì? (`Bộ đội` ✅ / `Thợ xây` / `Nha sĩ`) |
| **5. Đĩa xôi của bà** *(vần `ui-ưi`)* | `119` | *Ở quê, bé đi chơi vui, mãi trời tối mới về nhà, ở nhà chỉ có bà nội, bà thổi xôi cho bé, bà hỏi bé: bé đói rồi à? Bé trả lời bà: Bà ơi, bé đói rồi ạ! Bà cho bé đĩa xôi đi bà.* | Ở quê, bà nội nấu món gì cho bé? (`Đĩa xôi` ✅ / `Phở bò` / `Rau xào`) |
| **6. Gà gáy** *(vần `ay-ây`)* | `120` | *Gà vừa mới gáy, mẹ đã dậy để thổi xôi rồi đi chợ, bố dậy để đi cày. Bé và chị vừa ngủ dậy, bố và mẹ đã về. Bé vui quá, bé chạy lại và gọi mẹ: Mẹ! Mẹ ơi! Mẹ lấy xôi cho bé, bé đói rồi ạ!* | Gà vừa mới gáy, bố dậy để làm gì? (`Đi cày` ✅ / `Đi máy bay` / `Ngủ tiếp`) |
| **7. Mèo dạy Hổ** *(vần `eo-ao`)* | `121` | *Ngày xưa, Hổ nhờ Mèo dạy võ. Mèo thấy Hổ dữ, Mèo chỉ dạy cho Hổ vài thế võ nhỏ để tự vệ. Hổ nghĩ là tài đã cao. Trời tối, Hổ chờ mèo đi qua, nó nhảy ra vồ lấy Mèo. Mèo leo trèo giỏi, leo vèo lên cái cây cao. Rồi Mèo bảo Hổ: "Meo mẻo mèo meo, ta có võ trèo, ta chưa dạy Hổ".* | Mèo đã trốn Hổ bằng cách nào? (`Leo lên cây cao` ✅ / `Bơi qua hồ` / `Chui vào lều`) |
| **8. Xào rau** *(vần `au-âu`)* | `122` | *Mẹ dạy bé xào rau. Để xào rau, bé nhớ: rửa rau, sau đó cho dầu mỡ vào chảo, rồi cho rau vào xào, rồi đảo rau, cho gia vị vào, đổ ra đĩa. Thế là bé đã có đĩa rau xào.* | Bước đầu tiên để xào rau là gì? (`Rửa rau` ✅ / `Đổ ra đĩa` / `Cho gia vị`) |
| **9. Chạy thi** *(vần `iu-êu`)* | `123` | *Bé và chị Nga thi chạy, bé thì nhỏ xíu, chị Nga thì to cao. Thấy bé chạy mãi ở sau, chị Nga tự cao: Rùa mà đòi chạy thi với Thỏ à? Thế rồi chị Nga mải mê vui chơi, rồi lại chui vào lều ngủ. Bé thì chịu khó chạy mãi, chạy mãi và đã về tới nơi. Thế là mải chơi, tự cao tự đại, chị Nga đã thua bé.* | Vì sao bé thắng chị Nga trong cuộc thi chạy? (`Bé chịu khó chạy mãi` ✅ / `Bé cao hơn chị` / `Bé đi xe đạp`) |

---

## 5. Danh mục Hình Minh Họa (`vn-art.js`) bổ sung cho Phần 3

- **Dùng Emoji rõ nét:** `con cua` 🦀, `cà chua` 🍅, `quả dưa` 🍈, `quả dừa` 🥥, `quả dứa` 🍍, `cá voi` 🐳, `chú voi` 🐘, `củ tỏi` 🧄, `gà mái` 🐔, `con dơi` 🦇, `cái túi` 👜, `máy bay` ✈️, `gà gáy` 🐓, `cây lúa` 🌾, `đôi giầy` 👟, `ngôi sao` ⭐, `quả táo` 🍎, `cái kẹo` 🍬, `chú mèo` 🐱, `con trâu` 🐃, `dưa hấu` 🍉, `dâu tây` 🍓, `túp lều` ⛺, `cái rìu` 🪓, `con cừu` 🐑, `cái chổi` 🧹, `cái kéo` ✂️, `đồ chơi` 🎠, `gửi thư` 📮, `gửi quà` 🎁.
- **Cần vẽ SVG riêng trong `vn-art.js`:**
  `megaphone` (`cái loa`), `sugarcane` (`lá mía`), `porcelain_plate` (`đĩa sứ`), `notebook_cover` (`bìa vở`), `wood_horse` (`ngựa gỗ`), `lychee` (`quả vải`), `guava` (`quả ổi`), `baby_crib` (`xe nôi`), `swim_ring` (`phao bơi`), `firewood` (`bó củi`), `loom` (`khung cửi`), `ship_water` (`tàu thủy`), `builder` (`thợ xây`), `areca_palm` (`cây cau`), `bok_choy` (`rau cải`), `funnel` (`cái phễu`), `tet_pole` (`cây nêu`), `fruit_tree` (`trĩu quả`).
