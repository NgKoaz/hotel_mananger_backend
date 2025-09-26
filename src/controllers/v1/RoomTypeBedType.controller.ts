import { Request, Response } from "express";
import { Routes, Get, Post, Put, Delete } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { RoomTypeBedTypeService } from "../../services/RoomTypeBedType.service";
import { RoomTypeBedType } from "../../entities/RoomTypeBedType";

@SingletonService()
@Routes("/room-type-bed-types")
export class RoomTypeBedTypeController {
    constructor(private service: RoomTypeBedTypeService) {}

    /** Get all associations */
    @Get("/")
    async getAll(req: Request, res: Response) {
        try {
            const data = await this.service.getAll();
            return res.status(200).json(data);
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Fetch failed" });
        }
    }

    /** Get single association by composite key */
    @Get("/:roomTypeId/:bedTypeId")
    async getById(req: Request, res: Response) {
        try {
            const { roomTypeId, bedTypeId } = req.params;
            const item = await this.service.get(Number(roomTypeId), Number(bedTypeId));
            if (!item) return res.status(404).json({ message: "Association not found" });
            return res.status(200).json(item);
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Fetch failed" });
        }
    }

    /** Add new association */
    @Post("/")
    async create(req: Request, res: Response) {
        try {
            const payload: Partial<RoomTypeBedType> = req.body;
            const newItem = await this.service.add(payload);
            return res.status(201).json(newItem);
        } catch (err: any) {
            return res.status(400).json({ message: err.message || "Create failed" });
        }
    }

    /** Update association */
    @Put("/:roomTypeId/:bedTypeId")
    async update(req: Request, res: Response) {
        try {
            const { roomTypeId, bedTypeId } = req.params;
            const payload: Partial<RoomTypeBedType> = req.body;
            const updated = await this.service.update(Number(roomTypeId), Number(bedTypeId), payload);
            return res.status(200).json(updated);
        } catch (err: any) {
            return res.status(400).json({ message: err.message || "Update failed" });
        }
    }

    /** Delete association */
    @Delete("/:roomTypeId/:bedTypeId")
    async remove(req: Request, res: Response) {
        try {
            const { roomTypeId, bedTypeId } = req.params;
            await this.service.remove(Number(roomTypeId), Number(bedTypeId));
            return res.status(200).json({ message: `Association (${roomTypeId}, ${bedTypeId}) deleted` });
        } catch (err: any) {
            return res.status(400).json({ message: err.message || "Delete failed" });
        }
    }
}
