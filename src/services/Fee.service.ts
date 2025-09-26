import { AppDataSource } from "../data-source";
import { Fee } from "../entities/Fee";
import { SingletonService } from "../decorators/service.decorator";
import { Payment } from "../entities/Payment";
import { PaymentStatusEnum } from "../enums/PaymentStatus.enum";
import { Booking } from "../entities/Booking";
import { BookingStatusEnum } from "../enums/BookingStatus.enum";

@SingletonService()
export class FeeService {
    private feeRepo = AppDataSource.getRepository(Fee);
    private paymentRepo = AppDataSource.getRepository(Payment);

    // CREATE
    async createFee(bookingId: number, amount: number, description: string): Promise<Fee> {
        return await AppDataSource.manager.transaction(async manager => {
            const booking = await manager.findOne(Booking, {
                where: { id: bookingId }
            })
            if (!booking) throw new Error("Không tồn tại.");
            
            if (
                booking.bookingStatusId == BookingStatusEnum.CHECKED_OUT ||
                booking.bookingStatusId == BookingStatusEnum.CANCELLED ||
                booking.bookingStatusId == BookingStatusEnum.NO_SHOW 
            ) throw new Error("Booking đã không còn hiệu lực.");

            const payment = await manager.findOne(Payment, {
                where: { bookingId }
            })
            if (!payment) throw new Error("Không tồn tại.");
    
            const fee = manager.create(Fee, {
                paymentId: payment.id,
                amount,
                description
            });

            payment.addingFeeAmount += amount;
            if (payment.paidAmount)
                payment.paymentStatusId = PaymentStatusEnum.PartiallyPaid
            else
                payment.paymentStatusId = PaymentStatusEnum.Unpaid
            
            await manager.save(payment)
    
            return await manager.save(fee);
        })
        
    }

    // UPDATE
    async updateFee(id: number, data: Partial<Fee>): Promise<Fee> {
        const existing: Fee | null = await this.feeRepo.findOne({ where: { id } });
        if (!existing) throw new Error("Fee not found");
        if (data.id !== undefined) throw new Error("Cannot update id");

        this.feeRepo.merge(existing, data);
        return this.feeRepo.save(existing);
    }

    // DELETE (hard delete, vì entity không có isDeleted)
    async deleteFee(id: number): Promise<void> {
        const existing: Fee | null = await this.feeRepo.findOne({ where: { id } });
        if (!existing) throw new Error("Fee not found");

        await this.feeRepo.remove(existing);
    }

    // GET SINGLE
    async getFee(id: number): Promise<Fee> {
        const fee: Fee | null = await this.feeRepo.findOne({ where: { id } });
        if (!fee) throw new Error("Fee not found");
        return fee;
    }

    // GET ALL
    async getAllFees(bookingId: number): Promise<Fee[]> {
        const payment = await this.paymentRepo.findOne({ where: { bookingId }});
        if (!payment) throw new Error("Booking Id doesn't exist.");
        return await this.feeRepo.find({ where: { paymentId: payment.id } });
    }
}
