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
├── index.html      — grid-container: banner, menu, main, qc
├── css/
│   └── style.css   — grid-template-areas, custom properties, @media, gradient menu
└── images/
    ├── LogoTT.gif      — logo trung tâm (hiển thị 70×70)
    ├── Nen_banner.jpg  — ảnh nền dải banner
    ├── Qcao1.gif       — quảng cáo cột phải
    └── Qcao2.gif       — quảng cáo cột phải
```

## Cách chạy

1. Mở trực tiếp `ex21/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex21/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML và CSS thuần, không có JavaScript.

## Tính năng & kỹ thuật

- **Bố cục cổng thông tin bằng grid-template-areas — trọng tâm bài:**
  `grid-template-columns: 200px 1fr 160px`, `grid-template-rows: 110px 1fr`,
  `grid-template-areas: "banner banner banner" "menu main qc"`, `gap:8px`,
  `min-height:100vh`; mỗi khối con chỉ cần `grid-area: banner` / `menu` / `main` /
  `qc` là đúng chỗ — sơ đồ vùng đọc được như bản wireframe.
- **Thẻ ngữ nghĩa:** `header.banner`, `nav.menu`, `main.main`, `section.de-bai`,
  `aside.qc` thay cho `<div>` — đúng vai trò khối và thân thiện với công cụ tìm kiếm,
  trình đọc màn hình; `<meta name="viewport">` để trang hiển thị đúng trên thiết bị di động.
- **Responsive:** `@media (max-width: 768px)` đổi lưới về một cột
  `grid-template-areas: "banner" "menu" "main" "qc"`; `.grid-container > * { min-width:0 }`
  chặn nội dung dài đẩy cột `1fr` tràn ngang màn hình hẹp.
- **CSS custom properties:** `:root { --primary:#C62828; --primary-dark:#8E0000;
  --accent:#FFE082; --text-light:#fff }` — đổi màu thương hiệu chỉ cần sửa một chỗ.
- **Banner lồng ảnh nền và logo:** `background: var(--primary) url("../images/Nen_banner.jpg")
  no-repeat center / cover` — màu đỏ đặt trước để khi ảnh chậm tải nền vẫn đúng màu;
  đường dẫn ảnh tương đối tính từ tệp CSS nên phải là `../images/`; logo `object-fit:contain`,
  ảnh quảng cáo `object-fit:cover` cao 200px.
- **Menu chuyển sắc dọc:** `linear-gradient(to bottom, var(--primary), var(--primary-dark))`
  cho bốn mục, `:hover` đổi nền — menu dùng flex cột nên các mục tự dàn đều.
- **Dải chủ đề một dòng:** `ul.topics` nền `var(--accent)` (#FFE082 theo đặc tả), mỗi mục
  là liên kết `<a>` có `:hover`, nối nhau bằng dấu chấm qua
  `li:not(:last-child)::after { content:"  •  " }` — chèn ký tự bằng CSS, không viết tay
  vào HTML và không để dấu chấm thừa ở mục cuối.
- **Reset đầu file:** `* { margin:0; padding:0; box-sizing:border-box }` để lưới không
  bị lề mặc định của `ul`/`h1` làm lệch.
- **Nổi khối đồng nhất:** thẻ trắng `border-radius:6px`,
  `box-shadow: 0 1px 4px rgba(0,0,0,.12)` trên nền `#f0f0f0`, viền `#ccc`.
- **Chữ đọc được trên nền đỏ:** `text-shadow: 1px 1px 3px rgba(0,0,0,.45)`.
- **Cột quảng cáo xếp hai ảnh:** `display:flex; flex-direction:column; gap:12px` với
  `align-self:start` để cột không giãn theo chiều cao vùng `main`; trên màn hẹp hai ảnh
  nằm ngang cạnh nhau.

## Ảnh demo

Desktop (≥ 768px) — banner đỏ, menu gradient, cột `qc` 160px:

![Giao diện bài 21](../docs/ex21-demo.png)

Màn hẹp (< 768px) — bốn vùng xếp chồng banner → menu → main → qc:

![Bài 21 bản responsive](../docs/ex21-responsive.png)
