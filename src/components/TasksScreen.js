// Nhập các thư viện cần thiết
import { useEffect } from "react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks } from "../store/TasksSlice";

// Định nghĩa thành phần TasksScreen
const TasksScreen = () => {
  const dispatch = useDispatch(); // Khởi tạo dispatch để gửi actions
  // Lấy tasks, loading và error từ Redux store
  const { tasks, loading, error } = useSelector((state) => state.tasks);

  // Gọi fetchTasks khi component được mount
  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  // Đang tải dữ liệu -> hiển thị ActivityIndicator
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4caf50" />
        <Text style={styles.loadingText}>Loading tasks...</Text>
      </View>
    );
  }

  // Có lỗi -> hiển thị thông báo lỗi và nút thử lại
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => dispatch(fetchTasks())}
        >
          <Text style={styles.retryText}>Thử lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Không lỗi và không tải -> hiển thị danh sách công việc
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Task List</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.taskTitle}>
              {item.completed ? "✅" : "⏳"} {item.title}
            </Text>
          </View>
        )}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

// Định nghĩa các kiểu dáng cho thành phần
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
    color: "#4caf50",
  },
  loadingText: {
    marginTop: 8,
    fontSize: 16,
    color: "#757575",
  },
  errorText: {
    fontSize: 18,
    color: "red",
  },
  retryButton: {
    marginTop: 12,
    backgroundColor: "#4caf50",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  retryText: {
    color: "#fff",
    fontWeight: "bold",
  },
  listContainer: {
    paddingBottom: 16,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  taskTitle: {
    fontSize: 16,
    color: "#333",
  },
});

// Xuất thành phần TasksScreen
export default TasksScreen;
