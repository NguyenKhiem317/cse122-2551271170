# CSE122 — Bài tập lập trình Web

**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170
**Học phần:** CSE122 (UI/UX Design and Web Programming)

Repo lưu toàn bộ bài tập thực hành HTML / CSS / JavaScript, mỗi bài một thư mục
riêng (`ex01/` … `ex24/`) theo đúng cấu trúc bắt buộc của đề.

---

## Bài 12 — Tờ lịch bloc & biểu mẫu tra cứu

Trang mô phỏng một tờ lịch bloc để bàn kết hợp biểu mẫu tra cứu ngày: tờ lịch
hiển thị Năm / Tháng / Số ngày / Thứ, dòng lời chào thay đổi theo giờ thực tế
của máy tính, và biểu mẫu bên dưới cho phép nhập ngày bất kỳ để cập nhật tức thì
mà **không tải lại trang**.

### Cấu trúc thư mục

```
ex12/
├── index.html      — khung tờ lịch, lời chào, biểu mẫu tra cứu
├── css/
│   └── style.css   — nền Nen.gif (data URI), khung 420px, bảng màu đề bài
└── js/
    └── script.js   — tính thứ, sinh lời chào, xử lý submit
```

### Cách chạy

1. Mở trực tiếp `ex12/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex12/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML, CSS và JavaScript thuần.

### Tính năng & kỹ thuật

- **Thứ tự động:** `new Date(năm, tháng - 1, ngày).getDay()` ánh xạ sang mảng
  `TEN_THU`, nên nhập ngày nào cũng ra đúng thứ (kiểm thử: 24/12/2026 → Thứ Năm,
  29/02/2024 → Thứ Năm).
- **Lời chào theo giờ:** `new Date().getHours()` — trước 12h “Chào buổi sáng!”,
  12h–17h “Chào buổi chiều!”, từ 18h “Chào buổi tối!”.
- **Không tải lại trang:** form dùng `submit` + `event.preventDefault()`, chỉ ghi
  lại `textContent` của 4 thẻ trong `.to-lich`.
- **Định dạng theo đề:** khung `420px` nền `rgba(255,255,255,0.94)` bo góc 10px có
  đổ bóng; số ngày `52px` in đậm màu `#C62828`; tháng/thứ `18px` màu `#1565C0`;
  lời chào `17px` in nghiêng; biểu mẫu `display:flex; gap:10px` viền `2px solid #1565C0`.
- **Nền Nen.gif:** cấu trúc nộp không có thư mục `images/`, nên ảnh nền được nhúng
  thẳng vào CSS dưới dạng `data:image/gif;base64,…` (tile 96×96 lặp seamless).
- **Kiểm tra dữ liệu nhập:** chặn ngày ngoài phạm vi tháng (`31/04` bị từ chối,
  tờ lịch giữ nguyên giá trị cũ).

### Ảnh demo

![Giao diện bài 12](docs/ex12-demo.png)
