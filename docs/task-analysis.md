# Phân tích hội thoại và tách ba công việc (Exercise 10)

Nguồn phân tích: [`ex10/docs/chat-log.md`](../../ex10/docs/chat-log.md)  
Dự án mục tiêu: `starter-booking-app`

---

## 1. Phân tích `chat-log.md` (đọc toàn bộ từ dòng 1 đến dòng 10)

### 1.1. Người tham gia hội thoại
- **Nam**: Người giao việc / lập trình viên tương tác trực tiếp với Agent.
- **Chị Linh**: Bên đặt yêu cầu / kiểm soát nghiệp vụ (nhắn yêu cầu cho Nam ở dòng 4 và đưa yêu cầu trực tiếp ở dòng 8).
- **Agent**: Trợ lý AI thực hiện thay đổi trên mã nguồn.

### 1.2. Phân loại trạng thái từng nội dung trong hội thoại

| Phân loại | Nội dung cụ thể từ `chat-log.md` |
|---|---|
| **1. Yêu cầu còn hiệu lực** | - Thêm ô tìm theo nội dung ở màn Lịch của tôi; không phân biệt chữ hoa chữ thường; tìm không ra lịch nào thì hiện `'Không tìm thấy lịch phù hợp'`.<br>- Màn Phòng họp hiện số lịch của mỗi phòng trong một ngày chọn được; lịch đã hủy không được đếm; ngày mặc định là `14/12/2026`.<br>- Đổi tiêu đề màn Đặt phòng thành `'Đặt phòng mới'`. |
| **2. Quyết định đã chốt** | - Ô tìm kiếm ở màn Lịch của tôi không phân biệt chữ hoa/thường (Nam chốt ở dòng 7).<br>- Khi tìm không ra lịch nào ở màn Lịch của tôi thì hiển thị `'Không tìm thấy lịch phù hợp'` (Chị Linh chốt ở dòng 8).<br>- Ở màn Phòng họp, lịch đã hủy không được đếm và ngày mặc định là `14/12/2026` (Chị Linh chốt ở dòng 4).<br>- Tiêu đề màn Đặt phòng đổi thành `'Đặt phòng mới'` (Nam chốt ở dòng 6). |
| **3. Đề xuất chưa được chấp thuận** | - Dòng 2: Agent tự báo *"Đã thêm ô tìm, lọc ngay khi gõ"* — Nam chưa mở web kiểm tra và chưa xác nhận chốt cơ chế lọc ngay khi gõ (dù dòng 7 Nam bổ sung yêu cầu cho ô tìm).<br>- Dòng 5: Agent tự thông báo *"Đang sửa server/index.js để trả thêm số lịch"* — chưa có xác nhận của Nam hay chị Linh về việc sửa API backend thay vì tính từ `/api/bookings` ở frontend (lưu ý `AGENTS.md` khuyến cáo tái sử dụng `/api/rooms` và `/api/bookings`). |
| **4. Nội dung đã bị thay thế** | - Tiêu đề cũ của màn Đặt phòng (`'Đặt phòng họp'` trong `src/main.jsx`) bị thay thế bởi `'Đặt phòng mới'` (dòng 6).<br>- Không có yêu cầu nào của chị Linh bị thay thế. |
| **5. Việc chưa thực hiện** | Kiểm tra thực tế trên `starter-booking-app` hiện tại cho thấy:<br>- Ô tìm kiếm ở `src/MyBookings.jsx` chưa có trong mã nguồn.<br>- Bộ chọn ngày và số lịch mỗi phòng ở `src/Rooms.jsx` / `server/index.js` chưa có trong mã nguồn.<br>- Tiêu đề màn Đặt phòng trong `src/main.jsx` vẫn là `'Đặt phòng họp'`, chưa đổi thành `'Đặt phòng mới'`. |
| **6. Việc đã thực hiện nhưng chưa kiểm chứng** | - Trong `chat-log.md`, Agent tuyên bố đã thêm ô tìm ở dòng 2 nhưng có ghi chú rõ *"(Nam chưa mở web xem)"* và tiêu đề file ghi *"(còn dở, chưa commit)"*. Đối chiếu mã nguồn hiện tại của `starter-booking-app`, thay đổi này chưa tồn tại / chưa được lưu lại. |

---

## 2. Bảng tách chính xác ba công việc độc lập

### TASK-01 – Thêm ô tìm kiếm theo nội dung ở màn "Lịch của tôi"

| Thuộc tính | Nội dung |
|---|---|
| **Mã việc** | `TASK-01` |
| **Tên việc** | Thêm ô tìm kiếm theo nội dung ở màn "Lịch của tôi" |
| **Bối cảnh** | Trong hội thoại (dòng 1, 2, 7, 8), Nam yêu cầu thêm ô tìm theo nội dung ở màn Lịch của tôi. Agent từng tuyên bố đã thêm nhưng Nam chưa kiểm tra và hiện mã nguồn `src/MyBookings.jsx` chưa có tính năng này. |
| **Yêu cầu** | - Thêm ô nhập từ khóa tìm kiếm theo nội dung (`booking.title`) ở màn Lịch của tôi.<br>- Lọc danh sách lịch theo từ khóa ngay khi người dùng nhập.<br>- Không phân biệt chữ hoa chữ thường.<br>- Khi có lịch nhưng tìm không ra lịch khớp từ khóa thì hiện `'Không tìm thấy lịch phù hợp'`. |
| **Quyết định đã chốt** | - Tìm kiếm không phân biệt chữ hoa chữ thường (dòng 7).<br>- Không tìm thấy lịch khớp thì hiện đúng thông điệp `'Không tìm thấy lịch phù hợp'` (dòng 8). |
| **Yêu cầu của chị Linh liên quan** | Dòng 8: *"Tìm không ra lịch nào thì hiện 'Không tìm thấy lịch phù hợp'."* (còn hiệu lực). |
| **Phạm vi được phép sửa** | `src/MyBookings.jsx`, helper tách riêng (vd `src/myBookingsUtils.js`), `src/styles.css` (style ô tìm kiếm), `tests/` (unit test cho logic lọc). |
| **Phạm vi không được sửa** | `src/Rooms.jsx`, `src/BookingForm.jsx`, `src/RoomSchedule.jsx`, `src/main.jsx`, `server/index.js`, `server/db.js`. |
| **Phụ thuộc** | Không phụ thuộc vào `TASK-02` hay `TASK-03`. Dùng dữ liệu sẵn có từ `GET /api/bookings?owner=Nam`. |
| **Tiêu chí nghiệm thu** | 1. Màn "Lịch của tôi" có ô tìm kiếm theo nội dung.<br>2. Gõ từ khóa lọc danh sách lịch theo `title` không phân biệt hoa/thường.<br>3. Khi danh sách gốc có lịch nhưng không có kết quả khớp từ khóa, hiển thị `'Không tìm thấy lịch phù hợp'` (không nhầm với `'Bạn chưa có lịch đặt phòng nào.'` khi user chưa có lịch nào).<br>4. Các chức năng Đổi giờ / Hủy lịch vẫn hoạt động bình thường.<br>5. `node --test` và `npm run build` đều PASS. |
| **Kiểm thử** | Unit test với `node --test` cho hàm lọc (khớp thường, khớp hoa/thường, khoảng trắng, rỗng, không khớp) + `npm run build` + kiểm tra thực tế trên UI/DOM hoặc kịch bản tương tác. |
| **Trạng thái** | Chưa làm (tuyên bố ở dòng 2 chưa kiểm chứng và chưa có trong mã nguồn hiện tại). |

---

### TASK-02 – Hiện số lịch của mỗi phòng theo ngày chọn được ở màn "Phòng họp"

| Thuộc tính | Nội dung |
|---|---|
| **Mã việc** | `TASK-02` |
| **Tên việc** | Hiện số lịch của mỗi phòng theo ngày chọn được ở màn "Phòng họp" |
| **Bối cảnh** | Ở dòng 3–5, Nam yêu cầu màn Phòng họp hiển thị số lịch của mỗi phòng trong một ngày chọn được. Agent bắt đầu sửa `server/index.js` nhưng đang dở dang và chưa chốt cách làm. |
| **Yêu cầu** | - Màn Phòng họp có bộ chọn ngày (`input[type="date"]`).<br>- Ngày mặc định là `14/12/2026` (`2026-12-14`).<br>- Mỗi thẻ phòng hiển thị số lịch đặt phòng trong ngày được chọn.<br>- Không đếm các lịch đã hủy (`cancelled_at` khác null). |
| **Quyết định đã chốt** | - Lịch đã hủy không được đếm (dòng 4).<br>- Ngày mặc định là `14/12/2026` (dòng 4). |
| **Yêu cầu của chị Linh liên quan** | Dòng 4: *"Lịch đã hủy không được đếm. Ngày mặc định là 14/12/2026."* (còn hiệu lực). |
| **Phạm vi được phép sửa** | `src/Rooms.jsx`, helper tách riêng (vd `src/roomsUtils.js`), `src/styles.css`, `tests/` (và `server/index.js` chỉ nếu xác nhận phương án mở rộng `/api/rooms?date=...`, nhưng phải giữ tương thích với `AGENTS.md`: ưu tiên tái sử dụng `/api/rooms` và `/api/bookings`, không sửa `server/db.js`). |
| **Phạm vi không được sửa** | `src/MyBookings.jsx`, `src/BookingForm.jsx`, `src/RoomSchedule.jsx`, `src/main.jsx`, `server/db.js`. |
| **Phụ thuộc** | Không phụ thuộc `TASK-01` hay `TASK-03`. Cần dữ liệu phòng từ `/api/rooms` và lịch từ `/api/bookings`. |
| **Tiêu chí nghiệm thu** | 1. Màn "Phòng họp" có ô chọn ngày với giá trị mặc định `2026-12-14`.<br>2. Mỗi phòng hiển thị đúng số lịch active trong ngày đang chọn.<br>3. Lịch có `cancelled_at` khác null không được tính vào tổng.<br>4. Đổi ngày thì số lịch cập nhật tương ứng.<br>5. `node --test` và `npm run build` PASS. |
| **Kiểm thử** | Unit test cho hàm đếm số lịch theo phòng và ngày (loại trừ `cancelled_at` / `cancelledAt`), kiểm tra API/build. |
| **Trạng thái** | Đang làm dở trong hội thoại (dòng 5) / Chưa có trong mã nguồn hiện tại. |

---

### TASK-03 – Đổi tiêu đề màn "Đặt phòng" thành "Đặt phòng mới"

| Thuộc tính | Nội dung |
|---|---|
| **Mã việc** | `TASK-03` |
| **Tên việc** | Đổi tiêu đề màn "Đặt phòng" thành "Đặt phòng mới" |
| **Bối cảnh** | Ở dòng 6, Nam yêu cầu đổi tiêu đề màn Đặt phòng thành `'Đặt phòng mới'` xen ngang vào giữa lúc Agent đang xử lý màn Phòng họp. Hiện tại `src/main.jsx` vẫn đặt `TITLES.book = 'Đặt phòng họp'`. |
| **Yêu cầu** | - Đổi tiêu đề hiển thị (`<h1>`) của màn Đặt phòng thành `'Đặt phòng mới'`. |
| **Quyết định đã chốt** | - Tiêu đề màn Đặt phòng là `'Đặt phòng mới'` (dòng 6). |
| **Yêu cầu của chị Linh liên quan** | Không có yêu cầu trực tiếp của chị Linh cho `TASK-03` (nhưng không được làm ảnh hưởng các màn khác). |
| **Phạm vi được phép sửa** | `src/main.jsx` (cụ thể `TITLES.book`), và test tương ứng nếu cần. |
| **Phạm vi không được sửa** | `src/MyBookings.jsx`, `src/Rooms.jsx`, `src/BookingForm.jsx` (giữ nguyên form và nút submit trừ khi có yêu cầu mới), `src/RoomSchedule.jsx`, `server/*`. |
| **Phụ thuộc** | Không phụ thuộc `TASK-01` hay `TASK-02`. |
| **Tiêu chí nghiệm thu** | 1. Khi mở màn Đặt phòng (`screen === 'book'`), thẻ `<h1>` hiển thị đúng chuỗi `'Đặt phòng mới'`.<br>2. Các màn khác (`Phòng họp`, `Lịch của tôi`, `Lịch theo phòng`) giữ nguyên tiêu đề.<br>3. `npm run build` và `node --test` PASS. |
| **Kiểm thử** | Kiểm tra `TITLES.book === 'Đặt phòng mới'` và kiểm tra hiển thị khi chuyển tab trên ứng dụng + `npm run build`. |
| **Trạng thái** | Chưa làm. |

---

## 3. Đánh giá và chọn một việc để triển khai trong Exercise 10

| Tiêu chí đánh giá | TASK-01 (Tìm kiếm Lịch của tôi) | TASK-02 (Số lịch ở Phòng họp) | TASK-03 (Đổi tiêu đề Đặt phòng) |
|---|---|---|---|
| **Tính độc lập** | Rất cao (chỉ `MyBookings`) | Cao (nhưng dễ đụng `server/index.js`) | Rất cao (`main.jsx`) |
| **Độ rõ ràng yêu cầu** | Rất rõ (có cả yêu cầu Nam + chị Linh) | Trung bình-cao (chưa chốt sửa frontend hay `server/index.js`) | Rất rõ |
| **Khả năng hoàn thành trong bài tập** | Hoàn toàn phù hợp | Phù hợp nhưng có rủi ro tranh chấp API | Quá nhỏ (chỉ 1 dòng text) |
| **Khả năng kiểm thử** | Cao (viết unit test logic lọc + case chị Linh) | Cao | Thấp (chủ yếu kiểm tra chuỗi tĩnh) |
| **Phụ thuộc vào 2 việc còn lại** | Không | Không | Không |
| **Rủi ro ảnh hưởng code hiện có** | Thấp | Trung bình (nếu sửa `/api/rooms`) | Rất thấp |

**Quyết định chọn:** **`TASK-01 – Thêm ô tìm kiếm theo nội dung ở màn "Lịch của tôi"`**.  
**Lý do chọn:** `TASK-01` độc lập hoàn toàn, yêu cầu đã chốt rõ ràng (bao gồm yêu cầu quan trọng của chị Linh ở dòng 8), có logic thuần để viết unit test `node --test` thực chất, không đụng `server/index.js` hay `server/db.js`, và đủ chiều sâu để chứng minh quy trình triển khai + kiểm thử + commit đơn lẻ.  
**Hai việc không triển khai (chỉ bàn giao trong `docs/handoff.md`):** `TASK-02` và `TASK-03`.  
**Phạm vi file dự kiến thay đổi cho `TASK-01`:**
- `src/myBookingsUtils.js` (mới – tách hàm thuần `formatDate` và `filterBookingsByTitle`)
- `src/MyBookings.jsx` (cập nhật – thêm ô tìm kiếm và trạng thái `'Không tìm thấy lịch phù hợp'`)
- `src/styles.css` (cập nhật – style cho ô tìm kiếm theo token hiện có)
- `tests/myBookings.test.js` (mới – unit test cho `filterBookingsByTitle` và `formatDate`)
