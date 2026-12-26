---
title: "Nhiều agent, chi phí và lịch chạy: vận hành ở quy mô lớn hơn"
description: "Khi nào nên chia việc cho nhiều agent, đặt trần chi phí ra sao, và để agent tự chạy hằng tuần."
date: 2026-12-26 08:40:00 +0700
series: claude-managed-agents
part: 6
tags: [Claude, AI Agent, Chi phí]
---

Một agent chạy tốt trong lúc thử nghiệm chưa chắc chạy tốt khi có hàng trăm việc mỗi ngày. Lúc đó bạn sẽ gặp ba câu hỏi: chia việc thế nào, tốn bao nhiêu, và ai bấm nút chạy.

## Khi nào cần nhiều agent?

Một agent phải đọc 50 tài liệu sẽ làm đầy context của chính nó. Với multiagent, agent chính giao từng phần cho subagent. Mỗi subagent có context riêng và chỉ gửi báo cáo về, nên context của agent chính vẫn gọn.

Đổi lại, bạn trả tiền cho nhiều agent. Đừng dùng cho hỏi đáp từng câu, và đừng thêm một agent "kiểm tra lại" chỉ vì thấy yên tâm hơn.

```python
worker = client.beta.agents.create(
    name="Web researcher",
    description="Nghiên cứu nhanh, chi phí thấp, chỉ đọc. Giao cho nó một câu hỏi rõ ràng.",
    model="claude-haiku-5-5",
    system="Answer exactly the question you are given. Cite a source for every claim.",
    tools=[{
        "type": "agent_toolset_20260401",
        "default_config": {"enabled": False, "permission_policy": {"type": "auto"}},
        "configs": [
            {"name": name, "enabled": True}
            for name in ("read", "grep", "web_fetch", "web_search")
        ],
    }],
)

lead = client.beta.agents.create(
    name="Research lead",
    model="claude-opus-5-6",
    system="Plan the work. Delegate each reading-heavy question to Web researcher. "
           "Keep the final synthesis for yourself.",
    tools=[{"type": "agent_toolset_20260401"}],
    multiagent={
        "type": "multiagent_20261001",
        "subagents": {
            "type": "enabled",
            "inline_agents": {"type": "disabled"},
            "predefined_agents": [worker.id],
        },
        "workflows": {"type": "disabled"},
    },
)
```

Ở đây mô hình nhẹ làm phần đọc nhiều, mô hình mạnh giữ phần tổng hợp. Trường `description` của worker là thứ agent chính đọc để quyết định giao việc, nên hãy viết như mô tả công việc.

Hãy để ý hai dòng `disabled`. Theo mặc định, agent chính được **tự định nghĩa subagent mới** và tự khởi động *workflow*, tức một lượt chạy nhiều agent theo pha. Điều đó hữu ích với việc rất lớn, nhưng khi mới bắt đầu, tắt đi sẽ giúp bạn kiểm soát được ai làm gì và tốn bao nhiêu.

Các agent trong một session dùng chung sandbox, file và credential của vault. Chúng tách nhau về context, không tách nhau về quyền truy cập.

## Đặt trần chi phí

```python
session = client.beta.sessions.create(
    agent=lead.id,
    environment_id=ENVIRONMENT_ID,
    budget={"type": "limit", "max_list_cost": {"amount": "1000", "currency": "USD"}},
)
```

`amount` tính bằng **cent** và là chuỗi, nên `"1000"` là 10 USD. Nhầm chỗ này thì trần chi phí của bạn lệch 100 lần.

Trần này tính cả token, lượt tìm kiếm web (10 USD cho 1.000 lượt) và thời gian chạy (0,08 USD mỗi giờ). Khi chạm trần, session dừng ở `idle` với lý do `budget_reached` chứ không bị hủy. Nâng trần lên cao hơn mức đã tiêu thì công việc tự chạy tiếp.

Hai lưu ý:

- Việc kiểm tra diễn ra trước mỗi lần gọi mô hình, nên chi phí thật có thể vượt trần một chút.
- Nếu đã gỡ trần khỏi một session, bạn không đặt lại được. Muốn nới thì hãy đổi mức trần.

## Chạy theo lịch

Deployment gói agent, environment và lịch cron lại với nhau. Mỗi lần đến giờ, nó mở một session mới:

```python
deployment = client.beta.deployments.create(
    name="Weekly compliance scan",
    agent=lead.id,
    environment_id=ENVIRONMENT_ID,
    initial_events=[{
        "type": "user.message",
        "content": [{"type": "text", "text": "Run the weekly compliance scan."}],
    }],
    schedule={"type": "cron", "expression": "0 20 * * 5", "timezone": "Asia/Ho_Chi_Minh"},
    budget={"type": "limit", "max_list_cost": {"amount": "500", "currency": "USD"}},
)
print(deployment.schedule.upcoming_runs_at)
```

Hãy in `upcoming_runs_at` để chắc rằng lịch đúng ý. Giờ chạy thực tế có thể lệch tối đa 9 phút so với lịch. Trần chi phí ở đây áp dụng cho **từng lần chạy**, không phải tổng của tất cả các lần.

## Biết khi nào nó xong

Với việc chạy lâu, bạn không cần giữ stream mở. Đăng ký webhook trong Console, Anthropic sẽ gọi tới địa chỉ của bạn khi trạng thái thay đổi. Hãy xác minh chữ ký bằng `client.beta.webhooks.unwrap()` và truyền vào nội dung gốc của request, chưa qua bước phân tích JSON.

## Khi dữ liệu không được rời hệ thống

Nếu file và lệnh phải chạy trong hạ tầng của bạn, hãy tạo environment loại `self_hosted`. Vòng lặp agent vẫn ở phía Anthropic, còn một *worker* của bạn chủ động kết nối ra ngoài, nhận lệnh, chạy rồi trả kết quả. Bạn không phải mở cổng vào.

Nhớ rằng kết quả của tool vẫn được gửi cho mô hình. Self-hosted sandbox giữ nơi thực thi ở phía bạn, không có nghĩa là không dữ liệu nào đi ra ngoài.
