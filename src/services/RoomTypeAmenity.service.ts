// services/roomTypeAmenity.service.ts
import { AppDataSource } from "../data-source";
import { RoomTypeAmenity } from "../entities/RoomTypeAmenity";
import { RoomType } from "../entities/RoomType";
import { Amenity } from "../entities/Amenity";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class RoomTypeAmenityService {
    // ADD / CREATE
    async addAmenity(data: Partial<RoomTypeAmenity>): Promise<RoomTypeAmenity> {
        if (!data.roomTypeId) throw new Error("roomTypeId is required");
        if (!data.amenityId) throw new Error("amenityId is required");
        if (!data.quantity) data.quantity = 1;

        const roomType = await AppDataSource.getRepository(RoomType).findOne({ where: { id: data.roomTypeId } });
        if (!roomType) throw new Error("RoomType not found");

        const amenity = await AppDataSource.getRepository(Amenity).findOne({ where: { id: data.amenityId } });
        if (!amenity) throw new Error("Amenity not found");

        const repo = AppDataSource.getRepository(RoomTypeAmenity);

        const existing = await repo.findOne({ where: { roomTypeId: data.roomTypeId, amenityId: data.amenityId } });
        if (existing) throw new Error("Amenity already added to this RoomType");

        const rta = repo.create(data);
        return repo.save(rta);
    }

    // UPDATE quantity / description
    async updateAmenity(roomTypeId: number, amenityId: number, data: Partial<RoomTypeAmenity>): Promise<RoomTypeAmenity> {
        const repo = AppDataSource.getRepository(RoomTypeAmenity);
        const existing = await repo.findOne({ where: { roomTypeId, amenityId } });
        if (!existing) throw new Error("RoomTypeAmenity not found");

        if (data.roomTypeId !== undefined || data.amenityId !== undefined)
        throw new Error("Cannot update primary keys");

        repo.merge(existing, data);
        return repo.save(existing);
    }

    // DELETE
    async removeAmenity(roomTypeId: number, amenityId: number): Promise<void> {
        const repo = AppDataSource.getRepository(RoomTypeAmenity);
        const existing = await repo.findOne({ where: { roomTypeId, amenityId } });
        if (!existing) throw new Error("RoomTypeAmenity not found");

        await repo.remove(existing);
    }

    // GET SINGLE
    async getAmenity(roomTypeId: number, amenityId: number): Promise<RoomTypeAmenity> {
        const repo = AppDataSource.getRepository(RoomTypeAmenity);
        const existing = await repo.findOne({ where: { roomTypeId, amenityId } });
        if (!existing) throw new Error("RoomTypeAmenity not found");
        return existing;
    }

    // GET ALL amenities of a RoomType
    async getAmenitiesByRoomType(roomTypeId: number): Promise<RoomTypeAmenity[]> {
        const repo = AppDataSource.getRepository(RoomTypeAmenity);
        return repo.find({ where: { roomTypeId } });
    }

    async getAll(): Promise<RoomTypeAmenity[]> {
        const repo = AppDataSource.getRepository(RoomTypeAmenity);
        return repo.find();
    }
}
