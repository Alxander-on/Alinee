import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('incidentes')
export class Incidente {
    @PrimaryGeneratedColumn()
    id_incidente: number;

    @Column({ type: 'varchar', length: 100 })
    titulo: string;

    @Column({ type: 'text' })
    descripcion: string;

    @Column({ type: 'varchar', length: 50 })
    prioridad: string;

    @Column({ type: 'varchar', length: 50 })
    estado: string;

    @Column({ type: 'varchar', length: 100 })
    asignado_a: string;

    @Column({ type: 'varchar', length: 100 })
    reportado_por: string;

    @CreateDateColumn()
    fecha_reporte: Date;

    @Column({ type: 'varchar', nullable: true })
    imagen: string;

    @UpdateDateColumn()
    ultima_actualizacion: Date;

    // Campos adicionales solicitados en el formulario de incidente
    @Column({ type: 'varchar', length: 50, nullable: true })
    id_empleado: string;

    @Column({ type: 'varchar', length: 150, nullable: true })
    nombre_empleado: string;

    @Column({ type: 'varchar', length: 150, nullable: true })
    area: string;

    @Column({ type: 'varchar', length: 150, nullable: true })
    supervisor: string;

    @Column({ type: 'varchar', length: 50, nullable: true })
    turno: string;

    @Column({ type: 'varchar', length: 50, nullable: true })
    fecha_incidente: string;

    @Column({ type: 'varchar', length: 50, nullable: true })
    hora_incidente: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    ubicacion: string;

    @Column({ type: 'varchar', length: 150, nullable: true })
    tipo_incidente: string;

    @Column({ type: 'text', nullable: true })
    descripcion_hecho: string;

    @Column({ type: 'text', nullable: true })
    lesiones_observadas: string;

    @Column({ type: 'text', nullable: true })
    primeros_auxilios: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    hospital_referencia: string;

    @Column({ type: 'text', nullable: true })
    testigos: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    equipo_seguridad: string;

    @Column({ type: 'text', nullable: true })
    causa_probable: string;

    @Column({ type: 'text', nullable: true })
    medidas_correctivas: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    firma_supervisor: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    firma_testigo: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    firma_empleado: string;

    @Column({ type: 'varchar', length: 50, nullable: true })
    fecha_cierre: string;

    // Imágenes adicionales
    @Column({ type: 'text', nullable: true })
    imagen_lugar: string;

    @Column({ type: 'text', nullable: true })
    imagen_equipo: string;

    @Column({ type: 'text', nullable: true })
    imagen_herida: string;

    @Column({ type: 'text', nullable: true })
    croquis: string;

    @Column({ type: 'text', nullable: true })
    informe_medico: string;

    @Column({ type: 'text', nullable: true })
    reporte_supervisor: string;
}
