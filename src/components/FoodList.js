// Khai báo thư viện React
import { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

// Dữ liệu 12 món ăn: image (nếu có), emoji hiển thị thay thế khi không có ảnh hoặc ảnh lỗi
const foodData = [
  {
    name: "Pizza",
    emoji: "🍕",
    image:
      "https://c.pxhere.com/photos/29/e3/pizza_baking_fast_food_lunch_business_lunch_restaurant_snacks_food-1372756.jpg!s2",
  },
  {
    name: "Burger",
    emoji: "🍔",
    image: "https://static.kfcvietnam.com.vn/images/items/lg/Burger-Shrimp.jpg",
  },
  {
    name: "Sushi",
    emoji: "🍣",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/a/ad/Typical_japanese_sushi_set.jpg",
  },
  { name: "Phở", emoji: "🍜" },
  { name: "Bánh mì", emoji: "🥖" },
  { name: "Cơm tấm", emoji: "🍚" },
  { name: "Gà rán", emoji: "🍗" },
  { name: "Mì Ý", emoji: "🍝" },
  { name: "Salad", emoji: "🥗" },
  { name: "Tacos", emoji: "🌮" },
  { name: "Bánh ngọt", emoji: "🍰" },
  { name: "Kem", emoji: "🍨" },
];

// Component hiển thị 1 món ăn
const FoodItem = ({ food }) => {
  const [imageError, setImageError] = useState(false); // Ảnh tải lỗi hay không
  const showImage = food.image && !imageError;

  return (
    <View style={styles.foodItem}>
      {showImage ? (
        <Image
          source={{ uri: food.image }}
          style={styles.image}
          resizeMode="cover"
          onError={() => setImageError(true)} // Ảnh lỗi -> chuyển sang emoji
        />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={styles.emoji}>{food.emoji}</Text>
        </View>
      )}
      <Text style={styles.text}>{food.name}</Text>
    </View>
  );
};

// Component FoodList hiển thị danh sách món ăn
const FoodList = () => {
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      {foodData.map((food, index) => (
        <FoodItem key={index} food={food} />
      ))}
    </ScrollView>
  );
};

// CSS
const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#F2F2F2",
  },
  container: {
    flexDirection: "row", // Hiển thị theo chiều ngang
    flexWrap: "wrap", // Cho phép tràn dòng
    justifyContent: "space-between",
    padding: 10,
  },
  foodItem: {
    flexGrow: 1, // Giãn ra lấp chỗ trống
    flexShrink: 1, // Co lại khi thiếu chỗ
    width: "45%",
    margin: 5,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingVertical: 12,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  placeholder: {
    backgroundColor: "#FFF3E0",
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 52,
  },
  text: {
    textAlign: "center",
    marginTop: 6,
    fontSize: 14,
  },
});

export default FoodList;
