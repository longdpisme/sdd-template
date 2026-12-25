# Working in this repo

Luật chung cho người và AI. Spec nằm trong thư mục ẩn `.specs/`. Nhiều công cụ tìm kiếm bỏ qua thư mục ẩn, nên hãy mở thẳng theo đường dẫn, hoặc liệt kê bằng `ls .specs/`.

- `.specs/foundation/`: dự án làm gì, công nghệ và các lựa chọn chung. **Đọc trước mọi việc.**
- `.specs/rules/`: nguyên tắc chung cho mọi tính năng. **Đọc hết trước khi viết code hoặc spec.**
- `.specs/<feat>/`: mỗi tính năng một thư mục, gồm `requirements.md` (cần gì, xong khi nào), `design.md` (cách làm, quyết định và lý do), `tasks.md` (việc phải làm).

Nếu `.specs/foundation/` còn chỗ `[...]` thì dự án chưa bắt đầu: làm mục Start a new project trước.

## When sources disagree

Theo thứ tự: **spec, rồi nguyên tắc, rồi code hiện có.**

- Code cho biết hệ thống đang chạy thế nào, không chứng minh cách đó đúng.
- Code trái spec: coi là lỗi, sửa theo spec. Nếu có vẻ spec mới là bên sai thì hỏi, không tự chọn.
- Code trái nguyên tắc: không bắt chước trong phần code mới. Phần cũ thì ghi vào mô tả PR hoặc mở issue, không sửa lẫn vào việc đang làm.
- Spec mô tả hiện trạng nên được sửa thẳng khi yêu cầu đổi. Lý do cũ tìm bằng `git log -- .specs/<feat>`.

## Rules

- Thêm luật: thêm một dòng vào file đúng nhóm trong `.specs/rules/`, hoặc tạo file mới. Viết sao cho đọc diff là biết có phạm hay không.
- Luật tìm được bằng regex: thêm dòng `<!-- forbid: REGEX -->` vào cuối file đó, hoặc `<!-- forbid(*.md): REGEX -->` để chỉ xét một loại file. Check `sdd` tự chạy, không cần sửa workflow.
- Luật cần hiểu ngữ cảnh: để AI review và người review xét.
- Có lý do chính đáng để phạm luật: sửa luật trong chính PR đó và nói rõ ở `Why`, không lách.

## Start a new project

Người dùng chỉ cần nói ý tưởng. AI làm phần còn lại:

1. Hỏi tối đa 5 câu, trong một lần, về điều thật sự ảnh hưởng tới hướng đi. Phần khác tự chọn phương án đơn giản, và ghi giả định vào mục Open questions của `.specs/foundation/requirements.md`.
2. Mở **PR spec** đầu tiên, theo mục Build a feature, gồm `.specs/foundation/`, `.specs/<feat>/` cho tính năng đầu tiên (nhỏ nhất mà dùng được), và `README.md` viết lại cho dự án này. Giữ mục Turn on AI review trong README nếu chưa bật. Bỏ luật không hợp trong `.specs/rules/`.
3. Áp dụng cài đặt GitHub bằng hai lệnh dưới. Lệnh nào bị từ chối thì bỏ qua và báo một dòng; quy trình vẫn chạy được, chỉ là GitHub không ép.

   ```sh
   gh api -X PATCH 'repos/{owner}/{repo}' \
     -F allow_merge_commit=false -F allow_rebase_merge=false -F allow_squash_merge=true \
     -F delete_branch_on_merge=true \
     -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY
   gh api -X POST 'repos/{owner}/{repo}/rulesets' --input .github/ruleset-main.json
   ```

   AI review cần một secret do người dùng tự thêm (mục Turn on AI review trong README). Nhắc một lần, không chờ.
4. Spec chốt thì mở **PR code** đầu tiên: làm tasks của `foundation` và của tính năng đầu tiên.

## Small changes

Lỗi, refactor, việc nhỏ: mở thẳng một PR vào `main` với dòng `Why`, không cần spec.

## Build a feature

Tính năng mới hoặc thay đổi lớn có hai PR xếp chồng. Chưa rõ yêu cầu thì hỏi, không tự đoán.

| | PR spec | PR code |
| --- | --- | --- |
| Nhánh | `spec/<feat>` | `feat/<feat>` |
| Nhắm vào | `main` | `spec/<feat>` |
| Trạng thái | Draft cho tới khi code được gộp vào | Mở bình thường |
| Tiêu đề | `feat(<feat>): ...` | `feat(<feat>): ...` |

1. **Viết spec.** Chép `.specs/_template/` thành `.specs/<feat>/` và viết cả ba file, hoặc sửa spec đang có. Mở PR spec dạng draft, chưa có code. Dừng lại chờ người dùng chốt.
2. **Góp ý spec.** Sửa file được góp ý, rồi sửa các file sau nó cho khớp, theo thứ tự requirements, design, tasks.
3. **Viết code.** Người dùng chốt thì tạo `feat/<feat>` từ `spec/<feat>` và mở PR code. Làm xong việc nào thì đánh dấu `[x]` trong `tasks.md`; có test qua thì đánh dấu tiêu chí trong `requirements.md`.
4. **Đổi spec khi đang code.** Sửa trên `spec/<feat>`, rồi merge nhánh đó vào `feat/<feat>` và sửa code cho khớp. Không sửa nội dung spec trong PR code, trừ việc đánh dấu `[x]`. Phải đổi `requirements.md` thì hỏi trước.
5. **Gộp code.** Người dùng merge PR code vào `spec/<feat>`. Việc lớn có nhiều PR code thì lặp lại từ bước 3.
6. **Chốt.** Hết ô trống thì cập nhật mô tả PR spec theo bản cuối và bỏ draft. AI review so lại toàn bộ sản phẩm với spec. Lỗi tìm thấy thì sửa thẳng trên `spec/<feat>`.
7. Người dùng merge PR spec vào `main`: một commit gồm cả spec và code.

Đổi một tính năng đã có: sửa spec của nó và thay tasks cũ bằng tasks mới, không tạo thư mục mới. Lựa chọn áp dụng cho cả dự án thì sửa `.specs/foundation/design.md`.

## Pull requests

- Mọi thay đổi đi qua branch và PR. Không push `main`, không tự merge.
- Mỗi PR một mục đích.
- Tiêu đề: `feat(server): ...`, `fix(web): ...`, `docs: ...`
- Mô tả: theo mẫu `Why` / `Rejected` / `Spec` / `Closes`. Bỏ dòng không dùng. PR `feat` cần `Spec: .specs/<feat>`, hoặc `Spec: không cần, [lý do]`.
- PR vào `main` được squash merge, nên tiêu đề và mô tả trở thành commit. Cập nhật theo bản cuối trước khi merge.

## Commands

[PR code đầu tiên điền: cài đặt, chạy, lint, type check, test, build. Từ đó, chạy hết phần kiểm tra trước khi push.]
