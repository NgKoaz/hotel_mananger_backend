import { Repository } from "typeorm";
import { AppDataSource } from "../data-source";
import { Discount } from "../entities/Discount";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class DiscountService {
    private repo: Repository<Discount>;

    constructor() {
        this.repo = AppDataSource.getRepository(Discount);
    }

    /** Lấy tất cả discount chưa xóa */
    async getAll(): Promise<Discount[]> {
        return this.repo.find({ where: { isActive: true } });
    }

    /** Lấy discount theo id (chưa xóa) */
    async getById(id: number): Promise<Discount | null> {
        return this.repo.findOne({ where: { id } });
    }

    /** Lấy discount theo code (chưa xóa) */
    async getByCode(code: string): Promise<Discount | null> {
        return this.repo.findOne({ where: { code } });
    }

    /** Tạo mới discount */
    async create(data: Partial<Discount>): Promise<Discount> {
        const discount = this.repo.create(data);
        return this.repo.save(discount);
    }

    /** Cập nhật discount */
    async update(id: number, data: Partial<Discount>): Promise<Discount | null> {
        const discount = await this.repo.findOne({ where: { id } });
        if (!discount) return null;
        this.repo.merge(discount, data);
        return this.repo.save(discount);
    }

    /** Xóa mềm */
    async unactive(id: number): Promise<boolean> {
        const discount = await this.repo.findOne({ where: { id } });
        if (!discount) return false;
        discount.isActive = false;
        await this.repo.save(discount);
        return true;
    }
}
