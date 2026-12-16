# Bài 05 — Công ty Hoa tươi Nhân Ái

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 04](../ex04/README.md) · [Mục lục](../README.md) · [Bài 06 →](../ex06/README.md)

Trang giới thiệu Công ty Hoa tươi Nhân Ái: ảnh sản phẩm ở cột trái, hai mục
"Giới thiệu" và "Liên hệ" ở cột phải. Bài tập thực hành **CSS Grid hai cột kết hợp
danh sách đánh dấu (`list-style-type`)** — mỗi mục dùng một kiểu bullet khác nhau.

## Cấu trúc thư mục

```
ex05/
├── index.html      — tiêu đề, bố cục hai cột, hai danh sách
├── css/
│   └── style.css   — grid 220px/1fr, list-style-type, nhan-muc
└── images/
    └── Rose.gif    — bông hồng phấn
```

## Cách chạy

1. Mở trực tiếp `ex05/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex05/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML và CSS thuần.

## Tính năng & kỹ thuật

- **Bố cục hai cột bằng CSS Grid:** `.bo-cuc-2-cot { display:grid;
  grid-template-columns: 220px 1fr; gap:24px; align-items:start }` — cột trái cố
  định 220px đúng bề rộng ảnh, cột phải chiếm phần còn lại; `align-items:start`
  để cột chữ không bị kéo giãn theo cột ảnh.
- **Ảnh khớp cột:** `.bo-cuc-2-cot img { width:220px; display:block }` —
  `display:block` loại bỏ khoảng trống dòng nội do ảnh inline gây ra.
- **Hai kiểu danh sách trong cùng một trang:** `ul.ds-vuong` dùng
  `list-style-type: square` (4 mục giới thiệu), `ul.ds-tron` dùng
  `list-style-type: circle` (2 mục liên hệ) — đúng trọng tâm bài về bullet.
- **Nhãn mục nổi trên một dải màu:** `h2.nhan-muc { display:inline-block;
  padding:4px 10px }` nền `#FFC0CB` — `inline-block` để dải hồng chỉ ôm sát chữ,
  không trải hết chiều ngang như `block`.
- **Giuộc dòng rộng cho danh sách:** `line-height:1.9` giúp các mục dễ quét mắt.
- **Dòng bản quyền cuối trang:** `.ban-quyen { text-decoration:underline;
  text-align:center }` màu `#0000EE`.
- **Tiêu đề thương hiệu:** `h1 { font-size:26px; text-align:center }` màu hồng
  đậm `#C2185B` hợp với ngành hoa tươi.
- **Font và cỡ chữ thống nhất:** `"Times New Roman", Arial, sans-serif`,
  `font-size:16px`, thân chữ `#1a1a1a`, `body { margin:24px }`.

## Ảnh demo

![Giao diện bài 05](../docs/ex05-demo.png)
