# Bài 26 — Form đăng ký Câu lạc bộ Lập trình Web (Bootstrap 6)

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 25](../ex25/README.md) · [Mục lục](../README.md) · [Bài 27 →](../ex27/README.md)

Biểu mẫu đăng ký CLB dựng bằng **Bootstrap 6.0.0-alpha.2** nạp qua CDN, khung 1280px.
Điểm khác biệt của v6 so với v5 mà bài này dùng hết: lưới có variant viết thẳng trong
HTML (`md:col-6`), ô nhập và `<select>` cùng dùng `.form-control` (v6 bỏ `.form-select`),
radio/checkbox mang lớp `.radio` / `.check` đặt ngay trên `<input>` (v6 bỏ `.form-check`),
nút là `.btn-solid theme-*` không cần `.btn`, và thông báo là `.alert theme-success`.
JavaScript tự viết cho hai việc: chặn tải lại trang khi gửi và ẩn hộp kết quả khi nhập lại.

## Cấu trúc thư mục

```
ex26/
├── index.html      — thẻ card tiêu đề xanh lá, lưới biểu mẫu 6 hàng, hộp #ketQua
├── css/
│   └── style.css   — .club-card { max-width: 720px } và color-scheme: light
└── js/
    └── script.js   — submit (preventDefault + checkValidity) và reset
```

## Cách chạy

1. Mở trực tiếp `ex26/index.html` bằng trình duyệt — cần kết nối internet vì Bootstrap
   nạp từ `cdn.jsdelivr.net`, hoặc
2. Chạy một static server rồi truy cập `http://localhost:3000/ex26/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — không npm, không SASS.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">
<!-- cuối body -->
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="js/script.js"></script>
```

## Bảng lớp Bootstrap 6 và kết quả đo được

| Thành phần | Lớp Bootstrap 6 | Tác dụng hiển thị đo trên trình duyệt |
| --- | --- | --- |
| Thân trang | `bg-1 py-7` | Nền xám nhạt (`--bs-bg-1`), đệm trên dưới 1.5rem |
| Khung biểu mẫu | `card club-card shadow-sm mx-auto` | `.club-card { max-width:720px }` + `margin-inline:auto` → thẻ 720px căn giữa |
| Tiêu đề | `card-header bg-success fg-contrast-success fw-bold fs-lg` | Nền xanh lá, chữ trắng, `font-size: clamp(1.125rem, 1rem + .625vw, 1.25rem)` |
| Thân thẻ | `card-body p-7` | Đệm trong 1.5rem |
| Lưới biểu mẫu | `row g-5` + `md:col-6` / `col-12` | `--bs-gutter-x/y: 1rem`; từ 768px hai cột 50/50, dưới 768px xếp chồng |
| Khung trường | `form-field` + `form-label fw-semibold` | `display:grid; gap:.5rem` — nhãn nằm trên điều khiển, `font-weight:600` |
| Ô văn bản | `form-control` | Rộng 100%, viền + focus ring theo theme |
| Danh sách chọn | `form-control` trên `<select>` | v6 bỏ `.form-select`; mũi tên SVG tới từ `--bs-control-select-bg` |
| Radio / Check | `.radio` / `.check` trên `<input>` | `--bs-radio-size:1.25rem`; trong `.form-field` có `:has(>.radio)` nên ô chọn ở cột 1, nhãn cột 2 — không cần `.form-check` |
| Radio nằm ngang | `d-flex flex-wrap gap-7` | Ba lựa chọn cùng hàng, cách nhau 1.5rem |
| Nhóm có nhãn riêng | `col-12 form-group` | `display:grid; gap:.5rem` — "Kỹ năng yêu thích" đè lên khối radio |
| Nút bấm | `btn-solid theme-secondary me-3` / `btn-solid theme-success` | `--bs-btn-bg: var(--bs-theme-bg)`; không cần lớp `.btn`; `me-3` = 0.5rem |
| Thông báo | `alert theme-success mt-5 mb-0 d-none` | Nền `--bs-theme-bg-subtle` xanh nhạt, chữ `--bs-theme-fg`, viền `--bs-theme-border`; `mt-5` = 1rem |

## Tính năng & kỹ thuật

- **Sáu hàng đúng đề bài:** họ tên + mã SV, email + lớp, ba radio kỹ năng, textarea mục
  tiêu, checkbox cam kết, hai nút căn phải (`text-end`).
- **Ràng buộc bằng HTML, không bằng JS:** `hoTen`, `maSv`, `email` mang `required`; email
  dùng `type="email"`; checkbox cam kết `checked required`; radio `HTML5 / CSS3` `checked`
  mặc định; `<select>` có sẵn 4 lớp nên giá trị đầu là `64KTPM1`.
- **`preventDefault()` giữ trang:** sự kiện `submit` được bắt trên form, nên bấm "Đăng ký
  ngay" không tải lại — dữ liệu và hộp kết quả vẫn còn nguyên trên màn hình.
- **`checkValidity()` + `reportValidity()`:** nếu trường bắt buộc còn trống, form trình
  bong bóng báo lỗi gốc của trình duyệt và hàm dừng lại, hộp kết quả không hiện.
- **Dựng chuỗi kết quả bằng `FormData` + `textContent`:** dòng ra đúng mẫu
  `Đăng ký thành công: Họ tên (Mã SV – Lớp) | Kỹ năng: …`; dùng `textContent` chứ không
  `innerHTML` để dữ liệu người nhập không hoà thành HTML (chống XSS).
- **Dấu gạch ngang trong kết quả là `–` (en dash)** theo đúng mẫu của đề, không phải `-`.
- **Ẩn hiện bằng `d-none`:** khi hợp lệ thì `classList.remove('d-none')`; nút "Nhập lại"
  (`type="reset"`) nghe sự kiện `reset` của form để thêm lại `d-none` và xoá chữ — vì vậy
  cả hai đường (bấm nút, form tự reset) đều ẩn được hộp thông báo.
- **`color-scheme: light` trong `style.css`:** Bootstrap 6 khai báo `color-scheme: light dark`,
  nên trên máy bật nền tối trang tự đảo màu và lệch so với ảnh thiết kế của đề; khoá `:root`
  về `light` giữ giao diện ổn định trên mọi máy.

## Ảnh demo

![Giao diện biểu mẫu bài 26 trên màn hình 1280px](../docs/ex26-demo.png)

![Hộp thông báo sau khi gửi biểu mẫu hợp lệ](../docs/ex26-ketqua.png)
