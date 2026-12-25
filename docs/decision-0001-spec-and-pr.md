---
status: accepted
date: 2026-12-25
---

# 0001: Git là nguồn sự thật, mỗi tính năng một spec ngắn duyệt một lần

## Bối cảnh

AI viết code nhanh, nên phần chậm là thống nhất hướng đi và review. Mỗi phiên AI lại bắt đầu mà không nhớ các cuộc trao đổi trước, nên điều đã chốt phải nằm trong repo. Người làm solo cần ít bước chờ, và không muốn dựng lại quy trình ở mỗi dự án.

## Quyết định

- Yêu cầu, design và lý do là file markdown trong `docs/`, cùng repo với code.
- Phân biệt hai loại bằng tên file: `spec-*` mô tả hiện trạng và được sửa thẳng, `decision-*` ghi lý do và chỉ được thay bằng file mới.
- Mỗi tính năng có một file spec ngắn trong một PR. Merge PR đó là duyệt; sau đó là một PR code. Chỉ tách nhiều PR code khi việc lớn.
- Lỗi, refactor và việc nhỏ bỏ qua spec.
- Dự án mới bắt đầu bằng một PR khởi động gồm brief, công nghệ và spec đầu tiên, duyệt một lần.
- AI lo phần cài đặt GitHub và CI. Luật nằm ở `AGENTS.md`, định dạng nhiều công cụ cùng đọc; luật nào kiểm tra được bằng máy thì để GitHub Actions kiểm tra.

## Đã loại

- **Duyệt riêng requirements, design, tasks:** chờ ba lần cho một tính năng, quá nặng với người làm solo.
- **Không viết spec:** nhanh hơn ở việc nhỏ, nhưng tính năng mới và thay đổi nhiều file dễ đi sai hướng ([số liệu tham khảo](https://uvik.net/blog/spec-driven-development-benchmark/), của một công ty, chưa ai kiểm chứng độc lập).
- **Spec và code trong cùng một PR:** code dễ được viết trước khi hướng đi được chốt.
- **Framework SDD như Spec Kit, OpenSpec:** thêm công cụ phải học, trong khi vài file markdown đã đủ.
- **Kèm app mẫu:** mỗi dự án dùng công nghệ khác nhau, phần lớn sẽ phải xóa đi.

## Khi nào xem lại

Khi nhiều người cùng làm, hoặc khi spec duyệt một lần thường xuyên phải làm lại vì sai hướng.
