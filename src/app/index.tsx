import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const BUTTONS = [
  {
    label: "Bài 1: Animation + Route Params",
    path: "/animation",
    color: "#6200ee",
  },
  { label: "Bài 2: Debug API (Posts)", path: "/posts", color: "#007bff" },
  {
    label: "Bài 3: Danh sách bạn bè (MongoDB)",
    path: "/friends",
    color: "#f4511e",
  },
  { label: "Bài 4: Đếm ngược nhiều bộ đếm", path: "/timers", color: "#28a745" },
];

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>LAB 9</Text>
      <Text style={styles.info}>Phạm Minh Đức - 24AI111 - 124000762</Text>
      {BUTTONS.map((b) => (
        <TouchableOpacity
          key={b.path}
          style={[styles.button, { backgroundColor: b.color }]}
          onPress={() => router.push(b.path as any)}
        >
          <Text style={styles.buttonText}>{b.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f8f9fa",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#333",
  },
  info: { textAlign: "center", color: "#666", marginTop: 6, marginBottom: 30 },
  button: { padding: 16, borderRadius: 8, marginBottom: 14 },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },
});
