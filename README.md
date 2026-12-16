# CSE122 — Bài tập lập trình Web

**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170
**Học phần:** CSE122 (UI/UX Design and Web Programming)

Repo lưu toàn bộ bài tập thực hành HTML / CSS / JavaScript, mỗi bài một thư mục
riêng (`ex01/` … `ex25/`) theo đúng cấu trúc bắt buộc của đề.

Mỗi thư mục bài tập có một tệp `README.md` riêng trình bày cấu trúc, cách chạy và
các kỹ thuật đã dùng; ảnh demo đặt ở `docs/` để thư mục bài nộp giữ đúng cây tệp mà
đề yêu cầu.

## Mục lục

| Bài | Chủ đề | Kỹ thuật trọng tâm | README |
| --- | --- | --- | --- |
| 01 | Bốn mùa | CSS Variables, gradient, `@keyframes`, `prefers-reduced-motion` | [ex01](ex01/README.md) |
| 02 | Hành trình Trung Hoa | `float` cho chữ chạy quanh ảnh, `text-shadow` | [ex02](ex02/README.md) |
| 03 | Vịnh Hạ Long | `float` + `figure`, drop cap, `clamp()`, Google Fonts | [ex03](ex03/README.md) |
| 04 | Đà Nẵng | block flow, `object-fit:cover`, `::first-letter` | [ex04](ex04/README.md) |
| 05 | Hoa tươi Nhân Ái | Grid hai cột, `list-style-type` | [ex05](ex05/README.md) |
| 06 | Các món ngon Hà Nội | `<table>` + `border-collapse`, zebra striping | [ex06](ex06/README.md) |
| 07 | Khuyến mãi Double Rich | Grid đặt ô chỉ định, `float`, clearfix | [ex07](ex07/README.md) |
| 08 | Ai? Cái gì? Ở đâu? | Flexbox, liên kết nội trang, pseudo-class | [ex08](ex08/README.md) |
| 09 | Hồ sơ cá nhân | Grid lồng Flex, avatar tròn, pill chip | [ex09](ex09/README.md) |
| 10 | Liên hệ với chúng tôi | Biểu mẫu, `label for`, focus ring | [ex10](ex10/README.md) |
| 11 | Thư viện ảnh Việt Nam | `figure`/`figcaption`, `object-fit:cover` | [ex11](ex11/README.md) |
| 12 | Tờ lịch bloc | `Date().getDay()`, `preventDefault`, data URI | [ex12](ex12/README.md) |
| 13 | Đồng hồ điện tử | `setInterval`, đổi `src` ảnh GIF, `steps()` | [ex13](ex13/README.md) |
| 14 | 6 kỳ quan Việt Nam | Grid 3×2, `data-*`, chọn thẻ bằng click | [ex14](ex14/README.md) |
| 15 | Máy tính bỏ túi | Recursive descent, không dùng `eval` | [ex15](ex15/README.md) |
| 16 | Danh sách việc cần làm | Event delegation, `textContent` chống XSS | [ex16](ex16/README.md) |
| 17 | Kiểm tra biểu mẫu | Bảng quy tắc, `input`/`submit`, regex | [ex17](ex17/README.md) |
| 18 | Bông điên điển | Grid `2fr 1fr`, `column-count`, drop cap | [ex18](ex18/README.md) |
| 19 | Mũi Né | Flexbox hai cột, `text-shadow`, viền dashed | [ex19](ex19/README.md) |
| 20 | Hiệu ứng ảnh | CSS3 `filter`/`transform`/`mask`, SVG filter | [ex20](ex20/README.md) |
| 21 | Hệ thống bài tập | `grid-template-areas`, `::after` nối danh sách | [ex21](ex21/README.md) |
| 22 | Chế độ Tối / Sáng | CSS Variables, `classList.toggle`, ARIA | [ex22](ex22/README.md) |
| 23 | Thư viện ảnh hover | `scale(1.1)`, overlay gradient, không JS | [ex23](ex23/README.md) |
| 24 | Bảng giá khoá học | Flex `stretch`, `transform` lift, media query | [ex24](ex24/README.md) |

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

## Bài 14 — 6 kỳ quan thiên nhiên Việt Nam

Trang chuyên đề giới thiệu sáu kỳ quan thiên nhiên tiêu biểu của Việt Nam: Vịnh Hạ
Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long và Động
Phong Nha. Mỗi kỳ quan là một thẻ `article` gồm ảnh, tiêu đề đánh số và đoạn mô tả,
bố cục theo lưới 3 cột × 2 hàng đúng đặc tả giao diện của đề.

### Cấu trúc thư mục

```
ex14/
├── index.html      — header, đoạn dẫn nhập, lưới 6 thẻ kỳ quan
├── css/
│   └── style.css   — bảng màu xanh lá, lưới grid, khung thẻ bo góc 8px
└── js/
    └── script.js   — đánh số thẻ, chọn thẻ bằng click, bỏ chọn bằng phím Esc
```

### Cách chạy

1. Mở trực tiếp `ex14/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex14/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML, CSS và JavaScript thuần.

### Tính năng & kỹ thuật

- **Dải tiêu đề:** `<header>` nền `#2E7D32`, chữ vàng `#FFEB3B`, `text-align:center`,
  `padding:18px`.
- **Đoạn dẫn nhập:** `.dan-nhap` chữ `#1b5e20`, `font-style:italic`, `padding:14px 24px`,
  `border-bottom:1px solid #e0e6df` để ngăn cách với lưới.
- **Lưới 3 × 2:** `.luoi-ky-quan` dùng `display:grid`,
  `grid-template-columns:repeat(3, 1fr)`, `gap:18px`, `padding:20px 24px`.
- **Thẻ kỳ quan:** `.the` viền `1px solid #e0e6df`, bo góc `8px`; ảnh `height:150px`,
  `object-fit:cover` và `border-bottom:3px solid #2E7D32` tách khỏi phần chữ.
- **Ảnh nét:** sáu ảnh lấy đúng từ bản mẫu của đề, cắt theo ô ảnh (273×136 px) rồi
  phóng 2× bằng `lanczos` kết hợp `unsharp=5:5:1.2` (JPEG `-q:v 4`) để ô `150px` hiển thị
  sắc nét, không vỡ hạt khi browser upscale.
- **Nhúng ảnh base64:** cấu trúc nộp của bài không có thư mục `images/`, nên ảnh được
  nhúng thẳng vào `index.html` dưới dạng `data:image/jpeg;base64,…`.
- **JavaScript:** gán `data-stt` cho từng thẻ, click để tô thẻ đang chọn
  (`.duoc-chon` — viền `box-shadow` xanh lá, `transition` mượt), phím `Esc` bỏ chọn.

### Ảnh demo

![Giao diện bài 14](docs/ex14-demo.png)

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

---

## Bài 16 — Ứng dụng Quản lý danh sách việc cần làm (To-do List)

Trang quản lý công việc dạng one-page: nhập tên việc rồi thêm vào danh sách, bấm
vào dòng để đổi trạng thái hoàn thành, bấm “Xoá” để loại bỏ, và dòng thống kê ở
chân trang luôn tự cập nhật số việc còn lại. Toàn bộ thao tác chạy bằng
**JavaScript thuần, không tải lại trang** và không dùng thư viện ngoài.

### Cấu trúc thư mục

```
ex16/
├── index.html      — khung ứng dụng: header, thanh nhập, danh sách, chân trang
├── css/
│   └── style.css   — biến màu ở :root, khung 600px, trạng thái .done, nút Xoá
└── js/
    └── script.js   — thêm việc, toggle hoàn thành, xoá, đếm việc còn lại
```

### Cách chạy

1. Mở trực tiếp `ex16/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex16/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build.

### Tính năng & kỹ thuật

- **Enter và nút cùng hoạt động:** ô nhập nằm trong `<form class="thanh-nhap">`,
  nên cả hai đều bắn sự kiện `submit`; handler chỉ cần `preventDefault()` là giữ
  được nội dung trang.
- **Thêm việc:** hàm `themViec()` tạo `<li>` gồm `span.o-kiem` + `span.ten-viec`
  + `button.nut-xoa` rồi `appendChild` vào `<ul>`; ô nhập được xoá trắng và
  `focus()` lại để nhập liên tục. Chuỗi rỗng hoặc chỉ có dấu cách bị bỏ qua.
- **An toàn dữ liệu nhập:** tên việc gán bằng `textContent` (không phải
  `innerHTML`), nên gõ `<img src=x onerror=...>` chỉ hiện ra đúng như chữ.
- **Toggle bằng event delegation:** một listener `click` duy nhất trên `<ul>` dùng
  `e.target.closest("li")` rồi `classList.toggle("done")` — vì vậy những việc thêm
  sau này không cần gán sự kiện riêng. Bấm anywhere trên dòng hay ô vuông đều được.
- **Xoá đúng nút:** cùng listener rẽ nhánh `closest(".nut-xoa")` → `li.remove()`,
  nên bấm nút Xoá không làm dòng đổi trạng thái.
- **Thống kê tự động:** `capNhatThongKe()` đếm `li:not(.done)` và ghi lại
  `"Còn X việc chưa hoàn thành"`; hàm được gọi sau **mọi** thao tác thêm / toggle /
  xoá và cả khi tải trang.
- **Bảng màu theo đề:** `#6d28d9` cho header, nút Thêm và ô đã hoàn thành;
  `#fde2e2`/`#b91c1c` cho nút Xoá; viền dưới mỗi dòng `1px dashed #ede9fe`; chữ
  hoàn thành gạch ngang màu `#9ca3af`.
- **Khung ứng dụng:** `width: 600px`, `border-radius: 12px`, `overflow: hidden`
  để header tím bo góc theo khung, `box-shadow: 0 14px 34px rgba(0,0,0,0.1)`.
- **CSS Variables:** `:root` khai báo `--tim`, `--hong-nut`, `--do-xoa`,
  `--chu-xam`… đổi một dòng là cả trang đổi theo.
- **Transition & responsive:** `transition` 0.2s cho ô kiểm, nút và viền input;
  `@media (max-width: 560px)` giảm padding cho màn hẹp.

### Ảnh demo

![Giao diện bài 16](docs/ex16-demo.png)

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

---

## Bài 25 — CSE.TLU Travel: Navbar và Grid 12 cột với Bootstrap 6

Trang chủ giới thiệu điểm đến du lịch dựng bằng **Bootstrap 6 (6.0.0-alpha.2)** nạp qua
CDN: tệp CSS bằng thẻ `<link>` thường, tệp JS bằng `<script type="module">`. Hai điểm
mới của v6 so với bài trước: vùng menu không còn là `.collapse` mà là một thẻ
`<dialog class="drawer">` do Bootstrap tự quản lý, và hệ lớp tiện ích đổi tên
(`fg-3` thay `text-body-secondary`, `fs-3xl` thay `.display-*`, variant theo breakpoint
viết kiểu `lg:navbar-expand` / `md:col-4`).

### Cấu trúc thư mục

```
ex25/
├── index.html      — navbar + drawer, khối Hero, lưới 3 thẻ, footer
├── css/
│   └── style.css   — color-scheme: light và .card-img-top cao 180px
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

### Cách chạy

1. Mở trực tiếp `ex25/index.html` bằng trình duyệt (cần kết nối internet vì Bootstrap
   được nạp từ `cdn.jsdelivr.net`), hoặc
2. Chạy một static server rồi truy cập `http://localhost:3000/ex25/`: `npx serve .`

Bài không cần cài đặt hay build — không npm, không SASS, không một dòng JavaScript tự viết.

### Bảng lớp Bootstrap 6 và kết quả hiển thị

| Thành phần | Lớp Bootstrap 6 | Tác dụng (đã đo trên trình duyệt) |
| --- | --- | --- |
| Thanh điều hướng | `navbar lg:navbar-expand bg-primary` + `data-bs-theme="dark"` | Nền xanh chữ trắng; v6 bỏ `.navbar-dark`. Từ 1024px drawer nằm ngang trong navbar và `.navbar-toggler` bị ẩn bằng `display: none !important` |
| Nút thu gọn | `btn-icon navbar-toggler` | Mở drawer nhờ `data-bs-toggle="drawer"` + `data-bs-target="#menu"` |
| Vùng menu | `<dialog class="drawer drawer-end">` | Trượt ra từ cạnh phải, rộng 400px (`--bs-drawer-width`), inset 16px, nền phủ mờ; `.drawer-header` (tiêu đề + `.btn-close`) chỉ hiện trên màn hẹp |
| Cụm menu | `nav navbar-nav ms-auto` | `margin-inline-start: auto` đẩy cụm liên kết sát lề phải |
| Khối Hero | `p-7 mb-7 bg-white rounded-5 shadow-sm` | Đệm 1.5rem, cách khối dưới 1.5rem, bo góc 0.5rem, bóng nhẹ |
| Tiêu đề Hero | `fs-3xl fw-bold` | `clamp(2rem, 1.5rem + 1.875vw, 2.5rem)` — cỡ chữ lớn co giãn |
| Lưới 3 cột | `row g-7` + `md:col-4` | Gap hàng/cột 1.5rem; `col-4` = 12/4 → 3 cột đều nhau từ 768px, dưới 768px tự xếp chồng 1 cột |
| Thẻ địa danh | `card h-100 shadow-sm` | v6 cho `.card-body` là `display: flex; flex-direction: column; gap`, nên `align-self-start` giữ nút "Xem thêm" gọn bên trái và ba thẻ cùng hàng cao bằng nhau |
| Chân trang | `bg-black fg-white text-center py-5 mt-7` | Nền đen chữ trắng căn giữa, đệm trên dưới 1rem, cách trên 1.5rem |

### Tính năng & kỹ thuật

- **Drawer bằng `<dialog>` thay cho `.collapse`:** ba liên kết `Trang chủ` (`.active` +
  `aria-current="page"`), `Điểm đến`, `Liên hệ` nằm trong `#menu`; bấm nút hamburger thì
  `dialog.open` chuyển sang `true` và `.btn-close` với `data-bs-dismiss="drawer"` đóng lại —
  tất cả do `bootstrap.bundle.min.js` xử lý, trang không có script riêng.
- **Variant theo breakpoint của v6:** cú pháp `lg:` / `md:` thay cho lớp
  `navbar-expand-lg` / `col-md-4` của v5, viết thẳng trong HTML mà không cần khai báo thêm.
- **`color-scheme: light` trong `style.css`:** Bootstrap 6 khai báo
  `color-scheme: light dark` và `--bs-bg-1: light-dark(var(--bs-gray-025), var(--bs-gray-950))`
  nên trang tự đảo theo chế độ tối của hệ điều hành; trên máy đang bật nền tối, khối Hero
  `.bg-white` thành chữ trắng trên nền trắng. Khoá `:root { color-scheme: light }` giữ trang
  hiển thị đúng như thiết kế trên mọi máy.
- **Ba ảnh cùng chiều cao:** `.card-img-top { height: 180px; object-fit: cover; }` — ảnh gốc
  605×312px khác nhau về tỉ lệ nên phải cắt bằng `cover` thay vì co giãn.

### Ảnh demo

![Giao diện bài 25 trên màn hình rộng](docs/ex25-demo.png)

![Drawer trượt ra từ phải trên màn hình hẹp](docs/ex25-drawer.png)

**Tác giả:** Nguyễn Hòa Khiêm — Mã sinh viên 2551271170, học phần CSE122.
