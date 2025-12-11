import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // 👈 hide semua header
      }}
    >
      <Stack.Screen name="SplashScreen" />
      <Stack.Screen name="index3" />
      <Stack.Screen name="register" />
      <Stack.Screen name="main-screen" />
    </Stack>
  );
}