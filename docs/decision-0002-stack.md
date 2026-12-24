---
status: accepted
date: 2026-12-24
---

# 0002: App mẫu dùng TypeScript, nhưng quy trình không phụ thuộc vào nó

## Bối cảnh

Template cần chạy được test ngay từ PR đầu tiên, nên phải có một app thật. Nhưng dự án sau có thể dùng ngôn ngữ khác.

## Quyết định

- App mẫu dùng bộ đã chạy ổn ở strangr: Node 24, TypeScript, Fastify, React, Vite, Vitest, Playwright, Biome.
- CI chỉ gọi các lệnh `npm run ...` ở thư mục gốc.
- Phần kiểm tra docs và PR trong `tools/` chỉ cần Node, không cần thư viện.

Để đổi sang ngôn ngữ khác:

1. Thay `apps/`, và viết lại `lint`, `typecheck`, `test`, `build`, `test:e2e` trong `package.json` để gọi công cụ mới. Giữ `test:tools` trong `test`.
2. Thêm bước cài đặt ngôn ngữ đó vào `.github/workflows/ci.yml`. Giữ tên job `check`, vì ruleset cần đúng tên này.
3. Viết decision mới thay file này, và sửa mục Lệnh, Quy ước trong `AGENTS.md`.

## Đã loại

- **Template chỉ có docs, không có app:** CI không có gì để chạy, và người dùng phải tự dựng test.
- **Nhiều app mẫu cho nhiều ngôn ngữ:** tốn công giữ cho cùng chạy, trong khi mỗi dự án chỉ dùng một.
- **Kèm database, Docker và cấu hình deploy:** mỗi dự án một khác, để dự án tự quyết định.

## Khi nào xem lại

Khi bắt đầu dự án mới: giữ, hoặc thay bằng decision của dự án đó.
