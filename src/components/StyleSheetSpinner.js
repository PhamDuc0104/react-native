import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Dữ liệu trái cây (giả lập dữ liệu lấy từ server)
const FRUITS = [
  "Apple",
  "Banana",
  "Orange",
  "Mango",
  "Pineapple",
  "Grape",
  "Watermelon",
  "Strawberry",
  "Papaya",
  "Peach",
];

const StyleSheetSpinner = () => {
  const [loading, setLoading] = useState(true); // Trạng thái Spinner
  const [fruits, setFruits] = useState([]); // Danh sách trái cây đã tải
  const [query, setQuery] = useState(""); // Nội dung ô tìm kiếm
  const [showSuggestions, setShowSuggestions] = useState(false); // Hiện/ẩn gợi ý

  // Giả lập tải dữ liệu mất 1.5 giây -> hiển thị Spinner trong lúc chờ
  useEffect(() => {
    const timer = setTimeout(() => {
      setFruits(FRUITS);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Lọc trái cây có chứa từ khóa (không phân biệt hoa thường)
  const keyword = query.trim().toLowerCase();
  const results =
    keyword === ""
      ? fruits
      : fruits.filter((fruit) => fruit.toLowerCase().includes(keyword));

  // AutoComplete: khi gõ chữ thì hiện gợi ý
  const handleChangeText = (text) => {
    setQuery(text);
    setShowSuggestions(text.trim() !== "");
  };

  // Khi chọn một gợi ý: điền vào ô và ẩn danh sách gợi ý
  const handleSelect = (fruit) => {
    setQuery(fruit);
    setShowSuggestions(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Fruit Selector</Text>

      {/* Ô nhập liệu AutoComplete */}
      <TextInput
        style={styles.input}
        placeholder="Nhập tên trái cây..."
        placeholderTextColor="#999999"
        value={query}
        onChangeText={handleChangeText}
        editable={!loading}
      />

      {/* Danh sách gợi ý */}
      {showSuggestions && results.length > 0 && (
        <View style={styles.suggestionBox}>
          {results.map((fruit) => (
            <Pressable key={fruit} onPress={() => handleSelect(fruit)}>
              <Text style={styles.suggestionText}>{fruit}</Text>
            </Pressable>
          ))}
        </View>
      )}

      {/* Spinner khi đang tải, GridView khi đã có dữ liệu */}
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2F80ED" />
          <Text style={styles.loadingText}>Đang tải dữ liệu...</Text>
        </View>
      ) : results.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyText}>Không tìm thấy trái cây phù hợp</Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item}
          numColumns={2} // Hiển thị dạng lưới 2 cột (GridView)
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => (
            <View style={styles.gridItem}>
              <Text style={styles.gridText}>{item}</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
};

// Các kiểu dáng cho thành phần (StyleSheet)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F2",
    paddingHorizontal: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000",
    marginTop: 8,
    marginBottom: 12,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CCCCCC",
    paddingVertical: 10,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  suggestionBox: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: "#CCCCCC",
    marginHorizontal: 8,
    paddingVertical: 2,
  },
  suggestionText: {
    fontSize: 13,
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 10,
    color: "#555555",
  },
  emptyText: {
    color: "#888888",
  },
  grid: {
    paddingTop: 40,
    paddingBottom: 20,
  },
  row: {
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
  gridItem: {
    flex: 1,
    margin: 8,
    height: 48,
    backgroundColor: "#F3C6F7",
    alignItems: "center",
    justifyContent: "center",
  },
  gridText: {
    fontSize: 13,
    color: "#000000",
  },
});

export default StyleSheetSpinner;
