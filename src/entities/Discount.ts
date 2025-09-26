import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity()
export class Discount {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 32, nullable: true, unique: true })
  code?: string;

  @Column({ type: "varchar", length: 256, nullable: true, unique: true })
  description?: string;

  @Column({ type: "int" })
  percent!: number;

  @Column({ name: "max_amount", type: "int", nullable: true })
  maxAmount?: number;

  @Column({ name: "valid_from", type: "timestamp" })
  validFrom!: Date;

  @Column({ name: "valid_to", type: "timestamp" })
  validTo!: Date;

  @Column({ name: "used_count", type: "int", default: 0 })
  usedCount!: number;

  @Column({ name: "usage_limit", type: "int", default: 0 })
  usageLimit!: number;

  @Column({ name: "min_order_amount", type: "int", default: 0 })
  minOrderAmount!: number;

  @Column({ name: "is_active", type: "boolean", default: true })
  isActive!: boolean;

  @CreateDateColumn({ name: "created_at", type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdAt!: Date;
}
