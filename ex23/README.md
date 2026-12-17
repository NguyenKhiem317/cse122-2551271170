# Bài 23 — Thư viện ảnh: Hiệu ứng Hover

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 22](../ex22/README.md) · [Mục lục](../README.md) · [Bài 24 →](../ex24/README.md)

Thư viện ảnh sáu danh thắng Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc,
Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) trên lưới 3 cột (tự rút còn 2 rồi 1
cột trên màn hẹp): rê chuột vào ô nào thì ảnh **phóng to nhẹ** và **dải chú thích trượt
lên từ đáy** bằng lớp phủ gradient. Toàn bộ hiệu ứng chạy bằng CSS, không một dòng JavaScript.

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

Sáu ảnh là tệp `.jpg` riêng trong `images/` — mỗi ảnh có `alt` mô tả, trình duyệt cache
được từng tệp và `index.html` gọn (~1.5 KB) thay vì phình vì base64.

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
  `overflow:hidden` cắt phần ảnh lớn lên, giữ nguyên lưới; `position:relative` làm mốc
  cho lớp phủ absolute bên trong.
- **Dải chú thích bằng gradient:** `.lop-phu { position:absolute; left:0; right:0;
  bottom:0; height:50% }` nền `linear-gradient(180deg, rgba(0,0,0,0.85),
  rgba(0,0,0,0.45) 35%, rgba(0,0,0,0) 70%)` — chữ trắng đọc được trên ảnh sáng mà mép
  dải vẫn tan vào ảnh, không thành hình chữ nhật đen.
- **Chú thích đáy-dải:** `display:flex; align-items:flex-end` để dòng chữ nằm sát đáy
  lớp phủ thay vì phải tính `padding-bottom`.
- **Lưới 3 cột:** `ul.luoi-anh { display:grid; grid-template-columns: repeat(3, 1fr);
  gap:12px }`, `list-style:none`; khung `max-width:900px; margin:0 auto`.
- **Ảnh đều nhau dù khác tỷ lệ:** `img { height:180px; width:100%; object-fit:cover }`.
- **Bo góc hai lớp:** ô `border-radius:16px`, ảnh `border-radius:12px`, kèm
  `box-shadow: 0 4px 12px rgba(0,0,0,0.20)`.
- **Nền sáng có loang:** `background: linear-gradient(180deg, #eef4fb 0%, #ffffff 60%)`
  trên chữ `#1f2937`, tiêu đề `#111827`, dòng hướng dẫn `#6b7280`.
- **Ảnh riêng lẻ, không nhúng base64:** mỗi ảnh là một tệp trong `images/` — trình duyệt
  cache được từng tệp, HTML nhẹ và ảnh vẫn có `alt` cho công cụ tìm kiếm và trình đọc màn hình.
- **Viewport + responsive:** `<meta name="viewport" content="width=device-width,
  initial-scale=1">` để tỉ lệ đúng trên thiết bị di động; `@media (max-width: 768px)`
  đổi lưới sang 2 cột, `@media (max-width: 480px)` còn 1 cột và ảnh cao 200px.
- **Không dùng JavaScript:** hover hoàn toàn do `:hover` trong CSS, nên trang không có
  `<script>`, `onclick` hay `onload`.

## Ảnh demo

![Giao diện bài 23](../docs/ex23-demo.png)

Màn hẹp 600px — lưới tự rút còn 2 cột:

![Bài 23 bản responsive](../docs/ex23-responsive.png)
