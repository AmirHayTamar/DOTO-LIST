import React from "react";
import { useState, useEffect } from "react";
import type { ToDo } from "../../utils/Types";
import { getTaskRequset } from "../../api/TaskApi";
import TodoCard from "../TodoCard";
import { useAppContext } from "../../hooks/useAppContext";
import SelectCategory from "../selectCaterories";

interface BasePageProps {
  isHomePage: boolean;
}

const BasePage: React.FC<BasePageProps> = ({ isHomePage }) => {
  const [todoList, setTodoList] = useState<ToDo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<number>();

  const categories = useAppContext();

  useEffect(() => {
    const fetchTasks = async () => {
      const data: ToDo[] = await getTaskRequset(isHomePage);

      setTodoList(data);
      setIsLoading(false);
    };

    fetchTasks();
  }, [isHomePage]);

  const filterdCategoryTodoList = todoList.filter(
    (task) => selectedCategory === task.categoryID || !selectedCategory,
  );

  const sortedTodoList = filterdCategoryTodoList.sort(
    (first, second) => first.dueDate - second.dueDate,
  );

  return isLoading || !categories.length ? (
    <div>טוען נתונים מהשרת...</div>
  ) : (
    <>
      <h1>{isHomePage ? "רשימת משימות" : " היסטורית משימות"}</h1>
      <SelectCategory
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <div className="todo-list-grid">
        {sortedTodoList.map((todo) => (
          <TodoCard
            key={todo.id}
            todo={todo}
            isHomePage={isHomePage}
            setTodoList={setTodoList}
          />
        ))}
      </div>
    </>
  );
};

export default BasePage;
