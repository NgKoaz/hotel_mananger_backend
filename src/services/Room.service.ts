// services/room.service.ts
import { AppDataSource } from "../data-source";
import { Room } from "../entities/Room";
import { Floor } from "../entities/Floor";
import { RoomType } from "../entities/RoomType";
import { RoomStatus } from "../entities/RoomStatus";
import { Not } from "typeorm";
import { SingletonService } from "../decorators/service.decorator";
import { RoomTypeImage } from "../entities/RoomTypeImage";
import { RoomTypeAmenity } from "../entities/RoomTypeAmenity";
import { RoomTypeBedType } from "../entities/RoomTypeBedType";




@SingletonService()
export class RoomService {
    // CREATE
    async createRoom(data: Partial<Room>): Promise<Room> {
        if (data.id !== undefined) throw new Error("id cannot be set on creation");
        if (data.roomNumber === undefined) throw new Error("roomNumber is required");
        if (!data.floorId) throw new Error("floorId is required");
        if (!data.roomTypeId) throw new Error("roomTypeId is required");
        if (!data.roomStatusId) throw new Error("roomStatusId is required");

        const repo = AppDataSource.getRepository(Room);

        // Check foreign keys exist
        const floor = await AppDataSource.getRepository(Floor).findOne({ where: { id: data.floorId } });
        if (!floor) throw new Error("Floor not found");

        const roomType = await AppDataSource.getRepository(RoomType).findOne({ where: { id: data.roomTypeId } });
        if (!roomType) throw new Error("RoomType not found");

        const roomStatus = await AppDataSource.getRepository(RoomStatus).findOne({ where: { id: data.roomStatusId } });
        if (!roomStatus) throw new Error("RoomStatus not found");

        // Check unique roomNumber
        const existing = await repo.findOne({ where: { roomNumber: data.roomNumber } });
        if (existing) throw new Error("RoomNumber already exists");

        const room = repo.create(data);
        return repo.save(room);
    }

    // UPDATE
    async updateRoom(id: number, data: Partial<Room>): Promise<Room> {
        const repo = AppDataSource.getRepository(Room);
        const existing = await repo.findOne({ where: { id } });
        if (!existing) throw new Error("Room does not exist");

        if (data.id !== undefined) throw new Error("Cannot update id");
        if (data.roomNumber !== undefined) {
        const duplicate = await repo.findOne({ where: { roomNumber: data.roomNumber, id: Not(id) } });
        if (duplicate) throw new Error("RoomNumber already exists");
        }

        if (data.floorId) {
        const floor = await AppDataSource.getRepository(Floor).findOne({ where: { id: data.floorId } });
        if (!floor) throw new Error("Floor not found");
        }

        if (data.roomTypeId) {
        const roomType = await AppDataSource.getRepository(RoomType).findOne({ where: { id: data.roomTypeId } });
        if (!roomType) throw new Error("RoomType not found");
        }

        if (data.roomStatusId) {
            const roomStatus = await AppDataSource.getRepository(RoomStatus).findOne({ where: { id: data.roomStatusId } });
            if (!roomStatus) throw new Error("RoomStatus not found");
        }

        repo.merge(existing, data);
        return repo.save(existing);
    }

    // SOFT DELETE
    async deleteRoom(id: number): Promise<void> {
        const repo = AppDataSource.getRepository(Room);
        const existing = await repo.findOne({ where: { id } });
        if (!existing) throw new Error("Room does not exist");

        existing.isDeleted = true;
        await repo.save(existing);
    }

    // GET SINGLE
    async getRoom(id: number): Promise<Room> {
        const repo = AppDataSource.getRepository(Room);
        const room = await repo.findOne({ where: { id, isDeleted: false } });
        if (!room) throw new Error("Room not found");
        return room;
    }

    // GET ALL (active rooms)
    async getAllRooms(): Promise<Room[]> {
        const rooms = await AppDataSource.getRepository(Room)
            .find()
        return rooms;
    }
}
