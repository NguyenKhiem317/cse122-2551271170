# Bài 03 — Vịnh Hạ Long, kỳ quan thiên nhiên thế giới

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 02](../ex02/README.md) · [Mục lục](../README.md) · [Bài 04 →](../ex04/README.md)

Trang báo dạng bài viết dài về Vịnh Hạ Long: sapo nổi bật trên nền xanh đậm, ảnh
bài viết đặt bên phải với chú thích, hai đoạn thân bài mở đầu bằng chữ rơi (drop
cap). Bài tập luyện bố cục báo chí với `float`, typography và `clamp()`.

## Cấu trúc thư mục

```
ex03/
├── index.html      — bài viết, sapo, figure/figcaption, thân bài
├── css/
│   └── style.css   — biến CSS ở :root, drop cap, clamp(), responsive
└── images/
    └── vinh-ha-long.jpg — bãi cát, rặng dừa và mặt biển
```

## Cách chạy

1. Mở trực tiếp `ex03/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex03/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Font chữ lấy qua Google Fonts bằng `<link>` trong `index.html`, vì vậy khi mở
không có mạng trang vẫn chạy nhưng sẽ rơi về font dự phòng.

## Tính năng & kỹ thuật

- **Bảng màu và font dựng sẵn trong biến CSS:** `:root` khai báo `--sea:#0a5c8a`,
  `--navy:#0b3d5c`, `--ink:#26333c`, `--paper:#ffffff`,
  `--serif:"Lora", Georgia, "Times New Roman", serif` và
  `--display:"Playfair Display", "Lora", Georgia, serif`.
- **Nền chuyển sắc cho cả trang:** `linear-gradient(180deg, #7ec8e3, #0a5c8a)` —
  mô phỏng mặt nước đổi màu từ nông xuống sâu.
- **Sapo nổi bật:** `.sapo` nền `var(--navy)`, chữ `#ffffff`, tách khỏi thân bài.
- **Ảnh float kèm chú thích:** `figure.anh-vinh { float:right; width:300px;
  max-width:45%; margin:4px 0 14px 24px }` — dùng `figure`/`figcaption` đúng ngữ
  nghĩa HTML cho ảnh có chú thích.
- **Chữ rơi (drop cap):** `.than-bai::first-letter { font-size:3rem; float:left;
  line-height:0.85; padding:0.1rem 0.4rem 0 0 }` — chữ cái đầu tiên của mỗi đoạn
  thân bài phóng to và trôi trong dòng chữ.
- **Tiêu đề co giãn theo màn hình:** `font-size: clamp(1.7rem, 1.2rem + 2vw,
  2.4rem)` — không cần media query riêng cho cỡ chữ.
- **Ảnh không vỡ tỷ lệ:** `img { display:block; width:100%; height:auto }`.
- **Typography báo chí:** `text-wrap:balance` cho tiêu đề cân dòng, `hyphens:auto`
  gạch nối từ, `overflow-wrap:break-word` chống tràn, `letter-spacing:-0.01em`,
  `-webkit-font-smoothing:antialiased` và `text-rendering:optimizeLegibility`.
- **Đổ bóng hai lớp:** `box-shadow: 0 30px 60px -22px rgba(6,40,66,0.55),
  0 10px 26px -14px rgba(6,40,66,0.4)` — lớp xa tạo khối, lớp gần giữ sát chân.
- **Responsive:** `@media (max-width:680px)` huỷ `float:none; width:100%` cho ảnh
  để trên màn điện thoại ảnh chiếm nguyên dòng, không bóp chữ.
- **SEO cơ bản:** có `<meta name="description">` và `alt` mô tả đầy đủ cho ảnh.

## Ảnh demo

![Giao diện bài 03](../docs/ex03-demo.png)
