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
│   └── style.css   — bảng màu xanh lá, lưới grid, khung thẻ bo góc 8px
└── js/
    └── script.js   — đánh số thẻ, chọn thẻ bằng click, bỏ chọn bằng phím Esc
```

Cấu trúc nộp của đề không có thư mục `images/`, nên sáu ảnh được nhúng thẳng vào
`index.html` dưới dạng `data:image/jpeg;base64,…`.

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
- **Chọn thẻ bằng JavaScript:** gán `data-stt` cho từng thẻ, click bật class
  `.duoc-chon` (viền `box-shadow` xanh lá, `transition` mượt); phím `Esc` gỡ chọn —
  dùng `data-*` thay vì đánh index cứng trong HTML.
- **Ảnh nét từ bản mẫu của đề:** sáu ảnh cắt theo ô ảnh (273×136 px) rồi phóng 2×
  bằng `lanczos` kết hợp `unsharp=5:5:1.2` (JPEG `-q:v 4`) để ô `150px` hiển thị sắc
  nét, không vỡ hạt khi trình duyệt upscale.
- **Nhúng base64 thay vì thư mục ảnh:** giữ đúng cấu trúc nộp bắt buộc mà ảnh vẫn
  hiển thị đầy đủ khi mở offline.

## Ảnh demo

![Giao diện bài 14](../docs/ex14-demo.png)
