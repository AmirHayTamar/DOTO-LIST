import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { ToDo } from "../../utils/Types";
import { postNewTask } from "../../api/TaskApi";
import { useAppContext } from "../../hooks/useAppContext";
import "../../css/AddTodo.css";

const getMinDateTime = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());

  return now.toISOString().slice(0, 16);
};

interface AddTodo extends ToDo {
  categoryID: number;
}

const DEFAULT_TODO: AddTodo = {
  title: "",
  explanation: "",
  categoryID: 4,
  dueDate: 0,
  isDone: false,
};

const AddTodoPage: React.FC = () => {
  const categories = useAppContext();

  const [formData, setFormData] = useState<AddTodo>(DEFAULT_TODO);

  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    const newTask: AddTodo = {
      title: formData.title,
      dueDate: new Date(formData.dueDate).getTime(),
      categoryID: formData.categoryID,
      explanation: formData.explanation,
      isDone: false,
    };

    postNewTask(newTask);
    setFormData(DEFAULT_TODO);
    navigate("/");
  };

  return (
    <div className="add-todo-form">
      <h1>יצירת משימה חדשה</h1>
      <form onSubmit={handleSubmit}>
        <div className="layer">
          <label>כותרת המשימה:</label>
          <input
            name="title"
            id="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="layer">
          <label>תאריך יעד:</label>
          <input
            name="dueDate"
            id="dueDate"
            type="datetime-local"
            value={formData.dueDate}
            onChange={handleChange}
            required
            min={getMinDateTime()}
          />
        </div>
        <div className="layer">
          <label>קטגוריה:</label>
          <select
            name="categoryID"
            id="category-select"
            value={formData.categoryID}
            onChange={handleChange}
            required
          >
            <option>-- בחר קטגוריה --</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div className="layer">
          <label>פירוט המשימה</label>
          <input
            name="explanation"
            id="explanation"
            value={formData.explanation}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">שמור משימה</button>
      </form>
    </div>
  );
};

export default AddTodoPage;
