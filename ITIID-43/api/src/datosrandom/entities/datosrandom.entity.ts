import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('datosrandom')
export class DatosRandom {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  telefono: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  etiqueta: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  codigo_seguridad: string;

  @Column({ type: 'int', nullable: true })
  edad: number;

  @Column({ type: 'text', nullable: true })
  imagen_1: string;

  @Column({ type: 'text', nullable: true })
  imagen_2: string;

  @Column({ type: 'text', nullable: true })
  imagen_3: string;

  @CreateDateColumn()
  created_at: Date;
}
