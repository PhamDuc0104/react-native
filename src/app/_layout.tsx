import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { PaperProvider } from "react-native-paper";

const orangeHeader = {
  headerStyle: { backgroundColor: "#f4511e" },
  headerTintColor: "#fff",
  headerTitleStyle: { fontWeight: "bold" as const },
};

export default function RootLayout() {
  return (
    <PaperProvider
      settings={{ icon: (props: any) => <MaterialCommunityIcons {...props} /> }}
    >
      <Stack>
        <Stack.Screen name="index" options={{ title: "Lab 9" }} />
        <Stack.Screen name="animation" options={{ title: "Animation Demo" }} />
        <Stack.Screen name="screen2" options={{ title: "Route Parameters" }} />
        <Stack.Screen name="posts" options={{ title: "Bài 2 - Posts" }} />
        <Stack.Screen
          name="post-detail"
          options={{ title: "Chi tiết bài viết" }}
        />
        <Stack.Screen
          name="friends"
          options={{ title: "Danh Sách Bạn Bè", ...orangeHeader }}
        />
        <Stack.Screen
          name="add-friend"
          options={{ title: "Thêm Bạn Bè", ...orangeHeader }}
        />
        <Stack.Screen name="timers" options={{ title: "Bài 4 - Countdown" }} />
      </Stack>
    </PaperProvider>
  );
}
