# Bài 19 — Mũi Né, huyền bí và quyến rũ

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 18](../ex18/README.md) · [Mục lục](../README.md) · [Bài 20 →](../ex20/README.md)

Trang du ký về đồi cát Mũi Né (Phan Thiết, Hòn Rơm): ảnh đồi cát dựng cột trái đúng
300px, phần chữ cột phải với tiêu đề vàng ánh kim và đoạn văn bọc trong khung nét
đứt. Bài tập về **Flexbox hai cột, `text-shadow` và viền `dashed`**.

## Cấu trúc thư mục

```
ex19/
├── index.html      — khung flex, cột ảnh, cột bài viết
├── css/
│   └── style.css   — flex 300px/flex:1, text-shadow, border dashed
└── images/
    └── muine.jpg   — đồi cát Mũi Né
```

## Cách chạy

1. Mở trực tiếp `ex19/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex19/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML và CSS thuần.

## Tính năng & kỹ thuật

- **Hai cột bằng Flexbox:** `.cot-bai { display:flex; align-items:flex-start;
  gap:30px }`, `.cot-trai { width:300px; flex:none }`, `.cot-phai { flex:1 }`.
  `flex:none` khoá cột ảnh đúng 300px, không bị co khi cột chữ dài;
  `align-items:flex-start` để ảnh không bị kéo giãn theo chiều cao bài viết.
- **Tiêu đề có bóng nổi:** `h1 { color:#C9A227; text-shadow: 3px 3px 3px
  rgba(0,0,0,0.4) }` — vàng đồng trên nền trắng vẫn đọc rõ nhờ bóng đổ lệch 3px.
- **Đoạn văn trong khung nét đứt:** `.noi-dung { border: 2px dashed #E07B00;
  border-radius:8px; padding:15px 25px }` — đường viền gợi chất liệu báo tay.
- **Nhấn mạnh địa danh:** `strong { color:#D22222 }` làm nổi Phan Thiết, Hòn Rơm
  giữa đoạn chữ đen.
- **Ảnh có khối:** `img { border-radius:8px; box-shadow: 5px 5px 10px
  rgba(0,0,0,0.4) }` hiển thị ở `width:300px` khớp bề rộng cột.
- **Chữ thẳng hai lề:** `text-align:justify` với `"Times New Roman", serif`,
  `font-size:17px`, `line-height:1.7` — cùng hệ serif với bài 18 cho dòng bài viết.
- **Ảnh mang `alt`:** "Đồi cát Mũi Né" cho trình đọc màn hình và khi ảnh lỗi.

## Ảnh demo

![Giao diện bài 19](../docs/ex19-demo.png)
