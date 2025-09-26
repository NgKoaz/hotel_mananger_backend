// services/floor.service.ts
import { AppDataSource } from "../data-source";
import { Floor } from "../entities/Floor";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class FloorService {
    // CREATE
    async createFloor(data: Partial<Floor>): Promise<Floor> {
        if (data.id !== undefined) throw new Error("id cannot be set on creation");
        if (!data.name) throw new Error("name is required");

        const repo = AppDataSource.getRepository(Floor);
        const existing = await repo.findOne({ where: { name: data.name } });
        if (existing) throw new Error("Floor with this name already exists");

        const floor = repo.create(data);
        return repo.save(floor);
    }

    // UPDATE
    async updateFloor(id: number, data: Partial<Floor>): Promise<Floor> {
        const repo = AppDataSource.getRepository(Floor);
        const existing = await repo.findOne({ where: { id } });
        if (!existing) throw new Error("Floor does not exist");

        if (data.id !== undefined) throw new Error("Cannot update id");
        repo.merge(existing, data);
        return repo.save(existing);
    }

    // DELETE
    async deleteFloor(id: number): Promise<void> {
        const repo = AppDataSource.getRepository(Floor);
        const existing = await repo.findOne({ where: { id } });
        if (!existing) throw new Error("Floor does not exist");

        await repo.remove(existing);
    }

    // GET SINGLE
    async getFloor(id: number): Promise<Floor> {
        const repo = AppDataSource.getRepository(Floor);
        const existing = await repo.findOne({ where: { id } });
        if (!existing) throw new Error("Floor does not exist");
        return existing;
    }

    // GET ALL
    async getAllFloors(): Promise<Floor[]> {
        const repo = AppDataSource.getRepository(Floor);
        return repo.find();
    }
}
