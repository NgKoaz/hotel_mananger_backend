import { Request, Response } from "express";
import { Routes, Get, Post, Put, Delete, UseMiddleware } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { AddonService } from "../../services/Addon.service";
import { RoleEnum } from "../../enums/Role.enum";
import { RoleMiddleware } from "../../middlewares/role.middleware";

@SingletonService()
@Routes("/addons")
export class AddonController {
    private addonService: AddonService;

    constructor(
        addonService: AddonService
    ) {
        this.addonService = addonService;
    }

    /**
     * Get all addons (ignore soft delete)
     */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const addons = await this.addonService.getAllAddons();
            return res.status(200).json(addons);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /**
     * Create a new addon
     */
    @Post("/")
    // @UseMiddleware(new RoleMiddleware(RoleEnum.RECEPTION))
    async create(req: Request, res: Response) {
        try {
            const { name, basePrice, description, isActive } = req.body;
            if (!name) return res.status(400).json({ error: "name is required" });

            const addon = await this.addonService.createAddon({ name, basePrice, description, isActive });
            return res.status(201).json(addon);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Create failed" });
        }
    }

    /**
     * Update addon
     */
    @Put("/:id")
    // @UseMiddleware(new RoleMiddleware(RoleEnum.RECEPTION))
    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { name, basePrice, description, isActive } = req.body;

            const updated = await this.addonService.updateAddon(Number(id), { name, basePrice, description, isActive });
            return res.status(200).json(updated);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Update failed" });
        }
    }

    /**
     * Xóa mềm addon
     */
    @Delete("/:id")
    // @UseMiddleware(new RoleMiddleware(RoleEnum.RECEPTION))
    async softDelete(req: Request, res: Response) {
        try {
            const { id } = req.params;

            await this.addonService.deleteAddon(Number(id));

            return res.status(200).json({ message: `Addon ${id} deleted (soft)` });
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Delete failed" });
        }
    }
}
