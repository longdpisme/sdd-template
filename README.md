# sdd-template

Template để phát triển dự án cùng AI bằng spec và PR: bạn nói ý tưởng, AI viết spec, bạn duyệt, AI viết code kèm test, CI kiểm tra, bạn merge.

Dùng được với mọi AI đọc `AGENTS.md`, và với người không dùng AI. Rút ra từ [strangr](https://github.com/longdpisme/strangr), nơi cách làm này đã chạy qua hơn 20 PR.

## Vòng lặp

```text
Ý tưởng ──▶ PR docs: spec ──▶ PR feat: code + test ──▶ main
 (issue)     bạn duyệt hướng    CI xanh, bạn duyệt       └─▶ ý tưởng tiếp theo
```

Sửa hướng ở spec rẻ hơn sửa ở code, nên spec được duyệt trước. Việc nhỏ đi thẳng tới PR code.

| Nơi | Trả lời câu hỏi |
| --- | --- |
| Issue | Cần làm gì? |
| `docs/brief.md` | Dự án làm gì, không làm gì? |
| `docs/spec-*.md` | Tính năng này chạy thế nào, xong khi nào? |
| `docs/decision-*.md` | Vì sao chọn hướng này, còn hiệu lực không? |
| PR, rồi commit trên `main` | Vì sao có thay đổi này? |
| `AGENTS.md` | Làm việc trong repo này theo luật nào? |

## Bắt đầu dự án mới

Cần Node 24 và [gh](https://cli.github.com).

1. Tạo repo từ template, bằng nút **Use this template** trên GitHub hoặc:

   ```sh
   gh repo create ten-du-an --private --clone --template longdpisme/sdd-template
   cd ten-du-an
   npm ci
   ```

2. Cài đặt GitHub, chạy một lần. Lệnh này chỉ cho squash merge, và khóa `main` để chỉ nhận PR có CI xanh. Repo private cần gói GitHub trả phí mới khóa được `main`; phần squash merge vẫn được áp dụng.

   ```sh
   npm run setup:github
   ```

3. Mở AI trong repo và gửi câu đầu tiên ở bảng dưới.

## Nói gì với AI

| Khi | Câu mẫu |
| --- | --- |
| Bắt đầu dự án | Đọc `AGENTS.md`. Ý tưởng của tôi: `<...>`. Hỏi tôi những gì chưa rõ, rồi mở PR điền `docs/brief.md` và viết lại README cho dự án này. |
| Có tính năng mới | Tôi muốn `<...>`. Viết spec và mở PR để tôi duyệt, chưa viết code. |
| Spec đã merge | Làm theo `docs/spec-<tên>.md`. Mỗi tiêu chí hoàn thành có một test. |
| Việc nhỏ hoặc lỗi | Sửa `<...>`, thêm test bắt được lỗi này, mở PR. |
| Đổi hướng khi review | Đổi thành `<...>`. Sửa docs trước, rồi sửa code. |
| Review chéo, ở phiên AI mới | Đọc spec và diff của PR `#<số>`. Chỉ báo lỗi thật và chỗ lệch spec, bỏ qua phong cách. |
| Kiểm tra docs còn đủ không, ở phiên AI mới | Chỉ đọc repo và cho biết: dự án đang ở đâu, vì sao chọn `<...>`? |

## Máy kiểm tra gì

Mỗi PR phải qua hai check:

- **`check`**: lint, docs, type check, test, build, rồi test trình duyệt trên bản build.
- **`pr-description`**: tiêu đề đúng dạng, có `Why`, và PR `feat` có spec.

Phần docs kiểm tra spec có tiêu chí hoàn thành, decision có trạng thái, và link không hỏng.

## App mẫu

`apps/server` (Fastify) và `apps/web` (React) là một tính năng nhỏ đi trọn vòng: [spec](docs/spec-greeting.md), code, test, test trình duyệt. Chạy `npm run dev` rồi mở http://localhost:5173.

Khi có tính năng thật đầu tiên, xóa app mẫu và spec của nó. Muốn dùng ngôn ngữ khác, xem [decision-0002](docs/decision-0002-stack.md).
