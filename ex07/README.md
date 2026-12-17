# Bài 07 — Khuyến mãi dầu gội Double Rich

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 06](../ex06/README.md) · [Mục lục](../README.md) · [Bài 08 →](../ex08/README.md)

Trang mô phỏng một tờ chương trình khuyến mãi dầu gội Double Rich: dải băng tiêu
đề phía trên, bên dưới là hai khối "Chương trình" và "Giải thưởng" đặt **so le**
nhau theo lưới. Bài tập về CSS Grid có chỉ định ô đặt (`grid-column` /
`grid-row`) kết hợp `float` cho ảnh.

## Cấu trúc thư mục

```
ex07/
├── index.html      — khung khuyến mãi, hai khối nội dung so le
├── css/
│   └── style.css   — grid 1fr/1fr, đặt ô thủ công, clearfix
└── images/
    └── DoubleRich.jpg — chai dầu gội Double Rich
```

## Cách chạy

1. Mở trực tiếp `ex07/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex07/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML và CSS thuần.

## Tính năng & kỹ thuật

- **Xếp hai khối so le bằng ô chỉ định:** `.noi-dung { display:grid;
  grid-template-columns: 1fr 1fr }`, nhưng `.khoi-chuong-trinh { grid-column:2;
  grid-row:1 }` và `.khoi-giai-thuong { grid-column:1; grid-row:2 }` — thứ tự
  trong HTML giữ nguyên, vị trí hiển thị đổi theo ý thiết kế.
- **Ảnh trôi trong khối:** `.anh-km { float:right; width:165px }` để chữ của khối
  "Chương trình" ôm quanh chai dầu gội.
- **Clearify cho khối có float:** `.khoi::after { content:""; display:block;
  clear:both }` — ngăn ảnh `float` tràn xuống khối bên dưới.
- **Tờ rơi khổ cố định giữa trang:** `.khung-km { width:860px; margin:0 auto }`,
  nền trắng `#FFFFFF` trên nền trang xám `#F2F2F2`.
- **Bóng đổ đậm như tờ in:** `box-shadow: 0 12px 30px rgba(0,0,0,0.15)`.
- **Ngôn ngữ thương hiệu:** đỏ `#C8102E` cho dải băng, tiêu đề và viền trái
  `border-left: 1px solid #C8102E`; hồng nhạt `#FBE3E8` làm nền phân khối; thân
  chữ `#1a1a1a`.
- **Hai cấp tiêu đề:** header 21px/700 cho "Công nghệ dầu gội dưỡng tóc mới" và
  sub-header 17px/700 cho "TỎA SÁNG CÙNG DOUBLE RICH".
- **Danh sách khuyến mãi và giải thưởng:** ba `<ul>` — hai danh sách trong khối
  "Chương trình", một danh sách trong khối "Giải thưởng", `line-height:1.6`.
- **Font hệ thống:** `Arial, Helvetica, sans-serif`, `font-size:16px`.

## Ảnh demo

![Giao diện bài 07](../docs/ex07-demo.png)
