import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";

export default function Layout() {
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkLogin = async () => {
      const token = await AsyncStorage.getItem("token");
      if (token) setIsLoggedIn(true);
      setLoading(false);
    };
    checkLogin();
  }, []);

  if (loading) return null; // Loader

  return (
    <Stack>
      {!isLoggedIn && (
        <Stack.Screen name="login" options={{ headerShown: false }} />
      )}

      {isLoggedIn && (
        <Stack.Screen name="/entregas" options={{ headerShown: false }} />
      )}
    </Stack>
  );
}
