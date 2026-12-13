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
  `TEN_THU`, nên nhập ngày nào cũng ra đúng thứ (kiểm thử: 24/12/2026 → Thứ năm,
  29/02/2024 → Thứ năm).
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

---

## Bài 13 — Đồng hồ điện tử (digital clock)

Trang hiển thị giờ hiện thực theo định dạng `hh:mm:ss`: sáu chữ số không vẽ bằng
font chữ mà dựng hoàn toàn bằng **ảnh GIF** (`images/00.gif` … `images/09.gif`),
hai dấu hai chấm `haicham.gif` ngăn cách giờ–phút–giây và **nhấp nháy** mỗi giây,
bên dưới là lời chào tự đổi theo giờ thực tế của máy tính.

### Cấu trúc thư mục

```
ex13/
├── index.html      — khung đồng hồ đen, 6 thẻ <img> chữ số, 2 thẻ <img> hai chấm
├── css/
│   └── style.css   — biến CSS ở :root, nền #000000, keyframes nhấp nháy, card lời chào
├── js/
│   └── script.js   — Date(), setInterval 1s, đổi src của 6 ảnh, sinh lời chào
└── images/
    ├── 00.gif … 09.gif — mười tấm số LED bảy đoạn màu xanh trên nền đen
    └── haicham.gif     — dấu hai chấm dùng chung cho cả hai vị trí
```

### Cách chạy

1. Mở trực tiếp `ex13/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex13/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML, CSS và JavaScript thuần.

### Tính năng & kỹ thuật

- **Đồng hồ chạy thật:** `setInterval(capNhatDongHo, 1000)` — hàm cập nhật được
  gọi ngay khi tải trang rồi lặp mỗi giây, nên giờ luôn khớp `new Date()` của máy.
- **Chữ số bằng ảnh, không bằng text:** giờ / phút / giây đi qua `haiChu()` để luôn
  có hai ký tự, sau đó ghép `"images/0" + chuSo + ".gif"`; số `5` thành `05.gif`.
- **Dấu hai chấm nhấp nháy:** `@keyframes nhap-nhay` đổi opacity từ `1` xuống
  `0.08` tại mốc 50%, phối hợp `animation: nhap-nhay 1s steps(1, end) infinite`
  để đốm sáng bật/tắt dứt khoát như LED thay vì mờ dần.
- **Biến CSS:** màu và kích thước đặt tập trung ở `:root` (`--nen-dong-ho:
  #000000`, `--xanh-led`, `--do-loi-chao`, `--kich-thuoc-so: 96px`), sửa một chỗ
  là cả khung lẫn hàng số đổi theo.
- **Lời chào theo giờ:** trước 12h “Chào buổi sáng!”, 12h–17h “Chào buổi chiều!”,
  từ 18h “Chào buổi tối!” — chụp demo lúc 23:10 nên trang ra “Chào buổi tối!”.
- **Ảnh GIF:** bộ mười chữ số và dấu hai chấm sinh bằng AI theo dáng LED bảy đoạn
  trên nền đen, cắt và chuẩn hoá về cùng chiều cao 140px nên sáu ô thẳng hàng.
- **Responsive:** `@media (max-width: 560px)` hạ `--kich-thuoc-so` xuống 58px và
  cỡ chữ lời chào xuống 38px cho màn hình hẹp.

### Ảnh demo

![Giao diện bài 13](docs/ex13-demo.png)

---

## Bài 15 — Máy tính bỏ túi (Calculator)

Trang mô phỏng một chiếc máy tính bỏ túi thật: màn hình hai dòng nền xanh rêu tối
hiển thị biểu thức đang nhập và kết quả cỡ lớn, bên dưới là bàn phím lưới 4 cột ×
5 hàng gồm nút số, nút phép tính, nút xóa `C` và nút `=`. Biểu thức được tính theo
đúng thứ tự ưu tiên phép toán và cập nhật **ngay khi bấm**, không phải chờ tới `=`.

### Cấu trúc thư mục

```
ex15/
├── index.html      — vỏ máy tính, màn hình 2 dòng, 19 nút bấm
├── css/
│   └── style.css   — biến CSS ở :root, vỏ 320px, màn hình LED, lưới bàn phím 4 cột
└── js/
    └── script.js   — ghép biểu thức từ nút bấm, tự phân tích và tính kết quả
```

### Cách chạy

1. Mở trực tiếp `ex15/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex15/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML, CSS và JavaScript thuần.

### Tính năng & kỹ thuật

- **Bảng thông số nằm trong biến CSS:** màu và kích thước khai báo ở `:root`
  (`--vo-may-tinh: #111827`, `--nen-man-hinh: #022c22`, `--chu-led: #4ade80`,
  `--rong-vo: 320px`, `--chu-ket-qua: 34px`), sửa một dòng là cả máy tính đổi theo.
- **Vỏ máy tính:** `width: 320px`, `border-radius: 16px`, nền `#111827` phối
  `box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5)` nên nổi khối trên nền tối.
- **Màn hình hai dòng:** `.phep-tinh` ghi biểu thức `12 + 8 × 3` cỡ 15px, `.ket-qua`
  ghi kết quả `36` cỡ 34px; cả hai `text-align: right`, font monospace, chữ `#4ade80`
  trên nền `#022c22` giống màn hình LCD thật.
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
  nối `× 3` sẽ ra `−33`; số âm dùng dấu `−` (U+2212) thống nhất với nút trên bàn phím.
- **Độ chính xác hiển thị:** làm tròn qua `toPrecision(12)` nên `0.1 + 0.2` hiện `0.3`
  chứ không phải `0.30000000000000004`; `1 ÷ 0` báo `Lỗi` thay vì `Infinity`.
- **Nút bấm có phản hồi:** `transition` với `filter: brightness()` khi rê chuột và
  `transform: scale(0.93)` khi nhấn, mô tả cảm giác bấm nút cứng.

### Ảnh demo

![Giao diện bài 15](docs/ex15-demo.png)
