import React, { useState } from "react";
import { updateIsDone } from "../api/TaskApi";
import type { ToDo } from "../utils/Types";

const getDueDateFormat = (dueDate: number) =>
  new Date(Number(dueDate)).toLocaleString("he-IL", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });

interface ShowMoreProps {
  todo: ToDo;
  isHomePage: boolean;
  filterTodoList: (todo: ToDo) => void;
}

const ShowMore: React.FC<ShowMoreProps> = ({
  todo,
  isHomePage,
  filterTodoList,
}) => {
  const [showMore, setShowMore] = useState<boolean>(false);

  const updateThatIsDone = async () => {
    if (todo.id) await updateIsDone(true, todo.id);
  };

  const showDetails = () => {
    setShowMore((showMore) => !showMore);
  };

  const markAsDone = async () => {
    await updateThatIsDone();
    filterTodoList(todo);
  };

  return (
    <>
      {showMore && (
        <div>
          <p>קטגוריה : {todo.category?.name}</p>
          <p>הסבר : {todo.explanation}</p>
          <p>{`תאריך יעד לביצוע : ${getDueDateFormat(todo.dueDate)}`}</p>
          {isHomePage && (
            <button onClick={markAsDone} disabled={todo.isDone}>
              סמן כבוצע
            </button>
          )}
        </div>
      )}
      <button onClick={showDetails}>
        {showMore ? "הסתר פרטים" : "הצג פרטים"}
      </button>
    </>
  );
};

export default ShowMore;
