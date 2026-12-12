# Lab 9 - Bài 2: Nhật ký debug API

## 1. Cố tình gây lỗi

- Trong `src/components/Api.js`, đổi `USE_WRONG_URL = true`.
- URL được gọi: `https://jsonplaceholder.typicode.com/postss` (thừa chữ "s").

## 2. Hiện tượng

- Màn hình hiện "Đang tải dữ liệu..." rồi báo: **Không thể lấy danh sách bài viết**.
- Danh sách bài viết không hiển thị.

## 3. Các bước debug

1. Mở Console (F12 trên web, hoặc terminal Expo khi chạy điện thoại).
2. Thấy log `Fetching posts... https://jsonplaceholder.typicode.com/postss` -> request đã được gửi.
3. Thấy log lỗi:
   - `Error fetching posts: Request failed with status code 404`
   - `Status code: 404`
   - `URL đã gọi: https://jsonplaceholder.typicode.com/postss`
4. Phân tích: mã **404 = Not Found**, tức server không có đường dẫn này.
   Lỗi không phải do mạng hay code giao diện mà do **URL sai**.
5. Kiểm tra lại URL trong `Api.js`: `postss` sai, đúng phải là `posts`.
6. (Kiểm chứng) Mở URL đúng trên trình duyệt: https://jsonplaceholder.typicode.com/posts -> trả về JSON.

## 4. Sửa lỗi

- Đổi lại `USE_WRONG_URL = false`, lưu file, bấm "Thử lại".
- Log: `Posts fetched successfully: 100 bài viết {...}` -> danh sách hiển thị bình thường.

## 5. Kiểm tra chức năng chi tiết

- Bấm vào 1 bài viết -> log `Post selected: {...}` -> mở màn hình "Chi tiết bài viết" hiển thị tiêu đề và nội dung.
