import { Request, Response } from "express";
import { Routes, Post, Get, Put, Delete } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { RoomService } from "../../services/Room.service";
import { RoomStatusService } from "../../services/RoomStatus.service";
import { BedTypeService } from "../../services/BedType.service";
import { AmenityService } from "../../services/Amenity.service";
import { RoomTypeService } from "../../services/RoomType.service";
import { RoomTypeAmenityService } from "../../services/RoomTypeAmenity.service";
import { RoomTypeImageService } from "../../services/RoomTypeImage.service";
import { RoomTypeBedTypeService } from "../../services/RoomTypeBedType.service";
import { FloorService } from "../../services/Floor.service";
import { AddonService } from "../../services/Addon.service";

@SingletonService()
@Routes("/rooms")
export class RoomController {
    private roomService: RoomService;
    private roomTypeService: RoomTypeService;
    private roomStatusService: RoomStatusService;
    private roomTypeAmenityService: RoomTypeAmenityService;
    private roomTypeBedTypeService: RoomTypeBedTypeService;
    private betTypeService: BedTypeService;
    private amenityService: AmenityService;
    private addonService: AddonService;
    private floorService: FloorService;
    private roomTypeImageService: RoomTypeImageService;

    constructor(
        roomService: RoomService,
        roomTypeService: RoomTypeService,
        roomStatusService: RoomStatusService,
        roomTypeAmenityService: RoomTypeAmenityService,
        roomTypeBedTypeService: RoomTypeBedTypeService,
        betTypeService: BedTypeService,
        amenityService: AmenityService,
        addonService: AddonService,
        floorService: FloorService,
        roomTypeImageService: RoomTypeImageService
    ) {
        this.roomService = roomService;
        this.roomTypeService = roomTypeService;
        this.roomStatusService = roomStatusService;
        this.roomTypeAmenityService = roomTypeAmenityService;
        this.roomTypeBedTypeService = roomTypeBedTypeService;
        this.betTypeService = betTypeService;
        this.amenityService = amenityService;
        this.addonService = addonService;
        this.floorService = floorService;
        this.roomTypeImageService = roomTypeImageService;
    }

    /**
     * Create Room
     */
    @Post("/")
    async create(req: Request, res: Response) {
        try {
            const { roomNumber, floorId, roomTypeId, roomStatusId } = req.body;
            if (!roomNumber || !floorId || !roomTypeId || !roomStatusId ) {
                return res.status(400).json({ message: "Thiếu dữ liệu bắt buộc", status: 1 });
            }

            const room = await this.roomService.createRoom({ roomNumber, floorId, roomTypeId, roomStatusId });
            return res.status(201).json(room);
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Create failed" });
        }
    }

    /**
     * Get all Rooms
     */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const { type } = req.query;
            const rooms = await this.roomService.getAllRooms();
            if(type) {
                return res.status(200).json(rooms);
            }

            const roomTypes = await this.roomTypeService.getAllRoomTypes();
            const roomStatuses = await this.roomStatusService.getAllStatuses();
            const roomTypeAmenities = await this.roomTypeAmenityService.getAll();
            const roomTypeBedTypes = await this.roomTypeBedTypeService.getAll();
            const amenities = await this.amenityService.getAllAmenities();
            const addons = await this.addonService.getAllAddons();
            const bedTypes = await this.betTypeService.getAll();
            const floors = await this.floorService.getAllFloors();
            const images = await this.roomTypeImageService.getImages();
            return res.status(200).json({ rooms, roomTypes, roomStatuses, roomTypeAmenities, roomTypeBedTypes, amenities, addons, bedTypes, floors, images });
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Fetch failed" });
        }
    }

    /**
     * Get Room by id
     */
    @Get("/:id")
    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;

            const room = await this.roomService.getRoom(Number(id))
            if (!room) return res.status(404).json({ message: "Room not found" });

            return res.status(200).json(room);
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Fetch failed" });
        }
    }

    /**
     * Update Room
     */
    @Put("/:id")
    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { roomNumber, floorId, roomTypeId, roomStatusId, viewTypeId } = req.body;

            if (!roomNumber && !floorId && !roomTypeId && !roomStatusId ) {
                return res.status(400).json({ message: "Cần ít nhất 1 field để update" });
            }

            const updated = await this.roomService.updateRoom(Number(id), { roomNumber, floorId, roomTypeId, roomStatusId });
            return res.status(200).json(updated);
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Update failed" });
        }
    }

    /**
     * Delete Room (soft delete)
     */
    @Delete("/:id")
    async remove(req: Request, res: Response) {
        try {
            const { id } = req.params;

            await this.roomService.deleteRoom(Number(id));
            return res.status(200).json({ message: `Room ${id} deleted (soft)` });
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Delete failed" });
        }
    }
}
