import { ScrollView, StyleSheet, Text, View } from "react-native";

type SinhVien = {
  ten: string;
  diemSo: number;
  diemRenLuyen: number;
};

const danhSach: SinhVien[] = [
  { ten: "Nguyen Van A", diemSo: 8.9, diemRenLuyen: 7 },
  { ten: "Nguyen Van B", diemSo: 4.9, diemRenLuyen: 10 },
  { ten: "Nguyen Van D", diemSo: 10, diemRenLuyen: 10 },
  { ten: "Nguyen Van E", diemSo: 10, diemRenLuyen: 2 },
];

// Tạo bản sao rồi sắp xếp giảm dần, không làm thay đổi mảng gốc
const theoDiemSo = [...danhSach].sort((a, b) => b.diemSo - a.diemSo);
const theoRenLuyen = [...danhSach].sort(
  (a, b) => b.diemRenLuyen - a.diemRenLuyen,
);

export default function BaiTap1() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>
        Danh sách sinh viên có điểm số từ cao xuống thấp:
      </Text>
      {theoDiemSo.map((sv) => (
        <Text key={"so-" + sv.ten} style={styles.item}>
          {sv.ten}: {sv.diemSo}
        </Text>
      ))}

      <View style={styles.spacer} />

      <Text style={styles.title}>
        Danh sách sinh viên có điểm rèn luyện từ cao xuống thấp:
      </Text>
      {theoRenLuyen.map((sv) => (
        <Text key={"rl-" + sv.ten} style={styles.item}>
          {sv.ten}: {sv.diemRenLuyen}
        </Text>
      ))}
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
  item: {
    fontSize: 16,
    color: "#000000",
    marginBottom: 4,
  },
  spacer: {
    height: 6,
  },
});
