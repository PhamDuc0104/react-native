import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { PaperProvider } from "react-native-paper";
import { Provider } from "react-redux";
import store from "../store/Store";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PaperProvider
        settings={{
          icon: (props: any) => <MaterialCommunityIcons {...props} />,
        }}
      >
        <Stack>
          <Stack.Screen name="index" options={{ title: "Lab 8" }} />
          <Stack.Screen name="tasks" options={{ title: "Bài 1 - Task List" }} />
          <Stack.Screen name="contacts" options={{ title: "Contacts" }} />
          <Stack.Screen name="add-contact" options={{ title: "AddContact" }} />
        </Stack>
      </PaperProvider>
    </Provider>
  );
}
