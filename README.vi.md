# sdd-template

[English](README.md)

Template để phát triển dự án cùng AI, lấy git làm nguồn sự thật. Bạn nói ý tưởng và duyệt PR; AI viết spec, code và test. Template không có code, nên dùng được với mọi ngôn ngữ và mọi AI đọc `AGENTS.md`. File trong template viết tiếng Anh, còn dự án của bạn sẽ theo ngôn ngữ bạn dùng khi nói ý tưởng.

## Start a new project

1. **Tạo repo.** Bấm **Use this template** trên GitHub, hoặc chạy:

   ```sh
   gh repo create ten-du-an --private --clone --template longdpisme/sdd-template
   ```

2. **Mở AI trong repo và nói ý tưởng:**

   > Đọc `AGENTS.md` và khởi động dự án. Ý tưởng: ...

   AI hỏi vài câu, cài đặt GitHub, rồi mở một PR draft cho `foundation` và tính năng đầu tiên.

3. **Chốt từng phase.** Chưa ưng thì comment. Ưng thì nói "ok requirements", rồi "ok design", rồi "ok tasks".

4. **Merge PR** khi code xong và các check xanh. `main` có bản chạy được đầu tiên.

## Build a feature

| Bước | Bạn làm | AI làm |
| --- | --- | --- |
| 1 | "Tôi muốn ...", rồi trả lời câu hỏi | Hỏi chỗ còn thiếu, rồi mở PR draft có `requirements.md` |
| 2 | Comment, hoặc "ok requirements" | Sửa lại, rồi thêm `design.md` |
| 3 | Comment, hoặc "ok design" | Sửa lại, rồi thêm `tasks.md` |
| 4 | Comment, hoặc "ok tasks" | Sửa lại, rồi viết code và test |
| 5 | Tắt draft rồi merge PR | |

Đổi ý lúc nào cũng được: AI sửa file đó trước, rồi sửa các file sau nó, rồi sửa code. Lỗi và việc nhỏ cũng một PR, không cần spec. Không ưng cả hướng đi thì đóng PR, `main` không đổi.

## Add a rule

Nói với AI: "Thêm nguyên tắc: ...". Luật nằm trong `.specs/rules/`. Luật tìm được bằng regex thì check `SDD` tự bắt; luật cần hiểu ngữ cảnh thì `AI review` xét. Luật nào không hợp với dự án thì xóa.

## Turn on AI review

Thêm **một** trong hai secret ở Settings > Secrets and variables > Actions. Chưa có secret thì check này tự bỏ qua.

- `CLAUDE_CODE_OAUTH_TOKEN`: dùng gói Claude đang có. Chạy `claude setup-token` trên máy để lấy token.
- `ANTHROPIC_API_KEY`: key từ [Claude Console](https://platform.claude.com), trả tiền theo lượng dùng.

Ví dụ spec, danh sách check và lý do của cách làm này nằm trong [README tiếng Anh](README.md).
