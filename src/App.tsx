import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./Routes/AppRoutes";

export const App = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};
