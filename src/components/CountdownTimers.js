import { useEffect, useRef, useState } from "react";
import {
    Alert,
    FlatList,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

// Đổi mili giây thành mm:ss
const formatTime = (ms) => {
  const total = Math.ceil(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

export default function CountdownTimers() {
  const [input, setInput] = useState(""); // Số giây người dùng nhập
  const [timers, setTimers] = useState([]); // Danh sách bộ đếm: { id, duration, endAt, done }
  const [now, setNow] = useState(Date.now()); // Thời điểm hiện tại (cập nhật định kỳ)
  const [notice, setNotice] = useState(null); // Thông báo "Hoàn thành" hiện trong giao diện
  const nextId = useRef(1);

  // CHỈ 1 bộ hẹn giờ chung cho tất cả bộ đếm -> nhẹ, không làm đơ giao diện.
  // Mỗi bộ đếm lưu thời điểm kết thúc (endAt) nên thời gian luôn chính xác,
  // kể cả khi JS bị chậm vài trăm mili giây.
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(interval);
  }, []);

  // Kiểm tra bộ đếm nào vừa về 0 -> đánh dấu hoàn thành và thông báo
  useEffect(() => {
    const finished = timers.filter((t) => !t.done && t.endAt <= now);
    if (finished.length === 0) return;

    setTimers((prev) =>
      prev.map((t) => (!t.done && t.endAt <= now ? { ...t, done: true } : t)),
    );

    const names = finished
      .map((t) => `#${t.id} (${t.duration / 1000}s)`)
      .join(", ");
    setNotice(`Hoàn thành: bộ đếm ${names}`);
    if (Platform.OS !== "web") {
      Alert.alert("Hoàn thành", `Bộ đếm ${names} đã về 0!`); // Không chặn luồng trên điện thoại
    }
  }, [now]);

  // Thêm bộ đếm mới
  const addTimer = () => {
    const seconds = parseInt(input, 10);
    if (!seconds || seconds <= 0) {
      setNotice("Vui lòng nhập số giây lớn hơn 0");
      return;
    }
    const id = nextId.current++;
    setTimers((prev) => [
      ...prev,
      {
        id,
        duration: seconds * 1000,
        endAt: Date.now() + seconds * 1000,
        done: false,
      },
    ]);
    setInput("");
  };

  const removeTimer = (id) =>
    setTimers((prev) => prev.filter((t) => t.id !== id));
  const clearDone = () => setTimers((prev) => prev.filter((t) => !t.done));

  const running = timers.filter((t) => !t.done).length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đếm ngược nhiều bộ đếm ⏱️</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Nhập số giây (vd 10)"
          keyboardType="numeric"
          value={input}
          onChangeText={setInput}
          onSubmitEditing={addTimer}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTimer}>
          <Text style={styles.addButtonText}>Thêm</Text>
        </TouchableOpacity>
      </View>

      {notice ? (
        <TouchableOpacity style={styles.notice} onPress={() => setNotice(null)}>
          <Text style={styles.noticeText}>🔔 {notice} (bấm để ẩn)</Text>
        </TouchableOpacity>
      ) : null}

      <View style={styles.statsRow}>
        <Text style={styles.stats}>
          Đang chạy: {running} / Tổng: {timers.length}
        </Text>
        <TouchableOpacity onPress={clearDone}>
          <Text style={styles.clearText}>Xóa bộ đếm đã xong</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={timers}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Chưa có bộ đếm nào. Nhập số giây rồi bấm Thêm.
          </Text>
        }
        renderItem={({ item }) => {
          const remaining = Math.max(0, item.endAt - now);
          const progress = item.done ? 0 : remaining / item.duration;
          return (
            <View style={[styles.card, item.done && styles.cardDone]}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>
                  Bộ đếm #{item.id} ({item.duration / 1000}s)
                </Text>
                <TouchableOpacity onPress={() => removeTimer(item.id)}>
                  <Text style={styles.remove}>✕</Text>
                </TouchableOpacity>
              </View>
              <Text style={[styles.time, item.done && styles.timeDone]}>
                {item.done ? "✅ Hoàn thành" : formatTime(remaining)}
              </Text>
              <View style={styles.barBg}>
                <View
                  style={[styles.barFill, { width: `${progress * 100}%` }]}
                />
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#eef2f7" },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
    color: "#2c3e50",
  },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ced4da",
    borderRadius: 6,
    padding: 10,
    backgroundColor: "#fff",
    marginRight: 10,
  },
  addButton: {
    backgroundColor: "#007bff",
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 6,
  },
  addButtonText: { color: "#fff", fontWeight: "bold" },
  notice: {
    backgroundColor: "#d4edda",
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
  },
  noticeText: { color: "#155724", fontWeight: "600" },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  stats: { color: "#555" },
  clearText: { color: "#dc3545" },
  empty: { textAlign: "center", color: "#888", marginTop: 30 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
  },
  cardDone: { backgroundColor: "#e9f7ef" },
  cardHeader: { flexDirection: "row", justifyContent: "space-between" },
  cardTitle: { color: "#555", fontWeight: "600" },
  remove: { color: "#999", fontSize: 18, paddingHorizontal: 6 },
  time: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#007bff",
    marginVertical: 6,
  },
  timeDone: { color: "#28a745", fontSize: 24 },
  barBg: {
    height: 8,
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
    overflow: "hidden",
  },
  barFill: { height: 8, backgroundColor: "#007bff" },
});
