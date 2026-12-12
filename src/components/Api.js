import axios from "axios"; // Nhập thư viện Axios để thực hiện yêu cầu HTTP

// ===== CÔNG TẮC DEBUG =====
// false: dùng URL đúng
// true : cố tình dùng URL sai để gây lỗi 404 và luyện debug
const USE_WRONG_URL = false;

const CORRECT_URL = "https://jsonplaceholder.typicode.com/posts";
const WRONG_URL = "https://jsonplaceholder.typicode.com/postss"; // Thừa chữ "s" -> 404
const API_URL = USE_WRONG_URL ? WRONG_URL : CORRECT_URL;

// Xuất hàm fetchPosts để sử dụng ở file khác
export const fetchPosts = async () => {
  console.log("Fetching posts...", API_URL); // Ghi log để theo dõi quá trình gọi API
  try {
    const response = await axios.get(API_URL); // Gửi yêu cầu GET đến API
    console.log(
      "Posts fetched successfully:",
      response.data.length,
      "bài viết",
      response.data[0],
    ); // Ghi log dữ liệu nhận được
    return response.data; // Trả về dữ liệu bài viết
  } catch (error) {
    // Ghi log chi tiết để tìm nguyên nhân lỗi
    console.error("Error fetching posts:", error.message);
    console.error("Status code:", error.response?.status); // Ví dụ 404 = sai đường dẫn
    console.error("URL đã gọi:", error.config?.url);
    throw new Error("Không thể lấy danh sách bài viết"); // Ném ra lỗi với thông báo
  }
};
