---
title: "Claude Managed Agents là gì, và khi nào nên dùng?"
description: "Bốn cách xây agent với Claude, bốn khái niệm cốt lõi, và lỗi thiết kế nên tránh ngay từ đầu."
date: 2026-12-26 08:45:00 +0700
series: claude-managed-agents
part: 1
tags: [Claude, AI Agent, API]
---

Viết một vòng lặp agent không khó: gọi mô hình, chạy tool, đưa kết quả trở lại, lặp tiếp. Phần khó là những thứ xung quanh: nơi chạy code an toàn, lưu lịch sử, nén context khi phiên chạy dài, xử lý mất kết nối, giữ bí mật.

Claude Managed Agents là API trong đó Anthropic vận hành phần này. Bạn khai báo agent (mô hình, system prompt, tool), mở một phiên làm việc, rồi nhận kết quả qua luồng sự kiện.

> Managed Agents đang ở giai đoạn beta. Chuỗi bài này được đối chiếu với tài liệu chính thức ngày 26/12/2026. Trước khi dùng cho hệ thống thật, hãy xem lại [tài liệu của Anthropic](https://platform.claude.com/docs/en/managed-agents/overview).

## Bốn cách xây agent với Claude

| Cách | Bạn viết | Vòng lặp chạy ở đâu |
|---|---|---|
| Messages API, tự viết vòng lặp | Toàn bộ vòng lặp và tool | Máy chủ của bạn |
| Messages API với Tool Runner | Các hàm tool | Máy chủ của bạn, SDK lo vòng lặp |
| Claude Agent SDK | Prompt và cấu hình | Máy chủ của bạn, dùng harness của Claude Code |
| Managed Agents | Cấu hình agent | Hạ tầng của Anthropic |

Managed Agents hợp khi agent chạy lâu, gọi tool qua nhiều lượt, cần một máy riêng để thao tác file và chạy code, hoặc cần chạy theo lịch.

Nên chọn cách khác khi:

- việc chỉ cần một lần gọi, như phân loại hay tóm tắt: dùng Messages API;
- bạn muốn kiểm soát từng bước của vòng lặp;
- tổ chức yêu cầu không lưu dữ liệu (ZDR) hoặc tuân thủ HIPAA: phiên bản do Anthropic vận hành hiện chưa đủ điều kiện, vì lịch sử phiên được lưu đến khi bạn xóa.

Về chi phí, ngoài token bạn trả thêm 0,08 USD cho mỗi giờ phiên ở trạng thái đang chạy.

## Bốn khái niệm

- **Agent:** cấu hình được lưu và đánh phiên bản, gồm mô hình, system prompt, tool, MCP server và skill.
- **Environment:** mô tả nơi tool chạy, ví dụ sandbox trên cloud với chính sách mạng nào.
- **Session:** một lần chạy cụ thể, tham chiếu tới một agent và một environment.
- **Event:** tin nhắn qua lại giữa ứng dụng của bạn và agent.

Có một chi tiết hay bị hiểu nhầm: vòng lặp agent **không** chạy trong sandbox. Nó chạy ở phía Anthropic, còn sandbox chỉ là nơi thực thi lệnh và lưu file. Sự tách biệt này là nền tảng cho cách bảo vệ bí mật ở [bài 4](/blog/vault-va-skills/).

## Tạo agent một lần, mở session nhiều lần

```python
import anthropic

client = anthropic.Anthropic()

# Chạy MỘT LẦN, lưu lại hai ID này
environment = client.beta.environments.create(
    name="hello-env",
    config={
        "type": "cloud",
        "networking": {"type": "limited", "allow_package_managers": True},
    },
)
agent = client.beta.agents.create(
    name="Hello agent",
    model="claude-opus-5-6",
    system="You are a helpful assistant.",
    tools=[{"type": "agent_toolset_20260401"}],
)
print(environment.id, agent.id, agent.version)
```

```python
# Chạy MỖI LẦN có việc
session = client.beta.sessions.create(
    agent=agent.id,
    environment_id=environment.id,
    title="Hello",
)
```

Lỗi thiết kế phổ biến nhất là gọi `agents.create()` ở đầu mỗi request. Khi đó bạn có hàng loạt agent bị bỏ rơi, mỗi request chậm hơn, và không còn lịch sử phiên bản để so sánh. Hãy để việc tạo agent ở bước cài đặt, còn code chạy hằng ngày chỉ mở session.

## Phiên bản của agent

Mỗi lần cập nhật làm thay đổi cấu hình sẽ tạo ra một phiên bản mới. Session đang chạy vẫn giữ phiên bản cũ. Bạn có thể ghim phiên bản:

```python
session = client.beta.sessions.create(
    agent={"type": "agent", "id": agent.id, "version": 1},
    environment_id=environment.id,
)
```

Nhờ vậy bạn quay lui được khi bản mới tệ hơn, hoặc cho hai phiên bản chạy song song để so sánh. Khi cập nhật, có hai điều cần nhớ:

- Các trường dạng mảng như `tools` và `skills` bị **thay thế toàn bộ**, không gộp.
- Nếu truyền `version` mà agent đã có bản mới hơn, API trả lỗi 409. Đó là cách tránh hai người ghi đè lên nhau.

Bài tiếp theo sẽ mở một session và theo dõi nó làm việc.
