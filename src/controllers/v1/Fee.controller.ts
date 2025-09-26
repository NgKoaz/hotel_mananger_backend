import { Request, Response } from "express";
import { Routes, Get, Post, Put, Delete } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { FeeService } from "../../services/Fee.service";
import { Fee } from "../../entities/Fee";

@SingletonService()
@Routes("/fees")
export class FeeController {
    constructor(private feeService: FeeService) {}

    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const { bookingId } = req.query;
            const fees: Fee[] = await this.feeService.getAllFees(Number(bookingId));
            return res.status(200).json(fees);
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Fetch failed" });
        }
    }

    @Get("/:id")
    async getOne(req: Request, res: Response) {
        try {
            const id: number = Number(req.params.id);
            const fee: Fee = await this.feeService.getFee(id);
            return res.status(200).json(fee);
        } catch (err: any) {
            return res.status(404).json({ message: err.message || "Fee not found", status: 1 });
        }
    }

    @Post("/")
    async create(req: Request, res: Response) {
        try {
            const {
                bookingId,
                amount,
                description
            } = req.body;
            const created: Fee = await this.feeService.createFee(bookingId, amount, description);
            return res.status(201).json(created);
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Create failed", status: 1 });
        }
    }

    @Put("/:id")
    async update(req: Request, res: Response) {
        try {
            const id: number = Number(req.params.id);
            const data: Partial<Fee> = req.body;
            const updated: Fee = await this.feeService.updateFee(id, data);
            return res.status(200).json(updated);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Update failed" });
        }
    }

    @Delete("/:id")
    async remove(req: Request, res: Response) {
        try {
            const id: number = Number(req.params.id);
            await this.feeService.deleteFee(id);
            return res.status(200).json({ message: `Fee ${id} deleted` });
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Delete failed" });
        }
    }
}
