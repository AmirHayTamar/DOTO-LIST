import { Request, Response, NextFunction } from "express";
import { Router } from "express";
import { RouteConfig } from "./types";

type AsyncController = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<void>;

const catchAsync =
  (fn: AsyncController) =>
  (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };

export const routersApply = (routes: RouteConfig[]) => {
  const router = Router();

  routes.map((route) => {
    router[route.method](route.path, catchAsync(route.handler));
  });

  return router;
};
