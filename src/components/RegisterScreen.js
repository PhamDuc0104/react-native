import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
import { Card, Text } from "react-native-paper";
import axios from "axios";
import { useRouter } from "expo-router";
import { API_URL, showAlert } from "./api";

const RegisterScreen = () => {
  const [username, setUsername] = useState(""); // state tên người dùng
  const [password, setPassword] = useState(""); // state mật khẩu
  const router = useRouter();

  const handleRegister = async () => {
    if (!username || !password) {
      showAlert("Registration Failed", "Please enter username and password");
      return;
    }
    try {
      // Gửi yêu cầu đăng ký đến server
      await axios.post(`${API_URL}/api/register`, { username, password });
      showAlert("Registration Successful", "You can now log in.");
      router.back(); // Quay về màn hình đăng nhập
    } catch (error) {
      console.error(error.response?.data);
      showAlert(
        "Registration Failed",
        error.response?.data || "User already exists or invalid data",
      );
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineSmall" style={styles.title}>
            Register
          </Text>
          <Text style={styles.paragraph}>Create a new account</Text>
          <TextInput
            style={styles.input}
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <Button title="Register" onPress={handleRegister} color="#6200ee" />
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  card: {
    padding: 20,
    borderRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
    textAlign: "center",
  },
  paragraph: {
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    marginBottom: 15,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 4,
    padding: 10,
  },
});

export default RegisterScreen;
