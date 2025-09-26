import { AppDataSource } from "../data-source";
import { RoomTypeBedType } from "../entities/RoomTypeBedType";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class RoomTypeBedTypeService {
    private repo = AppDataSource.getRepository(RoomTypeBedType);

    async getAll(): Promise<RoomTypeBedType[]> {
        return this.repo.find();
    }

    async get(roomTypeId: number, bedTypeId: number): Promise<RoomTypeBedType | null> {
        return this.repo.findOne({ where: { roomTypeId, bedTypeId } });
    }

    async add(payload: Partial<RoomTypeBedType>): Promise<RoomTypeBedType> {
        if (!payload.roomTypeId || !payload.bedTypeId) throw new Error("roomTypeId và bedTypeId là bắt buộc");

        const existing = await this.get(payload.roomTypeId, payload.bedTypeId);
        if (existing) throw new Error("Association already exists");

        const entity = this.repo.create({
            roomTypeId: payload.roomTypeId,
            bedTypeId: payload.bedTypeId,
            quantity: payload.quantity ?? 1,
        });

        return this.repo.save(entity);
    }

    async update(roomTypeId: number, bedTypeId: number, payload: Partial<RoomTypeBedType>): Promise<RoomTypeBedType> {
        const existing = await this.get(roomTypeId, bedTypeId);
        if (!existing) throw new Error("Association not found");

        if (payload.quantity !== undefined) {
            if (payload.quantity <= 0) throw new Error("Quantity must be positive");
            existing.quantity = payload.quantity;
        }

        return this.repo.save(existing);
    }

    async remove(roomTypeId: number, bedTypeId: number): Promise<void> {
        const existing = await this.get(roomTypeId, bedTypeId);
        if (!existing) throw new Error("Association not found");

        await this.repo.delete({ roomTypeId, bedTypeId });
    }
}
