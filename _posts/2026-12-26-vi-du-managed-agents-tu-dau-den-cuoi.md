---
title: "Ví dụ trọn vẹn: agent phân tích CSV và checklist trước khi lên production"
description: "Hai file Python ghép mọi thứ của chuỗi bài, cách quản lý agent như mã nguồn, và những điều cần kiểm tra."
date: 2026-12-26 08:39:00 +0700
series: claude-managed-agents
part: 7
tags: [Claude, AI Agent, Python]
---

Bài cuối ghép các phần đã học thành một chương trình nhỏ: đưa vào file bán hàng, nhận lại báo cáo đạt đủ tiêu chí, với trần chi phí 5 USD.

Cài đặt bằng `pip install anthropic`, đặt biến `ANTHROPIC_API_KEY`, và chuẩn bị một file `sales.csv`.

## setup.py: chạy một lần

```python
import json
import anthropic

client = anthropic.Anthropic()

environment = client.beta.environments.create(
    name="data-env",
    config={
        "type": "cloud",
        "networking": {"type": "limited", "allow_package_managers": True},
    },
)

agent = client.beta.agents.create(
    name="CSV Analyst",
    model={"id": "claude-opus-5-6", "effort": "high"},
    system="You analyze CSV files with Python and write clear Markdown "
           "reports in Vietnamese to /mnt/session/outputs/.",
    tools=[{
        "type": "agent_toolset_20260401",
        "default_config": {"enabled": True, "permission_policy": {"type": "auto"}},
        "configs": [
            {"name": "web_fetch", "enabled": False},
            {"name": "web_search", "enabled": False},
        ],
    }],
)

with open("config.json", "w") as f:
    json.dump({
        "agent_id": agent.id,
        "agent_version": agent.version,
        "environment_id": environment.id,
    }, f)
print("Đã lưu config.json")
```

## run.py: chạy mỗi lần có dữ liệu

```python
import json
import time
import anthropic

client = anthropic.Anthropic()
with open("config.json") as f:
    cfg = json.load(f)

# 1. Tải dữ liệu lên
with open("sales.csv", "rb") as f:
    data = client.beta.files.upload(file=f)

# 2. Mở session: ghim phiên bản agent, đặt trần 5 USD
session = client.beta.sessions.create(
    agent={"type": "agent", "id": cfg["agent_id"], "version": cfg["agent_version"]},
    environment_id=cfg["environment_id"],
    title="Sales analysis",
    resources=[{"type": "file", "file_id": data.id, "mount_path": "/sales.csv"}],
    budget={"type": "limit", "max_list_cost": {"amount": "500", "currency": "USD"}},
)
print(f"https://platform.claude.com/workspaces/default/sessions/{session.id}")

RUBRIC = """- Có report.md trong /mnt/session/outputs/
- Có bảng doanh thu theo tháng
- Nêu 3 sản phẩm doanh thu cao nhất kèm số liệu
- Nêu các vấn đề về chất lượng dữ liệu tìm thấy
"""

# 3. Mở stream trước, rồi giao việc
with client.beta.sessions.events.stream(session_id=session.id) as stream:
    client.beta.sessions.events.send(session_id=session.id, events=[{
        "type": "user.define_outcome",
        "description": "Phân tích /mnt/session/uploads/sales.csv và viết report.md",
        "rubric": {"type": "text", "content": RUBRIC},
    }])
    for ev in stream:
        if ev.type == "agent.message":
            for block in ev.content:
                if block.type == "text":
                    print(block.text, end="", flush=True)
        elif (ev.type in ("agent.tool_use", "agent.mcp_tool_use")
              and ev.evaluated_permission == "ask"):
            # Không có người theo dõi nên từ chối
            client.beta.sessions.events.send(session_id=session.id, events=[{
                "type": "user.tool_confirmation",
                "tool_use_id": ev.id,
                "result": "deny",
            }])
        elif ev.type == "span.outcome_evaluation_end":
            print(f"\n[chấm] {ev.result}")
        elif ev.type == "session.error":
            print(f"\n[lỗi] {ev}")
        elif ev.type == "session.status_idle":
            if ev.stop_reason.type != "requires_action":
                print(f"\n[dừng] {ev.stop_reason.type}")
                break
        elif ev.type == "session.status_terminated":
            print("\n[dừng] terminated")
            break

# 4. Tải kết quả, chờ vài giây nếu file chưa xuất hiện
for _ in range(5):
    files = client.beta.files.list(
        scope_id=session.id, betas=["managed-agents-2026-04-01"]).data
    if files:
        break
    time.sleep(2)
for f in files:
    client.beta.files.download(f.id).write_to_file(f.filename)
    print("Đã tải", f.filename)
```

Chương trình in ra lý do dừng để bạn phân biệt được "đã xong" với "hết ngân sách". Báo cáo đạt rubric vẫn cần người đọc lại: rubric kiểm tra có bảng doanh thu hay không, còn con số trong bảng đúng hay sai thì bạn nên đối chiếu vài dòng.

## Quản lý agent như mã nguồn

Khi có nhiều agent, chạy `setup.py` bằng tay sẽ sớm rối. Công cụ dòng lệnh `ant` cho phép mô tả agent, environment, skill và deployment bằng file trong repo:

```text
agents/csv-analyst.md       # phần đầu YAML là cấu hình, phần thân là system prompt
environments/data.yaml
claude-lock.json            # do ant apply tạo ra, cần commit
```

Lệnh `ant apply` in ra kế hoạch thay đổi, chờ bạn đồng ý rồi mới cập nhật. Nhờ vậy, sửa system prompt cũng được review như sửa code. Chi tiết có trong [tài liệu về ant apply](https://platform.claude.com/docs/en/cli-sdks-libraries/cli/apply).

## Checklist trước khi lên production

**Vòng đời**
- Agent được tạo một lần, code chạy hằng ngày chỉ mở session.
- Phiên bản agent được ghim.

**Luồng sự kiện**
- Mở stream trước khi gửi việc.
- Khi nối lại, lấy `events.list` và bỏ sự kiện trùng.
- Chỉ thoát khi `idle` mà lý do khác `requires_action`, hoặc khi `terminated`.

**An toàn**
- Bí mật nằm trong vault, không nằm trong prompt hay memory.
- Mạng ở chế độ `limited`, tool web tắt nếu không cần.
- Việc không hoàn tác được đặt `always_ask`.

**Chi phí**
- Mỗi session và deployment đều có `budget`.
- Đã kiểm tra `amount` tính bằng cent.

**Sẵn sàng**
- Mỗi hành động trong nhiệm vụ đều có tool tương ứng.
- Mỗi MCP server đều có credential và host được mở mạng.

## Tự kiểm tra

1. Vòng lặp agent chạy ở đâu, còn lệnh bash chạy ở đâu? ([Bài 1](/blog/managed-agents-la-gi/))
2. Session `idle` với `requires_action` nghĩa là gì? ([Bài 2](/blog/session-va-luong-su-kien/))
3. `auto` khác `always_ask` thế nào? ([Bài 3](/blog/tool-va-quyen-cua-agent/))
4. Vì sao code trong sandbox không đọc được API key trong vault? ([Bài 4](/blog/vault-va-skills/))
5. Khi nào dùng `define_outcome` thay cho `user.message`? ([Bài 5](/blog/outcome-va-memory/))
6. Làm sao cho một session đã chạm trần chi phí chạy tiếp? ([Bài 6](/blog/multiagent-ngan-sach-va-lich-chay/))

Nếu trả lời được cả sáu câu, bạn đã sẵn sàng thay ví dụ CSV này bằng một việc thật của mình.
