# 👸🐱 Công Chúa Chạy Tới Lâu Đài

Trò chơi giáo dục mầm non giúp bé học đếm hình (1–10) và tập viết chữ số chuẩn nét cùng Công Chúa nhỏ và Mèo Con đáng yêu. Dự án đã được chuẩn hóa tĩnh (HTML + CSS biên dịch sẵn + JavaScript tách mô-đun) để tải tức thì trên **Netlify**.

## 📁 Cấu trúc thư mục

```text
.
├── index.html              # Trang chính của trò chơi
├── favicon.svg             # Biểu tượng vương miện trên thanh tab & màn hình chính
├── manifest.webmanifest    # Cấu hình cài đặt như ứng dụng toàn màn hình trên điện thoại/iPad
├── netlify.toml            # Cấu hình deploy, cache & header chuẩn cho Netlify (Git / CLI)
├── _headers                # Header bảo mật & bộ nhớ đệm (hoạt động cả khi kéo-thả Netlify Drop)
├── _redirects              # Điều hướng dự phòng về index.html
├── tailwind.config.js      # Cấu hình quét class Tailwind khi cần biên dịch lại CSS
├── css/
│   ├── styles.css          # CSS tĩnh đã biên dịch & nén gọn (~31 KB, dùng trực tiếp khi chạy)
│   └── input.css           # File nguồn CSS gốc (Tailwind + hoạt ảnh nhân vật)
└── js/
    ├── data.js             # Dữ liệu 9 chế độ bài tập, chủ đề hình, chướng ngại vật & cấp độ
    ├── audio.js            # Âm thanh Web Audio API & giọng đọc tiếng Việt
    ├── tracing.js          # Tọa độ nét chữ số 1–10, chế độ chấm xanh & xử lý bảng Canvas
    ├── exercises.js        # 8 dạng bài đếm, khung 10 ô, tư duy trình tự & vị trí không gian
    └── game.js             # Khung cảnh cổ tích, luật chơi, chuyển cảnh & màn hình cài đặt
```

## 🚀 Cách đưa lên Netlify

### Cách 1: Kéo - thả trực tiếp (Nhanh nhất — khoảng 10 giây)
1. Truy cập [https://app.netlify.com/drop](https://app.netlify.com/drop) (đăng nhập tài khoản Netlify miễn phí).
2. Kéo nguyên thư mục **`game demso`** thả vào ô tải lên trên trình duyệt.
3. Netlify sẽ cấp đường dẫn chơi trực tuyến ngay lập tức (không cần cài đặt hay chờ lệnh build).

### Cách 2: Kết nối GitHub / GitLab
1. Đẩy thư mục này lên một kho chứa (repository) trên GitHub.
2. Trong Netlify, chọn **Add new site → Import an existing project** và chọn kho chứa vừa tạo.
3. Netlify tự nhận cấu hình từ `netlify.toml` (`publish = "."`) và xuất bản tự động mỗi khi bạn cập nhật mã nguồn.

### Cách 3: Dùng Netlify CLI trên máy tính
```bash
npx netlify-cli deploy --prod --dir .
```

## 🛠️ Chỉnh sửa giao diện (Tùy chọn)

Nếu sau này bạn thêm class Tailwind mới trong `index.html` hoặc `js/*.js`, chạy lệnh sau để cập nhật lại `css/styles.css`:

```bash
npx tailwindcss@3 -c ./tailwind.config.js -i ./css/input.css -o ./css/styles.css --minify
```
