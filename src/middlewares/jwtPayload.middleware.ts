import { Request, Response, NextFunction } from "express";
import { MiddlewareBase } from "../base/middleware.base";
import jwt, { JwtPayload } from "jsonwebtoken";


export class JwtPayloadMiddleware extends MiddlewareBase {
    private jwtSecret: string;

    constructor() {
        super();
        if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not defined");
        this.jwtSecret = process.env.JWT_SECRET;
    }

    async use(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            // Lấy token từ cookie
            const token = req.cookies?.jwt;
            if (!token) {
                res.status(401).json({ message: "Unauthorized 1!" });
                return;
            }

            const decoded = jwt.verify(token, this.jwtSecret) as JwtPayload;
            if (!decoded.userId) {
                res.status(401).json({ message: "Invalid token" });
                return;
            }

            req.jwtPayload = decoded;
            next();
        } catch {
            res.status(401).json({ message: "Unauthorized 2!" });
        }
    }
}
