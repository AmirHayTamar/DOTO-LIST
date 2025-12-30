import Task from "./Tasks";
import Categories from "./Categories";

Task.belongsTo(Categories, {
  foreignKey: "categoryID",
  as: "category",
});

export { Task, Categories };
