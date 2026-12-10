import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#2F80ED",
        tabBarInactiveTintColor: "#9E9E9E",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Bài 1",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="nutrition-outline"
              size={size}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="bai2"
        options={{
          title: "Bài 2",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="refresh-outline"
              size={size}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="bai3"
        options={{
          title: "Bài 3",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="log-in-outline"
              size={size}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="bai4"
        options={{
          title: "Bài 4",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="restaurant-outline"
              size={size}
              color={color as string}
            />
          ),
        }}
      />
    </Tabs>
  );
}
