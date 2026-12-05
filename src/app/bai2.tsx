import {
    Button,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { useEventHandlers } from "../hooks/eventHandlers";

export default function BaiTap2() {
  const {
    inputValue,
    textValue,
    editTextValue,
    handleViewClick,
    handleButtonClick,
    handleTextClick,
    handleInputChange,
    handleEditTextChange,
    handleTextViewClick,
  } = useEventHandlers();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Xử lý sự kiện OnClick</Text>

      {/* 1. View: View không có onPress nên bọc bằng Pressable */}
      <Pressable onPress={handleViewClick}>
        <View>
          <Text style={styles.label}>Nhấn vào đây để xử lý sự kiện View</Text>
        </View>
      </Pressable>

      {/* 2. Text */}
      <Text style={styles.label} onPress={handleTextClick}>
        Nhấn vào đây để xử lý sự kiện Text
      </Text>

      {/* 3. TextInput */}
      <TextInput
        style={styles.input}
        placeholder="Nhập thông tin tại đây..."
        placeholderTextColor="#888888"
        value={inputValue}
        onChangeText={handleInputChange}
      />

      {/* 4. TextView: dùng Text để hiển thị giá trị */}
      <Text style={styles.label}>Giá trị hiện tại: {textValue}</Text>

      {/* 5. EditText: dùng TextInput thứ hai */}
      <TextInput
        style={styles.input}
        placeholder="Nhập giá trị cho EditText..."
        placeholderTextColor="#888888"
        value={editTextValue}
        onChangeText={handleEditTextChange}
      />

      {/* 6. Button */}
      <View style={styles.button}>
        <Button
          title="Nhấn vào đây"
          color="#2196F3"
          onPress={handleButtonClick}
        />
      </View>
      <View style={styles.button}>
        <Button
          title="Cập nhật TextView"
          color="#2196F3"
          onPress={handleTextViewClick}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 6,
  },
  label: {
    fontSize: 16,
    color: "#000000",
    marginBottom: 4,
  },
  input: {
    fontSize: 16,
    color: "#000000",
    paddingVertical: 10,
    paddingHorizontal: 6,
    marginBottom: 6,
  },
  button: {
    marginBottom: 2,
  },
});
