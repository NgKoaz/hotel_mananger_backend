import { AppDataSource } from "../data-source";
import { PaymentTransaction } from "../entities/PaymentTransaction";
import { SingletonService } from "../decorators/service.decorator";
import { In } from "typeorm";

@SingletonService()
export class PaymentTransactionService {
    private repo = AppDataSource.getRepository(PaymentTransaction);

    /** Tạo PaymentTransaction mới */
    async create(data: Partial<PaymentTransaction>): Promise<PaymentTransaction> {
        if (data.paymentId === undefined) throw new Error("paymentId is required");
        if (data.gatewayTransactionId === undefined) throw new Error("gatewayTransactionId is required");
        if (data.amount === undefined) throw new Error("amount is required");

        const transaction = this.repo.create(data);
        return this.repo.save(transaction);
    }

    /** Lấy tất cả PaymentTransaction */
    async getAll(): Promise<PaymentTransaction[]> {
        return this.repo.find();
    }

    async getAllByPaymentIds(paymentIds: number[]): Promise<PaymentTransaction[]> {
        return this.repo.find({ where: { paymentId: In(paymentIds) } });
    }

    /** Lấy PaymentTransaction theo id */
    async getOne(id: number): Promise<PaymentTransaction | null> {
        return this.repo.findOneBy({ id });
    }

    /** Cập nhật PaymentTransaction */
    async update(id: number, data: Partial<PaymentTransaction>): Promise<PaymentTransaction> {
        const transaction = await this.getOne(id);
        if (!transaction) throw new Error("PaymentTransaction not found");

        Object.assign(transaction, data);
        return this.repo.save(transaction);
    }

    /** Xóa PaymentTransaction */
    async remove(id: number): Promise<void> {
        await this.repo.delete(id);
    }
}
