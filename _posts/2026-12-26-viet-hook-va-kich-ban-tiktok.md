---
title: "Viết hook và kịch bản 30 giây nghe như người thật"
description: "Sáu dạng hook, khung kịch bản theo độ dài, một ví dụ hoàn chỉnh và cách bỏ \"mùi AI\" khỏi lời thoại."
date: 2026-12-26 08:49:00 +0700
series: tiktok-voi-claude
part: 2
tags: [Claude, TikTok, Kịch bản]
---

Người xem quyết định lướt hay ở lại trong vài giây đầu. Vì vậy hãy viết hook trước, kịch bản sau.

## Sáu dạng hook

| Dạng | Ví dụ |
|---|---|
| Câu hỏi | "Bạn có biết mình đang rửa rau sai cách?" |
| Ngược đời | "Đừng mua thêm gia vị nào nữa, trước khi xem video này." |
| Con số cụ thể | "Bữa tối 4 người chỉ 47.000 đồng." |
| Gọi đúng người | "Nếu bạn là sinh viên ở trọ, xem ngay video này." |
| Bắt đầu từ kết quả | Cho thấy món hoàn thành trước, rồi mới hướng dẫn |
| Mở đầu câu chuyện | "Hôm qua mình suýt bị chủ trọ đuổi vì món này…" |

Một hook có ba lớp cùng lúc: lời nói, chữ trên màn hình và hình ảnh. Hãy yêu cầu đủ cả ba:

```text
Chủ đề video: "[chủ đề]"
Viết 10 hook, mỗi hook ghi rõ dạng (câu hỏi, ngược đời, con số, gọi đúng người, bắt đầu từ kết quả, câu chuyện):
1. Lời nói (đọc dưới 3 giây, tối đa 12 chữ)
2. Chữ trên màn hình (tối đa 6 chữ)
3. Hình ảnh mở đầu
4. Vì sao nó khiến người xem dừng lướt
Sau đó chọn 3 hook mạnh nhất cho khán giả của mình.
```

Hook gây sốc phải đúng với nội dung. Nếu video không trả lời điều hook đã hứa, người xem sẽ bỏ đi và khó quay lại.

## Tính số chữ trước khi viết

Lỗi hay gặp nhất là lời thoại quá dài. Ước lượng nhanh: người Việt nói khoảng 2,5–3 chữ mỗi giây.

| Độ dài | Số chữ | Cấu trúc |
|---|---|---|
| 15 giây | ~40 | Hook, một ý duy nhất, kết |
| 30 giây | ~80 | Hook, bối cảnh, 2–3 bước, kết quả và CTA |
| 60 giây | ~160 | Hook, hứa hẹn giá trị, nội dung, tổng kết và CTA |

Với video dài, cứ 10–15 giây nên có một *hook phụ*, tức câu giữ chân giữa chừng như "nhưng bước 3 mới là bí quyết".

## Prompt viết kịch bản

```text
Viết kịch bản TikTok [30] giây cho ý tưởng: "[tiêu đề]"
Dùng hook: "[hook đã chọn]"
Trình bày dạng bảng: Thời gian | Lời thoại | Chữ trên màn hình | Hình ảnh, hành động | Âm thanh
Yêu cầu:
- Tổng lời thoại khoảng [80] chữ, văn nói tự nhiên, câu ngắn.
- Có ít nhất 1 hook phụ ở giữa video.
- Kết thúc bằng CTA phù hợp mục tiêu: [follow / bình luận / mua hàng].
- Chữ trên màn hình tối đa 6 chữ mỗi cảnh.
- Cuối cùng, liệt kê đạo cụ cần chuẩn bị.
```

## Ví dụ: "Mì gói 3 cấp độ"

| Giây | Lời thoại | Chữ màn hình | Hình ảnh |
|---|---|---|---|
| 0–3 | Cùng một gói mì, nhưng 3 cấp độ khác nhau một trời một vực! | Mì gói 8K vs 50K | 3 tô mì xếp hàng |
| 3–10 | Cấp 1: chuẩn sinh viên. Đập thêm quả trứng, xong! | Cấp 1 · 8K | Quay từ trên xuống |
| 10–18 | Cấp 2: thêm cải, xúc xích. Nhưng khoan, cấp 3 mới là đỉnh… | Cấp 2 · 20K | Thả topping, quay chậm |
| 18–26 | Cấp 3: nước dùng xương, trứng lòng đào, hành phi. Ăn như nhà hàng! | Cấp 3 · 50K | Cận cảnh sợi mì |
| 26–30 | Bạn chọn cấp mấy? Comment cho mình biết nha! | Cấp mấy? | Nhìn camera, chỉ xuống |

Câu "nhưng khoan, cấp 3 mới là đỉnh" chính là hook phụ, đặt đúng lúc người xem bắt đầu muốn lướt.

## Bỏ "mùi AI"

Bản nháp thường giống văn viết:

> "Trong video ngày hôm nay, chúng ta sẽ cùng nhau khám phá một công thức nấu mì vô cùng đơn giản nhưng không kém phần hấp dẫn."

Trong khi bạn muốn nói thế này:

> "Có 10 phút với 20 nghìn? Làm ngay tô mì này. Rẻ mà ngon thiệt sự luôn!"

```text
Viết lại lời thoại theo văn nói của người Việt [20–25 tuổi, miền Nam]:
- Câu ngắn, tối đa 12 chữ mỗi câu.
- Bỏ các cụm "vô cùng", "không kém phần", "cùng nhau khám phá".
- Thêm 1–2 từ cảm thán tự nhiên.
```

Rồi đọc to lên. Câu nào vấp thì sửa bằng chính cách bạn hay nói.

## Để Claude làm người xem khó tính

```text
Đóng vai một người xem 22 tuổi đang lướt TikTok lúc 11 giờ đêm. Đọc kịch bản trên và cho biết:
1. Ở giây nào bạn có thể lướt đi? Vì sao?
2. Câu nào nghe giả, giống quảng cáo?
3. Bạn có muốn bình luận không? Về gì?
Sau đó đề xuất bản sửa.
```

Khi chỉnh, mỗi lượt chỉ đổi một thứ: "hook gắt hơn", "bớt giọng quảng cáo", "ngắn lại còn 15 giây". Như vậy bạn mới biết thay đổi nào có tác dụng.

Kịch bản xong khi bạn đọc to vừa thời lượng, nghe như chính mình đang nói, và có đủ hook, hook phụ, CTA. Bài sau sẽ quay nó.
