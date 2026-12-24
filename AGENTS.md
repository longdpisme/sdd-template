# Hướng dẫn cho người và AI làm việc trong repo

Phạm vi dự án: `docs/brief.md`. Nếu file đó còn chỗ `<...>` thì dự án chưa bắt đầu: hỏi về ý tưởng, rồi mở PR điền brief và viết lại README cho dự án trước khi làm việc khác.

## Nguồn sự thật

- Hiện trạng: code và `docs/spec-*.md` (sửa thẳng khi yêu cầu đổi).
- Lý do: `docs/decision-NNNN-*.md` và `git log`.
- Bỏ qua decision có `status: superseded`. Không viết lại decision cũ, tạo file mới thay thế.
- Việc cần làm nằm ở issue và checklist trong PR, không nằm trong `docs/`.

## Quy trình

1. Đọc issue, spec và decision liên quan trước khi làm.
2. Tính năng mới: viết spec từ `docs/template-spec.md`, mở PR chờ duyệt, rồi mới code.
3. Việc nhỏ: bỏ qua spec, chỉ cần `Why` trong PR.
4. Lựa chọn khó đảo ngược, hoặc có nhiều phương án đáng cân nhắc: viết decision từ `docs/template-decision.md` trong cùng PR.
5. Mỗi tiêu chí hoàn thành trong spec ứng với ít nhất một test.
6. Mọi thay đổi đi qua branch và PR. Không push `main`, không tự merge.
7. Chạy `npm run check` và `npm run test:e2e` trước khi push.
8. Review làm đổi hướng: sửa docs trước, code sau.
9. Trước khi merge: cập nhật mô tả PR theo bản cuối.

Mỗi PR một mục đích. Refactor đi PR riêng, giữ nguyên hành vi và test.

## Mô tả PR

PR được squash merge, nên tiêu đề và mô tả trở thành commit trên `main`. CI kiểm tra cả hai.

- Tiêu đề: `feat(server): ...`, `fix(web): ...`, `docs: ...`
- Mô tả: theo mẫu `Why` / `Rejected` / `Spec` / `Decision` / `Closes`. Bỏ dòng không dùng.
- PR `feat` cần `Spec: docs/spec-<tên>.md`, hoặc `Spec: không cần, <lý do>`.

## Lệnh

Chạy ở thư mục gốc, cần Node 24 (`.nvmrc`):

```sh
npm ci              # cài đặt
npm run dev         # chạy server và web, mở http://localhost:5173
npm run check       # lint, docs, type check, test, build
npm run test:e2e    # test trình duyệt trên bản build; lần đầu cần: npx playwright install chromium
npm run format      # tự sửa lỗi lint và format
npm start           # chạy bản build, mở http://localhost:3000
```

## Quy ước

- Docs viết tiếng Việt; code, tên biến và comment viết tiếng Anh.
- Mọi chuỗi hiển thị trên web nằm trong `apps/web/src/vi.ts`.
- Trạng thái là union có `kind` và `switch` đủ nhánh; logic là hàm thuần, class chỉ để giữ tài nguyên; interface chỉ khi có hai cài đặt.
- Không ghi bí mật hoặc nội dung riêng tư của người dùng vào log hay repo.

## Khi chưa rõ

Hỏi, không tự đoán yêu cầu. Không sửa test chỉ để cho qua.
