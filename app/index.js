import { StyleSheet, View } from "react-native";
import { Redirect, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import SplashScreen from "./SplashScreen"; // Pastikan nama komponen dimulai dengan huruf kapital

export default function Main() {
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setLoading(false);
  //   }, 2000); // Menunggu 2 detik sebelum mengalihkan ke halaman lain

  //   return () => clearTimeout(timer);
  // }, []);

  // if (loading) {
  //   return (
  //     <View style={{ flex: 1 }}>
  //       <SplashScreen />  {/* Pastikan SplashScreen di-render dengan benar */}
  //     </View>
  //   );
  // }

  // return <Redirect href="./index3" />; // Setelah splashscreen selesai, redirect ke halaman lain
  const router = useRouter()

  useEffect(() => {
    setTimeout(() => {
      router.replace('SplashScreen')
    }, 0)
  }, [])

  return null
}
