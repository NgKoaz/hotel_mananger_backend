import { AppDataSource } from "../data-source";
import { Payment } from "../entities/Payment";
import { SingletonService } from "../decorators/service.decorator";
import { PaymentStatusEnum } from "../enums/PaymentStatus.enum";
import { PaymentTransaction } from "../entities/PaymentTransaction";
import { In } from "typeorm";

@SingletonService()
export class PaymentService {
    private repo = AppDataSource.getRepository(Payment);

    /** Lấy tất cả Payments */
    async getAll(): Promise<Payment[]> {
        return this.repo.find();
    }

        /** Lấy tất cả Payments */
    async getAllByBookingIds(bookingIds: number[]): Promise<Payment[]> {
            return this.repo.find({ where: { bookingId: In(bookingIds)}});
    }
    

    /** Lấy Payment theo id */
    async getOne(id: number): Promise<Payment | null> {
        return this.repo.findOneBy({ id });
    }

    /** Cập nhật Payment */
    async update(id: number, data: Partial<Payment>): Promise<Payment> {
        const payment = await this.getOne(id);
        if (!payment) throw new Error("Payment not found");

        Object.assign(payment, data);
        return this.repo.save(payment);
    }

    /** Xóa Payment */
    async updateByBookingId(bookingId: number, paymentStatusId: PaymentStatusEnum): Promise<Payment> {
        return await AppDataSource.manager.transaction(async manager => {
            const payment = await manager.findOneBy(Payment, { bookingId });
            if (!payment) throw new Error("Payment not found");

            if (paymentStatusId == PaymentStatusEnum.Paid) {
                const paymentTransaction = await manager.create(PaymentTransaction, {
                    paymentId: payment.id,
                    amount: Number(payment.addingFeeAmount) + Number(payment.bookingAmount) - Number(payment.paidAmount),
                    description: "Thanh toán tại quầy",
                })
                payment.paymentStatusId = paymentStatusId;
                await manager.save(paymentTransaction);
            }
            return await manager.save(payment);
        })
    }
}
