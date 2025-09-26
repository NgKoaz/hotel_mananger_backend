import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity()
export class Guest {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: "first_name", type: "varchar", length: 32 })
  firstName!: string;

  @Column({ name: "last_name", type: "varchar", length: 32 })
  lastName!: string;

  @Column({ type: "varchar", length: 64 })
  email!: string;

  @Column({ type: "varchar", length: 16 })
  phone!: string;

  @CreateDateColumn({
    name: "created_at",
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt!: Date;
}