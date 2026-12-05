import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { PaperProvider } from "react-native-paper";

export default function RootLayout() {
  return (
    <PaperProvider>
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
            title: "Checkbox & RadioButton",
            tabBarIcon: ({ color, size }) => (
              <Ionicons
                name="checkbox-outline"
                size={size}
                color={color as string}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="bai2"
          options={{
            title: "FlatList & SectionList",
            tabBarIcon: ({ color, size }) => (
              <Ionicons
                name="list-outline"
                size={size}
                color={color as string}
              />
            ),
          }}
        />
      </Tabs>
    </PaperProvider>
  );
}
