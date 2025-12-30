import { useEffect, useState, type ReactNode } from "react";
import { getCategoryRequset } from "../api/CategoryApi";
import type { Category } from "../utils/Types";
import { AppContext } from "../hooks/useAppContext";

interface AppProviderProps {
  children: ReactNode;
}
export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const contextCategories: Category[] = categories;

  useEffect(() => {
    const fetchTasks = async () => {
      const categories = await getCategoryRequset();
      setCategories(categories);
    };

    fetchTasks();
  }, []);

  return (
    <AppContext.Provider value={contextCategories}>
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;
