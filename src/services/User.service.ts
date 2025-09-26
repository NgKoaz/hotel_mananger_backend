// services/user.service.ts
import { AppDataSource } from "../data-source";
import { User } from "../entities/User";
import { SingletonService } from "../decorators/service.decorator";
import { RoleService } from "./Role.service";
import { UserRoleService } from "./UserRole.service";
import { RoleEnum } from "../enums/Role.enum";
import bcrypt from "bcryptjs";
import { Repository } from "typeorm";

@SingletonService()
export class UserService {
    private roleService: RoleService;
    private userRoleService: UserRoleService;

    private repo: Repository<User>;

    constructor(roleService: RoleService, userRoleService: UserRoleService) {
        this.roleService = roleService;
        this.userRoleService = userRoleService;
        this.repo = AppDataSource.getRepository(User);
    }

    // CREATE
    async createUser(data: Partial<User>): Promise<User> {
        if (!data.email) throw new Error("email is required");
        if (!data.password) throw new Error("password is required");
        if (!data.phone) throw new Error("phone is required");
    
        const repo = AppDataSource.getRepository(User);
    
        // check unique email
        const existingEmail = await repo.findOne({ where: { email: data.email } });
        if (existingEmail) throw new Error("Email already exists");
    
        // check unique phone
        const existingPhone = await repo.findOne({ where: { phone: data.phone } });
        if (existingPhone) throw new Error("Phone already exists");
    
        // hash password
        const hashedPassword = await bcrypt.hash(data.password, 10);
        data.password = hashedPassword;
    
        const user = repo.create(data);
        await repo.save(user);
    
        // Add default customer role
        const customerRole = await this.roleService.getRole(RoleEnum.CUSTOMER);
        await this.userRoleService.addUserRole({ userId: user.id, roleId: customerRole.id });
    
        return repo.save(user);
    }

    private async validateBy(field: "email" | "username" | "phone", value: string, password: string): Promise<User | null> {
        const repo = AppDataSource.getRepository(User);
        const user = await repo.findOne({ where: { [field]: value } });
        if (!user) return null;
        const isValid = await bcrypt.compare(password, user.password ?? "");
        return isValid ? user : null;
    }
    
    async validateByEmail(email: string, password: string) {
        return this.validateBy("email", email, password);
    }
    
    async validateByUsername(username: string, password: string) {
        return this.validateBy("username", username, password);
    }
    
    async validateByPhone(phone: string, password: string) {
        return this.validateBy("phone", phone, password);
    }

    async changePassword(userId: number, oldPassword: string, newPassword: string): Promise<void> {
        const repo = AppDataSource.getRepository(User);
        const user = await repo.findOne({ where: { id: userId } });
        if (!user) throw new Error("User not found");

        // check old password
        const isValid = await bcrypt.compare(oldPassword, user.password ?? "");
        if (!isValid) throw new Error("Old password is incorrect");

        // hash new password
        const hashed = await bcrypt.hash(newPassword, 10);
        user.password = hashed;

        await repo.save(user);
    }

    // UPDATE
    async updateUser(id: number, data: Partial<User>): Promise<User> {
        const repo = AppDataSource.getRepository(User);
        const existing = await repo.findOne({ where: { id } });
        if (!existing) throw new Error("User not found");

        if (data.id !== undefined) throw new Error("Cannot update id");

        if (data.email && data.email !== existing.email) {
        const duplicateEmail = await repo.findOne({ where: { email: data.email } });
        if (duplicateEmail) throw new Error("Email already exists");
        }

        if (data.phone && data.phone !== existing.phone) {
        const duplicatePhone = await repo.findOne({ where: { phone: data.phone } });
        if (duplicatePhone) throw new Error("Phone already exists");
        }

        repo.merge(existing, data);
        return repo.save(existing);
    }

    // GET SINGLE
    async getUser(id: number): Promise<User> {
        const repo = AppDataSource.getRepository(User);
        const user = await repo.findOne({ where: { id } });
        if (!user) throw new Error("User not found");
        return user;
    }

    // GET ALL
    async getAllUsers(): Promise<User[]> {
        const repo = AppDataSource.getRepository(User);
        return repo.find({ order: { id: "ASC" } });
    }

    /**
     * Deactivate user by setting isActive = false
    */
    async deactivateUser(userId: number): Promise<User> {
        const user = await this.repo.findOne({ where: { id: userId } });
        if (!user) throw new Error("User not found");

        user.isActive = false;
        return this.repo.save(user);
    }
}
