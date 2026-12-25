# sdd-template

Template để phát triển dự án cùng AI, lấy git làm nguồn sự thật. Chỉ gồm file hướng dẫn cho AI, mẫu docs và cấu hình GitHub; không có code, nên dùng được với mọi ngôn ngữ và mọi AI đọc `AGENTS.md`.

## Vòng lặp

```text
Ý tưởng
   │
   ▼
PR spec (draft)
   commit 1  requirements ──▶ bạn duyệt
   commit 2  design + decision ──▶ bạn duyệt
   commit 3  tasks ──▶ bạn duyệt, merge một lần
   │
   ▼
PR code cho từng task ──▶ CI xanh, bạn merge
```

Sửa hướng ở spec rẻ hơn sửa ở code, nên từng bước được chốt trước khi viết bước sau. Việc nhỏ đi thẳng tới PR code.

## Có gì trong này

| File | Để làm gì |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Luật làm việc cho AI và người. `CLAUDE.md` chỉ import file này |
| [`docs/brief.md`](docs/brief.md) | Dự án làm gì, không làm gì |
| [`docs/template-spec.md`](docs/template-spec.md) | Mẫu spec: requirements, design, tasks |
| [`docs/template-decision.md`](docs/template-decision.md) | Mẫu ghi lý do của một lựa chọn |
| [`docs/decision-0001-spec-and-pr.md`](docs/decision-0001-spec-and-pr.md) | Vì sao làm theo cách này |
| `.github/` | Mẫu PR và issue, kiểm tra PR và docs, luật khóa `main` |

## Bắt đầu dự án mới

1. Tạo repo bằng nút **Use this template** trên GitHub, hoặc bằng [gh](https://cli.github.com):

   ```sh
   gh repo create ten-du-an --private --clone --template longdpisme/sdd-template
   cd ten-du-an
   ```

2. Cài đặt GitHub một lần, vì repo mới không thừa hưởng cài đặt của template:

   ```sh
   # Mô tả PR thành commit trên main; rebase để giữ từng bước của PR spec
   gh api -X PATCH 'repos/{owner}/{repo}' \
     -F allow_merge_commit=false -F allow_squash_merge=true -F allow_rebase_merge=true \
     -F delete_branch_on_merge=true \
     -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY

   # Khóa main: chỉ nhận PR đã qua kiểm tra
   gh api -X POST 'repos/{owner}/{repo}/rulesets' --input .github/ruleset-main.json
   ```

   Lệnh thứ hai cần repo public, hoặc gói GitHub trả phí nếu repo private.

3. Mở AI trong repo và gửi câu đầu tiên ở bảng dưới.

## Nói gì với AI

| Khi | Câu mẫu |
| --- | --- |
| Bắt đầu dự án | Đọc `AGENTS.md`. Ý tưởng của tôi: `<...>`. Hỏi tôi những gì chưa rõ, rồi mở PR điền brief và viết lại README. |
| Có tính năng mới | Tôi muốn `<...>`. Mở PR spec, viết requirements rồi chờ tôi duyệt. |
| Chốt một bước | Chốt requirements, viết design. / Chốt design, viết tasks. |
| Spec đã merge | Làm task tiếp theo trong `docs/spec-<tên>.md`. |
| Việc nhỏ hoặc lỗi | Sửa `<...>`, thêm test bắt được lỗi này, mở PR. |
| Đổi hướng khi review | Đổi thành `<...>`. Sửa spec trước, rồi sửa phần sau cho khớp. |
| Review chéo, ở phiên AI mới | Đọc spec và diff của PR `#<số>`. Chỉ báo lỗi thật và chỗ lệch spec, bỏ qua phong cách. |

## Máy kiểm tra gì

Check `sdd` chạy trên mọi PR không còn là draft:

- Tiêu đề đúng dạng, mô tả có `Why`, PR `feat` có spec.
- Spec đủ các mục, decision có ngày và trạng thái, link giữa các file không hỏng.

Lint và test do PR code đầu tiên của dự án thêm vào, theo ngôn ngữ dự án chọn. Khi đó thêm tên job mới vào ruleset của `main`.
