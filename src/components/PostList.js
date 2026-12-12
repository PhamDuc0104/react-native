import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { fetchPosts } from "./Api"; // Nhập hàm fetchPosts từ file Api.js

// Alert.alert không hiện trên web -> dùng window.alert
const showAlert = (title, message) => {
  if (Platform.OS === "web") {
    window.alert(title + "\n" + message);
  } else {
    Alert.alert(title, message);
  }
};

export default function PostList() {
  const router = useRouter();
  const [posts, setPosts] = useState([]); // State lưu danh sách bài viết
  const [loading, setLoading] = useState(true); // State theo dõi trạng thái loading
  const [errorText, setErrorText] = useState(null); // State lưu thông báo lỗi

  // Hàm bất đồng bộ để tải bài viết
  const loadPosts = async () => {
    setLoading(true);
    setErrorText(null);
    try {
      const data = await fetchPosts(); // Gọi hàm fetchPosts để lấy dữ liệu
      setPosts(data); // Cập nhật state với dữ liệu nhận được
    } catch (error) {
      setErrorText(error.message);
      showAlert("Error", error.message); // Hiển thị thông báo lỗi
    } finally {
      setLoading(false); // Đặt loading = false khi hoàn tất
    }
  };

  // Tải dữ liệu khi component được mount
  useEffect(() => {
    loadPosts();
  }, []);

  // Mở màn hình chi tiết bài viết
  const showPostDetails = (post) => {
    console.log("Post selected:", post); // Ghi log bài viết được chọn
    router.push({
      pathname: "/post-detail",
      params: {
        id: String(post.id),
        userId: String(post.userId),
        title: post.title,
        body: post.body,
      },
    });
  };

  // Đang loading -> hiển thị ActivityIndicator
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Đang tải dữ liệu...</Text>
      </View>
    );
  }

  // Có lỗi -> hiển thị lỗi và nút thử lại
  if (errorText) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>{errorText}</Text>
        <Text style={styles.hint}>Mở Console (F12) để xem chi tiết lỗi</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadPosts}>
          <Text style={styles.retryText}>Thử lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Giao diện chính hiển thị danh sách bài viết
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách bài viết</Text>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => showPostDetails(item)}
            style={styles.item}
          >
            <Text style={styles.itemTitle}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 18,
    color: "#666",
  },
  errorText: {
    fontSize: 18,
    color: "red",
    textAlign: "center",
  },
  hint: {
    marginTop: 8,
    color: "#666",
  },
  retryButton: {
    marginTop: 16,
    backgroundColor: "#007bff",
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 6,
  },
  retryText: {
    color: "#fff",
    fontWeight: "bold",
  },
  item: {
    padding: 15,
    borderRadius: 8,
    backgroundColor: "#fff",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: "500",
    color: "#007bff",
  },
});
