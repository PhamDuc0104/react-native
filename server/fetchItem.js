const mongoose = require("mongoose"); // Import thư viện mongoose để tương tác với MongoDB

// Kết nối tới MongoDB (database "test" đã tạo trong Compass)
mongoose.connect("mongodb://localhost:27017/test");

// Tạo Schema và Model cho Item
const itemSchema = new mongoose.Schema({
  name: String,
  description: String,
});

const Item = mongoose.model("Item", itemSchema);

// Hàm lấy danh sách items từ MongoDB
const fetchItems = async () => {
  try {
    const items = await Item.find();
    console.log("Items:", items);
  } catch (error) {
    console.error("Error fetching items:", error);
  } finally {
    mongoose.connection.close(); // Đóng kết nối sau khi hoàn thành
  }
};

fetchItems();
