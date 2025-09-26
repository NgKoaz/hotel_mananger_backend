import { Request, Response } from "express";
import { Routes, Get } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { RoleService } from "../../services/Role.service";
import { Role } from "../../entities/Role";

@SingletonService()
@Routes("/roles")
export class RoleController {
    private roleService: RoleService;

    constructor(
        roleService: RoleService
    ) {
        this.roleService = roleService;
    }

    /**
     * Lấy toàn bộ Role
     */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const roles = await this.roleService.getAllRoles();
            return res.status(200).json(roles);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }
}
