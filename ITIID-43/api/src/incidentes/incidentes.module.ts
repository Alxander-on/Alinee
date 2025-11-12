import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IncidentesService } from './incidentes.service';
import { IncidentesController } from './incidentes.controller';
import { Incidente } from './entities/incidente.entity';

@Module({
	imports: [TypeOrmModule.forFeature([Incidente])],
	controllers: [IncidentesController],
	providers: [IncidentesService],
})
export class IncidentesModule {}
