import { useLocalSearchParams } from "expo-router"; // Lấy tham số từ route
import { StyleSheet, Text, View } from "react-native";

// Định nghĩa component cho màn hình Screen2
const Screen2 = () => {
  const { param1, param2 } = useLocalSearchParams(); // Lấy tham số từ route

  return (
    <View style={styles.container2}>
      <Text style={styles.text}>Parameter 1: {param1}</Text>
      <Text style={styles.text}>Parameter 2: {param2}</Text>
    </View>
  );
};

// Định nghĩa các style cho Screen 2
const styles = StyleSheet.create({
  container2: {
    flex: 1, // Chiếm toàn bộ không gian
    justifyContent: "center", // Căn giữa theo chiều dọc
    alignItems: "center", // Căn giữa theo chiều ngang
    backgroundColor: "#FFF3E0", // Màu nền cho Screen 2
  },
  text: {
    fontSize: 20, // Kích thước chữ
    fontWeight: "bold", // Đậm chữ
    color: "#4E342E", // Màu chữ
    marginVertical: 10, // Khoảng cách dọc giữa các chữ
  },
});

export default Screen2;
