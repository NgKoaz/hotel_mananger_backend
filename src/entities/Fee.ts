import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Fee {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    paymentId!: number;

    @Column({ type: "int", default: 0 })
    amount!: number;

    @Column({ type: "varchar", length: 256, nullable: true, default: null })
    description?: string;
}
