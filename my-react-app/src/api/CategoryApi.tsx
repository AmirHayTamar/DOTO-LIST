import { apiCall } from "./SendToServer";
import type { Category } from "../utils/Types";

const CATEGORIES = "categories";

export const getCategoryRequset = async (): Promise<Category[]> =>
  apiCall(CATEGORIES, "get");
