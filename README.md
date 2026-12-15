# Cổng Tra Cứu Môn Thi & Nhóm Zalo – Ngành Luật (TP. Hồ Chí Minh)

Ứng dụng web tĩnh (**Read-only**, dữ liệu cứng trong `data.js`) giúp sinh viên **Ngành Luật – TP. Hồ Chí Minh** tra cứu nhanh ngày thi, ca thi và bấm vào đúng nhóm Zalo hỗ trợ thi, đi kèm giao diện lễ hội **Tết Đinh Mùi 2027** mượt 60fps HiDPI.

## 1. Cấu trúc dự án

- `index.html`: Cấu trúc trang tĩnh, mở chạy ngay không cần build tool hay backend.
- `data.js`: **File duy nhất cần chỉnh sửa** khi thêm/sửa môn thi, ngày thi, ca thi hoặc link nhóm Zalo.
- `styles.css`: Hệ thống giao diện sáng/tối tự động theo hệ điều hành (`prefers-color-scheme`) và responsive cho điện thoại.
- `app.js`: Nghiệp vụ chọn ngày thi, tìm kiếm tiếng Việt không dấu, hỗ trợ chữ `Đ` viết hoa, từ viết tắt hai chiều (`shtt`, `hngd`, `tpqt`, `tthcm`...) và mã học phần (`TXLUKD1173`...).
- `tet-fx.js`: Lớp phủ trang trí Tết Đinh Mùi 2027 (dây đèn, lồng đèn, linh vật chú dê, countdown, hoa mai/hoa đào/đồng tiền vàng/bụi sao 60fps HiDPI + hiệu ứng tia sáng tương tác).

## 2. Cách chạy

- **Chạy trực tiếp**: Mở thẳng file `index.html` bằng trình duyệt (Chrome, Edge, Safari, Firefox).
- **Chạy qua static server cục bộ** (tùy chọn):
  ```powershell
  npx serve .
  # hoặc
  python -m http.server 8080
  ```

## 3. Cách cập nhật dữ liệu (`data.js`)

Mở file `data.js` và chỉnh sửa mảng `window.SUBJECTS_MAIN`:

```javascript
{
  id: 18,
  code: "TXLUKD9999",
  day: "20/12",
  mon: "Luật lao động",
  ca: "07:00 - 08:30; 08:45 - 10:15", // Nhiều ca ngăn cách bằng dấu , hoặc ;
  link: "https://zalo.me/g/..."       // Để "" nếu muốn hiển thị nút xám "Đang cập nhật"
}
```

- **Thêm ngày thi mới**: Thêm vào `PORTAL_CONFIG.days` (hoặc chỉ cần thêm môn có trường `day` mới vào `SUBJECTS_MAIN`, thanh tab ngày sẽ tự động co giãn).
- **Môn dùng chung**: Nếu có các môn dùng chung với ngành khác (chỉ hiện khi gõ tìm kiếm), thêm vào `window.SUBJECTS_SHARED` với `sh: "kt,luat"`.

## 4. Tùy chỉnh chế độ hiển thị Tết

- Xem thử giao diện gốc màu xanh ngọc (tắt hiệu ứng Tết): thêm `?fx=off` vào cuối địa chỉ URL (ví dụ `http://localhost:8080/?fx=off`).
- Tắt cố định hiệu ứng Tết sau mùa lễ: đổi `alwaysShowTet: false` trong `window.PORTAL_CONFIG` tại `data.js` (hoặc gỡ thẻ `<script src="./tet-fx.js"></script>` trong `index.html`).
