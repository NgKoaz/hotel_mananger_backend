import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class PaymentTransaction {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: "payment_id", type: "int", nullable: false })
  paymentId!: number;

  @Column({ name: "gateway_transaction_id", type: "int", nullable: true })
  gatewayTransactionId!: number;

  @Column({ type: "int", nullable: false })
  amount!: number;

  @Column({ type: "varchar", length: 256, nullable: true, default: null })
  description?: string;

  @CreateDateColumn({
    name: "created_at",
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt!: Date;
}
