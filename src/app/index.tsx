import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>LAB 7 - MongoDB</Text>
      <Text style={styles.info}>Phạm Minh Đức - 24AI111 - 124000762</Text>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#28A745" }]}
        onPress={() => router.push("/bai1")}
      >
        <Text style={styles.buttonText}>Bài 1: Thêm / Sửa / Xóa Item</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#6200ee" }]}
        onPress={() => router.push("/login")}
      >
        <Text style={styles.buttonText}>Bài 2: Đăng ký / Đăng nhập</Text>
      </TouchableOpacity>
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
    color: "#343a40",
  },
  info: {
    textAlign: "center",
    color: "#6c757d",
    marginTop: 6,
    marginBottom: 30,
  },
  button: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },
});
