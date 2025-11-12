import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, HttpException, HttpStatus } from '@nestjs/common';
import { IncidentesService } from './incidentes.service';
import { CreateIncidenteDto } from './dto/create-incidente.dto';
import { UpdateIncidenteDto } from './dto/update-incidente.dto';
import { Incidente } from './entities/incidente.entity';

@Controller('incidentes')
export class IncidentesController {
	constructor(private readonly incidentesService: IncidentesService) {}

	@Get('ping')
	ping() {
		return { status: 'ok', message: 'API de incidentes funcionando', timestamp: new Date().toISOString() };
	}

	@Post('test')
	async createTest(): Promise<Incidente> {
		const ejemplo: CreateIncidenteDto = {
			titulo: 'Incidente de Prueba',
			descripcion: 'Descripción de prueba',
			prioridad: 'Media',
			estado: 'Abierto',
			asignado_a: 'Soporte',
			reportado_por: 'Usuario'
		};
		return await this.incidentesService.create(ejemplo);
	}

	@Post()
	async create(@Body() createIncidenteDto: CreateIncidenteDto): Promise<Incidente> {
		try {
			console.log('🐞 [IncidentesController.create] Body recibido:', createIncidenteDto);
			return await this.incidentesService.create(createIncidenteDto);
		} catch (error: any) {
			const message = error && typeof error === 'object' && 'message' in error ? String((error as any).message) : String(error);
			throw new HttpException(`Error al crear incidente: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@Get()
	async findAll(): Promise<Incidente[]> {
		try {
			return await this.incidentesService.findAll();
		} catch (error: any) {
			const message = error && typeof error === 'object' && 'message' in error ? String((error as any).message) : String(error);
			throw new HttpException(`Error al obtener incidentes: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@Get(':id')
	async findOne(@Param('id', ParseIntPipe) id: number): Promise<Incidente> {
		try {
			const item = await this.incidentesService.findOne(id);
			if (!item) throw new HttpException(`Incidente con ID ${id} no encontrado`, HttpStatus.NOT_FOUND);
			return item;
		} catch (error: any) {
			const message = error && typeof error === 'object' && 'message' in error ? String((error as any).message) : String(error);
			throw new HttpException(`Error al obtener incidente: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@Patch(':id')
	async update(@Param('id', ParseIntPipe) id: number, @Body() updateIncidenteDto: UpdateIncidenteDto): Promise<Incidente> {
		try {
			console.log(`🐞 [IncidentesController.update] id=${id} Body:`, updateIncidenteDto);
			const updated = await this.incidentesService.update(id, updateIncidenteDto);
			if (!updated) throw new HttpException(`Incidente con ID ${id} no encontrado`, HttpStatus.NOT_FOUND);
			return updated;
		} catch (error: any) {
			const message = error && typeof error === 'object' && 'message' in error ? String((error as any).message) : String(error);
			throw new HttpException(`Error al actualizar incidente: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@Delete(':id')
	async remove(@Param('id', ParseIntPipe) id: number) {
		try {
			const res = await this.incidentesService.remove(id);
			if (!res || !res.affected) throw new HttpException(`Incidente con ID ${id} no encontrado`, HttpStatus.NOT_FOUND);
		} catch (error: any) {
			const message = error && typeof error === 'object' && 'message' in error ? String((error as any).message) : String(error);
			throw new HttpException(`Error al eliminar incidente: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
}

