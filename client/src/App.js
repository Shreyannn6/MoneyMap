import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import RegisterPage from "./pages/RegisterPage";
import RegisterIncomePage from "./pages/RegisterIncomePage";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HomePage />
              </>
            }
          ></Route>
          <Route path="/home" element={<HomePage />}></Route>
          <Route path="/login" element={<LoginPage />}></Route>
          <Route path="/dashboard" element={<DashboardPage />}></Route>
          <Route
            path="/register"
            element={
              <>
                <RegisterPage />
              </>
            }
          ></Route>
          <Route path="/register-income" element={<RegisterIncomePage />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
