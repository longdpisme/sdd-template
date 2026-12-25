# Hướng dẫn cho người và AI làm việc trong repo

Phạm vi dự án: `docs/brief.md`. Nếu file đó còn chỗ `<...>` thì dự án chưa bắt đầu: hỏi về ý tưởng, rồi mở PR điền brief và viết lại README cho dự án trước khi làm việc khác.

## Nguồn sự thật

- Hiện trạng: code và `docs/spec-*.md` (sửa thẳng khi yêu cầu đổi).
- Lý do: `docs/decision-NNNN-*.md` và `git log`.
- Bỏ qua decision có `status: superseded`. Không viết lại decision cũ, tạo file mới thay thế.
- Việc cần làm: mục Tasks trong spec, và issue cho việc chưa có spec.

## Tính năng mới

### 1. PR spec

Một PR draft, một file `docs/spec-<tên>.md` chép từ `docs/template-spec.md`, ba bước:

| Bước | Viết gì | Commit |
| --- | --- | --- |
| Requirements | Yêu cầu, Tiêu chí hoàn thành | `docs(<tên>): requirements` |
| Design | Design, kèm `docs/decision-NNNN-*.md` nếu có lựa chọn khó đảo ngược hoặc nhiều phương án đáng cân nhắc | `docs(<tên>): design` |
| Tasks | Danh sách PR code, theo thứ tự làm | `docs(<tên>): tasks` |

- Sau mỗi bước: push, rồi **dừng lại chờ duyệt**. Chưa được duyệt thì chưa viết bước sau.
- Thân commit có dòng `Why:`, và `Rejected:` nếu đã loại phương án nào.
- Góp ý cho bước trước: sửa bước đó trước, bằng commit mới, rồi sửa các bước sau cho khớp.
- Duyệt xong tasks: bỏ draft, cập nhật mô tả PR để chờ merge. Trong PR này không có code.

Quyết định lớn, ảnh hưởng nhiều tính năng: mở PR riêng cho decision, trước PR spec.

### 2. PR code

- Bắt đầu khi PR spec đã merge. Mỗi task một PR, và PR đó đánh dấu `[x]` cho task của nó trong spec.
- Mỗi tiêu chí hoàn thành ứng với ít nhất một test.
- Khi code cho thấy spec sai: sửa spec trong cùng PR, trước khi sửa code. Nếu đổi yêu cầu thì hỏi trước.

Đổi một tính năng đã có: đi lại các bước trên cùng file spec, thay Tasks cũ bằng tasks mới.

## Việc nhỏ và sửa lỗi

Bỏ qua spec, mở thẳng PR code với dòng `Why`. Sửa lỗi thì thêm test bắt được lỗi đó.

## Pull request

- Mọi thay đổi đi qua branch và PR. Không push `main`, không tự merge.
- Mỗi PR một mục đích. Refactor đi PR riêng, giữ nguyên hành vi và test.
- Tiêu đề: `feat(server): ...`, `fix(web): ...`, `docs: ...`
- Mô tả: theo mẫu `Why` / `Rejected` / `Spec` / `Decision` / `Closes`. Bỏ dòng không dùng. PR `feat` cần `Spec: docs/spec-<tên>.md`, hoặc `Spec: không cần, <lý do>`.
- Mặc định squash merge: tiêu đề và mô tả PR trở thành commit trên `main`, nên cập nhật theo bản cuối trước khi merge. PR spec có thể rebase merge để giữ từng bước.

## Lệnh

<Chưa có. PR code đầu tiên thêm lint, type check, test và build, ghi các lệnh vào đây, và thêm `.github/workflows/ci.yml` để chạy chúng trên mọi PR. Từ đó, chạy hết trước khi push.>

## Quy ước

- Docs viết tiếng Việt; code, tên biến và comment viết tiếng Anh.
- Trạng thái là union có `kind` và xử lý đủ nhánh; logic là hàm thuần, class chỉ để giữ tài nguyên; interface chỉ khi có hai cài đặt.
- Không ghi bí mật hoặc nội dung riêng tư của người dùng vào log hay repo.

## Khi chưa rõ

Hỏi, không tự đoán yêu cầu. Không sửa test chỉ để cho qua.
