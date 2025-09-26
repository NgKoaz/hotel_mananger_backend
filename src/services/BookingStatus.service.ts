import { Repository } from "typeorm";
import { AppDataSource } from "../data-source";
import { BookingStatus } from "../entities/BookingStatus";
import { BookingStatusEnum } from "enums/BookingStatus.enum";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class BookingStatusService {
    private repo: Repository<BookingStatus>;

    constructor() {
        this.repo = AppDataSource.getRepository(BookingStatus);
    }

    /**
     * Lấy tất cả booking status
     */
    async getAll(): Promise<BookingStatus[]> {
        return this.repo.find();
    }

    /**
     * Lấy booking status theo id
     */
    async getById(id: number): Promise<BookingStatus | null> {
        return this.repo.findOneBy({ id });
    }

    async getByName(name: BookingStatusEnum): Promise<BookingStatus | null> {
        return this.repo.findOneBy({ name });
    }
}
