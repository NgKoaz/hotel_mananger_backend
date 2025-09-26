import { AppDataSource } from "../data-source";
import { Amenity } from "../entities/Amenity";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class AmenityService {
    // CREATE
    async createAmenity(data: Partial<Amenity>): Promise<Amenity> {
        if (data.id !== undefined) throw new Error("id cannot be set on creation");
        if (!data.name) throw new Error("name is required");

        const repo = AppDataSource.getRepository(Amenity);

        // check unique name
        const existing = await repo.findOne({ where: { name: data.name } });
        if (existing) throw new Error("Amenity name already exists");

        const amenity = repo.create(data);
        return repo.save(amenity);
    }

    // UPDATE
    async updateAmenity(id: number, data: Partial<Amenity>): Promise<Amenity> {
        const repo = AppDataSource.getRepository(Amenity);
        const existing = await repo.findOne({ where: { id } });
        if (!existing) throw new Error("Amenity not found");

        if (data.id !== undefined) throw new Error("Cannot update id");

        if (data.name && data.name !== existing.name) {
        const duplicate = await repo.findOne({ where: { name: data.name } });
        if (duplicate) throw new Error("Amenity name already exists");
        }

        repo.merge(existing, data);
        return repo.save(existing);
    }

    // DELETE
    async deleteAmenity(id: number): Promise<void> {
        const repo = AppDataSource.getRepository(Amenity);
        const existing = await repo.findOne({ where: { id } });
        if (!existing) throw new Error("Amenity not found");

        await repo.remove(existing);
    }

    // GET SINGLE
    async getAmenity(id: number): Promise<Amenity> {
        const repo = AppDataSource.getRepository(Amenity);
        const amenity = await repo.findOne({ where: { id } });
        if (!amenity) throw new Error("Amenity not found");
        return amenity;
    }

    // GET ALL
    async getAllAmenities(): Promise<Amenity[]> {
        const repo = AppDataSource.getRepository(Amenity);
        return repo.find({ order: { name: "ASC" } });
    }
}
