import { Entity, PrimaryGeneratedColumn, CreateDateColumn, Column } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ name: "first_name", type: "varchar", length: 64 })
    firstName?: string;
    
    @Column({ name: "last_name", type: "varchar", length: 64 })
    lastName?: string;
    
    @Column({ name: "username", type: "varchar", length: 64 })
    username?: string;
    
    @Column({ name: "password", type: "varchar", length: 64 })
    password?: string;
    
    @Column({ name: "email", unique: true, type: "varchar", length: 64 })
    email?: string;
    
    @Column({ name: "phone", unique: true, type: "varchar", length: 16 })
    phone?: string;
    
    @Column({ name: "is_active", type: "boolean", default: true })
    isActive!: boolean;

    @Column({ type: 'bigint', default: 0 })
    lastLogin!: number; 

    @Column({
        name: "created_at",
        type: "timestamp", 
        default: () => "CURRENT_TIMESTAMP",
      })
    createdAt!: Date;
}
