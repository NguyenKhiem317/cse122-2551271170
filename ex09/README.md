# Bài 09 — Hồ sơ cá nhân (CV)

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 08](../ex08/README.md) · [Mục lục](../README.md) · [Bài 10 →](../ex10/README.md)

Trang hồ sơ cá nhân của "Nguyễn Văn An — Sinh viên CNTT · K67" dựng dạng thẻ hai
cột: cột trái nền xanh chuyển sắc chứa avatar, họ tên và thông tin liên hệ; cột
phải liệt kê Giới thiệu, Kỹ năng, Học vấn và Liên kết. Bài tập về **CSS Grid lồng
Flexbox** và bo góc hình tròn / viên thuốc.

## Cấu trúc thư mục

```
ex09/
├── index.html      — thẻ CV, aside cột trái, section cột phải
└── css/
    └── style.css   — grid 280px/1fr, gradient, pill chip
```

Cấu trúc nộp của đề không có thư mục `images/`, nên avatar là khối chữ cái đầu
`<div class="avatar">NA</div>` chứ không phải ảnh.

## Cách chạy

1. Mở trực tiếp `ex09/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex09/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML và CSS thuần.

## Tính năng & kỹ thuật

- **Grid cho khung, Flex cho bên trong:** `.the-cv { display:grid;
  grid-template-columns: 280px 1fr; width:860px; margin:0 auto }`, còn `.avatar`
  và `.ky-nang` dùng flex — lưới chia cột lớn, flex xếp chi tiết nhỏ.
- **Avatar hình tròn:** `.avatar { display:flex; align-items:center;
  justify-content:center; border-radius:50% }` — flex căn giữa chữ, `border-radius:50%`
  cắt khối vuông thành tròn.
- **Kỹ năng dạng viên thuốc (pill):** `ul.ky-nang { display:flex; flex-wrap:wrap;
  gap:8px }` với mỗi `<li>` bo `border-radius:999px` — tag tự xuống dòng khi hết
  chỗ, không tràn khỏi thẻ.
- **Cột trái chuyển sắc:** `background: linear-gradient(180deg, #1565C0, #0d3f7a)`
  với chữ trắng `#FFFFFF`, nhãn phụ `#d6e4f7` và `#9fc2ea` tạo ba mức tương phản.
- **Bo góc và đổ bóng cho thẻ:** `border-radius:12px` cùng
  `box-shadow: 0 2px 12px rgba(13, 63, 122, 0.18)` — bóng nhuộm xanh cho khớp màu
  thương hiệu.
- **Gradient loang ra sát mép:** `.the-cv { overflow:hidden }` để nền xanh của
  `aside` ôm đúng góc bo của thẻ, không vuông lòi ra ngoài.
- **Tiêu đề mục có gạch chân:** `h3 { border-bottom: 2px solid #e3ebf5 }` — tách
  bốn khối Giới thiệu / Kỹ năng / Học vấn / Liên kết.
- **Học vấn canh cột năm – nơi học:** mỗi `<li>` gồm `<span class="nam">` (12px)
  và `<span class="noi">`, tạo thành hai hàng thẳng cột.
- **Phân cấp cỡ chữ rõ ràng:** `h1` 22px, `h3` 16px, `.chuc-danh` và `.ky-nang li`
  13px, `.lien-he li` 13px, `.nhan` 11px — nhãn nhỏ hơn dữ liệu nó dán nhãn.
- **Chữ in hoa cho nhãn:** `text-transform:uppercase; letter-spacing:1px`.
- **Liên kết có phản hồi:** `.lien-he a:hover` thêm gạch chân; hàng "Liên kết" cuối
  thẻ nối ba liên kết bằng dấu `·`.
- **Reset hộp:** `* { box-sizing: border-box }`, font `Arial, Helvetica, sans-serif`
  14px, `line-height` 1.5–1.65.

## Ảnh demo

![Giao diện bài 09](../docs/ex09-demo.png)
