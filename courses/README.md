# Tài liệu khóa học

Mục "Khóa học" trên trang chủ được tạo tự động từ `courses.json`.

## Thêm một tài liệu mới
1. Chép file (`.html`, `.pdf`, …) vào thư mục `courses/` này.
2. Thêm một mục vào `courses.json`:
   ```json
   {
     "file": "ten-file.html",
     "title": "Tên khóa học",
     "desc": "Mô tả ngắn",
     "icon": "📘",
     "type": "Slide",
     "level": "Cơ bản",
     "tags": ["Claude"]
   }
   ```
   `file` cũng có thể là một đường link đầy đủ (https://…), ví dụ Google Drive.
3. Commit và push. GitHub Pages cập nhật sau khoảng 1 phút.
