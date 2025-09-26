import { AppDataSource } from "../data-source";
import { PaymentDiscount } from "../entities/PaymentDiscount";
import { SingletonService } from "../decorators/service.decorator";
import { In } from "typeorm";

@SingletonService()
export class PaymentDiscountService {
    private repo = AppDataSource.getRepository(PaymentDiscount);

    /** Lấy tất cả PaymentDiscount */
    async getAll(paymentIds: number[]): Promise<PaymentDiscount[]> {
        return this.repo.find({ where: {paymentId: In(paymentIds)} });
    }

    /** Lấy PaymentDiscount theo paymentId */
    async getByPaymentId(paymentId: number): Promise<PaymentDiscount[]> {
        return this.repo.find({ where: { paymentId } });
    }

    /** Xóa PaymentDiscount theo paymentId và discountId */
    async remove(paymentId: number, discountId: number): Promise<void> {
        await this.repo.delete({ paymentId, discountId });
    }
}
