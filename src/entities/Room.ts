import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";


@Entity()
export class Room {
    @PrimaryGeneratedColumn()
    id!: number;
  
    @Column({ name: "room_number", nullable: false })
    roomNumber!: number;
    
    @Column({ name: "floor_id", nullable: false })
    floorId!: number;
  
    @Column({ name: "room_type_id", nullable: false })
    roomTypeId!: number;
    
    @Column({ name: "room_status_id", nullable: false })
    roomStatusId!: number;

    @Column({ name: "is_deleted", type: "boolean", default: false })
    isDeleted!: boolean;
}