import { Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, Column } from "typeorm";

@Entity()
export class Amenity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ nullable: false, type: "varchar", length: 128 })
    name!: string;

    @Column({ type: "varchar", length: 256, nullable: true, default: null })
    description?: string;
}