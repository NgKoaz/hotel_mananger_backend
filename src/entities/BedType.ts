import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class BedType {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ nullable: false, type: "varchar", length: 64 })
    name!: string;

    @Column({ type: "varchar", length: 256, nullable: true, default: null })
    description?: string;
}