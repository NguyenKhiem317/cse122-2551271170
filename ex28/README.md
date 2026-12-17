# Bài 28 — Trình chiếu ảnh Carousel & Tab (Bootstrap 6)

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 27](../ex27/README.md) · [Mục lục](../README.md) · [Bài 29 →](../ex29/README.md)

Trang giới thiệu hành trình du lịch dựng bằng **Bootstrap 6.0.0-alpha.2** nạp qua CDN
(JavaScript ở dạng module), gồm một **Carousel** trình chiếu ba danh thắng và một cụm
**Nav Pills / Tabs** chuyển ba mẩu thông tin. Nội dung đặt trong `.container` giới hạn
`max-width: 900px`, nền trang `.bg-1`, tiêu đề `.text-center .fg-primary .fw-bold`.

## Cấu trúc thư mục

```
ex28/
├── index.html      — carousel #trinh (3 slide + điều phủ) và nav-pills + tab-content
├── css/
│   └── style.css   — .container 900px, ảnh carousel cao 360px, color-scheme: light
└── images/
    ├── 1-vinh-ha-long.jpg   — 1600×640
    ├── 2-son-doong.jpg      — 1600×640
    └── 3-thac-ban-gioc.jpg  — 1600×640
```

Ba tấm ảnh tải từ Wikimedia Commons (tự do sử dụng), cắt tỉ lệ 2.5:1 đúng khung
900×360 của carousel và đặt tên theo đúng đề bài.

## Cách chạy

1. Mở trực tiếp `ex28/index.html` — cần kết nối internet vì Bootstrap nạp từ
   `cdn.jsdelivr.net`, hoặc
2. Chạy static server rồi truy cập `http://localhost:3000/ex28/`: `npx serve .`
   (hoặc Live Server trong VS Code).

Không cần build, không npm, không SASS.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">
<!-- cuối body -->
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

## Bảng lớp Bootstrap 6 và kết quả đo được

| Thành phần | Lớp | Tác dụng đo trên trình duyệt |
| --- | --- | --- |
| Thân trang | `bg-1 py-7` | `background-color: oklch(0.975994 0.00124681 245)`, đệm trên dưới 1.5rem |
| Khung nội dung | `container` + `max-width:900px` trong `style.css` | rộng 876px ở màn 1280px (900px trừ padding dọc của container) |
| Tiêu đề | `text-center fg-primary fw-bold` | `text-align:center`, `color: oklch(0.504 0.2016 240)`, `font-weight:700` |
| Carousel | `carousel carousel-overlay slide carousel-fade` | `.carousel{position:relative;display:flex;flex-direction:column;gap:.75rem}`; `.carousel-overlay` đổi màu chỉ báo sang `light-dark(white,black)` |
| Tự chạy | `data-bs-autoplay="true"` | v6 bỏ `data-bs-ride`; bundle có `SELECTOR_DATA_AUTOPLAY='[data-bs-autoplay="true"]'`, `Default.autoplay:false`, `interval:5000` |
| Đám mây ảnh | `carousel-inner` + `carousel-item position-relative` | `.carousel-fade .carousel-inner{display:grid;overflow:hidden}`, mỗi item `grid-area:1/1` |
| Ảnh | `d-block w-100` + `height:360px; object-fit:cover` | ảnh 1600×640 hiển thị 876×360, không méo hình |
| Hộp chú thích | `position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white text-center rounded px-7 py-3` | v6 **bỏ** `.carousel-caption`; đo được `background: oklch(0 0 none / 0.5)`, `color: rgb(255,255,255)`, `mb-12` = 3rem nên hộp nằm ngay trên hàng điều khiển |
| Hàng điều khiển | `carousel-overlay-controls` | `position:absolute; inset-block-end:1rem; inset-inline:1rem; display:flex; justify-content:space-between` — nút lùi bên trái, chỉ báo giữa, nút tiến bên phải |
| Mũi tên | `btn-icon btn-subtle theme-secondary` + `carousel-icon-prev` / `carousel-icon-next` | icon là `mask-image` tô bằng `background-color:currentColor`; `.carousel-icon-next{transform:scaleX(-1)}` |
| Chỉ báo | `carousel-indicators` + `data-bs-slide-to="0|1|2"` | `display:flex; justify-content:center`; item đang chạy giãn thành viên thuốc |
| Nhãn ẩn | `visually-hidden` | "Trước" / "Tiếp" đọc được bằng trình đọc màn hình, không hiện chữ |
| Cụm tab | `d-flex justify-content-center mt-9` bọc `ul.nav.nav-pills` | v6 `.nav-pills{display:inline-flex}` nên phải bọc flex mới căn giữa được; `mt-9` = 2rem |
| Nút tab | `nav-link` + `data-bs-toggle="tab"` + `data-bs-target="#tN"` | v6 dùng chung giá trị `tab` cho cả tabs lẫn pills; `.nav-pills .nav-link.active` tô `--bs-primary-bg` |
| Khung nội dung tab | `tab-content bg-body border p-7 mt-5 rounded shadow-sm` | `p-7` = 1.5rem, `mt-5` = 1rem |
| Pane | `tab-pane` (`#t1` thêm `show active`) | `.tab-pane{display:none}` + `.tab-pane.active{opacity:0}` có `transition:opacity .15s` — v6 tự fade, **không** cần lớp `.fade` |

## Tính năng & kỹ thuật

- **Thang khoảng cách mới của v6 (0–12):** `5` = 1rem, `7` = 1.5rem, `9` = 2rem,
  `12` = 3rem — các giá trị `mb-12`, `px-7`, `mt-9`, `mt-5` trong bài lấy đúng thang này.
- **`.slide` và `.carousel-fade`:** đề bài ghi `class="… slide"` theo thói quen v5, nhưng
  trong `bootstrap.min.css` 6.0.0-alpha.2 không còn quy tắc nào cho `.slide`; v6 đổi tên
  thành `.carousel-fade` (`_isFade(){return this._element.classList.contains("carousel-fade")}`).
  Bài giữ nguyên `slide` đúng đề và thêm `carousel-fade` để hiệu ứng chuyển mờ thật sự chạy.
- **Chú thích tự dựng bằng utility:** vì `.carousel-caption` đã bị bỏ, hộp chữ là một
  `div` tuyệt đối `bottom-0 start-50 translate-middle-x`, nền `bg-black bg-opacity-50`
  và chữ `fg-white`, trong đó `h5` là tên danh thắng, `p.mb-0` là mô tả.
- **Không cần JavaScript tự viết:** cả hai khối đều chạy bằng data-API của bundle —
  `data-bs-slide="prev|next"`, `data-bs-slide-to` cho carousel và
  `data-bs-toggle="tab"` + `data-bs-target` cho các tab.
- **Ảnh cắt sẵn theo khung hiển thị:** mỗi tấm xuất 1600×640 (gấp ~1.8 lần khung
  900×360) bằng `lanczos` + `unsharp`, nên `object-fit: cover` chỉ cắt bớt chứ không
  phóng to gây vỡ hạt.
- **`color-scheme: light` trong `style.css`:** Bootstrap 6 khai báo `light dark`, máy bật
  nền tối sẽ đảo màu lệch ảnh thiết kế của đề; khoá `:root` về `light` giữ giao diện ổn định.
- **Kiểm chứng tương tác:** đo trên DOM thật — bấm chỉ báo thứ ba thì
  `.carousel-item` số 3 và `.carousel-indicators button` số 3 nhận `.active`; bấm tab
  "Chi phí" thì `#t3` chuyển sang `tab-pane show active` với `display:block` còn `#t1`
  về `display:none`; `data-bs-autoplay="true"` gắn lớp `carousel-playing` và
  `--bs-carousel-interval: 5000ms` lên `#trinh`.

## Ảnh demo

![Carousel Vịnh Hạ Long và tab Giới thiệu](../docs/ex28-demo.png)

![Tab Lịch trình đang mở](../docs/ex28-tabs.png)
