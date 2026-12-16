# Bài 18 — Bông điên điển, món ngon mùa nước nổi

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 17](../ex17/README.md) · [Mục lục](../README.md) · [Bài 19 →](../ex19/README.md)

Trang bài viết ẩm thực về bông điên điển mùa nước nổi, kèm hộp phụ "Hương vị miền
Nam" liệt kê bảy món đặc sản. Bài tập về **CSS Grid hai cột không đều (`2fr 1fr`),
chữ rơi `::first-letter` và danh sách nhiều cột `column-count`**.

## Cấu trúc thư mục

```
ex18/
├── index.html      — tiêu đề kép, hai cột bài viết/ảnh, aside đặc sản
├── css/
│   └── style.css   — grid 2fr/1fr, column-count, drop cap
└── images/
    └── Diendien.jpg — đĩa bông điên điển
```

## Cách chạy

1. Mở trực tiếp `ex18/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex18/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML và CSS thuần.

## Tính năng & kỹ thuật

- **Lưới hai cột không đều — trọng tâm bài:** `.cot-bai { display:grid;
  grid-template-columns: 2fr 1fr; gap:24px; max-width:790px }`. Bài viết chiếm hai
  phần, ảnh chiếm một phần; dùng `fr` nên cột ảnh tự co theo bề rộng khung.
- **Chữ rơi (drop cap) kết hợp bộ chọn:** `.cot-bai p:first-of-type::first-letter
  { color:#E65100; font-size:3rem }` — chỉ phóng chữ cái đầu của **đoạn đầu tiên**,
  các đoạn sau giữ nguyên cỡ.
- **Danh sách nhiều cột bằng CSS multi-column:** `aside ul { column-count:2 }` với
  `line-height:2` — bảy món đặc sản xếp thành hai cột gọn trong hộp hẹp, không cần
  grid hay bảng.
- **Hộp aside có viền màu khác bài viết:** `border: 2px solid #2E7D32`,
  `border-radius:14px`, nền `#f4fbf4` — xanh lá cho thực đơn, cam `#E65100` cho bài
  viết, tương phản trên nền kem `#FFFDF5`.
- **Tiêu đề kép trong một `h1`:** `<h1>Bông điên điển<span>Món ngon mùa nước
  nổi</span></h1>` với `h1 span { display:block; font-size:0.6em; font-weight:400 }`
  — dòng phụ nhỏ và nhẹ hơn, cùng thẻ nên không phá cấu trúc heading.
- **Ảnh không tràn cột:** `img { max-width:100%; border-radius:8px }`.
- **Nhãn phụ in nghiêng:** `aside h2 { font-style:italic }` kiểu mục lục sách ẩm thực.
- **Typography báo giấy:** `"Times New Roman", serif`, `font-size:17px`,
  `line-height:1.7`, `h1 { font-size:30px }`.

## Ảnh demo

![Giao diện bài 18](../docs/ex18-demo.png)
