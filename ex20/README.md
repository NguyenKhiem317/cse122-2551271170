# Bài 20 — Hiệu ứng ảnh: CSS3 Filter & Transform

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 19](../ex19/README.md) · [Mục lục](../README.md) · [Bài 21 →](../ex21/README.md)

Phòng trưng bày hiệu ứng ảnh tương tác: một tấm ảnh hoa hồng và thanh 13 nút, mỗi nút
áp một hiệu ứng lên ảnh. Bài tập nâng các filter cũ của IE
(`progid:DXImageTransform.Microsoft.*`) lên **CSS3 `filter` / `transform` / `mask`**,
có cả bộ lọc SVG động cho hiệu ứng gợn sóng.

## Cấu trúc thư mục

```
ex20/
├── index.html      — khung ảnh, 13 nút data-hieu-ung, thanh chỉ dẫn, <svg> filter
├── css/
│   └── style.css   — nền radial-gradient, panel #1C2226, transition .5s
└── images/
    └── hoahong.gif — bông hồng làm vật thử hiệu ứng
```

## Cách chạy

1. Mở trực tiếp `ex20/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex20/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build. Hiệu ứng `sóng` cần trình duyệt hỗ trợ SVG filter; nếu
không có, ảnh chỉ giữ các hiệu ứng CSS3.

## Tính năng & kỹ thuật

- **Mười ba hiệu ứng một nút bấm:** `gray` (mặc định), `xray`, `invert`, `flipH`,
  `flipV`, `glow`, `shadow`, `boldShadow`, `dropShadow`, `blur`, `wave`, `mask`,
  `alpha` — mỗi `<button>` mang `data-hieu-ung`, JS đọc `this.dataset.hieuUng` nên
  thêm hiệu ứng mới chỉ cần thêm một phần tử dữ liệu, không viết lại handler.
- **Bảng mô tả trong một object:** `hieuUng` lưu ba mục cho mỗi hiệu ứng — `ie` (chuỗi
  progid cũ của IE), `css3` (nhãn) và giá trị hiện đại — vừa để vẽ chỉ dẫn, vừa làm
  bảng đối chiếu "IE cũ → CSS3 mới".
- **Chuyển hiệu ứng mượt:** `fx()` dựng danh sách hàm lọc theo cùng một khuôn, nên khi
  đổi hiệu ứng các hàm `filter` vẫn khớp số lượng và `transition: filter .5s ease,
  transform .5s ease, opacity .5s ease` chạy được thay vì nhảy cóc; kèm
  `will-change: filter, transform` để trình duyệt tối ưu lớp.
- **Hiệu ứng gợn sóng bằng SVG:** `<svg>` ẩn định nghĩa `<filter id="lenSong">` với
  `feTurbulence type="fractalNoise" baseFrequency="0.012 0.035"` có `<animate dur="9s">`
  và `feDisplacementMap scale="26"` — ảnh rung theo thời gian thật, không cần canvas.
- **Hiệu ứng mặt nạ:** `mask-image: radial-gradient(circle at 50% 45%, #000 35%,
  transparent 78%)` (kèm tiền tố `-webkit-`) do JS gán, làm ảnh mờ dần ra biên.
- **Lật ảnh bằng transform:** `flipH` / `flipV` dùng `transform: scaleX(-1)` /
  `scaleY(-1)`.
- **Nút đang chọn nổi bật:** class `.chon` nền `#0D6EFD`, viền `#4D9BFF`, chữ `#FFFFFF`;
  nút thường nền `#313D47`, `:hover` lên `#3D4B57`, `:active` `translateY(1px)`.
- **Tiêu đề chữ vàng ánh kim:** `background-clip:text; color:transparent` trên gradient
  sáu điểm dừng (`#7A5C12 #D4A72C #FFF3B0 #E8C15A #9C7A1F #F6D97A`) cộng
  `text-shadow: 0 0 22px rgba(212,167,44,.18)` — chữ lộ màu gradient thay vì màu đặc.
- **Giao diện tối:** nền `radial-gradient(circle at 50% 0%, #2B3540 0%, #151A1F 60%,
  #0D1114 100%)`, panel `#1C2226` viền `#303A42` bo góc `12px`, ảnh
  `box-shadow: 0 18px 40px rgba(0,0,0,.55)`.
- **Chỉ dẫn cập nhật theo nút:** `apDung(ma)` ghi `chiDan.innerHTML` mô tả hiệu ứng và
  mã IE tương ứng, `addEventListener('click')` gắn qua
  `querySelectorAll('#thanhNut button')`, trang khởi động bằng `apDung('gray')`.

## Ảnh demo

![Giao diện bài 20](../docs/ex20-demo.png)
