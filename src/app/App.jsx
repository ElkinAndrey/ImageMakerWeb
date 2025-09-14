import "./styles/antd.css";
import "./styles/main.css";
import AppRouter from "./AppRouter";
import React from "react";
import { BrowserRouter } from "react-router-dom";

const App = () => {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
};

export default App;
