import { Application } from "express";

export function listRoutes(app: Application): string[] {
    if (!app._router) return [];

    const routes: string[] = [];

    app._router.stack.forEach((middleware: any) => {
        if (middleware.route) {
            const methods = Object.keys(middleware.route.methods)
                .map(m => m.toUpperCase())
                .join(", ");
            routes.push(`${methods} ${middleware.route.path}`);
        } else if (middleware.name === "router" && middleware.handle.stack) {
            const prefix = middleware.regexp?.toString()
                .replace("^\\", "")
                .replace("\\/?(?=\\/|$)", "")
                .replace("/i", "");

            middleware.handle.stack.forEach((handler: any) => {
                if (handler.route) {
                    const methods = Object.keys(handler.route.methods)
                        .map(m => m.toUpperCase())
                        .join(", ");
                    routes.push(`${methods} ${prefix}${handler.route.path}`);
                }
            });
        }
    });

    return routes;
}

