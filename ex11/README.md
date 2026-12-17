# Bài 11 — Thư viện ảnh Việt Nam

**Học phần:** CSE122 — UI/UX Design and Web Programming
**Sinh viên:** Nguyễn Hòa Khiêm — **Mã sinh viên:** 2551271170

[← Bài 10](../ex10/README.md) · [Mục lục](../README.md) · [Bài 12 →](../ex12/README.md)

Bộ sưu tập 6 danh thắng tiêu biểu của Việt Nam trình bày theo lưới 3 cột × 2 hàng
trên nền tối, mỗi ảnh là một thẻ `<figure>` kèm `<figcaption>` đánh số. Bài tập về
**`figure` / `figcaption` và `object-fit: cover`** — ảnh gốc kích thước khác nhau
nhưng vẫn đều ô.

## Cấu trúc thư mục

```
ex11/
├── index.html      — tiêu đề, đoạn dẫn, lưới 6 thẻ figure
├── css/
│   └── style.css   — grid repeat(3,1fr), object-fit, nền tối
└── images/
    ├── 1-vinh-ha-long.jpg    — Vịnh Hạ Long
    ├── 2-son-doong.jpg       — Hang Sơn Đoòng
    ├── 3-thac-ban-gioc.jpg   — Thác Bản Giốc
    ├── 4-fansipan.jpg        — Fansipan
    ├── 5-mekong.jpg          — Đồng bằng sông Cửu Long
    └── 6-phong-nha.jpg       — Động Phong Nha
```

## Cách chạy

1. Mở trực tiếp `ex11/index.html` bằng trình duyệt, hoặc
2. Chạy một static server rồi truy cập `http://localhost:5500/ex11/`:
   `npx serve .` (hoặc Live Server trong VS Code).

Không cần cài đặt hay build — trang chỉ dùng HTML và CSS thuần.

## Tính năng & kỹ thuật

- **Lưới 3 × 2:** `.luoi-anh { display:grid; grid-template-columns: repeat(3, 1fr);
  gap:18px }` — sáu thẻ tự xếp đúng hai hàng, không cần khai báo hàng.
- **`object-fit: cover` — kỹ thuật trọng tâm bài:** `img { width:100%;
  height:170px; object-fit:cover }`. Sáu ảnh gốc có tỷ lệ và độ phân giải khác
  nhau (29–52 KB) nhưng ô ảnh luôn cao đúng 170px và đầy khung; phần thừa bị cắt
  giữa, không bị kéo giãn méo như `width:100%; height:170px` thông thường.
- **Ngữ nghĩa HTML cho ảnh có chú thích:** mỗi ảnh bọc trong `<figure>` với
  `<figcaption>` kiểu "Hình 1. Vịnh Hạ Long" … "Hình 6. Động Phong Nha" — chú thích
  gắn với ảnh, không phải đoạn văn rời.
- **Ảnh bo góc tròn cả bốn cạnh:** `figure { border-radius:10px; overflow:hidden }`
  — `overflow:hidden` cắt ảnh theo góc bo, nếu không ảnh vuông sẽ lòi ra ngoài viền.
- **Ảnh không để khoảng trống:** `img { display:block }` loại bỏ khe hở dòng nội
  mà trình duyệt chừa cho chữ dưới ảnh inline; `figure { margin:0 }` gỡ lề mặc định.
- **Bảng màu tối:** nền trang `#0f172a`, thẻ ảnh `#1e293b`, chữ chính `#e2e8f0`,
  chú thích và đoạn dẫn `#94a3b8` — chữ phụ mờ hơn chữ chính một bậc.
- **Khung thư viện rộng 1000px:** `.thu-vien { width:1000px; margin:0 auto }`.
- **Không dùng hiệu ứng động:** bài này chỉ kiểm duyệt bố cục lưới và cách ảnh tự
  cắt — không `transition`, không `transform`, không `filter` (phần hover được để
  riêng cho bài 23).

## Ảnh demo

![Giao diện bài 11](../docs/ex11-demo.png)
