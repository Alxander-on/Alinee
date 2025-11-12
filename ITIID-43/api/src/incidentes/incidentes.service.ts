import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeepPartial, DeleteResult } from 'typeorm';
import { Incidente } from './entities/incidente.entity';
import { CreateIncidenteDto } from './dto/create-incidente.dto';
import { UpdateIncidenteDto } from './dto/update-incidente.dto';

@Injectable()
export class IncidentesService {
	constructor(
		@InjectRepository(Incidente)
		private readonly incidenteRepository: Repository<Incidente>,
	) {}

	async create(createIncidenteDto: CreateIncidenteDto): Promise<Incidente> {
		const entity = this.incidenteRepository.create(createIncidenteDto as DeepPartial<Incidente>);
		return await this.incidenteRepository.save(entity);
	}

	async findAll(): Promise<Incidente[]> {
		return await this.incidenteRepository.find();
	}

	async findOne(id: number): Promise<Incidente | null> {
		return await this.incidenteRepository.findOneBy({ id_incidente: id });
	}

	async update(id: number, updateIncidenteDto: UpdateIncidenteDto): Promise<Incidente | null> {
		await this.incidenteRepository.update(id, updateIncidenteDto as DeepPartial<Incidente>);
		return this.findOne(id);
	}

	async remove(id: number): Promise<DeleteResult> {
		return await this.incidenteRepository.delete(id);
	}
}
