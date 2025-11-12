import { PartialType } from '@nestjs/mapped-types';
import { CreateDatosRandomDto } from './create-datosrandom.dto';

export class UpdateDatosRandomDto extends PartialType(CreateDatosRandomDto) {}
