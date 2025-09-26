import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Addon {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", length: 128 })
    name!: string;

    @Column({ name: "base_price", type: "int", default: 0 })
    basePrice!: number;

    @Column({ type: "varchar", length: 256, nullable: true, default: null })
    description?: string;

    @Column({ name: "is_active", type: "boolean", default: false })
    isActive!: boolean;

    @Column({ name: "is_deleted", type: "boolean", default: false })
    isDeleted!: boolean;
}
