---
title: "Session và luồng sự kiện: điều khiển agent đang chạy"
description: "Vòng đời của session, chính sách mạng, và một vòng lặp đọc sự kiện không bị treo."
date: 2026-12-26 08:44:00 +0700
series: claude-managed-agents
part: 2
tags: [Claude, AI Agent, API, Python]
---

Với Managed Agents, bạn không gọi hàm rồi chờ kết quả trả về. Bạn mở một session, gửi sự kiện vào và đọc sự kiện ra. Nắm được luồng này là nắm được phần lớn API.

## Chính sách mạng của environment

Trước khi mở session, hãy quyết định sandbox được đi ra ngoài tới đâu:

```python
environment = client.beta.environments.create(
    name="my-dev-env",
    config={
        "type": "cloud",
        "networking": {
            "type": "limited",
            "allow_package_managers": True,
            "allow_mcp_servers": True,
            "allowed_hosts": ["api.example.com"],
        },
    },
)
```

Nên dùng `limited` và mở dần từng host. Hãy luôn ghi rõ trường `networking`: nếu bỏ trống khi gọi API, environment sẽ ở chế độ `unrestricted`, tức ra internet gần như tự do.

Danh sách `allowed_hosts` cũng áp dụng cho hai tool web. Để trống thì `web_search` và `web_fetch` không trả về kết quả nào, một lỗi khá khó đoán nếu bạn chưa biết.

## Vòng đời của session

| Trạng thái | Ý nghĩa |
|---|---|
| `running` | Agent đang làm việc |
| `idle` | Đang dừng, xem `stop_reason` để biết lý do |
| `rescheduling` | Gặp lỗi tạm thời, đang tự thử lại |
| `terminated` | Đã kết thúc hẳn |

`idle` không có nghĩa là xong. Có ba lý do chính:

- `end_turn`: agent làm xong lượt của nó, hoặc bạn đã ngắt nó.
- `requires_action`: agent đang chờ bạn duyệt một tool hoặc trả kết quả.
- `budget_reached`: session chạm trần chi phí.

## Các sự kiện chính

Bạn gửi vào: `user.message` để giao việc, `user.interrupt` để dừng, `user.tool_confirmation` để duyệt tool, `user.custom_tool_result` để trả kết quả tool của mình.

Bạn nhận ra: `agent.message` là chữ agent viết, `agent.tool_use` và `agent.tool_result` là tool được gọi, `session.status_idle` báo dừng, `session.error` báo lỗi.

## Vòng lặp đọc sự kiện

```python
def run_session(client, session_id, prompt, run_custom_tool, approve):
    with client.beta.sessions.events.stream(session_id=session_id) as stream:
        # Mở stream TRƯỚC, gửi việc SAU
        client.beta.sessions.events.send(session_id=session_id, events=[
            {"type": "user.message", "content": [{"type": "text", "text": prompt}]},
        ])
        for event in stream:
            if event.type == "agent.message":
                for block in event.content:
                    if block.type == "text":
                        print(block.text, end="", flush=True)

            elif event.type == "agent.custom_tool_use":
                client.beta.sessions.events.send(session_id=session_id, events=[{
                    "type": "user.custom_tool_result",
                    "custom_tool_use_id": event.id,
                    "content": [{"type": "text", "text": run_custom_tool(event.name, event.input)}],
                }])

            elif (event.type in ("agent.tool_use", "agent.mcp_tool_use")
                  and event.evaluated_permission == "ask"):
                client.beta.sessions.events.send(session_id=session_id, events=[{
                    "type": "user.tool_confirmation",
                    "tool_use_id": event.id,
                    "result": "allow" if approve(event) else "deny",
                }])

            elif event.type == "session.status_idle":
                if event.stop_reason.type != "requires_action":
                    return event.stop_reason.type

            elif event.type == "session.status_terminated":
                return "terminated"
```

`approve` là hàm của bạn, có thể hỏi người dùng hoặc áp dụng luật riêng. Hàm trả về lý do dừng để nơi gọi phân biệt "xong việc" với "hết ngân sách".

## Bốn lỗi hay gặp

**Gửi trước, mở stream sau.** Stream chỉ nhận sự kiện xảy ra từ lúc mở. Gửi trước thì bạn có thể lỡ những sự kiện đầu.

**Thoát ngay khi thấy `idle`.** Nếu lý do là `requires_action` thì agent đang chờ bạn. Thoát lúc đó là bỏ dở công việc.

**Nối lại mà không lấy lịch sử.** Khi mất kết nối, hãy mở stream mới, gọi `events.list` để lấy toàn bộ lịch sử, rồi bỏ qua những sự kiện có `event.id` đã thấy. Nếu không, có thể có một tool đang chờ duyệt mà bạn không biết.

**Quên rằng ngắt cũng trả về `end_turn`.** Khi gửi `user.interrupt`, bạn phải tự ghi nhớ là mình đã ngắt.

## Xem trực tiếp trong Console

Mỗi session có một trang theo dõi. In đường dẫn ra khi phát triển sẽ giúp bạn gỡ lỗi nhanh hơn nhiều:

```python
print(f"https://platform.claude.com/workspaces/default/sessions/{session.id}")
```

Nếu API key thuộc workspace khác, thay `default` bằng ID của workspace đó.

**Bài tập:** tạo một agent tối giản, hỏi "liệt kê phiên bản Python trong máy", rồi in mọi sự kiện nhận được và quan sát thứ tự của chúng.
