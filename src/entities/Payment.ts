import { PaymentStatusEnum } from "../enums/PaymentStatus.enum";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";


@Entity()
export class Payment {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ name: "booking_id", nullable: false })
    bookingId!: number;
    
    @Column({ name: "booking_amount", type: "int" })
    bookingAmount!: number;

    @Column({ name: "adding_fee_amount", type: "int" })
    addingFeeAmount!: number;

    @Column({ name: "refunded_amount", type: "int" })
    refundedAmount!: number;

    @Column({ name: "paid_amount", type: "int" })
    paidAmount!: number;

    @Column({ name: "payment_status_id", type: "int" })
    paymentStatusId!: PaymentStatusEnum;
    
    @Column({ name: "updated_at", type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    updatedAt!: Date;
   
    @Column({ name: "created_at", type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    createdAt!: Date;
}
