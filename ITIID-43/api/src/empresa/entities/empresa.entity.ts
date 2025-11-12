import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity('empresa')
export class Empresa {
    @PrimaryGeneratedColumn()
    id_empresa: number;

    @Column()
    razonsocial: string;

    @Column()
    rfc: string;
    
    @Column()
    fecha:  string;

    @Column()
    representante:  string;

    @Column()
    curp: string;

    @Column()
    domicilio: string;

    @Column()
    telefono: string;

    
    @Column()
    correo:  string;

    @Column()
    actividad:  string;

    
    @Column()
    capital:  string;

    @Column()
    nempleados: string;

    @Column()
    banco: string;
    
    @Column()
    sitio:  string;

    @Column()
    regimen:  string;

    @Column()
    notario:  string;

    @Column('text', { nullable: true })
    imagen: string;
}