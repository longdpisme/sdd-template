# sdd-template

Template để phát triển dự án cùng AI, lấy git làm nguồn sự thật. Tạo repo từ đây là làm được ngay: bạn nói ý tưởng và duyệt PR, AI lo phần còn lại. Không có code, nên dùng được với mọi ngôn ngữ và mọi AI đọc `AGENTS.md`.

```text
AGENTS.md              luật làm việc cho AI và người (CLAUDE.md chỉ import file này)
.specs/
  foundation/          dự án làm gì, công nghệ, lựa chọn chung
  <feat>/              mỗi tính năng một thư mục
    requirements.md    cần gì, xong khi nào
    design.md          cách làm, quyết định và lý do
    tasks.md           việc phải làm
  _template/           mẫu ba file để chép
.github/               mẫu PR và issue, hai check, luật khóa main
```

## Bắt đầu dự án mới

1. **Tạo repo.** Bấm **Use this template** trên GitHub, hoặc:

   ```sh
   gh repo create ten-du-an --private --clone --template longdpisme/sdd-template
   ```

2. **Mở AI trong repo và nói ý tưởng:**

   > Đọc `AGENTS.md` và khởi động dự án. Ý tưởng: ...

   AI hỏi vài câu, cài đặt GitHub, rồi mở một PR gồm `foundation` và spec của tính năng đầu tiên.

3. **Đọc và merge PR đó.** Đây là lần duyệt hướng đi duy nhất trước khi có code.

4. **Nói "làm đi".** AI mở PR code đầu tiên, có test và CI. Merge là có bản chạy được.

## Hằng ngày

| Khi | Nói với AI | Số PR |
| --- | --- | --- |
| Lỗi hoặc việc nhỏ | Sửa ... | 1 |
| Tính năng mới | Tôi muốn ... Viết spec. | 1 PR spec cho cả ba file, rồi 1 PR code |
| Review chéo, ở phiên AI mới | Đọc spec và diff của PR #... Chỉ báo lỗi thật và chỗ lệch spec. | |

Khi chưa ưng:

| Chưa ưng | Làm gì |
| --- | --- |
| Requirements | Comment trên PR spec. AI sửa requirements, rồi sửa design và tasks cho khớp |
| Design | Comment trên PR spec. AI sửa design và tasks, giữ requirements |
| Tasks | Comment trên PR spec. AI chỉ sửa tasks |
| Design, khi đã có code | Comment trên PR code. AI sửa spec trước, code sau, vẫn trong PR đó |
| Cả hướng đi | Đóng PR spec. Chưa có code nào phải bỏ |

## Máy kiểm tra gì

- **`sdd`**: mô tả PR có `Why`, PR `feat` có spec, mỗi spec đủ ba file và đủ mục, link không hỏng.
- **`check`**: lint và test. PR đầu tiên có code mà chưa thêm chúng thì check này báo đỏ.

GitHub chỉ khóa được `main` khi repo public hoặc có gói trả phí. Repo private miễn phí vẫn chạy đủ hai check, chỉ là không chặn nút merge.
