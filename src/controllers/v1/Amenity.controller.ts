import { Request, Response } from "express";
import { Routes, Get, Post, Put, Delete } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { AmenityService } from "../../services/Amenity.service";

@SingletonService()
@Routes("/amenities")
export class AmenityController {
    private amenityService: AmenityService;

    constructor(
        amenityService: AmenityService
    ) {
        this.amenityService = amenityService;
    }

    /**
     * Lấy toàn bộ amenities
     */
    @Get("/")
    async getAll(req: Request, res: Response) {
        try {
            const data = await this.amenityService.getAllAmenities();
            return res.status(200).json(data);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /**
     * Lấy amenity theo id
     */
    @Get("/:id")
    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const amenity = await this.amenityService.getAmenity(Number(id));

            if (!amenity) {
                return res.status(404).json({ error: "Amenity not found" });
            }
            return res.status(200).json(amenity);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /**
     * Thêm amenity mới
     */
    @Post("/")
    async create(req: Request, res: Response) {
        try {
            const { name, description } = req.body;
            if (!name) {
                return res.status(400).json({ error: "name là bắt buộc" });
            }

            const newAmenity = await this.amenityService.createAmenity({ name, description });

            return res.status(201).json(newAmenity);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Create failed" });
        }
    }

    /**
     * Cập nhật amenity
     */
    @Put("/:id")
    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { name, description } = req.body;

            const updated = await this.amenityService.updateAmenity(Number(id), { name, description });
            return res.status(200).json(updated);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Update failed" });
        }
    }

    /**
     * Xóa amenity
     */
    @Delete("/:id")
    async remove(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.amenityService.deleteAmenity(Number(id));
            return res.status(200).json({ message: `Amenity ${id} deleted` });
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Delete failed" });
        }
    }
}
