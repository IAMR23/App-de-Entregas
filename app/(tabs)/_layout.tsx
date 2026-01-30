import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="entregas-realizadas"
        options={{ title: "Entregas Realizadas" }}
      />
      <Tabs.Screen name="entregas" options={{ title: "Mis Entregas" }} />
      <Tabs.Screen name="salir" options={{ title: "Salir" }} />
    </Tabs>
  );
}
