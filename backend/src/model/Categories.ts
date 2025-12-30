import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";

interface CategoryAttributes {
  id: number;
  name: string;
  color: string;
}

type TaskCreationAttributes = Optional<CategoryAttributes, "id">;

class Category
  extends Model<CategoryAttributes, TaskCreationAttributes>
  implements CategoryAttributes
{
  public id!: number;
  public name!: string;
  public color!: string;
}

Category.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      field: "id",
    },
    name: {
      type: DataTypes.STRING,
      field: "name",
    },
    color: {
      type: DataTypes.STRING,
      field: "color",
    },
  },
  {
    sequelize,
    tableName: "categories",
    timestamps: false,
  }
);

export default Category;
