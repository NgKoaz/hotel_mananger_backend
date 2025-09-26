import { AppDataSource } from "../data-source";
import { RoomType } from "../entities/RoomType";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class RoomTypeService {
    // CREATE
    async createRoomType(data: Partial<RoomType>): Promise<RoomType> {
        if (data.id !== undefined) throw new Error("id cannot be set on creation");
        if (!data.name) throw new Error("name is required");
        if (data.basePrice === undefined) throw new Error("basePrice is required");

        const repo = AppDataSource.getRepository(RoomType);

        const existing = await repo.findOne({ where: { name: data.name, isDeleted: false } });
        if (existing) throw new Error("RoomType with this name already exists");

        const room = repo.create(data);
        return repo.save(room);
    }

    // UPDATE
    async updateRoomType(id: number, data: Partial<RoomType>): Promise<RoomType> {
        const repo = AppDataSource.getRepository(RoomType);
        const existing = await repo.findOne({ where: { id, isDeleted: false } });
        if (!existing) throw new Error("RoomType does not exist");

        if (data.id !== undefined) throw new Error("Cannot update id");

        repo.merge(existing, data);
        return repo.save(existing);
    }

    // SOFT DELETE
    async softDelete(id: number): Promise<void> {
        const repo = AppDataSource.getRepository(RoomType);
        const existing = await repo.findOne({ where: { id, isDeleted: false } });
        if (!existing) throw new Error("RoomType not found");

        existing.isDeleted = true;
        await repo.save(existing);
    }

    // GET SINGLE
    async getRoomType(id: number): Promise<RoomType> {
        const repo = AppDataSource.getRepository(RoomType);
        const existing = await repo.findOne({ where: { id, isDeleted: false } });
        if (!existing) throw new Error("RoomType does not exist");
        return existing;
    }

    // GET ALL
    async getAllRoomTypes(): Promise<RoomType[]> {
        const repo = AppDataSource.getRepository(RoomType);
        return repo.find({ where: { isDeleted: false } });
    }
}
