# Bài 22 — Chế độ Tối / Sáng (Dark Mode)

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 21](../ex21/README.md) · [Mục lục](../README.md) · [Bài 23 →](../ex23/README.md)

Trang demo chuyển giao diện Tối / Sáng bằng một công tắc gạt: toàn bộ màu sắc của
trang nằm trong **CSS Variables**, nên JavaScript chỉ cần bật/tắt một class trên
`<body>` là cả trang đổi màu, kèm chuyển màu mượt và nút gạt trượt thật.

## Cấu trúc thư mục

```
ex22/
├── index.html      — thanh đầu, công tắc gạt, 3 thẻ giải thích, dòng ghi chú
├── css/
│   └── style.css   — :root (sáng) và body.toi (tối), transition, công tắc 64×32
└── js/
    └── script.js   — 10 dòng: toggle class 'toi', cập nhật aria-pressed và ghi chú
```

Cấu trúc nộp của đề không có thư mục `images/` — công tắc vẽ hoàn toàn bằng CSS.

## Cách chạy

1. Mở trực tiếp `ex22/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex22/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build.

## Tính năng & kỹ thuật

- **Đổi chủ đề bằng biến CSS — trọng tâm bài:** `:root` khai báo sáu biến cho chế độ
  sáng (`--nen:#ffffff`, `--chu:#0f172a`, `--the:#f1f5f9`, `--vien:#e2e8f0`,
  `--nhan:#2563eb`, `--muted:#64748b`) và `body.toi` ghi đè đúng sáu biến đó sang giá
  trị tối (`--nen:#0f172a`, `--chu:#e2e8f0`, `--the:#1e293b`, `--vien:#334155`,
  `--nhan:#60a5fa`, `--muted:#94a3b8`). Mọi quy tắc khác chỉ tham chiếu `var(--...)`,
  nên không cần viết lại CSS cho chế độ tối.
- **JavaScript chỉ 10 dòng:** `document.body.classList.toggle('toi')` là toàn bộ logic
  đổi màu; `setAttribute('aria-pressed', ...)` đồng bộ trạng thái cho trình đọc màn
  hình, và `moTa.textContent` đổi câu ghi chú giữa TỐI / SÁNG.
- **Công tắc gạt vẽ bằng CSS:** `.cong-gat` 64×32 `border-radius:16px`
  `position:relative`; núm `.cham` 26×26 `border-radius:50%` `position:absolute;
  top:3px; left:3px`; khi bật, `body.toi .cong-gat .cham { transform:translateX(32px) }`
  — 32px = 64 − 26 − 3 − 3, nên núm dừng sát mép phải.
- **Chuyển màu mượt:** `transition: background-color .4s ease, color .4s ease` cho các
  khối và `transform .35s ease` cho núm, nên màu đổi trước khi núm kịp trượt xong.
- **Không tải lại trang, không thư viện:** chỉ `getElementById`, `classList`,
  `addEventListener`; không dùng `localStorage` nên reload sẽ về chế độ tối mặc định.
- **Thuộc tính accessibility:** `<button id="gat" aria-pressed="true" aria-label=...>`
  — dùng `<button>` thật nên bấm được bằng chuột lẫn phím Space/Enter.
- **Bố cục:** `.khung { max-width:920px; margin:0 auto }`, `.thanh-dau` flex
  `justify-content:space-between`, `ul.dan-sach` flex cột `gap:20px`, thẻ
  `border-radius:12px`, `box-shadow: 0 1px 3px rgba(0,0,0,.35)`.
- **Font:** `"Segoe UI", Roboto, Arial, sans-serif`; `code` dùng
  `"Consolas", "Courier New", monospace` 15px/700 để tên biến CSS nổi bật.

## Ảnh demo

![Giao diện bài 22](../docs/ex22-demo.png)
