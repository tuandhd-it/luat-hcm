# Implementation Plan: Cổng Tra Cứu Môn Thi & Nhóm Zalo – Ngành Luật (TP. Hồ Chí Minh)

## 1. Goal Description

Xây dựng ứng dụng web tĩnh **Read-only với dữ liệu cứng** cho **Ngành Luật – TP. Hồ Chí Minh** ngay trong workspace `d:\SP_LUAT_HCM`, tái tạo chuẩn xác nghiệp vụ, bố cục, trải nghiệm tìm kiếm và hành vi của trang tham chiếu `https://tailieueleaning.click/luat/` (Ngành Luật – Hà Nội), đồng thời:

1. **Loại bỏ hoàn toàn phụ thuộc backend PHP/API**: Toàn bộ dữ liệu được tách gọn vào file tĩnh [data.js](file:///d:/SP_LUAT_HCM/data.js) để mở chạy trực tiếp trên trình duyệt hoặc deploy lên mọi static host (GitHub Pages, Cloudflare Pages, Netlify, Nginx) mà không cần build tool.
2. **Nâng cấp hiệu ứng Tết Đinh Mùi 2027 ("bling bling" & animation mượt 60fps)**: Giữ trọn bộ nhận diện Tết của bản gốc (dây đèn nhấp nháy, lồng đèn `春`/`福`, chú dê Đinh Mùi ôm bao lì xì `2027`, banner ánh kim, đếm ngược mùng 1 Tết `06/02/2027`, cành mai/đào, lời chúc chân trang) nhưng nâng cấp canvas lên **60fps HiDPI**, bổ sung bụi sao vàng lấp lánh (glitter bokeh), viền ánh kim dịu khi hover thẻ/nút và tia sáng vàng bung nhẹ khi đổi tab hoặc bấm nút `Vào nhóm`.
3. **Sửa triệt để 4 lỗi phát hiện khi phân tích bản gốc**:
   - Lỗi mất tương phản chữ tab ngày đang chọn (`color: #fff` bị chìm trên nền sáng) khi ô tìm kiếm hoạt động.
   - Lỗi chuẩn hóa chữ **`Đ` viết hoa** (do bản gốc chạy `replace(/đ/g, "d")` trước `.toLowerCase()`).
   - Lỗi mở rộng từ viết tắt `AB` một chiều (gõ `"tthcm"` không khớp *"Tư tưởng Hồ Chí Minh"*).
   - Lỗi cành hoa `.fx-br` ở góc trên phải đè lên cuối dòng tiêu đề trên màn hình mobile (`375px`).

---

## 2. Phân tích nghiệp vụ & hiện trạng dữ liệu đã nạp

### 2.1. Nghiệp vụ từ trang tham chiếu (`https://tailieueleaning.click/luat/`)
- **Bản chất**: Cổng tra cứu **lịch thi theo ngày/ca & link vào nhóm Zalo hỗ trợ thi** (chỉ Read), không có chức năng CUD.
- **Cấu trúc UI**:
  - `<header class="hero">`: Logo sách SVG, tiêu đề `Ngành Luật / TP. Hồ Chí Minh`, 4 bong bóng trôi nhẹ, kết hợp lớp phủ Tết Đinh Mùi 2027 (`tet-fx.js`).
  - `<main class="panel">` (`max-width: 780px`, bo góc `26px`, đè lên hero qua `margin: -64px auto 56px`):
    - `.bar` (`position: sticky; top: 0`): Tiêu đề *"Chọn môn thi để vào nhóm Zalo"*, mô tả ngắn, dãy segmented tabs `.days` kèm thanh trượt `.pill` đàn hồi (`offsetWidth` & `offsetLeft - 4`), ô tìm kiếm `#q`.
    - `#list`: Render các thẻ môn thi `.it` gồm tên môn (`mon`), các badge ca thi `.t` (`Ca ...`), và nút CTA `.go` (`Vào nhóm ↗`) hoặc `.go.off` (`Đang cập nhật` nếu `link` rỗng).
- **Luồng lọc & tìm kiếm**:
  - Khi `#q` rỗng: lọc `SUBJECTS_MAIN` theo ngày đang chọn `cur`, hiển thị đếm `"N nhóm · ngày DD/MM"`.
  - Khi `#q` có từ khóa: khóa mờ thanh ngày (`.days.srch`), tìm trên **tất cả các ngày**, chèn header `.dh` (`Ngày DD/MM`), và lọc thêm `SUBJECTS_SHARED` (nếu có môn dùng chung gắn tag `"luat"` trong `sh`, khớp `SHARED_PREFIXES`, không trùng `link`) ở phân mục `.cnt.sh`.

### 2.2. Kết quả đọc file dữ liệu trong workspace (`d:\SP_LUAT_HCM`)
Đã đọc đủ cả 2 file CSV ([Ngay_19_12.csv](file:///d:/SP_LUAT_HCM/Lich_Thi_Luat_HCM_19_20_12_2026-v2.xlsx%20-%20Ngay_19_12.csv) và [Ngay_20_12.csv](file:///d:/SP_LUAT_HCM/Lich_Thi_Luat_HCM_19_20_12_2026-v2.xlsx%20-%20Ngay_20_12.csv)) và nạp toàn bộ vào [data.js](file:///d:/SP_LUAT_HCM/data.js):
- **Ngày `19/12/2026`**: Có đủ **17 môn học (18 ca thi)** từ `07:00 - 08:00` đến `16:30 - 18:00` (môn *Luật thương mại 2* `TXLUKD09` có 2 ca `13:00 - 14:30; 14:45 - 16:15`).
- **Ngày `20/12/2026`**: Có đủ **16 môn học (17 ca thi)** sắp xếp theo khung giờ thi từ `07:00 - 08:00` đến `16:30 - 18:00` (môn *Luật dân sự 2* `TXLUCS1138` có 2 ca `07:00 - 08:30; 08:45 - 10:15`).
- **Tổng cộng**: **33 môn học (35 ca thi)**, 33/33 link `https://zalo.me/g/...` hợp lệ và không trùng lặp.

---

## 3. User Review Required

> [!NOTE]
> **Dữ liệu 2 ngày thi đã hoàn tất**: Đã nạp đủ cả 2 sheet `Ngay_19_12` (17 môn / 18 ca) và `Ngay_20_12` (16 môn / 17 ca) — tổng cộng **33 môn học / 35 ca thi** vào [data.js](file:///d:/SP_LUAT_HCM/data.js).

> [!IMPORTANT]
> **Trạng thái `Chưa tạo nhóm` vs `Link nhóm Zalo` trong CSV**: Tất cả 17 dòng trong file CSV ngày 19/12 đều đã có URL `https://zalo.me/g/...` nhưng cột `Trạng thái` đang ghi `Chưa tạo nhóm` (`Đã tạo: 0/17`). Hiện tại `data.js` đang giữ nguyên toàn bộ 17 link đó để hiển thị nút **Vào nhóm ↗**; nếu bạn muốn môn nào chưa tạo xong hiện nút xám **Đang cập nhật**, chỉ cần cho biết (hoặc sau này sửa `link: ""` / thêm cờ lọc theo `status`).

> [!NOTE]
> **Chế độ hiển thị Tết mặc định**: Cấu hình `PORTAL_CONFIG.alwaysShowTet = true` giữ hiệu ứng Tết luôn bật mặc định (không tự tắt sau `28/02/2027` như `/fx.js` gốc), vẫn hỗ trợ `?fx=off` trên URL để xem thử giao diện nền xanh ngọc Law gốc.

---

## 4. Architecture & Business Logic Flow

```mermaid
flowchart TD
    A["Load index.html + data.js + app.js + tet-fx.js"] --> B["Đọc PORTAL_CONFIG, SUBJECTS_MAIN, SUBJECTS_SHARED"]
    B --> C["Trích xuất danh sách ngày duy nhất (days) & chọn ngày đầu tiên (cur)"]
    C --> D["Render thanh tab ngày (#days) + định vị thanh trượt đàn hồi (#pill)"]
    D --> E{"Người dùng thao tác?"}
    E -- "Chọn tab ngày" --> F["Cập nhật cur, trượt #pill + bắn sparkle -> Render #list theo ngày"]
    E -- "Gõ vào ô tìm kiếm (#q)" --> G["Chuẩn hóa nz(q): NFD -> bỏ dấu -> toLowerCase -> đ->d"]
    G --> H{"Từ khóa rỗng?"}
    H -- "Có" --> F
    H -- "Không" --> I["Làm mờ tab ngày (.days.srch), giữ màu chữ dễ đọc"]
    I --> J["Tìm trên TẤT CẢ các ngày trong SUBJECTS_MAIN theo tên môn + mã học phần"]
    J --> K["Tìm thêm trong SUBJECTS_SHARED (tag 'luat' + khớp SHARED_PREFIXES + chưa trùng link)"]
    K --> L["Nhóm kết quả theo header 'Ngày DD/MM' + khu vực môn dùng chung"]
```

---

## 5. Proposed Changes

Cấu trúc thư mục dự án tại `d:\SP_LUAT_HCM\`:

```text
SP_LUAT_HCM/
├── Lich_Thi_Luat_HCM_19_20_12_2026-v2.xlsx - Ngay_19_12.csv   (file nguồn đã up)
├── PLAN.md          [DONE] Tài liệu kế hoạch triển khai
├── data.js          [DONE] Dữ liệu cứng & cấu hình (đã nạp 17 môn ngày 19/12)
├── index.html       [DONE] Cấu trúc HTML & metadata
├── styles.css       [DONE] Theme Law sáng/tối, responsive & bản vá UI
├── app.js           [DONE] Nghiệp vụ lọc ngày, search hai chiều & render thẻ
├── tet-fx.js        [DONE] Hiệu ứng Tết Đinh Mùi 2027 60fps HiDPI + bling-bling
└── README.md        [DONE] Hướng dẫn chạy & cập nhật data.js
```

### Component 1: Dữ liệu cứng & Cấu hình (`[CREATED] data.js`)
- Đã tạo sẵn tại [data.js](file:///d:/SP_LUAT_HCM/data.js):
  - `PORTAL_CONFIG`: Tiêu đề, nhãn giao diện cho **Ngành Luật – TP. Hồ Chí Minh**, mốc Tết `2027-02-06`, `alwaysShowTet: true`.
  - `ABBREVIATIONS`: Gồm toàn bộ 14 mã viết tắt từ bản gốc + bộ mã chuyên ngành Luật HCM (`pl`, `shtt`, `asxh`, `tm`, `tmqt`, `llnn`, `llnnpl`, `dd`, `dt`, `hp`, `plkd`, `mt`, `hc`, `hs`, `hngd`, `tpqt`).
  - `SHARED_PREFIXES`: Bộ tiền tố môn dùng chung từ bản gốc.
  - `SUBJECTS_MAIN`: Đã nạp chính xác 17 môn (18 ca thi) ngày `19/12` từ file CSV, giữ thứ tự theo khung giờ thi (`07:00` → `18:00`). Sẵn sàng bổ sung ngày `20/12` khi có file sheet thứ 2.
  - `SUBJECTS_SHARED`: Khởi tạo mảng rỗng `[]`, chờ dữ liệu môn dùng chung (nếu có).

### Component 2: Cấu trúc HTML (`[NEW] index.html`)
- Tái tạo đúng cấu trúc DOM của `/luat/` để bảo toàn bố cục, sticky bar và vị trí gắn overlay Tết:
  - `<header class="hero">`: 4 bong bóng `<i>`, `.logo` SVG cuốn sách, `<h1>` đọc từ `PORTAL_CONFIG` (`Ngành Luật` / `TP. Hồ Chí Minh`).
  - `<div class="wrap"><main class="panel">`: `.bar` (`h2`, `p`, `#days` + `#pill`, `.sw` + `#q`) và `#list`.
  - Nạp tuần tự `data.js` → `app.js` → `tet-fx.js` (không dùng CDN ngoài).

### Component 3: Giao diện, Dark/Light Mode & Bản vá CSS (`[NEW] styles.css`)
- Kế thừa chính xác hệ thống token màu (`--bg`, `--card`, `--ink`, `--mut`, `--line`, `--pri: #059669`, `--pri2: #047857`, `--soft: #e8f7f0`, dark mode `#0d1424` / `#151e36` / `#3ddc9e`), bo góc (`26px` / `16px` / `12px` / `999px`), bóng đổ và typography.
- **Bản vá & nâng cấp**:
  - `.days.srch .d.on { color: var(--mut); }` — sửa lỗi chữ trắng bị chìm khi đang tìm kiếm.
  - `@media (max-width: 520px) { .bar h2 { padding-right: 54px; } }` — sửa lỗi cành hoa `.fx-br` đè tiêu đề trên mobile `375px`.
  - Thêm vệt sáng glossy nhẹ cho `.logo`, viền sáng vàng dịu trên `.it:hover`, giữ hiệu ứng sheen chéo trên `.go::after` và hỗ trợ `@media (prefers-reduced-motion: reduce)`.

### Component 4: Logic Nghiệp vụ & Tìm kiếm (`[NEW] app.js`)
- `nz(s)`: Chuẩn hóa `normalize("NFD")` → xóa dấu `[\u0300-\u036f]` → `.toLowerCase()` → `.replace(/đ/g, "d")` (sửa lỗi chữ `Đ` viết hoa).
- `hit(mon, code, k)`: Mở rộng từ viết tắt hai chiều (cả trên tên môn lẫn từ khóa người dùng nhập) và hỗ trợ tìm theo `code` (`Mã học phần`, ví dụ `TXLUKD1173`).
- `renderShifts(ca)`: Tách ca thi theo `/[,;]/` để xử lý trơn tru cả định dạng dấu `,` lẫn dấu `;` (như môn *Luật thương mại 2*: `13:00 - 14:30; 14:45 - 16:15`).
- `build()`, `mv()`, `draw()`: Tự động ẩn/khóa hợp lý nếu mới có 1 ngày thi hoặc hiển thị đầy đủ các tab khi có `19/12` & `20/12`; bắn `CustomEvent("portal:sparkle")` khi chuyển tab hoặc click/hover nút `Vào nhóm`.

### Component 5: Hiệu ứng Tết Đinh Mùi 2027 & Bling-Bling 60fps (`[NEW] tet-fx.js`)
- Dây đèn Bézier 5 màu `.fx-g`, hai lồng đèn `.fx-h` (`春` / `福`), chú dê Đinh Mùi `.fx-goat`, banner `.fx-bn`, đếm ngược tới `06/02/2027`, 18 ngôi sao lấp lánh `.fx-s`.
- Theme nền kem ấm `#fff6ea`, họa tiết `TILE` trên `.panel`, cành mai/đào `.fx-br` & footer `.fx-ft`.
- Canvas **60fps HiDPI** (`dpr = Math.min(devicePixelRatio || 1, 2)`): hoa mai vàng, hoa đào hồng, đồng tiền vàng xoay 3D, bụi sao vàng lấp lánh, và cụm tia sáng bung nhẹ theo `portal:sparkle`.

### Component 6: Hướng dẫn sử dụng (`[NEW] README.md`)
- Hướng dẫn mở chạy trực tiếp `index.html`, cách cập nhật `data.js` (thêm ngày `20/12`, sửa ca thi, tắt mở link qua `""`), và cách bật/tắt `?fx=off`.

---

## 6. Verification Plan

Sau khi bổ sung đủ dữ liệu ngày `20/12` (hoặc chốt dùng tạm dữ liệu `19/12` trước) và hoàn tất implement các file còn lại:

### Automated Checks
- Dùng `node` kiểm tra cú pháp `data.js` và chạy unit check cho `nz()`, `hit()`, tách ca `/[,;]/`:
  - Không dấu: `"phap luat dat dai"` → khớp `Pháp luật đất đai`.
  - Chữ `Đ` viết hoa: `"dat dai"`, `"dau tu"`, `"dang"` → khớp chuẩn.
  - Viết tắt hai chiều: `"shtt"` → `Luật sở hữu trí tuệ`, `"hngd"` → `Pháp luật hôn nhân và gia đình`, `"tpqt"` → `Tư pháp quốc tế`.
  - Mã học phần: `"TXLUKD09"` → `Luật thương mại 2` (render 2 badge ca thi).

### Browser & Visual Verification
- Chạy static server cục bộ (`BypassSandbox: true`) và mở kiểm thử trên Chrome:
  1. **Desktop Light & Dark Mode (`1440×900`)**: Xác nhận đầy đủ 17 thẻ ngày `19/12` (và các thẻ ngày `20/12` sau khi bổ sung), hiệu ứng Tết 60fps, `0` console error.
  2. **Kiểm tra 4 bản vá**: Tìm kiếm giữ tương phản chữ tab ngày, tìm `Đ` viết hoa, tìm từ viết tắt 2 chiều, và kiểm tra mobile `375×812` không tràn ngang / không bị `.fx-br` đè chữ.
  3. **Chế độ `?fx=off`**: Xác nhận giao diện xanh ngọc Law gốc hoạt động sạch sẽ.
