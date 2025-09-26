import { BookingItemTypeEnum } from "../enums/BookingItemType.enum";
import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class BookingItem {
    @PrimaryGeneratedColumn({ type: 'int' })
    id!: number;

    @Column({ name: "booking_id", type: "int" })
    bookingId!: number;

    @Column({ name: "unit_price", type: "int" })
    unitPrice!: number;

    @Column({ type: "int" })
    quantity!: number;

    @Column({ name: "item_type_id", type: "int" })
    itemTypeId!: BookingItemTypeEnum;

    @Column({ name: "item_id", type: "int" })
    itemId!: number;
}