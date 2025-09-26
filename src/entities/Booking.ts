import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "./User";
import { PaymentStatus } from "./PaymentStatus";
import { BookingStatus } from "./BookingStatus";
import { BookingStatusEnum } from "../enums/BookingStatus.enum";

@Entity()
export class Booking {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: "user_id", nullable: false })
  userId!: number;

  @Column({ name: "guest_id", nullable: true })
  guestId!: number;

  @Column({ name: "checkin_date", type: "timestamp" })
  checkinDate!: Date;

  @Column({ name: "checkout_date", type: "timestamp" })
  checkoutDate!: Date;

  @Column({ name: "actual_checkin_date", type: "timestamp", nullable: true })
  actualCheckinDate!: Date;

  @Column({ name: "actual_checkout_date", type: "timestamp", nullable: true })
  actualCheckoutDate!: Date;

  @Column({ name: "num_children", type: "int", default: 0 })
  numChildren!: number;

  @Column({ name: "num_adults", type: "int", default: 1 })
  numAdults!: number;

  @Column({ name: "booking_status_id", nullable: false })
  bookingStatusId!: BookingStatusEnum;

  @Column({ type: "varchar", length: 256, nullable: true, default: null })
  description?: string;

  @UpdateDateColumn({ name: "updated_at", type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  updatedAt!: Date;

  @CreateDateColumn({ name: "created_at", type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdAt!: Date;

  @ManyToOne(() => User, (user: User) => user.id, { lazy: true })
  @JoinColumn({ name: "user_id" })
  user!: Promise<User>;

  @ManyToOne(() => PaymentStatus, (ps: PaymentStatus) => ps.id, { lazy: true })
  @JoinColumn({ name: "payment_status_id" })
  paymentStatus!: Promise<PaymentStatus>;

  @ManyToOne(() => BookingStatus, (bs: BookingStatus) => bs.id, { lazy: true })
  @JoinColumn({ name: "booking_status_id" })
  bookingStatus!: Promise<BookingStatus>;
}
