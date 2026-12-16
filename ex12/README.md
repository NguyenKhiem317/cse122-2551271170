# Bài 12 — Tờ lịch bloc & biểu mẫu tra cứu ngày

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 11](../ex11/README.md) · [Mục lục](../README.md) · [Bài 13 →](../ex13/README.md)

Trang mô phỏng một tờ lịch bloc để bàn kết hợp biểu mẫu tra cứu ngày: tờ lịch hiển
thị Năm / Tháng / Số ngày / Thứ, dòng lời chào đổi theo giờ thực tế của máy, và
biểu mẫu bên dưới cho phép nhập ngày bất kỳ để cập nhật tức thì **không tải lại
trang**.

## Cấu trúc thư mục

```
ex12/
├── index.html      — khung tờ lịch, lời chào, biểu mẫu tra cứu
├── css/
│   └── style.css   — nền Nen.gif (data URI), khung 420px, bảng màu đề bài
└── js/
    └── script.js   — tính thứ, sinh lời chào, xử lý submit
```

Cấu trúc nộp của đề không có thư mục `images/`, nên ảnh nền được nhúng thẳng vào
CSS dưới dạng `data:image/gif;base64,…`.

## Cách chạy

1. Mở trực tiếp `ex12/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex12/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML, CSS và JavaScript thuần.

## Tính năng & kỹ thuật

- **Thứ tự động:** `new Date(năm, tháng - 1, ngày).getDay()` ánh xạ sang mảng
  `TEN_THU`, nên nhập ngày nào cũng ra đúng thứ (kiểm thử: 24/12/2026 → Thứ năm,
  29/02/2024 → Thứ năm). Lưu ý `getDay()` trả về `0` cho Chủ nhật nên mảng tên thứ
  phải bắt đầu bằng "Chủ nhật".
- **Lời chào theo giờ:** `new Date().getHours()` — trước 12h "Chào buổi sáng!",
  12h–17h "Chào buổi chiều!", từ 18h "Chào buổi tối!".
- **Không tải lại trang:** form dùng sự kiện `submit` + `event.preventDefault()`,
  handler chỉ ghi lại `textContent` của bốn thẻ trong `.to-lich`.
- **Định dạng theo bảng thiết kế:** khung `420px` nền `rgba(255,255,255,0.94)` bo
  góc `10px` có đổ bóng; số ngày `52px` in đậm màu `#C62828`; tháng và thứ `18px`
  màu `#1565C0`; lời chào `17px` in nghiêng.
- **Biểu mẫu nằm ngang:** `display:flex; gap:10px`, viền `2px solid #1565C0`.
- **Nền GIF nhúng base64:** ảnh `Nen.gif` được mã hoá thành data URI trong CSS
  (tile 96×96 lặp seamless) để trang chạy offline mà vẫn đúng cấu trúc nộp.
- **Kiểm tra dữ liệu nhập:** chặn ngày ngoài phạm vi tháng — `31/04` bị từ chối và
  tờ lịch giữ nguyên giá trị cũ thay vì nhảy sang tháng sau.

## Ảnh demo

![Giao diện bài 12](../docs/ex12-demo.png)
