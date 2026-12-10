// src/components/LoginScreen.js

import { useState } from "react"; // Nhập React và useState
import {
    Button,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    TouchableWithoutFeedback,
    View,
} from "react-native"; // Nhập các thành phần cần thiết

const LoginScreen = () => {
  const [username, setUsername] = useState(""); // Trạng thái cho username
  const [password, setPassword] = useState(""); // Trạng thái cho password
  const [showPassword, setShowPassword] = useState(false); // Trạng thái hiển thị mật khẩu

  const handleLogin = () => {
    // Xử lý đăng nhập
    if (username.trim() === "" || password === "") {
      alert("Vui lòng nhập đầy đủ Username và Password");
      return;
    }
    alert("Đăng nhập với username: " + username);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"} // Tránh bàn phím che input
    >
      {/* Bấm ra ngoài ô nhập để ẩn bàn phím */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.inner}>
          <Text style={styles.header}>Login</Text>

          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#888888"
            value={username}
            onChangeText={setUsername} // Cập nhật trạng thái khi có input mới
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#888888"
            secureTextEntry={!showPassword} // Bật/tắt hiển thị mật khẩu
            value={password}
            onChangeText={setPassword} // Cập nhật trạng thái khi có input mới
            autoCapitalize="none"
          />

          {/* Nút bật/tắt che mật khẩu */}
          <Pressable
            style={styles.toggle}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Text style={styles.toggleText}>
              {showPassword ? "Hide Password" : "Show Password"}
            </Text>
          </Pressable>

          {/* Nút đăng nhập */}
          <Button title="Login" color="#5B95EC" onPress={handleLogin} />
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

// Các kiểu dáng cho thành phần
const styles = StyleSheet.create({
  container: {
    flex: 1, // Chiếm toàn bộ không gian
    backgroundColor: "#F2F2F2",
  },
  inner: {
    flex: 1,
    justifyContent: "center", // Căn giữa theo chiều dọc
    padding: 20, // Khoảng cách bên trong
  },
  header: {
    fontSize: 24, // Kích thước chữ cho tiêu đề
    textAlign: "center",
    marginBottom: 20, // Khoảng cách dưới cho tiêu đề
  },
  input: {
    borderWidth: 1, // Đường viền cho TextInput
    borderColor: "#CCCCCC", // Màu đường viền
    borderRadius: 5, // Bo tròn góc
    padding: 10, // Khoảng cách bên trong cho TextInput
    marginBottom: 20, // Khoảng cách dưới cho TextInput
    backgroundColor: "#F2F2F2",
  },
  toggle: {
    alignSelf: "flex-end", // Đẩy chữ sang bên phải
    marginBottom: 6,
  },
  toggleText: {
    color: "#5B95EC",
    fontSize: 13,
  },
});

// Xuất thành phần chính
export default LoginScreen;
