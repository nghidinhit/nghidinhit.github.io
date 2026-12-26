---
title: "Đặt câu hỏi cho Claude: bối cảnh là phần quan trọng nhất"
description: "Ba ví dụ trước và sau, ba kỹ thuật dễ dùng, và mười mẫu prompt cho học tập, đời sống."
date: 2026-12-26 08:58:00 +0700
series: claude-cho-nguoi-moi
part: 3
tags: [Claude, Prompt]
---

Hãy thử một phép kiểm tra: đưa prompt của bạn cho một người bạn. Nếu họ phải hỏi lại nhiều câu mới hiểu cần làm gì, thì Claude cũng đang thiếu chừng ấy thông tin.

Trong bài [Giao việc cho ChatGPT](/blog/viet-prompt-cho-cong-viec/), mình đã giới thiệu công thức năm thành phần cho việc văn phòng. Với Claude, nguyên tắc vẫn vậy. Bài này đi sâu vào thành phần có ảnh hưởng lớn nhất là **bối cảnh**, tức những gì AI không thể tự đoán: bạn là ai, làm cho ai, để làm gì.

## Ví dụ 1: học một khái niệm

Trước:

```text
Lãi kép là gì?
```

Sau:

```text
Mình 25 tuổi, mới đi làm, không rành tài chính. Giải thích "lãi kép" bằng ví dụ gửi tiết kiệm 5 triệu/tháng trong 10 năm. So sánh với lãi đơn. Dùng từ ngữ đơn giản, không công thức phức tạp, kết thúc bằng 3 bài học rút ra.
```

Câu đầu cho ra một định nghĩa giống sách giáo khoa. Câu sau nói rõ trình độ của bạn, nên lời giải thích sẽ vừa tầm. Các con số tính ra thì vẫn nên kiểm tra lại.

## Ví dụ 2: lên kế hoạch

Trước:

```text
Lên lịch trình du lịch Đà Nẵng.
```

Sau:

```text
Lên lịch trình Đà Nẵng 3 ngày 2 đêm cho gia đình 4 người (2 bé 5 và 8 tuổi), tháng 6. Ngân sách khoảng 15 triệu, không thuê xe tự lái. Ưu tiên biển, ăn hải sản, ít di chuyển xa. Trình bày dạng bảng: buổi, hoạt động, chi phí ước tính.
```

Chỉ riêng chi tiết "2 bé 5 và 8 tuổi" đã làm thay đổi cả lịch trình.

## Ví dụ 3: một email cụ thể

Trước:

```text
Viết email xin nghỉ phép.
```

Sau:

```text
Viết email gửi chị Hoa, trưởng phòng, xin nghỉ phép thứ Năm và thứ Sáu tuần sau để về quê dự đám cưới em trai. Công việc dở dang đã bàn giao cho anh Minh. Giọng lịch sự nhưng không quá trang trọng, dưới 120 chữ.
```

## Ba kỹ thuật dễ dùng

**Cho một mẫu.** "Viết 5 caption bán hàng theo phong cách câu này: 'Sáng nay trời se lạnh, một ly cacao nóng là đủ ấm lòng'."

**Chia nhỏ việc lớn.** Thay vì "viết cả cuốn sổ tay nhân viên", hãy xin dàn ý, rồi viết từng chương, rồi chỉnh sửa.

**Để Claude hỏi bạn.** Đây là cách hữu ích nhất khi bạn chưa biết phải cung cấp gì:

```text
Tôi muốn viết CV. Trước khi bắt đầu, hãy hỏi tôi những câu cần thiết để làm tốt việc này.
```

## Phản hồi cụ thể

Người dùng giỏi hiếm khi có kết quả hoàn hảo ngay lần đầu. Họ giỏi ở khâu phản hồi.

- Chưa giúp được gì: "Chưa hay, viết lại đi."
- Giúp được nhiều: "Đoạn mở đầu dài quá, rút còn 2 câu. Bỏ ý số 3. Giọng thân thiện hơn một chút."

Hãy nói cả phần bạn muốn giữ, để bản sau không làm mất nó.

## Mười mẫu để lưu lại

1. Giải thích [khái niệm] như cho người hoàn toàn mới, kèm 1 ví dụ đời thường.
2. Tóm tắt văn bản sau thành 5 ý chính: [dán văn bản]
3. Sửa lỗi chính tả, ngữ pháp, giữ nguyên ý: [văn bản]
4. Viết lại đoạn này cho [trang trọng / ngắn gọn / thân thiện] hơn.
5. Dịch sang [ngôn ngữ], giữ giọng văn tự nhiên như người bản xứ.
6. Đóng vai [nhà tuyển dụng], phỏng vấn thử tôi từng câu một.
7. So sánh [A] và [B] theo dạng bảng, kèm khuyến nghị.
8. Gợi ý 10 ý tưởng về [chủ đề], đánh dấu 3 ý khả thi nhất.
9. Lập kế hoạch [mục tiêu] trong [thời gian], chia theo tuần.
10. Tôi muốn [mục tiêu]. Hãy hỏi tôi những câu cần thiết trước khi bắt đầu.

## Bài tập

Viết lại ba câu sau, thêm bối cảnh của chính bạn, rồi so sánh kết quả: "Viết bài đăng Facebook bán hàng", "Làm sao để ngủ ngon?", "Lập kế hoạch học tiếng Anh".
