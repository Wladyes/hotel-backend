import { Repository } from "typeorm";
import { Huesped } from "../entities/Huesped";
import { CreateHuespedDTO, UpdateHuespedDTO } from "../dtos/HuespedDTO";

export class HuespedService {
  private huespedRepository: Repository<Huesped>;

  constructor(huespedRepository: Repository<Huesped>) {
    this.huespedRepository = huespedRepository;
  }

  async findAll(): Promise<Huesped[]> {
    return await this.huespedRepository.find();
  }

  async findById(id: string): Promise<Huesped | null> {
    return await this.huespedRepository.findOne({ where: { id } });
  }

  async findByEmail(email: string): Promise<Huesped | null> {
    return await this.huespedRepository.findOne({ where: { email } });
  }

  async create(data: CreateHuespedDTO): Promise<Huesped> {
    const huesped = this.huespedRepository.create(data);
    return await this.huespedRepository.save(huesped);
  }

  async update(id: string, data: UpdateHuespedDTO): Promise<Huesped | null> {
    const huesped = await this.findById(id);
    if (!huesped) return null;

    Object.assign(huesped, data);
    return await this.huespedRepository.save(huesped);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.huespedRepository.delete(id);
    return result.affected !== 0;
  }
}
