// Nhập configureStore từ Redux Toolkit
import { configureStore } from "@reduxjs/toolkit";
// Nhập reducer cho tasks từ TasksSlice
import tasksReducer from "./TasksSlice";

// Tạo store với configureStore
const store = configureStore({
  // Định nghĩa reducer cho store
  reducer: {
    tasks: tasksReducer, // Gán reducer tasks cho tên 'tasks'
  },
  // Middleware mặc định của Redux Toolkit đã bao gồm redux-thunk
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

// Xuất store để sử dụng trong ứng dụng
export default store;
