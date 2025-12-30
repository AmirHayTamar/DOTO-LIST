import {
  getAllactiveTasks,
  getAllHistoryTasks,
  addTask,
  updateTaskDone,
} from "../controllers/tasksController";
import { RouteConfig } from "../utils/types";
import { routersApply } from "../utils/routerHandler";

const routes: RouteConfig[] = [
  {
    path: "/active",
    method: "get",
    handler: getAllactiveTasks,
  },
  {
    path: "/history",
    method: "get",
    handler: getAllHistoryTasks,
  },
  {
    path: "",
    method: "post",
    handler: addTask,
  },
  {
    path: "/:id/isDone",
    method: "put",
    handler: updateTaskDone,
  },
];

export default routersApply(routes);
