import { createBrowserRouter } from "react-router-dom";
import HomePage from "../componnets/pages/HomePage.tsx";
import AddTodoPage from "../componnets/pages/AddTodoPage.tsx";
import HistoryPage from "../componnets/pages/HistoryPage.tsx";
import AppLayout from "../componnets/AppLayout.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { path: "", element: <HomePage /> },
      { path: "addTodo", element: <AddTodoPage /> },
      { path: "history", element: <HistoryPage /> },
      { path: "*", element: <HomePage /> },
    ],
  },
]);
