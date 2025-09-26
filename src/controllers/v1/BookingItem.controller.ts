import { Request, Response } from "express";
import { Routes, Get, Post, Put, Delete } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { BookingItemService } from "../../services/BookingItem.service";
import { BookingItemTypeEnum } from "../../enums/BookingItemType.enum";

@SingletonService()
@Routes("/booking-items")
export class BookingItemController {
    private bookingItemService: BookingItemService;

    constructor(service: BookingItemService) {
        this.bookingItemService = service;
    }

    @Get("/:bookingId")
    async getItemsByBooking(req: Request, res: Response) {
        try {
            const bookingId = Number(req.params.bookingId);
            const items = await this.bookingItemService.getItemsByBookingId(bookingId);
            return res.status(200).json(items);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    @Post("/")
    async createItem(req: Request, res: Response) {
        try {
            const item = await this.bookingItemService.createItem(req.body);
            return res.status(201).json(item);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Create failed" });
        }
    }

    @Put("/:bookingId/:roomId")
    async updateItem(req: Request, res: Response) {
        try {
            const bookingId = Number(req.params.bookingId);
            const roomId = Number(req.params.roomId);
            const updated = await this.bookingItemService.updateItem(bookingId, roomId, req.body);
            return res.status(200).json(updated);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Update failed" });
        }
    }

    @Delete("/:bookingId/:roomId")
    async removeItem(req: Request, res: Response) {
        try {
            const bookingId = Number(req.params.bookingId);
            const roomId = Number(req.params.roomId);
            await this.bookingItemService.removeItem(bookingId, roomId);
            return res.status(200).json({ message: "Deleted successfully" });
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Delete failed" });
        }
    }

    @Get("/:bookingId/type/:typeId")
    async getItemsByType(req: Request, res: Response) {
        try {
            const bookingId = Number(req.params.bookingId);
            const typeId = Number(req.params.typeId) as BookingItemTypeEnum;
            const items = await this.bookingItemService.getItemsByType(bookingId, typeId);
            return res.status(200).json(items);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }
}
