import { Routes, Route } from "react-router-dom";
import { Home } from "../Pages/Home";
import { Tasks } from "../Pages/Tasks";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/tasks" element={<Tasks />} />
    </Routes>
  );
};
