# Sổ Bàn giao Dự án — Đề án Tương tác FUJI Phúc Long × MISA AMIS

- **Repo GitHub:** `https://github.com/letuanneuk62-beep/de-an-fuji-phuc-long`
- **Link sống GitHub Pages:** `https://letuanneuk62-beep.github.io/de-an-fuji-phuc-long/`
- **Phong cách thiết kế:** **Công thức Lai (Hybrid UX/UI)**
  - Trang Bìa & Demo (3 Use-case + AI AVA): *Linear / Stripe Tech Storytelling* (nền tối tĩnh sang trọng, Mini-Dashboard FUJI, Window Chrome + Vector 4K + Camera Auto-Zoom + Accordion Stepper + Pulse Hotspot + Lightbox, AI Typing).
  - Trang Bối cảnh, 64 Quy trình, So sánh & Báo giá: *McKinsey Executive Editorial* (nền sáng thoáng, chữ súc tích theo quy tắc 90 giây CEO, Executive Verdict Bar & Price Anchoring).
  - Trang KPI, 3 Tiêu chí, Lộ trình 30 ngày: *Apple Bento Grid* + **Zalo-First Mobile UX** (vuốt ngang `scroll-snap` bằng 1 ngón cái).

---

## Tiến độ 7 Bước (Hoàn tất 7/7)

- [x] **Bước 1 — Tài nguyên chính chủ & Dàn ý 19 trang:** Chuẩn hóa logo MISA/FUJI, 12 logo khách hàng thật, 5 chứng chỉ quốc tế/quốc gia, 8 icon SVG phân hệ AMIS, và ảnh chính chủ từ `misa.vn`.
- [x] **Bước 2 — Design System & 6 Tầng Điều hướng (Core):** `css/tokens.css`, `css/layout.css`, `js/nav.js` (Adaptive Topbar, Thanh chấm `.dots`, `.pager`, Ngăn kéo `.drawer` 19 trang, 6 thẻ Mục lục, phím tắt `F`/`←`/`→`/`Esc`/`?`, khóa neo `#hash`).
- [x] **Bước 3 — Hoàn thiện Trang 01 → Trang 06 (`css/sections.css`, `js/sections.js`).**
- [x] **Bước 4 — Hoàn thiện Trang 07 → Trang 12 (`css/demos.css`, `js/demos.js`):** Nâng cấp cả 3 màn Demo lên **giao diện MISA AMIS Vector 4K siêu nét 100%** với dữ liệu thực tế FUJI Phúc Long + Window Chrome + Accordion Stepper + Pulse Hotspot + Vector Lightbox (`1×`/`1.5×`/`2×`).
- [x] **Bước 5 — Hoàn thiện Trang 13 → Trang 19 (`css/closing.css`, `js/closing.js`):** AI MISA AVA Typing Effect (đồng nhất số liệu 85 triệu & CV 84 với Trang 11–12), So sánh MISA AMIS vs. Base.vn + Verdict Bar, Carousel 05 bước 30 ngày, Ban triển khai 2 bên, Bảng lọc 64 quy trình, Báo giá 2 phương án Không VAT (kèm dải quy đổi `~67.300 VNĐ/nhân sự/tháng`), và Trang Cảm ơn Co-branding.
- [x] **Bước 6 — Lắp Coach-Mark Spotlight Tour (`js/coach.js`):** 4 bước Spotlight tự chạy lần đầu, lưu `localStorage`, mở lại bằng `?` hoặc `?coach`.
- [x] **Bước 7 — Kiểm thử Desktop/Mobile, rà soát bảo mật PII (0 lỗi), dọn sạch 23 file thừa (`index.legacy.html` + 22 tài nguyên không dùng, tổng dung lượng chỉ ~747 KB) & xuất bản GitHub Pages.**
