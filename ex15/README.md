# Bài 15 — Máy tính bỏ túi (Calculator)

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 14](../ex14/README.md) · [Mục lục](../README.md) · [Bài 16 →](../ex16/README.md)

Trang mô phỏng một chiếc máy tính bỏ túi: màn hình hai dòng nền xanh rêu tối hiển
thị biểu thức đang nhập và kết quả cỡ lớn, bên dưới là bàn phím lưới 4 cột × 5 hàng
gồm nút số, nút phép tính, nút xóa `C` và nút `=`. Biểu thức được tính theo đúng thứ
tự ưu tiên phép toán và cập nhật **ngay khi bấm**, không chờ tới `=`.

## Cấu trúc thư mục

```
ex15/
├── index.html      — vỏ máy tính, màn hình 2 dòng, 19 nút bấm
├── css/
│   └── style.css   — biến CSS ở :root, vỏ 320px, màn hình LED, lưới bàn phím 4 cột
└── js/
    └── script.js   — ghép biểu thức từ nút bấm, tự phân tích và tính kết quả
```

## Cách chạy

1. Mở trực tiếp `ex15/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex15/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML, CSS và JavaScript thuần.

## Tính năng & kỹ thuật

- **Thông số nằm trong biến CSS:** khai báo ở `:root` (`--vo-may-tinh: #111827`,
  `--nen-man-hinh: #022c22`, `--chu-led: #4ade80`, `--rong-vo: 320px`,
  `--chu-ket-qua: 34px`) — sửa một dòng là cả máy tính đổi theo.
- **Vỏ máy tính:** `width:320px`, `border-radius:16px`, nền `#111827` phối
  `box-shadow: 0 20px 50px rgba(0,0,0,0.5)` nên nổi khối trên nền tối.
- **Màn hình hai dòng:** `.phep-tinh` ghi biểu thức `12 + 8 × 3` cỡ 15px, `.ket-qua`
  ghi kết quả `36` cỡ 34px; cả hai `text-align:right`, font monospace, chữ `#4ade80`
  trên nền `#022c22` giống màn LCD thật.
- **Lưới bàn phím 4 cột × 5 hàng:** `grid-template-columns: repeat(4, 1fr)`, nút `0`
  dùng `grid-column: span 2` nên chiếm hai ô — vì thế 19 nút vừa khít đúng 20 ô.
- **Bốn nhóm màu đúng đề bài:** nút số và dấu `.` nền `#25313f`, nút phép tính
  `+ − × ÷ % ( )` nền `#0d6efd`, nút `C` nền `#dc2626`, nút `=` nền `#16a34a`.
- **Ưu tiên phép toán như máy thật:** `12 + 8 × 3` ra `36` chứ không ra `60`, nhờ bộ
  phân tích đệ quy (recursive descent) chia tầng *biểu thức → hạng tử → số hạng →
  ngoặc* viết tay trong `script.js`.
- **Không dùng `eval`:** biểu thức chỉ được ghép từ các nút bấm rồi tự lượng giá, nên
  trang chạy được cả khi máy chủ chặn sinh mã từ chuỗi (CSP).
- **Phần trăm kiểu máy tính bỏ túi:** `10%` hiểu là `0.1`, nên `200 × 10%` ra `20`.
- **Chống nhập lỗi:** không cho hai dấu chấm trong một số, gộp phép toán bấm lặp
  (`7 × × 8` thành `7 × 8`), nút `( )` tự cân bằng — mở ngoặc khi đang chờ toán hạng,
  đóng ngoặc khi còn ngoặc mở.
- **Kết quả dùng làm việc tiếp:** sau khi bấm `=`, kết quả nằm lại biểu thức nên bấm
  nối `× 3` sẽ ra `−33`; số âm dùng dấu `−` (U+2212) thống nhất với nút bàn phím.
- **Độ chính xác hiển thị:** làm tròn qua `toPrecision(12)` nên `0.1 + 0.2` hiện `0.3`
  chứ không phải `0.30000000000000004`; `1 ÷ 0` báo `Lỗi` thay vì `Infinity`.
- **Nút bấm có phản hồi:** `transition` với `filter: brightness()` khi rê chuột và
  `transform: scale(0.93)` khi nhấn, mô phỏng cảm giác bấm nút cứng.

## Ảnh demo

![Giao diện bài 15](../docs/ex15-demo.png)
