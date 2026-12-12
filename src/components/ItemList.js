import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import axios from "axios";
import { API_URL, showAlert } from "./api";

const ItemList = () => {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Lấy danh sách items khi mở màn hình
  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const response = await axios.get(`${API_URL}/items`);
      setItems(response.data);
    } catch (error) {
      showAlert("Error", "Could not load items");
      console.error(error);
    }
  };

  const addItem = async () => {
    if (!name || !description) {
      showAlert("Error", "Please enter both name and description");
      return;
    }
    try {
      await axios.post(`${API_URL}/items`, { name, description });
      showAlert("Notice", "Item added successfully");
      loadItems();
      resetForm();
    } catch (error) {
      showAlert("Error", "Could not add item");
      console.error(error);
    }
  };

  const deleteItem = async (id) => {
    try {
      await axios.delete(`${API_URL}/items/${id}`);
      showAlert("Notice", "Item deleted successfully");
      loadItems();
    } catch (error) {
      showAlert("Error", "Could not delete item");
      console.error(error);
    }
  };

  const startEditing = (item) => {
    setEditingId(item._id);
    setName(item.name);
    setDescription(item.description);
  };

  const updateItem = async () => {
    if (!name || !description) {
      showAlert("Error", "Please enter both name and description");
      return;
    }
    try {
      await axios.put(`${API_URL}/items/${editingId}`, { name, description });
      showAlert("Notice", "Item updated successfully");
      loadItems();
      resetForm();
    } catch (error) {
      showAlert("Error", "Could not update item");
      console.error(error);
    }
  };

  const resetForm = () => {
    setName("");
    setDescription("");
    setEditingId(null);
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemText}>
        {item.name}: {item.description}
      </Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => startEditing(item)}
        >
          <Text style={styles.buttonText}>EDIT</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deleteItem(item._id)}
        >
          <Text style={styles.buttonText}>DELETE</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Item List</Text>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />
      {editingId ? (
        <View>
          <Button title="Update Item" onPress={updateItem} color="#007BFF" />
          <View style={styles.cancelButton}>
            <Button title="Cancel" onPress={resetForm} color="#6c757d" />
          </View>
        </View>
      ) : (
        <Button title="Add Item" onPress={addItem} color="#28A745" />
      )}
      <FlatList
        data={items}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        style={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Chưa có dữ liệu</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#343a40",
  },
  input: {
    height: 40,
    borderColor: "#ced4da",
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#ffffff",
  },
  cancelButton: {
    marginTop: 8,
  },
  itemContainer: {
    marginBottom: 10,
    padding: 15,
    backgroundColor: "#ffffff",
    borderRadius: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
    elevation: 2,
  },
  itemText: {
    fontSize: 16,
    color: "#495057",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  editButton: {
    backgroundColor: "#007BFF",
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginRight: 5,
  },
  deleteButton: {
    backgroundColor: "#dc3545",
    padding: 10,
    borderRadius: 5,
    flex: 1,
  },
  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
  },
  list: {
    marginTop: 20,
  },
  empty: {
    textAlign: "center",
    color: "#888888",
    marginTop: 20,
  },
});

export default ItemList;
