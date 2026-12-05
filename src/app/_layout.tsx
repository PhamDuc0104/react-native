import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#2F80ED",
        tabBarInactiveTintColor: "#9E9E9E",
        headerTitleAlign: "left",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Bài Tập 1",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list-outline" size={size} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="bai2"
        options={{
          title: "Bài Tập 2",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="document-text-outline"
              size={size}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="bai3"
        options={{
          title: "Bài Tập 3",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="calculator-outline"
              size={size}
              color={color as string}
            />
          ),
        }}
      />
    </Tabs>
  );
}
