# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Thực hiện Exercise 10 từ `ex10/docs/chat-log.md` trên `starter-booking-app`: đọc toàn bộ hội thoại, tách 3 việc độc lập, bảo toàn yêu cầu của chị Linh, so sánh 2 cách tổ chức hội thoại, viết 3 lời giao độc lập, chỉ triển khai và commit đúng 1 việc (`TASK-01`), và bàn giao 2 việc còn lại trong `docs/handoff.md`. | Agent đã phân tích toàn bộ 10 dòng `chat-log.md`, tách thành 3 việc (`TASK-01`, `TASK-02`, `TASK-03`), so sánh Phương án A vs Phương án B và chọn Phương án B, viết 3 lời giao độc lập, triển khai `TASK-01` (ô tìm kiếm theo nội dung không phân biệt hoa/thường ở `MyBookings.jsx` + thông báo `'Không tìm thấy lịch phù hợp'` của chị Linh), chạy test/build, tạo 1 commit riêng `0a5f11b43d7e2bfcf7d4b8013e7901c10ae7efba`, và bàn giao `TASK-02`, `TASK-03` trong `docs/handoff.md`. | Đọc lại `docs/task-analysis.md`, `docs/task-organization.md`, `docs/task-prompts.md`, `docs/handoff.md`; chạy `node --test` (15/15 PASS), `npm run build` (PASS), và kiểm tra `git log -1 --stat` để xác nhận chỉ có 4 file của `TASK-01` trong commit. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Không phát hiện lệch phạm vi; Agent giữ nguyên `TASK-02` và `TASK-03` ở trạng thái chưa triển khai đúng yêu cầu bài tập. Tuy nhiên, trong môi trường CLI không có công cụ chụp ảnh màn hình IDE/trình duyệt tự động nên thư mục `evidence/` cần người dùng tự bổ sung ảnh chụp thực tế trước khi nộp.
- Phát hiện bằng cách nào: Kiểm tra `git status --short`, `git log -1 --stat`, `node --test`, `npm run build`, và danh sách file trong gói nộp `[TenLop]_AIDD_Session05_Ex10/`.
- Đã xử lý và kiểm lại ra sao: Đã liệt kê rõ danh sách ảnh evidence cần bổ sung trong báo cáo kết quả và trong `evidence/README.md` để người dùng chụp bổ sung trước khi nén/nộp bài.

## 3. Tóm tắt kiểm chứng kỹ thuật

- **Ba việc đã tách**:
  - `TASK-01`: Thêm ô tìm kiếm theo nội dung ở màn "Lịch của tôi" (đã chọn triển khai).
  - `TASK-02`: Hiện số lịch của mỗi phòng theo ngày chọn được ở màn "Phòng họp" (chưa triển khai – bàn giao trong `docs/handoff.md`).
  - `TASK-03`: Đổi tiêu đề màn "Đặt phòng" thành `'Đặt phòng mới'` (chưa triển khai – bàn giao trong `docs/handoff.md`).
- **Yêu cầu chị Linh được bảo toàn**:
  - `TASK-01`: Hiển thị `'Không tìm thấy lịch phù hợp'` khi tìm không ra lịch nào (đã triển khai trong `src/MyBookings.jsx`).
  - `TASK-02`: Không đếm lịch đã hủy và ngày mặc định `14/12/2026` (đã ghi rõ trong `docs/task-analysis.md`, `docs/task-prompts.md`, `docs/handoff.md`).
- **Phương án tổ chức hội thoại**: So sánh Phương án A (1 hội thoại, 3 giai đoạn có checkpoint) và Phương án B (3 hội thoại độc lập); chọn **Phương án B**.
- **Kết quả kiểm thử `TASK-01`**: `node --test` -> 15/15 PASS (4 suites); `npm run build` -> PASS.
- **Commit hash `TASK-01`**: `0a5f11b43d7e2bfcf7d4b8013e7901c10ae7efba` (`feat(ex10): add case-insensitive title search to MyBookings`).
