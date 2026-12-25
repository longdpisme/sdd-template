# Markdown rules

- Header viết tiếng Anh. Nội dung viết tiếng Việt.
- Mỗi file một header `#`. Không nhảy cấp header.
- Chỗ cần điền ghi `[...]`. Đường dẫn mẫu trong backtick thì dùng `<...>`, như `.specs/<feat>/`.
- Việc phải làm và tiêu chí hoàn thành là checklist `- [ ]`.
- Khối code ghi rõ ngôn ngữ.
- Câu ngắn, một ý. Từ ba mục trở lên thì dùng danh sách.

Định dạng do markdownlint kiểm tra, cấu hình ở `.markdownlint-cli2.jsonc`. Dòng dưới bắt header có dấu tiếng Việt.

<!-- forbid(*.md): ^#{2,6} .*[\x{00C0}-\x{00FF}\x{0103}\x{0110}\x{0111}\x{01A0}\x{01A1}\x{01AF}\x{01B0}\x{1EA0}-\x{1EF9}] -->
