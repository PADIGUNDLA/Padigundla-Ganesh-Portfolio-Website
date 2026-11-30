import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename="/Padigundla-Ganesh-Portfolio-Website">
      <App />
    </BrowserRouter>
  </StrictMode>,
);
