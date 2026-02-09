import { Repository } from "typeorm";
import { Habitacion } from "../entities/Habitacion";
import { CreateHabitacionDTO, UpdateHabitacionDTO } from "../dtos/HabitacionDTO";

export class HabitacionService {
  private habitacionRepository: Repository<Habitacion>;

  constructor(habitacionRepository: Repository<Habitacion>) {
    this.habitacionRepository = habitacionRepository;
  }

  async findAll(): Promise<Habitacion[]> {
    return await this.habitacionRepository.find();
  }

  async findById(id: string): Promise<Habitacion | null> {
    return await this.habitacionRepository.findOne({ where: { id } });
  }

  async findByHotelId(hotelId: string): Promise<Habitacion[]> {
    return await this.habitacionRepository.find({ where: { hotel_id: hotelId } });
  }

  async create(data: CreateHabitacionDTO): Promise<Habitacion> {
    const habitacion = this.habitacionRepository.create(data);
    return await this.habitacionRepository.save(habitacion);
  }

  async update(id: string, data: UpdateHabitacionDTO): Promise<Habitacion | null> {
    const habitacion = await this.findById(id);
    if (!habitacion) return null;

    Object.assign(habitacion, data);
    return await this.habitacionRepository.save(habitacion);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.habitacionRepository.delete(id);
    return result.affected !== 0;
  }
}
