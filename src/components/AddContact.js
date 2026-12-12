// Nhập các thư viện cần thiết
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Platform, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";

// Thông báo lỗi chạy được cả web lẫn điện thoại
const showAlert = (title, message) => {
  if (Platform.OS === "web") {
    window.alert(title + "\n" + message);
  } else {
    Alert.alert(title, message);
  }
};

// Định nghĩa thành phần AddContact
const AddContact = () => {
  const router = useRouter();
  const params = useLocalSearchParams(); // Nhận index, name, phoneNumber khi chỉnh sửa
  const isEdit = params.index !== undefined; // Có index -> đang chỉnh sửa

  const [name, setName] = useState(params.name ? String(params.name) : "");
  const [phoneNumber, setPhoneNumber] = useState(
    params.phoneNumber ? String(params.phoneNumber) : "",
  );

  // Hàm lưu liên hệ
  const saveContact = async () => {
    if (!name.trim() || !phoneNumber.trim()) {
      showAlert("Error", "Please enter both name and phone number.");
      return;
    }

    const newContact = { name: name.trim(), phoneNumber: phoneNumber.trim() };
    const storedContacts = await AsyncStorage.getItem("contacts");
    const contacts = storedContacts ? JSON.parse(storedContacts) : [];

    if (isEdit) {
      contacts[Number(params.index)] = newContact; // Cập nhật liên hệ đã có
    } else {
      contacts.push(newContact); // Thêm liên hệ mới
    }

    await AsyncStorage.setItem("contacts", JSON.stringify(contacts)); // Lưu vào AsyncStorage
    router.back(); // Quay về danh bạ (danh sách tự tải lại)
  };

  // Giao diện
  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{ title: isEdit ? "Edit Contact" : "AddContact" }}
      />
      <Text style={styles.title}>
        {isEdit ? "Edit Contact" : "Add New Contact"}
      </Text>

      <TextInput
        label="Enter Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
        mode="outlined"
        theme={{ colors: { primary: "#6200ee" } }}
      />

      <TextInput
        label="Enter Phone Number"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        keyboardType="phone-pad"
        style={styles.input}
        mode="outlined"
        theme={{ colors: { primary: "#6200ee" } }}
      />

      <Button
        mode="contained"
        onPress={saveContact}
        style={styles.button}
        labelStyle={styles.buttonLabel}
      >
        Save Contact
      </Button>
    </View>
  );
};

// Định nghĩa các kiểu dáng
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f9f9f9",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    marginBottom: 15,
    backgroundColor: "white",
  },
  button: {
    marginTop: 20,
    backgroundColor: "#6200ee",
  },
  buttonLabel: {
    color: "white",
  },
});

export default AddContact;
