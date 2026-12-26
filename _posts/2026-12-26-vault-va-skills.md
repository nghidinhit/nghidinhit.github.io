---
title: "Giữ bí mật bằng Vault, dạy nghề bằng Skills"
description: "Vì sao agent không cần nhìn thấy API key, và cách đóng gói kiến thức chuyên môn để nạp khi cần."
date: 2026-12-26 08:42:00 +0700
series: claude-managed-agents
part: 4
tags: [Claude, AI Agent, An toàn AI]
---

Agent thường cần hai thứ từ bạn: quyền truy cập và kiến thức. Quyền truy cập thì không nên để agent nhìn thấy. Kiến thức thì nên đưa đúng lúc, thay vì nhồi hết vào system prompt.

## Vấn đề với API key

Cách làm đơn giản nhất là ghi API key vào prompt. Đây cũng là cách nguy hiểm nhất: key nằm lại trong lịch sử sự kiện, và một trang web chứa chỉ dẫn độc hại có thể lừa agent gửi key ra ngoài.

Vault giải quyết bằng cách không đưa key vào sandbox. Code trong sandbox chỉ thấy một giá trị thế chỗ. Khi request rời sandbox, hệ thống mới thay giá trị thật vào, và chỉ với những host bạn cho phép.

```python
vault = client.beta.vaults.create(display_name="Notion")

client.beta.vaults.credentials.create(
    vault_id=vault.id,
    display_name="Notion API key",
    auth={
        "type": "environment_variable",
        "secret_name": "NOTION_API_KEY",
        "secret_value": os.environ["NOTION_API_KEY"],
        "networking": {"type": "limited", "allowed_hosts": ["api.notion.com"]},
        "injection_location": {"header": True},
    },
)

session = client.beta.sessions.create(
    agent=AGENT_ID,
    environment_id=ENVIRONMENT_ID,
    vault_ids=[vault.id],
)
```

## Chọn loại credential

| Loại | Dùng cho |
|---|---|
| `environment_variable` | CLI, SDK, `curl` chạy trong bash |
| `static_bearer` | MCP server dùng token cố định |
| `mcp_oauth` | MCP server dùng OAuth, có thể tự làm mới token |

Token cho REST API và token cho MCP của cùng một dịch vụ thường khác nhau. Khóa Notion ở ví dụ trên không dùng được cho MCP server của Notion.

## Những chỗ hay vướng

- **Phải mở mạng ở hai nơi.** `allowed_hosts` của credential quyết định khi nào khóa được dùng, còn `allowed_hosts` của environment quyết định request có ra được ngoài không.
- **Có công cụ không chạy được với giá trị thế chỗ.** Ví dụ CLI kiểm tra định dạng key ngay trên máy, hoặc thư viện dùng key để ký request như AWS SigV4.
- **Khóa chỉ ghi, không đọc lại.** API không trả lại giá trị bí mật, và mỗi vault chứa tối đa 20 credential.
- **Sandbox tự vận hành** hiện chưa hỗ trợ loại `environment_variable`.

Vault ngăn việc lộ khóa, không ngăn agent dùng sai quyền. Nếu khóa cho phép xóa dữ liệu thì agent vẫn có thể xóa. Vì vậy hãy cấp khóa có quyền tối thiểu.

## Skills: kiến thức nạp khi cần

Giả sử agent phải viết báo cáo theo mẫu của công ty, đọc file Excel và tuân theo quy trình duyệt. Ghi hết vào system prompt thì mỗi lượt đều phải mang theo, kể cả khi không dùng tới.

Skill là một gói hướng dẫn dạng file. Agent chỉ đọc nội dung khi công việc liên quan.

```python
agent = client.beta.agents.create(
    name="Financial agent",
    model="claude-opus-5-6",
    system="You are a financial analysis agent.",
    tools=[{"type": "agent_toolset_20260401"}],
    skills=[
        {"type": "anthropic", "skill_id": "xlsx"},
        {"type": "custom", "skill_id": "skill_abc123", "version": "latest"},
    ],
)
```

Có sẵn các skill cho `xlsx`, `docx`, `pptx` và `pdf`. Bạn cũng có thể tự viết skill cho quy trình của mình.

## Skill trong repository

Khi session gắn một GitHub repository, hệ thống quét thư mục `.claude/skills/<tên-skill>/SKILL.md` ở gốc repo và nạp những skill tìm thấy.

Điều này tiện, nhưng nó biến repo thành một phần của vùng tin cậy. Ai commit được vào repo thì sửa được chỉ dẫn cho agent, và không có bước duyệt nào ở giữa. Trước khi gắn một repo có người ngoài đóng góp, hãy kiểm tra thư mục này.

## Tóm lại

Bí mật để trong vault, kiến thức để trong skill, còn system prompt chỉ giữ vai trò và nguyên tắc chung. Tách như vậy, bạn đổi khóa mà không phải sửa agent, và sửa quy trình mà không đụng tới khóa.
