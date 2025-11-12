import { IsString, IsOptional } from 'class-validator';

export class CreateIncidenteDto {
	@IsString()
	titulo: string;

	@IsString()
	descripcion: string;

	@IsOptional()
	@IsString()
	prioridad?: string;

	@IsOptional()
	@IsString()
	estado?: string;

	@IsOptional()
	@IsString()
	asignado_a?: string;

	@IsOptional()
	@IsString()
	reportado_por?: string;

	@IsOptional()
	@IsString()
	imagen?: string;

	// Campos adicionales del formulario
	@IsOptional()
	@IsString()
	id_empleado?: string;

	@IsOptional()
	@IsString()
	nombre_empleado?: string;

	@IsOptional()
	@IsString()
	area?: string;

	@IsOptional()
	@IsString()
	supervisor?: string;

	@IsOptional()
	@IsString()
	turno?: string;

	@IsOptional()
	@IsString()
	fecha_incidente?: string;

	@IsOptional()
	@IsString()
	hora_incidente?: string;

	@IsOptional()
	@IsString()
	ubicacion?: string;

	@IsOptional()
	@IsString()
	tipo_incidente?: string;

	@IsOptional()
	@IsString()
	descripcion_hecho?: string;

	@IsOptional()
	@IsString()
	lesiones_observadas?: string;

	@IsOptional()
	@IsString()
	primeros_auxilios?: string;

	@IsOptional()
	@IsString()
	hospital_referencia?: string;

	@IsOptional()
	@IsString()
	testigos?: string;

	@IsOptional()
	@IsString()
	equipo_seguridad?: string;

	@IsOptional()
	@IsString()
	causa_probable?: string;

	@IsOptional()
	@IsString()
	medidas_correctivas?: string;

	@IsOptional()
	@IsString()
	firma_supervisor?: string;

	@IsOptional()
	@IsString()
	firma_testigo?: string;

	@IsOptional()
	@IsString()
	firma_empleado?: string;

	@IsOptional()
	@IsString()
	fecha_cierre?: string;

	// Imágenes adicionales (pueden ser base64 o URLs)
	@IsOptional()
	@IsString()
	imagen_lugar?: string;

	@IsOptional()
	@IsString()
	imagen_equipo?: string;

	@IsOptional()
	@IsString()
	imagen_herida?: string;

	@IsOptional()
	@IsString()
	croquis?: string;

	@IsOptional()
	@IsString()
	informe_medico?: string;

	@IsOptional()
	@IsString()
	reporte_supervisor?: string;
}
