import { useState } from "react";

export const useEventHandlers = () => {
  const [inputValue, setInputValue] = useState(""); // Trạng thái cho TextInput
  const [textValue, setTextValue] = useState(""); // Trạng thái cho TextView
  const [editTextValue, setEditTextValue] = useState(""); // Trạng thái cho EditText

  const handleViewClick = () => {
    alert("View clicked!"); // Hiển thị thông báo khi View được nhấn
  };

  const handleButtonClick = () => {
    alert("Button clicked!"); // Hiển thị thông báo khi Button được nhấn
  };

  const handleTextClick = () => {
    alert("Text clicked!"); // Hiển thị thông báo khi Text được nhấn
  };

  const handleInputChange = (text) => {
    setInputValue(text); // Cập nhật giá trị TextInput
  };

  const handleEditTextChange = (text) => {
    setEditTextValue(text); // Cập nhật giá trị EditText
  };

  const handleTextViewClick = () => {
    // Cập nhật TextView từ TextInput, nếu trống thì lấy từ EditText
    setTextValue(inputValue || editTextValue);
  };

  return {
    inputValue,
    textValue,
    editTextValue,
    handleViewClick,
    handleButtonClick,
    handleTextClick,
    handleInputChange,
    handleEditTextChange,
    handleTextViewClick,
  };
};
