# CSE122 — Lập trình Web

Repository tổng hợp các bài tập thực hành HTML/CSS/JavaScript của môn CSE122.
Mỗi bài nằm trong một thư mục `exNN/` riêng, đặt tên chữ thường theo đúng cấu trúc bắt buộc.

## Cấu trúc

```
cse122-2551271170/
├── ex01/ ... ex24/
│   ├── index.html
│   └── css/
│       └── style.css
└── docs/            ảnh chụp kết quả từng bài
```

## Cách chạy

Không cần cài đặt hay build. Mở trực tiếp `exNN/index.html` bằng trình duyệt,
hoặc chạy máy chủ tĩnh rồi vào `http://localhost:8000/exNN/`:

```
python -m http.server 8000
```

## Bài 23 — Thư viện ảnh: Hiệu ứng Hover

Trang `ex23/index.html` hiển thị 6 bức ảnh danh thắng Việt Nam trên lưới 3 cột.

- Bố cục dùng `display: grid` với `grid-template-columns: repeat(3, 1fr)` và `gap: 12px`.
- Mỗi ô `.o-anh` có `border-radius: 12px`, `box-shadow` mềm và `overflow: hidden`.
- Ảnh đặt `height: 180px` kèm `object-fit: cover` nên các ô cao đều dù ảnh gốc khác tỉ lệ.
- Khi rê chuột, ảnh `transform: scale(1.12)` với `transition: transform 0.4s ease`;
  `overflow: hidden` giữ phần phóng to nằm trong ô, không đẩy các ô xung quanh dịch chuyển.
- Lớp phủ `.lop-phu` dùng `linear-gradient(transparent, rgba(0, 0, 0, 0.75))` áp sát đáy ô,
  chữ chú thích màu trắng nằm ở vùng tối nhất nên đọc được trên mọi nền ảnh.
- Màu sắc, bán kính bo góc, bóng và màu lớp phủ gom vào biến CSS khai báo trong `:root`.
- Có `<meta name="viewport">` và hai breakpoint `@media (max-width: 768px)` / `480px`
  để lưới chuyển 3 → 2 → 1 cột trên thiết bị di động.
- Ảnh được nhúng thẳng trong HTML dưới dạng data URI base64 vì cây thư mục nộp bài
  chỉ gồm `index.html` và `css/style.css`, không có mục `images/`.

## Kết quả bài 23

![Giao diện bài 23](docs/ex23-demo.jpg)

## Tác giả

Nguyễn Khiêm — MSSV 2551271170 — GitHub: `NguyenKhiem317`.
