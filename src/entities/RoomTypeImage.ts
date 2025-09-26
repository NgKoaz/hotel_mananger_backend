import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class RoomTypeImage {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: "room_type_id", nullable: false })
  roomTypeId!: number;

  @Column({ name: "image_url", type: "varchar", length: 512 })
  imageUrl!: string;

  @Column({ name: "is_primary", type: "bigint", default: 0 })
  isPrimary!: number;

  @Column({ name: "sort_order", type: "bigint", default: 0 })
  sortOrder!: number;

  @Column({
    name: "uploaded_at",
    type: "timestamp", // PostgreSQL/MySQL đều ok
    default: () => "CURRENT_TIMESTAMP",
  })
  uploadedAt!: Date;
}
