// Nhập các thư viện cần thiết
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, FlatList, Platform, StyleSheet, View } from "react-native";
import { Card, FAB, IconButton, Text } from "react-native-paper";

// Hộp thoại xác nhận: Alert 2 nút không chạy trên web -> dùng window.confirm
const confirmDelete = (onOk) => {
  if (Platform.OS === "web") {
    if (window.confirm("Are you sure you want to delete this contact?")) onOk();
  } else {
    Alert.alert(
      "Delete Contact",
      "Are you sure you want to delete this contact?",
      [
        { text: "Cancel", style: "cancel" }, // Nút hủy
        { text: "OK", onPress: onOk }, // Nút đồng ý
      ],
    );
  }
};

// Định nghĩa thành phần ContactList
const ContactList = () => {
  const [contacts, setContacts] = useState([]); // Trạng thái cho danh bạ
  const router = useRouter();

  // Hàm tải danh bạ từ AsyncStorage
  const loadContacts = async () => {
    try {
      const storedContacts = await AsyncStorage.getItem("contacts");
      setContacts(storedContacts ? JSON.parse(storedContacts) : []);
    } catch (error) {
      console.error("Error loading contacts", error);
    }
  };

  // Tải lại danh bạ mỗi khi màn hình được mở / quay lại
  useFocusEffect(
    useCallback(() => {
      loadContacts();
    }, []),
  );

  // Hàm chỉnh sửa liên hệ: truyền index, tên, số điện thoại sang màn AddContact
  const editContact = (index) => {
    const contact = contacts[index];
    router.push({
      pathname: "/add-contact",
      params: {
        index: String(index),
        name: contact.name,
        phoneNumber: contact.phoneNumber,
      },
    });
  };

  // Hàm xóa liên hệ
  const deleteContact = (index) => {
    confirmDelete(async () => {
      const updatedContacts = contacts.filter((_, i) => i !== index); // Lọc liên hệ cần xóa
      setContacts(updatedContacts);
      await AsyncStorage.setItem("contacts", JSON.stringify(updatedContacts)); // Lưu lại
    });
  };

  // Giao diện
  return (
    <View style={styles.container}>
      <FlatList
        data={contacts}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <Card style={styles.contactCard}>
            <Card.Content style={styles.cardContent}>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{item.name}</Text>
                <Text style={styles.contactNumber}>{item.phoneNumber}</Text>
              </View>
              <View style={styles.cardActions}>
                <IconButton icon="pencil" onPress={() => editContact(index)} />
                <IconButton
                  icon="trash-can"
                  onPress={() => deleteContact(index)}
                />
              </View>
            </Card.Content>
          </Card>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Chưa có liên hệ nào. Bấm + để thêm.</Text>
        }
      />
      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => router.push("/add-contact")}
      />
    </View>
  );
};

// Định nghĩa các kiểu dáng
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  contactCard: {
    marginBottom: 10,
    borderRadius: 10,
    elevation: 3,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: "bold",
  },
  contactNumber: {
    fontSize: 14,
    color: "gray",
  },
  cardActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  empty: {
    textAlign: "center",
    color: "gray",
    marginTop: 40,
  },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default ContactList;
