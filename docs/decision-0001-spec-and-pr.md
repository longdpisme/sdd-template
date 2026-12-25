---
status: accepted
date: 2026-12-25
---

# 0001: Git là nguồn sự thật, spec chốt từng bước trong một PR trước khi code

## Bối cảnh

AI viết code nhanh, nên phần chậm là thống nhất hướng đi và review. Mỗi phiên AI lại bắt đầu mà không nhớ các cuộc trao đổi trước, nên điều đã chốt phải nằm trong repo.

## Quyết định

- Yêu cầu, design và lý do là file markdown trong `docs/`, cùng repo với code.
- Phân biệt hai loại bằng tên file: `spec-*` mô tả hiện trạng và được sửa thẳng, `decision-*` ghi lý do và chỉ được thay bằng file mới.
- Mỗi tính năng có một PR spec, đi qua ba bước, mỗi bước chốt bằng một commit: requirements, design, tasks. Chốt xong bước này mới viết bước sau.
- Decision viết kèm trong commit design. Chỉ tách PR riêng khi quyết định lớn và ảnh hưởng nhiều tính năng.
- PR spec merge một lần. Code đi ở PR riêng, mỗi task một PR.
- Luật cho AI nằm ở `AGENTS.md`, định dạng nhiều công cụ cùng đọc. `CLAUDE.md` chỉ import file đó.
- Luật nào kiểm tra được bằng máy thì để GitHub Actions kiểm tra, không chỉ dặn trong `AGENTS.md`.

## Đã loại

- **PR riêng cho từng bước, hoặc cho từng decision:** phải mở và merge nhiều lần cho một tính năng, và lý do tách khỏi design mà nó giải thích.
- **Spec và code trong cùng một PR:** diff lớn khó review, và code dễ được viết trước khi hướng đi được chốt.
- **Framework SDD như Spec Kit, OpenSpec:** thêm công cụ và khái niệm phải học, trong khi vài file markdown đã đủ.
- **Kèm app mẫu:** mỗi dự án dùng công nghệ khác nhau, phần lớn sẽ phải xóa đi.

## Hệ quả

- Tính năng mới phải chờ duyệt ở từng bước. Việc nhỏ thì bỏ qua spec.
- Template chưa có lint và test. PR code đầu tiên của dự án phải thêm.
- Docs phải được sửa trong cùng PR với code, nếu không sẽ sai dần.

## Khi nào xem lại

Khi nhiều người cùng làm và review thành nút thắt, hoặc khi docs nhiều đến mức AI khó tìm đúng file.
