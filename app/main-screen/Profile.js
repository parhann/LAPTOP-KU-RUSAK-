import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const Router = useRouter();
  function handleLogout() {
    Router.replace("../index3")
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </View>

      <View style={styles.profileContainer}>
        <View style={styles.avatarContainer}>
          <Image
            source={require("../../assets/images/pfp.jpeg")} // ganti sesuai path image kamu
            style={styles.avatar}
          />
          <TouchableOpacity style={styles.cameraBtn}>
            <Ionicons name="camera" size={16} color="#000" />
          </TouchableOpacity>
        </View>
        <Text style={styles.name}>M. Iqbal Maulana F</Text>
        <Text style={styles.subtitle}>Meow Meow</Text>
      </View>

      {/* Menu Box */}
      <View style={styles.menuBox}>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="lock-closed" size={20} color="#000" />
          <Text style={styles.menuText}>Change Password</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="heart" size={20} color="#000" />
          <Text style={styles.menuText}>Favorite</Text>
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out" size={20} color="red" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#e5e5e5" },
  header: { padding: 15 },
  profileContainer: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  avatarContainer: { position: "relative" },
  avatar: { width: 80, height: 80, borderRadius: 40 },
  cameraBtn: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 4,
  },
  name: { marginTop: 10, fontSize: 16, fontWeight: "600" },
  subtitle: { fontSize: 14, color: "#666" },
  menuBox: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 10,
    padding: 15,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  menuText: { marginLeft: 10, fontSize: 14 },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
    marginHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  logoutText: {
    marginLeft: 8,
    fontSize: 14,
    color: "red",
    fontWeight: "600",
  },
});
