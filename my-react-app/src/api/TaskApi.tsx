import type { ToDo } from "../utils/Types";
import { apiCall } from "./SendToServer";

const TASKS = "tasks";

export const getTaskRequset = async (isHomePage: boolean): Promise<ToDo[]> =>
  apiCall(`${TASKS}/${isHomePage ? "active" : "history"}`, "get");

export const postNewTask = async (newTask: ToDo) =>
  apiCall(TASKS, "post", newTask);

export const updateIsDone = async (isDone: boolean, id: number) =>
  apiCall(`${TASKS}/${id}/isDone`, "put", { isDone, id });
