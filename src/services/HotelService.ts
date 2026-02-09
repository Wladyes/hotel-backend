import { Repository } from "typeorm";
import { Hotel } from "../entities/Hotel";
import { CreateHotelDTO, UpdateHotelDTO } from "../dtos/HotelDTO";

export class HotelService {
  private hotelRepository: Repository<Hotel>;

  constructor(hotelRepository: Repository<Hotel>) {
    this.hotelRepository = hotelRepository;
  }

  async findAll(): Promise<Hotel[]> {
    return await this.hotelRepository.find();
  }

  async findById(id: string): Promise<Hotel | null> {
    return await this.hotelRepository.findOne({ where: { id } });
  }

  async create(data: CreateHotelDTO): Promise<Hotel> {
    const hotel = this.hotelRepository.create(data);
    return await this.hotelRepository.save(hotel);
  }

  async update(id: string, data: UpdateHotelDTO): Promise<Hotel | null> {
    const hotel = await this.findById(id);
    if (!hotel) return null;

    Object.assign(hotel, data);
    return await this.hotelRepository.save(hotel);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.hotelRepository.delete(id);
    return result.affected !== 0;
  }
}
