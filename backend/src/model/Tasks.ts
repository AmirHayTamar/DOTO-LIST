import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";
import Category from "./Categories";

interface TaskAttributes {
  id: number;
  title: string;
  dueDate: number;
  isDone: boolean;
  explanation: string;
  categoryID: number;
}

type TaskCreationAttributes = Optional<TaskAttributes, "id">;

class Task
  extends Model<TaskAttributes, TaskCreationAttributes>
  implements TaskAttributes
{
  public id!: number;
  public title!: string;
  public dueDate!: number;
  public isDone!: boolean;
  public explanation!: string;
  public categoryID!: number;
}

Task.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dueDate: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "duedate",
    },
    isDone: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: "isdone",
    },
    explanation: {
      type: DataTypes.TEXT,
    },
    categoryID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "categoryid",
      references: {
        model: Category,
        key: "categoryid",
      },
    },
  },
  {
    sequelize,
    tableName: "tasks",
    timestamps: false,
  }
);

export const ADD_QUERY = `
    INSERT INTO "tasks" ("title", "explanation", "categoryid", "duedate", "isdone")
    VALUES (:title, :explanation, :categoryid, :duedate, :isdone)
  `;

export default Task;
