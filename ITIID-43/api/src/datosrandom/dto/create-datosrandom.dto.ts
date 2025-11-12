import { IsOptional, IsString, IsInt } from 'class-validator';

export class CreateDatosRandomDto {
  @IsOptional()
  @IsString()
  telefono?: string;

  @IsOptional()
  @IsString()
  etiqueta?: string;

  @IsOptional()
  @IsString()
  codigo_seguridad?: string;

  @IsOptional()
  @IsInt()
  edad?: number;

  @IsOptional()
  @IsString()
  imagen_1?: string;

  @IsOptional()
  @IsString()
  imagen_2?: string;

  @IsOptional()
  @IsString()
  imagen_3?: string;
}
