import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class RoomStatus {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ nullable: false })
    name!: string;

    @Column({ type: "varchar", length: 256, nullable: true, default: null })
    description?: string;
}
