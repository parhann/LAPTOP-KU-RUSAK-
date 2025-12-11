import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.hello}>Hello Iqbal</Text>
            <Text style={styles.name}>....</Text>
          </View>
          <Image source={require("../../assets/images/pfp.jpeg")} style={styles.avatar} />        
          </View>

        <View style={styles.infoBox}>
          <Text>Hari Ini {"\n"}Calori : - Gram</Text>
          <Text>Minggu Ini {"\n"}Calori : - Gram</Text>
          <Text>Bulan Ini {"\n"}Calori : - Gram</Text>
        </View>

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
      </ScrollView>
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 15, paddingTop: 50 },
  scrollContent: { paddingBottom: 20 },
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
  categoryTitle: { marginTop: 15, fontSize: 20, fontWeight: "700" },
  categoryRow: { flexDirection: "row", marginTop: 20, gap: 15 },
  categoryBtn: {
    backgroundColor: "#cce5ff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
});
