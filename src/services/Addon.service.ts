// services/addon.service.ts
import { AppDataSource } from "../data-source";
import { Addon } from "../entities/Addon";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class AddonService {
    // CREATE
    async createAddon(data: Partial<Addon>): Promise<Addon> {
        if (!data.name) throw new Error("name is required");

        const repo = AppDataSource.getRepository(Addon);
        const existing = await repo.findOne({ where: { name: data.name, isDeleted: false } });
        if (existing) throw new Error("Addon with this name already exists");

        const addon = repo.create(data);
        return repo.save(addon);
    }

    // UPDATE
    async updateAddon(id: number, data: Partial<Addon>): Promise<Addon> {
        const repo = AppDataSource.getRepository(Addon);
        const existing = await repo.findOne({ where: { id, isDeleted: false } });
        if (!existing) throw new Error("Addon not found");

        if (data.id !== undefined) throw new Error("Cannot update id");

        repo.merge(existing, data);
        return repo.save(existing);
    }

    // SOFT DELETE
    async deleteAddon(id: number): Promise<void> {
        const repo = AppDataSource.getRepository(Addon);
        const existing = await repo.findOne({ where: { id, isDeleted: false } });
        if (!existing) throw new Error("Addon not found");

        existing.isDeleted = true;
        await repo.save(existing);
    }

    // GET SINGLE
    async getAddon(id: number): Promise<Addon> {
        const repo = AppDataSource.getRepository(Addon);
        const addon = await repo.findOne({ where: { id, isDeleted: false } });
        if (!addon) throw new Error("Addon not found");
        return addon;
    }

    // GET ALL
    async getAllAddons(): Promise<Addon[]> {
        const repo = AppDataSource.getRepository(Addon);
        return repo.find({ where: { isDeleted: false }});
    }
}
