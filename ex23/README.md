# Bài 23 — Thư viện ảnh: Hiệu ứng Hover

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 22](../ex22/README.md) · [Mục lục](../README.md) · [Bài 24 →](../ex24/README.md)

Thư viện ảnh sáu danh thắng Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc,
Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) trên lưới 3 cột: rê chuột vào ô nào
thì ảnh **phóng to nhẹ** và **dải chú thích trượt lên từ đáy** bằng lớp phủ gradient.
Toàn bộ hiệu ứng chạy bằng CSS, không một dòng JavaScript.

## Cấu trúc thư mục

```
ex23/
├── index.html      — lưới 6 ô ảnh, lớp phủ chú thích
├── css/
│   └── style.css   — grid, transform: scale, overlay gradient, transition, @media
└── images/
    ├── vinh-ha-long.jpg
    ├── hang-son-doong.jpg
    ├── thac-ban-gioc.jpg
    ├── fansipan.jpg
    ├── dong-bang-song-cuu-long.jpg
    └── dong-phong-nha.jpg
```

Sáu ảnh là tệp `.jpg` riêng trong `images/` theo đúng cây thư mục đề yêu cầu: mỗi ảnh có
`alt` mô tả, trình duyệt cache được từng tệp và `index.html` chỉ còn ~1.5 KB.

## Cách chạy

1. Mở trực tiếp `ex23/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex23/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — chỉ HTML và CSS.

## Tính năng & kỹ thuật

- **Phóng ảnh khi rê chuột — trọng tâm bài:** `.o-anh:hover img {
  transform: scale(1.12) }` với `transition: transform 0.4s ease` gắn trên `img` (không
  phải trên `:hover`), nên ảnh zoom vào lẫn thu ra đều mượt.
- **Ảnh phóng không tràn ô:** `.o-anh { position:relative; overflow:hidden }` —
  `overflow:hidden` cắt 12% ảnh lớn lên, giữ nguyên lưới; `position:relative` làm mốc
  cho lớp phủ absolute bên trong.
- **Dải chú thích bằng gradient:** `.lop-phu { position:absolute; left:0; right:0;
  bottom:0; padding:34px 12px 10px }` nền `linear-gradient(transparent,
  rgba(0,0,0,0.75))` — đúng công thức hai mốc mà đề gợi ý, chữ trắng nằm ở đáy dải tối
  còn mép trên tan dần vào ảnh chứ không thành hình chữ nhật đen.
- **Độ cao dải do padding quyết định:** `padding-top:34px` tạo khoảng chuyển sắc,
  `padding-bottom:10px` đẩy dòng chữ lên khỏi đáy ô nên không cần `flex` hay tính toán.
- **Lưới 3 cột:** `ul.luoi-anh { display:grid; grid-template-columns: repeat(3, 1fr);
  gap:12px }`, `list-style:none`; khung `max-width:900px; margin:0 auto`.
- **Responsive:** `<meta name="viewport" content="width=device-width, initial-scale=1">`
  cùng hai breakpoint `@media (max-width:768px)` (lưới 2 cột `minmax(0,1fr)`, giảm
  padding) và `@media (max-width:480px)` (lưới 1 cột, tiêu đề 22px). `minmax(0,1fr)` và
  `.o-anh { min-width:0 }` là bắt buộc, nếu không `1fr` lấy `min-width:auto` theo chiều
  rộng thật của ảnh 570px và trang tràn ngang trên di động.
- **Ảnh đều nhau dù khác tỷ lệ:** `img { height:180px; width:100%; object-fit:cover }`.
- **Bo góc hai lớp:** ô `.o-anh` `border-radius:12px` (`--radius`), khung `.thu-vien`
  `border-radius:16px` (`--card-radius`), kèm `box-shadow: var(--shadow)`.
- **Giá trị gom vào biến CSS:** `:root { --radius:12px; --shadow:0 4px 12px
  rgba(0,0,0,0.2); --overlay-dark:rgba(0,0,0,0.75); --card-radius:16px; --text-main,
  --text-title, --text-muted }` — đổi theme chỉ cần sửa một chỗ.
- **Nền sáng có loang:** `background: linear-gradient(180deg, #eef4fb 0%, #ffffff 60%)`
  trên chữ `#1f2937`, tiêu đề `#111827`, dòng hướng dẫn `#6b7280`.
- **Ảnh tách riêng trong `images/`:** sáu ảnh JPEG 570×316 (lanczos 2× rồi unsharp để không
  vỡ hạt khi trình duyệt thu về ô 276×180) đặt thành tệp rời thay vì data URI base64 —
  `index.html` gọn, trình duyệt cache được từng ảnh, và mỗi `<img>` có `alt` cho SEO cùng
  trình đọc màn hình.
- **Không dùng JavaScript:** hover hoàn toàn do `:hover` trong CSS, nên trang không có
  `<script>`, `onclick` hay `onload`.

## Ảnh demo

![Giao diện bài 23](../docs/ex23-demo.png)

Màn hẹp 600px — lưới tự rút còn 2 cột, không tràn ngang:

![Bài 23 bản responsive](../docs/ex23-responsive.png)
