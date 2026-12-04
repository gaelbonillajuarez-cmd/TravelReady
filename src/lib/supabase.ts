import { createClient } from "@supabase/supabase-js"; // Importa la función oficial para crear el cliente de Supabase

// Lee la URL del proyecto desde las variables de entorno públicas de Expo (.env)
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? "";

// Lee la clave pública (anon key) desde el archivo .env
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? "";

// Valida en desarrollo que las variables existan antes de hacer peticiones a Supabase
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Faltan EXPO_PUBLIC_SUPABASE_URL o EXPO_PUBLIC_SUPABASE_ANON_KEY en tu archivo .env"
  );
}

// Crea y exporta el cliente de Supabase para usarlo en packingDatasource.ts
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false, // No guarda sesión de usuario porque la app funciona sin login
    autoRefreshToken: false, // Evita intentos de refrescar sesión de usuario inexistente
    detectSessionInUrl: false, // Recomendado en React Native para no leer tokens desde URL
  },
});