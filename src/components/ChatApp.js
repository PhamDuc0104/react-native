// Nhập các thư viện cần thiết
import { useEffect, useRef, useState } from "react";
import {
    Button,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { io } from "socket.io-client";

// Emulator Android gọi máy tính qua 10.0.2.2, web dùng localhost
const SERVER_URL =
  Platform.OS === "android" ? "http://10.0.2.2:3000" : "http://localhost:3000";

// Định nghĩa thành phần ChatApp
const ChatApp = () => {
  const [messages, setMessages] = useState([]); // Danh sách tin nhắn
  const [input, setInput] = useState(""); // Tin nhắn đang nhập
  const [connected, setConnected] = useState(false); // Trạng thái kết nối server
  const [waiting, setWaiting] = useState(false); // Đang chờ AI trả lời
  const socketRef = useRef(null);
  const listRef = useRef(null);

  // Kết nối Socket.IO 1 lần khi mở màn hình
  useEffect(() => {
    const socket = io(SERVER_URL, { transports: ["websocket"] });
    socketRef.current = socket;

    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));
    socket.on("connect_error", () => setConnected(false));

    // Lắng nghe câu trả lời của AI từ server
    socket.on("message", (message) => {
      setMessages((prevMessages) => [
        ...prevMessages,
        { id: Date.now().toString() + "-ai", text: message.text, sender: "ai" },
      ]);
      setWaiting(false);
    });

    // Dọn dẹp khi rời màn hình
    return () => {
      socket.off("message");
      socket.disconnect();
    };
  }, []);

  // Hàm gửi tin nhắn
  const sendMessage = () => {
    const text = input.trim();
    if (text === "" || waiting) return; // Không gửi tin rỗng hoặc khi đang chờ AI

    setMessages((prevMessages) => [
      ...prevMessages,
      { id: Date.now().toString(), text, sender: "user" }, // Thêm tin nhắn người dùng
    ]);
    socketRef.current?.emit("message", { text }); // Gửi tin nhắn đến server
    setWaiting(true);
    setInput(""); // Xóa ô nhập
  };

  // Giao diện
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.header}>Chat với Gemini AI ✨</Text>
      <Text
        style={[styles.status, { color: connected ? "#28a745" : "#dc3545" }]}
      >
        {connected
          ? "● Đã kết nối server"
          : "○ Chưa kết nối server (chạy ServerIO.js chưa?)"}
      </Text>

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text
            style={
              item.sender === "user" ? styles.userMessage : styles.aiMessage
            }
          >
            {item.text}
          </Text>
        )}
        contentContainerStyle={styles.chatContainer}
        onContentSizeChange={() =>
          listRef.current?.scrollToEnd({ animated: true })
        }
        ListFooterComponent={
          waiting ? <Text style={styles.typing}>AI đang trả lời...</Text> : null
        }
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập tin nhắn..."
          value={input}
          onChangeText={setInput}
          onSubmitEditing={sendMessage}
        />
        <Button
          title="Gửi"
          onPress={sendMessage}
          color="#007BFF"
          disabled={waiting}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

// Định nghĩa các kiểu dáng
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#e9f5fc",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 4,
    color: "#007BFF",
  },
  status: {
    textAlign: "center",
    fontSize: 12,
    marginBottom: 10,
  },
  chatContainer: {
    flexGrow: 1,
    justifyContent: "flex-end",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: "#fff",
  },
  userMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#d1f7c4",
    padding: 10,
    borderRadius: 10,
    marginVertical: 5,
    maxWidth: "70%",
  },
  aiMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#f1f0f0",
    padding: 10,
    borderRadius: 10,
    marginVertical: 5,
    maxWidth: "70%",
  },
  typing: {
    alignSelf: "flex-start",
    color: "#888",
    fontStyle: "italic",
    marginVertical: 5,
  },
});

export default ChatApp;
