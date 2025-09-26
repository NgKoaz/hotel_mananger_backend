import { Request, Response } from "express";
import { Routes, Get, Post, Put, Delete } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { Discount } from "../../entities/Discount";
import { DiscountService } from "../../services/Discount.service";

@SingletonService()
@Routes("/discounts")
export class DiscountController {
    private discountService: DiscountService;

    constructor(discountService: DiscountService) {
        this.discountService = discountService;
    }

    /** GET all discounts */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const discounts = await this.discountService.getAll();
            return res.status(200).json(discounts);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /** GET discount by ID */
    @Get("/:id")
    async get(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const discount = await this.discountService.getById(Number(id));
            if (!discount) return res.status(404).json({ error: "Discount not found" });
            return res.status(200).json(discount);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /** CREATE discount */
    @Post("/")
    async create(req: Request, res: Response) {
        try {
            const payload: Partial<Discount> = req.body;
            const created = await this.discountService.create(payload);
            return res.status(201).json(created);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Create failed" });
        }
    }

    /** UPDATE discount */
    @Put("/:id")
    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const payload: Partial<Discount> = req.body;
            const updated = await this.discountService.update(Number(id), payload);
            return res.status(200).json(updated);
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Update failed" });
        }
    }

    /** DELETE discount */
    @Delete("/:id")
    async remove(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.discountService.unactive(Number(id));
            return res.status(200).json({ message: `Discount ${id} deleted` });
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Delete failed" });
        }
    }
}
