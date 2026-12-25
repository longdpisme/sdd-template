# Code rules

- Tên biến, hàm, file viết tiếng Anh.
- Comment viết tiếng Việt, ngắn kiểu caveman: bỏ từ đệm, chỉ ghi lý do hoặc bẫy. Code tự nói được thì không comment.
  - Nên: `// proxy cắt sau 60s, ping mỗi 30s`
  - Không nên: `// Đoạn code này có nhiệm vụ gửi một tin nhắn ping để giữ kết nối`
- Trạng thái là union có `kind` và xử lý đủ nhánh, không dùng nhiều cờ rời.
- Logic là hàm thuần. Class chỉ để giữ tài nguyên như kết nối, timer.
- Interface chỉ khi có hai cài đặt.
- Không để lại code chết, code bị comment, hoặc dấu xung đột git.

<!-- forbid: ^(<{7}|>{7}) -->
