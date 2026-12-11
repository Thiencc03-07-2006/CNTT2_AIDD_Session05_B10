# Lời giao độc lập cho ba công việc (Exercise 10)

Mỗi lời giao dưới đây được thiết kế theo **Phương án B (Ba hội thoại độc lập)**: Agent có thể thực hiện ngay mà không cần đọc lại toàn bộ `ex10/docs/chat-log.md`.

---

## Lời giao 1: TASK-01 – Thêm ô tìm kiếm theo nội dung ở màn "Lịch của tôi"

### 1. Bối cảnh
Dự án `starter-booking-app` hiện có màn "Lịch của tôi" (`src/MyBookings.jsx`) hiển thị danh sách lịch đặt phòng của `Nam` lấy từ `GET /api/bookings?owner=Nam`, kèm chức năng Đổi giờ và Hủy lịch. Người dùng muốn thêm khả năng tìm kiếm lịch theo nội dung cuộc họp (`title`). Trước đây có ghi chú Agent đã làm nhưng chưa kiểm chứng và trong mã nguồn hiện tại chưa có tính năng này.

### 2. Mục tiêu
Thêm ô tìm kiếm theo nội dung (`booking.title`) trên màn "Lịch của tôi", lọc danh sách ngay khi người dùng nhập, không phân biệt chữ hoa chữ thường, và hiển thị đúng thông báo khi không tìm thấy kết quả.

### 3. Yêu cầu đã chốt
- Thêm ô nhập từ khóa tìm kiếm theo nội dung (`title`) ở màn "Lịch của tôi".
- Lọc danh sách ngay khi gõ (live filter) trên dữ liệu đã tải của màn "Lịch của tôi".
- Tìm kiếm không phân biệt chữ hoa chữ thường (case-insensitive).

### 4. Yêu cầu của chị Linh còn hiệu lực
- **Bắt buộc**: Khi tìm không ra lịch nào khớp từ khóa, hiển thị đúng thông báo: `'Không tìm thấy lịch phù hợp'`.
- Phân biệt với trường hợp người dùng chưa có lịch đặt phòng nào (`bookings.length === 0`): vẫn giữ thông báo `'Bạn chưa có lịch đặt phòng nào.'` và nút `Đặt phòng`.

### 5. Phạm vi được phép sửa
- `src/MyBookings.jsx`
- `src/myBookingsUtils.js` (tạo mới để tách hàm thuần lọc/định dạng theo `AGENTS.md`)
- `src/styles.css` (thêm style tối thiểu cho ô tìm kiếm, tái sử dụng biến CSS có sẵn)
- `tests/myBookings.test.js` (tạo mới để unit test bằng `node --test`)

### 6. Những điều không được làm
- Không sửa `src/Rooms.jsx`, `src/BookingForm.jsx`, `src/RoomSchedule.jsx`, `src/main.jsx`.
- Không sửa `server/index.js`, `server/db.js`, hoặc thêm endpoint API mới.
- Không triển khai `TASK-02` (số lịch ở màn Phòng họp) hay `TASK-03` (đổi tiêu đề màn Đặt phòng).
- Không xóa hoặc làm hỏng chức năng Đổi giờ, Hủy lịch đang có trong `MyBookings.jsx`.
- Không cài thêm thư viện ngoài.

### 7. Các bước thực hiện
1. Kiểm tra `git status --short` và đọc `src/MyBookings.jsx`, `src/styles.css`, `AGENTS.md`.
2. Tạo `src/myBookingsUtils.js` chứa `formatDate` và hàm thuần `filterBookingsByTitle(bookings, query)` (trim khoảng trắng đầu/cuối, so sánh không phân biệt hoa/thường theo `title`).
3. Cập nhật `src/MyBookings.jsx`: thêm state `searchQuery`, render ô input tìm kiếm theo nội dung (chỉ hiển thị hoặc hoạt động mượt với danh sách lịch), lọc `bookings` bằng `filterBookingsByTitle`, và hiển thị `.empty-state` với `'Không tìm thấy lịch phù hợp'` khi `bookings.length > 0` nhưng `filteredBookings.length === 0`.
4. Thêm CSS gọn gàng trong `src/styles.css` theo token hiện có.
5. Viết unit test trong `tests/myBookings.test.js` kiểm tra đầy đủ các trường hợp lọc và định dạng ngày.

### 8. Tiêu chí nghiệm thu
- Ô tìm kiếm hiển thị rõ ràng trên màn "Lịch của tôi".
- Gõ từ khóa chữ thường/chữ hoa đều lọc đúng theo `booking.title`.
- Khi xóa trắng ô tìm kiếm, danh sách lịch đầy đủ xuất hiện lại.
- Khi có lịch nhưng từ khóa không khớp lịch nào, hiển thị đúng `'Không tìm thấy lịch phù hợp'`.
- Khi `bookings` rỗng từ server, vẫn hiển thị `'Bạn chưa có lịch đặt phòng nào.'`.
- Đổi giờ và Hủy lịch vẫn hoạt động bình thường trên danh sách đang lọc.

### 9. Kiểm thử bắt buộc
- Chạy `node --test` (tất cả test cũ và test mới đều PASS).
- Chạy `npm run build` (build thành công không lỗi).
- Kiểm tra `git diff --check` và xem lại toàn bộ `git diff`.

### 10. Yêu cầu Git và commit
- Chỉ stage các file thuộc `TASK-01` (không `git add .` bừa bãi nếu có file ngoài phạm vi).
- Tạo đúng 1 commit riêng với message: `feat(ex10): add case-insensitive title search to MyBookings`.

### 11. Cách báo cáo kết quả
Báo cáo ngắn gọn: danh sách file đã tạo/sửa, kết quả `node --test`, kết quả `npm run build`, và commit hash sau khi commit.

---

## Lời giao 2: TASK-02 – Hiện số lịch của mỗi phòng theo ngày chọn được ở màn "Phòng họp"

### 1. Bối cảnh
Trong `starter-booking-app`, màn "Phòng họp" (`src/Rooms.jsx`) hiện chỉ tải `GET /api/rooms` và hiển thị tên phòng, sức chứa, nút "Đặt phòng này". Người dùng cần xem được mỗi phòng có bao nhiêu lịch đặt trong một ngày cụ thể. Lưu ý trong hội thoại cũ từng có đề cập sửa `server/index.js` nhưng chưa được xác nhận; đồng thời `AGENTS.md` quy định tái sử dụng `/api/rooms` và `/api/bookings`, không thêm API trùng lặp và không sửa `server/db.js`.

### 2. Mục tiêu
Bổ sung bộ chọn ngày trên màn "Phòng họp" và hiển thị số lịch đặt phòng hợp lệ của từng phòng trong ngày đang chọn.

### 3. Yêu cầu đã chốt
- Màn "Phòng họp" có bộ chọn ngày (`<input type="date">`).
- Mỗi thẻ phòng hiển thị số lịch của phòng đó trong ngày được chọn.
- Tái sử dụng `/api/rooms` và `/api/bookings` (trừ khi có chỉ đạo mới từ người dùng yêu cầu sửa backend).

### 4. Yêu cầu của chị Linh còn hiệu lực
- **Bắt buộc**: Lịch đã hủy (`cancelled_at` khác null hoặc `cancelledAt` khác null) **không được đếm**.
- **Bắt buộc**: Ngày mặc định khi mở màn "Phòng họp" là **14/12/2026** (`2026-12-14`).

### 5. Phạm vi được phép sửa
- `src/Rooms.jsx`
- `src/roomsUtils.js` (tạo mới để tách hàm thuần đếm số lịch theo phòng và ngày)
- `src/styles.css` (style cho bộ chọn ngày và badge/dòng hiển thị số lịch)
- `tests/rooms.test.js` (tạo mới để unit test bằng `node --test`)
- *(Chỉ sửa `server/index.js` nếu người dùng xác nhận rõ ràng muốn tính ở backend; vẫn phải giữ tương thích backward-compatible và không sửa `server/db.js`.)*

### 6. Những điều không được làm
- Không sửa `src/MyBookings.jsx`, `src/BookingForm.jsx`, `src/RoomSchedule.jsx`, `src/main.jsx`.
- Không sửa `server/db.js`.
- Không triển khai `TASK-01` hay `TASK-03`.
- Không đếm các lịch đã hủy (`cancelled_at != null`).
- Không xóa nút "Đặt phòng này" hoặc làm thay đổi luồng chuyển sang màn Đặt phòng.

### 7. Các bước thực hiện
1. Đọc `src/Rooms.jsx`, `src/RoomSchedule.jsx`, `src/roomScheduleUtils.js`, `server/index.js`, và `AGENTS.md`.
2. Tạo `src/roomsUtils.js` với hằng số `DEFAULT_ROOMS_DATE = '2026-12-14'` và hàm thuần `countBookingsByRoomForDate(bookings, date)` loại trừ lịch đã hủy (`cancelled_at` / `cancelledAt`).
3. Cập nhật `src/Rooms.jsx`: tải song song `/api/rooms` và `/api/bookings`, thêm bộ chọn ngày mặc định `'2026-12-14'`, hiển thị số lịch của từng phòng trong ngày đang chọn, giữ nguyên trạng thái loading/error/empty.
4. Viết unit test trong `tests/rooms.test.js` kiểm tra: ngày mặc định, lọc đúng ngày, loại trừ lịch đã hủy, phòng không có lịch trả về `0`.

### 8. Tiêu chí nghiệm thu
- Mở màn "Phòng họp" thấy ngày mặc định là `2026-12-14` (14/12/2026).
- Số lịch của mỗi phòng khớp với dữ liệu active trong ngày đó (không tính lịch đã hủy).
- Đổi ngày trên bộ chọn ngày thì số lịch mỗi phòng cập nhật ngay.
- Nút "Đặt phòng này" vẫn hoạt động bình thường.

### 9. Kiểm thử bắt buộc
- Chạy `node --test` (toàn bộ suite cũ + mới PASS).
- Chạy `npm run build` PASS.
- Nếu có chạy server thử nghiệm: kiểm tra thực tế với một lịch đã hủy trong ngày `2026-12-14` để xác nhận không bị đếm.

### 10. Yêu cầu Git và commit
- Không phụ thuộc `TASK-01` hay `TASK-03`; nếu `TASK-01` đã commit trước đó, chỉ stage các file thuộc `TASK-02`.
- Tạo 1 commit riêng với message: `feat(ex10): show active booking count per room by date`.

### 11. Cách báo cáo kết quả
Báo cáo danh sách file thay đổi, kết quả `node --test`, `npm run build`, xác nhận đã kiểm tra lịch hủy không bị đếm, và commit hash.

---

## Lời giao 3: TASK-03 – Đổi tiêu đề màn "Đặt phòng" thành "Đặt phòng mới"

### 1. Bối cảnh
Trong `starter-booking-app/src/main.jsx`, đối tượng `TITLES` đang cấu hình `book: 'Đặt phòng họp'`. Người dùng yêu cầu đổi tiêu đề màn Đặt phòng thành `'Đặt phòng mới'`.

### 2. Mục tiêu
Cập nhật tiêu đề hiển thị (`<h1>`) của màn Đặt phòng thành `'Đặt phòng mới'`.

### 3. Yêu cầu đã chốt
- Đổi tiêu đề màn Đặt phòng (`TITLES.book` trong `src/main.jsx`) thành `'Đặt phòng mới'`.

### 4. Yêu cầu của chị Linh còn hiệu lực
- Không có yêu cầu riêng của chị Linh cho tác vụ này, nhưng tuyệt đối không làm ảnh hưởng đến các màn hình hoặc yêu cầu đã chốt ở `TASK-01` và `TASK-02`.

### 5. Phạm vi được phép sửa
- `src/main.jsx` (chỉ sửa giá trị `TITLES.book`).
- `tests/` (nếu bổ sung test kiểm tra `TITLES` sau khi tách/export nếu cần, hoặc kiểm tra trực tiếp).

### 6. Những điều không được làm
- Không sửa `src/MyBookings.jsx`, `src/Rooms.jsx`, `src/BookingForm.jsx`, `src/RoomSchedule.jsx`.
- Không sửa `server/index.js` hay `server/db.js`.
- Không đổi tên nút điều hướng nếu không được yêu cầu, hoặc không tự ý thay đổi cấu trúc navigation trong `main.jsx`.
- Không triển khai `TASK-01` hay `TASK-02`.

### 7. Các bước thực hiện
1. Đọc `src/main.jsx` và kiểm tra dòng định nghĩa `TITLES`.
2. Đổi `book: 'Đặt phòng họp'` thành `book: 'Đặt phòng mới'`.
3. Kiểm tra lại `src/BookingForm.jsx` để đảm bảo không có tiêu đề trùng hoặc xung đột.

### 8. Tiêu chí nghiệm thu
- Khi chọn tab "Đặt phòng" hoặc bấm "Đặt phòng này" từ màn Phòng họp, thẻ `<h1>` hiển thị đúng `'Đặt phòng mới'`.
- Tiêu đề các màn khác (`Phòng họp`, `Lịch của tôi`, `Lịch theo phòng`) không thay đổi.

### 9. Kiểm thử bắt buộc
- Chạy `node --test` PASS.
- Chạy `npm run build` PASS.
- Kiểm tra `git diff` xác nhận chỉ đổi đúng tiêu đề màn Đặt phòng.

### 10. Yêu cầu Git và commit
- Không gộp với `TASK-01` hay `TASK-02`.
- Tạo 1 commit riêng với message: `feat(ex10): update booking screen title to Dat phong moi`.

### 11. Cách báo cáo kết quả
Báo cáo file đã sửa, `git diff`, kết quả `node --test` và `npm run build`, cùng commit hash.
