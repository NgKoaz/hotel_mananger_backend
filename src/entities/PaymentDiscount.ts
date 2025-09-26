import { Entity, Column, PrimaryColumn } from "typeorm";

@Entity()
export class PaymentDiscount {
    @PrimaryColumn({ name: "payment_id" })
    paymentId!: number;

    @Column({ name: "discount_id" })
    discountId!: number;
}