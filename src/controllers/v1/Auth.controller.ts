import { Request, Response } from "express";
import { Routes, Post, UseMiddleware, Get } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import jwt from "jsonwebtoken";
import { UserService } from "../../services/User.service";
import { JwtPayloadMiddleware } from "../../middlewares/jwtPayload.middleware"
import { UserRoleService } from "../../services/UserRole.service";
import { RoleService } from "../../services/Role.service";


@SingletonService()
@Routes("/auth")
export class AuthController {
    private readonly jwtSecret: string = process.env.JWT_SECRET || "$(SK@HF??*:42{AJFN";

    private userService: UserService;
    private userRoleService: UserRoleService;
    private roleService: RoleService;

    constructor(
        userService: UserService,
        userRoleService: UserRoleService,
        roleService: RoleService
    ) {
        this.userService = userService; 
        this.userRoleService = userRoleService
        this.roleService = roleService
    }

    /**
     * Register
     */
    @Post("/register")
    async register(req: Request, res: Response) {
        try {
            const { firstName, lastName, username, password, email, phone } = req.body;
    
            const errors: string[] = [];
    
            if (!firstName || firstName.length < 2 || firstName.length > 30) 
                errors.push("firstName phải từ 2-30 ký tự");
            if (!lastName || lastName.length < 2 || lastName.length > 30) 
                errors.push("lastName phải từ 2-30 ký tự");
            if (!username || username.length < 3 || username.length > 20) 
                errors.push("username phải từ 3-20 ký tự");
            if (!password || password.length < 6 || password.length > 50) 
                errors.push("password phải từ 6-50 ký tự");
            if (!email || !/^\S+@\S+\.\S+$/.test(email)) 
                errors.push("email không hợp lệ");
            if (!phone || !/^\d{10,15}$/.test(phone)) 
                errors.push("phone phải từ 10-15 chữ số");
    
            if (errors.length) return res.status(400).json({ errors });
    
            // Tạo user
            const user = await this.userService.createUser({ firstName, lastName, username, password, email, phone });
    
            // Tạo JWT
            const token = jwt.sign(
                { userId: user.id },
                this.jwtSecret
            );
    
            // Trả về user trừ password + token
            return res.status(201).json({
                user: {
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    username: user.username,
                    email: user.email,
                    phone: user.phone,
                },
                message: "Đăng kí thành công.",
                status: 0
            });
        } catch (err: any) {
            // Bắt lỗi service như "Email already exists"
            return res.status(400).json({ errors: [err.message] });
        }
    }
    
    /**
     * Login
     */
    @Post("/login")
    async login(req: Request, res: Response) {
        try {
            const { identifier, password } = req.body;

            if (!identifier || !password) {
                return res.status(400).json({ error: "identifier và password bắt buộc" });
            }

            let user;
            if (/^\S+@\S+\.\S+$/.test(identifier)) {
                // identifier là email
                user = await this.userService.validateByEmail(identifier, password);
            } else if (/^\d{10,15}$/.test(identifier)) {
                // identifier là phone
                user = await this.userService.validateByPhone(identifier, password);
            } else {
                // còn lại coi như username
                user = await this.userService.validateByUsername(identifier, password);
            }

            if (!user) {
                return res.status(401).json({ error: "Invalid credentials" });
            }

            const userRoles = await this.userRoleService.getRolesByUser(user.id);
            const roles = await this.roleService.getAllRoles();
            const mappedUserRoles = userRoles.map(ur => roles.find(role => role.id == ur.roleId));
            
            // Assign JWT
            const token: string = jwt.sign({ userId: user.id }, this.jwtSecret);

            const { password: _, ...userData } = user;

            res.cookie('jwt', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax'
            });
            return res.status(200).json({ user: {...userData, roles: mappedUserRoles} });
        } catch (err: any) {
            console.error("Login error:", err);
            return res.status(500).json({ error: err.message || "Internal server error" });
        }
    }

    /**
     * Change password
     */
    @Post("/change-password")
    @UseMiddleware(JwtPayloadMiddleware)
    async changePassword(req: Request, res: Response) {
        try {
            const { oldPassword, newPassword } = req.body;
            if (!oldPassword || !newPassword) {
                return res.status(400).json({ error: "Both oldPassword and newPassword are required" });
            }

            if (!req.jwtPayload || !req.jwtPayload.userId) {
                console.log(`Là do: ${req.jwtPayload}`)
                return res.status(401).json({ error: "Invalid token" });
            }
            
            const userId = req.jwtPayload.userId;
            await this.userService.changePassword(userId, oldPassword, newPassword);

            return res.status(200).json({ message: "Password changed successfully" });
        } catch (err: any) {
            return res.status(400).json({ error: err.message || "Change password failed" });
        }
    }

    /**
     * Reset password by email. Implement in the late of project timelines.
     */
    @Post("/reset-password")
    async resetPassword(req: Request, res: Response) {
        try {
            const { token, newPassword } = req.body;

            // TODO: verify reset token, update password
            // await UserService.resetPassword(token, newPassword);

            return res.status(200).json({ message: "Password reset successful" });
        } catch (err) {
            return res.status(400).json({ error: "Reset password failed" });
        }
    }
}
