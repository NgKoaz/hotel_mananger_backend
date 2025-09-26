import { Entity, Column, PrimaryColumn } from "typeorm";


@Entity()
export class RoomTypeBedType {
    @PrimaryColumn({ name: "room_type_id" })
    roomTypeId!: number;
  
    @PrimaryColumn({ name: "bet_type_id" })
    bedTypeId!: number;
  
    @Column({ type: "int", default: 1 })
    quantity!: number;
}