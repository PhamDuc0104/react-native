const express = require("express"); // Import thư viện Express
const mongoose = require("mongoose"); // Import Mongoose để làm việc với MongoDB
const cors = require("cors"); // Cho phép yêu cầu từ các nguồn khác
const bodyParser = require("body-parser"); // Phân tích dữ liệu từ request
const bcrypt = require("bcryptjs"); // Mã hóa mật khẩu
const jwt = require("jsonwebtoken"); // Tạo và xác thực token

const app = express();
const PORT = 5000;
const SECRET_KEY = "lab7_secret_key"; // Khóa bí mật để ký token

// Kết nối MongoDB (database "test")
mongoose
  .connect("mongodb://localhost:27017/test")
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.error("MongoDB connection error:", error));

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

/* ===================== BÀI 1: CRUD ITEMS ===================== */
const itemSchema = new mongoose.Schema({
  name: String,
  description: String,
});
const Item = mongoose.model("Item", itemSchema); // collection "items"

// Lấy danh sách items
app.get("/items", async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Error fetching items" });
  }
});

// Thêm item
app.post("/items", async (req, res) => {
  try {
    const newItem = new Item(req.body);
    await newItem.save();
    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ message: "Error adding item" });
  }
});

// Sửa item
app.put("/items/:id", async (req, res) => {
  try {
    const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: "Error updating item" });
  }
});

// Xóa item
app.delete("/items/:id", async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted" });
  } catch (error) {
    res.status(400).json({ message: "Error deleting item" });
  }
});

/* ============ BÀI 2: ĐĂNG KÝ / ĐĂNG NHẬP (JWT) ============ */
const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true }, // Tên người dùng là duy nhất
  password: { type: String, required: true }, // Mật khẩu đã mã hóa
});
const User = mongoose.model("users", userSchema); // collection "users"

// Middleware xác thực token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token =
    authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : authHeader;
  if (!token) return res.sendStatus(401); // Không có token
  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.sendStatus(403); // Token không hợp lệ
    req.user = user;
    next();
  });
};

// Đăng ký
app.post("/api/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).send("Username and password are required");
    }
    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(400).send("User already exists");
    }
    const hashedPassword = await bcrypt.hash(password, 10); // Mã hóa mật khẩu
    const user = new User({ username, password: hashedPassword });
    await user.save();
    res.status(201).send("User registered!");
  } catch (error) {
    res.status(400).send("Error registering user: " + error.message);
  }
});

// Đăng nhập
app.post("/api/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).send("Cannot find user");
    }
    const isMatch = await bcrypt.compare(password || "", user.password); // So sánh mật khẩu
    if (!isMatch) {
      return res.status(401).send("Not Allowed"); // Sai mật khẩu -> trả lỗi 401
    }
    const token = jwt.sign({ username: user.username }, SECRET_KEY, {
      expiresIn: "1d",
    });
    res.json({ token });
  } catch (error) {
    res.status(500).send("Login error: " + error.message);
  }
});

// Lấy thông tin người dùng (cần token)
app.get("/api/user", authenticateToken, async (req, res) => {
  const user = await User.findOne({ username: req.user.username });
  if (user) {
    res.json({ username: user.username });
  } else {
    res.status(404).send("User not found");
  }
});

// Bắt đầu server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
