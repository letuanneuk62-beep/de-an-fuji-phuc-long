# Sổ Bàn giao Dự án — Đề án Tương tác FUJI Phúc Long × MISA AMIS

- **Cuộc hội thoại gốc:** [Cuộc hội thoại xây dựng Bước 1–4](conversation://v1/default/jetski_remote_agents_3p_devbox/de7d1989-c266-4a3c-83cf-33b80cd5be60)
- **Repo GitHub:** `https://github.com/letuanneuk62-beep/de-an-fuji-phuc-long`
- **Phong cách thiết kế đã chốt:** **Công thức Lai (Hybrid UX/UI)**
  - Trang Bìa & Demo (3 Use-case + AI AVA): *Linear / Stripe Tech Storytelling* (nền tối tĩnh sang trọng, bỏ hạt bay, Mini-Dashboard FUJI, Camera Auto-Zoom, AI Typing).
  - Trang Bối cảnh, 64 Quy trình, So sánh & Báo giá: *McKinsey Executive Editorial* (nền sáng thoáng, chữ súc tích theo quy tắc 90 giây CEO).
  - Trang KPI, 3 Tiêu chí, Lộ trình 30 ngày: *Apple Bento Grid* + **Zalo-First Mobile UX** (vuốt ngang `scroll-snap` bằng 1 ngón cái).

---

## Tiến độ 7 Bước (Đã xong Bước 1 → Bước 4)

- [x] **Bước 1 — Tài nguyên chính chủ & Dàn ý 19 trang:**
  - Đã chuẩn hóa 55 file trong `assets/` (~1,28 MB): Logo MISA trắng/màu (`misa-white.webp`, `misa-color.webp`), Logo FUJI tách nền (`fuji-color.webp`, `fuji-badge.webp`), 12 logo khách hàng thật từ `misa.vn` (`assets/logos/clients/`), 5 chứng chỉ thật (`iso-27001`, `iso-27017`, `cmmi`, `csa`, `thqg`), 25 icon SVG chính chủ phân hệ AMIS (`assets/icons/`), và ảnh thật từ `misa.vn` (`misa-ecosystem.webp`, `misa-team.webp`, `misa-agentic.webp`, `misa-ava.png`, `testimonial-1..4.webp`).
- [x] **Bước 2 — Design System & 6 Tầng Điều hướng:**
  - Đã hoàn thiện `css/tokens.css`, `css/layout.css`, `js/nav.js` (Adaptive Topbar tự đổi sáng/tối + logo trắng/màu, Thanh chấm `.dots` cạnh phải, `.pager` dưới đáy, Ngăn kéo `.drawer` 19 trang, 6 thẻ Mục lục, phím tắt `F`/`←`/`→`/`Esc`, khóa neo `#hash`).
  - Bản cũ được lưu tại `index.legacy.html` (chứa đủ dữ liệu báo giá FUJI, 64 quy trình, so sánh Base.vn để tái sử dụng cho Bước 5).
- [x] **Bước 3 — Hoàn thiện Trang 01 → Trang 06 (`css/sections.css`, `js/sections.js`):**
  - Đã áp dụng đủ 5 tinh chỉnh UX/UI: Mini-Dashboard 9 khu dự án FUJI trên Trang 01, 3 tiêu chí Bento gọn chữ + 5 chứng chỉ trên Trang 02, Mục lục 6 phần trên Trang 03, Timeline 30+ năm MISA trên Trang 04, Marquee 2 hàng êm (68s/76s, giảm bão hòa) + dải "Ý nghĩa với FUJI Phúc Long" trên Trang 05, 4 Case study có Popup trên Trang 06.
- [x] **Bước 4 — Hoàn thiện Trang 07 → Trang 12 (`css/demos.css`, `js/demos.js`):**
  - Trang 07: 08 Bộ phận chuyên môn × 09 Khu dự án.
  - Trang 08: 05 nút thắt vận hành qua Zalo & bản giấy.
  - Trang 09: Kiến trúc 1 trục 2 giai đoạn dùng 7 icon SVG chính chủ.
  - Trang 10–12: 3 màn Demo tương tác **Camera Auto-Zoom** (AMIS Công việc, AMIS Quy trình & WeSign, AMIS Văn thư).
  - *Ghi chú nâng cấp trên Local:* Người dùng muốn đăng nhập trực tiếp `https://amisapp.misa.vn/task/project?Type=1&ProjectID=338567&DepartmentID=240606` trên trình duyệt local để chụp ảnh giao diện AMIS thật (đã ẩn PII) gắn vào 3 màn Demo nếu cần.

---

## Việc cần làm tiếp ở đoạn chat mới (Local)

- [ ] **(Tùy chọn trên Local)** Mở trình duyệt local để người dùng đăng nhập MISA ID và chụp ảnh giao diện AMIS Công việc / Quy trình / Văn thư thật (nhớ ẩn PII) → thay vào khung Demo Trang 10–12.
- [ ] **Bước 5 — Hoàn thiện Trang 13 → Trang 19:**
  - `#ai-ava`: Hiệu ứng Typing Effect so sánh AI không có dữ liệu vs. Trợ lý AI MISA AVA (`assets/images/misa-ava.png`, `misa-agentic.webp`).
  - `#so-sanh-base`: Bảng đối chiếu khách quan MISA AMIS vs. Base.vn (lấy dữ liệu chuẩn từ `index.legacy.html`).
  - `#trien-khai`: Carousel 05 bước triển khai 30 ngày (10 Pioneer + 3 ngày đào tạo 1-1).
  - `#ban-trien-khai`: 2 cột đối xứng Logo + ảnh đội ngũ chính chủ `misa-team.webp` và Ban dự án FUJI.
  - `#danh-muc-qt`: Bảng lọc tương tác 64 quy trình thực tế của FUJI (GĐ1 / GĐ2, lấy từ `index.legacy.html`).
  - `#dau-tu`: 2 Phương án báo giá chuẩn FUJI (Không VAT, CK 15% gói 2 năm — lấy từ `index.legacy.html`, thêm so sánh 1–2–3 năm & số đếm lùi đơn giá/tháng).
  - `#cam-on`: Co-branding Logo FUJI × MISA + thông tin chốt lịch triển khai.
- [ ] **Bước 6 — Lắp Coach-Mark Spotlight Tour (`js/coach.js`):** Chuỗi hướng dẫn lần đầu mở (bàn tay chạm, lưu `localStorage`, mở lại bằng `?` hoặc `?coach`).
- [ ] **Bước 7 — Kiểm thử Mobile/Desktop, rà soát bảo mật PII & Xuất bản GitHub Pages:**
  - Xóa `index.legacy.html` (nếu không cần giữ) và xác minh link sống `https://letuanneuk62-beep.github.io/de-an-fuji-phuc-long/`.
