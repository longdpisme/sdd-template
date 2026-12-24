# Spec: Lời chào

Tính năng mẫu của template. Xóa cùng app mẫu khi có tính năng thật đầu tiên.

## Yêu cầu

- Người dùng nhập tên và nhận lời chào có tên đó.
- Khoảng trắng ở hai đầu tên được bỏ đi.
- Tên trống hoặc dài quá 40 ký tự bị từ chối, kèm lý do.
- Không lưu tên.

## Design

`GET /api/greeting?name=...`

| Trường hợp | Mã | Nội dung |
| --- | --- | --- |
| Hợp lệ | 200 | `{"kind": "greeted", "name": "An"}` |
| Tên trống | 400 | `{"kind": "rejected", "reason": "empty"}` |
| Tên quá dài | 400 | `{"kind": "rejected", "reason": "too_long"}` |

Luật nằm trong hàm thuần `greet` (`apps/server/src/greeting.ts`). Web dùng chung kiểu `Greeting` và tự chọn câu hiển thị. Không gọi được server thì web báo lỗi kết nối.

## Tiêu chí hoàn thành

- [ ] Tên hợp lệ được chào, đã bỏ khoảng trắng hai đầu.
- [ ] Tên trống và tên quá 40 ký tự bị từ chối với đúng lý do.
- [ ] Test e2e: để trống thì được nhắc nhập tên, nhập tên thì thấy lời chào.

## Quyết định liên quan

- [decision-0002](decision-0002-stack.md): công nghệ của app mẫu.
