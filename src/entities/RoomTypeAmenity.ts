import { Entity, Column, PrimaryColumn } from "typeorm";

@Entity()
export class RoomTypeAmenity {
    @PrimaryColumn({ name: "room_type_id" })
    roomTypeId!: number;
  
    @PrimaryColumn({ name: "amenity_id" })
    amenityId!: number;
  
    @Column({ type: "int", default: 1 })
    quantity!: number;
}