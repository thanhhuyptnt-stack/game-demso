# 🏗️ KIẾN TRÚC TÍCH HỢP MÔN TIẾNG VIỆT (TẬP ĐÁNH VẦN) VÀO GAME HIỆN TẠI

**Nguồn tài liệu gốc:** `tap danh van tieng viet.pdf` (*Tư duy – Ngôn ngữ: Tập Đánh Vần Tiếng Việt — Bí quyết giúp con đọc tiếng Việt thông thạo 4–6 tuổi*, Thanh Hương biên soạn, NXB Hà Nội, phiên bản 2026, 124 trang).  
**Quy ước tra cứu số trang:** Trong file `tap danh van tieng viet.pdf`, **số trang PDF khớp 100% với số trang in của sách** (`Trang PDF = Trang sách`, từ `tr. 1` đến `tr. 124`).  
**Phạm vi tích hợp:** Tích hợp trọn vẹn 124 trang sách (4 Học phần • 15 Chặng + 4 Cổng Kiểm Tra + 1 Góc Truyện Ngắn) vào dự án **Công Chúa / Hoàng Tử Chạy Tới Lâu Đài** (`index.html`, `js/data.js`, `js/progress-store.js`, `js/audio.js`, `js/exercises/registry.js`, `js/roadmap.js`, `js/game.js`, `js/duel.js`), giữ nguyên 100% môn **Toán Math K** và 2 chế độ chơi **🏰 Về Lâu Đài** + **⚔️ Đối Kháng**.

**Bộ 5 tài liệu đặc tả nội dung theo từng khoảng trang đi kèm:**
- **Phần 1 (`tr. 3–19` + Đọc `tr. 101–108, 112`):** `docs/VN_PHAN1_TR3_19.md` — Nền tảng Chữ cái, 5 Dấu thanh & 15 Phụ âm đơn (Chặng 1 → 5 + Cổng Kiểm Tra 1)
- **Phần 2 (`tr. 20–30` + Đọc `tr. 108–114`):** `docs/VN_PHAN2_TR20_30.md` — 11 Phụ âm ghép & Luật Chính Tả Vàng (Chặng 6 → 8 + Cổng Kiểm Tra 2)
- **Phần 3 (`tr. 31, 33–45` + Đọc & Truyện `tr. 115–123`):** `docs/VN_PHAN3_TR33_45.md` — Vần Mở 2 chữ cái & 4 Truyện Ngắn (Chặng 9 → 10 + Góc Truyện Ngắn)
- **Phần 4 (`tr. 46–73`):** `docs/VN_PHAN4_TR46_73.md` — Vần Đóng 2 chữ cái: Âm cuối vang & Âm cuối tắc (Chặng 11 → 13 + Cổng Kiểm Tra 3)
- **Phần 5 (`tr. 32, 74–99` + Tổng hợp):** `docs/VN_PHAN5_TR74_99.md` — Vần Phức 3–4 chữ cái & Cổng Tốt Nghiệp Đọc Thông Thạo (Chặng 14 → 15 + Cổng Tốt Nghiệp)

---

## 1. Nguyên tắc Cốt lõi: Kiến trúc 3 Tầng Độc Lập (Đa Môn – Một Lõi Game)

Giống cách mở rộng Toán Math K trong `docs/KIEN_TRUC_TICH_HOP_LO_TRINH.md`, môn Tiếng Việt **KHÔNG tạo một trang web tách rời** mà gắn trực tiếp vào cùng lõi gameplay hiện tại bằng **bộ chuyển môn (Subject Switcher)** ở tầng chọn nội dung:

- **Tầng 1 — Cách chơi (*Gameplay Loop* — giữ nguyên 100%):**
  1. **🏰 Hành trình về Lâu Đài (`js/game.js`):** Công Chúa & Mèo Con / Hoàng Tử & Chó Con vượt chướng ngại vật, đối đầu Cô Phù Thủy 2 khiên, vật cản đặc biệt, thưởng phương tiện & đồ uống, 4 độ khó (`Dễ / Vừa / Khó / Hoàn hảo`), chế độ xem mẫu 1 đáp án (`singleAnswerMode` → biến thành chế độ **"🌱 Học & Đánh vần mẫu"** cho Tiếng Việt!).
  2. **⚔️ Đối kháng chia đôi màn hình (`js/duel.js`):** 2 người chơi (bố mẹ đấu cùng bé / 2 anh em) hoặc Người vs Cô Phù Thủy AI kéo co phép thuật với 3 thể thức (`Độc lập song song` / `Thi chung 1 đề` / `Luân phiên`).
- **Tầng 2 — Chọn Môn & Lộ trình (*Subject & Curriculum Layer*):**
  - Thêm 2 viên thuốc chọn môn ở ngay đầu `startModal` và `duelSetupModal`:
    - `🔢 Toán Math K` *(giữ nguyên 3 Unit • 13 Chặng + 3 Cổng Kiểm Tra)*
    - `📖 Tiếng Việt` *(4 Học phần • 15 Chặng + 4 Cổng Kiểm Tra + Góc Truyện Ngắn)*
  - Cả 2 môn đều dùng chung cấu trúc **2 Tab**: **`🗺️ Theo Lộ Trình`** & **`🎛️ Chọn Tự Do`**.
- **Tầng 3 — Engine Dữ liệu hóa (*Data-Driven Vietnamese Engine*):**
  - Khác với Toán Math K (hơn 35 dạng đồ họa khác hẳn nhau), toàn bộ 124 trang Tiếng Việt chỉ cần **8 Engine bài tập tái sử dụng (`js/vn/vn-engines.js`)** đăng ký vào `ExerciseRegistry` (`subject: 'vn'`), còn nội dung từng khoảng trang sách nằm hoàn toàn trong **5 file dữ liệu sạch (`js/vn/vn-data-p1.js` → `p5.js`)**.

```mermaid
flowchart TB
    subgraph L1["Tầng 1: 2 Chế Độ Chơi Hiện Tại (Giữ nguyên 100%)"]
        ADV["🏰 Hành trình về Lâu Đài\n(game.js + startModal)"]
        DUEL["⚔️ Đối kháng chia đôi màn hình\n(duel.js + duelSetupModal)"]
    end

    subgraph L2["Tầng 2: Bộ Chuyển Môn & Chọn Nội Dung 2 Tab"]
        SUB["Chuyển Môn: 🔢 Toán Math K  |  📖 Tiếng Việt"]
        MATH_PICK["Toán: 3 Unit (13 Chặng) + Tự Do (0–20)"]
        VN_PICK["Tiếng Việt: 4 Học phần (15 Chặng) + Tự Do (Theo nhóm chữ/vần)"]
    end

    subgraph L3["Tầng 3: Lõi Engine Dùng Chung"]
        REG["ExerciseRegistry (subject: 'math' | 'vn')\nAdapter thống nhất Adventure & Duel"]
        VN_ENG["8 Engine Tiếng Việt (vn-engines.js)\nNghe chữ, Dấu thanh, Ghép Lego, Đọc tranh,\nChính tả, Xếp từ, Đọc câu, Đọc to cùng bố mẹ"]
        VN_DATA["5 Gói Dữ Liệu Theo Khoảng Trang Sách\np1 (tr.3–19) | p2 (tr.20–30) | p3 (tr.33–45)\np4 (tr.46–73) | p5 (tr.74–99)"]
        VN_SPEECH["Bộ Đánh Vần Chuẩn Hóa (vn-speech.js)\nPHONETIC_READ_MAP + Tách nhịp + Tự đọc"]
        VN_ART["Thư viện Hình minh họa (vn-art.js)\nEmoji rõ nét + SVG vẽ tay cho từ khóa Việt"]
        STORE["MathKProgress (localStorage)\nLưu tiến độ Toán + Tiếng Việt (prefix vn_)"]
    end

    ADV --> SUB
    DUEL --> SUB
    SUB --> MATH_PICK
    SUB --> VN_PICK
    MATH_PICK --> REG
    VN_PICK --> REG
    REG --> VN_ENG
    VN_ENG --> VN_DATA
    VN_ENG --> VN_SPEECH
    VN_ENG --> VN_ART
    SUB --> STORE
```

---

## 2. Bản đồ Tổng thể 124 Trang Sách → 4 Học phần (Units) • 15 Chặng + 4 Cổng Kiểm Tra

### Triết lý sắp xếp sư phạm: Gộp song song Phần II Luyện Đọc vào ngay cuối từng Chặng
Trong sách giấy, **Phần II: Luyện Đọc (`tr. 100–123`)** nằm dồn ở cuối sách nhưng lại được biên soạn theo đúng thứ tự từng chữ cái (`b, c, d, đ…`) và từng nhóm vần mở (`ia, ua–ưa, oi–ai…`). Khi đưa vào game, mỗi Chặng ở Học phần 1, 2, 3A đều **nhúng luôn từ ghép, câu ngắn và truyện ngắn tương ứng của Phần II** để bé 4–6 tuổi đọc được câu có nghĩa ngay từ những ngày học đầu tiên.

| Học phần (Unit) | Chặng | Mã Chặng (`id`) | Trang sách tham chiếu | Trọng tâm kiến thức | File dữ liệu & Tài liệu |
|---|---|---|---|---|---|
| **🌱 Học phần 1**<br>Chữ cái, Dấu & Phụ âm đơn | Chặng 1 | `vn_u1_s1` | `tr. 3–4` | 12 Nguyên âm, 5 Dấu thanh (mẹo khuôn mặt) & 10 Nguyên âm có dấu | `vn-data-p1.js`<br>`VN_PHAN1_TR3_19.md` |
| | Chặng 2 | `vn_u1_s2` | `tr. 5–8` + Đọc `101–102` | Phụ âm `b, c, d, đ` + Đọc câu đầu tiên (*Bà bế bé Bi, Bò bê có bó cỏ*) | ↑ |
| | Chặng 3 | `vn_u1_s3` | `tr. 9–12` + Đọc `103–104` | Phụ âm `g, h, k, l` + **Luật chính tả `c / k`** | ↑ |
| | Chặng 4 | `vn_u1_s4` | `tr. 13–16` + Đọc `105–106` | Phụ âm `m, n, r, s` (phân biệt `m/n`, đọc câu 2 mệnh đề) | ↑ |
| | Chặng 5 | `vn_u1_s5` | `tr. 17–19` + Đọc `107–108, 112` | Phụ âm `t, v, x` + làm quen `p` (*pin, pa tê, Sa Pa*) | ↑ |
| | 🏆 Kiểm tra 1 | `vn_u1_assess` | Tổng hợp `tr. 3–19, 101–108` | Kiểm tra 6 chuẩn Học phần 1 + Vòng Ôn Bổ Sung cam | ↑ |
| **🌿 Học phần 2**<br>11 Phụ âm ghép & Chính tả vàng | Chặng 6 | `vn_u2_s6` | `tr. 20, 25, 26, 29, 30` + Đọc `108, 111, 114` | 5 phụ âm ghép phổ biến: `ch, nh, kh, th, tr` | `vn-data-p2.js`<br>`VN_PHAN2_TR20_30.md` |
| | Chặng 7 | `vn_u2_s7` | `tr. 22, 27, 28` + Đọc `109, 112, 113` | 3 phụ âm ghép `gi, ph, qu` + **Luật `qu`** & phân biệt `gi / d` | ↑ |
| | Chặng 8 | `vn_u2_s8` | `tr. 21, 23, 24` + Đọc `109–110` | Cặp chính tả vàng **`g / gh` & `ng / ngh`** (trước `e, ê, i`) | ↑ |
| | 🏆 Kiểm tra 2 | `vn_u2_assess` | Tổng hợp `tr. 20–30, 108–114` | Kiểm tra 6 chuẩn Học phần 2 + Vòng Ôn Bổ Sung cam | ↑ |
| **🌈 Học phần 3**<br>Vần 2 chữ cái (Mở & Đóng) | Chặng 9 | `vn_u3_s9` | `tr. 31, 33–40` + Đọc `115–120` | Vần mở đuôi `a, i, y`: `ia, oa, ua, ưa`, `ai..ưi`, `ay, ây, uy` | `vn-data-p3.js`<br>`VN_PHAN3_TR33_45.md` |
| | Chặng 10 | `vn_u3_s10` | `tr. 41–45` + Đọc `121–123` | Vần mở đuôi `o, u`: `ao, eo`, `au, âu, êu, iu, ưu` | ↑ |
| | 📖 Góc Truyện | `vn_u3_stories` | `tr. 115–123` *(Bonus Stage)* | 4 truyện ngắn (*Gà gáy, Mèo dạy Hổ, Xào rau, Chạy thi*) + 5 đoạn văn | ↑ |
| | Chặng 11 | `vn_u3_s11` | `tr. 46–55` | Vần đóng vang đuôi `n, m`: `an..un` & `am..um` (6 thanh) | `vn-data-p4.js`<br>`VN_PHAN4_TR46_73.md` |
| | Chặng 12 | `vn_u3_s12` | `tr. 56–65` | Vần đóng tắc đuôi `c, t, p`: `ac..ưc, at..ưt, ap..up` (**Chỉ Sắc/Nặng**) | ↑ |
| | Chặng 13 | `vn_u3_s13` | `tr. 66–73` | Vần đóng đuôi ghép `ch` (`ach, êch, ich` — 2 dấu), `nh`, `ng` | ↑ |
| | 🏆 Kiểm tra 3 | `vn_u3_assess` | Tổng hợp `tr. 31, 33–73, 115–123` | Kiểm tra 7 chuẩn Học phần 3 + Vòng Ôn Bổ Sung cam | ↑ |
| **👑 Học phần 4**<br>Vần phức 3–4 chữ & Thông thạo | Chặng 14 | `vn_u4_s14` | `tr. 32, 76–84` | Nguyên âm đôi: `iê` (`yê`), `ươ`, `uô` (21 vần cốt lõi) | `vn-data-p5.js`<br>`VN_PHAN5_TR74_99.md` |
| | Chặng 15 | `vn_u4_s15` | `tr. 74–75, 85–99` | Âm đệm & vần hiếm: `oe, uê, uâ, oa, uy, uyê, oă, oe-, uêch/uênh, oong` | ↑ |
| | 🏆 Tốt Nghiệp | `vn_u4_assess` | Tổng hợp toàn bộ `tr. 3–123` | Cổng Tốt Nghiệp "Sẵn Sàng Lớp 1 — Tiếng Việt" (4 trụ cột) | ↑ |

> **Ghi chú đính chính 2 lỗi in ở trang Mục Lục (`tr. 2`) của sách gốc:**
> 1. Mục lục in `ech - êch - ich (67)` → Nội dung thực tế tại **`tr. 66–67`** là **`ach - êch - ich`** (*cuốn sách, con ếch, chim chích*). Game dùng đúng nội dung `tr. 66–67`.
> 2. Mục lục in `uênh - uênh (99)` → Nội dung thực tế tại **`tr. 99`** là **`uêch - uênh`** (*huếch, huệch, tuềnh, quềnh*) cùng **`oo / oong`** (*boong, coong, toong, xoong*). Game dùng đúng nội dung `tr. 99`.

---

## 3. Thiết kế 8 Bộ máy Bài tập Tiếng Việt (`js/vn/vn-engines.js`)

Tất cả 8 dạng bài đều đăng ký qua `ExerciseRegistry.register({ subject: 'vn', ... })` — **viết 1 lần, chạy đồng bộ cả 🏰 Về Lâu Đài lẫn ⚔️ Đối Kháng**.

| STT | `modeKey` | Tên hiển thị & Biểu tượng | Cơ chế tương tác cốt lõi | Chế độ 1 đáp án (`singleAnswerMode`) | `duelReady` | `aiComplexity` |
|---|---|---|---|---|---|---|
| 1 | `vn_listen_letter` | `🔊 Nghe âm bắt chữ` | Loa đọc âm/vần chuẩn (`bờ`, `ngờ kép`, `vần ôi`); bé chọn 1 thẻ trong 4–6 thẻ chữ to rõ có phân màu (phụ âm đỏ / nguyên âm xanh). | Hiện đúng 1 chữ/vần + tranh từ khóa + nút loa đọc mẫu → bấm "Xem & tiếp". | `true` *(ưu tiên `turn`/`shared`)* | `1` |
| 2 | `vn_tone_match` | `🎭 Đội mũ Dấu thanh` | Hiện tiếng không dấu + tranh/âm đọc tiếng có dấu (vd: `ca` + 🐟 *"cá"*). Bé chọn 1 trong 6 **mũ dấu thanh** (đúng bảng 6 màu của sách: Hồng đậm = ngang, Cam = sắc, Xanh dương = huyền, Xanh lá = hỏi, Vàng = ngã, Xám xanh = nặng). Ở Chặng 1 hiện thêm **khuôn mặt mẹo nhớ dấu `tr. 4`**; ở vần tắc (`c/t/p/ch`) khóa 4 dấu không hợp lệ hoặc hỏi bé chọn 2 dấu đúng! | Hiện sẵn tiếng mẫu có dấu + chạy hiệu ứng đánh vần `cờ-a-ca-sắc-cá` → bấm tiếp. | `true` | `1.5` |
| 3 | `vn_blend_syllable` | `🧩 Ghép Lego Đánh vần` | Mô phỏng sơ đồ mũi tên trong sách: hiển thị khung `[ Phụ âm ] + [ Nguyên âm/Vần ] (+ [ Dấu ]) = ?` kèm tranh minh họa & loa. Bé chạm chọn mảnh còn thiếu (1 hoặc 2 mảnh tùy độ khó). Khi khớp, các mảnh trượt sát vào nhau thành tiếng hoàn chỉnh và phát sáng từng phần theo nhịp đánh vần! | Hiện sẵn toàn bộ sơ đồ mũi tên ghép chữ của sách + bấm vào từng mảnh để nghe đánh vần → bấm tiếp. | `'compact'` *(rút còn 1 mảnh khuyết để ra đòn nhanh)* | `2` |
| 4 | `vn_word_to_pic` | `📖 Tự đọc – Chọn tranh` | **Kiểm tra năng lực tự đánh vần thực sự (Silent Reading):** Hiện to chữ/từ ghép (vd: **`cá cờ`**, **`bí đỏ`**, **`quả xoài`**) và **KHÔNG tự đọc sẵn đáp án** (chỉ có nút `🔊 Gợi ý đánh vần` nếu bé bí). Bé tự đọc rồi chọn 1 trong 3–4 tranh minh họa! | Hiện chữ + tranh khớp nhau, có nút nghe đánh vần từng tiếng → bấm tiếp. | `true` *(rất hay ở `parallel`!)* | `2` |
| 5 | `vn_pic_to_word` | `🖼️ Nhìn tranh – Bắt chữ` | Hiện tranh minh họa (+ loa đọc tên vật nếu tắt chế độ Tự Đọc), bé chọn đúng thẻ chữ giữa 3–4 thẻ gây nhiễu gần âm/gần dấu (vd: `cà chua` vs `cà chưa` vs `cả chua` vs `cà choa`). | Hiện tranh + thẻ chữ đúng (tô đỏ vần mục tiêu như sách) → bấm tiếp. | `true` | `2` |
| 6 | `vn_spelling_rule` | `🛡️ Phá Bùa Chính tả` | Chuyên luyện 6 luật khung xanh trong sách (`c/k`, `g/gh`, `ng/ngh`, `qu`, và luật vần tắc `c/t/p/ch` chỉ có sắc/nặng). Hiện chữ bị khuyết (vd: **`_ế gỗ`** 🪑, **`củ _ệ`** 🫚, **`_á cờ`** 🐟) → bé chọn đúng 1 trong 2–3 mảnh chữ. Gắn cực tự nhiên với **Cô Phù Thủy** (phá khiên phép)! | Hiện quy tắc đóng khung xanh dễ hiểu + ví dụ đúng → bấm tiếp. | `true` | `1.5` |
| 7 | `vn_build_word` | `🚂 Xếp tiếng thành Từ / Câu` | Chạm lần lượt 2–3 thẻ tiếng xáo trộn để xếp thành từ ghép đúng nghĩa (`bò` + `bê`, `dưa` + `hấu`, `con` + `kiến`) hoặc chọn 1 từ điền vào chỗ trống câu ngắn từ Phần II (*"Bà ___ bé Bi."* → `bế / bò / bó`). | Hiện sẵn từ/câu hoàn chỉnh + tô màu từng tiếng khi đọc → bấm tiếp. | `'compact'` *(rút thành điền 1 từ khuyết)* | `2.5` |
| 8 | `vn_read_aloud` | `🎤 Đọc to cùng Bố Mẹ` | Tương tự `oral_count_80` của Toán: hiện câu ngắn hoặc đoạn truyện từ `tr. 101–123` với tính năng **chạm vào bất kỳ chữ nào để máy đánh vần hỗ trợ**. Bé đọc thành tiếng cho bố mẹ nghe → bố mẹ bấm **`✅ Bé đọc tốt`** hoặc **`🟠 Cần luyện thêm`** (ghi nhận vào vòng ôn bổ sung khi ở Cổng Kiểm Tra!). | Giống chế độ thường + có nút "🔊 Máy đọc mẫu cả câu". | `false` *(tự ẩn ở Đối Kháng)* | `—` |

### Quy tắc màu sắc sư phạm thống nhất theo đúng sách giấy
Giữ đồng nhất bảng màu trên toàn bộ 8 dạng bài để mắt bé quen từ sách giấy sang game:
- **Chặng 1–8 (Phụ âm + Nguyên âm):** Phụ âm đầu màu **Đỏ hồng (`#E11D48`)**, Nguyên âm màu **Xanh dương (`#2563EB`)**.
- **Chặng 9–15 (Phụ âm + Vần):** Phụ âm đầu màu **Xanh dương (`#2563EB`)**, Vần (hoặc lõi nguyên âm đôi `iê/ươ/uô/oa`) tô nổi **Đỏ (`#DC2626`)** – âm cuối màu **Đen đậm (`#1E293B`)**, y hệt bảng từ `tr. 34–99`.
- **6 Dấu thanh (tr. 4–99):**
  1. Không dấu (Ngang): `#C0267D` (Hồng mận)
  2. Dấu Sắc (`´`): `#C2590A` (Cam đất)
  3. Dấu Huyền (`` ` ``): `#3B82F6` (Xanh dương)
  4. Dấu Hỏi (`̉`): `#4D7C0F` (Xanh lá)
  5. Dấu Ngã (`˜`): `#CA8A04` (Vàng đậm)
  6. Dấu Nặng (`.`): `#475569` (Xám xanh)

---

## 4. Kiến trúc Giọng đọc Đánh vần Tiếng Việt (`js/vn/vn-speech.js`)

Đây là mô-đun quan trọng nhất của môn Tiếng Việt để đảm bảo bé **nghe đúng chuẩn âm vị tiểu học**, không bị trình duyệt đọc sai thành tiếng Anh (`b` → *"bi"*, `c` → *"xi"*).

### A. Bộ phiên âm chuẩn hóa `VN_PHONETIC_READ_MAP`
Khi phát âm lẻ hoặc đánh vần qua `speakVietnameseSequence()` trong `js/audio.js`, mọi ký hiệu đều đi qua bộ chuyển đổi chuẩn:
- **12 Nguyên âm:** giữ nguyên (`a, ă, â, e, ê, i, o, ô, ơ, u, ư, y` — với `ă` đọc `"á"` ngắn hoặc `"ă"` tùy voice, kiểm thử trực tiếp trên Chrome/Edge/Safari; ghi rõ fallback `"ớ"` cho `ơ`, `"ư"` cho `ư`, `"i dài"` chỉ giải thích khi cần phân biệt `i/y`).
- **16 Phụ âm đơn:** `b → "bờ"`, `c → "cờ"`, `d → "dờ"`, `đ → "đờ"`, `g → "gờ"`, `h → "hờ"`, `k → "ca"`, `l → "lờ"`, `m → "mờ"`, `n → "nờ"`, `p → "pờ"`, `q → "cu"`, `r → "rờ"`, `s → "sờ"`, `t → "tờ"`, `v → "vờ"`, `x → "xờ"`.
- **11 Phụ âm ghép:** `ch → "chờ"`, `gh → "gờ"`, `gi → "di"`, `ng → "ngờ"`, `ngh → "ngờ"`, `nh → "nhờ"`, `kh → "khờ"`, `ph → "phờ"`, `qu → "quờ"`, `th → "thờ"`, `tr → "trờ"`.
- **5 Tên dấu thanh:** `ngang → ""`, `sac → "sắc"`, `huyen → "huyền"`, `hoi → "hỏi"`, `nga → "ngã"`, `nang → "nặng"`.

### B. Hàm đánh vần tách nhịp có đồng bộ hiệu ứng sáng chữ (`VnSpeech.spellSyllable`)
Ví dụ đánh vần tiếng **`bò`** hoặc **`kiến`**:
- Tiếng mở (`bò`): phát tuần tự `["bờ", "o", "bo", "huyền", "bò"]` với `rate: 0.92`, callback `onStep(0..4)` làm sáng từng thẻ `[b]` → `[o]` → `[bo]` → `[huyền]` → `[bò]`.
- Tiếng có vần (`kiến`): phát tuần tự `["ca", "iên", "kiên", "sắc", "kiến"]` — dạy đúng cách đánh vần theo **âm đầu + vần + thanh** của chương trình Tiếng Việt hiện hành!

### C. Chính sách Âm thanh đặc thù cho 2 chế độ chơi
1. **Chế độ Bé Tự Đọc (`vnSilentReadMode` — công tắc trong Cài đặt Tiếng Việt):**
   - Mặc định `false` ở Chặng 1–2 (máy đọc hỗ trợ nhiều cho bé mới học), nhưng với dạng **`vn_word_to_pic` (Tự đọc – Chọn tranh)** luôn **không đọc đáp án trước**, chỉ đọc câu lệnh *"Bé hãy đọc chữ rồi chọn hình đúng nhé!"* và đặt nút `🔊 Đánh vần gợi ý` ở góc thẻ.
   - Khi phụ huynh bật `vnSilentReadMode = true`, tất cả các dạng Đọc từ/câu đều chuyển sang im lặng để bé tự giải mã chữ.
2. **Chính sách Âm thanh trong ⚔️ Đối Kháng (`js/duel.js`):**
   - **Thể thức `shared` (Chung 1 đề) & `turn` (Luân phiên):** Được phép tự phát giọng đọc câu hỏi bình thường vì chỉ có 1 câu hỏi đang hoạt động tại một thời điểm.
   - **Thể thức `parallel` (2 bên giải độc lập song song):** **KHÔNG tự động phát `speechSynthesis` đồng thời từ 2 nửa màn hình** (tránh 2 giọng đè lên nhau); tự động ưu tiên các dạng trực quan bằng tranh/chữ (`vn_word_to_pic`, `vn_pic_to_word`, `vn_tone_match` có tranh, `vn_blend_syllable` có tranh, `vn_spelling_rule` có tranh) và giữ nút loa `🔊` thủ công trên từng nửa màn hình!
3. **Lộ trình nâng cấp Âm thanh MP3 tĩnh (Phần 6 — Tùy chọn mở rộng):**
   - `VnSpeech.playToken(tokenKey, fallbackText)` thiết kế sẵn cơ chế ưu tiên: nếu có file `./audio/vn/${tokenKey}.mp3` thì phát HTML5 Audio sắc nét 100% chuẩn giọng Việt (không phụ thuộc trình duyệt/iPad); nếu chưa có file thì tự động fallback sang `speakVietnameseSequence(fallbackText)`! Kiến trúc này giúp Sprint 0–5 chạy ngay 0 KB audio, và bất cứ lúc nào sau này thả thư mục `audio/vn/` vào là tự nâng cấp giọng đọc không cần sửa code game!

---

## 5. Kiến trúc Minh họa Hình ảnh (`js/vn/vn-art.js`) & Tập Viết (`js/tracing.js`)

### A. Hình minh họa nhẹ, rõ nét, 100% Static (`js/vn/vn-art.js`)
Để dự án vẫn nhẹ, tải tức thì trên Netlify và **không vi phạm bản quyền hay phình dung lượng bằng ảnh cắt từ PDF**, mỗi từ khóa tranh minh họa trong sách được ánh xạ bằng bộ render thống nhất `VnArt.renderIllustration(artKey, sizeClass)`:
- **Nhóm 1 — Emoji chuẩn rõ nét (~70% từ khóa):** ví dụ `bò` 🐄, `cá` 🐟, `dê` 🐐, `gà` 🐓, `hổ` 🐯, `lê` 🍐, `rổ/giỏ` 🧺, `tủ` 🗄️, `khỉ` 🐒, `thỏ` 🐇, `quà` 🎁, `cua` 🦀, `dứa` 🍍, `voi` 🐘, `máy bay` ✈️, `mèo` 🐱, `táo` 🍎, `dưa hấu` 🍉, `dâu tây` 🍓, `cà rốt` 🥕, `ếch` 🐸, `kiến` 🐜, `chuông` 🔔, `xoài` 🥭, `xe buýt` 🚌…
- **Nhóm 2 — Thư viện SVG vẽ tay đáng yêu (~30% từ khóa đặc trưng Việt Nam chưa có emoji chuẩn):** như `quả na`, `củ nghệ`, `bát phở`, `bó cỏ`, `bà bế bé`, `lá cờ Việt Nam`, `cái loa`, `xe nôi`, `khung cửi`, `con cừu`, `cây nến`, `củ lạc`, `quả gấc`, `quả bưởi`, `cái diều`, `quả mướp`, `con lươn`, `con muỗi`, `thuyền buồm`, `bóng chuyền`, `hoa huệ`… (viết gọn dạng hàm SVG giống `js/components/svg-widgets.js` hiện có!).
- **Nhóm 3 — Hình khuôn mặt Mẹo nhớ 5 Dấu thanh (`VnArt.renderToneFaceSVG(highlightTone)`):** Vẽ lại đúng hình khuôn mặt vui nhộn `tr. 4` (lông mày trái/phải = dấu sắc/huyền, mũi = dấu hỏi, miệng cười lượn sóng = dấu ngã, mắt tròn = dấu nặng) và cho phép **làm sáng từng bộ phận** tương ứng với dấu thanh đang hỏi!

### B. Chính sách Bước 2 Tập Viết (`tracePolicy`)
- **Giai đoạn Sprint 0–5 (Tập trung Nghe – Ghép vần – Đọc):** Tất cả 8 mode Tiếng Việt khai báo `tracePolicy: 'skip'` (đã có sẵn cơ chế bỏ qua mượt trong `js/exercises/registry.js` L105 & `finalizeCompletedStage` trong `js/game.js`!). Khi bé trả lời đúng ở **🏰 Về Lâu Đài**, nhân vật ăn mừng, nhảy vượt chướng ngại vật, phá khiên Phù Thủy và nhận thưởng phương tiện/đồ uống ngay — giữ nhịp học đánh vần nhanh, không mỏi tay!
- **Giai đoạn mở rộng Phần 6 (Tùy chọn sau này):** Bổ sung `tracePolicy: 'vn_letter'` + bảng tọa độ nét **29 chữ cái in thường / viết thường** vào `js/tracing.js` kèm công tắc riêng **"✍️ Tập tô chữ cái sau mỗi câu (Học phần 1)"** nếu phụ huynh muốn bé luyện viết chữ.

---

## 6. Thiết kế Giao diện & Điểm Móc Nối vào Mã Nguồn Hiện Tại

### A. Nâng cấp Giao diện 2 Modal (`index.html`, `js/game.js`, `js/duel.js`)
1. **Thanh Chuyển Môn (`subjectSwitchBar`)** đặt ngay trên cùng của `startModal` (`index.html` ~L1002) và `duelSetupModal` (`js/duel.js` ~L1583):
   - `[ 🔢 Toán Math K ]` | `[ 📖 Tiếng Việt (Đánh vần) ]`
   - Chạm đổi môn lập tức cập nhật:
     - Tiêu đề modal & huy hiệu thanh đầu trang (`#currentLevelBadge`, `index.html` L44)
     - **Tab 1 (`🗺️ Theo Lộ Trình`)**: nạp `ROADMAP_UNITS/STAGES` (Toán) hoặc `VN_ROADMAP_UNITS/STAGES` (Tiếng Việt)
     - **Tab 2 (`🎛️ Chọn Tự Do`)**:
       - Khi ở **Toán**: giữ nguyên bảng tick dạng bài Toán + khung *"Phạm vi chữ số (`1–5`, `0–20`…)"* + công tắc Tập viết số.
       - Khi ở **Tiếng Việt**: hiện 8 nút tick dạng bài Tiếng Việt + thay khung phạm vi số bằng khung **"📚 Phạm vi Chữ / Vần Tiếng Việt"** (chọn nhanh: `Nguyên âm & Dấu`, `Phụ âm đơn tr.5–19`, `Phụ âm ghép tr.20–30`, `Vần mở tr.33–45`, `Vần đóng tr.46–73`, `Vần phức tr.74–99`, hoặc chọn từng chữ/nhóm vần cụ thể!) + công tắc **"🔇 Bé tự đọc (tắt đọc sẵn)"**.
2. **Đồng bộ tự động từ Về Lâu Đài → Đối Kháng:**
   - Khi đang chơi Tiếng Việt (ví dụ Chặng 3 `vn_u1_s3`) mà bấm nút **`⚔️ Đối kháng`** ở thanh trên cùng (`openDuelHeaderBtn`), `DuelMode.openSetup(false)` tự nhận `subject = 'vn'` và nạp sẵn đúng Chặng `vn_u1_s3` (đã lọc chỉ giữ các `duelModes` nhịp nhanh)!

### B. Danh sách Điểm Móc Nối Cần Sửa Nhẹ (Không phá vỡ Toán Math K)

| File hiện có | Vị trí móc nối | Thay đổi tối thiểu, an toàn 100% tương thích ngược |
|---|---|---|
| `js/exercises/registry.js` | `register(def)` (L8–60), `mountAdventure` (L234), `mountDuel` (L379) | Thêm thuộc tính `subject: def.subject || 'math'`, `getBySubject(subject)`; truyền `vnSilentReadMode` vào `ctx`. Các mode Toán không cần sửa gì vì mặc định `'math'`. |
| `js/progress-store.js` | `createDefaultData()` (L7–25), `load()` (L29–58) | Thêm vào `prefs`: `activeSubject: 'math'`, `vnLastTab: 'roadmap'`, `vnLastSelectedUnit: 1`, `vnLastSelectedStageId: 'vn_u1_s1'`, `vnSilentReadMode: false`. Bổ sung `vn_u1_assess..vn_u4_assess` vào `assessments` (các chặng `vn_u*_s*` lưu chung trong `stages` nhờ tiền tố `vn_` không bao giờ trùng `u1_s1` của Toán!). |
| `js/roadmap.js` | `getRoadmapStageById`, `buildRoadmapStageTasks`, `buildAdditionalPracticeTasks` | Tạo wrapper đa môn: nếu `stageId` bắt đầu bằng `'vn_'` thì ủy quyền sang `VnRoadmap.getStageById` / `VnRoadmap.buildStageTasks` / `VnRoadmap.buildAdditionalPracticeTasks`. |
| `js/game.js` | `renderRoadmapPanelUI` (L3864), `confirmAndStartJourney` (L4912), `buildInitialQueue` (L4876), `buildSessionAnalysisSummary` (L2011) | Thêm `state.activeSubject` + `switchSubject('math' | 'vn')`; khi ở `'vn'` thì `buildInitialQueue` gọi `VnRoadmap.buildFreePickTasks(...)` nếu đang ở Tab Tự Do (không bị ép sinh dải số 1–10). |
| `js/duel.js` | `openSetup` (L1583), `createTaskForSide` (L2570), `loadTaskIntoSide` (L2621) | Thêm `this.settings.subject` & `this.pending.subject`; khi `subject === 'vn'`, `createTaskForSide` gọi `VnRoadmap.createDuelTask(side, stageId, freeScope, modeKey, seed)` đảm bảo đề deterministic cho chế độ `shared` và áp dụng chính sách âm thanh cho chế độ `parallel`. |
| `index.html` | `startModal` (L970–1370) & `<script>` cuối trang (L1935–1951) | Thêm thanh chuyển môn + panel Phạm vi Tiếng Việt (ẩn khi ở Toán) và nạp thêm các script `js/vn/*.js` ngay trước `js/roadmap.js`. |

---

## 7. Cấu trúc Thư mục `js/vn/` & Schema Dữ liệu Chuẩn (100% Static — Kéo-thả Netlify)

```text
js/
├── (các file Toán Math K giữ nguyên 100%)
└── vn/
    ├── vn-speech.js          # Bộ chuẩn hóa phát âm (PHONETIC_READ_MAP), tách nhịp đánh vần, hook MP3 tương lai
    ├── vn-art.js             # Thư viện Emoji + SVG minh họa từ khóa Việt + Khuôn mặt 5 dấu thanh (tr. 4)
    ├── vn-data-registry.js   # Kho gom dữ liệu động cho phép p1..p5 tự đăng ký khi nạp script
    ├── vn-data-p1.js         # Dữ liệu Phần 1: tr. 3–19 + Đọc tr. 101–108, 112 (Nguyên âm, Dấu, 15 Phụ âm đơn + p)
    ├── vn-data-p2.js         # Dữ liệu Phần 2: tr. 20–30 + Đọc tr. 108–114 (11 Phụ âm ghép + Luật chính tả)
    ├── vn-data-p3.js         # Dữ liệu Phần 3: tr. 31, 33–45 + Đọc & 4 Truyện ngắn tr. 115–123 (Vần mở)
    ├── vn-data-p4.js         # Dữ liệu Phần 4: tr. 46–73 (Vần đóng 2 chữ: n, m, c, t, p, ch, nh, ng)
    ├── vn-data-p5.js         # Dữ liệu Phần 5: tr. 32, 74–99 (Vần phức 3–4 chữ + Tổng hợp tốt nghiệp)
    ├── vn-engines.js         # 8 Engine bài tập Tiếng Việt đăng ký vào ExerciseRegistry (Adventure + Duel)
    └── vn-roadmap.js         # Khai báo 4 Học phần, 15 Chặng, 4 Cổng Kiểm Tra, Góc Truyện & bộ sinh câu hỏi
```

### Schema Dữ liệu Chuẩn cho từng Gói `vn-data-p*.js`

```js
// 1. Khai báo Phụ âm đầu (Phần 1 & Phần 2)
{
    id: 'c',                    // Khóa duy nhất
    symbol: 'c',                // Hiển thị trên thẻ
    readAs: 'cờ',               // Âm chuẩn cho TTS đánh vần
    isDigraph: false,           // true với 11 chữ ghép (ch, gh, gi, ng, ngh, nh, kh, ph, qu, th, tr)
    bookPage: 6,                // Trang in sách (khớp 100% trang PDF)
    readPage: 101,              // Trang Phần II Luyện Đọc đi kèm
    stageId: 'vn_u1_s2',        // Thuộc Chặng nào
    allowedVowels: ['a', 'o', 'ô', 'ơ', 'u', 'ư'], // Chuẩn theo sách!
    ruleNote: 'Phụ âm c không ghép được với e, ê, i, y',
    keyword: { word: 'cá', spell: ['cờ', 'a', 'ca', 'sắc', 'cá'], artKey: 'fish' },
    sampleSyllables: [          // Các tiếng có nghĩa, thân thiện với trẻ 4–6 tuổi
        { text: 'ca', onset: 'c', rime: 'a', tone: 'ngang', base: 'ca' },
        { text: 'cá', onset: 'c', rime: 'a', tone: 'sac',   base: 'ca', artKey: 'fish' },
        { text: 'cò', onset: 'c', rime: 'o', tone: 'huyen', base: 'co', artKey: 'stork' },
        { text: 'cỏ', onset: 'c', rime: 'o', tone: 'hoi',   base: 'co', artKey: 'grass' },
        { text: 'cô', onset: 'c', rime: 'ô', tone: 'ngang', base: 'cô' },
        { text: 'cổ', onset: 'c', rime: 'ô', tone: 'hoi',   base: 'cô' },
        { text: 'cờ', onset: 'c', rime: 'ơ', tone: 'huyen', base: 'cơ', artKey: 'flag' },
        { text: 'cụ', onset: 'c', rime: 'u', tone: 'nang',  base: 'cu' }
    ]
}

// 2. Khai báo Vần (Phần 3, 4, 5)
{
    id: 'oi',
    rime: 'oi',                 // Cốt vần không dấu
    nucleus: 'o',               // Thành phần 1 (hoặc 'iê', 'ươ', 'uô', 'oa' với vần phức)
    coda: 'i',                  // Âm cuối
    groupCoda: 'i',             // Nhóm trang giới thiệu (tr. 36)
    bookPage: 37,
    readPage: 117,
    stageId: 'vn_u3_s9',
    allowedTones: ['ngang', 'sac', 'huyen', 'hoi', 'nga', 'nang'], // Vần tắc c/t/p/ch chỉ ['sac', 'nang']!
    toneForms: { ngang: 'oi', sac: 'ói', huyen: 'òi', hoi: 'ỏi', nga: 'õi', nang: 'ọi' },
    keyword: { word: 'cá voi', targetSyllable: 'voi', artKey: 'whale' },
    words: [                    // Kho từ có nghĩa chọn lọc từ bảng sách
        { text: 'voi', onset: 'v', rimeTone: 'oi', tone: 'ngang', artKey: 'whale' },
        { text: 'còi', onset: 'c', rimeTone: 'òi', tone: 'huyen', artKey: 'whistle' },
        { text: 'tỏi', onset: 't', rimeTone: 'ỏi', tone: 'hoi',   artKey: 'garlic' },
        { text: 'gói', onset: 'g', rimeTone: 'ói', tone: 'sac' },
        { text: 'giỏi', onset: 'gi', rimeTone: 'ỏi', tone: 'hoi' }
    ]
}

// 3. Khai báo Từ ghép có tranh & Câu/Truyện luyện đọc (Phần II tr. 101–123)
{
    word: 'bò bê',
    syllables: ['bò', 'bê'],
    focus: 'b',
    stageId: 'vn_u1_s2',
    bookPage: 101,
    artKey: 'cow_calf',
    distractors: ['bà ba', 'bé bi', 'cá cờ']
}
```

---

## 8. Lộ trình Triển khai Cuốn chiếu (6 Sprint An toàn)

Khi bắt đầu lập trình ở các phiên tiếp theo, thực hiện tuần tự từng Sprint nhỏ — mỗi Sprint đều chạy kiểm thử thực tế trên cả **🏰 Về Lâu Đài** và **⚔️ Đối Kháng** trước khi sang Sprint kế tiếp:

1. **Sprint VN-0 (Khung & 8 Engine dùng chung):**
   - Đọc `docs/KIEN_TRUC_TIENG_VIET.md`.
   - Tạo `js/vn/vn-speech.js`, `js/vn/vn-art.js`, `js/vn/vn-data-registry.js`, `js/vn/vn-engines.js`, `js/vn/vn-roadmap.js`.
   - Móc nối nhẹ `registry.js`, `progress-store.js`, `roadmap.js`, `game.js`, `duel.js`, `index.html` để bật bộ chuyển môn **`🔢 Toán Math K` | `📖 Tiếng Việt`** mà không làm ảnh hưởng bất kỳ tính năng nào của Toán.
2. **Sprint VN-1 (Học phần 1 — `tr. 3–19` + Đọc `tr. 101–108, 112`):**
   - Đọc `docs/VN_PHAN1_TR3_19.md`.
   - Viết `js/vn/vn-data-p1.js` + mở khóa Chặng 1 → 5 + 🏆 Cổng Kiểm Tra 1 + bổ sung các hình SVG cần thiết cho Học phần 1 trong `vn-art.js`.
   - **Cột mốc chơi thử đầu tiên cho bé!**
3. **Sprint VN-2 (Học phần 2 — `tr. 20–30` + Đọc `tr. 108–114`):**
   - Đọc `docs/VN_PHAN2_TR20_30.md`.
   - Viết `js/vn/vn-data-p2.js` + mở khóa Chặng 6 → 8 + 🏆 Cổng Kiểm Tra 2 (trọng tâm 11 chữ ghép & luật `g/gh`, `ng/ngh`, `qu`).
4. **Sprint VN-3 (Học phần 3A — `tr. 31, 33–45` + Đọc & Truyện `tr. 115–123`):**
   - Đọc `docs/VN_PHAN3_TR33_45.md`.
   - Viết `js/vn/vn-data-p3.js` + mở khóa Chặng 9 → 10 + 📖 Góc Truyện Ngắn (*Gà gáy, Mèo dạy Hổ, Xào rau, Chạy thi*).
5. **Sprint VN-4 (Học phần 3B — `tr. 46–73`):**
   - Đọc `docs/VN_PHAN4_TR46_73.md`.
   - Viết `js/vn/vn-data-p4.js` + mở khóa Chặng 11 → 13 + 🏆 Cổng Kiểm Tra 3 (vần đóng vang `n, m, nh, ng` & vần đóng tắc `c, t, p, ch` chỉ 2 dấu).
6. **Sprint VN-5 (Học phần 4 — `tr. 32, 74–99` + Cổng Tốt Nghiệp):**
   - Đọc `docs/VN_PHAN5_TR74_99.md`.
   - Viết `js/vn/vn-data-p5.js` + mở khóa Chặng 14 → 15 + 🏆 Cổng Tốt Nghiệp Tiếng Việt (Báo cáo 4 trụ cột sẵn sàng Lớp 1).
7. *(Tùy chọn mở rộng — Sprint VN-6)*: Tập tô 29 chữ cái thường trong `js/tracing.js` và/hoặc tạo gói âm thanh tĩnh `audio/vn/*.mp3` cho 29 chữ cái + 11 chữ ghép + các vần gốc.

> **Lưu ý biên dịch CSS sau mỗi Sprint:** Nếu thêm class Tailwind mới trong `index.html` hoặc `js/vn/*.js`, chạy lại lệnh build CSS theo `README.md`:
> ```bash
> npx tailwindcss@3 -c ./tailwind.config.js -i ./css/input.css -o ./css/styles.css --minify
> ```
