import "reflect-metadata";
import { Router, RequestHandler, NextFunction } from "express";
import { getService } from "../di-container";
import { MiddlewareBase } from "../base/middleware.base";

const ROUTES_KEY = Symbol("routes");
const MIDDLEWARE_KEY = Symbol("middleware");

type HttpMethod = "get" | "post" | "put" | "delete";

export interface RouteDefinition {
    path: string;
    method: string;
    handlerName: string;
}


// @Routes("/v1/rooms")
export function Routes(prefix: string = "") {
    return (target: any) => {
        Reflect.defineMetadata("prefix", prefix, target);
        if (!Reflect.hasMetadata(ROUTES_KEY, target)) {
            Reflect.defineMetadata(ROUTES_KEY, [], target);
        }
    };
}

function createMethodDecorator(method: HttpMethod) {
    return (path: string = "/"): MethodDecorator => {
        return (target, propertyKey) => {
            const routes: RouteDefinition[] =
                Reflect.getMetadata(ROUTES_KEY, target.constructor) || [];
            routes.push({
                path,
                method,
                handlerName: propertyKey.toString(),
            });
            Reflect.defineMetadata(ROUTES_KEY, routes, target.constructor);
        };
    };
}

export const Get = createMethodDecorator("get");
export const Post = createMethodDecorator("post");
export const Put = createMethodDecorator("put");
export const Delete = createMethodDecorator("delete");


export function UseMiddleware(...middlewares: any[]): ClassDecorator & MethodDecorator {
    return (target: any, propertyKey?: string | symbol) => {
        const resolved: RequestHandler[] = middlewares.map((mw) => {
            if (mw instanceof MiddlewareBase) {
                return mw.use.bind(mw) as RequestHandler;
            }

            if (mw.prototype && mw.prototype.use) {
                const instance = new mw();
                return instance.use.bind(instance) as RequestHandler;
            }

            throw new Error("Middleware must extend MiddlewareBase (class or instance)");
        });

        if (propertyKey) {
            // method-level
            const mws: [] = Reflect.getMetadata(MIDDLEWARE_KEY, target, propertyKey) || [];
            Reflect.defineMetadata(MIDDLEWARE_KEY, [...mws, ...resolved], target, propertyKey);
        } else {
            // class-level
            const mws: [] = Reflect.getMetadata(MIDDLEWARE_KEY, target) || [];
            Reflect.defineMetadata(MIDDLEWARE_KEY, [...mws, ...resolved], target);
        }
    };
}
  


export function buildRouter(controllerClass: any): Router {
    const router = Router();
    const prefix: string = Reflect.getMetadata("prefix", controllerClass);
    const routes: RouteDefinition[] = Reflect.getMetadata(ROUTES_KEY, controllerClass) || [];
  
    const controllerInstance = getService(controllerClass)
    routes.forEach(route => {
        const handlerObj = (controllerInstance as any)[route.handlerName];
        if (typeof handlerObj !== "function") {
            throw new Error(
                `Handler '${route.handlerName}' not found in controller ${controllerClass.name}. Don't use static method.`
            );
        }

        const fullPath = (`${prefix}${route.path}`).replace(/\/+$/, "");
        const handler: RequestHandler = (controllerInstance as any)[route.handlerName].bind(controllerInstance);
        
        const classMiddlewares = Reflect.getMetadata(MIDDLEWARE_KEY, controllerClass) || [];
        const methodMiddlewares = Reflect.getMetadata(MIDDLEWARE_KEY, controllerClass.prototype, route.handlerName) || [];
        const allMiddlewares = [...classMiddlewares, ...methodMiddlewares];

        if (allMiddlewares && allMiddlewares.length > 0) {
            (router as any)[route.method](fullPath, ...allMiddlewares, handler);
            
        } else {
            (router as any)[route.method](fullPath, handler);
        }
    });
  
    return router;
}




