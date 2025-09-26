import { Request, Response, NextFunction } from "express";
import { MiddlewareBase } from "../base/middleware.base";
import { RoleEnum } from "../enums/Role.enum";
import { getService } from "../di-container";
import { UserRoleService } from "../services/UserRole.service";
import { RoleService } from "../services/Role.service";
import { Role } from "../entities/Role";
import { UserRole } from "../entities/UserRole";


export class RoleMiddleware extends MiddlewareBase {
    private authorizedRoles: RoleEnum[]

    constructor(...roles: RoleEnum[]) {
        super();
        this.authorizedRoles = roles
    }

    async use(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const userId: number | undefined = req.jwtPayload?.userId;
            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }
    
            const roleService = getService(RoleService);
            const userRoleService = getService(UserRoleService);
    
            const userRoles = await userRoleService.getRolesByUser(userId); 
            // userRoles: UserRole[]
    
            const allRoles = await roleService.getAllRoles(); 
            // allRoles: Role[]
    
            // Map roleId -> roleName
            const roleMap: Map<number, string> = new Map(
                allRoles.map((r: Role) => [r.id, r.name])
            );
    
            const userRoleNames: string[] = userRoles.map(
                (ur: UserRole) => roleMap.get(ur.roleId)!
            );
    
            // check intersection
            const hasPermission: boolean = userRoleNames.some(r =>
                this.authorizedRoles.includes(r as RoleEnum)
            );
    
            if (!hasPermission) {
                res.status(403).json({ message: "Forbidden" });
                return;
            }
    
            next();
        } catch (err) {
            res.status(401).json({ message: "Unauthorized" });
        }
    }
}
