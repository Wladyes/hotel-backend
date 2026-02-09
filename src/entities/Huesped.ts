import { Entity, Column, OneToMany } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Reserva } from "./Reserva";

@Entity("huespedes")
export class Huesped extends BaseEntity {
  @Column({ type: "varchar", length: 100 })
  nombre: string;

  @Column({ type: "varchar", length: 100 })
  email: string;

  @Column({ type: "varchar", length: 20 })
  telefono: string;

  @Column({ type: "varchar", length: 20 })
  documento: string;

  @OneToMany(() => Reserva, (reserva) => reserva.huesped)
  reservas: Reserva[];
}
