import { Request, Response, NextFunction } from "express";

export abstract class MiddlewareBase<
  Req extends Request = Request,
  Res extends Response = Response
> {
  abstract use(req: Req, res: Res, next: NextFunction): void | Promise<void>;
}
