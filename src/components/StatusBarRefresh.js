import { useState } from "react"; // Nhập React và useState
import {
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native"; // Nhập các thành phần cần thiết từ React Native
import { useSafeAreaInsets } from "react-native-safe-area-context"; // Lấy chiều cao thanh trạng thái

// Danh sách màu StatusBar, mỗi lần kéo xuống sẽ chuyển sang màu kế tiếp
const COLORS = ["#2200FF", "#E53935", "#000000", "#FF6347"];

const StatusBarRefresh = () => {
  const insets = useSafeAreaInsets(); // insets.top = chiều cao thanh trạng thái
  const [refreshing, setRefreshing] = useState(false); // Trạng thái cho RefreshControl
  const [colorIndex, setColorIndex] = useState(0); // Vị trí màu hiện tại
  const statusBarColor = COLORS[colorIndex]; // Màu StatusBar hiện tại

  const onRefresh = () => {
    setRefreshing(true); // Bắt đầu refresh
    setTimeout(() => {
      setRefreshing(false); // Kết thúc refresh
      // Thay đổi màu StatusBar sang màu kế tiếp
      setColorIndex((prev) => (prev + 1) % COLORS.length);
    }, 2000);
  };

  return (
    <View style={styles.screen}>
      {/* Thay đổi màu StatusBar (có tác dụng trên Android đời cũ) */}
      <StatusBar backgroundColor={statusBarColor} barStyle="light-content" />

      {/* Khối màu nằm sau thanh trạng thái (cho Android 15+ chế độ tràn viền) */}
      <View style={{ height: insets.top, backgroundColor: statusBarColor }} />

      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[statusBarColor]} // Màu vòng xoay trên Android
            tintColor={statusBarColor} // Màu vòng xoay trên iOS
          />
        }
      >
        <Text style={styles.header}>Bài tập 2</Text>

        <View style={styles.spacer} />

        <Text style={styles.paragraph}>
          Sử dụng ScrollView để chứa nội dung.
        </Text>
        <Text style={styles.paragraph}>
          sau đó gắn thêm RefreshControl vào ScrollView.
        </Text>
        <Text style={styles.paragraph}>
          nếu người dùng muốn thay đổi màu status bar thì kéo xuống để tải lại
          màu
        </Text>
        <Text style={styles.colorInfo}>Màu hiện tại: {statusBarColor}</Text>
      </ScrollView>
    </View>
  );
};

// Các kiểu dáng cho thành phần
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F2F2F2",
  },
  container: {
    flexGrow: 1, // Chiếm toàn bộ không gian để kéo xuống được
    padding: 20, // Khoảng cách bên trong cho container
  },
  header: {
    fontSize: 24, // Kích thước chữ cho tiêu đề
    textAlign: "center",
    marginBottom: 20, // Khoảng cách dưới cho tiêu đề
  },
  spacer: {
    flex: 1, // Đẩy đoạn văn xuống cuối màn hình giống ảnh mẫu
  },
  paragraph: {
    fontSize: 16, // Kích thước chữ cho đoạn văn
    marginBottom: 20,
  },
  colorInfo: {
    fontSize: 13,
    color: "#777777",
    textAlign: "center",
  },
});

// Xuất thành phần chính
export default StatusBarRefresh;
