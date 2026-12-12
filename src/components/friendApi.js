import { Alert, Platform } from "react-native";

// Emulator Android gọi máy tính qua 10.0.2.2, web dùng localhost
export const API_URL =
  Platform.OS === "android"
    ? "http://10.0.2.2:5000/friends"
    : "http://localhost:5000/friends";

// Alert.alert không hiện trên web -> dùng window.alert
export const showAlert = (title, message = "") => {
  if (Platform.OS === "web") {
    window.alert(title + (message ? "\n" + message : ""));
  } else {
    Alert.alert(title, message);
  }
};
