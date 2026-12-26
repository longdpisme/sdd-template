# sdd-template

[English](README.md)

Template để phát triển dự án cùng AI, lấy git làm nguồn sự thật. Bạn nói ý tưởng và duyệt PR; AI viết spec, code và test. Template không có code, nên dùng được với mọi ngôn ngữ và mọi AI đọc [AGENTS.md](AGENTS.md). File trong template viết tiếng Anh, còn dự án của bạn sẽ theo ngôn ngữ bạn dùng khi nói ý tưởng.

## Start a new project

1. **Tạo repo.** Bấm **Use this template** trên GitHub, hoặc chạy:

   ```sh
   gh repo create ten-du-an --private --clone --template longdpisme/sdd-template
   ```

2. **Mở AI trong repo và nói ý tưởng:**

   > Đọc `AGENTS.md` và khởi động dự án. Ý tưởng: ...

   AI hỏi vài câu, bật squash merge, rồi mở một PR draft cho `foundation` và tính năng đầu tiên.

   AI không có quyền đổi cài đặt repo thì bạn tự bật: vào Settings > General > Pull Requests, chỉ cho phép squash merging và chọn mặc định "Pull request title and description". Khi đó mô tả PR thành commit trên `main`.

3. **Chốt từng phase.** Chưa ưng thì comment. Ưng thì nói "ok requirements", rồi "ok design", rồi "ok tasks".

4. **Merge PR** khi code xong và test pass. `main` có bản chạy được đầu tiên.

## Build a feature

| Bước | Bạn làm | AI làm |
| --- | --- | --- |
| 1 | "Tôi muốn ...", rồi trả lời câu hỏi | Hỏi chỗ còn thiếu, rồi mở PR draft có requirements |
| 2 | Comment, hoặc "ok requirements" | Sửa lại, rồi thêm design vào cùng file |
| 3 | Comment, hoặc "ok design" | Sửa lại, rồi thêm tasks vào mô tả PR |
| 4 | Comment, hoặc "ok tasks" | Sửa lại, rồi viết code và test |
| 5 | Tắt draft rồi merge PR | |

Mỗi tính năng có một file `.specs/<feat>.md`, gồm requirements rồi design. Mô tả PR cho biết tính năng đang ở đâu: tóm tắt ngắn, rồi mỗi phase một dòng. Phase đã tick là phase bạn đã chốt.

Đổi ý lúc nào cũng được: AI sửa phần đó trước, rồi sửa các phần sau nó, rồi sửa code. Lỗi và việc nhỏ cũng một PR, không cần spec. Không ưng cả hướng đi thì đóng PR, `main` không đổi.

## Add a rule

Nói với AI: "Thêm nguyên tắc: ...". Luật nằm trong [.specs/rules/](.specs/rules/). AI review so mọi PR với các luật này. Luật nào không hợp với dự án thì xóa.

## Turn on AI review

Mỗi lần push, Claude so design với requirements, tasks với design, code với tasks, tiêu chí và luật, rồi ghi kết quả vào một comment. Nó không chặn merge, bạn là người quyết định. Chưa có secret thì check này tự bỏ qua. Để bật:

1. Chạy `claude setup-token` trên máy. Cần có gói Claude, và mỗi lần review tính vào hạn mức của gói.
2. Thêm kết quả vào Settings > Secrets and variables > Actions, với tên `AI_REVIEW_TOKEN`.

Ví dụ spec nằm trong [README tiếng Anh](README.md).
