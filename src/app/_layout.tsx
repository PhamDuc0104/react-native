import { Stack } from "expo-router";

// Khai báo Stack Navigator: Home -> Detail
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="detail" options={{ title: "Detail" }} />
    </Stack>
  );
}
