/* eslint-disable */
import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, HttpException, HttpStatus, ValidationPipe } from '@nestjs/common';
// Swagger decorators removed to avoid optional dependency in this environment
import { EmpresaService } from './empresa.service';
import { CreateEmpresa } from './dto/create-empresa.dto';
import { UpdateEmpresa } from './dto/update-empresa.dto';
import { Empresa } from './entities/empresa.entity';

@Controller('empresa')
export class EmpresaController {
  constructor(private readonly empresaService: EmpresaService) {}

  @Get('ping')
  ping(): { status: string; message: string; timestamp: string } {
    return { status: 'ok', message: 'API de empresas funcionando', timestamp: new Date().toISOString() };
  }

  @Post('test')
  async createTest(): Promise<Empresa> {
    try {
      const empresaTest: CreateEmpresa = {
        razonsocial: 'Empresa de Pruebas S.A.',
        rfc: 'XAXX010101000',
        fecha: '2025-10-27',
        representante: 'Juan Pérez González',
        curp: 'PERJ800101HDFXXX01',
        domicilio: 'Calle Principal #123, Colonia Centro',
        telefono: '5555555555',
        correo: 'contacto@empresaprueba.com',
        actividad: 'Desarrollo de Software y Consultoría',
        capital: '1000000',
        nempleados: '25',
        banco: 'Banco Nacional de México',
        sitio: 'www.empresa-prueba.com',
        regimen: 'Régimen General de Ley',
        notario: 'Lic. José Notario Público',
        imagen: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII='
      };

      return await this.empresaService.create(empresaTest);
    } catch (error: any) {
      const message = error && typeof error === 'object' && 'message' in error ? String((error as any).message) : String(error);
      throw new HttpException(`Error al crear empresa de prueba: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post()
  async create(@Body() createEmpresaDto: CreateEmpresa): Promise<Empresa> {
    try {
      console.log('🐞 [EmpresaController.create] Body recibido:', createEmpresaDto);
      return await this.empresaService.create(createEmpresaDto);
    } catch (error: any) {
      const message = error && typeof error === 'object' && 'message' in error ? String((error as any).message) : String(error);
      throw new HttpException(`Error al crear empresa: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get()
  async findAll(): Promise<Empresa[]> {
    try {
      return await this.empresaService.findAll();
    } catch (error: any) {
      const message = error && typeof error === 'object' && 'message' in error ? String((error as any).message) : String(error);
      throw new HttpException(`Error al obtener empresas: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get(':id_empresa')
  async findOne(@Param('id_empresa', ParseIntPipe) id_empresa: number): Promise<Empresa> {
    try {
      const empresa = await this.empresaService.findOne(id_empresa);
      if (!empresa) {
        throw new HttpException(`Empresa con ID ${id_empresa} no encontrada`, HttpStatus.NOT_FOUND);
      }
      return empresa;
    } catch (error: any) {
      const message = error && typeof error === 'object' && 'message' in error ? String((error as any).message) : String(error);
      throw new HttpException(`Error al obtener empresa: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Patch(':id_empresa')
  async update(
    @Param('id_empresa', ParseIntPipe) id_empresa: number,
    @Body() updateEmpresaDto: UpdateEmpresa
  ): Promise<Empresa> {
    try {
      console.log(`🐞 [EmpresaController.update] id=${id_empresa} Body recibido:`, updateEmpresaDto);
      const empresa = await this.empresaService.update(id_empresa, updateEmpresaDto);
      if (!empresa) {
        throw new HttpException(`Empresa con ID ${id_empresa} no encontrada`, HttpStatus.NOT_FOUND);
      }
      return empresa;
    } catch (error: any) {
      const message = error && typeof error === 'object' && 'message' in error ? String((error as any).message) : String(error);
      throw new HttpException(`Error al actualizar empresa: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Delete(':id_empresa')
  async remove(@Param('id_empresa', ParseIntPipe) id_empresa: number): Promise<void> {
    try {
      const result = await this.empresaService.remove(id_empresa);
      if (!result || !result.affected) {
        throw new HttpException(`Empresa con ID ${id_empresa} no encontrada`, HttpStatus.NOT_FOUND);
      }
    } catch (error: any) {
      const message = error && typeof error === 'object' && 'message' in error ? String((error as any).message) : String(error);
      throw new HttpException(`Error al eliminar empresa: ${message}`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}


