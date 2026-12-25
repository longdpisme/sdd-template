# sdd-template

Template để phát triển dự án cùng AI, lấy git làm nguồn sự thật. Tạo repo từ đây là làm được ngay: bạn nói ý tưởng và duyệt PR, AI lo phần còn lại. Không có code, nên dùng được với mọi ngôn ngữ và mọi AI đọc `AGENTS.md`.

```text
AGENTS.md              luật làm việc cho AI và người (CLAUDE.md chỉ import file này)
.specs/
  foundation/          dự án làm gì, công nghệ, lựa chọn chung
  <feat>/              mỗi tính năng một thư mục
    requirements.md    cần gì, xong khi nào
    design.md          cách làm, quyết định và lý do
    tasks.md           việc phải làm
  rules/               nguyên tắc chung, mỗi file một nhóm luật
  _template/           mẫu ba file để chép
.github/               mẫu PR và issue, các check, luật khóa main
```

## Bắt đầu dự án mới

1. **Tạo repo.** Bấm **Use this template** trên GitHub, hoặc:

   ```sh
   gh repo create ten-du-an --private --clone --template longdpisme/sdd-template
   ```

2. **Mở AI trong repo và nói ý tưởng:**

   > Đọc `AGENTS.md` và khởi động dự án. Ý tưởng: ...

   AI hỏi vài câu, cài đặt GitHub, rồi mở một PR gồm `foundation` và spec của tính năng đầu tiên.

3. **Đọc và merge PR đó.** Đây là lần duyệt hướng đi duy nhất trước khi có code.

4. **Nói "làm đi".** AI mở PR code đầu tiên, có test và CI. Merge là có bản chạy được.

## Hằng ngày

| Khi | Nói với AI | Số PR |
| --- | --- | --- |
| Lỗi hoặc việc nhỏ | Sửa ... | 1 |
| Tính năng mới | Tôi muốn ... Viết spec. | 1 PR spec cho cả ba file, rồi 1 PR code |
| Review chéo, ở phiên AI mới | Đọc spec và diff của PR #... Chỉ báo lỗi thật và chỗ lệch spec. | |

Khi chưa ưng:

| Chưa ưng | Làm gì |
| --- | --- |
| Requirements | Comment trên PR spec. AI sửa requirements, rồi sửa design và tasks cho khớp |
| Design | Comment trên PR spec. AI sửa design và tasks, giữ requirements |
| Tasks | Comment trên PR spec. AI chỉ sửa tasks |
| Design, khi đã có code | Comment trên PR code. AI sửa spec trước, code sau, vẫn trong PR đó |
| Cả hướng đi | Đóng PR spec. Chưa có code nào phải bỏ |

## Thêm nguyên tắc

Nói với AI: "Thêm nguyên tắc: ...". Luật được ghi vào `.specs/rules/`, và được kiểm tra theo một trong hai cách:

- **Tìm được bằng regex**, như "không dùng emoji": thêm dòng `<!-- forbid: REGEX -->` vào file luật. Check `sdd` báo đỏ đúng dòng vi phạm, miễn phí.
- **Cần hiểu ngữ cảnh**, như "logic là hàm thuần": check `ai-review` đọc diff và đánh giá.

Template có sẵn vài luật. Luật nào không hợp với dự án thì xóa.

## Máy kiểm tra gì

| Check | Kiểm tra | Chặn merge |
| --- | --- | --- |
| `sdd` | Mô tả PR, spec đủ file và đủ mục, link, luật dạng regex | Có |
| `check` | Lint và test. Có code mà chưa thêm chúng thì báo đỏ | Có |
| `ai-review` | PR có phạm `.specs/rules/` hoặc lệch spec không | Không, vì AI có thể sai; bạn quyết định |

GitHub chỉ khóa được `main` khi repo public hoặc có gói trả phí. Repo private miễn phí vẫn chạy đủ các check, chỉ là không chặn nút merge.

## Bật AI review

Chưa có secret thì `ai-review` tự bỏ qua và vẫn xanh. Để bật, thêm **một** trong hai secret ở Settings > Secrets and variables > Actions:

- `CLAUDE_CODE_OAUTH_TOKEN`: dùng gói Claude đang có. Chạy `claude setup-token` trên máy để lấy token. Mỗi lần review trừ vào hạn mức của gói.
- `ANTHROPIC_API_KEY`: key từ [Claude Console](https://platform.claude.com), trả tiền theo lượng dùng.

Workflow chạy lại sau mỗi lần push lên PR, trừ PR draft, nên PR lớn hoặc push nhiều lần thì tốn hơn. Repo private còn trừ vào số phút GitHub Actions. Muốn tắt thì xóa secret.
