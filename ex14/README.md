# Bài 14 — 6 kỳ quan thiên nhiên Việt Nam

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 13](../ex13/README.md) · [Mục lục](../README.md) · [Bài 15 →](../ex15/README.md)

Trang chuyên đề giới thiệu sáu kỳ quan thiên nhiên tiêu biểu của Việt Nam: Vịnh Hạ
Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long và Động
Phong Nha. Mỗi kỳ quan là một thẻ `article` gồm ảnh, tiêu đề đánh số và đoạn mô tả,
bố cục lưới 3 cột × 2 hàng; bấm vào thẻ để chọn, bấm `Esc` để bỏ chọn.

## Cấu trúc thư mục

```
ex14/
├── index.html      — header, đoạn dẫn nhập, lưới 6 thẻ kỳ quan
├── css/
│   └── style.css   — bảng màu xanh lá, lưới grid, media query 900px / 600px
├── js/
│   └── script.js   — đảm bảo số thứ tự 1–6, chọn thẻ bằng click, bỏ chọn bằng Esc
└── images/
    ├── vinh-ha-long.jpg            — Vịnh Hạ Long
    ├── hang-son-doong.jpg          — Hang Sơn Đoòng
    ├── thac-ban-gioc.jpg           — Thác Bản Giốc
    ├── fansipan.jpg                — Fansipan
    ├── dong-bang-song-cuu-long.jpg — Đồng bằng sông Cửu Long
    └── dong-phong-nha.jpg          — Động Phong Nha
```

Sáu ảnh là file riêng trong `images/` chứ không nhúng `data:image/jpeg;base64,…`:
`index.html` nhẹ (~3 KB), trình duyệt cache được từng ảnh và thời gian tải/parse
trang nhanh hơn.

## Cách chạy

1. Mở trực tiếp `ex14/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex14/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML, CSS và JavaScript thuần.

## Tính năng & kỹ thuật

- **Dải tiêu đề:** `<header>` nền `#2E7D32`, chữ vàng `#FFEB3B`, `text-align:center`,
  `padding:18px`.
- **Đoạn dẫn nhập:** `.dan-nhap` chữ `#1b5e20`, `font-style:italic`,
  `padding:14px 24px`, `border-bottom:1px solid #e0e6df` để ngăn cách với lưới.
- **Lưới 3 × 2:** `.luoi-ky-quan { display:grid; grid-template-columns:repeat(3, 1fr);
  gap:18px; padding:20px 24px }`.
- **Thẻ kỳ quan:** `.the` viền `1px solid #e0e6df`, bo góc `8px`; ảnh `height:150px`
  với `object-fit:cover` và `border-bottom:3px solid #2E7D32` tách khỏi phần chữ.
- **Chọn thẻ bằng JavaScript:** click bật class `.duoc-chon` (viền `box-shadow` xanh
  lá, `transition` mượt), bấm lại hoặc phím `Esc` để gỡ chọn.
- **Số thứ tự 1–6:** mỗi `h2` ghi sẵn số (`1. Vịnh Hạ Long` … `6. Động Phong Nha`);
  JS kiểm tra `/^\d+\./` và tự chèn số nếu thiếu, nên tiêu đề luôn đánh số 1 đến 6.
- **Ảnh nét từ bản mẫu của đề:** sáu ảnh cắt theo ô ảnh (273×136 px) rồi phóng 2×
  bằng `lanczos` kết hợp `unsharp=5:5:1.2` (JPEG `-q:v 4`) để ô `150px` hiển thị sắc
  nét, không vỡ hạt khi trình duyệt upscale.
- **Khai báo `width`/`height` trên `<img>`:** trình duyệt chừa sẵn tỉ lệ khung, trang
  không bị nhảy layout trong lúc ảnh tải.
- **Responsive:** `@media (max-width: 900px)` hạ lưới xuống `repeat(2, 1fr)`,
  `@media (max-width: 600px)` còn `1fr` và tiêu đề header giảm còn `22px`, nên trên
  điện thoại thẻ không bị bóp hẹp, ảnh và chữ vẫn đọc được.

## Ảnh demo

![Giao diện bài 14](../docs/ex14-demo.png)
