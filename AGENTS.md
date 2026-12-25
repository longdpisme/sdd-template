# Hướng dẫn cho người và AI làm việc trong repo

Spec nằm trong thư mục ẩn `.specs/`. Nhiều công cụ tìm kiếm bỏ qua thư mục ẩn, nên hãy mở thẳng theo đường dẫn, hoặc liệt kê bằng `ls .specs/`.

- `.specs/foundation/`: dự án làm gì, công nghệ và các lựa chọn chung. **Đọc trước mọi việc.**
- `.specs/<feat>/`: mỗi tính năng một thư mục, gồm `requirements.md` (cần gì, xong khi nào), `design.md` (cách làm, quyết định và lý do), `tasks.md` (việc phải làm).
- `.specs/rules/`: nguyên tắc chung cho mọi tính năng.

Nếu `.specs/foundation/` còn chỗ `<...>` thì dự án chưa bắt đầu: làm mục Khởi động trước.

## Khi các nguồn mâu thuẫn

Theo thứ tự: **spec, rồi nguyên tắc, rồi code hiện có.**

- Code cho biết hệ thống đang chạy thế nào, không chứng minh cách đó đúng.
- Code trái spec: coi là lỗi, sửa theo spec. Nếu có vẻ spec mới là bên sai thì hỏi, không tự chọn.
- Code trái nguyên tắc: không bắt chước trong phần code mới. Phần cũ thì ghi vào mô tả PR hoặc mở issue, không sửa lẫn vào việc đang làm.
- Spec mô tả hiện trạng nên được sửa thẳng khi yêu cầu đổi. Lý do cũ tìm bằng `git log -- .specs/<feat>`.

## Nguyên tắc

Nằm trong `.specs/rules/*.md`, mỗi file một nhóm luật. **Đọc hết trước khi viết code hoặc spec.**

- Thêm luật: thêm một dòng vào file đúng nhóm, hoặc tạo file mới. Viết sao cho đọc diff là biết có phạm hay không.
- Luật tìm được bằng regex thì thêm dòng `<!-- forbid: REGEX -->` (cú pháp PCRE) vào cuối file đó. Check `sdd` tự tìm trong mọi file của repo, không cần sửa workflow.
- Luật cần hiểu ngữ cảnh thì để AI review và người review xét.
- PR phạm luật có lý do chính đáng: sửa luật trong chính PR đó và nói rõ ở `Why`, không lách.

## Khởi động dự án mới

Người dùng chỉ cần nói ý tưởng. AI làm phần còn lại:

1. Hỏi tối đa 5 câu, trong một lần, về điều thật sự ảnh hưởng tới hướng đi. Phần khác tự chọn phương án đơn giản, và ghi giả định vào mục Chưa chốt của `.specs/foundation/requirements.md`.
2. Mở **một PR khởi động**, chưa có code: điền `.specs/foundation/`, viết `.specs/<feat>/` cho tính năng đầu tiên (nhỏ nhất mà dùng được), và viết lại `README.md` cho dự án này, giữ mục Bật AI review nếu chưa bật. Xem lại `.specs/rules/`, bỏ luật không hợp với dự án.
3. Áp dụng cài đặt GitHub bằng hai lệnh dưới. Lệnh nào bị từ chối thì bỏ qua và báo một dòng; quy trình vẫn chạy được, chỉ là GitHub không ép.

   ```sh
   gh api -X PATCH 'repos/{owner}/{repo}' \
     -F allow_merge_commit=false -F allow_rebase_merge=false -F allow_squash_merge=true \
     -F delete_branch_on_merge=true \
     -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY
   gh api -X POST 'repos/{owner}/{repo}/rulesets' --input .github/ruleset-main.json
   ```

   AI review cần một secret do người dùng tự thêm (mục Bật AI review trong README). Nhắc một lần, không chờ.

4. PR khởi động merge xong thì mở PR code đầu tiên: làm tasks của `foundation` và của tính năng đầu tiên.

## Quy trình

Chưa rõ yêu cầu thì hỏi, không tự đoán.

**Lỗi, refactor, việc nhỏ:** mở thẳng PR code với dòng `Why`. Sửa lỗi thì thêm test bắt được lỗi đó.

**Tính năng mới, hoặc thay đổi lớn:**

1. **PR spec:** chép `.specs/_template/` thành `.specs/<feat>/` và viết cả ba file, hoặc sửa spec đang có. PR này không có code. Dừng lại chờ duyệt; merge là duyệt.
2. **Góp ý trên PR spec:** sửa file được góp ý, rồi sửa các file sau nó cho khớp, theo thứ tự requirements, design, tasks. Vẫn trong PR đó.
3. **PR code:** làm theo `tasks.md` và đánh dấu `[x]` việc đã xong. Mỗi tiêu chí hoàn thành ứng với ít nhất một test. Mặc định một PR; chỉ chia nhiều PR khi việc lớn.
4. **Đang code mà thấy spec sai:** sửa spec trước, code sau, trong chính PR code. Nếu phải đổi `requirements.md` thì hỏi trước.

Đổi một tính năng đã có: sửa spec của nó và thay tasks cũ bằng tasks mới, không tạo thư mục mới. Lựa chọn áp dụng cho cả dự án thì sửa `.specs/foundation/design.md`.

## Pull request

- Mọi thay đổi đi qua branch và PR. Không push `main`, không tự merge.
- Mỗi PR một mục đích.
- Tiêu đề: `feat(server): ...`, `fix(web): ...`. PR spec dùng `docs(<feat>): ...`
- Mô tả: theo mẫu `Why` / `Rejected` / `Spec` / `Closes`. Bỏ dòng không dùng. PR `feat` cần `Spec: .specs/<feat>`, hoặc `Spec: không cần, <lý do>`.
- PR được squash merge, nên tiêu đề và mô tả trở thành commit trên `main`. Cập nhật theo bản cuối trước khi merge.

## Lệnh

<PR code đầu tiên điền: cài đặt, chạy, lint, type check, test, build. Từ đó, chạy hết phần kiểm tra trước khi push.>
