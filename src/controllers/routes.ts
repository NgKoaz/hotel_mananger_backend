import { Router } from "express";
import { readdirSync } from "fs";
import { join, extname } from "path";
import { buildRouter } from "../decorators/routes.decorator";
import { ApiVersion } from "../enums/ApiVersion.enum";


function loadControllers(version: ApiVersion): Router {
    const router = Router();
    const CONTROLLERS_DIR = join(__dirname, version);
    
    readdirSync(CONTROLLERS_DIR).forEach((file: string) => {
        if (![".ts", ".js"].includes(extname(file))) return;

        const controllerModule = require(join(CONTROLLERS_DIR, file));
        
        Object.values(controllerModule).forEach((controller: any) => {
            if (typeof controller === "function") {
                const subRouter = buildRouter(controller);
                if (subRouter) {
                    router.use(subRouter);
                }
            }
        });
    });
    return router;
}

const apiRouter = Router()
apiRouter.use(`/${ApiVersion.V1}`, loadControllers(ApiVersion.V1))

export default apiRouter
