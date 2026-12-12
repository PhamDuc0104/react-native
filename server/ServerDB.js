const express = require("express"); // Import thư viện Express
const mongoose = require("mongoose"); // Import Mongoose để làm việc với MongoDB
const cors = require("cors"); // Cho phép yêu cầu từ các nguồn khác
const bodyParser = require("body-parser"); // Phân tích dữ liệu từ request
require("dotenv").config(); // Đọc biến môi trường từ file .env (nếu có)

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/lab9";

// Kết nối MongoDB (database lab9)
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Định nghĩa schema và model cho bạn bè
const friendSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Tên bạn bè
  phone: { type: String, required: true }, // Số điện thoại
  email: { type: String, required: true }, // Địa chỉ email
  avatar: { type: String, required: true }, // URL ảnh đại diện
});

const Friend = mongoose.model("Friend", friendSchema); // Collection "friends"

// Thoát các ký tự đặc biệt để tìm kiếm không bị lỗi khi gõ ( [ * ...
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Lấy danh sách bạn bè (có tìm kiếm theo tên)
app.get("/friends", async (req, res) => {
  try {
    const { search } = req.query;
    let friends;
    if (search) {
      friends = await Friend.find({
        name: new RegExp(escapeRegex(search), "i"),
      }); // Không phân biệt hoa thường
    } else {
      friends = await Friend.find();
    }
    res.json(friends);
  } catch (error) {
    res.status(500).json({ message: "Error fetching friends" });
  }
});

// Thêm bạn bè
app.post("/friends", async (req, res) => {
  try {
    const newFriend = new Friend(req.body);
    await newFriend.save();
    res.status(201).json(newFriend);
  } catch (error) {
    res.status(500).json({ message: "Error adding friend" });
  }
});

// Cập nhật thông tin bạn bè
app.put("/friends/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const updatedFriend = await Friend.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedFriend) {
      return res.status(404).send("Friend not found");
    }
    res.json(updatedFriend);
  } catch (error) {
    res.status(500).json({ message: "Error updating friend" });
  }
});

// Xóa bạn bè
app.delete("/friends/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const deletedFriend = await Friend.findByIdAndDelete(id);
    if (!deletedFriend) {
      return res.status(404).send("Friend not found");
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Error deleting friend" });
  }
});

// Bắt đầu server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
