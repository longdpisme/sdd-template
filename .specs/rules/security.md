# Security rules

- Không ghi khóa, token, mật khẩu vào repo hoặc log.
- Không ghi nội dung riêng tư của người dùng vào log.
- Dữ liệu từ bên ngoài phải được kiểm tra trước khi dùng.
- Thêm thư viện mới thì ghi lý do ở `Why` của PR.

Lỡ commit khóa thì thu hồi khóa đó ngay; xóa khỏi file là chưa đủ, vì git còn giữ.

<!-- forbid: -----BEGIN [A-Z ]*PRIVATE KEY----- -->
<!-- forbid: \b(sk-ant-[\w-]{20,}|gh[pousr]_\w{36}|github_pat_\w{40,}|AKIA[0-9A-Z]{16})\b -->
