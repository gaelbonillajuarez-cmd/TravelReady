import { Ionicons } from "@expo/vector-icons"; // Íconos vectoriales de Ionicons
import { LinearGradient } from "expo-linear-gradient"; // Fondo con degradado suave
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native"; // Componentes base de React Native
import { UserGender } from "../types/packingItem.entity"; // Tipo 'hombre' | 'mujer'

// Propiedades que recibe esta pantalla desde src/app/index.tsx
interface GenderSelectScreenProps {
  onSelectGender: (gender: UserGender) => void; // Envía el género elegido al estado principal
}

export default function GenderSelectScreen({
  onSelectGender,
}: GenderSelectScreenProps) {
  return (
    <LinearGradient colors={["#E0F2FE", "#F8FAFC"]} style={styles.gradient}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Ícono y nombre de la aplicación */}
          <View style={styles.logoBadge}>
            <Ionicons name="briefcase-outline" size={30} color="#0284C7" />
          </View>
          <Text style={styles.appName}>Maleta por Clima</Text>

          <Text style={styles.title}>¿Quién prepara la maleta?</Text>
          <Text style={styles.subtitle}>
            Selecciona tu perfil para adaptar las sugerencias de higiene y ropa.
          </Text>

          {/* Tarjeta para seleccionar perfil Hombre */}
          <TouchableOpacity
            style={styles.card}
            onPress={() => onSelectGender("hombre")} // Guarda 'hombre' y avanza
          >
            <View style={styles.iconCircle}>
              <Ionicons name="man-outline" size={28} color="#0284C7" />
            </View>
            <View style={styles.cardTextBox}>
              <Text style={styles.cardTitle}>Hombre</Text>
              <Text style={styles.cardDesc}>
                Recomendaciones de higiene y ropa para hombre
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>

          {/* Tarjeta para seleccionar perfil Mujer */}
          <TouchableOpacity
            style={styles.card}
            onPress={() => onSelectGender("mujer")} // Guarda 'mujer' y avanza
          >
            <View style={styles.iconCircle}>
              <Ionicons name="woman-outline" size={28} color="#0284C7" />
            </View>
            <View style={styles.cardTextBox}>
              <Text style={styles.cardTitle}>Mujer</Text>
              <Text style={styles.cardDesc}>
                Recomendaciones de higiene y ropa para mujer
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1, // Ocupa toda la pantalla con el degradado
  },
  safeArea: {
    flex: 1, // Respeta áreas seguras del dispositivo
  },
  container: {
    flex: 1, // Centra verticalmente el contenido
    justifyContent: "center", // Alineación vertical al centro
    paddingHorizontal: 22, // Márgenes laterales cómodos
  },
  logoBadge: {
    width: 60, // Ancho del contenedor del ícono
    height: 60, // Alto del contenedor del ícono
    borderRadius: 20, // Esquinas redondeadas
    backgroundColor: "#FFFFFF", // Fondo blanco
    alignItems: "center", // Centra horizontalmente
    justifyContent: "center", // Centra verticalmente
    alignSelf: "center", // Centra la caja en la pantalla
    marginBottom: 10, // Separación inferior
  },
  appName: {
    fontSize: 15, // Nombre de la app arriba del título
    fontWeight: "700", // Negrita
    color: "#0284C7", // Azul cielo
    textAlign: "center", // Centrado
    marginBottom: 8, // Separación inferior
  },
  title: {
    fontSize: 26, // Título principal de selección
    fontWeight: "800", // Extra negrita
    color: "#0F172A", // Azul oscuro
    textAlign: "center", // Centrado
  },
  subtitle: {
    fontSize: 14, // Texto explicativo
    color: "#64748B", // Gris suave
    textAlign: "center", // Centrado
    marginTop: 8, // Separación superior
    marginBottom: 28, // Espacio antes de las tarjetas
    lineHeight: 20, // Altura de línea cómoda
  },
  card: {
    flexDirection: "row", // Ícono, textos y flecha en fila
    alignItems: "center", // Centra verticalmente
    backgroundColor: "#FFFFFF", // Tarjeta blanca limpia
    padding: 16, // Espaciado interno
    borderRadius: 16, // Bordes redondeados
    marginBottom: 14, // Separación entre tarjetas
    borderWidth: 1, // Borde sutil
    borderColor: "#BAE6FD", // Celeste claro
  },
  iconCircle: {
    width: 48, // Ancho del círculo del ícono
    height: 48, // Alto del círculo del ícono
    borderRadius: 24, // Círculo perfecto
    backgroundColor: "#E0F2FE", // Fondo celeste suave
    alignItems: "center", // Centra ícono
    justifyContent: "center", // Centra ícono
    marginRight: 14, // Separación del texto
  },
  cardTextBox: {
    flex: 1, // Ocupa el espacio restante
  },
  cardTitle: {
    fontSize: 17, // Título de opción
    fontWeight: "700", // Negrita
    color: "#0F172A", // Texto oscuro
  },
  cardDesc: {
    fontSize: 13, // Descripción breve
    color: "#64748B", // Gris medio
    marginTop: 2, // Separación pequeña
  },
});