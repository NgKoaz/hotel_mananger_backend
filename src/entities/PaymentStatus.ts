import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class PaymentStatus {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", length: 32 })
    name!: string;

    @Column({ type: "varchar", length: 256, nullable: true, default: null })
    description?: string;
}