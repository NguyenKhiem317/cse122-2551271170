# Bài 08 — Ai? Cái gì? Ở đâu?

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 07](../ex07/README.md) · [Mục lục](../README.md) · [Bài 09 →](../ex09/README.md)

Trang mô phỏng mục lục một tạp chí: cột điều hướng "Chuyên mục" bên trái và bốn
nhóm bài viết (Tình yêu và gia đình, Sức khỏe, Ẩm thực, Âm nhạc) bên phải, mỗi bài
gồm ảnh nhỏ, tiêu đề liên kết và tóm tắt. Bài tập về **liên kết nội trang (anchor
`#`)** — bấm mục lục nhảy tới chuyên mục, bấm "Về đầu trang" quay lại đỉnh.

## Cấu trúc thư mục

```
ex08/
├── index.html      — nav chuyên mục, 4 section, 7 bài viết, liên kết nội trang
├── css/
│   └── style.css   — flex layout, float ảnh, pseudo-class
└── images/
    ├── traucau.jpg, comtrua.jpg       — bài nhóm Tình yêu và gia đình
    ├── Suc_khoe_03.jpg, nosmoke.jpg   — nhóm Sức khỏe
    ├── Am_thuc.jpg                    — nhóm Ẩm thực
    └── nhac_thieu_nhi.jpg, Nhac_dan_ca.jpg — nhóm Âm nhạc
```

## Cách chạy

1. Mở trực tiếp `ex08/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex08/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — toàn bộ chuyển hướng do HTML tự xử lý, không có JS.

## Tính năng & kỹ thuật

- **Liên kết nội trang — trọng tâm bài:** `<body id="top">` làm mốc về đầu trang;
  bốn `<section>` mang `id="tinh-yeu-gia-dinh"`, `id="suc-khoe"`, `id="am-thuc"`,
  `id="am-nhac"`; `<nav>` trỏ tới chúng bằng `href="#..."`, còn mỗi chuyên mục có
  `<p class="back"><a href="#top">Về đầu trang</a></p>` ở cuối.
- **Layout hai cột bằng Flexbox:** `.layout { display:flex }`,
  `nav { width:215px; flex:0 0 215px }` (cột điều hướng không nhún),
  `main { flex:1 }` chiếm phần còn lại.
- **Trang báo khổ cố định:** `.page { width:1024px; margin:0 auto }` — mô phỏng
  bản in, ảnh thumbnail `width="140"` trôi phải (`float:right`).
- **Bài viết tự cắt dòng quanh ảnh:** `float:right` cho ảnh và `overflow:hidden`
  cho `<article>` để tóm tắt không tràn dưới ảnh.
- **Pseudo-class `:hover`:** bốn quy tắc đổi `text-decoration:underline` khi rê
  chuột lên liên kết — báo cho người đọc biết chữ bấm được.
- **Pseudo-class `:last-of-type`:** `article:last-of-type` bỏ `border-bottom` và
  lề, để bài cuối mỗi chuyên mục không dính vào tiêu đề chuyên mục kế tiếp.
- **Viền phân cấp:** `h1 { border-bottom: 2px solid #1668C1 }` cho tiêu đề trang,
  `article { border-bottom: 1px dashed #dcdcdc }` cho từng bài — nét liền cho cấp
  cao, nét đứt cho cấp thấp.
- **Tiêu đề chuyên mục dạng chip:** `border-radius:3px` trên nền `#f7fafe`.
- **Chữ in hoa cho nhãn mục lục:** `text-transform:uppercase; letter-spacing:1px`
  ở `nav h2` (12px) — phân biệt nhãn nhỏ với tiêu đề bài (15px).
- **Thang màu xanh báo chí:** xanh chính `#1668C1`, nền trang `#eef2f8`, thẻ trắng
  `#fff`, chữ phụ `#8c8c8d`, thân chữ `#333`, đường kẻ `#dcdcdc`.
- **Reset hộp:** `* { box-sizing: border-box }` để `width` đã gồm padding.

## Ảnh demo

![Giao diện bài 08](../docs/ex08-demo.png)
