import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class RoomType {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", length: 256, nullable: false })
    name!: string;

    @Column({ name: "base_price", type: "int", nullable: false })
    basePrice!: number;

    @Column({ name: "max_adults", type: "int", default: 0 })
    maxAdults!: number;

    @Column({ name: "max_children", type: "int", default: 0 })
    maxChildren!: number;

    @Column({ type: "int", default: 0 })
    area!: number;

    @Column({ name: "view_type_id", type: "int", nullable: false })
    viewTypeId!: number;

    @Column({ type: "varchar", length: 256, nullable: true })
    description?: string;
    
    @Column({ name: "is_deleted", type: "boolean", default: false })
    isDeleted!: boolean;
}
