import { Repository } from "typeorm";
import { Reserva } from "../entities/Reserva";
import { Habitacion } from "../entities/Habitacion";
import { CreateReservaDTO, UpdateReservaDTO } from "../dtos/ReservaDTO";

export class ReservaService {
  private reservaRepository: Repository<Reserva>;
  private habitacionRepository: Repository<Habitacion>;

  constructor(
    reservaRepository: Repository<Reserva>,
    habitacionRepository: Repository<Habitacion>
  ) {
    this.reservaRepository = reservaRepository;
    this.habitacionRepository = habitacionRepository;
  }

  async findAll(): Promise<Reserva[]> {
    return await this.reservaRepository.find();
  }

  async findById(id: string): Promise<Reserva | null> {
    return await this.reservaRepository.findOne({ where: { id } });
  }

  async create(data: CreateReservaDTO): Promise<Reserva> {
    // Obtener la habitación para calcular el precio
    const habitacion = await this.habitacionRepository.findOne({
      where: { id: data.habitacion_id }
    });

    // Calcular días de estadía
    const fechaEntrada = new Date(data.fecha_entrada);
    const fechaSalida = new Date(data.fecha_salida);
    const dias = Math.ceil(
      (fechaSalida.getTime() - fechaEntrada.getTime()) / (1000 * 60 * 60 * 24)
    );

    // Calcular precio total
    const precioNoche = habitacion ? Number(habitacion.precio_noche) : 0;
    const precioTotal = dias * precioNoche;

    // Crear la reserva
    const reserva = this.reservaRepository.create({
      habitacion_id: data.habitacion_id,
      huesped_id: data.huesped_id,
      fecha_entrada: fechaEntrada,
      fecha_salida: fechaSalida,
      precio_total: precioTotal,
      estado: "pendiente"
    });

    return await this.reservaRepository.save(reserva);
  }

  async update(id: string, data: UpdateReservaDTO): Promise<Reserva | null> {
    const reserva = await this.findById(id);
    if (!reserva) return null;

    Object.assign(reserva, data);
    return await this.reservaRepository.save(reserva);
  }

  async cancelar(id: string): Promise<Reserva | null> {
    const reserva = await this.findById(id);
    if (!reserva) return null;

    reserva.estado = "cancelada";
    return await this.reservaRepository.save(reserva);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.reservaRepository.delete(id);
    return result.affected !== 0;
  }
}
