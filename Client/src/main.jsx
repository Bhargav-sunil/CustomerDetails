import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "./styles/Navbar.css";
import "./styles/UserList.css";
import "./styles/UserForm.css";
import "./styles/UserDetails.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
