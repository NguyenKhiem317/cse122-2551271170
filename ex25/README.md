# Bài 25 — CSE.TLU Travel: Navbar và Grid 12 cột (Bootstrap 6)

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 24](../ex24/README.md) · [Mục lục](../README.md) · [Bài 26 →](../ex26/README.md)

Trang chủ giới thiệu điểm đến du lịch dựng bằng **Bootstrap 6.0.0-alpha.2** nạp qua CDN.
Hai cái mới của v6 trong bài: vùng menu là thẻ `<dialog class="drawer">` thay cho
`.collapse`, và lớp tiện ích đổi tên/có variant theo breakpoint viết ngay trong HTML
(`lg:navbar-expand`, `md:col-4`). Bài **không có một dòng JavaScript tự viết** nào.

## Cấu trúc thư mục

```
ex25/
├── index.html      — navbar + drawer, khối Hero, lưới 3 thẻ địa danh, footer
├── css/
│   └── style.css   — color-scheme: light và .card-img-top cao 180px
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Cách chạy

1. Mở trực tiếp `ex25/index.html` bằng trình duyệt — cần kết nối internet vì Bootstrap
   được nạp từ `cdn.jsdelivr.net`, hoặc
2. Chạy một static server rồi truy cập `http://localhost:3000/ex25/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — không npm, không SASS.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">
<!-- cuối body -->
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

## Bảng lớp Bootstrap 6 và kết quả đo được

| Thành phần | Lớp Bootstrap 6 | Tác dụng hiển thị & đáp ứng |
| --- | --- | --- |
| Thanh điều hướng | `navbar lg:navbar-expand bg-primary` + `data-bs-theme="dark"` | Nền xanh chữ trắng; v6 bỏ `.navbar-dark`. Từ 1024px drawer nằm ngang trong navbar, `.navbar-toggler` bị ẩn bằng `display: none !important` |
| Cụm menu | `nav navbar-nav ms-auto` | `margin-inline-start: auto` đẩy cụm liên kết sát lề phải |
| Nút thu gọn | `btn-icon navbar-toggler` | Mở drawer nhờ `data-bs-toggle="drawer"` + `data-bs-target="#menu"` |
| Vùng menu | `<dialog class="drawer drawer-end">` | Trượt ra từ cạnh phải, rộng 400px (`--bs-drawer-width`), inset 16px, nền phủ mờ; `.drawer-header` ẩn ở màn rộng |
| Khối Hero | `p-7 mb-7 bg-white rounded-5 shadow-sm` | Đệm 1.5rem, cách khối dưới 1.5rem, bo góc 0.5rem, bóng nhẹ |
| Tiêu đề Hero | `fs-3xl fw-bold` | `clamp(2rem, 1.5rem + 1.875vw, 2.5rem)` — v6 bỏ `.display-*` |
| Lưới 3 cột | `row g-7` + `md:col-4` | Gap hàng/cột 1.5rem; `col-4` = 12/4 → 3 cột đều từ 768px, dưới 768px xếp chồng 1 cột |
| Thẻ địa danh | `card h-100 shadow-sm` | `.card-body` của v6 là `display:flex; flex-direction:column; gap`, nên `align-self-start` giữ nút "Xem thêm" gọn bên trái và ba thẻ cùng hàng cao bằng nhau |
| Chân trang | `bg-black fg-white text-center py-5 mt-7` | Nền đen chữ trắng căn giữa, đệm trên dưới 1rem, cách trên 1.5rem |

## Tính năng & kỹ thuật

- **Drawer bằng `<dialog>` thay cho `.collapse`:** ba mục `Trang chủ` (`.active` +
  `aria-current="page"`), `Điểm đến`, `Liên hệ` nằm trong `#menu`. Bấm nút hamburger thì
  `dialog.open` chuyển thành `true`, `.drawer-header` (tiêu đề + `.btn-close` mang
  `data-bs-dismiss="drawer"`) hiện ra; cả hai chiều đều do `bootstrap.bundle.min.js` xử lý.
- **Variant breakpoint cú pháp mới:** `lg:navbar-expand` và `md:col-4` thay cho
  `navbar-expand-lg` / `col-md-4` của v5 — khai báo thẳng trong HTML, không cần thêm CSS.
- **`data-bs-theme="dark"` thay `.navbar-dark`:** lớp này đặt `color-scheme: dark` cho
  phạm vi thanh điều hướng, nên chữ và icon tự đảo màu mà không cần lớp màu riêng.
- **`color-scheme: light` trong `style.css`:** Bootstrap 6 khai báo
  `color-scheme: light dark` và `--bs-bg-1: light-dark(var(--bs-gray-025), var(--bs-gray-950))`,
  nghĩa là trang tự đảo theo chế độ tối của hệ điều hành. Trên máy đang bật nền tối, khối
  Hero `.bg-white` thành chữ trắng trên nền trắng nên không đọc được; khoá `:root` về
  `light` giữ trang hiển thị đúng như thiết kế trên mọi máy.
- **Ba ảnh cùng chiều cao:** `.card-img-top { height:180px; object-fit:cover }` — ảnh gốc
  605×312px có tỉ lệ lệch nhau, dùng `cover` để cắt thay vì co giãn gây méo.
- **Thẻ cao bằng nhau không cần CSS riêng:** `h-100` trên `.card` cộng với `.card-body`
  flex cột mặc định của v6 khiến ba thẻ trong cùng `row` luôn bằng nhau dù mô tả dài ngắn
  khác nhau.

## Ảnh demo

![Giao diện bài 25 trên màn hình rộng](../docs/ex25-demo.png)

![Drawer trượt ra từ phải trên màn hình hẹp](../docs/ex25-drawer.png)
