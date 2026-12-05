import React from "react";
import {
  View,
  Text,
  FlatList,
  SectionList,
  Pressable,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

// Dữ liệu cho FlatList
const DATA = [
  { id: "1", title: "Item 1" },
  { id: "2", title: "Item 2" },
  { id: "3", title: "Item 3" },
];

// Dữ liệu cho SectionList
const SECTION_DATA = [
  { title: "Món chính", data: ["Phở", "Bún chả", "Cơm tấm"] },
  { title: "Món tráng miệng", data: ["Chè", "Bánh flan", "Kem"] },
];

const FlatListSectionList = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>FlatList:</Text>
      <FlatList
        style={styles.flatList}
        data={DATA}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <Pressable onPress={() => alert(item.title)}>
            <Text style={styles.item}>{item.title}</Text>
          </Pressable>
        )}
      />

      <Text style={styles.label}>SectionList:</Text>
      <SectionList
        style={styles.sectionList}
        sections={SECTION_DATA}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => alert(item)}>
            <Text style={styles.item}>{item}</Text>
          </TouchableOpacity>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.header}>{title}</Text>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F2F2F2" },
  label: { fontSize: 13, marginTop: 4 },
  flatList: { flexGrow: 0 },
  sectionList: { flex: 1 },
  item: { padding: 10, borderBottomWidth: 1, borderBottomColor: "#ccc" },
  header: { fontWeight: "bold", fontSize: 18, marginVertical: 10 },
});

export default FlatListSectionList;
