import "./styles/antd.css";
import "./styles/main.css";
import "@ant-design/v5-patch-for-react-19";
import AppRouter from "./AppRouter";
import React from "react";
import { BrowserRouter } from "react-router-dom";
import { notification } from "antd";

notification.config({ placement: "bottomRight" });

const App = () => {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
};

export default App;
