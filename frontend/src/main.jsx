import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./App";
import AddAchievement from "./AddAchievement";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      {import.meta.env.DEV && <Route path="/admin" element={<AddAchievement />} />}
      <Route path="*" element={<App />} />
    </Routes>
  </BrowserRouter>
);


