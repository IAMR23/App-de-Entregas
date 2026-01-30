import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Entrega = {
  id: number;
  observacion: string;
  fecha: string;
  estado: string;
  cliente: {
    cliente: string;
    cedula: string;
    telefono: string;
    correo: string;
    direccion: string;
  };
  detalleEntregas: {
    id: number;
    cantidad: number;
    modelo: { nombre: string };
    dispositivoMarca: {
      marca: { nombre: string };
      dispositivo: { nombre: string };
    };
    formaPago: { nombre: string };
    ubicacion: string;
  }[];
  obsequiosEntrega: {
    id: number;
    obsequio: { nombre: string };
    cantidad: number;
  }[];
};

export default function Entregas() {
  const [entregas, setEntregas] = useState<Entrega[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEntregas = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        if (!token) return;

        // Decodificar token para obtener usuarioAgenciaId
        const payload: any = jwtDecode(token);
        const usuarioAgenciaId =
          payload.usuario.agenciaPrincipal.usuarioAgenciaId;

        // Hacer request a la API
        const response = await axios.get(
          `http://localhost:5020/entregas/mis-entregas/${usuarioAgenciaId}`,
          { headers: { Authorization: `Bearer ${token}` } },
        );

        setEntregas(response.data);
      } catch (error) {
        console.log("Error cargando entregas:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEntregas();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (entregas.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No hay entregas asignadas.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {entregas.map((entrega) => (
        <View key={entrega.id} style={styles.card}>
          <Text style={styles.title}>Entrega #{entrega.id}</Text>
          <Text>Fecha: {new Date(entrega.fecha).toLocaleString()}</Text>
          <Text>Estado: {entrega.estado}</Text>
          <Text>Observación: {entrega.observacion}</Text>

          <Text style={styles.subtitle}>Cliente:</Text>
          <Text>Nombre: {entrega.cliente.cliente}</Text>
          <Text>Cédula: {entrega.cliente.cedula}</Text>
          <Text>Teléfono: {entrega.cliente.telefono}</Text>
          <Text>Correo: {entrega.cliente.correo}</Text>
          <Text>Dirección: {entrega.cliente.direccion}</Text>

          <Text style={styles.subtitle}>Detalle de Entregas:</Text>
          {entrega.detalleEntregas.map((detalle) => (
            <View key={detalle.id} style={styles.subCard}>
              <Text>
                Dispositivo: {detalle.dispositivoMarca.dispositivo.nombre}
              </Text>
              <Text>Marca: {detalle.dispositivoMarca.marca.nombre}</Text>
              <Text>Modelo: {detalle.modelo.nombre}</Text>
              <Text>Cantidad: {detalle.cantidad}</Text>
              <Text>Forma de Pago: {detalle.formaPago.nombre}</Text>
              <Text>Ubicación: {detalle.ubicacion}</Text>
            </View>
          ))}

          <Text style={styles.subtitle}>Obsequios:</Text>
          {entrega.obsequiosEntrega.map((obsequio) => (
            <Text key={obsequio.id}>
              {obsequio.obsequio.nombre} x {obsequio.cantidad}
            </Text>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
  subCard: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    padding: 5,
    marginVertical: 5,
    backgroundColor: "#fff",
  },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  subtitle: { fontWeight: "bold", marginTop: 10 },
});
