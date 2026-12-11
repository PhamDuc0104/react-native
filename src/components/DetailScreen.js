// Khai báo thư viện React
import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router"; // Thay cho route, navigation
import { PRODUCTS } from "../data/products";

// Khai báo component DetailScreen
const DetailScreen = () => {
  const router = useRouter();
  const { message, productId } = useLocalSearchParams(); // Nhận dữ liệu từ HomeScreen
  const product = PRODUCTS.find((item) => item.id === productId);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Màn hình Chi tiết</Text>
      <Text style={styles.message}>{message}</Text>

      {product && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{product.name}</Text>
          <Text style={styles.cardPrice}>
            Giá: {product.price.toLocaleString("vi-VN")} đ
          </Text>
          <Text style={styles.cardDesc}>{product.description}</Text>
        </View>
      )}

      <Button title="Quay lại" onPress={() => router.back()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#F2F2F2",
  },
  title: {
    fontSize: 24,
  },
  message: {
    marginTop: 4,
    marginBottom: 12,
  },
  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
  },
  cardPrice: {
    fontSize: 16,
    color: "#E53935",
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 15,
    color: "#444444",
  },
});

export default DetailScreen;
