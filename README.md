# CSE122 – Hệ thống bài tập Lập trình Web

Repo tổng hợp các bài tập Lập trình Web (CSE122) của lớp học phần 20251.
Mỗi bài là một thư mục riêng, độc lập, mở trực tiếp bằng trình duyệt.

## Giới thiệu

- `ex21/` là bài **CSS Grid – bố cục 4 vùng**: banner, menu dọc, nội dung chính và cột quảng cáo.
- Trang dùng `display: grid` với `grid-template-areas` (không dùng framework), có `@media` cho màn hình hẹp.
- Các bài khác (`ex01` … `ex24`) theo cùng quy ước: `index.html` + `css/style.css` + `images/`.

## Cấu trúc thư mục

```text
cse122-2551271170/
├── README.md
├── docs/demo/            # ảnh minh hoạ cho README
└── ex21/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── Nen_banner.jpg
        ├── LogoTT.gif
        ├── Qcao1.gif
        └── Qcao2.gif
```

## Cách chạy

1. Mở terminal, về thư mục bài tập: `cd ex21`
2. Mở `index.html` bằng trình duyệt (double-click), hoặc chạy server tĩnh:
   ```bash
   python -m http.server 8000
   ```
3. Truy cập `http://localhost:8000/ex21/index.html`.

Không cần build, không phụ thuộc gói npm hay CDN.

## Công nghệ

- HTML5 ngữ nghĩa: `header`, `nav`, `main`, `section`, `aside`.
- CSS3: Grid Layout (`grid-template-areas`), custom properties, gradient, `@media`.
- Ảnh: JPEG/GIF đặt cục bộ trong `images/`.

## Bài tập đã nộp

`ex01` · `ex02` · `ex03` · `ex04` · `ex05` · `ex06` · `ex07` · `ex08` · `ex09` · `ex10` · `ex11` · `ex18` · `ex19` · `ex20` · `ex21` · `ex22` · `ex23` · `ex24`

## Tác giả

- Họ tên: Nguyễn Khiêm
- Mã sinh viên: 2551271170
- GitHub: [@NguyenKhiem317](https://github.com/NguyenKhiem317)
- Email: nddkhiem310707@gmail.com

## Ảnh demo

Màn hình desktop (≥ 768px) — banner đỏ, menu gradient, cột quảng cáo 160px:

![ex21 desktop](docs/demo/ex21.png)

Màn hình hẹp (< 768px) — bốn vùng xếp chồng theo thứ tự banner → menu → main → qc:

![ex21 mobile](docs/demo/ex21-mobile.png)
