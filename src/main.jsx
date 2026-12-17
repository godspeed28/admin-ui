import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import Form from "./latihan/Form.jsx";
import { ThemeContextProvider } from "./context/themeContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* <ThemeContextProvider> */}
      {/* <App /> */}
      <Form/>
    {/* </ThemeContextProvider> */}
  </React.StrictMode>,
);