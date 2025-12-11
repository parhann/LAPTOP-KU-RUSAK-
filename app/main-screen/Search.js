import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Ini Halaman Search</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // take full height
    justifyContent: "center", // center vertically
    alignItems: "center", // center horizontally
    backgroundColor: "#f5f5f5", // light background
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
});
