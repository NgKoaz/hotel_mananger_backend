import { Request, Response } from "express";
import { Routes, Get, Post, Put, Delete } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { PaymentTransactionService } from "../../services/PaymentTransaction.service";

@SingletonService()
@Routes("/payment-transactions")
export class PaymentTransactionController {
    private service: PaymentTransactionService;

    constructor(service: PaymentTransactionService) {
        this.service = service;
    }

    /** Lấy tất cả PaymentTransaction */
    @Get("/")
    async getAll(req: Request, res: Response) {
        try {
            const transactions = await this.service.getAll();
            return res.status(200).json(transactions);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /** Lấy PaymentTransaction theo id */
    @Get("/:id")
    async getById(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const transaction = await this.service.getOne(id);
            if (!transaction) return res.status(404).json({ error: "PaymentTransaction not found" });
            return res.status(200).json(transaction);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /** Tạo PaymentTransaction mới */
    @Post("/")
    async create(req: Request, res: Response) {
        try {
            const { paymentId, gatewayTransactionId, amount } = req.body;
            if (paymentId === undefined || gatewayTransactionId === undefined || amount === undefined) {
                return res.status(400).json({ error: "paymentId, gatewayTransactionId, amount là bắt buộc" });
            }
            const transaction = await this.service.create({ paymentId, gatewayTransactionId, amount });
            return res.status(201).json(transaction);
        } catch (err: any) {
            return res.status(400).json({ error: err.message || "Create failed" });
        }
    }

    /** Cập nhật PaymentTransaction */
    @Put("/:id")
    async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const updated = await this.service.update(id, req.body);
            return res.status(200).json(updated);
        } catch (err: any) {
            return res.status(400).json({ error: err.message || "Update failed" });
        }
    }

    /** Xóa PaymentTransaction */
    @Delete("/:id")
    async remove(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            await this.service.remove(id);
            return res.status(200).json({ message: `PaymentTransaction ${id} deleted` });
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Delete failed" });
        }
    }
}
