import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";

// al recargar, cerrar sesión
localStorage.removeItem("usuarioActual");

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
