import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DatosRandom } from './entities/datosrandom.entity';
import { CreateDatosRandomDto } from './dto/create-datosrandom.dto';
import { UpdateDatosRandomDto } from './dto/update-datosrandom.dto';

@Injectable()
export class DatosRandomService {
  constructor(
    @InjectRepository(DatosRandom)
    private readonly datosRepo: Repository<DatosRandom>,
  ) {}

  async create(createDto: CreateDatosRandomDto): Promise<DatosRandom> {
    const entity = this.datosRepo.create(createDto as any);
    const saved = await this.datosRepo.save(entity as any);
    return saved as DatosRandom;
  }

  async findAll(): Promise<DatosRandom[]> {
    return await this.datosRepo.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number): Promise<DatosRandom | null> {
    return await this.datosRepo.findOneBy({ id });
  }

  async update(id: number, updateDto: UpdateDatosRandomDto): Promise<DatosRandom> {
    await this.datosRepo.update(id, updateDto as any);
    return this.findOne(id) as Promise<DatosRandom>;
  }

  async remove(id: number): Promise<boolean> {
    const res = await this.datosRepo.delete(id);
    return res.affected > 0;
  }
}
