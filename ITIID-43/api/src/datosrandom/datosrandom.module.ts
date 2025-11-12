import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatosRandom } from './entities/datosrandom.entity';
import { DatosRandomService } from './datosrandom.service';
import { DatosRandomController } from './datosrandom.controller';

@Module({
  imports: [TypeOrmModule.forFeature([DatosRandom])],
  controllers: [DatosRandomController],
  providers: [DatosRandomService],
  exports: [DatosRandomService]
})
export class DatosRandomModule {}
