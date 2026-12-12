import { MaterialIcons } from "@expo/vector-icons";
import axios from "axios";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
    FlatList,
    Image,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { API_URL, showAlert } from "./friendApi";

const FriendList = () => {
  const router = useRouter();
  const [friends, setFriends] = useState([]); // Danh sách bạn bè
  const [searchQuery, setSearchQuery] = useState(""); // Từ khóa tìm kiếm
  const [modalVisible, setModalVisible] = useState(false); // Hiển thị modal
  const [selectedFriend, setSelectedFriend] = useState(null); // Bạn bè được chọn
  const [errorText, setErrorText] = useState(null); // Thông báo lỗi kết nối

  // Lấy danh sách bạn bè từ API (kèm từ khóa tìm kiếm)
  const fetchFriends = async (query) => {
    try {
      const response = await axios.get(API_URL, {
        params: query ? { search: query } : {},
      });
      setFriends(response.data);
      setErrorText(null);
    } catch (error) {
      console.error("Error fetching friends:", error.message);
      setErrorText(
        "Không kết nối được server (đã chạy node server/ServerDB.js chưa?)",
      );
    }
  };

  // Gọi lại mỗi khi màn hình hiện ra hoặc từ khóa thay đổi
  useFocusEffect(
    useCallback(() => {
      fetchFriends(searchQuery);
    }, [searchQuery]),
  );

  // Mở modal tùy chọn cho bạn bè được chọn
  const openModal = (friend) => {
    setSelectedFriend(friend);
    setModalVisible(true);
  };

  // Cập nhật: mở màn hình sửa, truyền dữ liệu qua tham số
  const handleEdit = () => {
    if (selectedFriend) {
      setModalVisible(false);
      router.push({
        pathname: "/add-friend",
        params: {
          id: selectedFriend._id,
          name: selectedFriend.name,
          phone: selectedFriend.phone,
          email: selectedFriend.email,
          avatar: selectedFriend.avatar,
        },
      });
    }
  };

  // Xóa bạn bè
  const handleDelete = async () => {
    if (selectedFriend) {
      try {
        await axios.delete(`${API_URL}/${selectedFriend._id}`);
        showAlert("Success", "Friend has been deleted!");
        fetchFriends(searchQuery); // Tải lại danh sách
      } catch (error) {
        showAlert("Error", "Error deleting friend");
      } finally {
        setModalVisible(false);
      }
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search friends"
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.input}
      />

      {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}

      <FlatList
        data={friends}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ paddingBottom: 90 }}
        ListEmptyComponent={
          !errorText ? (
            <Text style={styles.empty}>Không có bạn bè nào</Text>
          ) : null
        }
        renderItem={({ item }) => (
          <View style={styles.friendItem}>
            {item.avatar ? (
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarFallback]}>
                <Text style={styles.avatarLetter}>
                  {item.name.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
            <View style={styles.friendInfo}>
              <Text style={styles.friendName}>{item.name}</Text>
              <Text style={styles.friendDetail}>{item.phone}</Text>
              <Text style={styles.friendDetail}>{item.email}</Text>
            </View>
            <TouchableOpacity
              style={styles.menuButton}
              onPress={() => openModal(item)}
            >
              <Text style={styles.menuText}>⋮</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Nút thêm bạn */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/add-friend")}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>

      {/* Modal cho các tùy chọn Cập nhật và Xóa */}
      <Modal
        transparent={true}
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Options</Text>
            <TouchableOpacity style={styles.modalButton} onPress={handleEdit}>
              <MaterialIcons name="edit" size={20} color="#ffffff" />
              <Text style={styles.modalButtonText}>Update</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalButton} onPress={handleDelete}>
              <MaterialIcons name="delete" size={20} color="#ffffff" />
              <Text style={styles.modalButtonText}>Delete</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f9fa" },
  input: {
    borderWidth: 1,
    borderColor: "#ced4da",
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#ffffff",
  },
  errorText: { color: "red", marginBottom: 10 },
  empty: { textAlign: "center", color: "#6c757d", marginTop: 30 },
  friendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    padding: 15,
    borderRadius: 5,
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 15 },
  avatarFallback: {
    backgroundColor: "#f4511e",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarLetter: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  friendInfo: { flex: 1 },
  friendName: { fontSize: 18, fontWeight: "bold" },
  friendDetail: { color: "#6c757d" },
  menuButton: { marginLeft: 10, paddingHorizontal: 8 },
  menuText: { fontSize: 24 },
  addButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#28a745",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
  addButtonText: { fontSize: 30, color: "#ffffff" },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
  },
  modalContent: {
    width: 250,
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 20,
    alignItems: "flex-start",
  },
  modalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  modalButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#007BFF",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    width: "100%",
  },
  modalButtonText: { color: "#ffffff", textAlign: "center", marginLeft: 10 },
  closeButton: {
    backgroundColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    width: "100%",
    alignItems: "center",
  },
});

export default FriendList;
