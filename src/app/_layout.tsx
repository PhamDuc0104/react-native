import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Tùy chọn biểu tượng cho Drawer
const screenOptions = (
  label: string,
  iconName: keyof typeof Ionicons.glyphMap,
) => ({
  title: label,
  drawerLabel: label,
  drawerIcon: ({ color }: { color: string }) => (
    <Ionicons name={iconName} size={22} color={color} />
  ),
});

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        initialRouteName="index" // Màn hình khởi đầu là màn hình đăng nhập
        screenOptions={{
          drawerStyle: { backgroundColor: "#282c34" }, // Màu nền Drawer
          drawerActiveTintColor: "#61dafb", // Màu chữ menu đang chọn
          drawerInactiveTintColor: "#ffffff", // Màu chữ menu chưa chọn
          drawerActiveBackgroundColor: "rgba(97, 218, 251, 0.15)",
          headerStyle: { backgroundColor: "#282c34" }, // Màu nền Header
          headerTintColor: "#ffffff", // Màu chữ Header
        }}
      >
        <Drawer.Screen
          name="index"
          options={screenOptions("Login", "log-in-outline")}
        />
        <Drawer.Screen
          name="home"
          options={screenOptions("Home", "home-outline")}
        />
        <Drawer.Screen
          name="favorites"
          options={screenOptions("Favorites", "heart-outline")}
        />
        <Drawer.Screen
          name="history"
          options={screenOptions("History", "time-outline")}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
