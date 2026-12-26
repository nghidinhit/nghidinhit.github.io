# Viết bài mới

1. Tạo file `_posts/NĂM-THÁNG-NGÀY-ten-bai.md`, ví dụ `_posts/2027-01-05-token-la-gi.md`.
   Bài sẽ có địa chỉ `/blog/token-la-gi/`. Tên file dùng chữ không dấu, nối bằng dấu gạch ngang.
2. Mở đầu file bằng phần thông tin:

   ```yaml
   ---
   title: "Token là gì?"
   description: "Một hai câu tóm tắt, hiện ở trang danh sách và khi chia sẻ."
   date: 2027-01-05
   tags: [LLM, Python]
   series: llm-agent   # bỏ dòng này và dòng part nếu là bài lẻ
   part: 2
   image: /assets/posts/token-la-gi/hinh.png   # không bắt buộc
   math: true          # chỉ cần khi có công thức
   ---
   ```
3. Viết nội dung bằng Markdown. Mục lục tự tạo từ các tiêu đề `##` và `###`.
4. Commit và push lên `master`. Bài hiện sau khoảng 1 phút.

Bài có ngày ở tương lai sẽ **không** hiện, và cũng không tự hiện khi đến ngày: cần push lại.

## Công thức, code, hình

- Công thức luôn dùng hai dấu đô la: `$$x_i$$` trong câu, hoặc đặt riêng một đoạn để hiện giữa dòng.
- Code đặt giữa ba dấu huyền kèm tên ngôn ngữ, ví dụ ` ```python `.
- Code có `{{ }}` hoặc `{% %}` phải đặt giữa `{% raw %}` và `{% endraw %}`.
- Hình đặt trong `assets/posts/ten-bai/`. Chú thích là dòng in nghiêng ngay dưới hình:

  ```markdown
  ![Mô tả hình](/assets/posts/ten-bai/hinh.png)
  *Chú thích hình.*
  ```

## Thêm chặng vào lộ trình

Thêm một mục vào `_data/series.yml`, rồi dùng `id` đó ở dòng `series` của bài. Thứ tự trong file này là thứ tự hiện ở trang Lộ trình và danh sách bên trái. Dòng `next` cho biết học xong chặng này thì gợi ý chặng nào.

Để thêm bài vào một chặng, chỉ cần ghi `series` và `part` trong bài mới: lộ trình, số bài và nút bài trước/sau tự cập nhật.

Trang Blog xếp theo ngày giờ đăng, mới nhất ở trên. Nếu đăng nhiều bài cùng ngày, ghi thêm giờ để có thứ tự mong muốn: `date: 2027-01-05 09:00:00 +0700`. Giờ này phải đã qua thì bài mới hiện.

## Bật bình luận

1. Trên GitHub, vào Settings của repo và bật Discussions.
2. Cài app tại https://github.com/apps/giscus cho repo này.
3. Mở https://giscus.app/vi, nhập tên repo, chọn danh mục, rồi chép `repo_id`, `category`, `category_id` vào `_config.yml`.

## Xem thử trên máy

Cần Ruby 3.3: `bundle install`, sau đó `bundle exec jekyll serve` và mở http://localhost:4000.
