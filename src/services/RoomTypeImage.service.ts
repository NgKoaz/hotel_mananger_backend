// services/roomTypeImage.service.ts
import { AppDataSource } from "../data-source";
import { RoomTypeImage } from "../entities/RoomTypeImage";
import { RoomType } from "../entities/RoomType";
import { In } from "typeorm";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class RoomTypeImageService {
    // CREATE
    async createImage(data: Partial<RoomTypeImage>): Promise<RoomTypeImage> {
        if (data.id !== undefined) throw new Error("id cannot be set on creation");
        if (!data.roomTypeId) throw new Error("roomTypeId is required");
        if (!data.imageUrl) throw new Error("imageUrl is required");

        const roomType = await AppDataSource.getRepository(RoomType).findOne({ where: { id: data.roomTypeId } });
        if (!roomType) throw new Error("RoomType not found");

        const repo = AppDataSource.getRepository(RoomTypeImage);

        // Xử lý sortOrder: nếu không có, auto +1, nếu có, shift các ảnh >= sortOrder
        if (data.sortOrder === undefined) {
        const maxOrder = await repo
            .createQueryBuilder("img")
            .where("img.room_type_id = :roomTypeId", { roomTypeId: data.roomTypeId })
            .select("MAX(img.sort_order)", "max")
            .getRawOne();
        data.sortOrder = (maxOrder?.max ?? 0) + 1;
        } else {
        // shift các ảnh >= sortOrder
        await repo
            .createQueryBuilder()
            .update(RoomTypeImage)
            .set({ sortOrder: () => "sort_order + 1" })
            .where("room_type_id = :roomTypeId AND sort_order >= :order", { roomTypeId: data.roomTypeId, order: data.sortOrder })
            .execute();
        }

        const image = repo.create(data);
        return repo.save(image);
    }

    // UPDATE
    async updateImage(id: number, data: Partial<RoomTypeImage>): Promise<RoomTypeImage> {
        const repo = AppDataSource.getRepository(RoomTypeImage);
        const existing = await repo.findOne({ where: { id } });
        if (!existing) throw new Error("RoomTypeImage not found");

        if (data.id !== undefined) throw new Error("Cannot update id");
        if (data.roomTypeId) {
        const roomType = await AppDataSource.getRepository(RoomType).findOne({ where: { id: data.roomTypeId } });
        if (!roomType) throw new Error("RoomType not found");
        }

        // Nếu update sortOrder
        if (data.sortOrder !== undefined && data.sortOrder !== existing.sortOrder) {
        const oldOrder = existing.sortOrder;
        const newOrder = data.sortOrder;
        const roomTypeId = data.roomTypeId ?? existing.roomTypeId;

        if (newOrder > oldOrder) {
            // shift ảnh giữa oldOrder+1 -> newOrder giảm 1
            await repo
            .createQueryBuilder()
            .update(RoomTypeImage)
            .set({ sortOrder: () => "sort_order - 1" })
            .where("room_type_id = :roomTypeId AND sort_order > :oldOrder AND sort_order <= :newOrder", { roomTypeId, oldOrder, newOrder })
            .execute();
        } else {
            // shift ảnh giữa newOrder -> oldOrder-1 tăng 1
            await repo
            .createQueryBuilder()
            .update(RoomTypeImage)
            .set({ sortOrder: () => "sort_order + 1" })
            .where("room_type_id = :roomTypeId AND sort_order >= :newOrder AND sort_order < :oldOrder", { roomTypeId, oldOrder, newOrder })
            .execute();
        }

        existing.sortOrder = newOrder;
        }

        repo.merge(existing, data);
        return repo.save(existing);
    }

    // DELETE
    async deleteImage(id: number): Promise<RoomTypeImage> {
        const repo = AppDataSource.getRepository(RoomTypeImage);
        const existing = await repo.findOne({ where: { id } });
        if (!existing) throw new Error("RoomTypeImage not found");

        const roomTypeId = existing.roomTypeId;
        const sortOrder = existing.sortOrder;

        await repo.remove(existing);

        // shift các ảnh phía sau lên 1
        await repo
            .createQueryBuilder()
            .update(RoomTypeImage)
            .set({ sortOrder: () => "sort_order - 1" })
            .where("room_type_id = :roomTypeId AND sort_order > :sortOrder", { roomTypeId, sortOrder })
            .execute();
        return existing;
    }

    // GET SINGLE
    async getImage(id: number): Promise<RoomTypeImage> {
        const repo = AppDataSource.getRepository(RoomTypeImage);
        const image = await repo.findOne({ where: { id } });
        if (!image) throw new Error("RoomTypeImage not found");
        return image;
    }

    // GET ALL BY ROOMTYPE
    async getImagesByRoomType(roomTypeId: number): Promise<RoomTypeImage[]> {
        const repo = AppDataSource.getRepository(RoomTypeImage);
        return repo.find({ where: { roomTypeId }, order: { sortOrder: "ASC" } });
    }

    // GET ALL
    async getImages(): Promise<RoomTypeImage[]> {
        const repo = AppDataSource.getRepository(RoomTypeImage);
        const images = await repo.find();
        return images;
    }
}
