---
title: "Mô hình ngôn ngữ chọn từ tiếp theo như thế nào?"
description: "Từ điểm số thô đến một từ cụ thể: softmax, temperature và top-p, giải thích bằng một ví dụ nhỏ và vài chục dòng Python."
date: 2026-12-26 08:46:00 +0700
series: llm-agent
part: 1
tags: [LLM, Python]
image: /assets/posts/chon-tu-tiep-theo/temperature.png
math: true
---

Hỏi chatbot cùng một câu hai lần, bạn có thể nhận được hai câu trả lời khác nhau. Lý do nằm ở bước cuối cùng của mô hình ngôn ngữ: chọn từ tiếp theo.

Bài này đi qua bước đó bằng một ví dụ nhỏ, chỉ cần Python và không cần cài thêm thư viện.

> Thật ra mô hình làm việc với *token*, có thể là một từ, một phần của từ hoặc dấu câu. Để dễ đọc, bài này coi mỗi token là một từ.

## Mô hình trả về điểm số, không phải từ

Giả sử câu đang viết dở là "Trời hôm nay rất…". Mô hình chấm cho mỗi từ trong bộ từ vựng một điểm số, gọi là *logit*. Điểm càng cao thì từ đó càng hợp với ngữ cảnh.

Đây là điểm của sáu từ, do mình tự đặt để minh họa:

| Từ | Logit |
|---|---|
| đẹp | 3,2 |
| nóng | 2,9 |
| lạnh | 2,5 |
| xanh | 1,6 |
| buồn | 0,9 |
| ngon | −0,8 |

Mô hình thật làm đúng việc này, nhưng với hàng chục nghìn token trở lên.

## Từ điểm số đến xác suất

Để chọn ngẫu nhiên theo điểm, ta cần đổi điểm thành xác suất: các số dương có tổng bằng 1. Hàm softmax làm việc đó:

$$
p_i = \frac{e^{z_i / T}}{\sum_{j=1}^{V} e^{z_j / T}}
$$

Trong đó $$z_i$$ là logit của từ thứ $$i$$, $$V$$ là số từ trong bộ từ vựng, còn $$T > 0$$ là *temperature*.

```python
import math

logits = {
    "đẹp": 3.2, "nóng": 2.9, "lạnh": 2.5,
    "xanh": 1.6, "buồn": 0.9, "ngon": -0.8,
}

def softmax(logits, T=1.0):
    m = max(logits.values())  # trừ đi giá trị lớn nhất để tránh tràn số
    e = {w: math.exp((z - m) / T) for w, z in logits.items()}
    total = sum(e.values())
    return {w: v / total for w, v in e.items()}

for T in (0.5, 1.0, 2.0):
    p = softmax(logits, T)
    print(f"T={T}:", "  ".join(f"{w} {v:.1%}" for w, v in p.items()))
```

Kết quả:

```text
T=0.5: đẹp 54.2%  nóng 29.7%  lạnh 13.4%  xanh 2.2%  buồn 0.5%  ngon 0.0%
T=1.0: đẹp 39.1%  nóng 29.0%  lạnh 19.4%  xanh 7.9%  buồn 3.9%  ngon 0.7%
T=2.0: đẹp 28.8%  nóng 24.8%  lạnh 20.3%  xanh 13.0%  buồn 9.1%  ngon 3.9%
```

## Temperature thay đổi điều gì?

Temperature không đổi thứ hạng của các từ, chỉ đổi khoảng cách giữa chúng.

![Ba biểu đồ xác suất của sáu từ ở T bằng 0,5; 1 và 2. T càng lớn, các cột càng gần nhau.](/assets/posts/chon-tu-tiep-theo/temperature.svg)
*Cùng một bộ điểm, ba giá trị temperature.*

- **T nhỏ:** xác suất dồn vào vài từ đứng đầu, nên câu trả lời ổn định hơn. Khi $$T$$ tiến về 0, mô hình luôn chọn từ có điểm cao nhất.
- **T lớn:** các từ gần ngang nhau hơn, nên câu chữ đa dạng hơn nhưng cũng dễ chọn phải từ không hợp.

## Bỏ bớt từ khó xảy ra bằng top-p

Từ "ngon" có xác suất thấp, nhưng nếu lấy mẫu đủ nhiều lần thì vẫn có lúc nó được chọn. Top-p xử lý việc này: xếp các từ theo xác suất giảm dần, giữ lại nhóm nhỏ nhất có tổng xác suất đạt ít nhất $$p$$, rồi chỉ chọn trong nhóm đó.

```python
import random

def sample(probs, top_p=1.0):
    kept, total = [], 0.0
    for w, p in sorted(probs.items(), key=lambda x: -x[1]):
        kept.append((w, p))
        total += p
        if total >= top_p:
            break
    words, weights = zip(*kept)
    return random.choices(words, weights)[0]

random.seed(0)
p = softmax(logits, T=1.0)
print("top_p=1.0:", [sample(p) for _ in range(8)])
print("top_p=0.8:", [sample(p, top_p=0.8) for _ in range(8)])
```

Đoạn này chạy tiếp ngay sau đoạn trên và in ra:

```text
top_p=1.0: ['lạnh', 'lạnh', 'nóng', 'đẹp', 'nóng', 'nóng', 'lạnh', 'đẹp']
top_p=0.8: ['nóng', 'nóng', 'lạnh', 'nóng', 'đẹp', 'nóng', 'nóng', 'đẹp']
```

Với `top_p=0.8`, chỉ còn "đẹp", "nóng" và "lạnh" có thể được chọn.

## Nên đặt bao nhiêu?

Không có con số đúng cho mọi trường hợp, nhưng có thể bắt đầu như sau rồi thử trên dữ liệu của bạn:

- **Trích xuất thông tin, phân loại, gọi công cụ:** temperature thấp, gần 0.
- **Viết sáng tạo, gợi ý ý tưởng:** temperature cao hơn, khoảng 0,7 đến 1.

Nên chỉnh từng tham số một, vì temperature và top-p cùng ảnh hưởng đến độ đa dạng. Một số API không cho đổi các tham số này, nên hãy xem tài liệu của mô hình bạn dùng.

## Tóm lại

Mô hình chấm điểm, softmax đổi điểm thành xác suất, rồi một từ được chọn theo xác suất đó. Từ vừa chọn được nối vào câu và quá trình lặp lại cho đến khi câu trả lời kết thúc.
