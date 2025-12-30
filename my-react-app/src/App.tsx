import React from "react";
import { RouterProvider } from "react-router-dom";
import AppProvider from "./componnets/AppProvider";
import { router } from "./utils/router";

const App = () => (
  <React.StrictMode>
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  </React.StrictMode>
);

export default App;
