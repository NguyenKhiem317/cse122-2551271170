# Bài 17 — Kiểm tra dữ liệu biểu mẫu bằng JavaScript

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 16](../ex16/README.md) · [Mục lục](../README.md) · [Bài 18 →](../ex18/README.md)

Biểu mẫu đăng ký bốn trường (Họ tên, Email, Mật khẩu, Nhập lại mật khẩu) tự kiểm tra
dữ liệu **ngay khi gõ** và **khi gửi**, tô xanh ô hợp lệ / đỏ ô sai kèm thông báo lỗi
riêng cho từng trường. Bài tập về JavaScript validate — không dựa vào kiểm tra mặc
định của trình duyệt.

## Cấu trúc thư mục

```
ex17/
├── index.html      — biểu mẫu 4 trường, novalidate, vùng thông báo
├── css/
│   └── style.css   — biến màu ok/loi ở :root, khung 560px
└── js/
    └── script.js   — bảng QUY_DINH, hàm kiemTra, veTrangThai
```

## Cách chạy

1. Mở trực tiếp `ex17/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex17/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build.

## Tính năng & kỹ thuật

- **Bốn quy tắc tập trung trong một bảng:** `QUY_DINH` gồm bốn hàm `kiemTra(giá trị)`
  trả về `null` (hợp lệ) hoặc đúng một chuỗi lỗi — họ tên ≥ 2 ký tự, email khớp regex,
  mật khẩu ≥ 6 ký tự, xác nhận khớp hoàn toàn mật khẩu. Muốn đổi luật chỉ sửa một chỗ,
  và vòng lặp `for...in` tự áp dụng cho cả bốn trường.
- **Kiểm tra khi gõ:** mỗi `<input>` nghe sự kiện `input`, nên ô chuyển xanh ngay khi
  nhập đủ ký tự và chuyển đỏ tức thì khi nhập sai, không cần bấm gì thêm.
- **Kiểm tra khi gửi:** form bật `novalidate` để tắt kiểm tra mặc định của trình duyệt;
  JS bắt sự kiện `submit`, gọi `preventDefault()`, duyệt cả bốn quy tắc và `focus()`
  vào trường sai đầu tiên; chỉ khi cả bốn đều đạt mới báo thành công.
- **Hàm vẽ trạng thái dùng chung:** `veTrangThai(mã trường, thông báo)` gỡ rồi gán cặp
  class `ok` / `loi` cho cả `<input>` lẫn `<div class="tb">` phía dưới, nên phần hiển
  thị không có dòng `if` nghiệp vụ nào.
- **CSS Variables:** bảng màu đặt ở `:root` — `--xanh-ok: #16a34a`, `--do-loi: #dc2626`,
  `--nen-loi: #fef2f2`, `--cam-nut: #c2410c`, `--vien-khung: #fed7aa`,
  `--nen-trang: #fff7ed` — đúng bảng mã màu thiết kế của đề.
- **Kích thước theo bảng thiết kế:** khung `560px` bo góc `12px` viền `#fed7aa` nằm trên
  nền kem, ô nhập `padding: 13px 16px` bo góc `10px`, nút Đăng ký `rộng 100%` bo góc
  `8px` chữ trắng trên nền `#c2410c`.
- **Regex email:** `/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/` — bắt buộc có `@`, có nhãn tên
  miền và ít nhất một dấu chấm phía sau; nhánh kiểm tra "thiếu @" tách riêng để thông
  báo sát lỗi hơn.

## Ảnh demo

![Giao diện bài 17](../docs/ex17-demo.png)
