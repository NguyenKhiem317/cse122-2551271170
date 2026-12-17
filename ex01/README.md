# Bài 01 — Bốn mùa

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[Mục lục](../README.md) · [Bài 02 →](../ex02/README.md)

Trang trình bày bài thơ "Bốn mùa" theo form một tấm thẻ nằm giữa trang: dải
trắng phía trên và dưới đóng vai đầu trang – cuối trang, phần thân màu vàng nhạt
chứa tiêu đề đặt trên dải hồng phấn, ba khổ thơ in nghiêng ngăn cách bằng hai
đường kẻ ngang mảnh. Toàn bộ giao diện dựng bằng HTML và CSS thuần, không dùng
ảnh và không dùng JavaScript.

## Cấu trúc thư mục

```
ex01/
├── index.html      — thẻ khung, dải đầu/cuối, thân thơ, tiêu đề, ba khổ thơ
└── css/
    └── style.css   — biến màu ở :root, bố cục thẻ, chế độ Tối, animation
```

Cấu trúc nộp của đề không có thư mục `images/`, nên trang hoàn toàn không tham
chiếu tệp ảnh nào.

## Cách chạy

1. Mở trực tiếp `ex01/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex01/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build.

## Tính năng & kỹ thuật

- **Bảng màu tập trung ở biến CSS:** `:root` khai báo `--page-bg: #F2F3FF` cho
  nền trang tím nhạt, `--card-bg: #FFFFFF` cho dải đầu/cuối, `--frame-bg:
  #FFFDE7` cho thân thơ, `--frame-border: #9E9E9E`, `--divider: #C9C9C9`,
  `--accent-red: #D40000`, `--title-band: #FFD9E6`, `--accent-blue: #0033CC` —
  sửa một dòng là cả trang đổi theo.
- **Bố cục giữa trang:** `body { display:flex; justify-content:center;
  align-items:center; min-height:100vh }` (kèm `100svh` cho trình duyệt di
  động), thẻ `width:640px; max-width:100%` viền `1px solid var(--frame-border)`.
- **Thẻ chia ba vùng theo form:** `article.khung-tho` gồm `.dau-trang` và
  `.cuoi-trang` cao `52px` nền trắng kẹp lấy `.than-tho` — chỉ thân thơ mang màu
  vàng nhạt và hai đường `border-top`/`border-bottom: 1px solid var(--divider)`,
  nên dải hồng của tiêu đề căng hết chiều ngang vùng thân mà không cần `margin`
  âm.
- **Một họ chữ serif xuyên suốt:** `body` đặt `"Times New Roman", Times, Georgia,
  serif` — bộ chữ này phủ đủ dấu thanh tiếng Việt và giữ nguyên hình dáng khi
  nghiêng. Tiêu đề in hoa `30px` chữ đỏ trên dải hồng, khổ thơ `19px` nghiêng
  với `line-height:1.6`.
- **Đường kẻ `hr` viết lại:** `width:55%; height:1px; margin:16px auto;
  border:none` — dùng khối thay cho đường kẻ mặc định của trình duyệt, vẫn giữ
  đúng ngữ nghĩa phân cách khổ thơ.
- **Chữ được tô màu theo khổ:** `.kho.xanh` và `.kho.do` gắn thẳng vào phần tử,
  không cần chọn selector phức tạp.
- **Chế độ Tối không phá màu bài thơ:** `color-scheme: light` giữ nguyên bảng
  màu nhẹ của thẻ, còn `@media (prefers-color-scheme: dark)` chỉ làm tối nền trang
  (`--page-bg: #16171F`), viền và thanh cuộn — mở trên máy đang dùng theme Tối thì
  khung thơ vẫn đúng vàng nhạt/hồng phấn/xanh dương như thiết kế.
- **Thanh cuộn và vùng chọn văn bản cũng được thiết kế:** `scrollbar-width:thin`,
  `scrollbar-color`, `::-webkit-scrollbar { width:10px }` với đầu cuộn bo góc
  `5px` đổi sang `#C6B155` khi rê chuột, và `::selection` đổi màu nền khi bôi đen.
- **Xuất hiện lần lượt:** `@keyframes hien-khung 0.7s` cho cả thẻ và
  `hien-dong 0.8s` cho tiêu đề cùng từng khổ, phối `:nth-of-type()` để các khổ
  hiện so le.
- **Tôn trọng tuỳ chọn của người dùng:** animation chỉ chạy trong
  `@media (prefers-reduced-motion: no-preference)`, và có `@media print` để bài
  thơ in ra sạch sẽ, cùng `@media (max-width:360px)` giảm cỡ chữ cho màn rất hẹp.

## Ảnh demo

![Giao diện bài 01](../docs/ex01-demo.png)
