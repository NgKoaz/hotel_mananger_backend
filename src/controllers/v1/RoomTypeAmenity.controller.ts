import { Request, Response } from "express";
import { Routes, Get, Post, Put, Delete } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { RoomTypeAmenityService } from "../../services/RoomTypeAmenity.service";
import { AmenityService } from "../../services/Amenity.service";
import { RoomTypeService } from "../../services/RoomType.service";

@SingletonService()
@Routes("/room-type-amenities")
export class RoomTypeAmenityController {
    private roomTypeAmenityService: RoomTypeAmenityService;
    private amenityService: AmenityService;
    private roomTypeService: RoomTypeService;


    constructor(
        roomTypeAmenityService: RoomTypeAmenityService,
        amenityService: AmenityService,
        roomTypeService: RoomTypeService
    ) {
        this.roomTypeAmenityService = roomTypeAmenityService;
        this.amenityService = amenityService;
        this.roomTypeService = roomTypeService;
    }

    /**
     * Lấy tất cả RoomTypeAmenity theo roomTypeId
     */
    @Get("/")
    async getAll(req: Request, res: Response) {
        try {
            const roomTypeAmenities = await this.roomTypeAmenityService.getAll();
            return res.status(200).json(roomTypeAmenities);
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Fetch failed", status: 1 });
        }
    }

    /**
     * Lấy theo composite key
    */
    @Get("/:roomTypeId/:amenityId")
    async getById(req: Request, res: Response) {
        try {
            const { roomTypeId, amenityId } = req.params;

            if (!roomTypeId || !amenityId) {
                return res.status(404).json({ message: "amenityId or roomTypeId is missing" });
            }

            const roomTypeAmenity = await this.roomTypeAmenityService.getAmenity(+roomTypeId, +amenityId);

            if (!roomTypeAmenity) {
                return res.status(404).json({ message: "RoomTypeAmenity not found", status: 1 });
            }
            const roomType = await this.roomTypeService.getRoomType(roomTypeAmenity.roomTypeId);
            const amenity = await this.amenityService.getAmenity(roomTypeAmenity.amenityId);

            return res.status(200).json({
                ...roomTypeAmenity,
                roomType,
                amenity
            });
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Fetch failed", status: 1 });
        }
    }

    /**
    * Thêm mới RoomTypeAmenity
    */
    @Post("/")
    async create(req: Request, res: Response) {
        try {
            const { roomTypeId, amenityId, quantity } = req.body;
            if (!roomTypeId || !amenityId) {
                return res.status(400).json({ message: "roomTypeId và amenityId là bắt buộc" });
            }

            const roomTypeAmenity = await this.roomTypeAmenityService.addAmenity({ roomTypeId, amenityId, quantity });
            const roomType = await this.roomTypeService.getRoomType(roomTypeAmenity.roomTypeId);
            const amenity = await this.amenityService.getAmenity(roomTypeAmenity.amenityId);

            return res.status(201).json({
                ...roomTypeAmenity,
                roomType,
                amenity
            });
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Create failed", status: 1 });
        }
        }

    /**
     * Cập nhật RoomTypeAmenity
     */
    @Put("/:roomTypeId/:amenityId")
    async update(req: Request, res: Response) {
        try {
            const { roomTypeId, amenityId } = req.params;
            const { quantity, description } = req.body;

            if (!roomTypeId || isNaN(+roomTypeId) || !amenityId || isNaN(+amenityId)) {
                return res.status(400).json({ message: "amenityId or roomTypeId is missing or invalid" });
            }

            const roomTypeAmenity = await this.roomTypeAmenityService.updateAmenity(+roomTypeId, +amenityId, { quantity });
            const roomType = await this.roomTypeService.getRoomType(roomTypeAmenity.roomTypeId);
            const amenity = await this.amenityService.getAmenity(roomTypeAmenity.amenityId);

            return res.status(200).json({
                ...roomTypeAmenity,
                roomType,
                amenity
            });
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Update failed" });
        }
    }

    /**
     * Xóa RoomTypeAmenity
     */
    @Delete("/:roomTypeId/:amenityId")
    async remove(req: Request, res: Response) {
        try {
            const { roomTypeId, amenityId } = req.params;
            if (!roomTypeId || isNaN(+roomTypeId) || !amenityId || isNaN(+amenityId)) {
                return res.status(400).json({ message: "amenityId or roomTypeId is missing or invalid" });
            }
            await this.roomTypeAmenityService.removeAmenity(+roomTypeId, +amenityId);
            return res.status(200).json({ message: `RoomTypeAmenity (${roomTypeId}, ${amenityId}) deleted` });
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Delete failed", status: 1 });
        }
    }
}
