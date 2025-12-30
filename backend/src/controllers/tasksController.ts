import { Request, Response } from "express";
import { Op, QueryTypes } from "sequelize";
import sequelize from "../config/db";
import Category from "../model/Categories";
import Task, { ADD_QUERY } from "../model/Tasks";

export const getAllactiveTasks = async (_req: Request, res: Response) => {
  const tasks = await Task.findAll({
    where: {
      isDone: false,
      dueDate: {
        [Op.gt]: new Date().getTime(),
      },
    },
    order: [["dueDate", "ASC"]],

    include: [
      {
        model: Category,
        as: "category",
      },
    ],
  });

  res.json(tasks);
};

export const getAllHistoryTasks = async (_req: Request, res: Response) => {
  const tasks = await Task.findAll({
    where: {
      [Op.or]: [
        { isDone: true },
        {
          dueDate: {
            [Op.lt]: new Date().getTime(),
          },
        },
      ],
    },
    order: [["dueDate", "ASC"]],

    include: [
      {
        model: Category,
        as: "category",
      },
    ],
  });

  res.json(tasks);
};

export const addTask = async (req: Request, res: Response) => {
  const { title, explanation, categoryID, dueDate } = req.body;

  const now = new Date().getTime();

  if (!title || !dueDate)
    res.status(400).json({ message: "Title and Due Date are required" });
  else if (dueDate <= now)
    res.status(400).json({ message: "Due date must be in the future" });
  else {
    const newTask = await sequelize.query(ADD_QUERY, {
      replacements: {
        title,
        explanation,
        categoryid: categoryID,
        duedate: dueDate,
        isdone: false,
      },
      type: QueryTypes.INSERT,
    });

    res.status(201).json(newTask);
  }
};

export const updateTaskDone = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { isDone } = req.body;

  const [updatedRowsCount, updatedRows] = await Task.update(
    { isDone },
    {
      where: { id },
      returning: true,
    }
  );

  if (!updatedRowsCount) res.status(404).json({ message: "Task not found" });
  else res.json(updatedRows[0]);
};
