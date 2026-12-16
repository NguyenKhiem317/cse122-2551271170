# Bài 06 — Các món ngon Hà Nội

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 05](../ex05/README.md) · [Mục lục](../README.md) · [Bài 07 →](../ex07/README.md)

Trang liệt kê tám món ăn Hà Nội và vùng lân cận (Bánh cuốn Thanh Trì, Xôi Hà Nội,
Chả cá Lã Vọng, Cháo Cóc, Bánh Gai Ninh Giang, Bún Thang Hà Nội, Canh Lằng, Vịt
quay Lạng Sơn) trong một bảng HTML thật, kèm ảnh minh hoạ ở cột trái. Bài tập về
**`<table>` với `thead`/`tbody`, `border-collapse` và kẻ sọc dòng**.

## Cấu trúc thư mục

```
ex06/
├── index.html      — tiêu đề, bảng 8 dòng với thead/tbody
├── css/
│   └── style.css   — grid hai cột, border-collapse, zebra striping
└── images/
    └── Bat.gif     — ảnh minh hoạ món ăn
```

## Cách chạy

1. Mở trực tiếp `ex06/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex06/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML và CSS thuần.

## Tính năng & kỹ thuật

- **Bảng HTML đúng ngữ nghĩa:** `<thead>` cho dòng đầu, `<tbody>` cho tám dòng
  dữ liệu — bảng chỉ chứa dữ liệu dạng bảng, không dùng bảng để dựng layout.
- **Ô "STT" hẹp, ô tên món rộng:** `thead th.stt` và `tbody td.stt { width:60px;
  text-align:center }`, các ô còn lại `text-align:left` — cột số thứ tự không
  chiếm chỗ tên món.
- **Kẻ khung sát nhau:** `border-collapse: collapse` để các ô dùng chung một
  đường viền, không bị viền đôi.
- **Kẻ sọc ngựa (zebra striping):** `tbody tr:nth-child(odd) td { background-color:
  #FFFFFF }` và `tbody tr:nth-child(even) td { background-color:#FDF8EF }` — quét
  mắt theo dòng ngang không bị nhảy hàng.
- **Viền mảnh giữa các dòng:** `tbody td { border-bottom: 1px solid #E0D6C2 }` —
  chỉ kẻ chân dòng, bảng nhẹ hơn so với kẻ cả ô.
- **Đầu bảng tương phản:** `thead th { background-color:#E65100; color:#FFFFFF;
  padding:9px 12px; font-weight:bold }` cùng màu với tiêu đề trang.
- **Bố cục hai cột bằng CSS Grid:** `.bo-cuc { display:grid;
  grid-template-columns: 220px 1fr; gap:24px; align-items:start }`, ảnh
  `width:100%` nên tự co theo cột.
- **Bảng chiếm trọn cột phải:** `table { width:100% }` trên nền trắng, đặt trên
  nền kem `#FAF3E0` của trang.
- **Bóng nhẹ cho khối bảng:** `box-shadow: 0 8px 20px rgba(0,0,0,0.08)` tách bảng
  khỏi nền mà không cần viền dày.
- **Font thống nhất với bài 5:** `"Times New Roman", Arial, sans-serif`,
  `font-size:16px`, thân chữ `#1a1a1a`.

## Ảnh demo

![Giao diện bài 06](../docs/ex06-demo.png)
