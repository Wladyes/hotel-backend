import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Habitacion } from "./Habitacion";
import { Huesped } from "./Huesped";

@Entity("reservas")
export class Reserva extends BaseEntity {
  @Column({ type: "date" })
  fecha_entrada: Date;

  @Column({ type: "date" })
  fecha_salida: Date;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  precio_total: number;

  @Column({ type: "varchar", length: 20, default: "pendiente" })
  estado: string;

  @Column({ type: "uuid" })
  habitacion_id: string;

  @Column({ type: "uuid" })
  huesped_id: string;

  @ManyToOne(() => Habitacion, (habitacion) => habitacion.reservas)
  @JoinColumn({ name: "habitacion_id" })
  habitacion: Habitacion;

  @ManyToOne(() => Huesped, (huesped) => huesped.reservas)
  @JoinColumn({ name: "huesped_id" })
  huesped: Huesped;
}
