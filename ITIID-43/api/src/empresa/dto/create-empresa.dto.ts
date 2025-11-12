import { IsString, MaxLength, MinLength, IsEmail, isNumber } from "class-validator";

export class CreateEmpresa {
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  razonsocial: string;

  @IsString()
  @MinLength(5)
  @MaxLength(255)
  rfc: string;

  @IsString()
  @MinLength(5)
  @MaxLength(255)
  fecha: string;

  @IsString()
  @MinLength(5)
  @MaxLength(255)
  representante: string;

  
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  curp: string;

  
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  domicilio: string;

  
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  telefono: string;



  
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  @IsEmail()
  correo: string;

  
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  actividad: string;

  
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  capital: string;

  @IsString()
  @MinLength(1)
  @MaxLength(255)
  nempleados: string;

  @IsString()
  @MinLength(5)
  @MaxLength(255)
  banco: string;

  @IsString()
  @MinLength(5)
  @MaxLength(255)
  sitio: string;

  
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  regimen: string;

  
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  notario: string;


  @IsString()
  imagen: string;
}