# So sánh các cách tổ chức hội thoại (Exercise 10)

## 1. Bối cảnh vấn đề từ `chat-log.md`

Trong `ex10/docs/chat-log.md`, Nam gộp ba công việc khác nhau (`TASK-01`, `TASK-02`, `TASK-03`) vào cùng một hội thoại liên tục, xen kẽ yêu cầu bổ sung của chị Linh ở các thời điểm khác nhau (dòng 4, dòng 8) và kết thúc bằng câu *"Làm tiếp đi."* (dòng 9). Hệ quả là:
- Agent mất dấu ngữ cảnh, không biết "làm tiếp" là làm việc nào trong ba việc.
- Một việc bị báo "đã xong" nhưng chưa kiểm chứng (dòng 2), một việc đang sửa dở `server/index.js` (dòng 5), một việc chen ngang (dòng 6).
- Không thể kiểm thử và commit sạch từng phần.

---

## 2. Hai phương án tổ chức hội thoại

### Phương án A – Một hội thoại chung, chia thành ba giai đoạn có checkpoint
- Giữ một hội thoại duy nhất từ đầu đến cuối.
- Chia rõ ba giai đoạn tương ứng `TASK-01`, `TASK-02`, `TASK-03`; mỗi giai đoạn có phạm vi file, tiêu chí nghiệm thu và checkpoint xác nhận riêng.
- Chỉ chuyển sang việc tiếp theo sau khi đã kiểm thử đạt, commit xong việc trước và tóm tắt lại ngữ cảnh đã chốt.

### Phương án B – Ba hội thoại độc lập
- Mỗi việc (`TASK-01`, `TASK-02`, `TASK-03`) được thực hiện trong một hội thoại riêng biệt.
- Mỗi hội thoại nhận một lời giao đầy đủ gồm bối cảnh, quyết định đã chốt, yêu cầu của chị Linh liên quan, phạm vi được sửa/không được sửa, tiêu chí nghiệm thu và yêu cầu commit riêng.
- Dùng một tài liệu trạng thái chung (như `docs/task-analysis.md` / `docs/handoff.md`) để theo dõi tiến độ và phụ thuộc giữa ba việc.

---

## 3. Bảng so sánh bắt buộc

| Tiêu chí | Phương án A (Một hội thoại, 3 giai đoạn có checkpoint) | Phương án B (Ba hội thoại độc lập) | Nhận xét |
|---|---|---|---|
| **Dễ kiểm** | Trung bình: lịch sử dài khiến người kiểm phải cuộn tìm checkpoint của từng việc, dễ lẫn log test cũ và mới. | **Cao**: mỗi hội thoại chỉ chứa đúng 1 việc, 1 bộ log kiểm thử và 1 commit tương ứng. | Phương án B dễ đối chiếu nghiệm thu từng việc hơn hẳn. |
| **Dễ bỏ một việc** | Khó hơn: nếu bỏ hoặc hoãn giữa chừng một việc, ngữ cảnh dang dở của việc đó vẫn nằm trong lịch sử hội thoại và dễ ảnh hưởng các lượt sau. | **Rất dễ**: chỉ cần đóng/không chạy hội thoại của việc cần bỏ, hai hội thoại còn lại không bị nhiễu. | Phương án B cô lập rủi ro khi thay đổi ưu tiên. |
| **Số lần phải giải thích lại** | Thấp hơn ở đầu mỗi bước vì dùng chung lịch sử, nhưng vẫn phải nhắc lại ranh giới phạm vi và yêu cầu chị Linh khi ngữ cảnh dài ra. | Cao hơn một chút (phải dán lời giao + ngữ cảnh vào 3 hội thoại), nhưng chỉ làm **1 lần đầu mỗi hội thoại** nhờ template lời giao chuẩn. | Chi phí copy lời giao ở Phương án B rất nhỏ so với lợi ích kiểm soát phạm vi. |
| **Nguy cơ lẫn việc** | **Cao**: chỉ cần một câu nhắc ngắn như *"làm tiếp đi"* hoặc file đang mở ở lượt trước, Agent dễ sửa nhầm sang file của việc khác. | **Rất thấp**: mỗi hội thoại chỉ biết đúng phạm vi file được phép sửa của việc đó. | Phương án B triệt tiêu nguy cơ lẫn việc như sự cố trong `chat-log.md`. |

---

## 4. Phân tích chi tiết các khía cạnh

1. **Khả năng kiểm tra và nghiệm thu từng việc**:  
   Với Phương án B, đầu ra của mỗi hội thoại gắn 1-1 với một danh sách file thay đổi, một lượt chạy `node --test` / `npm run build` và một commit. Với Phương án A, khi hội thoại dài, Agent dễ bỏ sót tiêu chí nghiệm thu của việc trước hoặc chạy test gộp.
2. **Khi cần bỏ hoặc hoãn một việc**:  
   Nếu hoãn `TASK-02` (đang tranh chấp giữa sửa `server/index.js` và xử lý ở frontend), Phương án B chỉ cần không mở hội thoại `TASK-02` (hoặc lưu vào `docs/handoff.md`). Ở Phương án A, các đoạn Agent nói *"Đang sửa server/index.js"* vẫn còn trong context và dễ làm Agent hiểu nhầm ở các bước sau.
3. **Ngữ cảnh cần cung cấp lại khi chuyển hội thoại**:  
   Ở Phương án B, mỗi hội thoại cần: trạng thái repo hiện tại (commit trước đó), yêu cầu đã chốt, yêu cầu của chị Linh liên quan, quy ước trong `AGENTS.md`, và phạm vi file được/không được sửa. Tất cả đã được đóng gói sẵn trong `docs/task-prompts.md`.
4. **Nguy cơ Agent hiểu nhầm "làm tiếp"**:  
   Dòng 9–10 của `chat-log.md` là minh họa trực tiếp cho điểm yếu của Phương án A. Khi tách thành 3 hội thoại độc lập, không còn khái niệm "làm tiếp phần nào" vì mỗi hội thoại chỉ có một mục tiêu duy nhất.
5. **Khả năng quản lý commit riêng**:  
   Phương án B ép buộc quy trình 1 hội thoại = 1 phạm vi = 1 commit (`feat(ex10): ...`), tránh tuyệt đối việc gộp 3 tính năng vào cùng 1 commit.
6. **Khả năng bảo toàn yêu cầu của chị Linh**:  
   Trong một hội thoại dài (Phương án A), yêu cầu ở dòng 4 hoặc dòng 8 dễ bị trôi khỏi sự chú ý khi có yêu cầu mới chen vào (như dòng 6). Trong Phương án B, yêu cầu của chị Linh được đưa lên thành mục bắt buộc ngay trong lời giao của từng việc tương ứng (`TASK-01` nhận dòng 8; `TASK-02` nhận dòng 4).

---

## 5. Quyết định chọn phương án

**Phương án được chọn:** **Phương án B – Ba hội thoại độc lập** (kết hợp tài liệu điều phối chung `docs/task-analysis.md`, `docs/task-prompts.md`, `docs/handoff.md`).

- **Vì sao phù hợp với hội thoại này:** Cả ba công việc trong `chat-log.md` đều độc lập về màn hình (`MyBookings.jsx`, `Rooms.jsx`, `main.jsx`) và không phụ thuộc kết quả của nhau. Sự cố trong `chat-log.md` xảy ra chính vì nhồi cả ba việc vào một hội thoại.
- **Vì sao tốt hơn Phương án A:** Giảm thiểu nguy cơ lẫn việc, dễ kiểm chứng độc lập, dễ hoãn/bàn giao hai việc còn lại (đúng yêu cầu của Exercise 10 là chỉ làm 1 việc và bàn giao 2 việc), và bảo toàn 100% yêu cầu của chị Linh.
- **Cách duy trì các quyết định đã chốt:** Mỗi lời giao trong `docs/task-prompts.md` có mục riêng *"Yêu cầu đã chốt"* và *"Yêu cầu của chị Linh còn hiệu lực"*.
- **Cách ngăn Agent thực hiện nhầm việc:** Mỗi lời giao ghi tường minh *"Phạm vi được phép sửa"* và *"Những điều không được làm"* (cấm chạm vào file của 2 việc còn lại).
- **Cách kiểm tra và commit độc lập:** Kết thúc mỗi hội thoại phải chạy `node --test`, `npm run build`, `git diff`, và tạo đúng 1 commit cho việc đó trước khi mở hội thoại cho việc khác.
