import { Request, Response } from "express";
import Category from "../model/Categories";

export const getCategories = async (_req: Request, res: Response) => {
  const categories = await Category.findAll({
    raw: true,
  });

  res.json(categories);
};
