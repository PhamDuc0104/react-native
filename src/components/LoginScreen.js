import React, { useState, useEffect } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
import { Card, Text } from "react-native-paper";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { API_URL, showAlert } from "./api";

const LoginScreen = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  // Nếu đã có token (đã đăng nhập trước đó) thì vào thẳng Home
  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem("token");
      if (token) {
        router.replace("/home");
      }
    };
    checkToken();
  }, []);

  const handleLogin = async () => {
    if (!username || !password) {
      showAlert("Login Failed", "Please enter username and password");
      return;
    }
    try {
      // Gửi yêu cầu đăng nhập đến server
      const response = await axios.post(`${API_URL}/api/login`, {
        username,
        password,
      });
      await AsyncStorage.setItem("token", response.data.token); // Lưu token
      showAlert("Login Successful");
      router.replace("/home"); // Chuyển sang màn hình chính
    } catch (error) {
      console.error(error.response?.data);
      showAlert("Login Failed", "Invalid username or password");
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineSmall" style={styles.title}>
            Login
          </Text>
          <Text style={styles.paragraph}>Please enter your credentials</Text>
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
          <Button title="Login" onPress={handleLogin} color="#6200ee" />
          <View style={styles.registerButton}>
            <Button
              title="Register"
              onPress={() => router.push("/register")}
              color="#03dac6"
            />
          </View>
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
  registerButton: {
    marginTop: 10,
  },
});

export default LoginScreen;
