---
title: "Giao việc cho ChatGPT: công thức 5 thành phần"
description: "Vì sao cùng một việc mà người này nhận được bản dùng ngay, người kia nhận về vài câu chung chung."
date: 2026-12-26 08:53:00 +0700
series: chatgpt-van-phong
part: 2
tags: [ChatGPT, Prompt]
---

Nếu sếp chỉ nói "viết cho anh cái email", bạn có viết đúng ý không? Chắc bạn sẽ phải hỏi lại: gửi ai, về việc gì, giọng thế nào. ChatGPT thường không hỏi. Nó tự đoán, và đó là lý do kết quả hay bị chung chung.

*Prompt* là lời giao việc bạn gửi cho AI. Hãy viết nó như đang giao việc cho một nhân viên mới rất giỏi nhưng chưa biết gì về công ty bạn.

## Năm thành phần

| Thành phần | Câu hỏi cần trả lời |
|---|---|
| Vai trò | AI đóng vai ai? |
| Nhiệm vụ | Cần làm gì, cụ thể? |
| Bối cảnh | Cho ai, vì sao, dựa trên thông tin nào? |
| Định dạng | Bảng hay gạch đầu dòng, dài bao nhiêu? |
| Giọng văn | Trang trọng, thân thiện, ấm áp? |

Ghép lại thành một prompt:

```text
Bạn là chuyên viên nhân sự. Hãy viết thông báo về lịch nghỉ Tết 2027 gửi toàn thể nhân viên, công ty nghỉ từ [ngày] đến [ngày]. Trình bày dưới 150 chữ, có 3 gạch đầu dòng, giọng ấm áp, chuyên nghiệp.
```

Không phải lúc nào cũng cần đủ năm phần. Việc càng quan trọng thì càng nên viết đủ.

## Cùng một việc, hai cách hỏi

Cách thứ nhất:

```text
Viết bài giới thiệu sản phẩm.
```

Cách thứ hai:

```text
Bạn là chuyên viên marketing. Viết bài đăng Facebook giới thiệu bình giữ nhiệt [tên sản phẩm] cho dân văn phòng 25–35 tuổi. Điểm nổi bật: giữ nóng 12 giờ, nắp chống tràn, giá [...]. Khoảng 120 chữ, giọng trẻ trung, kết thúc bằng lời kêu gọi đặt hàng và 3 hashtag.
```

Với cách đầu, ChatGPT phải tự bịa ra sản phẩm và khách hàng. Với cách sau, bạn chỉ còn phải chỉnh câu chữ.

## Đưa mẫu khi khó diễn tả

Giọng văn là thứ rất khó tả bằng lời. Thay vì viết "thân mật nhưng vẫn lịch sự", hãy đưa một câu mẫu:

```text
Viết lời cảm ơn khách hàng theo phong cách mẫu sau:
"Cảm ơn chị Lan đã tin chọn chúng tôi suốt 3 năm qua. Hẹn gặp chị ở mùa sale tới nhé!"
Khách: anh Minh, mua hàng lần đầu, đơn văn phòng phẩm.
```

ChatGPT sẽ bắt chước được cả độ dài lẫn cách xưng hô.

## Hỏi tiếp thay vì hỏi lại từ đầu

Bản đầu tiên hiếm khi vừa ý ngay. Bạn cứ yêu cầu sửa từng điểm:

- "Ngắn lại, còn khoảng 80 chữ."
- "Trang trọng hơn, bỏ biểu tượng cảm xúc."
- "Thêm một câu xin lỗi vì giao hàng chậm."
- "Gợi ý 3 tiêu đề email để tôi chọn."

Nếu câu trả lời lạc đề, sửa lại tin nhắn trước đó sẽ nhanh hơn là tranh luận tiếp. Còn khi chuyển sang việc khác, hãy mở cuộc trò chuyện mới, vì trò chuyện quá dài dễ làm AI bỏ sót yêu cầu ban đầu.

## Ba câu cứu bạn khi bí

**Khi chưa biết phải cung cấp gì:** "Trước khi làm, hãy hỏi tôi tối đa 5 câu để hiểu rõ yêu cầu."

**Khi kết quả quan trọng:** "Đọc lại câu trả lời: chỗ nào có thể sai, thiếu hoặc chưa rõ?"

**Khi cần góc nhìn khác:** "Đóng vai sếp khó tính, chỉ ra 3 điểm yếu của kế hoạch này."

Câu thứ hai giúp phát hiện lỗi, nhưng không thay được việc bạn tự kiểm chứng.

## Khỏi phải giới thiệu lại mỗi lần

Trong phần cài đặt cá nhân hóa, bạn có thể ghi sẵn vài dòng về mình để áp dụng cho các cuộc trò chuyện mới:

```text
Tôi là trưởng nhóm kinh doanh tại Hà Nội. Luôn trả lời bằng tiếng Việt, ngắn gọn, ưu tiên gạch đầu dòng.
```

ChatGPT cũng có bộ nhớ, tức là tự ghi lại điều bạn chia sẻ. Bạn xem, xóa hoặc tắt được trong cài đặt. Đừng để thông tin nhạy cảm ở cả hai chỗ này.

## Thử ngay

Hãy viết lại ba prompt sau rồi so sánh kết quả với bản gốc:

1. "Viết email xin nghỉ phép." Gợi ý: gửi ai, nghỉ mấy ngày, lý do, ai làm thay.
2. "Tóm tắt cuộc họp." Gợi ý: dán nội dung, tóm cho ai đọc, trình bày việc cần làm thế nào.
3. "Cho tôi ý tưởng quà Tết." Gợi ý: tặng ai, ngân sách, số lượng, hình ảnh công ty.

Và đây là khung để lưu lại:

```text
Bạn là [vai trò].
Hãy [nhiệm vụ] cho [người đọc].
Bối cảnh: [thông tin nền, dữ liệu].
Trình bày: [định dạng, độ dài], giọng [giọng văn].
Nếu thiếu thông tin, hãy hỏi tôi trước.
```
