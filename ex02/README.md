# Bài 02 — Hành trình Trung Hoa

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 01](../ex01/README.md) · [Mục lục](../README.md) · [Bài 03 →](../ex03/README.md)

Trang kể chuyện một tour du lịch Trung Hoa của Công ty du lịch Hoàn Mỹ: Vạn Lý
Trường Thành, Bắc Kinh, Thượng Hải và Hàng Châu. Bài này là bài tập về **cho chữ
chạy quanh ảnh (`float`)** — ảnh nằm góc phải, ba đoạn văn dồn quanh nó.

## Cấu trúc thư mục

```
ex02/
├── index.html      — banner, ảnh, ba đoạn văn
├── css/
│   └── style.css   — float cho ảnh, nền vàng đồng, text-shadow
└── images/
    └── greatwall.jpg — Vạn Lý Trường Thành
```

## Cách chạy

1. Mở trực tiếp `ex02/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex02/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML và CSS thuần.

## Tính năng & kỹ thuật

- **Chữ chạy quanh ảnh — kỹ thuật trọng tâm của bài:**
  `.anh-noi { float:right; width:260px; margin:0 0 14px 18px }`. Lề dưới và lề
  trái tạo khoảng trống để dòng chữ không dính vào ảnh.
- **Khống chế chiều cao cho khối chứa:** `.banner { overflow:hidden }` để phần
  nền và viền bao trọn cả ảnh đang `float`, không bị "sập" chiều cao.
- **Khung bài viết giữa trang:** `max-width:820px; margin:0 auto`,
  `padding:28px 36px`, `border-radius:6px`.
- **Nền vàng đồng của banner:** `linear-gradient(160deg, #C9A227, #A8861B)` trên
  nền trang `#f2ede3`, viền `3px solid rgba(255,255,255,0.85)`.
- **Chữ trắng đọc được trên nền gradient:** `color:#FFFFFF` kèm
  `text-shadow: 1px 1px 3px rgba(0,0,0,0.5)` áp cho cả `h1` (26px) lẫn `p`
  (16px) — bóng đổ giữ nét chữ trên vùng gradient sáng.
- **Đoạn văn thẳng hai lề:** `text-align:justify` với `line-height:1.65`, đúng
  kiểu trình bày bài viết báo chí.
- **Ảnh bo góc và có bóng:** `border-radius:4px` cùng
  `box-shadow: 0 6px 18px rgba(0,0,0,0.25)` cho khối nổi khỏi nền.
- **Font hệ thống:** `"Segoe UI", Tahoma, sans-serif` — không tải font ngoài nên
  trang hiển thị giống nhau trên mọi máy và không phụ thuộc mạng.

## Ảnh demo

![Giao diện bài 02](../docs/ex02-demo.png)
