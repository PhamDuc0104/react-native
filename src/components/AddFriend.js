import axios from "axios";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import { API_URL, showAlert } from "./friendApi";

const AddFriend = () => {
  const router = useRouter();
  const params = useLocalSearchParams(); // Có id -> đang sửa
  const isEdit = !!params.id;

  const [name, setName] = useState(params.name ? String(params.name) : "");
  const [phone, setPhone] = useState(params.phone ? String(params.phone) : "");
  const [email, setEmail] = useState(params.email ? String(params.email) : "");
  const [avatar, setAvatar] = useState(
    params.avatar ? String(params.avatar) : "",
  );

  const handleAddOrUpdateFriend = async () => {
    if (!name.trim() || !phone.trim() || !email.trim() || !avatar.trim()) {
      showAlert("Error", "Please fill in all fields!");
      return;
    }
    const data = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      avatar: avatar.trim(),
    };

    try {
      if (isEdit) {
        await axios.put(`${API_URL}/${params.id}`, data); // Cập nhật bạn bè
        showAlert("Success", "Friend information has been updated!");
      } else {
        await axios.post(API_URL, data); // Thêm bạn bè mới
        showAlert("Success", "Friend has been added!");
      }
      router.back(); // Quay về danh sách (tự tải lại)
    } catch (error) {
      showAlert("Error", "Error saving friend");
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{ title: isEdit ? "Sửa Bạn Bè" : "Thêm Bạn Bè" }}
      />
      <Text style={styles.title}>
        {isEdit ? "Edit Friend" : "Add New Friend"}
      </Text>
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        style={styles.input}
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />
      <TextInput
        placeholder="Avatar URL"
        value={avatar}
        onChangeText={setAvatar}
        autoCapitalize="none"
        style={styles.input}
      />
      <Button
        title={isEdit ? "Update" : "Add"}
        onPress={handleAddOrUpdateFriend}
        color="#f4511e"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f9fa" },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#343a40",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ced4da",
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#ffffff",
  },
});

export default AddFriend;
