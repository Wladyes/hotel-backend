export interface CreateReservaDTO {
  habitacion_id: string;
  huesped_id: string;
  fecha_entrada: string;
  fecha_salida: string;
}

export interface UpdateReservaDTO {
  fecha_entrada?: string;
  fecha_salida?: string;
  estado?: string;
}

export interface ReservaResponseDTO {
  id: string;
  habitacion_id: string;
  huesped_id: string;
  fecha_entrada: Date;
  fecha_salida: Date;
  precio_total: number;
  estado: string;
  createdAt: Date;
  updatedAt: Date;
}
