# [Project]: design

## Approach

[Các phần của hệ thống, nơi chạy, dữ liệu nằm ở đâu.]

## Decisions

<!-- Lựa chọn cho cả dự án. Lựa chọn riêng của tính năng nằm trong design.md của nó. -->

- **[Ngôn ngữ, framework, nơi chạy].** Vì: [lý do]. Đã loại: [phương án khác, vì sao].
- **Spec nằm trong git, chốt trước khi code.** Vì: mỗi phiên AI bắt đầu mà không nhớ trao đổi trước, và sửa hướng ở spec rẻ hơn sửa ở code. Đã loại: framework như Spec Kit, OpenSpec (thêm công cụ phải học).
- **PR code nhắm vào nhánh của PR spec.** Vì: sửa spec và so code với spec ở cùng một chỗ, và `main` nhận spec cùng code trong một commit. Đã loại: merge spec vào `main` trước (`main` có spec chưa làm, đổi design phải mở thêm PR).
- **Lý do nằm trong `design.md`, không có file decision riêng.** Vì: lý do đi cùng design mà nó giải thích, bản cũ xem bằng `git log`. Đã loại: thư mục decision đánh số (thêm một nơi phải giữ cho khớp).
