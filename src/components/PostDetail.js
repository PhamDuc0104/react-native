import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

// Màn hình chi tiết bài viết (nhận dữ liệu qua tham số route)
export default function PostDetail() {
  const { id, userId, title, body } = useLocalSearchParams();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.meta}>
        Bài viết #{id} · Tác giả (userId): {userId}
      </Text>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.divider} />
      <Text style={styles.body}>{body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  content: {
    padding: 20,
  },
  meta: {
    fontSize: 14,
    color: "#888",
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#007bff",
    textTransform: "capitalize",
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 16,
  },
  body: {
    fontSize: 17,
    lineHeight: 26,
    color: "#333",
  },
});
