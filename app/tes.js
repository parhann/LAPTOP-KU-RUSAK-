import React from "react";
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.hello}>Hello Iqbal</Text>
          <Text style={styles.name}>Iqbal</Text>
        </View>
        <Image
          source={"../assets/images/logo.png" }
          style={styles.avatar}
        />
      </View>

      <View style={styles.infoBox}>
        <Text>Hari Ini {"\n"}Calori : - Gram</Text>
        <Text>Minggu Ini {"\n"}Calori : - Gram</Text>
        <Text>Bulan Ini {"\n"}Calori : - Gram</Text>
      </View>

      {/* Category */}
      <Text style={styles.categoryTitle}>Category</Text>
      <View style={styles.categoryRow}>
        <TouchableOpacity style={styles.categoryBtn}>
          <Ionicons name="fast-food" size={30} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryBtn}>
          <Ionicons name="barbell" size={30} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryBtn}>
          <Ionicons name="water" size={30} color="#000" />
        </TouchableOpacity>
      </View>



      <View style={styles.navbar}>
        <Ionicons name="search" size={28} color="black" />
        <Ionicons name="home" size={28} color="black" />
        <Ionicons name="person" size={28} color="black" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 15, paddingTop: 50 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#a3d4f7",
    padding: 15,
    borderRadius: 10,
  },
  hello: { fontSize: 16, fontWeight: "400" },
  name: { fontSize: 18, fontWeight: "700" },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  infoBox: {
    backgroundColor: "#eee",
    marginTop: 15,
    padding: 15,
    borderRadius: 10,
    gap: 10,
  },
  categoryTitle: { marginTop: 15, fontSize: 16, fontWeight: "700" },
  categoryRow: { flexDirection: "row", marginTop: 10, gap: 15 },
  categoryBtn: {
    backgroundColor: "#cce5ff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 10,
  },
  input: { flex: 1, padding: 8 },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 20,
  },
  productCard: {
    backgroundColor: "#f1f1f1",
    width: "48%",
    height: 100,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    
    padding: 15,
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
});
