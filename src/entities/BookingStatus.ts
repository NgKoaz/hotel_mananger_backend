import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class BookingStatus {
    @PrimaryGeneratedColumn({ name: "booking_id" })
    id!: number;

    @Column({ type: "varchar", length: 32 })
    name!: string;

    @Column({ type: "varchar", length: 256 })
    description!: string;
}