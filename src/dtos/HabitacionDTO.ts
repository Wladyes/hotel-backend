export interface CreateHabitacionDTO {
  hotel_id: string;
  numero: string;
  tipo: string;
  precio_noche: number;
  disponible?: boolean;
}

export interface UpdateHabitacionDTO {
  numero?: string;
  tipo?: string;
  precio_noche?: number;
  disponible?: boolean;
}

export interface HabitacionResponseDTO {
  id: string;
  hotel_id: string;
  numero: string;
  tipo: string;
  precio_noche: number;
  disponible: boolean;
  createdAt: Date;
  updatedAt: Date;
}
