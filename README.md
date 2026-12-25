# sdd-template

Template để phát triển dự án cùng AI, lấy git làm nguồn sự thật. Tạo repo từ đây là làm được ngay: bạn nói ý tưởng và duyệt PR, AI lo phần còn lại. Không có code, nên dùng được với mọi ngôn ngữ và mọi AI đọc `AGENTS.md`.

## Bắt đầu dự án mới

1. **Tạo repo.** Bấm **Use this template** trên GitHub, hoặc:

   ```sh
   gh repo create ten-du-an --private --clone --template longdpisme/sdd-template
   ```

2. **Mở AI trong repo và nói ý tưởng:**

   > Đọc `AGENTS.md` và khởi động dự án. Ý tưởng: ...

   AI hỏi vài câu, cài đặt GitHub, rồi mở một PR gồm brief, công nghệ và spec của tính năng đầu tiên.

3. **Đọc và merge PR đó.** Đây là lần duyệt hướng đi duy nhất trước khi có code.

4. **Nói "làm đi".** AI mở PR code đầu tiên, có test và CI. Merge là có bản chạy được.

## Hằng ngày

| Khi | Nói với AI | Số PR |
| --- | --- | --- |
| Lỗi hoặc việc nhỏ | Sửa ... | 1 |
| Tính năng mới | Tôi muốn ... Viết spec. | 1 PR spec, rồi 1 PR code |
| Đổi hướng khi review | Đổi thành ... | Vẫn PR đó |
| Review chéo, ở phiên AI mới | Đọc spec và diff của PR #... Chỉ báo lỗi thật và chỗ lệch spec. | |

## Có gì trong này

| File | Để làm gì |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Luật làm việc cho AI và người. `CLAUDE.md` chỉ import file này |
| [`docs/brief.md`](docs/brief.md) | Dự án làm gì, không làm gì |
| [`docs/template-spec.md`](docs/template-spec.md), [`docs/template-decision.md`](docs/template-decision.md) | Mẫu spec, và mẫu ghi lý do của một lựa chọn |
| [`docs/decision-0001-spec-and-pr.md`](docs/decision-0001-spec-and-pr.md) | Vì sao làm theo cách này |
| `.github/` | Mẫu PR và issue, hai check `sdd` và `check`, luật khóa `main` |

- **`sdd`** kiểm tra mô tả PR, spec, decision và link giữa các file.
- **`check`** chạy lint và test. PR đầu tiên có code mà chưa thêm chúng thì check này báo đỏ.

GitHub chỉ khóa được `main` khi repo public hoặc có gói trả phí. Repo private miễn phí vẫn chạy đủ hai check, chỉ là không chặn nút merge.
