import{ StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Stamp from "./Stamp.jsx";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";
import "./index3.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App_usememo /> 
  </StrictMode>,
);  