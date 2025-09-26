import { Entity, PrimaryColumn } from "typeorm";

@Entity()
export class UserRole {
    @PrimaryColumn({ name: "user_id" })
    userId!: number;
  
    @PrimaryColumn({ name: "role_id" })
    roleId!: number;
}