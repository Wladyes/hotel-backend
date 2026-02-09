export interface CreateHotelDTO {
  nombre: string;
  direccion: string;
  ciudad: string;
  estrellas: number;
}

export interface UpdateHotelDTO {
  nombre?: string;
  direccion?: string;
  ciudad?: string;
  estrellas?: number;
}

export interface HotelResponseDTO {
  id: string;
  nombre: string;
  direccion: string;
  ciudad: string;
  estrellas: number;
  createdAt: Date;
  updatedAt: Date;
}
