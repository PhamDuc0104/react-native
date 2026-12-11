// Khai báo thư viện React
import React from "react";
import { View, Text, Button, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router"; // Thay cho prop navigation
import { PRODUCTS } from "../data/products";

// Khai báo component HomeScreen
const HomeScreen = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Màn hình chính</Text>
      <Button
        title="Đi đến Màn hình Chi tiết"
        onPress={() =>
          // Giống navigation.navigate('Detail', { message: 'Hello from Home!' })
          router.push({
            pathname: "/detail",
            params: { message: "Hello from Home!" },
          })
        }
      />

      <Text style={styles.subtitle}>Danh sách sản phẩm</Text>
      {PRODUCTS.map((product) => (
        <Pressable
          key={product.id}
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
          onPress={() =>
            router.push({
              pathname: "/detail",
              params: {
                message: "Bạn đã chọn " + product.name,
                productId: product.id,
              },
            })
          }
        >
          <Text style={styles.cardTitle}>{product.name}</Text>
          <Text style={styles.cardPrice}>
            {product.price.toLocaleString("vi-VN")} đ
          </Text>
        </Pressable>
      ))}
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 32,
    marginBottom: 12,
  },
  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 14,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.6,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  cardPrice: {
    fontSize: 16,
    color: "#E53935",
  },
});

export default HomeScreen;
