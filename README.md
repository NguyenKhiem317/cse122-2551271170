# CSE122 — Bài tập lập trình Web

**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170
**Học phần:** CSE122 (UI/UX Design and Web Programming)

Repo lưu toàn bộ bài tập thực hành HTML / CSS / JavaScript, mỗi bài một thư mục
riêng (`ex01/` … `ex24/`) theo đúng cấu trúc bắt buộc của đề.

---

## Bài 12 — Tờ lịch bloc & biểu mẫu tra cứu

Trang mô phỏng một tờ lịch bloc để bàn kết hợp biểu mẫu tra cứu ngày: tờ lịch
hiển thị Năm / Tháng / Số ngày / Thứ, dòng lời chào thay đổi theo giờ thực tế
của máy tính, và biểu mẫu bên dưới cho phép nhập ngày bất kỳ để cập nhật tức thì
mà **không tải lại trang**.

### Cấu trúc thư mục

```
ex12/
├── index.html      — khung tờ lịch, lời chào, biểu mẫu tra cứu
├── css/
│   └── style.css   — nền Nen.gif (data URI), khung 420px, bảng màu đề bài
└── js/
    └── script.js   — tính thứ, sinh lời chào, xử lý submit
```

### Cách chạy

1. Mở trực tiếp `ex12/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex12/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML, CSS và JavaScript thuần.

### Tính năng & kỹ thuật

- **Thứ tự động:** `new Date(năm, tháng - 1, ngày).getDay()` ánh xạ sang mảng
  `TEN_THU`, nên nhập ngày nào cũng ra đúng thứ (kiểm thử: 24/12/2026 → Thứ năm,
  29/02/2024 → Thứ năm).
- **Lời chào theo giờ:** `new Date().getHours()` — trước 12h “Chào buổi sáng!”,
  12h–17h “Chào buổi chiều!”, từ 18h “Chào buổi tối!”.
- **Không tải lại trang:** form dùng `submit` + `event.preventDefault()`, chỉ ghi
  lại `textContent` của 4 thẻ trong `.to-lich`.
- **Định dạng theo đề:** khung `420px` nền `rgba(255,255,255,0.94)` bo góc 10px có
  đổ bóng; số ngày `52px` in đậm màu `#C62828`; tháng/thứ `18px` màu `#1565C0`;
  lời chào `17px` in nghiêng; biểu mẫu `display:flex; gap:10px` viền `2px solid #1565C0`.
- **Nền Nen.gif:** cấu trúc nộp không có thư mục `images/`, nên ảnh nền được nhúng
  thẳng vào CSS dưới dạng `data:image/gif;base64,…` (tile 96×96 lặp seamless).
- **Kiểm tra dữ liệu nhập:** chặn ngày ngoài phạm vi tháng (`31/04` bị từ chối,
  tờ lịch giữ nguyên giá trị cũ).

### Ảnh demo

![Giao diện bài 12](docs/ex12-demo.png)

---

## Bài 14 — 6 kỳ quan thiên nhiên Việt Nam

Trang chuyên đề giới thiệu sáu kỳ quan thiên nhiên tiêu biểu của Việt Nam: Vịnh Hạ
Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long và Động
Phong Nha. Mỗi kỳ quan là một thẻ `article` gồm ảnh, tiêu đề đánh số và đoạn mô tả,
bố cục theo lưới 3 cột × 2 hàng đúng đặc tả giao diện của đề.

### Cấu trúc thư mục

```
ex14/
├── index.html      — header, đoạn dẫn nhập, lưới 6 thẻ kỳ quan
├── css/
│   └── style.css   — bảng màu xanh lá, lưới grid, khung thẻ bo góc 8px
└── js/
    └── script.js   — đánh số thẻ, chọn thẻ bằng click, bỏ chọn bằng phím Esc
```

### Cách chạy

1. Mở trực tiếp `ex14/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex14/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML, CSS và JavaScript thuần.

### Tính năng & kỹ thuật

- **Dải tiêu đề:** `<header>` nền `#2E7D32`, chữ vàng `#FFEB3B`, `text-align:center`,
  `padding:18px`.
- **Đoạn dẫn nhập:** `.dan-nhap` chữ `#1b5e20`, `font-style:italic`, `padding:14px 24px`,
  `border-bottom:1px solid #e0e6df` để ngăn cách với lưới.
- **Lưới 3 × 2:** `.luoi-ky-quan` dùng `display:grid`,
  `grid-template-columns:repeat(3, 1fr)`, `gap:18px`, `padding:20px 24px`.
- **Thẻ kỳ quan:** `.the` viền `1px solid #e0e6df`, bo góc `8px`; ảnh `height:150px`,
  `object-fit:cover` và `border-bottom:3px solid #2E7D32` tách khỏi phần chữ.
- **Ảnh nét:** sáu ảnh thật (Wikimedia Commons) được cắt tỉ lệ 768×396, phóng lại bằng
  `lanczos` rồi `unsharp=5:5:1.2` để không bị mờ khi browser upscale trong ô 150px.
- **Nhúng ảnh base64:** cấu trúc nộp của bài không có thư mục `images/`, nên ảnh được
  nhúng thẳng vào `index.html` dưới dạng `data:image/jpeg;base64,…`.
- **JavaScript:** gán `data-stt` cho từng thẻ, click để tô thẻ đang chọn
  (`.duoc-chon` — viền `box-shadow` xanh lá, `transition` mượt), phím `Esc` bỏ chọn.

### Ảnh demo

![Giao diện bài 14](docs/ex14-demo.png)
