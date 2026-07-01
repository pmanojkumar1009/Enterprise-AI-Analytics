import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./assets/css/globals.css";

import App from "./App";

import { ThemeProvider } from "./context/ThemeContext";
import { FilterProvider } from "./context/FilterContext";
import { AuthProvider } from "./context/AuthContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <FilterProvider>
          <App />
        </FilterProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>
);  