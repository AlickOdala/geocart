import React from "react";
import "./App.css";
import { RouterProvider } from "react-router-dom";
import { views } from "./views";

const App = () => {
  return <RouterProvider router={views} />;
};

export default App;
