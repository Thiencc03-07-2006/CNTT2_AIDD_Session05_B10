# Tài liệu bàn giao (Handoff) – Hai việc chưa triển khai trong Exercise 10

Tài liệu này bàn giao chính xác hai công việc chưa được triển khai (`TASK-02` và `TASK-03`) sau khi `TASK-01` đã hoàn thành và commit riêng tại `0a5f11b43d7e2bfcf7d4b8013e7901c10ae7efba`.

---

## TASK-02 – Hiện số lịch của mỗi phòng theo ngày chọn được ở màn "Phòng họp"

### 1. Mục tiêu
Bổ sung bộ chọn ngày ở màn "Phòng họp" (`src/Rooms.jsx`) và hiển thị số lịch đặt phòng hợp lệ của từng phòng trong ngày đang chọn.

### 2. Bối cảnh
Trong [`ex10/docs/chat-log.md`](../../ex10/docs/chat-log.md) (dòng 3–5), Nam yêu cầu màn Phòng họp hiển thị số lịch của mỗi phòng trong một ngày chọn được. Agent từng nói *"Đang sửa server/index.js để trả thêm số lịch"* nhưng chưa hoàn tất và chưa có xác nhận chốt sửa backend. Hiện tại `server/index.js` vẫn trả `SELECT * FROM rooms` và `src/Rooms.jsx` chưa có bộ chọn ngày hay số lịch. Lưu ý `AGENTS.md` quy định tái sử dụng `/api/rooms` và `/api/bookings`, không thêm API trùng lặp và không sửa `server/db.js`.

### 3. Yêu cầu đã chốt
- Màn "Phòng họp" có bộ chọn ngày (`<input type="date">`).
- Mỗi phòng họp hiển thị số lịch của phòng đó trong ngày đang chọn.
- Khi đổi ngày, số lịch của các phòng phải cập nhật tương ứng.

### 4. Yêu cầu của chị Linh
- **Bắt buộc**: *"Lịch đã hủy không được đếm."* (`cancelled_at` hoặc `cancelledAt` khác null phải bị loại trừ).
- **Bắt buộc**: *"Ngày mặc định là 14/12/2026."* (`2026-12-14`).

### 5. Phạm vi
- **File/module được phép xem hoặc sửa**:
  - `src/Rooms.jsx`
  - `src/roomsUtils.js` (tạo mới cho hàm thuần đếm số lịch theo phòng & ngày)
  - `src/styles.css`
  - `tests/rooms.test.js` (tạo mới)
  - `server/index.js` (chỉ sửa nếu người dùng xác nhận phương án backend; vẫn phải giữ tương thích backward-compatible)
- **File/module không được sửa**:
  - `src/MyBookings.jsx`, `src/myBookingsUtils.js`, `tests/myBookings.test.js` (`TASK-01`)
  - `src/BookingForm.jsx`, `src/RoomSchedule.jsx`, `src/main.jsx`
  - `server/db.js`
- **Các phần phải giữ nguyên**:
  - Nút "Đặt phòng này" và luồng chuyển sang màn Đặt phòng với `roomId`.
  - Trạng thái loading, error, empty của `Rooms.jsx`.

### 6. Phụ thuộc
- Không phụ thuộc vào kết quả của `TASK-01` hay `TASK-03`.
- Dùng dữ liệu từ `GET /api/rooms` và `GET /api/bookings`.

### 7. Lời giao tiếp theo
```text
Bạn thực hiện TASK-02 trên dự án starter-booking-app:
1. Mục tiêu: Ở màn "Phòng họp" (src/Rooms.jsx), thêm bộ chọn ngày và hiển thị số lịch đặt phòng của mỗi phòng trong ngày đang chọn.
2. Yêu cầu của chị Linh còn hiệu lực (không được bỏ qua):
   - Ngày mặc định khi mở màn Phòng họp là 14/12/2026 (2026-12-14).
   - Lịch đã hủy (cancelled_at hoặc cancelledAt khác null) KHÔNG được đếm.
3. Quy ước dự án (AGENTS.md): Tái sử dụng GET /api/rooms và GET /api/bookings; không sửa server/db.js; tách hàm thuần vào src/roomsUtils.js và viết unit test trong tests/rooms.test.js.
4. Phạm vi không được sửa: src/MyBookings.jsx, src/BookingForm.jsx, src/RoomSchedule.jsx, src/main.jsx, server/db.js. Không làm TASK-03.
5. Kiểm thử & Commit: Chạy `node --test` và `npm run build` đạt 0 lỗi, kiểm tra `git diff`, rồi tạo 1 commit riêng với message `feat(ex10): show active booking count per room by date`.
```

### 8. Tiêu chí nghiệm thu
- Mở màn "Phòng họp" thấy ngày mặc định là `2026-12-14`.
- Mỗi phòng hiển thị đúng số lịch active trong ngày đang chọn.
- Lịch có `cancelled_at` khác null không được đếm.
- Đổi ngày làm số lịch cập nhật đúng theo ngày mới.
- Nút "Đặt phòng này" hoạt động bình thường.

### 9. Kiểm thử
- `node --test` (bao gồm các test mới trong `tests/rooms.test.js` kiểm tra ngày mặc định, lọc theo ngày, loại trừ lịch đã hủy).
- `npm run build`.
- `git diff --check`.

### 10. Git
- Phải tạo commit riêng cho `TASK-02`.
- Gợi ý commit message: `feat(ex10): show active booking count per room by date`.
- Không gộp vào commit của `TASK-01` (`0a5f11b43d7e2bfcf7d4b8013e7901c10ae7efba`).

### 11. Trạng thái bàn giao
`NOT IMPLEMENTED – Chưa triển khai trong Exercise 10.`

---

## TASK-03 – Đổi tiêu đề màn "Đặt phòng" thành "Đặt phòng mới"

### 1. Mục tiêu
Đổi tiêu đề hiển thị (`<h1>`) của màn Đặt phòng từ `'Đặt phòng họp'` thành `'Đặt phòng mới'`.

### 2. Bối cảnh
Trong [`ex10/docs/chat-log.md`](../../ex10/docs/chat-log.md) (dòng 6), Nam yêu cầu đổi tiêu đề màn Đặt phòng thành `'Đặt phòng mới'`. Hiện tại trong `src/main.jsx` dòng 11, `TITLES.book` vẫn là `'Đặt phòng họp'`.

### 3. Yêu cầu đã chốt
- Đổi `TITLES.book` trong `src/main.jsx` thành `'Đặt phòng mới'`.

### 4. Yêu cầu của chị Linh
- Không có yêu cầu trực tiếp của chị Linh cho `TASK-03`, nhưng không được làm ảnh hưởng đến yêu cầu của chị Linh ở `TASK-01` và `TASK-02`.

### 5. Phạm vi
- **File/module được phép xem hoặc sửa**:
  - `src/main.jsx` (chỉ sửa `TITLES.book`).
- **File/module không được sửa**:
  - `src/MyBookings.jsx`, `src/Rooms.jsx`, `src/BookingForm.jsx`, `src/RoomSchedule.jsx`.
  - `server/index.js`, `server/db.js`.
- **Các phần phải giữ nguyên**:
  - Tiêu đề các màn khác trong `TITLES` (`rooms`, `my`, `schedule`).
  - Các nút điều hướng và logic chuyển màn hình.

### 6. Phụ thuộc
- Không phụ thuộc vào `TASK-01` hay `TASK-02`.

### 7. Lời giao tiếp theo
```text
Bạn thực hiện TASK-03 trên dự án starter-booking-app:
1. Mục tiêu: Đổi tiêu đề màn Đặt phòng (`TITLES.book` trong `src/main.jsx`) từ `'Đặt phòng họp'` thành `'Đặt phòng mới'`.
2. Phạm vi được sửa: Chỉ `src/main.jsx`.
3. Phạm vi không được sửa: `src/MyBookings.jsx`, `src/Rooms.jsx`, `src/BookingForm.jsx`, `src/RoomSchedule.jsx`, `server/*`. Không làm `TASK-02`.
4. Kiểm thử & Commit: Chạy `node --test` và `npm run build` đạt 0 lỗi, kiểm tra `git diff` xác nhận chỉ đổi đúng dòng `TITLES.book`, rồi tạo 1 commit riêng với message `feat(ex10): update booking screen title to Dat phong moi`.
```

### 8. Tiêu chí nghiệm thu
- Khi mở màn Đặt phòng, thẻ `<h1>` hiển thị `'Đặt phòng mới'`.
- Tiêu đề các màn còn lại giữ nguyên.
- `node --test` và `npm run build` đều PASS.

### 9. Kiểm thử
- `node --test`.
- `npm run build`.
- Kiểm tra `git diff` chỉ thay đổi đúng `TITLES.book` trong `src/main.jsx`.

### 10. Git
- Phải tạo commit riêng cho `TASK-03`.
- Gợi ý commit message: `feat(ex10): update booking screen title to Dat phong moi`.
- Không gộp vào commit của `TASK-01` hay `TASK-02`.

### 11. Trạng thái bàn giao
`NOT IMPLEMENTED – Chưa triển khai trong Exercise 10.`
