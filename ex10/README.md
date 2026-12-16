# Bài 10 — Liên hệ với chúng tôi

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 09](../ex09/README.md) · [Mục lục](../README.md) · [Bài 11 →](../ex11/README.md)

Trang biểu mẫu liên hệ: họ tên, email, số điện thoại, chủ đề (chọn từ danh sách),
nội dung, ô đồng ý và hai nút Gửi / Nhập lại. Bài tập về **các loại điều khiển
`<form>`** — `input` theo `type`, `select`, `textarea`, checkbox, button — kèm
`<label for>` cho từng trường.

## Cấu trúc thư mục

```
ex10/
├── index.html      — form action/method, 5 hàng trường, select 3 lựa chọn
└── css/
    └── style.css   — grid 1fr/1fr, focus ring, nút teal
```

Cấu trúc nộp của đề không có thư mục `images/`.

## Cách chạy

1. Mở trực tiếp `ex10/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex10/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML và CSS thuần.

## Tính năng & kỹ thuật

- **Đủ loại điều khiển biểu mẫu:** `<input type="text">`, `type="email"`,
  `type="tel"`, `<select>` ba lựa chọn (`khoa-hoc` chọn sẵn, `ky-thuat`, `khac`),
  `<textarea rows="4">`, `<input type="checkbox">` và hai `<button>` (`type="submit"`
  / `type="reset"`).
- **Mỗi trường đều có nhãn:** mọi điều khiển gắn `<label for="...">` đúng `id`
  (`ho-ten`, `email`, `so-dien-thoai`, `chu-de`, `noi-dung`, `dong-y`) — bấm vào
  nhãn là nhảy vào ô nhập, và trình đọc màn hình đọc được tên trường.
- **Hai trường một hàng bằng Grid:** `.dong-2-cot { display:grid;
  grid-template-columns: 1fr 1fr; gap:16px }`.
- **Hàng checkbox canh giữa cột:** `.dong-hop-kiem { grid-template-columns:
  repeat(4, 1fr) }` đặt checkbox ở `grid-column:2` với `justify-self:center` và
  nhãn ở `grid-column:4` — ô vuông nằm giữa cột, không dính mép trái.
- **Ô nhập chiếm trọn ô lưới:** `width:100%` cho input, select, textarea;
  `textarea { resize:vertical }` cho phép kéo cao nhưng không phá cột.
- **Vòng focuss tuỳ biến:** `input:focus, select:focus, textarea:focus {
  outline:none; border-color:#0f766e; box-shadow: 0 0 0 3px rgba(15,118,110,0.15) }`
  — thay vòng mặc định bằng quầng teal mềm, rõ trường đang soạn.
- **Nút primary / secondary:** `.nut-gui` nền teal `#0f766e` chữ trắng, `.nut-lai`
  nền xám `#e2e8f0`; cả hai `border:none; border-radius:6px; cursor:pointer`.
- **Đầu form làm dải nhận diện:** `header` nền `#0f766e`, chữ trắng, dòng phụ
  "chúng tôi sẽ phản hồi trong 24 giờ" màu `rgba(255,255,255,.95)`.
- **Thẻ bo góc có bóng màu:** `border-radius:12px` và
  `box-shadow: 0 2px 12px rgba(15, 118, 110, 0.18)` — bóng cùng tông với accent.
- **Dữ liệu mẫu điền sẵn** (Nguyễn Văn An, `an.nv@tlu.edu.vn`, `0987 654 321`) để
  thấy ngay trạng thái biểu mẫu đã điền, và checkbox ở `checked`.
- **Form khai báo `action="#" method="post"`** — đúng khuôn biểu mẫu gửi dữ liệu.

## Ảnh demo

![Giao diện bài 10](../docs/ex10-demo.png)
