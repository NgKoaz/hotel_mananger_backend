import { AppDataSource } from "../data-source";
import { UserRole } from "../entities/UserRole";
import { User } from "../entities/User";
import { Role } from "../entities/Role";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class UserRoleService {
    // CREATE
    async addUserRole(data: Partial<UserRole>): Promise<UserRole> {
        if (!data.userId) throw new Error("userId is required");
        if (!data.roleId) throw new Error("roleId is required");

        const user = await AppDataSource.getRepository(User).findOne({ where: { id: data.userId } });
        if (!user) throw new Error("User not found");

        const role = await AppDataSource.getRepository(Role).findOne({ where: { id: data.roleId } });
        if (!role) throw new Error("Role not found");

        const repo = AppDataSource.getRepository(UserRole);
        const existing = await repo.findOne({ where: { userId: data.userId, roleId: data.roleId } });
        if (existing) throw new Error("User already has this Role");

        const userRole = repo.create(data);
        return repo.save(userRole);
    }

    // DELETE
    async removeUserRole(userId: number, roleId: number): Promise<void> {
        const repo = AppDataSource.getRepository(UserRole);
        const existing = await repo.findOne({ where: { userId, roleId } });
        if (!existing) throw new Error("UserRole not found");
        await repo.remove(existing);
    }

    // GET ALL
    async getAllUserRoles(): Promise<UserRole[]> {
        const repo = AppDataSource.getRepository(UserRole);
        return repo.find();
    }

    // GET BY USER
    async getRolesByUser(userId: number): Promise<UserRole[]> {
        const repo = AppDataSource.getRepository(UserRole);
        return repo.find({ where: { userId } });
    }

    // GET BY ROLE
    async getUsersByRole(roleId: number): Promise<UserRole[]> {
        const repo = AppDataSource.getRepository(UserRole);
        return repo.find({ where: { roleId } });
    }

    // GET SINGLE
    async getUserRole(userId: number, roleId: number): Promise<UserRole> {
        const repo = AppDataSource.getRepository(UserRole);
        const userRole = await repo.findOne({ where: { userId, roleId } });
        if (!userRole) throw new Error("UserRole not found");
        return userRole;
    }
}
