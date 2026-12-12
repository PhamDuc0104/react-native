// Nhập createSlice từ Redux Toolkit
import { createSlice } from "@reduxjs/toolkit";

// Định nghĩa trạng thái khởi tạo cho slice
const initialState = {
  tasks: [], // Mảng chứa danh sách công việc
  loading: false, // Trạng thái tải dữ liệu
  error: null, // Biến lưu thông tin lỗi khi có
};

// Tạo slice cho tasks
const tasksSlice = createSlice({
  name: "tasks", // Tên của slice
  initialState, // Trạng thái khởi tạo
  reducers: {
    fetchTasksStart(state) {
      // Bắt đầu tải dữ liệu
      state.loading = true;
      state.error = null;
    },
    fetchTasksSuccess(state, action) {
      // Tải dữ liệu thành công
      state.loading = false;
      state.tasks = action.payload; // Lưu dữ liệu vào tasks
    },
    fetchTasksError(state, action) {
      // Có lỗi khi tải dữ liệu
      state.loading = false;
      state.error = action.payload; // Lưu thông tin lỗi
    },
  },
});

// Xuất các action creators từ slice
export const { fetchTasksStart, fetchTasksSuccess, fetchTasksError } =
  tasksSlice.actions;

// Async action (Redux Thunk): gọi API lấy danh sách công việc từ JSONPlaceholder
export const fetchTasks = () => async (dispatch) => {
  dispatch(fetchTasksStart()); // Bắt đầu tải (bật loading)
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    if (!response.ok) {
      throw new Error("HTTP " + response.status); // API trả mã lỗi -> báo lỗi
    }
    const data = await response.json(); // Chuyển phản hồi thành JSON
    dispatch(fetchTasksSuccess(data)); // Lưu dữ liệu vào Redux Store
  } catch (error) {
    dispatch(fetchTasksError(error.message)); // Lưu lỗi vào Redux Store
  }
};

// Xuất reducer để dùng trong store
export default tasksSlice.reducer;
