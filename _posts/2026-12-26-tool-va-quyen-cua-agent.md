---
title: "Cho agent dùng tool: ba loại tool và cách đặt quyền"
description: "Tool dựng sẵn, tool của bạn, tool qua MCP, và cách chọn giữa auto, always_ask, always_allow."
date: 2026-12-26 08:43:00 +0700
series: claude-managed-agents
part: 3
tags: [Claude, AI Agent, An toàn AI]
---

Agent không có tool thì chỉ biết nói. Có tool rồi, câu hỏi quan trọng là lệnh nào được tự chạy và lệnh nào phải chờ người duyệt.

## Ba loại tool

| Loại | Chạy ở đâu | Dùng khi |
|---|---|---|
| Dựng sẵn | Sandbox của session, riêng tool web chạy trên máy chủ Anthropic | Chạy lệnh, đọc ghi file, tra web |
| MCP | Anthropic kết nối tới server bên thứ ba | Dùng GitHub, Linear, Notion… |
| Custom | Ứng dụng của bạn | Gọi dữ liệu và nghiệp vụ nội bộ |

Bộ dựng sẵn gồm `bash`, `read`, `write`, `edit`, `glob`, `grep`, `web_fetch` và `web_search`.

## Cấu hình khởi đầu

```python
tools = [{
    "type": "agent_toolset_20260401",
    "default_config": {
        "enabled": True,
        "permission_policy": {"type": "auto"},
    },
    "configs": [
        {"name": "bash", "permission_policy": {"type": "always_ask"}},
        {"name": "web_fetch", "enabled": False},
        {"name": "web_search", "enabled": False},
    ],
}]
```

Hai tool web được tắt vì nội dung trên web là đầu vào bạn không kiểm soát được, có thể chứa chỉ dẫn nhằm lừa agent. Chỉ bật khi công việc cần.

## Ba chính sách quyền

| Chính sách | Hành vi |
|---|---|
| `always_allow` | Chạy luôn, không kiểm tra. Là mặc định của bộ dựng sẵn và custom tool |
| `always_ask` | Luôn dừng lại chờ bạn duyệt. Là mặc định của MCP |
| `auto` | Máy chủ đánh giá từng lời gọi: cho chạy, từ chối, hoặc hỏi bạn |

Tài liệu của Anthropic khuyên dùng `auto` cho phần lớn tool. Nhưng cần hiểu đúng: với `auto`, lời gọi được đánh giá là an toàn sẽ chạy **trước khi có ai nhìn thấy**. Nó không thay cho người duyệt. Những việc không hoàn tác được, như xóa dữ liệu hay gửi email cho khách, nên đặt `always_ask`.

Cũng cần cẩn thận khi bạn chuyển tin nhắn của người dùng cuối vào `user.message`: hệ thống coi nội dung đó là ý định của bạn.

## Duyệt hoặc từ chối

Khi cần duyệt, session dừng ở `idle` với `requires_action`. Bạn trả lời:

```python
client.beta.sessions.events.send(session_id=session.id, events=[{
    "type": "user.tool_confirmation",
    "tool_use_id": "sevt_def456",
    "result": "deny",
    "deny_message": "Đọc file .env.example thay vì .env",
}])
```

`tool_use_id` là ID của **sự kiện**, bắt đầu bằng `sevt_`, không phải `toolu_`. Còn `deny_message` rất hữu ích: agent đọc được lý do và đổi cách làm, thay vì thử lại y như cũ.

Khi chạy không có người theo dõi, hãy để code trả lời `deny` cho mọi yêu cầu duyệt. Đừng tự động `allow` tất cả.

## Viết custom tool

```python
tools.append({
    "type": "custom",
    "name": "get_exchange_rate",
    "description": "Lấy tỷ giá hiện tại của một loại tiền so với VND.",
    "input_schema": {
        "type": "object",
        "properties": {
            "currency": {"type": "string", "description": "Mã tiền tệ, ví dụ USD"},
        },
        "required": ["currency"],
    },
})
```

Khi cần, agent phát sự kiện `agent.custom_tool_use`, ứng dụng của bạn chạy hàm rồi gửi lại `user.custom_tool_result`. Đoạn xử lý này đã có trong vòng lặp ở [bài 2](/blog/session-va-luong-su-kien/). Vì code chạy phía bạn, khóa truy cập cơ sở dữ liệu không cần rời khỏi hệ thống của bạn.

## Kết nối MCP server

Cấu hình được tách làm hai nửa. Agent chỉ khai báo server, còn thông tin đăng nhập nằm trong vault và được gắn vào session:

```python
agent = client.beta.agents.create(
    name="MCP agent",
    model="claude-opus-5-6",
    mcp_servers=[{"type": "url", "name": "linear", "url": "https://mcp.linear.app/mcp"}],
    tools=[{"type": "mcp_toolset", "mcp_server_name": "linear"}],
)
session = client.beta.sessions.create(
    agent=agent.id,
    environment_id=environment.id,
    vault_ids=[vault.id],
)
```

Nếu environment ở chế độ `limited`, nhớ bật `allow_mcp_servers` hoặc thêm host của server vào danh sách. Thiếu bước này, việc tạo session sẽ báo lỗi 400.

**Bài tập:** đặt `bash` ở `always_ask`, viết hàm `approve()` hỏi bạn qua terminal, rồi từ chối một lệnh kèm lý do và xem agent phản ứng thế nào.

Biến `vault` ở trên đến từ đâu? Đó là nội dung của bài tiếp theo.
