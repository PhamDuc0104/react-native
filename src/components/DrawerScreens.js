// Khai báo thư viện React
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router"; // Thay cho prop navigation
import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Button,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import FoodList from "./FoodList"; // Import FoodList (Bài 1)

const TOKEN_KEY = "@jwt_token"; // Khóa lưu token trong AsyncStorage

// Alert.alert không hiển thị trên web -> dùng window.alert khi chạy web
const showAlert = (title, message) => {
  if (Platform.OS === "web") {
    window.alert(title + "\n" + message);
  } else {
    Alert.alert(title, message);
  }
};

// Màn hình Đăng nhập
export const LoginScreen = () => {
  const router = useRouter();
  const [email, setEmail] = useState(""); // Trạng thái cho email
  const [password, setPassword] = useState(""); // Trạng thái cho mật khẩu
  const [isLoggingIn, setIsLoggingIn] = useState(false); // Trạng thái đang đăng nhập

  // Hàm xử lý đăng nhập
  const handleLogin = async () => {
    setIsLoggingIn(true);
    setTimeout(async () => {
      // Giả lập kiểm tra thông tin đăng nhập
      if (
        email.trim().toLowerCase() === "user@example.com" &&
        password === "password"
      ) {
        const token = "your_jwt_token_here"; // Giả lập JWT token
        try {
          await AsyncStorage.setItem(TOKEN_KEY, token); // Lưu JWT token vào AsyncStorage
          showAlert("Login Successful", "You have successfully logged in!");
          setIsLoggingIn(false);
          setPassword("");
          router.replace("/home"); // Giống navigation.reset về Home
        } catch (error) {
          console.error("Failed to save token:", error);
          setIsLoggingIn(false);
        }
      } else {
        showAlert("Login Failed", "Invalid email or password");
        setIsLoggingIn(false);
      }
    }, 2000); // Giả lập thời gian xử lý đăng nhập
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
      />
      {isLoggingIn ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <Button title="Login" onPress={handleLogin} />
      )}
      <Text style={styles.hint}>
        Tài khoản thử: user@example.com / password
      </Text>
    </View>
  );
};

// Màn hình chính
export const HomeScreen = () => {
  const router = useRouter();
  const [token, setToken] = useState(null); // Trạng thái cho token

  // Đọc lại token MỖI LẦN mở màn hình Home
  useFocusEffect(
    useCallback(() => {
      const fetchToken = async () => {
        try {
          const storedToken = await AsyncStorage.getItem(TOKEN_KEY);
          setToken(storedToken);
        } catch (error) {
          console.error("Failed to fetch token:", error);
        }
      };
      fetchToken();
    }, []),
  );

  // Hàm xử lý đăng xuất
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem(TOKEN_KEY); // Xóa JWT token khỏi AsyncStorage
      setToken(null);
      showAlert("Logout Successful", "You have logged out!");
      router.replace("/"); // Về màn hình đăng nhập
    } catch (error) {
      console.error("Failed to remove token:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      {token ? (
        <>
          <Text>JWT Token: {token}</Text>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text>No token found. Please log in.</Text>
          <View style={styles.spacer} />
          <Button title="Go to Login" onPress={() => router.replace("/")} />
        </>
      )}
    </View>
  );
};

// Màn hình yêu thích (hiển thị danh sách món ăn Bài 1)
export const FavoritesScreen = () => (
  <View style={styles.listScreen}>
    <Text style={[styles.title, styles.listTitle]}>Favorites</Text>
    <FoodList />
  </View>
);

// Màn hình lịch sử
export const HistoryScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>History</Text>
    <Text>This is the History Screen</Text>
  </View>
);

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f4f4f4",
  },
  listScreen: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  listTitle: {
    textAlign: "center",
    marginTop: 16,
    marginBottom: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  hint: {
    marginTop: 20,
    fontSize: 12,
    color: "#888",
  },
  spacer: {
    height: 16,
  },
  logoutButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: "#ff6b6b",
    borderRadius: 8,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
