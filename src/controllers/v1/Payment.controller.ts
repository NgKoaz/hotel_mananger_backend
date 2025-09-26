import { Request, Response } from "express";
import { Routes, Get, Post } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { PaymentService } from "../../services/Payment.service";
import { PaymentStatusEnum } from "enums/PaymentStatus.enum";

@SingletonService()
@Routes("/payments")
export class PaymentController {
    constructor(private paymentService: PaymentService) {}

    /** Lấy toàn bộ payment */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const payments = await this.paymentService.getAll();
            return res.status(200).json(payments);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /** Tạo payment mới */
    @Post("/:id")
    async updatePaymentStatus(req: Request, res: Response) {
        try {
            const { id: bookingId } = req.params;
            const { paymentStatusId } = req.body; 
            
            const payment = await this.paymentService.updateByBookingId(
                Number(bookingId), 
                paymentStatusId as PaymentStatusEnum
            );

            return res.status(201).json(payment);
        } catch (err: any) {
            return res.status(400).json({ error: err.message });
        }
    }
}
