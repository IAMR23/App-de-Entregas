import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Ingrese email y contraseña");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://192.168.1.123:5020/auth/login",
        {
          email,
          password,
        },
      );

      if (response.data.token) {
        // Guardar token en AsyncStorage
        await AsyncStorage.setItem("token", response.data.token);
        router.replace("/entregas");
      } else {
        Alert.alert("Error", "Email o contraseña incorrectos");
      }
    } catch (error: any) {
      console.log(error.response?.data || error.message);
      Alert.alert("Error", "No se pudo conectar al servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Login</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ width: "100%", borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <TextInput
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ width: "100%", borderWidth: 1, marginBottom: 20, padding: 8 }}
      />
      <Button
        title={loading ? "Cargando..." : "Ingresar"}
        onPress={handleLogin}
        disabled={loading}
      />
    </View>
  );
}
