import { Ionicons } from "@expo/vector-icons";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MONO = Platform.select({
  android: "monospace",
  ios: "Menlo",
  default: "monospace",
});

const student = {
  name: "Phạm Minh Đức",
  mssv: "124000762",
  lop: "24AI111",
  truong: "Đại Học Lạc Hồng",
};

function InfoRow({
  label,
  value,
  last,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <View style={[styles.row, !last && styles.rowBorder]}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Hồ sơ sinh viên</Text>
        <Pressable style={styles.settingsButton}>
          <Ionicons name="settings-sharp" size={22} color="#BDBDBD" />
        </Pressable>
      </View>

      <View style={styles.content}>
        <Text style={styles.nameLabel}>Họ và Tên</Text>
        <Text style={styles.name}>{student.name}</Text>

        <View style={styles.card}>
          <InfoRow label="MSSV" value={student.mssv} />
          <InfoRow label="Lớp" value={student.lop} />
          <InfoRow label="Trường" value={student.truong} last />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#181818",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#2E2E2E",
  },
  headerTitle: {
    fontFamily: MONO,
    fontSize: 15,
    fontWeight: "bold",
    color: "#FFD60A",
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#3A3A3A",
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  nameLabel: {
    fontFamily: MONO,
    fontSize: 13,
    color: "#9E9E9E",
    marginBottom: 6,
  },
  name: {
    fontFamily: MONO,
    fontSize: 34,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#222222",
    borderRadius: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#2C2C2C",
  },
  rowLabel: {
    width: 95,
    fontFamily: MONO,
    fontSize: 13,
    color: "#9E9E9E",
  },
  rowValue: {
    flex: 1,
    fontFamily: MONO,
    fontSize: 17,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});
