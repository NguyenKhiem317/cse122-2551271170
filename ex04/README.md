# Bài 04 — Đà Nẵng, thành phố đáng sống

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 03](../ex03/README.md) · [Mục lục](../README.md) · [Bài 05 →](../ex05/README.md)

Trang giới thiệu thành phố Đà Nẵng: cầu Rồng, sông Hàn, Bà Nà Hills và bán đảo
Sơn Trà. Đây là bài tập trình bày khối văn bản cơ bản — banner, tiêu đề phụ,
chữ rơi và `object-fit` cho ảnh — dựng theo luồng khối (block flow), chỉ dùng
`float` cho chữ cái đầu đoạn.

## Cấu trúc thư mục

```
ex04/
├── index.html      — tiêu đề kép, ảnh banner, hai đoạn văn, thanh tiêu đề phụ
├── css/
│   └── style.css   — object-fit, drop cap, title-bar, transform, media query
└── images/
    └── da-nang.jpg — toàn cảnh Đà Nẵng về đêm bên sông Hàn
```

## Cách chạy

1. Mở trực tiếp `ex04/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex04/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML và CSS thuần.

## Tính năng & kỹ thuật

- **Tiêu đề kép trong một `h1`:** `h1 span { display:block; font-size:0.7em }` —
  dòng "Thành phố đáng sống" xuống thành dòng phụ nhỏ hơn mà vẫn nằm trong cùng
  thẻ tiêu đề, giữ đúng thứ hạng heading.
- **Ảnh banner cắt không vỡ hình:** `.anh-banner { height:280px;
  max-height:280px; object-fit:cover }` kèm `display:block; width:100%` và
  `border-radius:8px` — ảnh nào cũng lấp đúng ô 280px, phần thừa bị cắt đều.
- **Chữ rơi (drop cap):** `p::first-letter { color:#C62828; font-size:3rem;
  float:left; line-height:0.85; padding:0.1rem 0.35rem 0 0 }` — chữ cái đầu đỏ,
  lớn gấp ba thân chữ.
- **Thanh tiêu đề phụ:** `.title-bar { text-align:right; padding:8px 16px;
  font-weight:600 }` nền `#1565C0` chữ `#fff`, tách đoạn dẫn khỏi đoạn thân.
- **Bảng màu tối giản:** `#1565C0` cho tiêu đề và thanh, `#C62828` cho chữ rơi,
  `#f5f7fa` cho nền trang, `#333` cho thân chữ, `#fff` cho khối bài viết.
- **Khung bài viết giữa trang:** `article { max-width:800px; margin:0 auto;
  padding:24px 32px }` trên nền trang `padding:24px`.
- **Nổi khối nhẹ:** `box-shadow: 0 2px 8px rgba(0,0,0,.08)` — đủ để phân biệt
  khối trắng với nền xám nhạt mà không loè loẹt.
- **Nhấn mạnh trong đoạn:** hai `<strong>` làm nổi các địa danh trong đoạn dẫn.
- **Dòng chữ dễ đọc:** `line-height:1.6`, font `"Segoe UI", Arial, sans-serif`,
  `h1 { text-transform:uppercase; font-size:26px }`.
- **`transform` cho banner:** `.anh-banner:hover { transform:scale(1.02) }` kèm
  `transition: transform .35s ease, box-shadow .35s ease` — ảnh phồng nhẹ và đổ
  bóng xanh khi rê chuột, không làm vỡ khung 280px vì `transform` không đổi flow.
- **`transform` cho thanh tiêu đề phụ:** `.title-bar:hover { translateY(-2px) }`
  — thanh nâng lên 2px kèm bóng đổ, tạo cảm giác nổi khỏi mặt giấy.
- **`transform` cho chữ rơi:** `p::first-letter { transform: rotate(-2deg) }` —
  chữ cái đầu nghiêng nhẹ, đủ để nhận ra mà không lệch dòng.
- **Thích ứng màn hình nhỏ:** `@media (max-width:600px)` chỉ giảm padding của
  `body`, `article` và `.title-bar`; các thông số đề bài yêu cầu (26px, 280px,
  3rem, bo góc 8px) giữ nguyên ở mọi kích thước.
- **Tôn trọng tuỳ chọn giảm chuyển động:** `@media (prefers-reduced-motion:reduce)`
  tắt `transition` và đưa mọi `transform` về `none`.

## Ảnh demo

![Giao diện bài 04](../docs/ex04-demo.png)
