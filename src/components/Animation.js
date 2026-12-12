import { useRouter } from "expo-router"; // Điều hướng của Expo Router
import { useRef } from "react"; // Nhập React và hook useRef để quản lý giá trị động
import { Animated, Platform, StyleSheet, View } from "react-native"; // Nhập các thành phần từ React Native
import { Button, Card, Text } from "react-native-paper"; // Nhập các thành phần từ react-native-paper

// Web không hỗ trợ native driver -> chỉ bật khi chạy trên điện thoại
const USE_NATIVE = Platform.OS !== "web";

// Định nghĩa component HomeScreen
export const HomeScreen = () => {
  const router = useRouter();

  // Khởi tạo các giá trị động cho hiệu ứng
  const fadeAnim = useRef(new Animated.Value(1)).current; // Giá trị opacity (bắt đầu hiện để thấy hình vuông)
  const scaleAnim = useRef(new Animated.Value(1)).current; // Giá trị scale cho hiệu ứng phóng to
  const translateAnim = useRef(new Animated.Value(0)).current; // Giá trị translate cho hiệu ứng dịch chuyển

  // Hàm thực hiện hiệu ứng fade in
  const handleFadeIn = () => {
    fadeAnim.setValue(0); // Đặt giá trị ban đầu về 0% (ẩn)
    Animated.timing(fadeAnim, {
      toValue: 1, // Hiện dần đến 100%
      duration: 1000, // Thời gian hoạt hình
      useNativeDriver: USE_NATIVE,
    }).start(); // Bắt đầu hoạt hình
  };

  // Hàm thực hiện hiệu ứng scale
  const handleScale = () => {
    Animated.timing(scaleAnim, {
      toValue: 2, // Phóng to 2 lần
      duration: 1000,
      useNativeDriver: USE_NATIVE,
    }).start(() => {
      // Khi hoàn thành, quay lại kích thước ban đầu
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: USE_NATIVE,
      }).start();
    });
  };

  // Hàm thực hiện hiệu ứng translate
  const handleTranslate = () => {
    Animated.timing(translateAnim, {
      toValue: 200, // Dịch sang phải 200
      duration: 1000,
      useNativeDriver: USE_NATIVE,
    }).start(() => {
      // Khi hoàn thành, quay lại vị trí ban đầu
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: USE_NATIVE,
      }).start();
    });
  };

  // Chuyển sang Screen 2 kèm 2 tham số
  const goToScreen2 = () => {
    router.push({
      pathname: "/screen2",
      params: { param1: "React Native", param2: "Animations" },
    });
  };

  // Giao diện của component
  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.box,
          {
            opacity: fadeAnim, // Áp dụng giá trị opacity
            transform: [
              { scale: scaleAnim }, // Biến đổi kích thước
              { translateX: translateAnim }, // Biến đổi dịch chuyển
            ],
          },
        ]}
      />

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.cardTitle}>Phòng Deluxe</Text>
          <Text style={styles.cardText}>Giá: $100/đêm</Text>
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        icon="eye"
        onPress={handleFadeIn}
        style={styles.button}
        buttonColor="#6200ee"
      >
        Fade In
      </Button>
      <Button
        mode="contained"
        icon="arrow-expand-all"
        onPress={handleScale}
        style={styles.button}
        buttonColor="#6200ee"
      >
        Scale
      </Button>
      <Button
        mode="contained"
        icon="arrow-right"
        onPress={handleTranslate}
        style={styles.button}
        buttonColor="#6200ee"
      >
        Translate
      </Button>
      <Button
        mode="contained"
        icon="navigation"
        onPress={goToScreen2}
        style={styles.button}
        buttonColor="#007BFF"
      >
        Go to Screen 2
      </Button>
    </View>
  );
};

// Định nghĩa các style
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E8F5E9", // Nền xanh nhạt
    padding: 20,
  },
  box: {
    width: 100,
    height: 100,
    backgroundColor: "#FF7043", // Hình vuông màu cam
    borderRadius: 10,
    marginBottom: 20,
  },
  card: {
    width: 260,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  cardText: {
    fontSize: 13,
    textAlign: "center",
    marginTop: 4,
  },
  button: {
    width: 220,
    marginVertical: 5,
  },
});

export default HomeScreen;
