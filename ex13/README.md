# Bài 13 — Đồng hồ điện tử (digital clock)

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 12](../ex12/README.md) · [Mục lục](../README.md) · [Bài 14 →](../ex14/README.md)

Trang hiển thị giờ hiện thực theo định dạng `hh:mm:ss`: sáu chữ số không vẽ bằng
font chữ mà dựng hoàn toàn bằng **ảnh GIF** (`images/00.gif` … `images/09.gif`),
hai dấu hai chấm `haicham.gif` ngăn cách giờ–phút–giây và nhấp nháy mỗi giây, bên
dưới là lời chào tự đổi theo giờ thực tế của máy tính.

## Cấu trúc thư mục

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

## Cách chạy

1. Mở trực tiếp `ex13/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex13/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML, CSS và JavaScript thuần.

## Tính năng & kỹ thuật

- **Đồng hồ chạy thật:** `setInterval(capNhatDongHo, 1000)` — hàm cập nhật được gọi
  ngay khi tải trang rồi lặp mỗi giây, nên giờ luôn khớp `new Date()` của máy.
- **Chữ số bằng ảnh, không bằng text:** giờ / phút / giây đi qua hàm `haiChu()` để
  luôn có hai ký tự, sau đó ghép chuỗi `"images/0" + chuSo + ".gif"`; số `5` thành
  `05.gif`. Đây là điểm khác biệt của bài: DOM thao tác thuộc tính `src`, không phải
  `textContent`.
- **Dấu hai chấm nhấp nháy:** `@keyframes nhap-nhay` đổi opacity từ `1` xuống `0.08`
  tại mốc 50%, phối hợp `animation: nhap-nhay 1s steps(1, end) infinite` để đốm sáng
  bật/tắt dứt khoát như LED thật thay vì mờ dần.
- **Biến CSS:** màu và kích thước đặt ở `:root` (`--nen-dong-ho: #000000`,
  `--xanh-led`, `--do-loi-chao`, `--kich-thuoc-so: 96px`) — sửa một chỗ là cả khung
  lẫn hàng số đổi theo.
- **Lời chào theo giờ:** trước 12h "Chào buổi sáng!", 12h–17h "Chào buổi chiều!",
  từ 18h "Chào buổi tối!".
- **Ảnh GIF chuẩn hoá:** bộ mười chữ số và dấu hai chấm cùng chiều cao hiển thị nên
  sáu ô thẳng hàng trên nền đen.
- **Responsive:** `@media (max-width: 560px)` hạ `--kich-thuoc-so` xuống 58px và cỡ
  chữ lời chào xuống 38px cho màn hình hẹp.

## Ảnh demo

![Giao diện bài 13](../docs/ex13-demo.png)
