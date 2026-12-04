// Perfil elegido al entrar a la app para personalizar ropa e higiene
export type UserGender = "hombre" | "mujer";

// Climas disponibles para las recomendaciones de equipaje
export type ClimateType = "cold" | "warm" | "rain";

// Opciones de vista o filtro del menú lateral izquierdo
export type MenuFilter = "climate" | "all" | "pending" | "packed";

// Representa un registro completo de la tabla trips en Supabase
export interface Trip {
  id: number; // Identificador único del viaje
  name: string; // Nombre del viaje (ej. "Viaje a Puebla")
  gender: UserGender; // Perfil seleccionado ('hombre' o 'mujer')
  climate: ClimateType; // Clima del destino ('cold', 'warm' o 'rain')
  created_at: string; // Fecha/hora de creación generada en Supabase
}

// Representa un registro completo de la tabla packing_items en Supabase
export interface PackingItem {
  id: number; // Identificador único del artículo
  trip_id: number; // Relación con el viaje al que pertenece el artículo
  name: string; // Nombre del artículo (ej. "Chamarra", "Rastrillo")
  category: string; // Categoría (ej. "Higiene", "Clima", "Ropa", "General")
  is_packed: boolean; // Indica si ya está empacado (true) o pendiente (false)
}

// Datos necesarios para insertar un viaje nuevo
export interface CreateTripInput {
  name: string; // Nombre del viaje
  gender: UserGender; // Perfil del usuario
  climate: ClimateType; // Clima inicial
}

// Datos necesarios para insertar un artículo nuevo dentro de un viaje
export interface CreatePackingItemInput {
  trip_id: number; // ID del viaje activo
  name: string; // Nombre del artículo
  category: string; // Categoría del artículo
}