# Bài 30 — Bảng điều khiển quản trị CSE.TLU Admin (Bootstrap 6)

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

Trang admin toàn màn hình dựng bằng **Bootstrap 6.0.0-alpha.2** nạp qua CDN, gồm hai cột:
thanh bên trái cố định 230px màu đảo và vùng nội dung `main.col` tự co chiếm phần còn lại.
Bài này là bài thuần HTML + CSS — không có JavaScript tự viết, toàn bộ tương tác là lớp
utility của v6. Ba điểm phải đổi so với thói quen v5: `bg-dark` → `bg-inverse`,
`text-white` → `fg-white`, `btn-primary` → `btn-solid theme-primary`, và script của v6 chỉ
có dạng **ES module** nên thẻ `<script>` bắt buộc mang `type="module"`.

## Cấu trúc thư mục

```
ex30/
├── index.html      — aside.sidebar + main.col: header, 4 thẻ KPI, khối Tiến độ theo chương
└── css/
    └── style.css   — .sidebar { width: 230px }, .progress { --bs-progress-height: 6px }
```

## Cách chạy

1. Mở trực tiếp `ex30/index.html` bằng trình duyệt — cần kết nối internet vì Bootstrap
   nạp từ `cdn.jsdelivr.net`, hoặc
2. Chạy một static server rồi truy cập `http://localhost:3000/ex30/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — không npm, không SASS.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">
<!-- cuối body -->
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

## Bảng thông số thiết kế

| Khu vực | Cấu trúc lớp Bootstrap 6 | Giải thích kỹ thuật |
| --- | --- | --- |
| Khung toàn màn hình | `container-fluid px-0` > `row g-0 min-vh-100` | Trải rộng 100% chiều ngang, cao tối thiểu `100vh`. Ở v6 `.row` dùng `gap` cho khe hở cột (`--bs-gutter-x/y`), nên `g-0` đặt cả hai về `0` để sidebar dính sát vùng nội dung. |
| Sidebar cố định 230px | `aside.sidebar bg-inverse fg-white p-5` + `main.col p-7` | `bg-inverse` (`--bs-inverse-bg: light-dark(gray-900, gray-025)`) thay `bg-dark`, `fg-white` thay `text-white`; `p-5` = `padding:1rem`, `p-7` = `1.5rem`. Cột `main.col` mang `flex:1 0 0` nên tự giãn hết phần còn lại. |
| Tiêu đề quản trị | `h5 fw-bold border-bottom pb-3` | Viền `1px` đáy + `padding-block-end:.5rem` tạo vạch kẻ dưới chữ *CSE.TLU Admin*. |
| Menu dọc | `ul.nav flex-column gap-1 mt-5` + `li.nav-item` > `a.nav-link w-100 justify-content-start` | Ở v6 `.nav-link` là flex căn giữa (`align-items:center; justify-content:center`), nên phải thêm `w-100` để mục rộng hết cột và `justify-content-start` để chữ quay về bên trái. `gap-1` = `.25rem`, `mt-5` = `1rem`. |
| Mục đang chọn | `active bg-primary fg-white rounded` + `aria-current="page"` | `rounded` = `border-radius:.5rem`; `aria-current` đánh dấu vị trí hiện tại cho công nghệ hỗ trợ. |
| Mục chưa chọn | `fg-white fg-opacity-50` | `color-mix(in oklch, var(--bs-fg) 50%, transparent)` — chữ trắng mờ, thay cho `text-white-50` của v5. |
| Thanh tiêu đề đầu trang | `d-flex justify-content-between align-items-center mb-7` | Tiêu đề sát trái, nút sát phải, `mb-7` = `1.5rem`. |
| 4 thẻ KPI | `row g-5` + 4 × `md:col-3` > `card shadow-sm border-0 h-100` > `card-body` | `4 × 3 = 12` cột từ breakpoint `md` (`@media (width>=768px)`); dưới 768px `md:col-3` không áp nên `.row > * { width:100% }` trả mỗi thẻ về một hàng. `g-5` = gutter `1rem`; `.card-body` đệm `var(--bs-spacer-6)` = `1.25rem`. |
| Nhãn & con số | `div.fg-3.text-sm` + `h3.fw-bold.fg-*.mb-0` | `fg-3` = `--bs-fg-3` (xám bậc 3), `text-sm` = `.875rem/1.5`; màu con số lấy theo `fg-primary` / `fg-success` / `fg-warning` / `fg-danger`. |
| Thanh tiến độ | `progress[role=progressbar]` > `progress-bar theme-*` + `style="width:..%"` | Chiều cao mặc định của v6 là `--bs-progress-height:1rem` (16px); `style.css` ép về `6px`. `aria-valuenow` mang đúng tỉ lệ phần trăm đang hiển thị. |
| Danh sách phẳng | `ul.list-group.list-group-flush` > `li.list-group-item.d-flex.justify-content-between.align-items-center` | `list-group-flush` bỏ viền ngoài và bo góc của `.list-group` để khối khít trong `.card`; mỗi hàng vẫn giữ viền đáy `1px` làm kẻ phân cách. |
| Huy hiệu trạng thái | `badge theme-success` / `theme-primary` / `theme-info` / `theme-warning` | `.badge` lấy nền `var(--bs-theme-bg)` và chữ `var(--bs-theme-contrast)`, bo góc `--bs-radius-7`, `font-size: clamp(12px,.75em,.75em)`. |
| Nút chính | `button.btn-solid.theme-primary.btn-sm` | `--bs-btn-bg: var(--bs-theme-bg)`; v6 không còn `.btn-primary` nên nút không cần lớp `.btn`. |

## Tính năng & kỹ thuật

- **Một lớp `theme-*` dùng được cho ba loại phần tử.** Cùng `theme-primary` gắn lên nút
  (`.btn-solid`), huy hiệu (`.badge`) và thanh tiến độ (`.progress-bar`) đều cho đúng một
  màu, vì cả ba cùng đọc cặp biến `--bs-theme-bg` / `--bs-theme-contrast` mà `.theme-*`
  khai báo. Đổi màu chỉ cần sửa một class.
- **CSS của bài thắng CSS của Bootstrap mà không cần `!important`.** Bootstrap 6 đặt toàn
  bộ quy tắc trong `@layer`, còn `css/style.css` nạp sau và nằm ngoài layer, nên
  `.sidebar { width: 230px }` và `.progress { --bs-progress-height: 6px }` tự động ưu tiên
  cao hơn. Đây là lý do `style.css` chỉ có ba khối mà không cần `!important` hay độ đặc hiệu cao.
- **Bỏ khe hở giữa hai cột bằng `g-0`.** v6 tính khoảng cách cột qua `gap` của `.row` thay vì
  `padding` của `.col` như v5; `g-0` đặt `--bs-gutter-x:0px` và `--bs-gutter-y:0` nên thanh
  bên áp sát mép nội dung đúng như ảnh thiết kế.
- **`color-scheme: light` khoá bảng màu.** `--bs-inverse-bg` và `--bs-fg-3` đều viết bằng
  `light-dark()`, và Bootstrap khai báo `color-scheme: light dark`; trên máy đang bật nền tối
  sidebar sẽ đảo sang gần trắng và lệch thiết kế. `:root { color-scheme: light }` giữ nguyên
  màu như ảnh mẫu trên mọi máy.
- **Responsive không cần media query tự viết.** `md:col-3` là variant của v6 (viết thẳng trong
  HTML, không phải `col-md-3`): từ 768px bốn thẻ xếp một hàng, dưới 768px mỗi thẻ một hàng.
- **Bốn số liệu đúng đề bài:** `Sinh viên 128` (thanh 80%), `Đã nộp 96` (75%),
  `Chưa nộp 32` (25%), `Điểm TB 7.8` (78%); bốn chương lần lượt
  `Hoàn thành 100%` / `Đang học 85%` / `Đang học 70%` / `Mới mở 50%`.
- **Tiếp cận:** liên kết menu mang `aria-current="page"` cho mục đang chọn, mỗi
  `.progress` mang `role="progressbar"` cùng `aria-valuemin/max/now` và `aria-label` mô tả
  số liệu, nội dung đặt theo thứ tự đọc (sidebar → tiêu đề → KPI → tiến độ).

## Ảnh demo

![Bảng điều khiển CSE.TLU Admin trên màn hình 1280px](../docs/ex30-demo.png)

![Dưới 768px bốn thẻ KPI xếp chồng, mỗi thẻ một hàng](../docs/ex30-responsive.png)

---

**Tác giả:** Nguyễn Hòa Khiêm — Mã sinh viên 2551271170, học phần CSE122.
