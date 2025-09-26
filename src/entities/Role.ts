import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Role {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", length: 64, nullable: false })
    name!: string;
}