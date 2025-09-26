import { Request, Response } from "express";
import { Routes, Get, Post, Delete } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { UserRoleService } from "../../services/UserRole.service";
import { UserRole } from "../../entities/UserRole";
import { User } from "../../entities/User";
import { Role } from "../../entities/Role";

@SingletonService()
@Routes("/user-roles")
export class UserRoleController {
    private userRoleService: UserRoleService;

    constructor(userRoleService: UserRoleService) {
        this.userRoleService = userRoleService;
    }

    /**
     * Lấy tất cả UserRole kèm thông tin user & role
     */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const userRoles: UserRole[] = await this.userRoleService.getAllUserRoles();
            return res.status(200).json(userRoles);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /**
     * Tạo UserRole mới
     */
    @Post("/")
    async create(req: Request, res: Response) {
        try {
            const { userId, roleId } = req.body as { userId?: number; roleId?: number };
            if (userId === undefined || roleId === undefined) {
                return res.status(400).json({ error: "userId và roleId là bắt buộc" });
            }

            const created = await this.userRoleService.addUserRole({ userId, roleId });
            return res.status(201).json(created);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Create failed" });
        }
    }

    /**
     * Xóa UserRole theo userId + roleId
     */
    @Delete("/:userId/:roleId")
    async remove(req: Request, res: Response) {
        try {
            const userId: number = Number(req.params.userId);
            const roleId: number = Number(req.params.roleId);

            if (isNaN(userId) || isNaN(roleId)) {
                return res.status(400).json({ error: "Invalid IDs" });
            }

            await this.userRoleService.removeUserRole(userId, roleId);

            return res.status(200).json({ message: `UserRole (userId=${userId}, roleId=${roleId}) deleted` });
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Delete failed" });
        }
    }
}
