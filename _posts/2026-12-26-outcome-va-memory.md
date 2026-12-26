---
title: "Khi nào thì agent xong việc? File, Outcome và Memory"
description: "Đưa dữ liệu vào, lấy kết quả ra, chấm theo rubric và nhớ lại những gì đã học ở phiên trước."
date: 2026-12-26 08:41:00 +0700
series: claude-managed-agents
part: 5
tags: [Claude, AI Agent, Python]
---

Khi giao cho agent một báo cáo, có hai điều dễ làm bạn thất vọng: nó dừng khi báo cáo còn thiếu, và tuần sau nó quên hết những gì bạn đã góp ý. Bài này nói về Outcome và Memory, hai tính năng dành cho hai chuyện đó. Trước hết là cách đưa file vào và lấy ra.

## File vào, file ra

```python
with open("data.csv", "rb") as f:
    uploaded = client.beta.files.upload(file=f)

session = client.beta.sessions.create(
    agent=AGENT_ID,
    environment_id=ENVIRONMENT_ID,
    resources=[{"type": "file", "file_id": uploaded.id, "mount_path": "/data.csv"}],
)
```

Trong sandbox, file nằm ở `/mnt/session/uploads/data.csv`, không phải `/data.csv`. Hãy ghi đường dẫn đầy đủ khi giao việc.

Agent ghi kết quả vào `/mnt/session/outputs/`, bạn tải về như sau:

```python
files = client.beta.files.list(
    scope_id=session.id,
    betas=["managed-agents-2026-04-01"],
)
for f in files.data:
    client.beta.files.download(f.id).write_to_file(f.filename)
```

File có thể xuất hiện chậm vài giây sau khi session dừng. Nếu danh sách trống, hãy chờ một chút rồi thử lại.

## Outcome: định nghĩa thế nào là xong

Với `user.message`, agent tự quyết định khi nào đủ tốt. Với `user.define_outcome`, bạn đưa ra một rubric. Một bộ chấm riêng, có context độc lập với agent, sẽ đối chiếu sản phẩm với từng tiêu chí rồi trả lại những chỗ chưa đạt. Agent sửa và nộp lại.

```python
RUBRIC = """# Tiêu chí báo cáo
- Có đúng một file report.md trong /mnt/session/outputs/
- Mỗi nhận định đều có đường dẫn nguồn
- Có bảng tổng hợp, mỗi đối thủ một dòng
- Không còn chỗ trống, TODO hay nội dung giữ chỗ
"""

client.beta.sessions.events.send(session_id=session.id, events=[{
    "type": "user.define_outcome",
    "description": "Viết báo cáo so sánh giá của các đối thủ vào report.md",
    "rubric": {"type": "text", "content": RUBRIC},
    "max_iterations": 5,
}])
```

`max_iterations` mặc định là 3, tối đa 20. Sau mỗi vòng bạn nhận sự kiện `span.outcome_evaluation_end` với kết quả:

| Kết quả | Ý nghĩa |
|---|---|
| `satisfied` | Đạt, session dừng |
| `needs_revision` | Chưa đạt, làm thêm một vòng |
| `max_iterations_reached` | Hết số vòng cho phép |
| `failed` | Không chấm được, ví dụ rubric mâu thuẫn với nhiệm vụ |

### Viết rubric tốt

Tiêu chí tốt là tiêu chí mà hai người khác nhau sẽ chấm giống nhau.

- Khó chấm: "Dữ liệu trông ổn."
- Dễ chấm: "CSV có cột `price` dạng số, không có ô trống."

Rubric cũng không đảm bảo sự thật. "Có đường dẫn nguồn" không có nghĩa là nguồn nói đúng điều đó. Hãy dùng Outcome cho sản phẩm kiểm chứng được như báo cáo, file, bộ dữ liệu. Với hội thoại hay hỏi đáp thì nó chỉ làm tốn thêm chi phí.

## Memory: nhớ qua nhiều phiên

Mỗi session mới bắt đầu từ con số không. Memory store là một tập tài liệu nhỏ tồn tại lâu dài, được gắn vào sandbox như một thư mục:

```python
store = client.beta.memory_stores.create(
    name="User Preferences",
    description="Sở thích của từng người dùng và bối cảnh dự án.",
)

session = client.beta.sessions.create(
    agent=AGENT_ID,
    environment_id=ENVIRONMENT_ID,
    resources=[{
        "type": "memory_store",
        "memory_store_id": store.id,
        "access": "read_write",
        "instructions": "Đọc trước khi bắt đầu bất kỳ việc gì.",
    }],
)
```

Agent đọc và ghi bằng tool file thông thường, trong thư mục `/mnt/memory/`. Trường `description` là viết cho mô hình đọc, nên hãy nói rõ trong đó có gì. Mỗi session gắn được tối đa 8 store, mỗi tài liệu tối đa 100 kB. Nên chia thành nhiều file nhỏ theo chủ đề.

### Hai điều cần cẩn thận

**Không lưu bí mật trong memory.** Nội dung ở đây sẽ được đọc lại ở các phiên sau. Bí mật phải nằm trong [vault](/blog/vault-va-skills/).

**Cẩn thận với quyền ghi.** Nếu agent xử lý dữ liệu không tin cậy, một chỉ dẫn độc hại có thể được ghi vào memory và ảnh hưởng tới mọi phiên sau. Khi agent chỉ cần tham khảo, hãy đặt `access` là `read_only`.

**Bài tập:** ở phiên 1, nhờ agent ghi lại rằng bạn thích báo cáo ngắn dạng bảng. Mở phiên 2 với cùng store, giao một báo cáo mới và xem nó có làm theo không.
