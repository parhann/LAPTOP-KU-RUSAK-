import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from "react-native";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin() {
    if (username.trim() === "" || password.trim() === "") {
      Alert.alert("Error", "Username dan Password tidak boleh kosong!");
      return;
    } else {
      router.replace("/main-screen/Home"); // pastikan path sesuai
    }
  }

  return (
    <View style={styles.container}>
      <Image source={require("../assets/images/logo.png")} style={styles.logo} />

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        Tidak punya akun?{" "}
        <Text style={styles.link} onPress={() => router.push("/Register")}>
          Sign Up
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0A2D7C", padding: 20 },
  logo: { width: 80, height: 80, marginBottom: 30 },
  input: { width: "100%", backgroundColor: "#fff", padding: 12, borderRadius: 8, marginBottom: 15 },
  button: { backgroundColor: "green", padding: 15, borderRadius: 25, width: "100%", alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  footerText: { marginTop: 20, color: "#fff" },
  link: { color: "orange", fontWeight: "bold" },
});