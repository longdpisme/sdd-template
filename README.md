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
  rules/               nguyên tắc chung: code, test, bảo mật, markdown, emoji
  _template/           mẫu ba file để chép
.github/               mẫu PR và issue, các check, luật khóa main
```

## Start a new project

1. **Tạo repo.** Bấm **Use this template** trên GitHub, hoặc:

   ```sh
   gh repo create ten-du-an --private --clone --template longdpisme/sdd-template
   ```

2. **Mở AI trong repo và nói ý tưởng:**

   > Đọc `AGENTS.md` và khởi động dự án. Ý tưởng: ...

   AI hỏi vài câu, cài đặt GitHub, rồi mở PR spec gồm `foundation` và tính năng đầu tiên.

3. **Đọc spec.** Chưa ưng thì comment. Ưng thì nói "chốt spec, làm đi".

4. **Merge hai PR.** PR code vào PR spec, rồi PR spec vào `main`. `main` có bản chạy được đầu tiên.

## Build a feature

```text
main ◄──────────── PR spec (draft) ◄──────────── PR code
                   requirements, design, tasks    code, test
                   chưa ưng thì sửa ở đây         AI so code với spec
```

| Bước | Bạn làm | AI làm |
| --- | --- | --- |
| 1 | "Tôi muốn ... Viết spec." | Mở PR spec, dạng draft |
| 2 | Comment, hoặc "chốt spec, làm đi" | Sửa spec, rồi mở PR code nhắm vào nhánh spec |
| 3 | Thấy design sai thì comment trên PR spec | Sửa spec trước, rồi kéo sang PR code và sửa code |
| 4 | Merge PR code vào PR spec | Bỏ draft PR spec; AI review so lại toàn bộ với spec |
| 5 | Merge PR spec vào `main` | |

`main` nhận spec và code trong một commit, nên không bao giờ có spec chưa làm. Không ưng cả hướng đi thì đóng PR spec, `main` không đổi.

Lỗi và việc nhỏ chỉ cần một PR vào `main`, không cần spec.

## Add a rule

Nói với AI: "Thêm nguyên tắc: ...". Luật được ghi vào `.specs/rules/`, và được kiểm tra theo một trong hai cách:

- **Tìm được bằng regex**, như "không dùng emoji": thêm dòng `<!-- forbid: REGEX -->` vào file luật. Check `sdd` báo đỏ đúng dòng vi phạm, miễn phí.
- **Cần hiểu ngữ cảnh**, như "logic là hàm thuần": check `ai-review` đọc diff và đánh giá.

Luật nào không hợp với dự án thì xóa.

## Checks

| Check | Kiểm tra | Chặn merge vào `main` |
| --- | --- | --- |
| `sdd` | Mô tả PR, spec đủ mục và hết ô trống, link, định dạng markdown, luật dạng regex | Có |
| `check` | Lint và test. Có code mà chưa thêm chúng thì báo đỏ | Có |
| `ai-review` | Code có khớp spec và `.specs/rules/` không | Không, vì AI có thể sai; bạn quyết định |

GitHub chỉ khóa được `main` khi repo public hoặc có gói trả phí. Repo private miễn phí vẫn chạy đủ các check, chỉ là không chặn nút merge.

## Turn on AI review

Chưa có secret thì `ai-review` tự bỏ qua và vẫn xanh. Để bật, thêm **một** trong hai secret ở Settings > Secrets and variables > Actions:

- `CLAUDE_CODE_OAUTH_TOKEN`: dùng gói Claude đang có. Chạy `claude setup-token` trên máy để lấy token. Mỗi lần review trừ vào hạn mức của gói.
- `ANTHROPIC_API_KEY`: key từ [Claude Console](https://platform.claude.com), trả tiền theo lượng dùng.

Workflow chạy sau mỗi lần push lên PR code, và khi PR spec bỏ draft. PR lớn hoặc push nhiều lần thì tốn hơn. Repo private còn trừ vào số phút GitHub Actions. Muốn tắt thì xóa secret.
