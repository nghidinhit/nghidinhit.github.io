---
title: "Làm TikTok với Claude: dạy nó hiểu kênh và tìm ý tưởng"
description: "Mười lăm phút thiết lập một Project, rồi từ đó có trụ cột nội dung, 30 ý tưởng và cách chọn ý đáng quay."
date: 2026-12-26 08:50:00 +0700
series: tiktok-voi-claude
part: 1
tags: [Claude, TikTok, Sáng tạo nội dung]
---

Claude không quay, không dựng, không tạo giọng đọc và không đăng video thay bạn. Nó cũng không biết hôm nay TikTok đang có trend gì. Vậy dùng nó làm gì? Để nghĩ: tìm ý tưởng, viết hook, viết kịch bản, lên kế hoạch quay, đọc số liệu.

Chuỗi này đi theo quy trình sáu bước: chuẩn bị, ý tưởng, kịch bản, quay và dựng, đăng, tối ưu. Bước cuối cho dữ liệu để quay lại bước hai. Ví dụ xuyên suốt là một kênh giả định, @bep_nha_minh, chuyên nấu ăn tiết kiệm cho sinh viên.

## Viết hồ sơ kênh

Nếu mỗi lần hỏi bạn lại phải kể kênh mình là gì, câu trả lời sẽ lúc này lúc khác. Hãy viết một lần:

```text
Kênh: @bep_nha_minh (nấu ăn tiết kiệm)
Mục tiêu: 100K follow trong 6 tháng, bán khóa học nấu ăn
Khán giả: sinh viên, người mới đi làm 18–28 tuổi, sống một mình, ít thời gian, ngân sách 50K/bữa
Nỗi đau: lười nấu, sợ tốn tiền, ăn ngoài chán
Giọng điệu: vui, gần gũi, xưng "mình – các bạn", hay dùng câu cảm thán, không nói giọng chuyên gia
Định dạng mạnh nhất: video 30–45s, quay từ trên xuống
Tránh: chê bai món ăn vùng miền, quảng cáo lộ liễu
```

Trên claude.ai, tạo một Project cho kênh, rồi tải hồ sơ này lên cùng 3–5 kịch bản tốt nhất bạn từng làm. Thêm một file "Nhật ký bài học", lúc đầu để trống. Bài 4 sẽ cho thấy vì sao cần nó.

## Hướng dẫn cho trợ lý

Dán đoạn sau vào phần hướng dẫn của Project:

```text
Bạn là trợ lý nội dung TikTok cho kênh được mô tả trong tài liệu "Hồ sơ kênh".
Khi làm việc:
1. Luôn viết cho đúng khán giả và giọng điệu trong hồ sơ kênh.
2. Viết tiếng Việt văn nói, câu ngắn, như người thật đang nói chuyện.
3. Mọi kịch bản phải có hook trong 3 giây đầu và một CTA ở cuối.
4. Khi đưa nhiều phương án, đánh số để mình dễ chọn.
5. Nếu thiếu thông tin quan trọng (sản phẩm, độ dài, mục tiêu), hỏi lại tối đa 3 câu trước khi viết.
6. Không bịa số liệu, giá cả hay nghiên cứu. Nếu cần số liệu, ghi rõ [CẦN KIỂM TRA].
7. Tham khảo "Nhật ký bài học" để tránh lặp lại điều đã không hiệu quả.
```

Quy tắc 5 và 6 đáng giữ nhất: chúng khiến Claude hỏi thay vì đoán, và đánh dấu chỗ bạn phải tự kiểm tra.

## Trụ cột nội dung

Trụ cột là nhóm chủ đề lặp lại, giúp khán giả biết kênh nói về gì và giúp bạn đỡ bí đề. Ba đến năm trụ cột là vừa:

| Trụ cột | Ví dụ |
|---|---|
| Hướng dẫn | Món 50K, nấu trong 10 phút |
| Mẹo | Bảo quản rau 1 tuần không héo |
| Thử thách | 7 ngày ăn chỉ với 300K |
| Hậu trường | Đi chợ cùng mình |
| Phản hồi | Trả lời bình luận của các bạn |

```text
Dựa vào hồ sơ kênh, đề xuất 5 trụ cột nội dung. Với mỗi trụ cột, cho biết: mục đích (thu hút, tạo tin tưởng, hay bán hàng), tỷ lệ nên đăng (%), và 3 ví dụ tiêu đề video.
```

## Xin 30 ý tưởng, giữ lại vài ý

```text
Đề xuất 30 ý tưởng video TikTok cho kênh của mình, chia đều cho 5 trụ cột.
Trình bày dạng bảng: # | Trụ cột | Tiêu đề video | Góc nhìn độc đáo | Hook gợi ý
Yêu cầu:
- Mỗi ý tưởng quay được bằng điện thoại, trong 1 buổi.
- Ít nhất 10 ý tưởng có yếu tố bất ngờ hoặc gây tranh luận nhẹ.
- Tránh ý tưởng chung chung như "5 mẹo nấu ăn".
```

Xin nhiều là có chủ ý, vì vài ý đầu thường là những ý ai cũng nghĩ ra. Cột "góc nhìn độc đáo" buộc Claude phải nói rõ mỗi ý khác gì, còn yêu cầu "quay trong 1 buổi" giữ cho ý tưởng khả thi.

Tiếp theo, nhờ nó chấm điểm:

```text
Chấm điểm 30 ý tưởng trên theo thang 1–5 cho 3 tiêu chí: hấp dẫn với khán giả mục tiêu, dễ quay, hợp với kênh. Sắp xếp từ cao đến thấp. Giải thích ngắn cho top 5.
```

Điểm này chỉ giúp bạn lọc nhanh. Nếu thấy sai, hãy hỏi vì sao nó chấm như vậy, rồi tự quyết định, vì bạn hiểu khán giả của mình hơn.

## Series và trend

**Series** cho người xem lý do để quay lại. Với ý "7 ngày ăn với 300K", hãy yêu cầu mỗi tập có số thứ tự, một câu tóm tắt và một câu kết gợi tò mò cho tập sau.

**Trend** thì bạn phải tự tìm trên TikTok, rồi mô tả hoặc chụp màn hình cho Claude:

```text
Đang có trend sau trên TikTok: "[mô tả: định dạng, cấu trúc, câu nói, cách quay]"
Đề xuất 5 cách chuyển thể cho kênh của mình: giữ cấu trúc nhận diện của trend, nội dung hoàn toàn của mình, không sao chép lời thoại của video gốc. Xếp hạng theo mức độ phù hợp.
```

Trước khi quay, kiểm tra xem trend còn hot không và âm thanh có được phép dùng không.

Bây giờ bạn đã có một ý tưởng tốt. Bài sau biến nó thành kịch bản 30 giây.
