import { Request, Response } from "express";
import { Routes, Post, Get, Put, Delete } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { FloorService } from "../../services/Floor.service";
import { Floor } from "../../entities/Floor";

@SingletonService()
@Routes("/floors")
export class FloorController {
    private floorService: FloorService;

    constructor(
        floorService: FloorService
    ) {
        this.floorService = floorService;
    }

    /**
     * Create Floor
     */
    @Post("/")
    async create(req: Request, res: Response) {
        try {
            const { name, description } = req.body;
            if (!name) return res.status(400).json({ error: "name là bắt buộc" });

            const floor = await this.floorService.createFloor({ name, description });

            return res.status(201).json(floor);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Create failed" });
        }
    }

    /**
     * Get all Floors
     */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const floors = await this.floorService.getAllFloors();
            return res.status(200).json(floors);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /**
     * Get Floor by id
     */
    @Get("/:id")
    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;

            const floor = await this.floorService.getFloor(Number(id));

            if (!floor) return res.status(404).json({ error: "Floor not found" });

            return res.status(200).json(floor);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /**
     * Update Floor
     */
    @Put("/:id")
    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { name, description } = req.body;

            if (!name && !description) {
                return res.status(400).json({ error: "Cần ít nhất 1 field để update" });
            }

            const updated = await this.floorService.updateFloor(Number(id), { name, description });
            return res.status(200).json(updated);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Update failed" });
        }
    }

    /**
     * Delete Floor
     */
    @Delete("/:id")
    async remove(req: Request, res: Response) {
        try {
            const { id } = req.params;

            await this.floorService.deleteFloor(Number(id));
            return res.status(200).json({ message: `Floor ${id} deleted` });
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Delete failed" });
        }
    }
}
