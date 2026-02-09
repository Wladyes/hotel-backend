export interface CreateHuespedDTO {
  nombre: string;
  email: string;
  telefono: string;
  documento: string;
}

export interface UpdateHuespedDTO {
  nombre?: string;
  email?: string;
  telefono?: string;
  documento?: string;
}

export interface HuespedResponseDTO {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  documento: string;
  createdAt: Date;
  updatedAt: Date;
}
