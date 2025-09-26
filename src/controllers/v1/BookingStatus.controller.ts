import { Request, Response } from "express";
import { Routes, Get } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { BookingStatus } from "../../entities/BookingStatus";
import { BookingStatusService } from "../../services/BookingStatus.service";

@SingletonService()
@Routes("/booking-status")
export class BookingStatusController {
    private service: BookingStatusService;

    constructor(service: BookingStatusService) {
        this.service = service;
    }

    /**
     * Lấy tất cả booking status
     */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const statuses: BookingStatus[] = await this.service.getAll();
            return res.status(200).json(statuses);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /**
     * Lấy chi tiết booking status theo id
     */
    @Get("/:id")
    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const status: BookingStatus | null = await this.service.getById(Number(id));

            if (!status) {
                return res.status(404).json({ error: "BookingStatus not found" });
            }

            return res.status(200).json(status);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }
}
