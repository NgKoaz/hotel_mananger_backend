import { Request, Response } from "express";
import { Routes, Get, Post, Put, Delete } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { User } from "../../entities/User";
import { UserService } from "../../services/User.service";

@SingletonService()
@Routes("/users")
export class UserController {
    private userService: UserService;

    constructor(userService: UserService) {
        this.userService = userService;
    }

    /**
     * Lấy danh sách users
     */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const users = await this.userService.getAllUsers();
            return res.status(200).json(users);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /**
     * Cập nhật user
     */
    @Put("/:id")
    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { firstName, lastName, username, password, email, phone, isActive } = req.body;

            const updated = await this.userService.updateUser(Number(id), {
                firstName,
                lastName,
                username,
                password,
                email,
                phone,
                isActive,
            });

            return res.status(200).json(updated);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Update failed" });
        }
    }

    /**
     * Xóa user (hard delete)
     */
    @Delete("/:id")
    async deactivate(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.userService.deactivateUser(Number(id));
            return res.status(200).json({ message: `User ${id} deactivated`, status: 0 });
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Delete failed", status: 0 });
        }
    }
}
