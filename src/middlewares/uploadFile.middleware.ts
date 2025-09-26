import { Request, Response, NextFunction } from "express";
import multer, { StorageEngine } from "multer";
import path from "path";
import fs from "fs";
import { MiddlewareBase } from "../base/middleware.base";

export class UploadMiddleware extends MiddlewareBase {
    private uploadDir: string;
    private storage: StorageEngine;

    constructor() {
        super();
        this.uploadDir = path.join(__dirname, "../../public/uploads");
        if (!fs.existsSync(this.uploadDir)) fs.mkdirSync(this.uploadDir, { recursive: true });

        this.storage = multer.diskStorage({
            destination: (_req, _file, cb) => cb(null, this.uploadDir),
            filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
        });
    }

    /**
     * Async middleware single file
     * @param fieldName tên field trong formData
     */
    async use(req: Request, res: Response, next: NextFunction): Promise<void> {
        const upload = multer({ storage: this.storage }).single("file");

        await new Promise<void>((resolve, reject) => {
            upload(req, res, (err: any) => {
                if (err) {
                    reject(err);
                } else {
                    resolve();
                }
            });
        }).catch(err => {
            res.status(400).json({ error: err.message || "Upload failed" });
        });

        // Nếu req.file có rồi mới next
        if (req.file) {
            await next();
        }
    }
}
