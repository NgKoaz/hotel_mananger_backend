import { Request, Response } from "express";
import { Routes, Post, Get, Put, Delete } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { RoomTypeService } from "../../services/RoomType.service";
import { RoomType } from "../../entities/RoomType";

@SingletonService()
@Routes("/room-types")
export class RoomTypeController {
    private roomTypeService: RoomTypeService;

    constructor(roomTypeService: RoomTypeService) {
        this.roomTypeService = roomTypeService;
    }

    /**
     * Create RoomType
     */
    @Post("/")
    async create(req: Request, res: Response) {
        try {
            const { name, basePrice, maxAdults, maxChildren, area, description } = req.body;

            if (!name || basePrice === undefined || !area) {
                return res.status(400).json({ error: "name, area và basePrice là bắt buộc" });
            }

            const roomType: RoomType = await this.roomTypeService.createRoomType({
                name,
                basePrice,
                maxAdults: maxAdults ?? 0,
                maxChildren: maxChildren ?? 0,
                area,
                description
            });

            return res.status(201).json(roomType);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Create failed" });
        }
    }

    /**
     * Get all RoomTypes
     */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const roomTypes: RoomType[] = await this.roomTypeService.getAllRoomTypes();
            return res.status(200).json(roomTypes);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /**
     * Update RoomType
     */
    @Put("/:id")
    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { name, basePrice, maxAdults, maxChildren, description } = req.body;

            if (!name && basePrice === undefined && maxAdults === undefined && maxChildren === undefined && description === undefined) {
                return res.status(400).json({ error: "Cần truyền ít nhất 1 field để update" });
            }

            if (maxAdults !== undefined && (typeof maxAdults !== "number" || maxAdults < 0)) {
                return res.status(400).json({ error: "maxAdults phải là số >= 0" });
            }

            if (maxChildren !== undefined && (typeof maxChildren !== "number" || maxChildren < 0)) {
                return res.status(400).json({ error: "maxChildren phải là số >= 0" });
            }

            const updatedRoomType: RoomType = await this.roomTypeService.updateRoomType(Number(id), {
                name,
                basePrice,
                maxAdults,
                maxChildren,
                description
            });

            return res.status(200).json(updatedRoomType);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Update failed" });
        }
    }

    /**
     * Soft delete RoomType
     */
    @Delete("/:id")
    async remove(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.roomTypeService.softDelete(Number(id));
            return res.status(200).json({ message: `RoomType ${id} deleted (soft)` });
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Delete failed" });
        }
    }
}
