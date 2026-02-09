import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Hotel } from "./Hotel";
import { Reserva } from "./Reserva";

@Entity("habitaciones")
export class Habitacion extends BaseEntity {
  @Column({ type: "varchar", length: 10 })
  numero: string;

  @Column({ type: "varchar", length: 20 })
  tipo: string;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  precio_noche: number;

  @Column({ type: "boolean", default: true })
  disponible: boolean;

  @Column({ type: "uuid" })
  hotel_id: string;

  @ManyToOne(() => Hotel, (hotel) => hotel.habitaciones)
  @JoinColumn({ name: "hotel_id" })
  hotel: Hotel;

  @OneToMany(() => Reserva, (reserva) => reserva.habitacion)
  reservas: Reserva[];
}
