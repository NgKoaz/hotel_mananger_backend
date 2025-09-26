import { Request, Response } from "express";
import { Routes, Get, Post, Delete } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { PaymentDiscountService } from "../../services/PaymentDiscount.service";

@SingletonService()
@Routes("/payment-discounts")
export class PaymentDiscountController {
    private service: PaymentDiscountService;

    constructor(service: PaymentDiscountService) {
        this.service = service;
    }

    /** Lấy tất cả payment-discount */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const data = await this.service.getAll();
            return res.status(200).json(data);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /** Lấy payment-discount theo paymentId */
    @Get("/payment/:paymentId")
    async getByPaymentId(req: Request, res: Response) {
        try {
            const paymentId = Number(req.params.paymentId);
            const data = await this.service.getByPaymentId(paymentId);
            return res.status(200).json(data);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /** Tạo PaymentDiscount mới */
    @Post("/")
    async create(req: Request, res: Response) {
        try {
            const { paymentId, discountId } = req.body;
            const created = await this.service.create({ paymentId, discountId });
            return res.status(201).json(created);
        } catch (err: any) {
            return res.status(400).json({ error: err.message });
        }
    }

    /** Xóa PaymentDiscount */
    @Delete("/")
    async remove(req: Request, res: Response) {
        try {
            const { paymentId, discountId } = req.body;
            await this.service.remove(paymentId, discountId);
            return res.status(200).json({ message: "Deleted successfully" });
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Delete failed" });
        }
    }
}
