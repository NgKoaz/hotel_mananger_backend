import { Request, Response } from "express";
import { Routes, Get, Post, Put, Delete, UseMiddleware } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { BedTypeService } from "../../services/BedType.service";
import { JwtPayloadMiddleware } from "../../middlewares/jwtPayload.middleware";

@SingletonService()
@Routes("/bed-types")
export class BedTypeController {
    private betTypeService: BedTypeService;

    constructor(
        betTypeService: BedTypeService
    ) {
        this.betTypeService = betTypeService;
    }

    /**
     * Lấy danh sách BedType
     */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const betTypes = await this.betTypeService.getAll();
            return res.status(200).json(betTypes);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /**
     * Tạo attribute mới
     */
    @Post("/")
    async create(req: Request, res: Response) {
        try {
            const { name, description } = req.body;
            if (!name) return res.status(400).json({ error: "name is required" });

            const bedType = await this.betTypeService.create({ name, description });
            return res.status(201).json(bedType);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Create failed" });
        }
    }

    /**
     * Update BedType
     */
    @Put("/:id")
    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { name, description } = req.body;

            const updated = await this.betTypeService.update(Number(id), { name, description });
            return res.status(200).json(updated);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Update failed" });
        }
    }

    /**
     * Remove BedType
     */
    @Delete("/:id")
    @UseMiddleware(JwtPayloadMiddleware)
    async remove(req: Request, res: Response) {
        try {
            const { id } = req.params;  
            await this.betTypeService.delete(Number(id));
            return res.status(200).json({ message: `BedType ${id} deleted`, status: 0 });
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Delete failed" });
        }
    }
}
