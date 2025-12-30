import { Request, Response, NextFunction } from "express";

type HttpMethod = "get" | "post" | "put" | "delete" | "patch";

export interface RouteConfig {
  path: string;
  method: HttpMethod;
  handler: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
