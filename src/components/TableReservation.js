import { Input } from "@rneui/themed"; // Input từ react-native-elements (bản mới: @rneui)
import { useEffect, useState } from "react"; // Nhập React, useState, useEffect
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

// Danh sách nhà hàng mẫu (giả lập dữ liệu từ server)
const RESTAURANTS = [
  "Phở Hà Nội",
  "Phở Thìn",
  "Bún Chả Hương Liên",
  "Cơm Tấm Sài Gòn",
  "Lẩu Thái Tomyum",
  "Lẩu Nấm Ashima",
  "Pizza 4P's",
  "Sushi Hokkaido",
  "Nhà hàng Ngon",
  "Bánh Mì Huỳnh Hoa",
];

const TableReservation = () => {
  // Trạng thái
  const [restaurants, setRestaurants] = useState([]); // Danh sách nhà hàng đã tải
  const [restaurantName, setRestaurantName] = useState(""); // Tên nhà hàng
  const [people, setPeople] = useState(""); // Số lượng người
  const [time, setTime] = useState(""); // Thời gian đặt bàn
  const [loading, setLoading] = useState(true); // Trạng thái loading
  const [showSuggestions, setShowSuggestions] = useState(false); // Hiện/ẩn gợi ý
  const [errors, setErrors] = useState({}); // Thông báo lỗi cho từng ô

  // Giả lập tải danh sách nhà hàng -> hiển thị Spinner trong lúc chờ
  useEffect(() => {
    const timer = setTimeout(() => {
      setRestaurants(RESTAURANTS);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Autocomplete: lọc nhà hàng theo từ khóa
  const keyword = restaurantName.trim().toLowerCase();
  const suggestions =
    keyword === ""
      ? []
      : restaurants.filter((name) => name.toLowerCase().includes(keyword));

  const handleChangeRestaurant = (text) => {
    setRestaurantName(text);
    setShowSuggestions(text.trim() !== "");
    setErrors((prev) => ({ ...prev, restaurant: "" }));
  };

  const handleSelectRestaurant = (name) => {
    setRestaurantName(name);
    setShowSuggestions(false);
  };

  // Kiểm tra dữ liệu trước khi đặt bàn
  const validate = () => {
    const newErrors = {};
    if (!restaurants.includes(restaurantName)) {
      newErrors.restaurant = "Vui lòng chọn nhà hàng từ danh sách gợi ý";
    }
    const peopleNumber = Number(people);
    if (!Number.isInteger(peopleNumber) || peopleNumber <= 0) {
      newErrors.people = "Số lượng người phải là số nguyên lớn hơn 0";
    }
    if (time.trim() === "") {
      newErrors.time = "Vui lòng nhập thời gian đặt bàn";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Nút Đặt Bàn
  const handleReserve = () => {
    if (!validate()) return;

    setLoading(true); // Hiện Spinner trong lúc "gửi" thông tin
    setTimeout(() => {
      const reservation = {
        restaurant: restaurantName,
        people: Number(people),
        time: time.trim(),
      };
      console.log("Thông tin đặt bàn:", reservation); // In ra console
      alert(
        "Đặt bàn thành công!\n" +
          "Nhà hàng: " +
          reservation.restaurant +
          "\n" +
          "Số người: " +
          reservation.people +
          "\n" +
          "Thời gian: " +
          reservation.time,
      );
      setLoading(false);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled" // Bấm được gợi ý khi bàn phím đang mở
      >
        <Text style={styles.title}>Đặt Bàn Nhà Hàng</Text>

        {/* Tên nhà hàng + Autocomplete */}
        <Input
          label="Tên nhà hàng"
          placeholder="Nhập tên nhà hàng..."
          value={restaurantName}
          onChangeText={handleChangeRestaurant}
          errorMessage={errors.restaurant}
          disabled={loading}
        />
        {showSuggestions && suggestions.length > 0 && (
          <View style={styles.suggestionBox}>
            {suggestions.map((name) => (
              <Pressable
                key={name}
                style={styles.suggestionItem}
                onPress={() => handleSelectRestaurant(name)}
              >
                <Text style={styles.suggestionText}>{name}</Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* Số lượng người */}
        <Input
          label="Số lượng người"
          placeholder="Ví dụ: 4"
          keyboardType="numeric"
          value={people}
          onChangeText={(text) => {
            setPeople(text);
            setErrors((prev) => ({ ...prev, people: "" }));
          }}
          errorMessage={errors.people}
          disabled={loading}
        />

        {/* Thời gian đặt bàn */}
        <Input
          label="Thời gian đặt bàn"
          placeholder="Ví dụ: 19:00 20/12/2026"
          value={time}
          onChangeText={(text) => {
            setTime(text);
            setErrors((prev) => ({ ...prev, time: "" }));
          }}
          errorMessage={errors.time}
          disabled={loading}
        />

        {/* Spinner hoặc nút Đặt Bàn */}
        {loading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#2F80ED" />
            <Text style={styles.loadingText}>Đang tải dữ liệu...</Text>
          </View>
        ) : (
          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleReserve}
          >
            <Text style={styles.buttonText}>Reserve Table</Text>
          </Pressable>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

// Các kiểu dáng cho thành phần
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F2F2F2",
  },
  container: {
    padding: 16,
    paddingTop: 48,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 24,
  },
  suggestionBox: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 6,
    marginHorizontal: 10,
    marginTop: -16,
    marginBottom: 16,
  },
  suggestionItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  suggestionText: {
    fontSize: 15,
  },
  loadingBox: {
    alignItems: "center",
    marginTop: 16,
  },
  loadingText: {
    marginTop: 8,
    color: "#555555",
  },
  button: {
    backgroundColor: "#2F80ED",
    borderRadius: 6,
    paddingVertical: 14,
    marginHorizontal: 10,
    marginTop: 8,
    alignItems: "center",
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

// Xuất thành phần chính
export default TableReservation;
