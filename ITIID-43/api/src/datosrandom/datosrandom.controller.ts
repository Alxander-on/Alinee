import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DatosRandomService } from './datosrandom.service';
import { CreateDatosRandomDto } from './dto/create-datosrandom.dto';
import { UpdateDatosRandomDto } from './dto/update-datosrandom.dto';

@Controller('datosrandom')
export class DatosRandomController {
  constructor(private readonly datosService: DatosRandomService) {}

  @Get('ping')
  ping() { return { ok: true, msg: 'pong datosrandom' }; }

  @Get()
  findAll() {
    return this.datosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.datosService.findOne(Number(id));
  }

  @Post()
  create(@Body() createDto: CreateDatosRandomDto) {
    return this.datosService.create(createDto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDto: UpdateDatosRandomDto) {
    return this.datosService.update(Number(id), updateDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.datosService.remove(Number(id));
  }
}
