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

## Bài 17 — Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

Trang “Đăng ký tài khoản” với bốn trường nhập liệu (Họ và tên, Email, Mật khẩu,
Xác nhận mật khẩu). Toàn bộ dữ liệu được **kiểm tra bằng JavaScript ngay trên
trình duyệt trước khi gửi đi**: trường đạt thì ô nhập viền xanh lá kèm dòng
“✓ Hợp lệ”, trường sai thì ô nhập chuyển viền đỏ trên nền hồng nhạt kèm dòng
“✗ [lý do cụ thể]”. Việc kiểm tra chạy cả khi người dùng đang gõ lẫn khi bấm
nút Đăng ký.

### Cấu trúc thư mục

```
ex17/
├── index.html      — form.the-dk: 4 cặp <label> + <input>, mỗi trường một <div class="tb">
├── css/
│   └── style.css   — biến CSS ở :root, khung 560px, hai trạng thái .ok / .loi, nút #c2410c
└── js/
    └── script.js   — bảng quy tắc kiểm tra, hàm vẽ trạng thái, sự kiện input & submit
```

### Cách chạy

1. Mở trực tiếp `ex17/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex17/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML, CSS và JavaScript thuần.

### Bốn quy tắc kiểm tra

| Trường | Điều kiện hợp lệ | Dòng báo lỗi khi sai |
| --- | --- | --- |
| Họ và tên | Không trống, tối thiểu 2 ký tự | “Họ và tên không được để trống” / “phải có ít nhất 2 ký tự” |
| Email | Đúng định dạng, có `@` và tên miền phía sau | “Email không hợp lệ (thiếu ký tự @)” / “(thiếu tên miền)” |
| Mật khẩu | Không trống, tối thiểu 6 ký tự | “Mật khẩu không được để trống” / “phải có ít nhất 6 ký tự” |
| Xác nhận mật khẩu | Không trống và khớp chính xác ô Mật khẩu | “Xác nhận mật khẩu không được để trống” / “chưa khớp với mật khẩu” |

Ví dụ kiểm chứng: `an.nv@tlu.edu.vn` → hợp lệ, còn `an.nv@` → báo “thiếu tên miền”.

### Tính năng & kỹ thuật

- **Bảng quy tắc tập trung:** object `QUY_DINH` gồm bốn khoá, mỗi khoá có hàm
  `kiemTra(giá trị)` trả về `null` (hợp lệ) hoặc đúng một chuỗi lỗi, nên muốn đổi
  luật chỉ sửa một chỗ và vòng lặp `for...in` tự áp dụng cho cả bốn trường.
- **Kiểm tra khi gõ:** mỗi `<input>` nghe sự kiện `input`, vì vậy ô chuyển xanh
  ngay khi nhập đủ ký tự và chuyển đỏ tức thì khi nhập sai, không cần bấm gì thêm.
- **Kiểm tra khi gửi:** form bật `novalidate` để tắt kiểm tra mặc định của trình
  duyệt, JS bắt sự kiện `submit`, gọi `preventDefault()`, duyệt cả bốn quy tắc và
  `focus()` vào trường sai đầu tiên; chỉ khi cả bốn đều đạt mới báo thành công.
- **Hàm vẽ trạng thái dùng chung:** `veTrangThai(mã trường, thông báo)` gỡ rồi gán
  cặp class `ok` / `loi` cho cả `<input>` và `<div class="tb">` phía dưới, nên phần
  hiển thị không hề có dòng `if` nào về nghiệp vụ.
- **CSS Variables:** màu sắc đặt ở `:root` (`--xanh-ok: #16a34a`, `--do-loi: #dc2626`,
  `--nen-loi: #fef2f2`, `--cam-nut: #c2410c`, `--vien-khung: #fed7aa`,
  `--nen-trang: #fff7ed`) theo đúng bảng mã màu thiết kế của đề.
- **Kích thước theo bảng thiết kế:** khung `560px` bo góc `12px` viền `#fed7aa` nằm
  trên nền kem, ô nhập `padding: 13px 16px` bo góc `10px`, nút Đăng ký `rộng 100%`
  bo góc `8px` chữ trắng trên nền `#c2410c`.
- **Regex email:** `/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/` — bắt buộc có `@`, có nhãn
  tên miền và ít nhất một dấu chấm phía sau, đồng thời tách riêng nhánh kiểm tra “thiếu
  @” để thông báo sát lỗi hơn.

### Ảnh demo

![Giao diện bài 17](docs/ex17-demo.png)

**Tác giả:** Nguyễn Hòa Khiêm — Mã sinh viên 2551271170, học phần CSE122.
