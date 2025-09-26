import { Request, Response } from "express";
import { Routes, Post, Get, Put, Delete, UseMiddleware } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { RoomTypeImageService } from "../../services/RoomTypeImage.service";
import { UploadMiddleware } from "../../middlewares/uploadFile.middleware";
import fs from "fs";
import path from "path";

@SingletonService()
@Routes("/room-type-images")
export class RoomTypeImageController {
    private roomTypeImageService: RoomTypeImageService;

    constructor(
        roomTypeImageService: RoomTypeImageService
    ) {
        this.roomTypeImageService = roomTypeImageService;
    }

    /**
     * Upload image
     */
    @Post("/upload")
    @UseMiddleware(UploadMiddleware)
    async upload(req: Request, res: Response) {
        try {
            const file = req.file as Express.Multer.File;
            if (!file) return res.status(400).json({ message: "Chưa có file upload", status: 1 });

            const url = `${req.protocol}://${req.get("host")}/uploads/${file.filename}`;
            return res.status(201).json({ imageUrl: url });
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Upload failed", status: 1 });
        }
    }


    /**
     * Create RoomTypeImage
     */
    @Post("/")
    async create(req: Request, res: Response) {
        try {
            const { roomTypeId, imageUrl, isPrimary, sortOrder } = req.body;
            if (!roomTypeId || !imageUrl) {
                return res.status(400).json({ message: "roomTypeId và imageUrl là bắt buộc", status: 1 });
            }

            const image = await this.roomTypeImageService.createImage({ roomTypeId, imageUrl, isPrimary, sortOrder });
            return res.status(201).json(image);
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Create failed", status: 1 });
        }
    }

    /**
     * Get RoomTypeImages by roomTypeId
     */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const roomTypeId: number = Number(req.query.roomTypeId);

            if (req.query.roomTypeId === undefined || isNaN(roomTypeId)) {
                return res.status(400).json({ error: "roomTypeId is missing or invalid" });
            }

            const images = await this.roomTypeImageService.getImagesByRoomType(roomTypeId);
            return res.status(200).json(images);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /**
     * Update RoomTypeImage
     */
    @Put("/:id")
    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { imageUrl, isPrimary, sortOrder } = req.body;

            if (!imageUrl && isPrimary === undefined && sortOrder === undefined) {
                return res.status(400).json({ error: "Cần truyền ít nhất một field để update" });
            }

            const updated = await this.roomTypeImageService.updateImage(Number(id), { imageUrl, isPrimary, sortOrder });
            return res.status(200).json(updated);
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Update failed" });
        }
    }

    /**
     * Delete RoomTypeImage
     */
    @Delete("/:id")
    async remove(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const roomTypeImage = await this.roomTypeImageService.deleteImage(Number(id));

            const fileName: string = path.basename(roomTypeImage.imageUrl);
            const filePath: string = path.join(process.cwd(), "public", "uploads", fileName);

            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }

            return res.status(200).json({ message: `Image ${id} deleted`, status: 0 });
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Delete failed", status: 1 });
        }
    }
}
