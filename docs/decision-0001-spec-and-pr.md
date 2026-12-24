---
status: accepted
date: 2026-12-24
---

# 0001: Git là nguồn sự thật, spec duyệt trước code

## Bối cảnh

AI viết code nhanh, nên phần chậm là thống nhất hướng đi và review. Mỗi phiên AI lại bắt đầu mà không nhớ các cuộc trao đổi trước, nên điều đã chốt phải nằm trong repo.

## Quyết định

- Yêu cầu, design và lý do là file markdown trong `docs/`, cùng repo với code.
- Phân biệt hai loại bằng tên file: `spec-*` mô tả hiện trạng và được sửa thẳng, `decision-*` ghi lý do và chỉ được thay bằng file mới.
- Tính năng mới có hai PR: spec trước, code sau.
- Squash merge, để mô tả PR trở thành commit trên `main`.
- Luật nào máy kiểm tra được thì để CI kiểm tra (`tools/`), không chỉ dặn trong `AGENTS.md`.
- Luật cho AI nằm ở `AGENTS.md`, định dạng nhiều công cụ cùng đọc. `CLAUDE.md` chỉ import file đó, cho những phiên Claude Code chưa đọc trực tiếp được `AGENTS.md`.

## Đã loại

- **Framework SDD như Spec Kit, OpenSpec:** thêm công cụ và khái niệm phải học, trong khi vài file markdown đã đủ.
- **Tách `specs/` và `decisions/`:** thêm thư mục mà tên file đã nói đủ.
- **Ghi lý do trong issue hoặc chat:** không đi theo repo, AI ở phiên sau không thấy.

## Hệ quả

- Tính năng mới phải chờ duyệt hai lần. Việc nhỏ thì bỏ qua spec.
- Docs phải được sửa trong cùng PR với code, nếu không sẽ sai dần.

## Khi nào xem lại

Khi nhiều người cùng làm và review thành nút thắt, hoặc khi docs nhiều đến mức AI khó tìm đúng file.
