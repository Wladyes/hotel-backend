import { Entity, Column, OneToMany } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Habitacion } from "./Habitacion";

@Entity("hoteles")
export class Hotel extends BaseEntity {
  @Column({ type: "varchar", length: 100 })
  nombre: string;

  @Column({ type: "varchar", length: 200 })
  direccion: string;

  @Column({ type: "varchar", length: 50 })
  ciudad: string;

  @Column({ type: "int" })
  estrellas: number;

  @OneToMany(() => Habitacion, (habitacion) => habitacion.hotel)
  habitaciones: Habitacion[];
}
