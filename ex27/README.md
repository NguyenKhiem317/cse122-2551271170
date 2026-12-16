# Bài 27 — Danh lam thắng cảnh với Card, Dialog & Accordion (Bootstrap 6)

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 26](../ex26/README.md) · [Mục lục](../README.md) · [Bài 28 →](../ex28/README.md)

Trang giới thiệu ba địa danh dựng bằng **Bootstrap 6.0.0-alpha.2** nạp qua CDN, kết hợp
đúng ba thành phần của đề: **Card** cho lưới địa danh, **Accordion** cho khối câu hỏi
thường gặp và **Dialog** cho hộp thoại chi tiết. Điểm đáng chú ý của v6 là hộp thoại
không còn là `.modal` nữa mà là component `Dialog` bọc thẻ `<dialog>` gốc của HTML, còn
accordion không dùng `.collapse` mà dùng `<details>` — nên cả hai đều chạy được gần như
không cần JavaScript tự viết.

## Cấu trúc thư mục

```
ex27/
├── index.html      — lưới 3 thẻ địa danh, accordion 2 mục, hộp thoại #md, script module
├── css/
│   └── style.css   — .card-img-top { height:175px; object-fit:cover } và color-scheme
└── images/
    ├── 2-son-doong.jpg   — 1210×624
    ├── 5-mekong.jpg      — 1210×624
    └── 6-phong-nha.jpg   — 1204×624
```

## Cách chạy

1. Mở trực tiếp `ex27/index.html` bằng trình duyệt — cần kết nối internet vì Bootstrap
   nạp từ `cdn.jsdelivr.net`, hoặc
2. Chạy một static server rồi truy cập `http://localhost:3000/ex27/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — không npm, không SASS.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">
<!-- cuối body -->
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

## Bảng lớp Bootstrap 6 và kết quả đo được

| Thành phần | Lớp Bootstrap 6 | Tác dụng hiển thị đo trên trình duyệt |
| --- | --- | --- |
| Thân trang | `bg-1 py-7` | Nền xám nhạt `oklch(0.976 …)`, đệm trên dưới 1.5rem |
| Khung nội dung | `container` | `width:100%; margin-inline:auto; padding-inline:12px`; 960px từ 1024px |
| Tiêu đề trang | `text-center fg-danger` trên `<h2>` | Căn giữa, chữ đỏ `oklch(0.504 0.185 20)`, `font-size: 28px` |
| Lưới thẻ | `row g-7` | `--bs-gutter-x/y: 1.5rem` — đo được `column-gap: 24px` |
| Cột thẻ | `col-12 sm:col-6 lg:col-4` | 1 cột dưới 576px, 2 cột từ 576px, 3 cột từ 1024px (variant `sm:`/`lg:` thay cho `.col-sm-6` của v5) |
| Thẻ | `card h-100 shadow-sm` | Ba thẻ cao bằng nhau trong cùng một hàng, viền đổ bóng nhẹ |
| Ảnh | `card-img-top` + CSS riêng | Cao 175px, `object-fit: cover` nên ảnh 1210×624 bị cắt chứ không giãn |
| Thân thẻ | `card-body` | v6 đã là `display: flex; flex-direction: column` — vì thế `mt-auto` đẩy được nút xuống đáy |
| Mô tả | `card-text fg-3` | Chữ xám mờ `--bs-fg-3` |
| Nút chi tiết | `btn-solid theme-danger mt-auto w-100` | Nền đỏ `oklch(0.6 0.22 20)`, chữ trắng, `border-radius: 8px`, `padding: 6px 12px`, chiếm hết chiều ngang thẻ; v6 không cần lớp `.btn` và không còn `.btn-danger` |
| Accordion | `accordion theme-primary mt-7 shadow-sm` | `margin-top: 24px`; `theme-primary` tô màu xanh cho mục đang mở |
| Mục accordion | `<details class="accordion-item" name="ac">` | Cùng `name` nên mở mục này tự đóng mục kia — **không cần JavaScript** |
| Đầu đề mục | `summary.accordion-header` | `display:flex; cursor:pointer`, dấu mặc định của `<summary>` ẩn qua `.accordion-header::-webkit-details-marker{display:none}`; mục mở có nền `oklch(0.92 0.048 240)` và chữ xanh `oklch(0.504 0.202 240)` |
| Biểu tượng | `svg.accordion-icon` | 16×16, `margin-inline-start:auto` đẩy sang phải; `.accordion-item[open]>.accordion-header .accordion-icon` quay `rotate(-180deg)` nên mũi tên đổi hướng khi mở |
| Nội dung mục | `accordion-body` | Đệm 1rem 1.25rem, bo góc dưới theo accordion |
| Hộp thoại | `<dialog class="dialog" id="md">` | 500×230, `border-radius: 12px`; `.dialog:not(.dialog-instant)::backdrop` phủ nền mờ — trình duyệt tự lo nền tối, phím Esc và giữ tiêu điểm |
| Đầu / thân / cuối | `dialog-header`, `dialog-body`, `dialog-footer` | Viền phân cách, footer `display:flex` căn nút về cuối |
| Đóng | `btn-close` (20×20) và `btn-solid theme-secondary` mang `data-bs-dismiss="dialog"` | Hai đường đều đóng được hộp thoại mà không cần viết hàm hide |

## Tính năng & kỹ thuật

- **Ba thẻ đúng dữ liệu của đề:** Hang Sơn Đoòng, Đồng bằng sông Cửu Long, Động Phong Nha —
  mỗi thẻ có `h5.card-title`, `p.card-text.fg-3` và nút "Chi tiết" chiếm hết chiều ngang
  (`w-100`) nằm sát đáy thẻ nhờ `mt-auto` trong `.card-body` flex column.
- **Dữ liệu đặt trong thuộc tính `data-*`:** mỗi nút mang `data-title` (tên địa danh) và
  `data-info` (lịch trình + giá vé), nên HTML chỉ có một hộp thoại duy nhất cho cả ba thẻ.
- **Hộp thoại là `<dialog>` gốc, không phải `.modal`:** Bootstrap 6 bỏ `.modal` và thay bằng
  component `Dialog`; mở/đóng qua `data-bs-toggle="dialog"` + `data-bs-target="#md"` và
  `data-bs-dismiss="dialog"`, nền mờ, phím Esc và vòng tiêu điểm do trình duyệt đảm nhiệm.
- **Nạp dữ liệu lúc mở bằng sự kiện `show.bs.dialog`:** trong `<script type="module">` nghe
  sự kiện này trên `#md`; `event.relatedTarget` chính là nút "Chi tiết" vừa bấm nên chỉ cần
  đọc `dataset.title` / `dataset.info` rồi gán vào `#mdTitle` / `#mdBody`.
- **`textContent` chứ không `innerHTML`:** nội dung đưa vào hộp thoại được hiển thị như văn
  bản thường, tránh chuỗi dữ liệu bị trình duyệt parse thành HTML.
- **Accordion đóng/mở bằng HTML thuần:** hai `<details class="accordion-item" name="ac">`
  cùng tên tạo hành vi loại trừ (exclusive) — mục 1 mang thuộc tính `open` nên mặc định mở,
  mục 2 mặc định đóng, bấm sang mục này thì mục kia tự đóng, không có một dòng JS nào.
- **`color-scheme: light` trong `style.css`:** Bootstrap 6 khai báo `color-scheme: light dark`
  nên trên máy bật nền tối trang tự đảo màu và lệch so với ảnh thiết kế của đề; khoá `:root`
  về `light` giữ giao diện ổn định trên mọi máy.
- **Không dùng API bị bỏ:** v6 không còn biến toàn cục `bootstrap`, `.modal`, `.collapse`
  cho accordion, `.btn-danger`, `.text-muted`, `col-sm-6`; trang chỉ dùng `btn-solid theme-*`,
  `fg-3`, `fg-danger`, `sm:col-6`, `lg:col-4`.
- **Ảnh lấy từ bộ ảnh Việt Nam của bài 11** (`images/2-son-doong.jpg`, `5-mekong.jpg`,
  `6-phong-nha.jpg`) để đúng tên tệp ảnh đề yêu cầu, không thay bằng ảnh khác.
- **Ảnh được làm nét lại bằng ffmpeg, vẫn giữ nguyên nội dung và tên tệp:** ảnh gốc của bộ
  bài 11 chỉ 605×312 và nén nặng nên vỡ khối JPEG, mờ khi trình duyệt thu xuống ô 296px. Chuỗi lọc
  `scale=iw*2:ih*2:flags=lanczos` → `hqdn3d=1.5:1.5:3:3` → `unsharp=7:7:1.4:7:7:0.0` rồi xuất
  `-q:v 2` nâng ảnh lên 1210×624, tức gấp ~4 lần ô hiển thị 296×175: trình duyệt downsampling
  thay vì upsampling nên cạnh vách đá, thân thuyền và khối nhũ rõ hơn mà không bị viền sáng.

## Ảnh demo

![Giao diện bài 27 trên màn hình 1280px](../docs/ex27-demo.png)

![Hộp thoại Dialog hiển thị lịch trình và giá vé](../docs/ex27-dialog.png)
