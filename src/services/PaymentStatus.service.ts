// services/PaymentStatus.service.ts
import { AppDataSource } from "../data-source";
import { PaymentStatus } from "../entities/PaymentStatus";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class PaymentStatusService {
    // GET ALL
    async getAllStatuses(): Promise<PaymentStatus[]> {
        const repo = AppDataSource.getRepository(PaymentStatus);
        return repo.find({ order: { id: "ASC" } });
    }

    // GET SINGLE
    async getStatus(id: number): Promise<PaymentStatus> {
        const repo = AppDataSource.getRepository(PaymentStatus);
        const status = await repo.findOne({ where: { id } });
        if (!status) throw new Error("PaymentStatus not found");
        return status;
    }
}
