# Bài 16 — Quản lý danh sách việc cần làm (To-do List)

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 15](../ex15/README.md) · [Mục lục](../README.md) · [Bài 17 →](../ex17/README.md)

Ứng dụng quản lý công việc một trang: nhập tên việc rồi thêm vào danh sách, bấm vào
dòng để đổi trạng thái hoàn thành, bấm "Xoá" để loại bỏ, và dòng thống kê ở chân
trang luôn tự cập nhật số việc còn lại. Toàn bộ thao tác chạy bằng **JavaScript thuần
không tải lại trang**, không dùng thư viện ngoài.

## Cấu trúc thư mục

```
ex16/
├── index.html      — khung ứng dụng: header, thanh nhập, danh sách, chân trang
├── css/
│   └── style.css   — biến màu ở :root, khung 600px, trạng thái .done, nút Xoá
└── js/
    └── script.js   — thêm việc, toggle hoàn thành, xoá, đếm việc còn lại
```

## Cách chạy

1. Mở trực tiếp `ex16/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex16/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build.

## Tính năng & kỹ thuật

- **Enter và nút cùng hoạt động:** ô nhập nằm trong `<form class="thanh-nhap">` nên
  cả hai đều bắn sự kiện `submit`; handler chỉ cần `preventDefault()` là giữ được nội
  dung trang.
- **Thêm việc:** `themViec()` tạo `<li>` gồm `span.o-kiem` + `span.ten-viec` +
  `button.nut-xoa` rồi `appendChild` vào `<ul>`; ô nhập được xoá trắng và `focus()`
  lại để nhập liên tục. Chuỗi rỗng hoặc chỉ có dấu cách bị bỏ qua.
- **An toàn dữ liệu nhập:** tên việc gán bằng `textContent` (không phải `innerHTML`),
  nên gõ `<img src=x onerror=...>` chỉ hiện ra đúng như chữ — tránh XSS tự injec.
- **Event delegation — kỹ thuật trọng tâm:** một listener `click` duy nhất gắn trên
  `<ul>`, dùng `e.target.closest("li")` rồi `classList.toggle("done")`. Vì vậy những
  việc thêm sau này không cần gán sự kiện riêng.
- **Xoá đúng nút, không đổi trạng thái:** cùng listener rẽ nhánh
  `closest(".nut-xoa")` → `li.remove()` trước nhánh toggle.
- **Thống kê tự động:** `capNhatThongKe()` đếm `li:not(.done)` và ghi
  "Còn X việc chưa hoàn thành"; hàm được gọi sau **mọi** thao tác thêm / toggle / xoá
  và cả khi tải trang.
- **Bảng màu theo đề:** `#6d28d9` cho header, nút Thêm và ô đã hoàn thành;
  `#fde2e2`/`#b91c1c` cho nút Xoá; viền dưới mỗi dòng `1px dashed #ede9fe`; chữ hoàn
  thành gạch ngang màu `#9ca3af`.
- **Khung ứng dụng:** `width:600px`, `border-radius:12px`, `overflow:hidden` để header
  tím bo góc theo khung, `box-shadow: 0 14px 34px rgba(0,0,0,0.1)`.
- **CSS Variables:** `:root` khai báo `--tim`, `--hong-nut`, `--do-xoa`, `--chu-xam`…
  — đổi một dòng là cả trang đổi theo.
- **Transition & responsive:** `transition` 0.2s cho ô kiểm, nút và viền input;
  `@media (max-width: 560px)` giảm padding cho màn hẹp.

## Ảnh demo

![Giao diện bài 16](../docs/ex16-demo.png)
