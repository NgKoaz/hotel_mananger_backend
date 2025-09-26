// services/attribute.service.ts
import { AppDataSource } from "../data-source";
import { BedType } from "../entities/BedType";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class BedTypeService {
    // CREATE
    async create(data: Partial<BedType>): Promise<BedType> {
        if (data.id !== undefined) throw new Error("id cannot be set on creation");
        if (!data.name) throw new Error("name is required");

        const repo = AppDataSource.getRepository(BedType);

        // check unique name
        const existing = await repo.findOne({ where: { name: data.name } });
        if (existing) throw new Error("Attribute name already exists");

        const bedType = repo.create(data);
        return repo.save(bedType);
    }

    // UPDATE
    async update(id: number, data: Partial<BedType>): Promise<BedType> {
        const repo = AppDataSource.getRepository(BedType);
        const existing = await repo.findOne({ where: { id } });
        if (!existing) throw new Error("BedType not found");

        if (data.id !== undefined) throw new Error("Cannot update id");

        if (data.name && data.name !== existing.name) {
        const duplicate = await repo.findOne({ where: { name: data.name } });
        if (duplicate) throw new Error("BedType name already exists");
        }

        repo.merge(existing, data);
        return repo.save(existing);
    }

    // DELETE
    async delete(id: number): Promise<void> {
        const repo = AppDataSource.getRepository(BedType);
        const existing = await repo.findOne({ where: { id } });
        if (!existing) throw new Error("BedType not found");

        await repo.remove(existing);
    }

    // GET ALL
    async getAll(): Promise<BedType[]> {
        const repo = AppDataSource.getRepository(BedType);
        return repo.find();
    }
}
