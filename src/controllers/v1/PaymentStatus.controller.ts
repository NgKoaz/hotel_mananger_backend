import { Request, Response } from "express";
import { Routes, Get, Post } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { RoomStatus } from "../../entities/RoomStatus";
import { RoomStatusService } from "../../services/RoomStatus.service";

@SingletonService()
@Routes("/room-statuses")
export class RoomStatusController {
    private service: RoomStatusService;

    constructor(service: RoomStatusService) {
        this.service = service;
    }

    /**
     * Lấy tất cả RoomStatus
     */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const data: RoomStatus[] = await this.service.getAllStatuses();
            return res.status(200).json(data);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }
}
