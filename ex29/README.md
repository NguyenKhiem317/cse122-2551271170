# Bài 29 — Bảng kết quả học tập (Bootstrap 6)

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 28](../ex28/README.md) · [Mục lục](../README.md) · [Bài 30 →](../ex30/README.md)

Trang "Bảng kết quả học tập" dựng bằng **Bootstrap 6.0.0-alpha.2** nạp qua CDN, đúng cây
tệp bắt buộc của đề. Bài này là bài thực hành bộ **lớp màu và khoảng cách mới của v6**:
huy hiệu trạng thái dùng `theme-success` / `theme-warning` thay cho `text-bg-*` của v5,
đầu bảng tối dùng `data-bs-theme="dark"` thay cho `.table-dark` (đã bị bỏ), và thang
khoảng cách mở rộng 0–12 nên `p-7` = 1.5rem chứ không phải hết cỡ ở 5 như v5.

## Cấu trúc thư mục

```
ex29/
├── index.html      — thanh tiêu đề + huy hiệu học kỳ, bảng 5 sinh viên, phân trang, script module
└── css/
    └── style.css   — color-scheme: light và khoảng trống quanh thẻ
```

## Cách chạy

1. Mở trực tiếp `ex29/index.html` bằng trình duyệt — cần kết nối internet vì Bootstrap
   nạp từ `cdn.jsdelivr.net`, hoặc
2. Chạy một static server rồi truy cập `http://localhost:3000/ex29/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — không npm, không SASS.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">
<!-- cuối body -->
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

## Bảng lớp Bootstrap 6 và giá trị đo được

| Thành phần | Lớp / thuộc tính Bootstrap 6 | Ý nghĩa hiển thị (đo trên trình duyệt) |
| --- | --- | --- |
| Thân trang | `body.bg-1` | `.bg-1{background-color:var(--bs-bg-1)}` với `--bs-bg-1: light-dark(gray-025, gray-950)` → nền `#f6f7f8` |
| Khung nội dung | `container` → `card shadow-sm` → `card-body p-7` | `.p-7{padding:1.5rem}` đo ra 24px; `shadow-sm` = `0 1px 2px rgb(0 0 0 / .096)` |
| Thanh tiêu đề | `d-flex justify-content-between align-items-center mb-5` | `.mb-5{margin-block-end:1rem}` đo ra 16px — tiêu đề và huy hiệu cùng trục ngang |
| Huy hiệu học kỳ | `badge badge-lg theme-primary` | `theme-primary` cấp `--bs-theme-bg` xanh `oklch(.6 .24 240)`, `.badge-lg` đệm `8px 16px`, chữ trắng, bo `12px` |
| Bảng | `table table-striped table-hover align-middle` | v6 vẫn giữ ba lớp này; xem dòng dưới về cách tô màu |
| Xen kẽ dòng | `.table-striped>tbody>tr:nth-of-type(odd)>*` | `--bs-table-striped-bg-factor:5%` — kẻ sọc **bằng `box-shadow: inset 0 0 0 9999px`**, nên `background-color` của ô vẫn là trắng |
| Di chuột | `.table-hover>tbody>tr:hover>*` | `--bs-table-hover-bg-factor:7.5%`, đậm hơn sọc một bậc |
| Căn dọc | `align-middle` | `.table` đặt `--bs-table-cell-vertical-align: top`, lớp này đổi ô thành `vertical-align: middle` |
| Đầu bảng tối | `<thead data-bs-theme="dark">` | `[data-bs-theme=dark]{color-scheme:dark}` làm `--bs-bg-body: light-dark(white, gray-975)` đảo sang gần đen: ô đo ra `oklch(.144 .0048 245)`, chữ `oklch(.96 …)`, `font-weight:700` |
| Phân trang | `pagination justify-content-center mb-0` | Trang hiện hành tô theo `.active>.page-link`, nút "Trước" mờ theo `.disabled>.page-link` |
| Cuộn ngang | `table-responsive` | `overflow-x:auto` + `container-type:inline-size` — bản thân bảng rộng 403px, khung chứa hẹp hơn thì bảng cuộn trong nó, trang không cuộn |

## Tính năng & kỹ thuật

- **Bảng đúng 6 cột, 5 hàng** theo đề: `#`, Mã SV, Họ và tên, Lớp, Điểm TB, Trạng thái;
  ô tiêu đề dùng `scope="col"`.
- **`data-bs-theme="dark"` thay cho `.table-dark`:** v6 bỏ lớp bảng tối, nên phần đầu bảng
  tự đặt lại `color-scheme` cho cây con. Nhờ đó nền ô chuyển tối, chữ chuyển sáng mà thân
  bảng vẫn theo chế độ sáng.
- **`theme-*` thay cho `text-bg-*`:** `.badge` trong v6 lấy màu theo
  `background-color: var(--bs-theme-bg, var(--bs-badge-bg))` và
  `color: var(--bs-theme-contrast, …)`, nên chỉ cần thêm `theme-success` / `theme-warning`
  là có nền và chữ tự tương phản (xanh lá chữ trắng, vàng chữ tối).
- **Phân trang không tải lại trang:** `href="#"` kèm `event.preventDefault()` trong script.
- **Script `type="module"` nội tuyến** (yêu cầu khuyến khích): đánh dấu các ô số bằng
  `data-page="1|2|3"`, khi bấm thì xoá `.active` và `aria-current` khỏi mọi mục rồi gán lại
  cho mục vừa bấm — kiểm chứng: sau khi bấm trang 2, danh sách lớp là
  `disabled | (trống) | active+page | (trống) | (trống)`.
- **`aria-current="page"`** đặt trên thẻ `a` của trang đang chọn và **`aria-disabled` +
  `tabindex="-1"`** trên nút "Trước" bị khoá, để trình đọc màn hình nói đúng trạng thái.
- **`color-scheme: light` trong `style.css`:** Bootstrap 6 khai báo `color-scheme: light dark`
  nên máy bật nền tối sẽ đảo màu toàn trang, lệch ảnh thiết kế; khoá `:root` về `light` giữ
  giao diện ổn định, còn `thead` vẫn tối vì `data-bs-theme="dark"` đặt lại `color-scheme`.
- **Thu hẹp trình duyệt dưới 403px** (theo Mẹo của đề) thì `.table-responsive` xuất hiện
  thanh cuộn ngang, bảng không vỡ khung trang.

## Ảnh demo

![Bảng kết quả học tập bài 29 trên màn hình 1280px](../docs/ex29-demo.png)
