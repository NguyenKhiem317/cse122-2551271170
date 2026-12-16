# Bài 01 — Bốn mùa

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

Trang trình bày một bài thơ về bốn mùa xuân – hạ – thu – đông trong một khổ thơ
giữa trang: tiêu đề in hoa, ba khổ thơ ngăn cách nhau bằng hai đường kẻ tự vẽ,
khổ giữa tô màu đỏ để nhấn. Toàn bộ giao diện dựng bằng HTML và CSS thuần, không
dùng ảnh và không dùng JavaScript.

## Cấu trúc thư mục

```
ex01/
├── index.html      — khung thơ, tiêu đề, ba khổ thơ, hai đường kẻ
└── css/
    └── style.css   — biến màu ở :root, nền gradient bốn mùa, animation
```

Cấu trúc nộp của đề không có thư mục `images/`, nên trang hoàn toàn không tham
chiếu tệp ảnh nào.

## Cách chạy

1. Mở trực tiếp `ex01/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex01/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build.

## Tính năng & kỹ thuật

- **Bảng màu tập trung ở biến CSS:** `:root` khai báo `--vang-nhat: #FFFDE7`,
  `--xam-vien: #9E9E9E`, `--do-dam: #D40000`, `--hong-phan: #FFD9E6`,
  `--xanh-duong: #0033CC` và bốn màu mùa `--xuan: #E9F6EC`, `--ha: #FFF6DE`,
  `--thu: #FDEBE3`, `--dong: #E7F1FB`, `--vang-dong: #D8C77E` — sửa một dòng là
  cả trang đổi theo.
- **Nền chuyển bốn mùa:** `linear-gradient(135deg, var(--xuan) 0%, var(--ha) 30%,
  var(--thu) 60%, var(--dong) 100%)` với `background-size: 300% 300%` để màu có
  dư địa trôi, chạy qua `@keyframes doi-mua` `26s ease-in-out infinite`.
- **Bố cục giữa trang:** `body { display:flex; justify-content:center;
  align-items:center; min-height:100vh }` (kèm `100svh` cho trình duyệt di động),
  khổ thơ `width:640px; max-width:100%`.
- **Khung thơ có viền lồng trong viền:** `.khung-tho::before { inset:7px;
  border:1px dashed rgba(158,158,158,0.45); pointer-events:none }` vẽ thêm một
  đường nét đứt bên trong, `pointer-events:none` nên không chặn thao tác chọn chữ.
- **Đổ bóng phản hồi khi rê chuột:** `box-shadow: 0 14px 36px rgba(96,72,16,0.14)`
  chuyển thành `0 18px 46px rgba(96,72,16,0.2)` khi `:hover`, có `transition` kèm.
- **Tiêu đề giãn chữ:** `text-transform:uppercase; letter-spacing:2px`, rê chuột
  vào thì `letter-spacing` tăng lên `4px` qua `transition`.
- **Đường kẻ `hr` viết lại:** `width:55%; height:2px; border:none` — dùng khối
  thay cho đường kẻ mặc định của trình duyệt.
- **Chữ được tô màu theo khổ:** `.kho.xanh` và `.kho.do` gắn thẳng vào phần tử,
  không cần chọn selector phức tạp.
- **Thanh cuộn và vùng chọn văn bản cũng được thiết kế:** `scrollbar-width:thin`,
  `scrollbar-color`, `::-webkit-scrollbar { width:10px }` với đầu cuộn bo góc
  `5px` đổi sang `#C6B155` khi rê chuột, và `::selection` đổi màu nền khi bôi đen.
- **Xuất hiện lần lượt:** `@keyframes hien-khung 0.7s` cho khung và
  `hien-dong 0.8s` cho từng khổ, phối `:nth-of-type()` để các khổ hiện so le.
- **Tôn trọng tuỳ chọn của người dùng:** animation chỉ chạy trong
  `@media (prefers-reduced-motion: no-preference)`, và có `@media print` để bài
  thơ in ra sạch sẽ, cùng `@media (max-width:360px)` cho màn rất hẹp.

## Ảnh demo

![Giao diện bài 01](../docs/ex01-demo.png)

---

**Tác giả:** Nguyễn Hòa Khiêm — Mã sinh viên 2551271170, học phần CSE122.
