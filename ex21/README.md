# Bài 21 — Hệ thống bài tập Lập trình Web

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 20](../ex20/README.md) · [Mục lục](../README.md) · [Bài 22 →](../ex22/README.md)

Trang mô phỏng cổng thông tin "Trung Tâm Tin học – ĐH KHTN": dải banner có logo, cột
menu trái, khối nội dung giữa nêu đề bài HTML cơ bản (Đảo chuỗi / Phân tích chuỗi /
Tìm và thay thế) và cột quảng cáo phải. Bài tập về **`grid-template-areas`** — đặt tên
vùng rồi map từng khối vào tên, thay vì đếm dòng cột.

## Cấu trúc thư mục

```
ex21/
├── index.html      — grid-container: banner, menu, main, right
├── css/
│   └── style.css   — grid-template-areas, gradient menu, reset
└── images/
    ├── LogoTT.gif      — logo trung tâm (hiển thị 70×70)
    ├── Nen_banner.jpg  — ảnh nền dải banner
    ├── QuangCao1.jpg   — quảng cáo cột phải
    └── QuangCao2.jpg   — quảng cáo cột phải
```

## Cách chạy

1. Mở trực tiếp `ex21/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex21/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML và CSS thuần, không có JavaScript.

## Tính năng & kỹ thuật

- **Bố cục cổng thông tin bằng grid-template-areas — trọng tâm bài:**
  `grid-template-columns: 200px 1fr 240px`, `grid-template-rows: 110px 1fr`,
  `grid-template-areas: "banner banner banner" "menu main right"`, `gap:8px`,
  `min-height:100vh`; mỗi khối con chỉ cần `grid-area: banner` / `menu` / `main` /
  `right` là đúng chỗ — sơ đồ vùng đọc được như bản wireframe.
- **Banner lồng ảnh nền và logo:** `background: #C62828 url("../images/Nen_banner.jpg")
  no-repeat center / cover` — màu đỏ đặt trước để khi ảnh chậm tải nền vẫn đúng màu;
  logo `object-fit:contain`, ảnh quảng cáo `object-fit:cover` cao 200px.
- **Menu chuyển sắc dọc:** `linear-gradient(to bottom, #C62828, #8E0000)` cho bốn mục,
  `:hover` đổi nền — menu dùng flex cột nên các mục tự dàn đều.
- **Dải chủ đề một dòng:** `ul.topics` nền `#F5DE93`, mỗi `<li>` nối nhau bằng dấu chấm
  qua `li:not(:last-child)::after { content:"  •  " }` — chèn ký tự bằng CSS, không
  viết tay vào HTML và không để dấu chấm thừa ở mục cuối.
- **Reset đầu file:** `* { margin:0; padding:0; box-sizing:border-box }` để lưới không
  bị lề mặc định của `ul`/`h1` làm lệch.
- **Nổi khối đồng nhất:** thẻ trắng `border-radius:6px`,
  `box-shadow: 0 1px 4px rgba(0,0,0,.12)` trên nền `#f0f0f0`, viền `#ccc`.
- **Chữ đọc được trên nền đỏ:** `text-shadow: 1px 1px 3px rgba(0,0,0,.45)`.
- **Cột phải xếp hai quảng cáo:** `display:flex; flex-direction:column; gap:12px` với
  `align-self:start` để cột không giãn theo chiều cao vùng `main`.

## Ảnh demo

![Giao diện bài 21](../docs/ex21-demo.png)
