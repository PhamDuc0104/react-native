import React, { useState, useCallback } from "react";
import {
  View,
  TextInput,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useRouter, useFocusEffect } from "expo-router";
import { API_URL } from "./api";

const AVATAR =
  "https://png.pngtree.com/element_our/20200610/ourlarge/pngtree-default-avatar-image_2237213.jpg";

const HomeScreen = () => {
  const router = useRouter();
  const [username, setUsername] = useState("");

  // Mỗi lần vào màn hình: kiểm tra token và lấy thông tin người dùng từ API
  useFocusEffect(
    useCallback(() => {
      const loadUser = async () => {
        const token = await AsyncStorage.getItem("token");
        if (!token) {
          router.replace("/login"); // Chưa đăng nhập -> về Login
          return;
        }
        try {
          const res = await axios.get(`${API_URL}/api/user`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUsername(res.data.username);
        } catch (error) {
          if (
            error.response &&
            (error.response.status === 401 || error.response.status === 403)
          ) {
            await AsyncStorage.removeItem("token"); // Token hết hạn -> đăng nhập lại
            router.replace("/login");
          }
        }
      };
      loadUser();
    }, []),
  );

  const handleLogout = async () => {
    await AsyncStorage.removeItem("token"); // Xóa token
    router.replace("/login"); // Quay về trang đăng nhập
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TextInput
          style={styles.searchInput}
          placeholder={
            username
              ? `${username} ơi, bạn đang nghĩ gì thế?`
              : "Bạn đang nghĩ gì thế?"
          }
          placeholderTextColor="#bbb"
        />
        <View style={styles.headerRight}>
          <MaterialIcons
            name="video-call"
            size={25}
            color="#fff"
            style={styles.icon}
          />
          <MaterialIcons
            name="notifications"
            size={25}
            color="#fff"
            style={styles.icon}
          />
          <View style={styles.icon}>
            <Button title="Logout" onPress={handleLogout} color="#f44336" />
          </View>
        </View>
      </View>

      {/* Stories Section */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.storiesSection}
      >
        <View style={styles.story}>
          <Image source={{ uri: AVATAR }} style={styles.storyImage} />
          <View style={styles.addStoryIcon}>
            <FontAwesome name="plus" size={15} color="#fff" />
          </View>
          <Text style={styles.storyText}>Tạo tin</Text>
        </View>
        {["Văn A", "Văn B", "Văn C"].map((name) => (
          <View style={styles.story} key={name}>
            <Image source={{ uri: AVATAR }} style={styles.storyImage} />
            <Text style={styles.storyText}>{name}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Post Section */}
      <View style={styles.postSection}>
        <View style={styles.post}>
          <View style={styles.postHeader}>
            <Image source={{ uri: AVATAR }} style={styles.postProfileImage} />
            <View>
              <Text style={styles.postProfileName}>Kỹ Năng Tạch Môn</Text>
              <Text style={styles.postTime}>50 phút trước</Text>
            </View>
          </View>
          <Text style={styles.postText}>
            100% chỉ copy code chứ không tìm hiểu 😂😂 #knst
          </Text>
          <Image source={{ uri: AVATAR }} style={styles.postImage} />
        </View>

        <View style={styles.post}>
          <View style={styles.postHeader}>
            <Image source={{ uri: AVATAR }} style={styles.postProfileImage} />
            <View>
              <Text style={styles.postProfileName}>Kỹ Năng Sinh Tồn</Text>
              <Text style={styles.postTime}>30 phút trước</Text>
            </View>
          </View>
          <Text style={styles.postText}>
            100% tìm hiểu về code và tác dụng của nó 😂😂 #knst
          </Text>
          <Image source={{ uri: AVATAR }} style={styles.postImage} />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1c1e21",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#242526",
  },
  searchInput: {
    flex: 1,
    backgroundColor: "#3a3b3c",
    borderRadius: 20,
    paddingHorizontal: 15,
    color: "#fff",
    height: 40,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 10,
  },
  icon: {
    marginLeft: 10,
  },
  storiesSection: {
    flexDirection: "row",
    padding: 10,
  },
  story: {
    position: "relative",
    marginRight: 10,
  },
  storyImage: {
    width: 100,
    height: 150,
    borderRadius: 10,
  },
  addStoryIcon: {
    position: "absolute",
    bottom: 30,
    left: 10,
    backgroundColor: "#1877F2",
    borderRadius: 20,
    padding: 5,
  },
  storyText: {
    color: "#fff",
    textAlign: "center",
    marginTop: 5,
  },
  postSection: {
    padding: 10,
  },
  post: {
    backgroundColor: "#242526",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  postProfileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  postProfileName: {
    color: "#fff",
    fontWeight: "bold",
  },
  postTime: {
    color: "#888",
    fontSize: 12,
  },
  postText: {
    color: "#fff",
    marginBottom: 10,
  },
  postImage: {
    width: "100%",
    height: 300,
    borderRadius: 10,
  },
});

export default HomeScreen;
