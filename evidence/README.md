# Thư mục Evidence – Exercise 10

Toàn bộ 5 ảnh evidence thật cho `TASK-01` (**Tìm kiếm lịch theo nội dung ở màn hình Lịch của tôi**) đã được chụp trực tiếp từ ứng dụng `starter-booking-app` đang chạy (`http://localhost:5190` kết nối API `http://localhost:5191`).

- **Công cụ đã dùng để chụp:** `playwright-core` (cài tạm ở thư mục scratch ngoài dự án, không thay đổi `package.json`/`package-lock.json`) điều khiển trình duyệt Google Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`) ở chế độ headless, viewport `1280x800`.
- **Kiểm tra Network & Console:** `/api/rooms` và `/api/bookings?owner=Nam` trả `200 OK`; không có `pageerror`; chỉ có 1 lỗi `404` mặc định do thiếu `favicon.ico`.

## Danh sách ảnh evidence đã chụp và xác minh

| Tên file | Dung lượng | Chức năng tương ứng | Nội dung ảnh chứng minh | Kết quả kiểm tra |
|---|---|---|---|---|
| `01-my-bookings.png` | 33,332 bytes | Hiển thị màn Lịch của tôi | Màn hình "Lịch của tôi" khi ô "Tìm theo nội dung" trống, hiển thị đầy đủ 3 lịch (`Họp nhóm tuần`, `Họp đồng bộ chiều`, `Review tuần`) | PASS (đã mở xác minh) |
| `02-search-input.png` | 20,721 bytes | Lọc theo nội dung | Nhập từ khóa `Review`, danh sách lọc chính xác còn 1 lịch `Review tuần` | PASS (đã mở xác minh) |
| `03-case-insensitive.png` | 26,886 bytes | Tìm kiếm không phân biệt hoa/thường | Nhập từ khóa chữ hoa `HỌP`, hệ thống vẫn khớp và hiển thị `Họp nhóm tuần` và `Họp đồng bộ chiều` | PASS (đã mở xác minh) |
| `04-no-results.png` | 17,650 bytes | Thông báo không có kết quả (yêu cầu chị Linh) | Nhập từ khóa `xyz-khong-co`, hiển thị chính xác thông báo `Không tìm thấy lịch phù hợp` | PASS (đã mở xác minh) |
| `05-clear-search.png` | 33,828 bytes | Xóa từ khóa khôi phục danh sách | Xóa trắng ô tìm kiếm, khôi phục đầy đủ cả 3 lịch đặt phòng ban đầu | PASS (đã mở xác minh) |
