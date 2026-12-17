# Bài 24 — Bảng giá khoá học (Pricing)

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 23](../ex23/README.md) · [Mục lục](../README.md) · [Bài 25 →](../ex25/README.md)

Trang bảng giá ba gói dịch vụ — Starter (0đ), Pro (499k/tháng, gói nổi bật) và Team
(1.2tr/tháng) — xếp thành ba thẻ cột ngang nhau. Bài tập về **Flexbox `align-items:
stretch`**, thẻ nổi bật nâng bằng `transform` và **media query đổi trục**.

## Cấu trúc thư mục

```
ex24/
├── index.html      — section pricing, 3 article.plan, thẻ featured
└── css/
    └── style.css   — flex plans, hover lift, media query 768px
```

Cấu trúc nộp của đề không có thư mục `images/` — trang chỉ có chữ và khối màu.

## Cách chạy

1. Mở trực tiếp `ex24/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex24/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — chỉ HTML và CSS.

## Tính năng & kỹ thuật

- **Ba thẻ cao bằng nhau:** `.plans { display:flex; gap:22px; align-items:stretch }`
  và `.plan { flex:1; display:flex; flex-direction:column }` — `stretch` (mặc định của
  flex) ép cả ba thẻ cùng chiều cao dù số dòng tính năng khác nhau, còn `flex:1` chia
  đều bề rộng.
- **Nút luôn nằm đáy thẻ:** vì `.plan` là flex cột, chỉ cần `margin-top:auto` cho nút là
  ba nút "Chọn gói" thẳng hàng ở đáy, không phụ thuộc độ dài danh sách.
- **Thẻ nổi bật nâng lên:** `.plan.featured { border:2px solid #4f46e5;
  transform: translateY(-12px) }` — dùng `transform` thay vì `margin` nên không đẩy hai
  thẻ bên cạnh lệch theo.
- **Bốc khi rê chuột:** `.plan:hover { transform: translateY(-6px) }` kèm bóng sâu hơn
  `box-shadow: 0 14px 28px rgba(30,41,59,0.12)`; thẻ featured lên `-18px`.
  `transition: transform 0.25s ease, box-shadow 0.25s ease`.
- **Responsive — đổi trục flex:** `@media (max-width: 768px)` chuyển `.plans` sang
  `flex-direction: column` và tắt mức nâng của thẻ featured, để trên điện thoại ba gói
  xếp chồng thay vì bị ép thành ba cột hẹp.
- **Nhãn "Phổ biến nhất" dạng viên thuốc:** `border-radius:999px`, nền `#eef0fe` chữ
  `#4f46e5`, `text-transform:uppercase; letter-spacing:1px`.
- **Giá tách số và đơn vị:** `p.price` gồm số lớn `#111827` và `<span>` đơn vị "/tháng"
  `#475569` — hai mức cỡ chữ trong cùng một dòng giá.
- **Độ sâu bằng lớp lang:** nền trang `#eef1f8`, dải nội dung
  `linear-gradient(180deg, #f7f8fd, #eaeefb)` viền `#dfe4f2`, thẻ trắng viền `#e6e9f2`;
  bán kính `16px` / `14px` / `10px` giảm dần từ ngoài vào trong.
- **Nút primary / secondary:** `.btn-primary` nền `#4f46e5`, `:hover` `#4338ca`, chữ
  trắng; nút thường nền `#f1f3f9`, `:hover` `#e2e6f1`.
- **Reset đầu file:** `* { margin:0; padding:0; box-sizing:border-box }`, font
  `"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.

## Ảnh demo

![Giao diện bài 24](../docs/ex24-demo.png)
