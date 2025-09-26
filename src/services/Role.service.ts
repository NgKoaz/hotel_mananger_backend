import { AppDataSource } from "../data-source";
import { Role } from "../entities/Role";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class RoleService {
    // GET ALL
    async getAllRoles(): Promise<Role[]> {
        const repo = AppDataSource.getRepository(Role);
        return repo.find({ order: { id: "ASC" } });
    }

    // GET SINGLE
    async getRole(name: string): Promise<Role> {
        const repo = AppDataSource.getRepository(Role);
        const role = await repo.findOne({ where: { name } });
        if (!role) throw new Error("Role not found");
        return role;
    }
}
