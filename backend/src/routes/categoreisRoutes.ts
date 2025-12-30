import { getCategories } from "../controllers/categoriesController";
import { RouteConfig } from "../utils/types";
import { routersApply } from "../utils/routerHandler";

const routes: RouteConfig[] = [
  {
    path: "/",
    method: "get",
    handler: getCategories,
  },
];

export default routersApply(routes);
