import React, { useState, useEffect, useCallback } from "react";
import type { ToDo } from "../utils/Types";
import ShowMore from "./ShowMore";
import "../css/TodoCard.css";

const getRemainingTime = (difference: number) => {
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

  return ` הזמן שנותר לביצוע : ${days} ימים, ${hours} שעות, ${minutes} דקות`;
};

const getIsDone = (isDone: boolean) => (isDone ? "בוצע" : "לא בוצע");

interface ToDoProps {
  todo: ToDo;
  isHomePage: boolean;
  setTodoList: React.Dispatch<React.SetStateAction<ToDo[]>>;
}

const TodoCard: React.FC<ToDoProps> = ({ todo, isHomePage, setTodoList }) => {
  const [currentTime, setCurrentTime] = useState<number>(new Date().getTime());

  const timeDifference = todo.dueDate - currentTime;
  const timeNotEnd = timeDifference >= 0;

  const filterTodoList = useCallback(
    (todo: ToDo) => {
      setTodoList((toDoList) => toDoList.filter((task) => task.id !== todo.id));
    },
    [setTodoList],
  );

  useEffect(() => {
    if (!timeNotEnd && isHomePage) filterTodoList(todo);
  }, [filterTodoList, isHomePage, timeNotEnd, todo]);

  useEffect(() => {
    if (isHomePage) {
      const intervalId = setInterval(() => {
        setCurrentTime(new Date().getTime());
      }, 60000);

      return () => {
        if (intervalId) clearInterval(intervalId);
      };
    }
  }, [isHomePage]);

  return (
    <>
      <div className="todo-item" data-category={`${todo.category?.color}`}>
        <h2>{todo.title}</h2>
        <p>
          {isHomePage
            ? getRemainingTime(timeDifference)
            : ` סטטוס משימה : ${getIsDone(todo.isDone)}`}
        </p>
        <ShowMore
          todo={todo}
          isHomePage={isHomePage}
          filterTodoList={filterTodoList}
        />
      </div>
    </>
  );
};

export default TodoCard;
