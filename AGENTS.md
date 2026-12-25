# Hướng dẫn cho người và AI làm việc trong repo

Phạm vi dự án: `docs/brief.md`. Nếu file đó còn chỗ `<...>` thì dự án chưa bắt đầu: làm mục Khởi động trước.

## Khởi động dự án mới

Người dùng chỉ cần nói ý tưởng. AI làm phần còn lại:

1. Hỏi tối đa 5 câu, trong một lần, về điều thật sự ảnh hưởng tới hướng đi. Phần khác tự chọn phương án đơn giản, và ghi giả định vào mục Chưa chốt của brief.
2. Mở **một PR khởi động**, chưa có code:
   - `docs/brief.md` đã điền.
   - `docs/decision-0002-<tên>.md`: công nghệ và nơi chạy, kèm lý do.
   - `docs/spec-<tên>.md`: tính năng đầu tiên, nhỏ nhất mà dùng được.
   - `README.md` viết lại cho dự án này.
3. Áp dụng cài đặt GitHub bằng hai lệnh dưới. Lệnh nào bị từ chối thì bỏ qua và báo một dòng; quy trình vẫn chạy được, chỉ là GitHub không ép.

   ```sh
   gh api -X PATCH 'repos/{owner}/{repo}' \
     -F allow_merge_commit=false -F allow_rebase_merge=false -F allow_squash_merge=true \
     -F delete_branch_on_merge=true \
     -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY
   gh api -X POST 'repos/{owner}/{repo}/rulesets' --input .github/ruleset-main.json
   ```

4. PR khởi động merge xong thì mở PR code đầu tiên. PR này dựng khung app, thay bước tạm trong `.github/workflows/ci.yml` bằng lint, type check, test và build (giữ tên job `check`), và điền mục Lệnh bên dưới.

## Nguồn sự thật

- Hiện trạng: code và `docs/spec-*.md` (sửa thẳng khi yêu cầu đổi).
- Lý do: `docs/decision-NNNN-*.md` và `git log`.
- Bỏ qua decision có `status: superseded`. Không viết lại decision cũ, tạo file mới thay thế.
- Việc chưa làm: issue, không nằm trong `docs/`. Ngoại lệ là mục Tasks của spec đang làm dở.

## Quy trình

**Lỗi, refactor, việc nhỏ:** mở thẳng PR code với dòng `Why`. Sửa lỗi thì thêm test bắt được lỗi đó.

**Tính năng mới, hoặc thay đổi lớn:**

1. Đọc brief, spec và decision liên quan.
2. Mở PR spec từ `docs/template-spec.md`, hoặc sửa spec đang có. Lựa chọn khó đảo ngược thì viết decision từ `docs/template-decision.md` trong cùng PR. Dừng lại chờ duyệt; merge PR này là duyệt.
3. Mở một PR code làm theo spec. Mỗi tiêu chí hoàn thành ứng với ít nhất một test. Chỉ tách nhiều PR khi việc lớn, theo mục Tasks trong spec.
4. Code cho thấy spec sai, hoặc review làm đổi hướng: sửa docs trước, code sau, trong cùng PR. Nếu đổi yêu cầu thì hỏi trước.

## Pull request

- Mọi thay đổi đi qua branch và PR. Không push `main`, không tự merge.
- Mỗi PR một mục đích.
- Tiêu đề: `feat(server): ...`, `fix(web): ...`, `docs: ...`
- Mô tả: theo mẫu `Why` / `Rejected` / `Spec` / `Decision` / `Closes`. Bỏ dòng không dùng. PR `feat` cần `Spec: docs/spec-<tên>.md`, hoặc `Spec: không cần, <lý do>`.
- PR được squash merge, nên tiêu đề và mô tả trở thành commit trên `main`. Cập nhật theo bản cuối trước khi merge.

## Lệnh

<PR code đầu tiên điền: cài đặt, chạy, lint, type check, test, build. Từ đó, chạy hết phần kiểm tra trước khi push.>

## Quy ước

- Docs viết tiếng Việt; code, tên biến và comment viết tiếng Anh.
- Trạng thái là union có `kind` và xử lý đủ nhánh; logic là hàm thuần, class chỉ để giữ tài nguyên; interface chỉ khi có hai cài đặt.
- Không ghi bí mật hoặc nội dung riêng tư của người dùng vào log hay repo.

## Khi chưa rõ

Hỏi, không tự đoán yêu cầu. Không sửa test chỉ để cho qua.
